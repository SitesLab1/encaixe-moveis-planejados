(()=>{var Ul=0,$o=1,Nl=2;var rl=1,Fo=2,yn=3,On=0,Ne=1,Ye=2,Nn=0,Ti=1,Ko=2,jo=3,Qo=4,Fl=5,Zn=100,Ol=101,Bl=102,zl=103,kl=104,Vl=200,Hl=201,Gl=202,Wl=203,da=204,fa=205,Xl=206,ql=207,Yl=208,Zl=209,Jl=210,$l=211,Kl=212,jl=213,Ql=214,pa=0,ma=1,ga=2,Pi=3,_a=4,xa=5,va=6,ya=7,al=0,th=1,eh=2,Fn=0,nh=1,ih=2,sh=3,rh=4,ah=5,oh=6,Oo=7;var ol=300,Ii=301,Li=302,Ma=303,Sa=304,Er=306,Di=1e3,Kn=1001,hs=1002,cn=1003,ch=1004;var Es=1005;var Ze=1006,Ir=1007;var jn=1008;var En=1009,cl=1010,ll=1011,us=1012,Bo=1013,Qn=1014,Sn=1015,ci=1016,zo=1017,ko=1018,Ui=1020,hl=35902,ul=1021,dl=1022,on=1023,fl=1024,pl=1025,Ai=1026,Ni=1027,ml=1028,Vo=1029,gl=1030,Ho=1031;var Go=1033,$s=33776,Ks=33777,js=33778,Qs=33779,ba=35840,wa=35841,Ea=35842,Ta=35843,Aa=36196,Ca=37492,Ra=37496,Pa=37808,Ia=37809,La=37810,Da=37811,Ua=37812,Na=37813,Fa=37814,Oa=37815,Ba=37816,za=37817,ka=37818,Va=37819,Ha=37820,Ga=37821,tr=36492,Wa=36494,Xa=36495,_l=36283,qa=36284,Ya=36285,Za=36286;var er=2300,Ja=2301,Lr=2302,tc=2400,ec=2401,nc=2402;var lh=3200,hh=3201;var xl=0,uh=1,Un="",ze="srgb",Xi="srgb-linear",Tr="linear",pe="srgb";var hi=7680;var ic=519,dh=512,fh=513,ph=514,vl=515,mh=516,gh=517,_h=518,xh=519,sc=35044;var rc="300 es",bn=2e3,nr=2001,Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dr=Math.PI/180,ir=180/Math.PI;function qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function vh(i,t){return(i%t+t)%t}function Ur(i,t,e){return(1-e)*i+e*t}function ji(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function We(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ee=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],y=s[0],m=s[3],f=s[6],E=s[1],b=s[4],M=s[7],z=s[2],C=s[5],P=s[8];return r[0]=a*y+o*E+c*z,r[3]=a*m+o*b+c*C,r[6]=a*f+o*M+c*P,r[1]=l*y+h*E+u*z,r[4]=l*m+h*b+u*C,r[7]=l*f+h*M+u*P,r[2]=d*y+p*E+g*z,r[5]=d*m+p*b+g*C,r[8]=d*f+p*M+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Nr.makeScale(t,e)),this}rotate(t){return this.premultiply(Nr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nr=new ee;function yl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yh(){let i=sr("canvas");return i.style.display="block",i}var ac={};function ss(i){i in ac||(ac[i]=!0,console.warn(i))}function Mh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Sh(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bh(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ce={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(i.r=wn(i.r),i.g=wn(i.g),i.b=wn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Un?Tr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ci(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var oc=[.64,.33,.3,.6,.15,.06],cc=[.2126,.7152,.0722],lc=[.3127,.329],hc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[Xi]:{primaries:oc,whitePoint:lc,transfer:Tr,toXYZ:hc,fromXYZ:uc,luminanceCoefficients:cc,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:oc,whitePoint:lc,transfer:pe,toXYZ:hc,fromXYZ:uc,luminanceCoefficients:cc,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});var ui,$a=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ui===void 0&&(ui=sr("canvas")),ui.width=t.width,ui.height=t.height;let n=ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wn(e[n]/255)*255):e[n]=wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wh=0,rr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fr(s[a].image)):r.push(Fr(s[a]))}else r=Fr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Eh=0,ke=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Ze,a=jn,o=on,c=En,l=i.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=qi(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Di:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case hs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Di:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case hs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=ol;ke.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],y=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,M=(p+1)/2,z=(f+1)/2,C=(h+d)/4,P=(u+y)/4,N=(g+m)/4;return b>M&&b>z?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=C/n,r=P/n):M>z?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=N/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=P/r,s=N/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-y)/E,this.z=(d-h)/E,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends Bn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new rr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ar=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=y;return}if(u!==y||c!==d||l!==p||h!==g){let m=1-o,f=c*d+l*p+h*g+u*y,E=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let z=Math.sqrt(b),C=Math.atan2(z,f*E);m=Math.sin(m*C)/z,o=Math.sin(o*C)/z}let M=o*E;if(c=c*m+d*M,l=l*m+p*M,h=h*m+g*M,u=u*m+y*M,m===1-o){let z=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=z,l*=z,h*=z,u*=z}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-o*p,t[e+2]=l*g+h*p+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Or.copy(this).projectOnVector(t),this.sub(Or)}reflect(t){return this.sub(Or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Or=new D,dc=new zn,ti=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ts.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ts.copy(n.boundingBox)),Ts.applyMatrix4(t.matrixWorld),this.union(Ts)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),As.subVectors(this.max,Qi),di.subVectors(t.a,Qi),fi.subVectors(t.b,Qi),pi.subVectors(t.c,Qi),Cn.subVectors(fi,di),Rn.subVectors(pi,fi),Vn.subVectors(di,pi);let e=[0,-Cn.z,Cn.y,0,-Rn.z,Rn.y,0,-Vn.z,Vn.y,Cn.z,0,-Cn.x,Rn.z,0,-Rn.x,Vn.z,0,-Vn.x,-Cn.y,Cn.x,0,-Rn.y,Rn.x,0,-Vn.y,Vn.x,0];return!Br(e,di,fi,pi,As)||(e=[1,0,0,0,1,0,0,0,1],!Br(e,di,fi,pi,As))?!1:(Cs.crossVectors(Cn,Rn),e=[Cs.x,Cs.y,Cs.z],Br(e,di,fi,pi,As))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},mn=[new D,new D,new D,new D,new D,new D,new D,new D],sn=new D,Ts=new ti,di=new D,fi=new D,pi=new D,Cn=new D,Rn=new D,Vn=new D,Qi=new D,As=new D,Cs=new D,Hn=new D;function Br(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hn.fromArray(i,r);let o=s.x*Math.abs(Hn.x)+s.y*Math.abs(Hn.y)+s.z*Math.abs(Hn.z),c=t.dot(Hn),l=e.dot(Hn),h=n.dot(Hn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Th=new ti,ts=new D,zr=new D,ds=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Th.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);let e=ts.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(zr)),this.expandByPoint(ts.copy(t.center).sub(zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gn=new D,kr=new D,Rs=new D,Pn=new D,Vr=new D,Ps=new D,Hr=new D,or=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kr.copy(t).add(e).multiplyScalar(.5),Rs.copy(e).sub(t).normalize(),Pn.copy(this.origin).sub(kr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Rs),o=Pn.dot(this.direction),c=-Pn.dot(Rs),l=Pn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kr).addScaledVector(Rs,d),p}intersectSphere(t,e){gn.subVectors(t.center,this.origin);let n=gn.dot(this.direction),s=gn.dot(gn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,s,r){Vr.subVectors(e,t),Ps.subVectors(n,t),Hr.crossVectors(Vr,Ps);let a=this.direction.dot(Hr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pn.subVectors(this.origin,t);let c=o*this.direction.dot(Ps.crossVectors(Pn,Ps));if(c<0)return null;let l=o*this.direction.dot(Vr.cross(Pn));if(l<0||c+l>a)return null;let h=-o*Pn.dot(Hr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,p,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,p,g,y,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,p,g,y,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/mi.setFromMatrixColumn(t,0).length(),r=1/mi.setFromMatrixColumn(t,1).length(),a=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,y=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-y*l,e[9]=-o*c,e[2]=y-d*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,y=l*u;e[0]=d+y*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=y+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,y=l*u;e[0]=d-y*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,y=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+y,e[1]=c*u,e[5]=y*l+d,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,g=o*c,y=o*l;e[0]=c*h,e[4]=y-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*c,p=a*l,g=o*c,y=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+y,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ah,t,Ch)}lookAt(t,e,n){let s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),In.crossVectors(n,Xe),In.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),In.crossVectors(n,Xe)),In.normalize(),Is.crossVectors(Xe,In),s[0]=In.x,s[4]=Is.x,s[8]=Xe.x,s[1]=In.y,s[5]=Is.y,s[9]=Xe.y,s[2]=In.z,s[6]=Is.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],y=n[6],m=n[10],f=n[14],E=n[3],b=n[7],M=n[11],z=n[15],C=s[0],P=s[4],N=s[8],w=s[12],v=s[1],R=s[5],W=s[9],V=s[13],H=s[2],J=s[6],G=s[10],st=s[14],X=s[3],vt=s[7],Tt=s[11],Nt=s[15];return r[0]=a*C+o*v+c*H+l*X,r[4]=a*P+o*R+c*J+l*vt,r[8]=a*N+o*W+c*G+l*Tt,r[12]=a*w+o*V+c*st+l*Nt,r[1]=h*C+u*v+d*H+p*X,r[5]=h*P+u*R+d*J+p*vt,r[9]=h*N+u*W+d*G+p*Tt,r[13]=h*w+u*V+d*st+p*Nt,r[2]=g*C+y*v+m*H+f*X,r[6]=g*P+y*R+m*J+f*vt,r[10]=g*N+y*W+m*G+f*Tt,r[14]=g*w+y*V+m*st+f*Nt,r[3]=E*C+b*v+M*H+z*X,r[7]=E*P+b*R+M*J+z*vt,r[11]=E*N+b*W+M*G+z*Tt,r[15]=E*w+b*V+M*st+z*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],y=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+y*(+e*c*p-e*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],y=t[13],m=t[14],f=t[15],E=u*m*l-y*d*l+y*c*p-o*m*p-u*c*f+o*d*f,b=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,M=h*y*l-g*u*l+g*o*p-a*y*p-h*o*f+a*u*f,z=g*u*c-h*y*c-g*o*d+a*y*d+h*o*m-a*u*m,C=e*E+n*b+s*M+r*z;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=E*P,t[1]=(y*d*r-u*m*r-y*s*p+n*m*p+u*s*f-n*d*f)*P,t[2]=(o*m*r-y*c*r+y*s*l-n*m*l-o*s*f+n*c*f)*P,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*P,t[4]=b*P,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*P,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*P,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*p+e*c*p)*P,t[8]=M*P,t[9]=(g*u*r-h*y*r-g*n*p+e*y*p+h*n*f-e*u*f)*P,t[10]=(a*y*r-g*o*r+g*n*l-e*y*l-a*n*f+e*o*f)*P,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*P,t[12]=z*P,t[13]=(h*y*s-g*u*s+g*n*d-e*y*d-h*n*m+e*u*m)*P,t[14]=(g*o*s-a*y*s-g*n*c+e*y*c+a*n*m-e*o*m)*P,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,y=a*h,m=a*u,f=o*u,E=c*l,b=c*h,M=c*u,z=n.x,C=n.y,P=n.z;return s[0]=(1-(y+f))*z,s[1]=(p+M)*z,s[2]=(g-b)*z,s[3]=0,s[4]=(p-M)*C,s[5]=(1-(d+f))*C,s[6]=(m+E)*C,s[7]=0,s[8]=(g+b)*P,s[9]=(m-E)*P,s[10]=(1-(d+y))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=mi.set(s[0],s[1],s[2]).length(),a=mi.set(s[4],s[5],s[6]).length(),o=mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);let l=1/r,h=1/a,u=1/o;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,e.setFromRotationMatrix(rn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=bn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(o===bn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===nr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,p=(n+s)*h,g,y;if(o===bn)g=(a+r)*u,y=-2*u;else if(o===nr)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},mi=new D,rn=new Se,Ah=new D(0,0,0),Ch=new D(1,1,1),In=new D,Is=new D,Xe=new D,fc=new Se,pc=new zn,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pc.setFromEuler(this),this.setFromQuaternion(pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rh=0,mc=new D,gi=new zn,_n=new Se,Ls=new D,es=new D,Ph=new D,Ih=new zn,gc=new D(1,0,0),_c=new D(0,1,0),xc=new D(0,0,1),vc={type:"added"},Lh={type:"removed"},_i={type:"childadded",child:null},Gr={type:"childremoved",child:null},Le=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new fn,n=new zn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new ee}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(gc,t)}rotateY(t){return this.rotateOnAxis(_c,t)}rotateZ(t){return this.rotateOnAxis(xc,t)}translateOnAxis(t,e){return mc.copy(t).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gc,t)}translateY(t){return this.translateOnAxis(_c,t)}translateZ(t){return this.translateOnAxis(xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ls.copy(t):Ls.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(es,Ls,this.up):_n.lookAt(Ls,es,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(_n),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vc),_i.child=t,this.dispatchEvent(_i),_i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lh),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vc),_i.child=t,this.dispatchEvent(_i),_i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,Ph),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,Ih,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Le.DEFAULT_UP=new D(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new D,xn=new D,Wr=new D,vn=new D,xi=new D,vi=new D,yc=new D,Xr=new D,qr=new D,Yr=new D,Zr=new me,Jr=new me,$r=new me,Jn=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),xn.subVectors(n,e),Wr.subVectors(t,e);let a=an.dot(an),o=an.dot(xn),c=an.dot(Wr),l=xn.dot(xn),h=xn.dot(Wr),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vn.x),c.addScaledVector(a,vn.y),c.addScaledVector(o,vn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Zr.setScalar(0),Jr.setScalar(0),$r.setScalar(0),Zr.fromBufferAttribute(t,e),Jr.fromBufferAttribute(t,n),$r.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zr,r.x),a.addScaledVector(Jr,r.y),a.addScaledVector($r,r.z),a}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),xn.subVectors(t,e),an.cross(xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),an.cross(xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;xi.subVectors(s,n),vi.subVectors(r,n),Xr.subVectors(t,n);let c=xi.dot(Xr),l=vi.dot(Xr);if(c<=0&&l<=0)return e.copy(n);qr.subVectors(t,s);let h=xi.dot(qr),u=vi.dot(qr);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(xi,a);Yr.subVectors(t,r);let p=xi.dot(Yr),g=vi.dot(Yr);if(g>=0&&p<=g)return e.copy(r);let y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(vi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return yc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(yc,o);let f=1/(m+y+d);return a=y*f,o=d*f,e.copy(n).addScaledVector(xi,a).addScaledVector(vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function Kr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=vh(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kr(a,r,t+1/3),this.g=Kr(a,r,t),this.b=Kr(a,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=Ml[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ce.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Pe(Ue.r*255,0,255))*65536+Math.round(Pe(Ue.g*255,0,255))*256+Math.round(Pe(Ue.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(Ue.copy(this),e);let n=Ue.r,s=Ue.g,r=Ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=ze){ce.fromWorkingColorSpace(Ue.copy(this),t);let e=Ue.r,n=Ue.g,s=Ue.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(Ds);let n=Ur(Ln.h,Ds.h,e),s=Ur(Ln.s,Ds.s,e),r=Ur(Ln.l,Ds.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new se;se.NAMES=Ml;var Dh=0,ei=class extends Bn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=qi(),this.name="",this.blending=Ti,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=fa,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fi=class extends ei{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new D,Us=new dt,Qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Us.fromBufferAttribute(this,e),Us.applyMatrix3(t),this.setXY(e,Us.x,Us.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ji(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=We(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array),r=We(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sc&&(t.usage=this.usage),t}};var cr=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lr=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uh=0,Ke=new Se,jr=new Le,yi=new D,qe=new ti,ns=new ti,Re=new D,Fe=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yl(t)?lr:cr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return jr.lookAt(t),jr.updateMatrix(),this.applyMatrix4(jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yi).negate(),this.translate(yi.x,yi.y,yi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(qe.min,ns.min),qe.expandByPoint(Re),Re.addVectors(qe.max,ns.max),qe.expandByPoint(Re)):(qe.expandByPoint(ns.min),qe.expandByPoint(ns.max))}qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Re.fromBufferAttribute(o,l),c&&(yi.fromBufferAttribute(t,l),Re.add(yi)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let N=0;N<n.count;N++)o[N]=new D,c[N]=new D;let l=new D,h=new D,u=new D,d=new dt,p=new dt,g=new dt,y=new D,m=new D;function f(N,w,v){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[N].add(y),o[w].add(y),o[v].add(y),c[N].add(m),c[w].add(m),c[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,w=E.length;N<w;++N){let v=E[N],R=v.start,W=v.count;for(let V=R,H=R+W;V<H;V+=3)f(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let b=new D,M=new D,z=new D,C=new D;function P(N){z.fromBufferAttribute(s,N),C.copy(z);let w=o[N];b.copy(w),b.sub(z.multiplyScalar(z.dot(w))).normalize(),M.crossVectors(C,w);let R=M.dot(c[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,R)}for(let N=0,w=E.length;N<w;++N){let v=E[N],R=v.start,W=v.count;for(let V=R,H=R+W;V<H;V+=3)P(t.getX(V+0)),P(t.getX(V+1)),P(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mc=new Se,Gn=new or,Ns=new ds,Sc=new D,Fs=new D,Os=new D,Bs=new D,Qr=new D,zs=new D,bc=new D,ks=new D,ge=class extends Le{constructor(t=new Fe,e=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){zs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Qr.fromBufferAttribute(u,t),a?zs.addScaledVector(Qr,h):zs.addScaledVector(Qr.sub(e),h))}e.add(zs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(r),Gn.copy(t.ray).recast(t.near),!(Ns.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(Ns,Sc)===null||Gn.origin.distanceToSquared(Sc)>(t.far-t.near)**2))&&(Mc.copy(r).invert(),Gn.copy(t.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&Gn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=a[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,z=b;M<z;M+=3){let C=o.getX(M),P=o.getX(M+1),N=o.getX(M+2);s=Vs(this,f,t,n,l,h,u,C,P,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let E=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=Vs(this,a,t,n,l,h,u,E,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=a[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,z=b;M<z;M+=3){let C=M,P=M+1,N=M+2;s=Vs(this,f,t,n,l,h,u,C,P,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let E=m,b=m+1,M=m+2;s=Vs(this,a,t,n,l,h,u,E,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Nh(i,t,e,n,s,r,a,o){let c;if(t.side===Ne?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===On,o),c===null)return null;ks.copy(o),ks.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ks);return l<e.near||l>e.far?null:{distance:l,point:ks.clone(),object:i}}function Vs(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Fs),i.getVertexPosition(c,Os),i.getVertexPosition(l,Bs);let h=Nh(i,t,e,n,Fs,Os,Bs,bc);if(h){let u=new D;Jn.getBarycoord(bc,Fs,Os,Bs,u),s&&(h.uv=Jn.getInterpolatedAttribute(s,o,c,l,u,new dt)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,o,c,l,u,new dt)),a&&(h.normal=Jn.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};Jn.getNormal(Fs,Os,Bs,d.normal),h.face=d,h.barycoord=u}return h}var pn=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function g(y,m,f,E,b,M,z,C,P,N,w){let v=M/P,R=z/N,W=M/2,V=z/2,H=C/2,J=P+1,G=N+1,st=0,X=0,vt=new D;for(let Tt=0;Tt<G;Tt++){let Nt=Tt*R-V;for(let Kt=0;Kt<J;Kt++){let oe=Kt*v-W;vt[y]=oe*E,vt[m]=Nt*b,vt[f]=H,l.push(vt.x,vt.y,vt.z),vt[y]=0,vt[m]=0,vt[f]=C>0?1:-1,h.push(vt.x,vt.y,vt.z),u.push(Kt/P),u.push(1-Tt/N),st+=1}}for(let Tt=0;Tt<N;Tt++)for(let Nt=0;Nt<P;Nt++){let Kt=d+Nt+J*Tt,oe=d+Nt+J*(Tt+1),Q=d+(Nt+1)+J*(Tt+1),ut=d+(Nt+1)+J*Tt;c.push(Kt,oe,ut),c.push(oe,Q,ut),X+=6}o.addGroup(p,X,w),p+=X,d+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Oi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){let t={};for(let e=0;e<i.length;e++){let n=Oi(i[e]);for(let s in n)t[s]=n[s]}return t}function Fh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Oh={clone:Oi,merge:Be},Bh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends ei{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bh,this.fragmentShader=zh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oi(t.uniforms),this.uniformsGroups=Fh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},hr=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Dn=new D,wc=new dt,Ec=new dt,Ie=class extends hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z)}getViewSize(t,e){return this.getViewBounds(t,wc,Ec),e.subVectors(Ec,wc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mi=-90,Si=1,Qa=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ie(Mi,Si,t,e);s.layers=this.layers,this.add(s);let r=new Ie(Mi,Si,t,e);r.layers=this.layers,this.add(r);let a=new Ie(Mi,Si,t,e);a.layers=this.layers,this.add(a);let o=new Ie(Mi,Si,t,e);o.layers=this.layers,this.add(o);let c=new Ie(Mi,Si,t,e);c.layers=this.layers,this.add(c);let l=new Ie(Mi,Si,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ur=class extends ke{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ii,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},to=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Nn});r.uniforms.tEquirect.value=e;let a=new ge(s,r),o=e.minFilter;return e.minFilter===jn&&(e.minFilter=Ze),new Qa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ta=new D,kh=new D,Vh=new ee,Mn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ta.subVectors(n,e).cross(kh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vh.getNormalMatrix(t),s=this.coplanarPoint(ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wn=new ds,Hs=new D,ps=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],y=s[10],m=s[11],f=s[12],E=s[13],b=s[14],M=s[15];if(n[0].setComponents(c-r,d-l,m-p,M-f).normalize(),n[1].setComponents(c+r,d+l,m+p,M+f).normalize(),n[2].setComponents(c+a,d+h,m+g,M+E).normalize(),n[3].setComponents(c-a,d-h,m-g,M-E).normalize(),n[4].setComponents(c-o,d-u,m-y,M-b).normalize(),e===bn)n[5].setComponents(c+o,d+u,m+y,M+b).normalize();else if(e===nr)n[5].setComponents(o,u,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(t){return Wn.center.set(0,0,0),Wn.radius=.7071067811865476,Wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Hs.x=s.normal.x>0?t.max.x:t.min.x,Hs.y=s.normal.y>0?t.max.y:t.min.y,Hs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hh(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let y=u[p];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ni=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],g=[],y=[],m=[];for(let f=0;f<h;f++){let E=f*d-a;for(let b=0;b<l;b++){let M=b*u-r;g.push(M,-E,0),y.push(0,0,1),m.push(b/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<o;E++){let b=E+l*f,M=E+l*(f+1),z=E+1+l*(f+1),C=E+1+l*f;p.push(b,M,C),p.push(M,z,C)}this.setIndex(p),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wh=`#ifdef USE_ALPHAHASH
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
#endif`,Xh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jh=`#ifdef USE_AOMAP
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
#endif`,$h=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kh=`#ifdef USE_BATCHING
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
#endif`,jh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nu=`#ifdef USE_IRIDESCENCE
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
#endif`,iu=`#ifdef USE_BUMPMAP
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
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,du=`#define PI 3.141592653589793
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
} // validated`,fu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pu=`vec3 transformedNormal = objectNormal;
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
#endif`,mu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_u=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vu="gl_FragColor = linearToOutputTexel( gl_FragColor );",yu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mu=`#ifdef USE_ENVMAP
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
#endif`,Su=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bu=`#ifdef USE_ENVMAP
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
#endif`,wu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eu=`#ifdef USE_ENVMAP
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
#endif`,Tu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Au=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ru=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pu=`#ifdef USE_GRADIENTMAP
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
}`,Iu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uu=`uniform bool receiveShadow;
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
#endif`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Fu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ku=`PhysicalMaterial material;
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
#endif`,Vu=`struct PhysicalMaterial {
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
}`,Hu=`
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
#endif`,Gu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ju=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$u=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ku=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ju=`#if defined( USE_POINTS_UV )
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
#endif`,Qu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,id=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sd=`#ifdef USE_MORPHTARGETS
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
#endif`,rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ad=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,od=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ud=`#ifdef USE_NORMALMAP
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
#endif`,dd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,md=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_d=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Md=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ed=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Td=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ad=`float getShadowMask() {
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
}`,Cd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rd=`#ifdef USE_SKINNING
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
#endif`,Pd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Id=`#ifdef USE_SKINNING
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
#endif`,Ld=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ud=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fd=`#ifdef USE_TRANSMISSION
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
#endif`,Od=`#ifdef USE_TRANSMISSION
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
#endif`,Bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gd=`uniform sampler2D t2D;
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
}`,Wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yd=`uniform samplerCube tCube;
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
}`,$d=`#define DISTANCE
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
}`,Kd=`#define DISTANCE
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
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tf=`uniform float scale;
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
}`,ef=`uniform vec3 diffuse;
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
}`,nf=`#include <common>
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
}`,sf=`uniform vec3 diffuse;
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
}`,rf=`#define LAMBERT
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
}`,af=`#define LAMBERT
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
}`,of=`#define MATCAP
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
}`,cf=`#define MATCAP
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
}`,lf=`#define NORMAL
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
}`,hf=`#define NORMAL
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
}`,uf=`#define PHONG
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
}`,df=`#define PHONG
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
}`,ff=`#define STANDARD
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
}`,pf=`#define STANDARD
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
}`,mf=`#define TOON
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
}`,gf=`#define TOON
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
}`,_f=`uniform float size;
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
}`,xf=`uniform vec3 diffuse;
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
}`,vf=`#include <common>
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
}`,yf=`uniform vec3 color;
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
}`,Mf=`uniform float rotation;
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
}`,Sf=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Gh,alphahash_pars_fragment:Wh,alphamap_fragment:Xh,alphamap_pars_fragment:qh,alphatest_fragment:Yh,alphatest_pars_fragment:Zh,aomap_fragment:Jh,aomap_pars_fragment:$h,batching_pars_vertex:Kh,batching_vertex:jh,begin_vertex:Qh,beginnormal_vertex:tu,bsdfs:eu,iridescence_fragment:nu,bumpmap_pars_fragment:iu,clipping_planes_fragment:su,clipping_planes_pars_fragment:ru,clipping_planes_pars_vertex:au,clipping_planes_vertex:ou,color_fragment:cu,color_pars_fragment:lu,color_pars_vertex:hu,color_vertex:uu,common:du,cube_uv_reflection_fragment:fu,defaultnormal_vertex:pu,displacementmap_pars_vertex:mu,displacementmap_vertex:gu,emissivemap_fragment:_u,emissivemap_pars_fragment:xu,colorspace_fragment:vu,colorspace_pars_fragment:yu,envmap_fragment:Mu,envmap_common_pars_fragment:Su,envmap_pars_fragment:bu,envmap_pars_vertex:wu,envmap_physical_pars_fragment:Nu,envmap_vertex:Eu,fog_vertex:Tu,fog_pars_vertex:Au,fog_fragment:Cu,fog_pars_fragment:Ru,gradientmap_pars_fragment:Pu,lightmap_pars_fragment:Iu,lights_lambert_fragment:Lu,lights_lambert_pars_fragment:Du,lights_pars_begin:Uu,lights_toon_fragment:Fu,lights_toon_pars_fragment:Ou,lights_phong_fragment:Bu,lights_phong_pars_fragment:zu,lights_physical_fragment:ku,lights_physical_pars_fragment:Vu,lights_fragment_begin:Hu,lights_fragment_maps:Gu,lights_fragment_end:Wu,logdepthbuf_fragment:Xu,logdepthbuf_pars_fragment:qu,logdepthbuf_pars_vertex:Yu,logdepthbuf_vertex:Zu,map_fragment:Ju,map_pars_fragment:$u,map_particle_fragment:Ku,map_particle_pars_fragment:ju,metalnessmap_fragment:Qu,metalnessmap_pars_fragment:td,morphinstance_vertex:ed,morphcolor_vertex:nd,morphnormal_vertex:id,morphtarget_pars_vertex:sd,morphtarget_vertex:rd,normal_fragment_begin:ad,normal_fragment_maps:od,normal_pars_fragment:cd,normal_pars_vertex:ld,normal_vertex:hd,normalmap_pars_fragment:ud,clearcoat_normal_fragment_begin:dd,clearcoat_normal_fragment_maps:fd,clearcoat_pars_fragment:pd,iridescence_pars_fragment:md,opaque_fragment:gd,packing:_d,premultiplied_alpha_fragment:xd,project_vertex:vd,dithering_fragment:yd,dithering_pars_fragment:Md,roughnessmap_fragment:Sd,roughnessmap_pars_fragment:bd,shadowmap_pars_fragment:wd,shadowmap_pars_vertex:Ed,shadowmap_vertex:Td,shadowmask_pars_fragment:Ad,skinbase_vertex:Cd,skinning_pars_vertex:Rd,skinning_vertex:Pd,skinnormal_vertex:Id,specularmap_fragment:Ld,specularmap_pars_fragment:Dd,tonemapping_fragment:Ud,tonemapping_pars_fragment:Nd,transmission_fragment:Fd,transmission_pars_fragment:Od,uv_pars_fragment:Bd,uv_pars_vertex:zd,uv_vertex:kd,worldpos_vertex:Vd,background_vert:Hd,background_frag:Gd,backgroundCube_vert:Wd,backgroundCube_frag:Xd,cube_vert:qd,cube_frag:Yd,depth_vert:Zd,depth_frag:Jd,distanceRGBA_vert:$d,distanceRGBA_frag:Kd,equirect_vert:jd,equirect_frag:Qd,linedashed_vert:tf,linedashed_frag:ef,meshbasic_vert:nf,meshbasic_frag:sf,meshlambert_vert:rf,meshlambert_frag:af,meshmatcap_vert:of,meshmatcap_frag:cf,meshnormal_vert:lf,meshnormal_frag:hf,meshphong_vert:uf,meshphong_frag:df,meshphysical_vert:ff,meshphysical_frag:pf,meshtoon_vert:mf,meshtoon_frag:gf,points_vert:_f,points_frag:xf,shadow_vert:vf,shadow_frag:yf,sprite_vert:Mf,sprite_frag:Sf},wt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},dn={basic:{uniforms:Be([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Be([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new se(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Be([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Be([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Be([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new se(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Be([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Be([wt.points,wt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Be([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Be([wt.common,wt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Be([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Be([wt.sprite,wt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Be([wt.common,wt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Be([wt.lights,wt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};dn.physical={uniforms:Be([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Gs={r:0,b:0,g:0},Xn=new fn,bf=new Se;function wf(i,t,e,n,s,r,a){let o=new se(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(E){let b=E.isScene===!0?E.background:null;return b&&b.isTexture&&(b=(E.backgroundBlurriness>0?e:t).get(b)),b}function y(E){let b=!1,M=g(E);M===null?f(o,c):M&&M.isColor&&(f(M,1),b=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,a):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,b){let M=g(b);M&&(M.isCubeTexture||M.mapping===Er)?(h===void 0&&(h=new ge(new pn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Oi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xn.copy(b.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bf.makeRotationFromEuler(Xn)),h.material.toneMapped=ce.getTransfer(M.colorSpace)!==pe,(u!==M||d!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ge(new ni(2,2),new tn({name:"BackgroundMaterial",uniforms:Oi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ce.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function f(E,b){E.getRGB(Gs,Sl(i)),n.buffers.color.setClear(Gs.r,Gs.g,Gs.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),c=b,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,f(o,c)},render:y,addToRenderList:m}}function Ef(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(v,R,W,V,H){let J=!1,G=u(V,W,R);r!==G&&(r=G,l(r.object)),J=p(v,V,W,H),J&&g(v,V,W,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(v,R,W,V),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,R,W){let V=W.wireframe===!0,H=n[v.id];H===void 0&&(H={},n[v.id]=H);let J=H[R.id];J===void 0&&(J={},H[R.id]=J);let G=J[V];return G===void 0&&(G=d(c()),J[V]=G),G}function d(v){let R=[],W=[],V=[];for(let H=0;H<e;H++)R[H]=0,W[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:W,attributeDivisors:V,object:v,attributes:{},index:null}}function p(v,R,W,V){let H=r.attributes,J=R.attributes,G=0,st=W.getAttributes();for(let X in st)if(st[X].location>=0){let Tt=H[X],Nt=J[X];if(Nt===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(Nt=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(Nt=v.instanceColor)),Tt===void 0||Tt.attribute!==Nt||Nt&&Tt.data!==Nt.data)return!0;G++}return r.attributesNum!==G||r.index!==V}function g(v,R,W,V){let H={},J=R.attributes,G=0,st=W.getAttributes();for(let X in st)if(st[X].location>=0){let Tt=J[X];Tt===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(Tt=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(Tt=v.instanceColor));let Nt={};Nt.attribute=Tt,Tt&&Tt.data&&(Nt.data=Tt.data),H[X]=Nt,G++}r.attributes=H,r.attributesNum=G,r.index=V}function y(){let v=r.newAttributes;for(let R=0,W=v.length;R<W;R++)v[R]=0}function m(v){f(v,0)}function f(v,R){let W=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;W[v]=1,V[v]===0&&(i.enableVertexAttribArray(v),V[v]=1),H[v]!==R&&(i.vertexAttribDivisor(v,R),H[v]=R)}function E(){let v=r.newAttributes,R=r.enabledAttributes;for(let W=0,V=R.length;W<V;W++)R[W]!==v[W]&&(i.disableVertexAttribArray(W),R[W]=0)}function b(v,R,W,V,H,J,G){G===!0?i.vertexAttribIPointer(v,R,W,H,J):i.vertexAttribPointer(v,R,W,V,H,J)}function M(v,R,W,V){y();let H=V.attributes,J=W.getAttributes(),G=R.defaultAttributeValues;for(let st in J){let X=J[st];if(X.location>=0){let vt=H[st];if(vt===void 0&&(st==="instanceMatrix"&&v.instanceMatrix&&(vt=v.instanceMatrix),st==="instanceColor"&&v.instanceColor&&(vt=v.instanceColor)),vt!==void 0){let Tt=vt.normalized,Nt=vt.itemSize,Kt=t.get(vt);if(Kt===void 0)continue;let oe=Kt.buffer,Q=Kt.type,ut=Kt.bytesPerElement,ft=Q===i.INT||Q===i.UNSIGNED_INT||vt.gpuType===Bo;if(vt.isInterleavedBufferAttribute){let lt=vt.data,Bt=lt.stride,zt=vt.offset;if(lt.isInstancedInterleavedBuffer){for(let Zt=0;Zt<X.locationSize;Zt++)f(X.location+Zt,lt.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Zt=0;Zt<X.locationSize;Zt++)m(X.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Zt=0;Zt<X.locationSize;Zt++)b(X.location+Zt,Nt/X.locationSize,Q,Tt,Bt*ut,(zt+Nt/X.locationSize*Zt)*ut,ft)}else{if(vt.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)f(X.location+lt,vt.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let lt=0;lt<X.locationSize;lt++)m(X.location+lt);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let lt=0;lt<X.locationSize;lt++)b(X.location+lt,Nt/X.locationSize,Q,Tt,Nt*ut,Nt/X.locationSize*lt*ut,ft)}}else if(G!==void 0){let Tt=G[st];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(X.location,Tt);break;case 3:i.vertexAttrib3fv(X.location,Tt);break;case 4:i.vertexAttrib4fv(X.location,Tt);break;default:i.vertexAttrib1fv(X.location,Tt)}}}}E()}function z(){N();for(let v in n){let R=n[v];for(let W in R){let V=R[W];for(let H in V)h(V[H].object),delete V[H];delete R[W]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let W in R){let V=R[W];for(let H in V)h(V[H].object),delete V[H];delete R[W]}delete n[v.id]}function P(v){for(let R in n){let W=n[R];if(W[v.id]===void 0)continue;let V=W[v.id];for(let H in V)h(V[H].object),delete V[H];delete W[v.id]}}function N(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:w,dispose:z,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:m,disableUnusedAttributes:E}}function Tf(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Af(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==on&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let N=P===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==En&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Sn&&!N)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:z,maxSamples:C}}function Cf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mn,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,b=E*4,M=f.clippingState||null;c.value=M,M=h(g,d,b,p);for(let z=0;z!==b;++z)M[z]=e[z];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let f=p+y*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,M=p;b!==y;++b,M+=4)a.copy(u[b]).applyMatrix4(E,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Rf(i){let t=new WeakMap;function e(a,o){return o===Ma?a.mapping=Ii:o===Sa&&(a.mapping=Li),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ma||o===Sa)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new to(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bi=class extends hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wi=4,Tc=[.125,.215,.35,.446,.526,.582],$n=20,ea=new Bi,Ac=new se,na=null,ia=0,sa=0,ra=!1,Yn=(1+Math.sqrt(5))/2,bi=1/Yn,Cc=[new D(-Yn,bi,0),new D(Yn,bi,0),new D(-bi,0,Yn),new D(bi,0,Yn),new D(0,Yn,-bi),new D(0,Yn,bi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],zi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,sa),this._renderer.xr.enabled=ra,t.scissorTest=!1,Ws(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ii||t.mapping===Li?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:ci,format:on,colorSpace:Xi,depthBuffer:!1},s=Rc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pf(r)),this._blurMaterial=If(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,n,s){let o=new Ie(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ac),h.toneMapping=Fn,h.autoClear=!1;let p=new Fi({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new ge(new pn,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(Ac),y=!0);for(let f=0;f<6;f++){let E=f%3;E===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):E===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let b=this._cubeSize;Ws(s,E*b,f>2?b:0,b,b),h.setRenderTarget(s),y&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ii||t.mapping===Li;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Ws(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ea)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cc[(s-r-1)%Cc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ge(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$n-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):$n;m>$n&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$n}`);let f=[],E=0;for(let P=0;P<$n;++P){let N=P/y,w=Math.exp(-N*N/2);f.push(w),P===0?E+=w:P<m&&(E+=2*w)}for(let P=0;P<f.length;P++)f[P]=f[P]/E;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let M=this._sizeLods[s],z=3*M*(s>b-wi?s-b+wi:0),C=4*(this._cubeSize-M);Ws(e,z,C,3*M,2*M),c.setRenderTarget(e),c.render(u,ea)}};function Pf(i){let t=[],e=[],n=[],s=i,r=i-wi+1+Tc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-wi?c=Tc[a-i+wi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,m=2,f=1,E=new Float32Array(y*g*p),b=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let C=0;C<p;C++){let P=C%3*2/3-1,N=C>2?0:-1,w=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];E.set(w,y*g*C),b.set(d,m*g*C);let v=[C,C,C,C,C,C];M.set(v,f*g*C)}let z=new Fe;z.setAttribute("position",new Qe(E,y)),z.setAttribute("uv",new Qe(b,m)),z.setAttribute("faceIndex",new Qe(M,f)),t.push(z),s>wi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rc(i,t,e){let n=new ln(i,t,e);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ws(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function If(i,t,e){let n=new Float32Array($n),s=new D(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Pc(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Ic(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Wo(){return`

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
	`}function Lf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ma||c===Sa,h=c===Ii||c===Li;if(l||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new zi(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new zi(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Df(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Uf(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let m=0,f=y.length;m<f;m++)t.remove(y[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let y=p[g];for(let m=0,f=y.length;m<f;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,y=0;if(p!==null){let E=p.array;y=p.version;for(let b=0,M=E.length;b<M;b+=3){let z=E[b+0],C=E[b+1],P=E[b+2];d.push(z,C,C,P,P,z)}}else if(g!==void 0){let E=g.array;y=g.version;for(let b=0,M=E.length/3-1;b<M;b+=3){let z=b+0,C=b+1,P=b+2;d.push(z,C,C,P,P,z)}}else return;let m=new(yl(d)?lr:cr)(d,1);m.version=y;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Nf(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,y,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*y[E];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ff(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Of(i,t,e){let n=new WeakMap,s=new me;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let M=o.attributes.position.count*b,z=1;M>t.maxTextureSize&&(z=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let C=new Float32Array(M*z*4*u),P=new ar(C,M,z,u);P.type=Sn,P.needsUpdate=!0;let N=b*4;for(let v=0;v<u;v++){let R=m[v],W=f[v],V=E[v],H=M*z*4*v;for(let J=0;J<R.count;J++){let G=J*N;p===!0&&(s.fromBufferAttribute(R,J),C[H+G+0]=s.x,C[H+G+1]=s.y,C[H+G+2]=s.z,C[H+G+3]=0),g===!0&&(s.fromBufferAttribute(W,J),C[H+G+4]=s.x,C[H+G+5]=s.y,C[H+G+6]=s.z,C[H+G+7]=0),y===!0&&(s.fromBufferAttribute(V,J),C[H+G+8]=s.x,C[H+G+9]=s.y,C[H+G+10]=s.z,C[H+G+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new dt(M,z)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Bf(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var dr=class extends ke{constructor(t,e,n,s,r,a,o,c,l,h=Ai){if(h!==Ai&&h!==Ni)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ai&&(n=Qn),n===void 0&&h===Ni&&(n=Ui),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:cn,this.minFilter=c!==void 0?c:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wl=new ke,Lc=new dr(1,1),El=new ar,Tl=new ja,Al=new ur,Dc=[],Uc=[],Nc=new Float32Array(16),Fc=new Float32Array(9),Oc=new Float32Array(4);function Yi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dc[s];if(r===void 0&&(r=new Float32Array(s),Dc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ar(i,t){let e=Uc[t];e===void 0&&(e=new Int32Array(t),Uc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Vf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Hf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Gf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Oc.set(n),i.uniformMatrix2fv(this.addr,!1,Oc),Ce(e,n)}}function Wf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Fc.set(n),i.uniformMatrix3fv(this.addr,!1,Fc),Ce(e,n)}}function Xf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Nc.set(n),i.uniformMatrix4fv(this.addr,!1,Nc),Ce(e,n)}}function qf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Zf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Jf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function $f(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function jf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Qf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function tp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lc.compareFunction=vl,r=Lc):r=wl,e.setTexture2D(t||r,s)}function ep(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tl,s)}function np(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Al,s)}function ip(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||El,s)}function sp(i){switch(i){case 5126:return zf;case 35664:return kf;case 35665:return Vf;case 35666:return Hf;case 35674:return Gf;case 35675:return Wf;case 35676:return Xf;case 5124:case 35670:return qf;case 35667:case 35671:return Yf;case 35668:case 35672:return Zf;case 35669:case 35673:return Jf;case 5125:return $f;case 36294:return Kf;case 36295:return jf;case 36296:return Qf;case 35678:case 36198:case 36298:case 36306:case 35682:return tp;case 35679:case 36299:case 36307:return ep;case 35680:case 36300:case 36308:case 36293:return np;case 36289:case 36303:case 36311:case 36292:return ip}}function rp(i,t){i.uniform1fv(this.addr,t)}function ap(i,t){let e=Yi(t,this.size,2);i.uniform2fv(this.addr,e)}function op(i,t){let e=Yi(t,this.size,3);i.uniform3fv(this.addr,e)}function cp(i,t){let e=Yi(t,this.size,4);i.uniform4fv(this.addr,e)}function lp(i,t){let e=Yi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hp(i,t){let e=Yi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function up(i,t){let e=Yi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dp(i,t){i.uniform1iv(this.addr,t)}function fp(i,t){i.uniform2iv(this.addr,t)}function pp(i,t){i.uniform3iv(this.addr,t)}function mp(i,t){i.uniform4iv(this.addr,t)}function gp(i,t){i.uniform1uiv(this.addr,t)}function _p(i,t){i.uniform2uiv(this.addr,t)}function xp(i,t){i.uniform3uiv(this.addr,t)}function vp(i,t){i.uniform4uiv(this.addr,t)}function yp(i,t,e){let n=this.cache,s=t.length,r=Ar(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||wl,r[a])}function Mp(i,t,e){let n=this.cache,s=t.length,r=Ar(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tl,r[a])}function Sp(i,t,e){let n=this.cache,s=t.length,r=Ar(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Al,r[a])}function bp(i,t,e){let n=this.cache,s=t.length,r=Ar(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||El,r[a])}function wp(i){switch(i){case 5126:return rp;case 35664:return ap;case 35665:return op;case 35666:return cp;case 35674:return lp;case 35675:return hp;case 35676:return up;case 5124:case 35670:return dp;case 35667:case 35671:return fp;case 35668:case 35672:return pp;case 35669:case 35673:return mp;case 5125:return gp;case 36294:return _p;case 36295:return xp;case 36296:return vp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return Mp;case 35680:case 36300:case 36308:case 36293:return Sp;case 36289:case 36303:case 36311:case 36292:return bp}}var eo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sp(e.type)}},no=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wp(e.type)}},io=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},aa=/(\w+)(\])?(\[|\.)?/g;function Bc(i,t){i.seq.push(t),i.map[t.id]=t}function Ep(i,t,e){let n=i.name,s=n.length;for(aa.lastIndex=0;;){let r=aa.exec(n),a=aa.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Bc(e,l===void 0?new eo(o,i,t):new no(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new io(o),Bc(e,u)),e=u}}}var Ri=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ep(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tp=37297,Ap=0;function Cp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kc=new ee;function Rp(i){ce._getMatrix(kc,ce.workingColorSpace,i);let t=`mat3( ${kc.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Tr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Cp(i.getShaderSource(t),a)}else return s}function Pp(i,t){let e=Rp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ip(i,t){let e;switch(t){case nh:e="Linear";break;case ih:e="Reinhard";break;case sh:e="Cineon";break;case rh:e="ACESFilmic";break;case oh:e="AgX";break;case Oo:e="Neutral";break;case ah:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xs=new D;function Lp(){ce.getLuminanceCoefficients(Xs);let i=Xs.x.toFixed(4),t=Xs.y.toFixed(4),e=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rs).join(`
`)}function Up(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Np(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function rs(i){return i!==""}function Hc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fp=/^[ \t]*#include +<([\w\d./]+)>/gm;function so(i){return i.replace(Fp,Bp)}var Op=new Map;function Bp(i,t){let e=ne[t];if(e===void 0){let n=Op.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return so(e)}var zp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(i){return i.replace(zp,kp)}function kp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Vp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ii:case Li:t="ENVMAP_TYPE_CUBE";break;case Er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gp(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Li&&(t="ENVMAP_MODE_REFRACTION"),t}function Wp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case al:t="ENVMAP_BLENDING_MULTIPLY";break;case th:t="ENVMAP_BLENDING_MIX";break;case eh:t="ENVMAP_BLENDING_ADD";break}return t}function Xp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qp(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Vp(e),l=Hp(e),h=Gp(e),u=Wp(e),d=Xp(e),p=Dp(e),g=Up(r),y=s.createProgram(),m,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rs).join(`
`),f.length>0&&(f+=`
`)):(m=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),f=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Ip("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Pp("linearToOutputTexel",e.outputColorSpace),Lp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rs).join(`
`)),a=so(a),a=Hc(a,e),a=Gc(a,e),o=so(o),o=Hc(o,e),o=Gc(o,e),a=Wc(a),o=Wc(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=E+m+a,M=E+f+o,z=zc(s,s.VERTEX_SHADER,b),C=zc(s,s.FRAGMENT_SHADER,M);s.attachShader(y,z),s.attachShader(y,C),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(R){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(y).trim(),V=s.getShaderInfoLog(z).trim(),H=s.getShaderInfoLog(C).trim(),J=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,z,C);else{let st=Vc(s,z,"vertex"),X=Vc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+st+`
`+X)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(V===""||H==="")&&(G=!1);G&&(R.diagnostics={runnable:J,programLog:W,vertexShader:{log:V,prefix:m},fragmentShader:{log:H,prefix:f}})}s.deleteShader(z),s.deleteShader(C),N=new Ri(s,y),w=Np(s,y)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,Tp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ap++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=z,this.fragmentShader=C,this}var Yp=0,ro=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ao(t),e.set(t,n)),n}},ao=class{constructor(t){this.id=Yp++,this.code=t,this.usedTimes=0}};function Zp(i,t,e,n,s,r,a){let o=new fs,c=new ro,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,v,R,W,V){let H=W.fog,J=V.geometry,G=w.isMeshStandardMaterial?W.environment:null,st=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),X=st&&st.mapping===Er?st.image.height:null,vt=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let Tt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Nt=Tt!==void 0?Tt.length:0,Kt=0;J.morphAttributes.position!==void 0&&(Kt=1),J.morphAttributes.normal!==void 0&&(Kt=2),J.morphAttributes.color!==void 0&&(Kt=3);let oe,Q,ut,ft;if(vt){let ie=dn[vt];oe=ie.vertexShader,Q=ie.fragmentShader}else oe=w.vertexShader,Q=w.fragmentShader,c.update(w),ut=c.getVertexShaderID(w),ft=c.getFragmentShaderID(w);let lt=i.getRenderTarget(),Bt=i.state.buffers.depth.getReversed(),zt=V.isInstancedMesh===!0,Zt=V.isBatchedMesh===!0,ae=!!w.map,tt=!!w.matcap,rt=!!st,T=!!w.aoMap,Ft=!!w.lightMap,it=!!w.bumpMap,It=!!w.normalMap,pt=!!w.displacementMap,qt=!!w.emissiveMap,Pt=!!w.metalnessMap,S=!!w.roughnessMap,x=w.anisotropy>0,B=w.clearcoat>0,Z=w.dispersion>0,nt=w.iridescence>0,K=w.sheen>0,Ut=w.transmission>0,yt=x&&!!w.anisotropyMap,Ct=B&&!!w.clearcoatMap,te=B&&!!w.clearcoatNormalMap,ct=B&&!!w.clearcoatRoughnessMap,Lt=nt&&!!w.iridescenceMap,Gt=nt&&!!w.iridescenceThicknessMap,Yt=K&&!!w.sheenColorMap,Dt=K&&!!w.sheenRoughnessMap,re=!!w.specularMap,jt=!!w.specularColorMap,ue=!!w.specularIntensityMap,U=Ut&&!!w.transmissionMap,St=Ut&&!!w.thicknessMap,q=!!w.gradientMap,et=!!w.alphaMap,bt=w.alphaTest>0,Et=!!w.alphaHash,Qt=!!w.extensions,ve=Fn;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ve=i.toneMapping);let we={shaderID:vt,shaderType:w.type,shaderName:w.name,vertexShader:oe,fragmentShader:Q,defines:w.defines,customVertexShaderID:ut,customFragmentShaderID:ft,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Zt,batchingColor:Zt&&V._colorsTexture!==null,instancing:zt,instancingColor:zt&&V.instanceColor!==null,instancingMorph:zt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Xi,alphaToCoverage:!!w.alphaToCoverage,map:ae,matcap:tt,envMap:rt,envMapMode:rt&&st.mapping,envMapCubeUVHeight:X,aoMap:T,lightMap:Ft,bumpMap:it,normalMap:It,displacementMap:d&&pt,emissiveMap:qt,normalMapObjectSpace:It&&w.normalMapType===uh,normalMapTangentSpace:It&&w.normalMapType===xl,metalnessMap:Pt,roughnessMap:S,anisotropy:x,anisotropyMap:yt,clearcoat:B,clearcoatMap:Ct,clearcoatNormalMap:te,clearcoatRoughnessMap:ct,dispersion:Z,iridescence:nt,iridescenceMap:Lt,iridescenceThicknessMap:Gt,sheen:K,sheenColorMap:Yt,sheenRoughnessMap:Dt,specularMap:re,specularColorMap:jt,specularIntensityMap:ue,transmission:Ut,transmissionMap:U,thicknessMap:St,gradientMap:q,opaque:w.transparent===!1&&w.blending===Ti&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:bt,alphaHash:Et,combine:w.combine,mapUv:ae&&y(w.map.channel),aoMapUv:T&&y(w.aoMap.channel),lightMapUv:Ft&&y(w.lightMap.channel),bumpMapUv:it&&y(w.bumpMap.channel),normalMapUv:It&&y(w.normalMap.channel),displacementMapUv:pt&&y(w.displacementMap.channel),emissiveMapUv:qt&&y(w.emissiveMap.channel),metalnessMapUv:Pt&&y(w.metalnessMap.channel),roughnessMapUv:S&&y(w.roughnessMap.channel),anisotropyMapUv:yt&&y(w.anisotropyMap.channel),clearcoatMapUv:Ct&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:te&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&y(w.sheenRoughnessMap.channel),specularMapUv:re&&y(w.specularMap.channel),specularColorMapUv:jt&&y(w.specularColorMap.channel),specularIntensityMapUv:ue&&y(w.specularIntensityMap.channel),transmissionMapUv:U&&y(w.transmissionMap.channel),thicknessMapUv:St&&y(w.thicknessMap.channel),alphaMapUv:et&&y(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(It||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!J.attributes.uv&&(ae||et),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Bt,skinning:V.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:Kt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:ae&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===pe,decodeVideoTextureEmissive:qt&&w.emissiveMap.isVideoTexture===!0&&ce.getTransfer(w.emissiveMap.colorSpace)===pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ye,flipSided:w.side===Ne,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Qt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&w.extensions.multiDraw===!0||Zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function f(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)v.push(R),v.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(E(v,w),b(v,w),v.push(i.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function E(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function b(w,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){let v=g[w.type],R;if(v){let W=dn[v];R=Oh.clone(W.uniforms)}else R=w.uniforms;return R}function z(w,v){let R;for(let W=0,V=h.length;W<V;W++){let H=h[W];if(H.cacheKey===v){R=H,++R.usedTimes;break}}return R===void 0&&(R=new qp(i,v,w,r),h.push(R)),R}function C(w){if(--w.usedTimes===0){let v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function P(w){c.remove(w)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:z,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:N}}function Jp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $p(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,y,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=y,f.group=m),t++,f}function o(u,d,p,g,y,m){let f=a(u,d,p,g,y,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,y,m){let f=a(u,d,p,g,y,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||$p),n.length>1&&n.sort(d||qc),s.length>1&&s.sort(d||qc)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Kp(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Yc,i.set(n,[a])):s>=r.length?(a=new Yc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function jp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new se};break;case"SpotLight":e={position:new D,direction:new D,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Qp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tm=0;function em(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nm(i){let t=new jp,e=Qp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new Se,a=new Se;function o(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,E=0,b=0,M=0,z=0,C=0,P=0;l.sort(em);for(let w=0,v=l.length;w<v;w++){let R=l[w],W=R.color,V=R.intensity,H=R.distance,J=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=W.r*V,u+=W.g*V,d+=W.b*V;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],V);P++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let st=R.shadow,X=e.get(R);X.shadowIntensity=st.intensity,X.shadowBias=st.bias,X.shadowNormalBias=st.normalBias,X.shadowRadius=st.radius,X.shadowMapSize=st.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=R.shadow.matrix,E++}n.directional[p]=G,p++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(W).multiplyScalar(V),G.distance=H,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[y]=G;let st=R.shadow;if(R.map&&(n.spotLightMap[z]=R.map,z++,st.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[y]=st.matrix,R.castShadow){let X=e.get(R);X.shadowIntensity=st.intensity,X.shadowBias=st.bias,X.shadowNormalBias=st.normalBias,X.shadowRadius=st.radius,X.shadowMapSize=st.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=J,M++}y++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(W).multiplyScalar(V),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=G,m++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let st=R.shadow,X=e.get(R);X.shadowIntensity=st.intensity,X.shadowBias=st.bias,X.shadowNormalBias=st.normalBias,X.shadowRadius=st.radius,X.shadowMapSize=st.mapSize,X.shadowCameraNear=st.camera.near,X.shadowCameraFar=st.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=G,g++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(V),G.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[f]=G,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==p||N.pointLength!==g||N.spotLength!==y||N.rectAreaLength!==m||N.hemiLength!==f||N.numDirectionalShadows!==E||N.numPointShadows!==b||N.numSpotShadows!==M||N.numSpotMaps!==z||N.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+z-C,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,N.directionalLength=p,N.pointLength=g,N.spotLength=y,N.rectAreaLength=m,N.hemiLength=f,N.numDirectionalShadows=E,N.numPointShadows=b,N.numSpotShadows=M,N.numSpotMaps=z,N.numLightProbes=P,n.version=tm++)}function c(l,h){let u=0,d=0,p=0,g=0,y=0,m=h.matrixWorldInverse;for(let f=0,E=l.length;f<E;f++){let b=l[f];if(b.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(b.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:n}}function Zc(i){let t=new nm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function im(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zc(i),t.set(s,[o])):r>=a.length?(o=new Zc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var oo=class extends ei{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},co=class extends ei{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},sm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rm=`uniform sampler2D shadow_pass;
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
}`;function am(i,t,e){let n=new ps,s=new dt,r=new dt,a=new me,o=new oo({depthPacking:hh}),c=new co,l={},h=e.maxTextureSize,u={[On]:Ne,[Ne]:On,[Ye]:Ye},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:sm,fragmentShader:rm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let f=this.type;this.render=function(C,P,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let w=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Nn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let V=f!==yn&&this.type===yn,H=f===yn&&this.type!==yn;for(let J=0,G=C.length;J<G;J++){let st=C[J],X=st.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let vt=X.getFrameExtents();if(s.multiply(vt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/vt.x),s.x=r.x*vt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/vt.y),s.y=r.y*vt.y,X.mapSize.y=r.y)),X.map===null||V===!0||H===!0){let Nt=this.type!==yn?{minFilter:cn,magFilter:cn}:{};X.map!==null&&X.map.dispose(),X.map=new ln(s.x,s.y,Nt),X.map.texture.name=st.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let Tt=X.getViewportCount();for(let Nt=0;Nt<Tt;Nt++){let Kt=X.getViewport(Nt);a.set(r.x*Kt.x,r.y*Kt.y,r.x*Kt.z,r.y*Kt.w),W.viewport(a),X.updateMatrices(st,Nt),n=X.getFrustum(),M(P,N,X.camera,st,this.type)}X.isPointLightShadow!==!0&&this.type===yn&&E(X,N),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,v,R)};function E(C,P){let N=t.update(y);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ln(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,N,d,y,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,N,p,y,null)}function b(C,P,N,w){let v=null,R=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)v=R;else if(v=N.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let W=v.uuid,V=P.uuid,H=l[W];H===void 0&&(H={},l[W]=H);let J=H[V];J===void 0&&(J=v.clone(),H[V]=J,P.addEventListener("dispose",z)),v=J}if(v.visible=P.visible,v.wireframe=P.wireframe,w===yn?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:u[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,N.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let W=i.properties.get(v);W.light=N}return v}function M(C,P,N,w,v){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===yn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);let V=t.update(C),H=C.material;if(Array.isArray(H)){let J=V.groups;for(let G=0,st=J.length;G<st;G++){let X=J[G],vt=H[X.materialIndex];if(vt&&vt.visible){let Tt=b(C,vt,w,v);C.onBeforeShadow(i,C,P,N,V,Tt,X),i.renderBufferDirect(N,null,V,Tt,C,X),C.onAfterShadow(i,C,P,N,V,Tt,X)}}}else if(H.visible){let J=b(C,H,w,v);C.onBeforeShadow(i,C,P,N,V,J,null),i.renderBufferDirect(N,null,V,J,C,null),C.onAfterShadow(i,C,P,N,V,J,null)}}let W=C.children;for(let V=0,H=W.length;V<H;V++)M(W[V],P,N,w,v)}function z(C){C.target.removeEventListener("dispose",z);for(let N in l){let w=l[N],v=C.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var om={[pa]:ma,[ga]:va,[_a]:ya,[Pi]:xa,[ma]:pa,[va]:ga,[ya]:_a,[xa]:Pi};function cm(i,t){function e(){let U=!1,St=new me,q=null,et=new me(0,0,0,0);return{setMask:function(bt){q!==bt&&!U&&(i.colorMask(bt,bt,bt,bt),q=bt)},setLocked:function(bt){U=bt},setClear:function(bt,Et,Qt,ve,we){we===!0&&(bt*=ve,Et*=ve,Qt*=ve),St.set(bt,Et,Qt,ve),et.equals(St)===!1&&(i.clearColor(bt,Et,Qt,ve),et.copy(St))},reset:function(){U=!1,q=null,et.set(-1,0,0,0)}}}function n(){let U=!1,St=!1,q=null,et=null,bt=null;return{setReversed:function(Et){if(St!==Et){let Qt=t.get("EXT_clip_control");St?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);let ve=bt;bt=null,this.setClear(ve)}St=Et},getReversed:function(){return St},setTest:function(Et){Et?lt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(Et){q!==Et&&!U&&(i.depthMask(Et),q=Et)},setFunc:function(Et){if(St&&(Et=om[Et]),et!==Et){switch(Et){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case Pi:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=Et}},setLocked:function(Et){U=Et},setClear:function(Et){bt!==Et&&(St&&(Et=1-Et),i.clearDepth(Et),bt=Et)},reset:function(){U=!1,q=null,et=null,bt=null,St=!1}}}function s(){let U=!1,St=null,q=null,et=null,bt=null,Et=null,Qt=null,ve=null,we=null;return{setTest:function(ie){U||(ie?lt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(ie){St!==ie&&!U&&(i.stencilMask(ie),St=ie)},setFunc:function(ie,Ve,Ee){(q!==ie||et!==Ve||bt!==Ee)&&(i.stencilFunc(ie,Ve,Ee),q=ie,et=Ve,bt=Ee)},setOp:function(ie,Ve,Ee){(Et!==ie||Qt!==Ve||ve!==Ee)&&(i.stencilOp(ie,Ve,Ee),Et=ie,Qt=Ve,ve=Ee)},setLocked:function(ie){U=ie},setClear:function(ie){we!==ie&&(i.clearStencil(ie),we=ie)},reset:function(){U=!1,St=null,q=null,et=null,bt=null,Et=null,Qt=null,ve=null,we=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,E=null,b=null,M=null,z=null,C=null,P=new se(0,0,0),N=0,w=!1,v=null,R=null,W=null,V=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,st=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=st>=1):X.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=st>=2);let vt=null,Tt={},Nt=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),oe=new me().fromArray(Nt),Q=new me().fromArray(Kt);function ut(U,St,q,et){let bt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(U,Et),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<q;Qt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(St+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return Et}let ft={};ft[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Pi),it(!1),It($o),lt(i.CULL_FACE),T(Nn);function lt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Bt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function zt(U,St){return u[U]!==St?(i.bindFramebuffer(U,St),u[U]=St,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=St),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Zt(U,St){let q=p,et=!1;if(U){q=d.get(St),q===void 0&&(q=[],d.set(St,q));let bt=U.textures;if(q.length!==bt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Qt=bt.length;Et<Qt;Et++)q[Et]=i.COLOR_ATTACHMENT0+Et;q.length=bt.length,et=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,et=!0);et&&i.drawBuffers(q)}function ae(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let tt={[Zn]:i.FUNC_ADD,[Ol]:i.FUNC_SUBTRACT,[Bl]:i.FUNC_REVERSE_SUBTRACT};tt[zl]=i.MIN,tt[kl]=i.MAX;let rt={[Vl]:i.ZERO,[Hl]:i.ONE,[Gl]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[Jl]:i.SRC_ALPHA_SATURATE,[Yl]:i.DST_COLOR,[Xl]:i.DST_ALPHA,[Wl]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[Zl]:i.ONE_MINUS_DST_COLOR,[ql]:i.ONE_MINUS_DST_ALPHA,[$l]:i.CONSTANT_COLOR,[Kl]:i.ONE_MINUS_CONSTANT_COLOR,[jl]:i.CONSTANT_ALPHA,[Ql]:i.ONE_MINUS_CONSTANT_ALPHA};function T(U,St,q,et,bt,Et,Qt,ve,we,ie){if(U===Nn){y===!0&&(Bt(i.BLEND),y=!1);return}if(y===!1&&(lt(i.BLEND),y=!0),U!==Fl){if(U!==m||ie!==w){if((f!==Zn||M!==Zn)&&(i.blendEquation(i.FUNC_ADD),f=Zn,M=Zn),ie)switch(U){case Ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,b=null,z=null,C=null,P.set(0,0,0),N=0,m=U,w=ie}return}bt=bt||St,Et=Et||q,Qt=Qt||et,(St!==f||bt!==M)&&(i.blendEquationSeparate(tt[St],tt[bt]),f=St,M=bt),(q!==E||et!==b||Et!==z||Qt!==C)&&(i.blendFuncSeparate(rt[q],rt[et],rt[Et],rt[Qt]),E=q,b=et,z=Et,C=Qt),(ve.equals(P)===!1||we!==N)&&(i.blendColor(ve.r,ve.g,ve.b,we),P.copy(ve),N=we),m=U,w=!1}function Ft(U,St){U.side===Ye?Bt(i.CULL_FACE):lt(i.CULL_FACE);let q=U.side===Ne;St&&(q=!q),it(q),U.blending===Ti&&U.transparent===!1?T(Nn):T(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let et=U.stencilWrite;o.setTest(et),et&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),qt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function It(U){U!==Ul?(lt(i.CULL_FACE),U!==R&&(U===$o?i.cullFace(i.BACK):U===Nl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),R=U}function pt(U){U!==W&&(G&&i.lineWidth(U),W=U)}function qt(U,St,q){U?(lt(i.POLYGON_OFFSET_FILL),(V!==St||H!==q)&&(i.polygonOffset(St,q),V=St,H=q)):Bt(i.POLYGON_OFFSET_FILL)}function Pt(U){U?lt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function S(U){U===void 0&&(U=i.TEXTURE0+J-1),vt!==U&&(i.activeTexture(U),vt=U)}function x(U,St,q){q===void 0&&(vt===null?q=i.TEXTURE0+J-1:q=vt);let et=Tt[q];et===void 0&&(et={type:void 0,texture:void 0},Tt[q]=et),(et.type!==U||et.texture!==St)&&(vt!==q&&(i.activeTexture(q),vt=q),i.bindTexture(U,St||ft[U]),et.type=U,et.texture=St)}function B(){let U=Tt[vt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(U){oe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),oe.copy(U))}function Dt(U){Q.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Q.copy(U))}function re(U,St){let q=l.get(St);q===void 0&&(q=new WeakMap,l.set(St,q));let et=q.get(U);et===void 0&&(et=i.getUniformBlockIndex(St,U.name),q.set(U,et))}function jt(U,St){let et=l.get(St).get(U);c.get(St)!==et&&(i.uniformBlockBinding(St,et,U.__bindingPointIndex),c.set(St,et))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},vt=null,Tt={},u={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,E=null,b=null,M=null,z=null,C=null,P=new se(0,0,0),N=0,w=!1,v=null,R=null,W=null,V=null,H=null,oe.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Bt,bindFramebuffer:zt,drawBuffers:Zt,useProgram:ae,setBlending:T,setMaterial:Ft,setFlipSided:it,setCullFace:It,setLineWidth:pt,setPolygonOffset:qt,setScissorTest:Pt,activeTexture:S,bindTexture:x,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:nt,texImage2D:Lt,texImage3D:Gt,updateUBOMapping:re,uniformBlockBinding:jt,texStorage2D:te,texStorage3D:ct,texSubImage2D:K,texSubImage3D:Ut,compressedTexSubImage2D:yt,compressedTexSubImage3D:Ct,scissor:Yt,viewport:Dt,reset:ue}}function Jc(i,t,e,n){let s=lm(n);switch(e){case ul:return i*t;case fl:return i*t;case pl:return i*t*2;case ml:return i*t/s.components*s.byteLength;case Vo:return i*t/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case Ho:return i*t*2/s.components*s.byteLength;case dl:return i*t*3/s.components*s.byteLength;case on:return i*t*4/s.components*s.byteLength;case Go:return i*t*4/s.components*s.byteLength;case $s:case Ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case ba:case Ea:return Math.max(i,8)*Math.max(t,8)/2;case Aa:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tr:case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _l:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ya:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lm(i){switch(i){case En:case cl:return{byteLength:1,components:1};case us:case ll:case ci:return{byteLength:2,components:1};case zo:case ko:return{byteLength:2,components:4};case Qn:case Bo:case Sn:return{byteLength:4,components:1};case hl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function hm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return p?new OffscreenCanvas(S,x):sr("canvas")}function y(S,x,B){let Z=1,nt=Pt(S);if((nt.width>B||nt.height>B)&&(Z=B/Math.max(nt.width,nt.height)),Z<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let K=Math.floor(Z*nt.width),Ut=Math.floor(Z*nt.height);u===void 0&&(u=g(K,Ut));let yt=x?g(K,Ut):u;return yt.width=K,yt.height=Ut,yt.getContext("2d").drawImage(S,0,0,K,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+Ut+")."),yt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),S;return S}function m(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function E(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(S,x,B,Z,nt=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let K=x;if(x===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),x===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),x===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),x===i.RGBA){let Ut=nt?Tr:ce.getTransfer(Z);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=Ut===pe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(S,x){let B;return S?x===null||x===Qn||x===Ui?B=i.DEPTH24_STENCIL8:x===Sn?B=i.DEPTH32F_STENCIL8:x===us&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Qn||x===Ui?B=i.DEPTH_COMPONENT24:x===Sn?B=i.DEPTH_COMPONENT32F:x===us&&(B=i.DEPTH_COMPONENT16),B}function z(S,x){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==cn&&S.minFilter!==Ze?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function C(S){let x=S.target;x.removeEventListener("dispose",C),N(x),x.isVideoTexture&&h.delete(x)}function P(S){let x=S.target;x.removeEventListener("dispose",P),v(x)}function N(S){let x=n.get(S);if(x.__webglInit===void 0)return;let B=S.source,Z=d.get(B);if(Z){let nt=Z[x.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(S),Object.keys(Z).length===0&&d.delete(B)}n.remove(S)}function w(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let B=S.source,Z=d.get(B);delete Z[x.__cacheKey],a.memory.textures--}function v(S){let x=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let nt=0;nt<x.__webglFramebuffer[Z].length;nt++)i.deleteFramebuffer(x.__webglFramebuffer[Z][nt]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=S.textures;for(let Z=0,nt=B.length;Z<nt;Z++){let K=n.get(B[Z]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(B[Z])}n.remove(S)}let R=0;function W(){R=0}function V(){let S=R;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),R+=1,S}function H(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function J(S,x){let B=n.get(S);if(S.isVideoTexture&&pt(S),S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){let Z=S.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(B,S,x);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function G(S,x){let B=n.get(S);if(S.version>0&&B.__version!==S.version){Q(B,S,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function st(S,x){let B=n.get(S);if(S.version>0&&B.__version!==S.version){Q(B,S,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function X(S,x){let B=n.get(S);if(S.version>0&&B.__version!==S.version){ut(B,S,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let vt={[Di]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[hs]:i.MIRRORED_REPEAT},Tt={[cn]:i.NEAREST,[ch]:i.NEAREST_MIPMAP_NEAREST,[Es]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[Ir]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Nt={[dh]:i.NEVER,[xh]:i.ALWAYS,[fh]:i.LESS,[vl]:i.LEQUAL,[ph]:i.EQUAL,[_h]:i.GEQUAL,[mh]:i.GREATER,[gh]:i.NOTEQUAL};function Kt(S,x){if(x.type===Sn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ze||x.magFilter===Ir||x.magFilter===Es||x.magFilter===jn||x.minFilter===Ze||x.minFilter===Ir||x.minFilter===Es||x.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,vt[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,vt[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,vt[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,Tt[x.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,Tt[x.minFilter]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Nt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===cn||x.minFilter!==Es&&x.minFilter!==jn||x.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function oe(S,x){let B=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",C));let Z=x.source,nt=d.get(Z);nt===void 0&&(nt={},d.set(Z,nt));let K=H(x);if(K!==S.__cacheKey){nt[K]===void 0&&(nt[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),nt[K].usedTimes++;let Ut=nt[S.__cacheKey];Ut!==void 0&&(nt[S.__cacheKey].usedTimes--,Ut.usedTimes===0&&w(x)),S.__cacheKey=K,S.__webglTexture=nt[K].texture}return B}function Q(S,x,B){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);let nt=oe(S,x),K=x.source;e.bindTexture(Z,S.__webglTexture,i.TEXTURE0+B);let Ut=n.get(K);if(K.version!==Ut.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);let yt=ce.getPrimaries(ce.workingColorSpace),Ct=x.colorSpace===Un?null:ce.getPrimaries(x.colorSpace),te=x.colorSpace===Un||yt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ct=y(x.image,!1,s.maxTextureSize);ct=qt(x,ct);let Lt=r.convert(x.format,x.colorSpace),Gt=r.convert(x.type),Yt=b(x.internalFormat,Lt,Gt,x.colorSpace,x.isVideoTexture);Kt(Z,x);let Dt,re=x.mipmaps,jt=x.isVideoTexture!==!0,ue=Ut.__version===void 0||nt===!0,U=K.dataReady,St=z(x,ct);if(x.isDepthTexture)Yt=M(x.format===Ni,x.type),ue&&(jt?e.texStorage2D(i.TEXTURE_2D,1,Yt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Yt,ct.width,ct.height,0,Lt,Gt,null));else if(x.isDataTexture)if(re.length>0){jt&&ue&&e.texStorage2D(i.TEXTURE_2D,St,Yt,re[0].width,re[0].height);for(let q=0,et=re.length;q<et;q++)Dt=re[q],jt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Dt.width,Dt.height,Lt,Gt,Dt.data):e.texImage2D(i.TEXTURE_2D,q,Yt,Dt.width,Dt.height,0,Lt,Gt,Dt.data);x.generateMipmaps=!1}else jt?(ue&&e.texStorage2D(i.TEXTURE_2D,St,Yt,ct.width,ct.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,Lt,Gt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Yt,ct.width,ct.height,0,Lt,Gt,ct.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){jt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Yt,re[0].width,re[0].height,ct.depth);for(let q=0,et=re.length;q<et;q++)if(Dt=re[q],x.format!==on)if(Lt!==null)if(jt){if(U)if(x.layerUpdates.size>0){let bt=Jc(Dt.width,Dt.height,x.format,x.type);for(let Et of x.layerUpdates){let Qt=Dt.data.subarray(Et*bt/Dt.data.BYTES_PER_ELEMENT,(Et+1)*bt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,Et,Dt.width,Dt.height,1,Lt,Qt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Dt.width,Dt.height,ct.depth,Lt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Yt,Dt.width,Dt.height,ct.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Dt.width,Dt.height,ct.depth,Lt,Gt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Yt,Dt.width,Dt.height,ct.depth,0,Lt,Gt,Dt.data)}else{jt&&ue&&e.texStorage2D(i.TEXTURE_2D,St,Yt,re[0].width,re[0].height);for(let q=0,et=re.length;q<et;q++)Dt=re[q],x.format!==on?Lt!==null?jt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Dt.width,Dt.height,Lt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Yt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Dt.width,Dt.height,Lt,Gt,Dt.data):e.texImage2D(i.TEXTURE_2D,q,Yt,Dt.width,Dt.height,0,Lt,Gt,Dt.data)}else if(x.isDataArrayTexture)if(jt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Yt,ct.width,ct.height,ct.depth),U)if(x.layerUpdates.size>0){let q=Jc(ct.width,ct.height,x.format,x.type);for(let et of x.layerUpdates){let bt=ct.data.subarray(et*q/ct.data.BYTES_PER_ELEMENT,(et+1)*q/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ct.width,ct.height,1,Lt,Gt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Lt,Gt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Yt,ct.width,ct.height,ct.depth,0,Lt,Gt,ct.data);else if(x.isData3DTexture)jt?(ue&&e.texStorage3D(i.TEXTURE_3D,St,Yt,ct.width,ct.height,ct.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Lt,Gt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Yt,ct.width,ct.height,ct.depth,0,Lt,Gt,ct.data);else if(x.isFramebufferTexture){if(ue)if(jt)e.texStorage2D(i.TEXTURE_2D,St,Yt,ct.width,ct.height);else{let q=ct.width,et=ct.height;for(let bt=0;bt<St;bt++)e.texImage2D(i.TEXTURE_2D,bt,Yt,q,et,0,Lt,Gt,null),q>>=1,et>>=1}}else if(re.length>0){if(jt&&ue){let q=Pt(re[0]);e.texStorage2D(i.TEXTURE_2D,St,Yt,q.width,q.height)}for(let q=0,et=re.length;q<et;q++)Dt=re[q],jt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Lt,Gt,Dt):e.texImage2D(i.TEXTURE_2D,q,Yt,Lt,Gt,Dt);x.generateMipmaps=!1}else if(jt){if(ue){let q=Pt(ct);e.texStorage2D(i.TEXTURE_2D,St,Yt,q.width,q.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Gt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Yt,Lt,Gt,ct);m(x)&&f(Z),Ut.__version=K.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function ut(S,x,B){if(x.image.length!==6)return;let Z=oe(S,x),nt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+B);let K=n.get(nt);if(nt.version!==K.__version||Z===!0){e.activeTexture(i.TEXTURE0+B);let Ut=ce.getPrimaries(ce.workingColorSpace),yt=x.colorSpace===Un?null:ce.getPrimaries(x.colorSpace),Ct=x.colorSpace===Un||Ut===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let te=x.isCompressedTexture||x.image[0].isCompressedTexture,ct=x.image[0]&&x.image[0].isDataTexture,Lt=[];for(let et=0;et<6;et++)!te&&!ct?Lt[et]=y(x.image[et],!0,s.maxCubemapSize):Lt[et]=ct?x.image[et].image:x.image[et],Lt[et]=qt(x,Lt[et]);let Gt=Lt[0],Yt=r.convert(x.format,x.colorSpace),Dt=r.convert(x.type),re=b(x.internalFormat,Yt,Dt,x.colorSpace),jt=x.isVideoTexture!==!0,ue=K.__version===void 0||Z===!0,U=nt.dataReady,St=z(x,Gt);Kt(i.TEXTURE_CUBE_MAP,x);let q;if(te){jt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,re,Gt.width,Gt.height);for(let et=0;et<6;et++){q=Lt[et].mipmaps;for(let bt=0;bt<q.length;bt++){let Et=q[bt];x.format!==on?Yt!==null?jt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,0,0,Et.width,Et.height,Yt,Et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,re,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,0,0,Et.width,Et.height,Yt,Dt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,re,Et.width,Et.height,0,Yt,Dt,Et.data)}}}else{if(q=x.mipmaps,jt&&ue){q.length>0&&St++;let et=Pt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,re,et.width,et.height)}for(let et=0;et<6;et++)if(ct){jt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Lt[et].width,Lt[et].height,Yt,Dt,Lt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,Lt[et].width,Lt[et].height,0,Yt,Dt,Lt[et].data);for(let bt=0;bt<q.length;bt++){let Qt=q[bt].image[et].image;jt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,0,0,Qt.width,Qt.height,Yt,Dt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,re,Qt.width,Qt.height,0,Yt,Dt,Qt.data)}}else{jt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Yt,Dt,Lt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,re,Yt,Dt,Lt[et]);for(let bt=0;bt<q.length;bt++){let Et=q[bt];jt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,0,0,Yt,Dt,Et.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,re,Yt,Dt,Et.image[et])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),K.__version=nt.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function ft(S,x,B,Z,nt,K){let Ut=r.convert(B.format,B.colorSpace),yt=r.convert(B.type),Ct=b(B.internalFormat,Ut,yt,B.colorSpace),te=n.get(x),ct=n.get(B);if(ct.__renderTarget=x,!te.__hasExternalTextures){let Lt=Math.max(1,x.width>>K),Gt=Math.max(1,x.height>>K);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,Ct,Lt,Gt,x.depth,0,Ut,yt,null):e.texImage2D(nt,K,Ct,Lt,Gt,0,Ut,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),It(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,nt,ct.__webglTexture,0,it(x)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,nt,ct.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(S,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let Z=x.depthTexture,nt=Z&&Z.isDepthTexture?Z.type:null,K=M(x.stencilBuffer,nt),Ut=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=it(x);It(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,K,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,S)}else{let Z=x.textures;for(let nt=0;nt<Z.length;nt++){let K=Z[nt],Ut=r.convert(K.format,K.colorSpace),yt=r.convert(K.type),Ct=b(K.internalFormat,Ut,yt,K.colorSpace),te=it(x);B&&It(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Ct,x.width,x.height):It(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Ct,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);let nt=Z.__webglTexture,K=it(x);if(x.depthTexture.format===Ai)It(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(x.depthTexture.format===Ni)It(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function zt(S){let x=n.get(S),B=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let Z=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let nt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",nt)};Z.addEventListener("dispose",nt),x.__depthDisposeCallback=nt}x.__boundDepthTexture=Z}if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Bt(x.__webglFramebuffer,S)}else if(B){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),lt(x.__webglDepthbuffer[Z],S,!1);else{let nt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),lt(x.__webglDepthbuffer,S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(S,x,B){let Z=n.get(S);x!==void 0&&ft(Z.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&zt(S)}function ae(S){let x=S.texture,B=n.get(S),Z=n.get(x);S.addEventListener("dispose",P);let nt=S.textures,K=S.isWebGLCubeRenderTarget===!0,Ut=nt.length>1;if(Ut||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,a.memory.textures++),K){B.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[yt]=[];for(let Ct=0;Ct<x.mipmaps.length;Ct++)B.__webglFramebuffer[yt][Ct]=i.createFramebuffer()}else B.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let yt=0;yt<x.mipmaps.length;yt++)B.__webglFramebuffer[yt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let yt=0,Ct=nt.length;yt<Ct;yt++){let te=n.get(nt[yt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&It(S)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let yt=0;yt<nt.length;yt++){let Ct=nt[yt];B.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[yt]);let te=r.convert(Ct.format,Ct.colorSpace),ct=r.convert(Ct.type),Lt=b(Ct.internalFormat,te,ct,Ct.colorSpace,S.isXRRenderTarget===!0),Gt=it(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Lt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,B.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(B.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,x);for(let yt=0;yt<6;yt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ct=0;Ct<x.mipmaps.length;Ct++)ft(B.__webglFramebuffer[yt][Ct],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ct);else ft(B.__webglFramebuffer[yt],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let yt=0,Ct=nt.length;yt<Ct;yt++){let te=nt[yt],ct=n.get(te);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),Kt(i.TEXTURE_2D,te),ft(B.__webglFramebuffer,S,te,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(te)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(yt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,Z.__webglTexture),Kt(yt,x),x.mipmaps&&x.mipmaps.length>0)for(let Ct=0;Ct<x.mipmaps.length;Ct++)ft(B.__webglFramebuffer[Ct],S,x,i.COLOR_ATTACHMENT0,yt,Ct);else ft(B.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,yt,0);m(x)&&f(yt),e.unbindTexture()}S.depthBuffer&&zt(S)}function tt(S){let x=S.textures;for(let B=0,Z=x.length;B<Z;B++){let nt=x[B];if(m(nt)){let K=E(S),Ut=n.get(nt).__webglTexture;e.bindTexture(K,Ut),f(K),e.unbindTexture()}}}let rt=[],T=[];function Ft(S){if(S.samples>0){if(It(S)===!1){let x=S.textures,B=S.width,Z=S.height,nt=i.COLOR_BUFFER_BIT,K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(S),yt=x.length>1;if(yt)for(let Ct=0;Ct<x.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ct=0;Ct<x.length;Ct++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);let te=n.get(x[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,B,Z,0,0,B,Z,nt,i.NEAREST),c===!0&&(rt.length=0,T.length=0,rt.push(i.COLOR_ATTACHMENT0+Ct),S.depthBuffer&&S.resolveDepthBuffer===!1&&(rt.push(K),T.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Ct=0;Ct<x.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);let te=n.get(x[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function it(S){return Math.min(s.maxSamples,S.samples)}function It(S){let x=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function pt(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function qt(S,x){let B=S.colorSpace,Z=S.format,nt=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||B!==Xi&&B!==Un&&(ce.getTransfer(B)===pe?(Z!==on||nt!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function Pt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=W,this.setTexture2D=J,this.setTexture2DArray=G,this.setTexture3D=st,this.setTextureCube=X,this.rebindTextures=Zt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=It}function um(i,t){function e(n,s=Un){let r,a=ce.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cl)return i.BYTE;if(n===ll)return i.SHORT;if(n===us)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===ul)return i.ALPHA;if(n===dl)return i.RGB;if(n===on)return i.RGBA;if(n===fl)return i.LUMINANCE;if(n===pl)return i.LUMINANCE_ALPHA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===Vo)return i.RED_INTEGER;if(n===gl)return i.RG;if(n===Ho)return i.RG_INTEGER;if(n===Go)return i.RGBA_INTEGER;if(n===$s||n===Ks||n===js||n===Qs)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ba||n===wa||n===Ea||n===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Aa||n===Ca||n===Ra)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Aa||n===Ca)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ra)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pa||n===Ia||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pa)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Da)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fa)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oa)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===za)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ga)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tr||n===Wa||n===Xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tr)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===qa||n===Ya||n===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ui?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lo=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},je=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),f=this._getHandJoint(l,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pm=`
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

}`,ho=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:fm,fragmentShader:pm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uo=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,y=new ho,m=e.getContextAttributes(),f=null,E=null,b=[],M=[],z=new dt,C=null,P=new Ie;P.viewport=new me;let N=new Ie;N.viewport=new me;let w=[P,N],v=new lo,R=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ut=b[Q];return ut===void 0&&(ut=new as,b[Q]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Q){let ut=b[Q];return ut===void 0&&(ut=new as,b[Q]=ut),ut.getGripSpace()},this.getHand=function(Q){let ut=b[Q];return ut===void 0&&(ut=new as,b[Q]=ut),ut.getHandSpace()};function V(Q){let ut=M.indexOf(Q.inputSource);if(ut===-1)return;let ft=b[ut];ft!==void 0&&(ft.update(Q.inputSource,Q.frame,l||a),ft.dispatchEvent({type:Q.type,data:Q.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let Q=0;Q<b.length;Q++){let ut=M[Q];ut!==null&&(M[Q]=null,b[Q].disconnect(ut))}R=null,W=null,y.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,E=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){let ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new ln(p.framebufferWidth,p.framebufferHeight,{format:on,type:En,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ut=null,ft=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?Ni:Ai,ft=m.stencil?Ui:Qn);let Bt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new ln(d.textureWidth,d.textureHeight,{format:on,type:En,depthTexture:new dr(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(Q){for(let ut=0;ut<Q.removed.length;ut++){let ft=Q.removed[ut],lt=M.indexOf(ft);lt>=0&&(M[lt]=null,b[lt].disconnect(ft))}for(let ut=0;ut<Q.added.length;ut++){let ft=Q.added[ut],lt=M.indexOf(ft);if(lt===-1){for(let zt=0;zt<b.length;zt++)if(zt>=M.length){M.push(ft),lt=zt;break}else if(M[zt]===null){M[zt]=ft,lt=zt;break}if(lt===-1)break}let Bt=b[lt];Bt&&Bt.connect(ft)}}let G=new D,st=new D;function X(Q,ut,ft){G.setFromMatrixPosition(ut.matrixWorld),st.setFromMatrixPosition(ft.matrixWorld);let lt=G.distanceTo(st),Bt=ut.projectionMatrix.elements,zt=ft.projectionMatrix.elements,Zt=Bt[14]/(Bt[10]-1),ae=Bt[14]/(Bt[10]+1),tt=(Bt[9]+1)/Bt[5],rt=(Bt[9]-1)/Bt[5],T=(Bt[8]-1)/Bt[0],Ft=(zt[8]+1)/zt[0],it=Zt*T,It=Zt*Ft,pt=lt/(-T+Ft),qt=pt*-T;if(ut.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(qt),Q.translateZ(pt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Bt[10]===-1)Q.projectionMatrix.copy(ut.projectionMatrix),Q.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let Pt=Zt+pt,S=ae+pt,x=it-qt,B=It+(lt-qt),Z=tt*ae/S*Pt,nt=rt*ae/S*Pt;Q.projectionMatrix.makePerspective(x,B,Z,nt,Pt,S),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function vt(Q,ut){ut===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ut.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ut=Q.near,ft=Q.far;y.texture!==null&&(y.depthNear>0&&(ut=y.depthNear),y.depthFar>0&&(ft=y.depthFar)),v.near=N.near=P.near=ut,v.far=N.far=P.far=ft,(R!==v.near||W!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,W=v.far),P.layers.mask=Q.layers.mask|2,N.layers.mask=Q.layers.mask|4,v.layers.mask=P.layers.mask|N.layers.mask;let lt=Q.parent,Bt=v.cameras;vt(v,lt);for(let zt=0;zt<Bt.length;zt++)vt(Bt[zt],lt);Bt.length===2?X(v,P,N):v.projectionMatrix.copy(P.projectionMatrix),Tt(Q,v,lt)};function Tt(Q,ut,ft){ft===null?Q.matrix.copy(ut.matrixWorld):(Q.matrix.copy(ft.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ut.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ut.projectionMatrix),Q.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ir*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let Nt=null;function Kt(Q,ut){if(h=ut.getViewerPose(l||a),g=ut,h!==null){let ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let lt=!1;ft.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let zt=0;zt<ft.length;zt++){let Zt=ft[zt],ae=null;if(p!==null)ae=p.getViewport(Zt);else{let rt=u.getViewSubImage(d,Zt);ae=rt.viewport,zt===0&&(t.setRenderTargetTextures(E,rt.colorTexture,d.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(E))}let tt=w[zt];tt===void 0&&(tt=new Ie,tt.layers.enable(zt),tt.viewport=new me,w[zt]=tt),tt.matrix.fromArray(Zt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Zt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ae.x,ae.y,ae.width,ae.height),zt===0&&(v.matrix.copy(tt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(tt)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){let zt=u.getDepthInformation(ft[0]);zt&&zt.isValid&&zt.texture&&y.init(t,zt,s.renderState)}}for(let ft=0;ft<b.length;ft++){let lt=M[ft],Bt=b[ft];lt!==null&&Bt!==void 0&&Bt.update(lt,ut,l||a)}Nt&&Nt(Q,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}let oe=new bl;oe.setAnimationLoop(Kt),this.setAnimationLoop=function(Q){Nt=Q},this.dispose=function(){}}},qn=new fn,mm=new Se;function gm(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Sl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,b,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),y(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,E,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ne&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ne&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=t.get(f),b=E.envMap,M=E.envMapRotation;b&&(m.envMap.value=b,qn.copy(M),qn.x*=-1,qn.y*=-1,qn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),m.envMapRotation.value.setFromMatrix4(mm.makeRotationFromEuler(qn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,E,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ne&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let E=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _m(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){let M=b.program;n.uniformBlockBinding(E,M)}function l(E,b){let M=s[E.id];M===void 0&&(g(E),M=h(E),s[E.id]=M,E.addEventListener("dispose",m));let z=b.program;n.updateUBOMapping(E,z);let C=t.render.frame;r[E.id]!==C&&(d(E),r[E.id]=C)}function h(E){let b=u();E.__bindingPointIndex=b;let M=i.createBuffer(),z=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,z,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let b=s[E.id],M=E.uniforms,z=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,P=M.length;C<P;C++){let N=Array.isArray(M[C])?M[C]:[M[C]];for(let w=0,v=N.length;w<v;w++){let R=N[w];if(p(R,C,w,z)===!0){let W=R.__offset,V=Array.isArray(R.value)?R.value:[R.value],H=0;for(let J=0;J<V.length;J++){let G=V[J],st=y(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,W+H,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,H),H+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,b,M,z){let C=E.value,P=b+"_"+M;if(z[P]===void 0)return typeof C=="number"||typeof C=="boolean"?z[P]=C:z[P]=C.clone(),!0;{let N=z[P];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return z[P]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function g(E){let b=E.uniforms,M=0,z=16;for(let P=0,N=b.length;P<N;P++){let w=Array.isArray(b[P])?b[P]:[b[P]];for(let v=0,R=w.length;v<R;v++){let W=w[v],V=Array.isArray(W.value)?W.value:[W.value];for(let H=0,J=V.length;H<J;H++){let G=V[H],st=y(G),X=M%z,vt=X%st.boundary,Tt=X+vt;M+=vt,Tt!==0&&z-Tt<st.storage&&(M+=z-Tt),W.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=st.storage}}}let C=M%z;return C>0&&(M+=z-C),E.__size=M,E.__cache={},this}function y(E){let b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){let b=E.target;b.removeEventListener("dispose",m);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var fr=class{constructor(t={}){let{canvas:e=yh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,E=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=Fn,this.toneMappingExposure=1;let M=this,z=!1,C=0,P=0,N=null,w=-1,v=null,R=new me,W=new me,V=null,H=new se(0),J=0,G=e.width,st=e.height,X=1,vt=null,Tt=null,Nt=new me(0,0,G,st),Kt=new me(0,0,G,st),oe=!1,Q=new ps,ut=!1,ft=!1,lt=new Se,Bt=new Se,zt=new D,Zt=new me,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function rt(){return N===null?X:1}let T=n;function Ft(_,A){return e.getContext(_,A)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),T===null){let A="webgl2";if(T=Ft(A,_),T===null)throw Ft(A)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let it,It,pt,qt,Pt,S,x,B,Z,nt,K,Ut,yt,Ct,te,ct,Lt,Gt,Yt,Dt,re,jt,ue,U;function St(){it=new Df(T),it.init(),jt=new um(T,it),It=new Af(T,it,t,jt),pt=new cm(T,it),It.reverseDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),qt=new Ff(T),Pt=new Jp,S=new hm(T,it,pt,Pt,It,jt,qt),x=new Rf(M),B=new Lf(M),Z=new Hh(T),ue=new Ef(T,Z),nt=new Uf(T,Z,qt,ue),K=new Bf(T,nt,Z,qt),Yt=new Of(T,It,S),ct=new Cf(Pt),Ut=new Zp(M,x,B,it,It,ue,ct),yt=new gm(M,Pt),Ct=new Kp,te=new im(it),Gt=new wf(M,x,B,pt,K,p,c),Lt=new am(M,K,It),U=new _m(T,qt,It,pt),Dt=new Tf(T,it,qt),re=new Nf(T,it,qt),qt.programs=Ut.programs,M.capabilities=It,M.extensions=it,M.properties=Pt,M.renderLists=Ct,M.shadowMap=Lt,M.state=pt,M.info=qt}St();let q=new uo(M,T);this.xr=q,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let _=it.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=it.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(_){_!==void 0&&(X=_,this.setSize(G,st,!1))},this.getSize=function(_){return _.set(G,st)},this.setSize=function(_,A,F=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=_,st=A,e.width=Math.floor(_*X),e.height=Math.floor(A*X),F===!0&&(e.style.width=_+"px",e.style.height=A+"px"),this.setViewport(0,0,_,A)},this.getDrawingBufferSize=function(_){return _.set(G*X,st*X).floor()},this.setDrawingBufferSize=function(_,A,F){G=_,st=A,X=F,e.width=Math.floor(_*F),e.height=Math.floor(A*F),this.setViewport(0,0,_,A)},this.getCurrentViewport=function(_){return _.copy(R)},this.getViewport=function(_){return _.copy(Nt)},this.setViewport=function(_,A,F,O){_.isVector4?Nt.set(_.x,_.y,_.z,_.w):Nt.set(_,A,F,O),pt.viewport(R.copy(Nt).multiplyScalar(X).round())},this.getScissor=function(_){return _.copy(Kt)},this.setScissor=function(_,A,F,O){_.isVector4?Kt.set(_.x,_.y,_.z,_.w):Kt.set(_,A,F,O),pt.scissor(W.copy(Kt).multiplyScalar(X).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(_){pt.setScissorTest(oe=_)},this.setOpaqueSort=function(_){vt=_},this.setTransparentSort=function(_){Tt=_},this.getClearColor=function(_){return _.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(_=!0,A=!0,F=!0){let O=0;if(_){let I=!1;if(N!==null){let Y=N.texture.format;I=Y===Go||Y===Ho||Y===Vo}if(I){let Y=N.texture.type,ot=Y===En||Y===Qn||Y===us||Y===Ui||Y===zo||Y===ko,xt=Gt.getClearColor(),At=Gt.getClearAlpha(),kt=xt.r,Xt=xt.g,Mt=xt.b;ot?(g[0]=kt,g[1]=Xt,g[2]=Mt,g[3]=At,T.clearBufferuiv(T.COLOR,0,g)):(y[0]=kt,y[1]=Xt,y[2]=Mt,y[3]=At,T.clearBufferiv(T.COLOR,0,y))}else O|=T.COLOR_BUFFER_BIT}A&&(O|=T.DEPTH_BUFFER_BIT),F&&(O|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Ct.dispose(),te.dispose(),Pt.dispose(),x.dispose(),B.dispose(),K.dispose(),ue.dispose(),U.dispose(),Ut.dispose(),q.dispose(),q.removeEventListener("sessionstart",$i),q.removeEventListener("sessionend",Ki),Je.stop()};function et(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let _=qt.autoReset,A=Lt.enabled,F=Lt.autoUpdate,O=Lt.needsUpdate,I=Lt.type;St(),qt.autoReset=_,Lt.enabled=A,Lt.autoUpdate=F,Lt.needsUpdate=O,Lt.type=I}function Et(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Qt(_){let A=_.target;A.removeEventListener("dispose",Qt),ve(A)}function ve(_){we(_),Pt.remove(_)}function we(_){let A=Pt.get(_).programs;A!==void 0&&(A.forEach(function(F){Ut.releaseProgram(F)}),_.isShaderMaterial&&Ut.releaseShaderCache(_))}this.renderBufferDirect=function(_,A,F,O,I,Y){A===null&&(A=ae);let ot=I.isMesh&&I.matrixWorld.determinant()<0,xt=Rt(_,A,F,O,I);pt.setMaterial(O,ot);let At=F.index,kt=1;if(O.wireframe===!0){if(At=nt.getWireframeAttribute(F),At===void 0)return;kt=2}let Xt=F.drawRange,Mt=F.attributes.position,ht=Xt.start*kt,Ot=(Xt.start+Xt.count)*kt;Y!==null&&(ht=Math.max(ht,Y.start*kt),Ot=Math.min(Ot,(Y.start+Y.count)*kt)),At!==null?(ht=Math.max(ht,0),Ot=Math.min(Ot,At.count)):Mt!=null&&(ht=Math.max(ht,0),Ot=Math.min(Ot,Mt.count));let Vt=Ot-ht;if(Vt<0||Vt===1/0)return;ue.setup(I,O,xt,F,At);let Wt,gt=Dt;if(At!==null&&(Wt=Z.get(At),gt=re,gt.setIndex(Wt)),I.isMesh)O.wireframe===!0?(pt.setLineWidth(O.wireframeLinewidth*rt()),gt.setMode(T.LINES)):gt.setMode(T.TRIANGLES);else if(I.isLine){let mt=O.linewidth;mt===void 0&&(mt=1),pt.setLineWidth(mt*rt()),I.isLineSegments?gt.setMode(T.LINES):I.isLineLoop?gt.setMode(T.LINE_LOOP):gt.setMode(T.LINE_STRIP)}else I.isPoints?gt.setMode(T.POINTS):I.isSprite&&gt.setMode(T.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)gt.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))gt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let mt=I._multiDrawStarts,xe=I._multiDrawCounts,Jt=I._multiDrawCount,ye=At?Z.get(At).bytesPerElement:1,He=Pt.get(O).currentProgram.getUniforms();for(let fe=0;fe<Jt;fe++)He.setValue(T,"_gl_DrawID",fe),gt.render(mt[fe]/ye,xe[fe])}else if(I.isInstancedMesh)gt.renderInstances(ht,Vt,I.count);else if(F.isInstancedBufferGeometry){let mt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,xe=Math.min(F.instanceCount,mt);gt.renderInstances(ht,Vt,xe)}else gt.render(ht,Vt)};function ie(_,A,F){_.transparent===!0&&_.side===Ye&&_.forceSinglePass===!1?(_.side=Ne,_.needsUpdate=!0,$(_,A,F),_.side=On,_.needsUpdate=!0,$(_,A,F),_.side=Ye):$(_,A,F)}this.compile=function(_,A,F=null){F===null&&(F=_),f=te.get(F),f.init(A),b.push(f),F.traverseVisible(function(I){I.isLight&&I.layers.test(A.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),_!==F&&_.traverseVisible(function(I){I.isLight&&I.layers.test(A.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),f.setupLights();let O=new Set;return _.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let Y=I.material;if(Y)if(Array.isArray(Y))for(let ot=0;ot<Y.length;ot++){let xt=Y[ot];ie(xt,F,I),O.add(xt)}else ie(Y,F,I),O.add(Y)}),b.pop(),f=null,O},this.compileAsync=function(_,A,F=null){let O=this.compile(_,A,F);return new Promise(I=>{function Y(){if(O.forEach(function(ot){Pt.get(ot).currentProgram.isReady()&&O.delete(ot)}),O.size===0){I(_);return}setTimeout(Y,10)}it.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let Ve=null;function Ee(_){Ve&&Ve(_)}function $i(){Je.stop()}function Ki(){Je.start()}let Je=new bl;Je.setAnimationLoop(Ee),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(_){Ve=_,q.setAnimationLoop(_),_===null?Je.stop():Je.start()},q.addEventListener("sessionstart",$i),q.addEventListener("sessionend",Ki),this.render=function(_,A){if(A!==void 0&&A.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(A),A=q.getCamera()),_.isScene===!0&&_.onBeforeRender(M,_,A,N),f=te.get(_,b.length),f.init(A),b.push(f),Bt.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),Q.setFromProjectionMatrix(Bt),ft=this.localClippingEnabled,ut=ct.init(this.clippingPlanes,ft),m=Ct.get(_,E.length),m.init(),E.push(m),q.enabled===!0&&q.isPresenting===!0){let Y=M.xr.getDepthSensingMesh();Y!==null&&li(Y,A,-1/0,M.sortObjects)}li(_,A,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(vt,Tt),tt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,tt&&Gt.addToRenderList(m,_),this.info.render.frame++,ut===!0&&ct.beginShadows();let F=f.state.shadowsArray;Lt.render(F,_,A),ut===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=m.opaque,I=m.transmissive;if(f.setupLights(),A.isArrayCamera){let Y=A.cameras;if(I.length>0)for(let ot=0,xt=Y.length;ot<xt;ot++){let At=Y[ot];L(O,I,_,At)}tt&&Gt.render(_);for(let ot=0,xt=Y.length;ot<xt;ot++){let At=Y[ot];ws(m,_,At,At.viewport)}}else I.length>0&&L(O,I,_,A),tt&&Gt.render(_),ws(m,_,A);N!==null&&(S.updateMultisampleRenderTarget(N),S.updateRenderTargetMipmap(N)),_.isScene===!0&&_.onAfterRender(M,_,A),ue.resetDefaultState(),w=-1,v=null,b.pop(),b.length>0?(f=b[b.length-1],ut===!0&&ct.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function li(_,A,F,O){if(_.visible===!1)return;if(_.layers.test(A.layers)){if(_.isGroup)F=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(A);else if(_.isLight)f.pushLight(_),_.castShadow&&f.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Q.intersectsSprite(_)){O&&Zt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Bt);let ot=K.update(_),xt=_.material;xt.visible&&m.push(_,ot,xt,F,Zt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Q.intersectsObject(_))){let ot=K.update(_),xt=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Zt.copy(_.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Zt.copy(ot.boundingSphere.center)),Zt.applyMatrix4(_.matrixWorld).applyMatrix4(Bt)),Array.isArray(xt)){let At=ot.groups;for(let kt=0,Xt=At.length;kt<Xt;kt++){let Mt=At[kt],ht=xt[Mt.materialIndex];ht&&ht.visible&&m.push(_,ot,ht,F,Zt.z,Mt)}}else xt.visible&&m.push(_,ot,xt,F,Zt.z,null)}}let Y=_.children;for(let ot=0,xt=Y.length;ot<xt;ot++)li(Y[ot],A,F,O)}function ws(_,A,F,O){let I=_.opaque,Y=_.transmissive,ot=_.transparent;f.setupLightsView(F),ut===!0&&ct.setGlobalState(M.clippingPlanes,F),O&&pt.viewport(R.copy(O)),I.length>0&&k(I,A,F),Y.length>0&&k(Y,A,F),ot.length>0&&k(ot,A,F),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function L(_,A,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[O.id]===void 0&&(f.state.transmissionRenderTarget[O.id]=new ln(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?ci:En,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let Y=f.state.transmissionRenderTarget[O.id],ot=O.viewport||R;Y.setSize(ot.z,ot.w);let xt=M.getRenderTarget();M.setRenderTarget(Y),M.getClearColor(H),J=M.getClearAlpha(),J<1&&M.setClearColor(16777215,.5),M.clear(),tt&&Gt.render(F);let At=M.toneMapping;M.toneMapping=Fn;let kt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),f.setupLightsView(O),ut===!0&&ct.setGlobalState(M.clippingPlanes,O),k(_,F,O),S.updateMultisampleRenderTarget(Y),S.updateRenderTargetMipmap(Y),it.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Mt=0,ht=A.length;Mt<ht;Mt++){let Ot=A[Mt],Vt=Ot.object,Wt=Ot.geometry,gt=Ot.material,mt=Ot.group;if(gt.side===Ye&&Vt.layers.test(O.layers)){let xe=gt.side;gt.side=Ne,gt.needsUpdate=!0,j(Vt,F,O,Wt,gt,mt),gt.side=xe,gt.needsUpdate=!0,Xt=!0}}Xt===!0&&(S.updateMultisampleRenderTarget(Y),S.updateRenderTargetMipmap(Y))}M.setRenderTarget(xt),M.setClearColor(H,J),kt!==void 0&&(O.viewport=kt),M.toneMapping=At}function k(_,A,F){let O=A.isScene===!0?A.overrideMaterial:null;for(let I=0,Y=_.length;I<Y;I++){let ot=_[I],xt=ot.object,At=ot.geometry,kt=O===null?ot.material:O,Xt=ot.group;xt.layers.test(F.layers)&&j(xt,A,F,At,kt,Xt)}}function j(_,A,F,O,I,Y){_.onBeforeRender(M,A,F,O,I,Y),_.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),I.onBeforeRender(M,A,F,O,_,Y),I.transparent===!0&&I.side===Ye&&I.forceSinglePass===!1?(I.side=Ne,I.needsUpdate=!0,M.renderBufferDirect(F,A,O,I,_,Y),I.side=On,I.needsUpdate=!0,M.renderBufferDirect(F,A,O,I,_,Y),I.side=Ye):M.renderBufferDirect(F,A,O,I,_,Y),_.onAfterRender(M,A,F,O,I,Y)}function $(_,A,F){A.isScene!==!0&&(A=ae);let O=Pt.get(_),I=f.state.lights,Y=f.state.shadowsArray,ot=I.state.version,xt=Ut.getParameters(_,I.state,Y,A,F),At=Ut.getProgramCacheKey(xt),kt=O.programs;O.environment=_.isMeshStandardMaterial?A.environment:null,O.fog=A.fog,O.envMap=(_.isMeshStandardMaterial?B:x).get(_.envMap||O.environment),O.envMapRotation=O.environment!==null&&_.envMap===null?A.environmentRotation:_.envMapRotation,kt===void 0&&(_.addEventListener("dispose",Qt),kt=new Map,O.programs=kt);let Xt=kt.get(At);if(Xt!==void 0){if(O.currentProgram===Xt&&O.lightsStateVersion===ot)return _t(_,xt),Xt}else xt.uniforms=Ut.getUniforms(_),_.onBeforeCompile(xt,M),Xt=Ut.acquireProgram(xt,At),kt.set(At,Xt),O.uniforms=xt.uniforms;let Mt=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Mt.clippingPlanes=ct.uniform),_t(_,xt),O.needsLights=Ht(_),O.lightsStateVersion=ot,O.needsLights&&(Mt.ambientLightColor.value=I.state.ambient,Mt.lightProbe.value=I.state.probe,Mt.directionalLights.value=I.state.directional,Mt.directionalLightShadows.value=I.state.directionalShadow,Mt.spotLights.value=I.state.spot,Mt.spotLightShadows.value=I.state.spotShadow,Mt.rectAreaLights.value=I.state.rectArea,Mt.ltc_1.value=I.state.rectAreaLTC1,Mt.ltc_2.value=I.state.rectAreaLTC2,Mt.pointLights.value=I.state.point,Mt.pointLightShadows.value=I.state.pointShadow,Mt.hemisphereLights.value=I.state.hemi,Mt.directionalShadowMap.value=I.state.directionalShadowMap,Mt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Mt.spotShadowMap.value=I.state.spotShadowMap,Mt.spotLightMatrix.value=I.state.spotLightMatrix,Mt.spotLightMap.value=I.state.spotLightMap,Mt.pointShadowMap.value=I.state.pointShadowMap,Mt.pointShadowMatrix.value=I.state.pointShadowMatrix),O.currentProgram=Xt,O.uniformsList=null,Xt}function at(_){if(_.uniformsList===null){let A=_.currentProgram.getUniforms();_.uniformsList=Ri.seqWithValue(A.seq,_.uniforms)}return _.uniformsList}function _t(_,A){let F=Pt.get(_);F.outputColorSpace=A.outputColorSpace,F.batching=A.batching,F.batchingColor=A.batchingColor,F.instancing=A.instancing,F.instancingColor=A.instancingColor,F.instancingMorph=A.instancingMorph,F.skinning=A.skinning,F.morphTargets=A.morphTargets,F.morphNormals=A.morphNormals,F.morphColors=A.morphColors,F.morphTargetsCount=A.morphTargetsCount,F.numClippingPlanes=A.numClippingPlanes,F.numIntersection=A.numClipIntersection,F.vertexAlphas=A.vertexAlphas,F.vertexTangents=A.vertexTangents,F.toneMapping=A.toneMapping}function Rt(_,A,F,O,I){A.isScene!==!0&&(A=ae),S.resetTextureUnits();let Y=A.fog,ot=O.isMeshStandardMaterial?A.environment:null,xt=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Xi,At=(O.isMeshStandardMaterial?B:x).get(O.envMap||ot),kt=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Xt=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Mt=!!F.morphAttributes.position,ht=!!F.morphAttributes.normal,Ot=!!F.morphAttributes.color,Vt=Fn;O.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Vt=M.toneMapping);let Wt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,gt=Wt!==void 0?Wt.length:0,mt=Pt.get(O),xe=f.state.lights;if(ut===!0&&(ft===!0||_!==v)){let Ge=_===v&&O.id===w;ct.setState(O,_,Ge)}let Jt=!1;O.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==xe.state.version||mt.outputColorSpace!==xt||I.isBatchedMesh&&mt.batching===!1||!I.isBatchedMesh&&mt.batching===!0||I.isBatchedMesh&&mt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&mt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&mt.instancing===!1||!I.isInstancedMesh&&mt.instancing===!0||I.isSkinnedMesh&&mt.skinning===!1||!I.isSkinnedMesh&&mt.skinning===!0||I.isInstancedMesh&&mt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&mt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&mt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&mt.instancingMorph===!1&&I.morphTexture!==null||mt.envMap!==At||O.fog===!0&&mt.fog!==Y||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==ct.numPlanes||mt.numIntersection!==ct.numIntersection)||mt.vertexAlphas!==kt||mt.vertexTangents!==Xt||mt.morphTargets!==Mt||mt.morphNormals!==ht||mt.morphColors!==Ot||mt.toneMapping!==Vt||mt.morphTargetsCount!==gt)&&(Jt=!0):(Jt=!0,mt.__version=O.version);let ye=mt.currentProgram;Jt===!0&&(ye=$(O,A,I));let He=!1,fe=!1,Oe=!1,le=ye.getUniforms(),$e=mt.uniforms;if(pt.useProgram(ye.program)&&(He=!0,fe=!0,Oe=!0),O.id!==w&&(w=O.id,fe=!0),He||v!==_){pt.buffers.depth.getReversed()?(lt.copy(_.projectionMatrix),Sh(lt),bh(lt),le.setValue(T,"projectionMatrix",lt)):le.setValue(T,"projectionMatrix",_.projectionMatrix),le.setValue(T,"viewMatrix",_.matrixWorldInverse);let nn=le.map.cameraPosition;nn!==void 0&&nn.setValue(T,zt.setFromMatrixPosition(_.matrixWorld)),It.logarithmicDepthBuffer&&le.setValue(T,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&le.setValue(T,"isOrthographic",_.isOrthographicCamera===!0),v!==_&&(v=_,fe=!0,Oe=!0)}if(I.isSkinnedMesh){le.setOptional(T,I,"bindMatrix"),le.setOptional(T,I,"bindMatrixInverse");let Ge=I.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),le.setValue(T,"boneTexture",Ge.boneTexture,S))}I.isBatchedMesh&&(le.setOptional(T,I,"batchingTexture"),le.setValue(T,"batchingTexture",I._matricesTexture,S),le.setOptional(T,I,"batchingIdTexture"),le.setValue(T,"batchingIdTexture",I._indirectTexture,S),le.setOptional(T,I,"batchingColorTexture"),I._colorsTexture!==null&&le.setValue(T,"batchingColorTexture",I._colorsTexture,S));let Tn=F.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&Yt.update(I,F,ye),(fe||mt.receiveShadow!==I.receiveShadow)&&(mt.receiveShadow=I.receiveShadow,le.setValue(T,"receiveShadow",I.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&($e.envMap.value=At,$e.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&A.environment!==null&&($e.envMapIntensity.value=A.environmentIntensity),fe&&(le.setValue(T,"toneMappingExposure",M.toneMappingExposure),mt.needsLights&&$t($e,Oe),Y&&O.fog===!0&&yt.refreshFogUniforms($e,Y),yt.refreshMaterialUniforms($e,O,X,st,f.state.transmissionRenderTarget[_.id]),Ri.upload(T,at(mt),$e,S)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ri.upload(T,at(mt),$e,S),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&le.setValue(T,"center",I.center),le.setValue(T,"modelViewMatrix",I.modelViewMatrix),le.setValue(T,"normalMatrix",I.normalMatrix),le.setValue(T,"modelMatrix",I.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let Ge=O.uniformsGroups;for(let nn=0,An=Ge.length;nn<An;nn++){let Jo=Ge[nn];U.update(Jo,ye),U.bind(Jo,ye)}}return ye}function $t(_,A){_.ambientLightColor.needsUpdate=A,_.lightProbe.needsUpdate=A,_.directionalLights.needsUpdate=A,_.directionalLightShadows.needsUpdate=A,_.pointLights.needsUpdate=A,_.pointLightShadows.needsUpdate=A,_.spotLights.needsUpdate=A,_.spotLightShadows.needsUpdate=A,_.rectAreaLights.needsUpdate=A,_.hemisphereLights.needsUpdate=A}function Ht(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(_,A,F){Pt.get(_.texture).__webglTexture=A,Pt.get(_.depthTexture).__webglTexture=F;let O=Pt.get(_);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,A){let F=Pt.get(_);F.__webglFramebuffer=A,F.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(_,A=0,F=0){N=_,C=A,P=F;let O=!0,I=null,Y=!1,ot=!1;if(_){let At=Pt.get(_);if(At.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(T.FRAMEBUFFER,null),O=!1;else if(At.__webglFramebuffer===void 0)S.setupRenderTarget(_);else if(At.__hasExternalTextures)S.rebindTextures(_,Pt.get(_.texture).__webglTexture,Pt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Mt=_.depthTexture;if(At.__boundDepthTexture!==Mt){if(Mt!==null&&Pt.has(Mt)&&(_.width!==Mt.image.width||_.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(_)}}let kt=_.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(ot=!0);let Xt=Pt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Xt[A])?I=Xt[A][F]:I=Xt[A],Y=!0):_.samples>0&&S.useMultisampledRTT(_)===!1?I=Pt.get(_).__webglMultisampledFramebuffer:Array.isArray(Xt)?I=Xt[F]:I=Xt,R.copy(_.viewport),W.copy(_.scissor),V=_.scissorTest}else R.copy(Nt).multiplyScalar(X).floor(),W.copy(Kt).multiplyScalar(X).floor(),V=oe;if(pt.bindFramebuffer(T.FRAMEBUFFER,I)&&O&&pt.drawBuffers(_,I),pt.viewport(R),pt.scissor(W),pt.setScissorTest(V),Y){let At=Pt.get(_.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+A,At.__webglTexture,F)}else if(ot){let At=Pt.get(_.texture),kt=A||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,At.__webglTexture,F||0,kt)}w=-1},this.readRenderTargetPixels=function(_,A,F,O,I,Y,ot){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Pt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ot!==void 0&&(xt=xt[ot]),xt){pt.bindFramebuffer(T.FRAMEBUFFER,xt);try{let At=_.texture,kt=At.format,Xt=At.type;if(!It.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=_.width-O&&F>=0&&F<=_.height-I&&T.readPixels(A,F,O,I,jt.convert(kt),jt.convert(Xt),Y)}finally{let At=N!==null?Pt.get(N).__webglFramebuffer:null;pt.bindFramebuffer(T.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(_,A,F,O,I,Y,ot){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Pt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ot!==void 0&&(xt=xt[ot]),xt){let At=_.texture,kt=At.format,Xt=At.type;if(!It.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(A>=0&&A<=_.width-O&&F>=0&&F<=_.height-I){pt.bindFramebuffer(T.FRAMEBUFFER,xt);let Mt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Mt),T.bufferData(T.PIXEL_PACK_BUFFER,Y.byteLength,T.STREAM_READ),T.readPixels(A,F,O,I,jt.convert(kt),jt.convert(Xt),0);let ht=N!==null?Pt.get(N).__webglFramebuffer:null;pt.bindFramebuffer(T.FRAMEBUFFER,ht);let Ot=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Mh(T,Ot,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Mt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Y),T.deleteBuffer(Mt),T.deleteSync(Ot),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,A=null,F=0){_.isTexture!==!0&&(ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),A=arguments[0]||null,_=arguments[1]);let O=Math.pow(2,-F),I=Math.floor(_.image.width*O),Y=Math.floor(_.image.height*O),ot=A!==null?A.x:0,xt=A!==null?A.y:0;S.setTexture2D(_,0),T.copyTexSubImage2D(T.TEXTURE_2D,F,0,0,ot,xt,I,Y),pt.unbindTexture()},this.copyTextureToTexture=function(_,A,F=null,O=null,I=0){_.isTexture!==!0&&(ss("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,_=arguments[1],A=arguments[2],I=arguments[3]||0,F=null);let Y,ot,xt,At,kt,Xt,Mt,ht,Ot,Vt=_.isCompressedTexture?_.mipmaps[I]:_.image;F!==null?(Y=F.max.x-F.min.x,ot=F.max.y-F.min.y,xt=F.isBox3?F.max.z-F.min.z:1,At=F.min.x,kt=F.min.y,Xt=F.isBox3?F.min.z:0):(Y=Vt.width,ot=Vt.height,xt=Vt.depth||1,At=0,kt=0,Xt=0),O!==null?(Mt=O.x,ht=O.y,Ot=O.z):(Mt=0,ht=0,Ot=0);let Wt=jt.convert(A.format),gt=jt.convert(A.type),mt;A.isData3DTexture?(S.setTexture3D(A,0),mt=T.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(S.setTexture2DArray(A,0),mt=T.TEXTURE_2D_ARRAY):(S.setTexture2D(A,0),mt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,A.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,A.unpackAlignment);let xe=T.getParameter(T.UNPACK_ROW_LENGTH),Jt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),ye=T.getParameter(T.UNPACK_SKIP_PIXELS),He=T.getParameter(T.UNPACK_SKIP_ROWS),fe=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Vt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Vt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,At),T.pixelStorei(T.UNPACK_SKIP_ROWS,kt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Xt);let Oe=_.isDataArrayTexture||_.isData3DTexture,le=A.isDataArrayTexture||A.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let $e=Pt.get(_),Tn=Pt.get(A),Ge=Pt.get($e.__renderTarget),nn=Pt.get(Tn.__renderTarget);pt.bindFramebuffer(T.READ_FRAMEBUFFER,Ge.__webglFramebuffer),pt.bindFramebuffer(T.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let An=0;An<xt;An++)Oe&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Pt.get(_).__webglTexture,I,Xt+An),_.isDepthTexture?(le&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,I,Ot+An),T.blitFramebuffer(At,kt,Y,ot,Mt,ht,Y,ot,T.DEPTH_BUFFER_BIT,T.NEAREST)):le?T.copyTexSubImage3D(mt,I,Mt,ht,Ot+An,At,kt,Y,ot):T.copyTexSubImage2D(mt,I,Mt,ht,Ot+An,At,kt,Y,ot);pt.bindFramebuffer(T.READ_FRAMEBUFFER,null),pt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else le?_.isDataTexture||_.isData3DTexture?T.texSubImage3D(mt,I,Mt,ht,Ot,Y,ot,xt,Wt,gt,Vt.data):A.isCompressedArrayTexture?T.compressedTexSubImage3D(mt,I,Mt,ht,Ot,Y,ot,xt,Wt,Vt.data):T.texSubImage3D(mt,I,Mt,ht,Ot,Y,ot,xt,Wt,gt,Vt):_.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,I,Mt,ht,Y,ot,Wt,gt,Vt.data):_.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,I,Mt,ht,Vt.width,Vt.height,Wt,Vt.data):T.texSubImage2D(T.TEXTURE_2D,I,Mt,ht,Y,ot,Wt,gt,Vt);T.pixelStorei(T.UNPACK_ROW_LENGTH,xe),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Jt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ye),T.pixelStorei(T.UNPACK_SKIP_ROWS,He),T.pixelStorei(T.UNPACK_SKIP_IMAGES,fe),I===0&&A.generateMipmaps&&T.generateMipmap(mt),pt.unbindTexture()},this.copyTextureToTexture3D=function(_,A,F=null,O=null,I=0){return _.isTexture!==!0&&(ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,O=arguments[1]||null,_=arguments[2],A=arguments[3],I=arguments[4]||0),ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,A,F,O,I)},this.initRenderTarget=function(_){Pt.get(_).__webglFramebuffer===void 0&&S.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?S.setTextureCube(_,0):_.isData3DTexture?S.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?S.setTexture2DArray(_,0):S.setTexture2D(_,0),pt.unbindTexture()},this.resetState=function(){C=0,P=0,N=null,pt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var ii=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ki=class extends ke{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new dt:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],a=[],o=new D,c=new Se;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Pe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Pe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ms=class extends en{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fo=class extends ms{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xo(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var qs=new D,oa=new Xo,ca=new Xo,la=new Xo,po=class extends en{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(qs.subVectors(s[0],s[1]).add(s[0]),l=qs);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),oa.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,y,m),ca.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,y,m),la.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ca.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),la.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(oa.calc(c),ca.calc(c),la.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $c(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function xm(i,t){let e=1-i;return e*e*t}function vm(i,t){return 2*(1-i)*i*t}function ym(i,t){return i*i*t}function os(i,t,e,n){return xm(i,t)+vm(i,e)+ym(i,n)}function Mm(i,t){let e=1-i;return e*e*e*t}function Sm(i,t){let e=1-i;return 3*e*e*i*t}function bm(i,t){return 3*(1-i)*i*i*t}function wm(i,t){return i*i*i*t}function cs(i,t,e,n,s){return Mm(i,t)+Sm(i,e)+bm(i,n)+wm(i,s)}var pr=class extends en{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cs(t,s.x,r.x,a.x,o.x),cs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends en{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cs(t,s.x,r.x,a.x,o.x),cs(t,s.y,r.y,a.y,o.y),cs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mr=class extends en{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends en{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gr=class extends en{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(os(t,s.x,r.x,a.x),os(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends en{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(os(t,s.x,r.x,a.x),os(t,s.y,r.y,a.y),os(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vi=class extends en{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set($c(o,c.x,l.x,h.x,u.x),$c(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},xo=Object.freeze({__proto__:null,ArcCurve:fo,CatmullRomCurve3:po,CubicBezierCurve:pr,CubicBezierCurve3:mo,EllipseCurve:ms,LineCurve:mr,LineCurve3:go,QuadraticBezierCurve:gr,QuadraticBezierCurve3:_o,SplineCurve:Vi}),vo=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xo[s.type]().fromJSON(s))}return this}},Hi=class extends vo{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new mr(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new gr(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new pr(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Vi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new ms(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_r=class i extends Fe{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new D,d=new dt,p=new D,g=new D,y=new D,m=0,f=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,f=t[E+1].y-t[E].y,p.x=f*1,p.y=-m,p.z=f*0,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:m=t[E+1].x-t[E].x,f=t[E+1].y-t[E].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(g)}for(let E=0;E<=e;E++){let b=n+E*h*s,M=Math.sin(b),z=Math.cos(b);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*M,u.y=t[C].y,u.z=t[C].x*z,a.push(u.x,u.y,u.z),d.x=E/e,d.y=C/(t.length-1),o.push(d.x,d.y);let P=c[3*C+0]*M,N=c[3*C+1],w=c[3*C+0]*z;l.push(P,N,w)}}for(let E=0;E<e;E++)for(let b=0;b<t.length-1;b++){let M=b+E*t.length,z=M,C=M+t.length,P=M+t.length+1,N=M+1;r.push(z,C,N),r.push(P,N,C)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var gs=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,y=[],m=n/2,f=0;E(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(p,2));function E(){let M=new D,z=new D,C=0,P=(e-t)/n;for(let N=0;N<=r;N++){let w=[],v=N/r,R=v*(e-t)+t;for(let W=0;W<=s;W++){let V=W/s,H=V*c+o,J=Math.sin(H),G=Math.cos(H);z.x=R*J,z.y=-v*n+m,z.z=R*G,u.push(z.x,z.y,z.z),M.set(J,P,G).normalize(),d.push(M.x,M.y,M.z),p.push(V,1-v),w.push(g++)}y.push(w)}for(let N=0;N<s;N++)for(let w=0;w<r;w++){let v=y[w][N],R=y[w+1][N],W=y[w+1][N+1],V=y[w][N+1];(t>0||w!==0)&&(h.push(v,R,V),C+=3),(e>0||w!==r-1)&&(h.push(R,W,V),C+=3)}l.addGroup(f,C,0),f+=C}function b(M){let z=g,C=new dt,P=new D,N=0,w=M===!0?t:e,v=M===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;let R=g;for(let W=0;W<=s;W++){let H=W/s*c+o,J=Math.cos(H),G=Math.sin(H);P.x=w*G,P.y=m*v,P.z=w*J,u.push(P.x,P.y,P.z),d.push(0,v,0),C.x=J*.5+.5,C.y=G*.5*v+.5,p.push(C.x,C.y),g++}for(let W=0;W<s;W++){let V=z+W,H=R+W;M===!0?h.push(H,H+1,V):h.push(H+1,H,V),N+=3}l.addGroup(f,N,M===!0?1:2),f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var si=class extends Hi{constructor(t){super(t),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Hi().fromJSON(s))}return this}},Em={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Cl(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(n&&(r=Pm(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return _s(r,a,e,o,c,p,0),a}};function Cl(i,t,e,n,s){let r,a;if(s===Vm(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Kc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Kc(r,i[r],i[r+1],a);return a&&Cr(a,a.next)&&(vs(a),a=a.next),a}function ri(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cr(e,e.next)||be(e.prev,e,e.next)===0)){if(vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _s(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Nm(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Am(i,n,s,r):Tm(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),vs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Cm(ri(i),t,e),_s(i,t,e,n,s,r,2)):a===2&&Rm(i,t,e,n,s,r):_s(ri(i),t,e,n,s,r,1);break}}}function Tm(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Ei(s,o,r,c,a,l,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Am(i,t,e,n){let s=i.prev,r=i,a=i.next;if(be(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,y=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=yo(p,g,t,e,n),E=yo(y,m,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=f&&M&&M.z<=E;){if(b.x>=p&&b.x<=y&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ei(o,h,c,u,l,d,b.x,b.y)&&be(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ei(o,h,c,u,l,d,M.x,M.y)&&be(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=y&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ei(o,h,c,u,l,d,b.x,b.y)&&be(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=E;){if(M.x>=p&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ei(o,h,c,u,l,d,M.x,M.y)&&be(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Cm(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Cr(s,r)&&Rl(s,n,n.next,r)&&xs(s,r)&&xs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),vs(n),vs(n.next),n=i=r),n=n.next}while(n!==i);return ri(n)}function Rm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bm(a,o)){let c=Pl(a,o);a=ri(a,a.next),c=ri(c,c.next),_s(a,t,e,n,s,r,0),_s(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pm(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Cl(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Om(l));for(s.sort(Im),r=0;r<s.length;r++)e=Lm(s[r],e);return e}function Im(i,t){return i.x-t.x}function Lm(i,t){let e=Dm(i,t);if(!e)return t;let n=Pl(e,i);return ri(n,n.next),ri(e,e.next)}function Dm(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ei(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),xs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Um(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Um(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function Nm(i,t,e,n){let s=i;do s.z===0&&(s.z=yo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fm(s)}function Fm(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function yo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Om(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ei(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Bm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zm(i,t)&&(xs(i,t)&&xs(t,i)&&km(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||Cr(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cr(i,t){return i.x===t.x&&i.y===t.y}function Rl(i,t,e,n){let s=Zs(be(i,t,e)),r=Zs(be(i,t,n)),a=Zs(be(e,n,i)),o=Zs(be(e,n,t));return!!(s!==r&&a!==o||s===0&&Ys(i,e,t)||r===0&&Ys(i,n,t)||a===0&&Ys(e,i,n)||o===0&&Ys(e,t,n))}function Ys(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zs(i){return i>0?1:i<0?-1:0}function zm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xs(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function km(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pl(i,t){let e=new Mo(i.i,i.x,i.y),n=new Mo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kc(i,t,e,n){let s=new Mo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jc(t),Qc(n,t);let a=t.length;e.forEach(jc);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Qc(n,e[c]);let o=Em.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function jc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ys=class i extends Fe{constructor(t=new si([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Hm,b,M=!1,z,C,P,N;f&&(b=f.getSpacedPoints(h),M=!0,d=!1,z=f.computeFrenetFrames(h,!1),C=new D,P=new D,N=new D),d||(m=0,p=0,g=0,y=0);let w=o.extractPoints(l),v=w.shape,R=w.holes;if(!ls.isClockWise(v)){v=v.reverse();for(let tt=0,rt=R.length;tt<rt;tt++){let T=R[tt];ls.isClockWise(T)&&(R[tt]=T.reverse())}}let V=ls.triangulateShape(v,R),H=v;for(let tt=0,rt=R.length;tt<rt;tt++){let T=R[tt];v=v.concat(T)}function J(tt,rt,T){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(rt,T)}let G=v.length,st=V.length;function X(tt,rt,T){let Ft,it,It,pt=tt.x-rt.x,qt=tt.y-rt.y,Pt=T.x-tt.x,S=T.y-tt.y,x=pt*pt+qt*qt,B=pt*S-qt*Pt;if(Math.abs(B)>Number.EPSILON){let Z=Math.sqrt(x),nt=Math.sqrt(Pt*Pt+S*S),K=rt.x-qt/Z,Ut=rt.y+pt/Z,yt=T.x-S/nt,Ct=T.y+Pt/nt,te=((yt-K)*S-(Ct-Ut)*Pt)/(pt*S-qt*Pt);Ft=K+pt*te-tt.x,it=Ut+qt*te-tt.y;let ct=Ft*Ft+it*it;if(ct<=2)return new dt(Ft,it);It=Math.sqrt(ct/2)}else{let Z=!1;pt>Number.EPSILON?Pt>Number.EPSILON&&(Z=!0):pt<-Number.EPSILON?Pt<-Number.EPSILON&&(Z=!0):Math.sign(qt)===Math.sign(S)&&(Z=!0),Z?(Ft=-qt,it=pt,It=Math.sqrt(x)):(Ft=pt,it=qt,It=Math.sqrt(x/2))}return new dt(Ft/It,it/It)}let vt=[];for(let tt=0,rt=H.length,T=rt-1,Ft=tt+1;tt<rt;tt++,T++,Ft++)T===rt&&(T=0),Ft===rt&&(Ft=0),vt[tt]=X(H[tt],H[T],H[Ft]);let Tt=[],Nt,Kt=vt.concat();for(let tt=0,rt=R.length;tt<rt;tt++){let T=R[tt];Nt=[];for(let Ft=0,it=T.length,It=it-1,pt=Ft+1;Ft<it;Ft++,It++,pt++)It===it&&(It=0),pt===it&&(pt=0),Nt[Ft]=X(T[Ft],T[It],T[pt]);Tt.push(Nt),Kt=Kt.concat(Nt)}for(let tt=0;tt<m;tt++){let rt=tt/m,T=p*Math.cos(rt*Math.PI/2),Ft=g*Math.sin(rt*Math.PI/2)+y;for(let it=0,It=H.length;it<It;it++){let pt=J(H[it],vt[it],Ft);lt(pt.x,pt.y,-T)}for(let it=0,It=R.length;it<It;it++){let pt=R[it];Nt=Tt[it];for(let qt=0,Pt=pt.length;qt<Pt;qt++){let S=J(pt[qt],Nt[qt],Ft);lt(S.x,S.y,-T)}}}let oe=g+y;for(let tt=0;tt<G;tt++){let rt=d?J(v[tt],Kt[tt],oe):v[tt];M?(P.copy(z.normals[0]).multiplyScalar(rt.x),C.copy(z.binormals[0]).multiplyScalar(rt.y),N.copy(b[0]).add(P).add(C),lt(N.x,N.y,N.z)):lt(rt.x,rt.y,0)}for(let tt=1;tt<=h;tt++)for(let rt=0;rt<G;rt++){let T=d?J(v[rt],Kt[rt],oe):v[rt];M?(P.copy(z.normals[tt]).multiplyScalar(T.x),C.copy(z.binormals[tt]).multiplyScalar(T.y),N.copy(b[tt]).add(P).add(C),lt(N.x,N.y,N.z)):lt(T.x,T.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){let rt=tt/m,T=p*Math.cos(rt*Math.PI/2),Ft=g*Math.sin(rt*Math.PI/2)+y;for(let it=0,It=H.length;it<It;it++){let pt=J(H[it],vt[it],Ft);lt(pt.x,pt.y,u+T)}for(let it=0,It=R.length;it<It;it++){let pt=R[it];Nt=Tt[it];for(let qt=0,Pt=pt.length;qt<Pt;qt++){let S=J(pt[qt],Nt[qt],Ft);M?lt(S.x,S.y+b[h-1].y,b[h-1].x+T):lt(S.x,S.y,u+T)}}}Q(),ut();function Q(){let tt=s.length/3;if(d){let rt=0,T=G*rt;for(let Ft=0;Ft<st;Ft++){let it=V[Ft];Bt(it[2]+T,it[1]+T,it[0]+T)}rt=h+m*2,T=G*rt;for(let Ft=0;Ft<st;Ft++){let it=V[Ft];Bt(it[0]+T,it[1]+T,it[2]+T)}}else{for(let rt=0;rt<st;rt++){let T=V[rt];Bt(T[2],T[1],T[0])}for(let rt=0;rt<st;rt++){let T=V[rt];Bt(T[0]+G*h,T[1]+G*h,T[2]+G*h)}}n.addGroup(tt,s.length/3-tt,0)}function ut(){let tt=s.length/3,rt=0;ft(H,rt),rt+=H.length;for(let T=0,Ft=R.length;T<Ft;T++){let it=R[T];ft(it,rt),rt+=it.length}n.addGroup(tt,s.length/3-tt,1)}function ft(tt,rt){let T=tt.length;for(;--T>=0;){let Ft=T,it=T-1;it<0&&(it=tt.length-1);for(let It=0,pt=h+m*2;It<pt;It++){let qt=G*It,Pt=G*(It+1),S=rt+Ft+qt,x=rt+it+qt,B=rt+it+Pt,Z=rt+Ft+Pt;zt(S,x,B,Z)}}}function lt(tt,rt,T){c.push(tt),c.push(rt),c.push(T)}function Bt(tt,rt,T){Zt(tt),Zt(rt),Zt(T);let Ft=s.length/3,it=E.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);ae(it[0]),ae(it[1]),ae(it[2])}function zt(tt,rt,T,Ft){Zt(tt),Zt(rt),Zt(Ft),Zt(rt),Zt(T),Zt(Ft);let it=s.length/3,It=E.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);ae(It[0]),ae(It[1]),ae(It[3]),ae(It[1]),ae(It[2]),ae(It[3])}function Zt(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function ae(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xo[s.type]().fromJSON(s)),new i(n,t.options)}},Hm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new dt(a,1-c),new dt(l,1-u),new dt(d,1-g),new dt(y,1-f)]:[new dt(o,1-c),new dt(h,1-u),new dt(p,1-g),new dt(m,1-f)]}};function Gm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ms=class i extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new D,u=new D,d=new D;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let y=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let y=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,E=(s+1)*p+g;a.push(y,m,E),a.push(m,f,E)}this.setIndex(a),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var kn=class extends ei{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xr=class extends kn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Js(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},So=class extends Gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tc,endingEnd:tc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ec:r=t,o=2*e-n;break;case nc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ec:a=t,c=2*n-e;break;case nc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,f=-d*m+2*d*y-d*g,E=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*y+.5*g,M=p*m-p*y;for(let z=0;z!==o;++z)r[z]=f*a[h+z]+E*a[l+z]+b*a[c+z]+M*a[u+z];return r}},bo=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},wo=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new So(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case Lr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return Lr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Wm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Ja;var ai=class extends hn{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=er;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends hn{};Eo.prototype.ValueTypeName="color";var To=class extends hn{};To.prototype.ValueTypeName="number";var Ao=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)zn.slerpFlat(r,0,a,l-o,a,l,c);return r}},vr=class extends hn{InterpolantFactoryMethodLinear(t){return new Ao(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends hn{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=er;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends hn{};Co.prototype.ValueTypeName="vector";var Ro=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Xm=new Ro,Po=class{constructor(t){this.manager=t!==void 0?t:Xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Po.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},yr=class extends Wi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ha=new Se,tl=new D,el=new D,Ss=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;tl.setFromMatrixPosition(t.matrixWorld),e.position.copy(tl),el.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(el),e.updateMatrixWorld(),ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Io=class extends Ss{constructor(){super(new Ie(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=ir*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Mr=class extends Wi{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Io}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},nl=new Se,is=new D,ua=new D,Lo=class extends Ss{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),is.setFromMatrixPosition(t.matrixWorld),n.position.copy(is),ua.copy(n.position),ua.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ua),n.updateMatrixWorld(),s.makeTranslation(-is.x,-is.y,-is.z),nl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl)}},Sr=class extends Wi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Do=class extends Ss{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Wi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Do}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var qo="\\[\\]\\.:\\/",qm=new RegExp("["+qo+"]","g"),Yo="[^"+qo+"]",Ym="[^"+qo.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",Yo),Jm=/(WCOD+)?/.source.replace("WCOD",Ym),$m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yo),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yo),jm=new RegExp("^"+Zm+Jm+$m+Km+"$"),Qm=["material","materials","bones","map"],Uo=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(t){let e=jm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Uo;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ig=new Float32Array(1);var il=new Se,wr=class{constructor(t,e,n=0,s=1/0){this.ray=new or(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return il.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(il),this}intersectObject(t,e=!0,n=[]){return No(t,this,n,e),n.sort(sl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)No(t[s],this,n,e);return n.sort(sl),n}};function sl(i,t){return i.distance-t.distance}function No(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)No(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Rr=class extends ii{constructor(){super();let t=new pn;t.deleteAttribute("uv");let e=new kn({side:Ne}),n=new kn,s=new Sr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ge(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ge(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new ge(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new ge(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new ge(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new ge(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ge(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new ge(t,Zi(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new ge(t,Zi(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new ge(t,Zi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new ge(t,Zi(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let m=new ge(t,Zi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new ge(t,Zi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Zi(i){let t=new Fi;return t.color.setScalar(i),t}var Il="data:image/webp;base64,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";var Ll="data:image/webp;base64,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";var un=.6,he=.018,bs=-.004,Zo={verde:"#304c43",telha:"#8b382e",azul:"#263a52",areia:"#cfc4b2"},Pr=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),_e=i=>(i=Math.sin(i*127.1+311.7)*43758.5453,i-Math.floor(i)),Dl=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i}),Ji=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d")),n};window.Armario=async function(i,{mudou:t=()=>{},tocou:e=()=>{},rotulos:n=()=>{}}={}){let s=new fr({canvas:i,antialias:!1,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=Fo,s.toneMapping=Oo,s.toneMappingExposure=.84;let r=new ii,a=new Ie(28,1,.5,60);r.background=new se("#d9d6d0");let o=new zi(s);r.environment=o.fromScene(new Rr,.04).texture,r.environmentIntensity=.34,o.dispose(),await new Promise(L=>requestAnimationFrame(L));let c=new Mr("#fff0dc",2.5,0,.5,.25,0),l=new br("#f3f6ff",1.75),h=new yr("#ffffff","#cbbfae",.3);for(let L of[c,l])L.castShadow=!0,L.shadow.mapSize.set(2048,2048),L===l&&Object.assign(L.shadow.camera,{left:-4.6,right:4.6,top:4.2,bottom:-4.2,near:.5,far:24}),L.shadow.bias=-4e-4,L.shadow.normalBias=.012,L.target.position.set(0,1.2,-.3),r.add(L,L.target);r.add(h),c.shadow.camera.near=3,c.shadow.camera.far=26,c.map=new ki(Ji(1024,1024,L=>{L.fillStyle="#4c4c4c",L.fillRect(0,0,1024,1024),L.filter="blur(9px)",L.fillStyle="#fff",L.translate(512,512),L.transform(1,.1,-.2,1,0,0);for(let k=-2;k<2;k++)for(let j=0;j<2;j++)L.fillRect(k*196+9,j*330-330+9,178,312)}));let u=L=>{if(!L){c.position.set(-6.2,6.2,9),l.position.set(2.2,7,7);return}let k=_e(L*3.1),j=_e(L*7.7+2),$=_e(L*1.7+9),at=_e(L*5.3+4);c.position.set(-6.2+(k-.5)*.9,6.2+(j-.5)*.9,9);let _t=Math.sqrt($)*.97,Rt=at*Math.PI*2,$t=Math.cos(Rt)*_t,Ht=Math.sin(Rt)*_t,_=Math.sqrt(1-_t*_t);l.position.set($t*9,1.2+Math.max(Ht*9+2.6,-.6),_*9+.6)},[d,p]=await Promise.all([Dl(Il),Dl(Ll)]),g=(L,k,j,$=!0)=>{let at=new ke(L);return at.wrapS=at.wrapT=hs,at.repeat.set(1/k,1/j),at.anisotropy=8,$&&(at.colorSpace=ze),at.needsUpdate=!0,at},y=Ji(2048,2048,L=>{L.filter="saturate(.8) brightness(1.12)";for(let k=0;k<12;k++){let j=-_e(k)*900;for(;j<2048;){let $=900+_e(k*9+j)*500,at=k*2048/12,_t=2048/12;L.drawImage(p,_e(j+k)*500,_e(k*3+j)*520,1200,200,j,at,$,_t),L.fillStyle=`rgba(${_e(j*2+k)>.5?"255,235,205":"70,40,15"},${_e(j+k*4)*.13})`,L.fillRect(j,at,$,_t),L.fillStyle="#2a190c88",L.fillRect(j,at,2.5,_t),j+=$}L.fillStyle="#2a190c77",L.fillRect(0,k*2048/12,2048,2.5)}}),m=Ji(512,512,L=>{let k=L.createImageData(512,512);for(let j=0;j<k.data.length;j+=4){let $=118+Math.random()*22;k.data[j]=k.data[j+1]=k.data[j+2]=$,k.data[j+3]=255}L.putImageData(k,0,0),L.filter="blur(1.2px)",L.drawImage(L.canvas,0,0)}),f=Ji(8,128,L=>{let k=L.createLinearGradient(0,0,0,128);k.addColorStop(0,"#fff"),k.addColorStop(.16,"#b5b5b5"),k.addColorStop(.6,"#3a3a3a"),k.addColorStop(1,"#161616"),L.fillStyle=k,L.fillRect(0,0,8,128)}),E=Ji(2048,32,L=>{L.fillStyle="#e9b04a",L.fillRect(0,0,2048,32),L.fillStyle="#18211e";for(let k=0;k<100;k++)L.fillRect(k*20.48,0,k%10?2.4:5,k%10?k%5?10:16:26)}),b=(L,k=kn)=>new k(L),M=g(Ji(310,1240,L=>{L.filter="saturate(.68) brightness(1.62)",L.drawImage(d,-20,-25)}),.62,2.3),z=g(p,1.5,.68),C=new ki(E);C.wrapS=Di,C.colorSpace=ze,C.anisotropy=8;let P=new ki(f),N=g(m,.7,.7,!1),w=g(y,2.1,2.1);w.wrapS=w.wrapT=Di;let v={parede:b({color:"#d8d6d1",roughness:.94,bumpMap:N,bumpScale:.5}),fundo:b({color:"#cfccc6",roughness:.95}),gesso:b({color:"#e9e8e4",roughness:.9}),forro:b({color:"#e9e8e4",roughness:.95,emissive:"#e6e2da",emissiveIntensity:.42}),piso:b({map:w,roughness:.5,bumpMap:w,bumpScale:.6}),pe:b({map:M,roughness:.5}),deitada:b({map:z,roughness:.55}),costas:b({map:M,roughness:.7,emissive:"#ffcf94",emissiveMap:P,emissiveIntensity:.5}),laca:b({color:Zo.verde,roughness:.44,clearcoat:.22,clearcoatRoughness:.34},xr),avesso:b({color:"#d8c0a0",roughness:.6,map:M}),escuro:b({color:"#1b201e",roughness:.7}),metal:b({color:"#33302c",roughness:.34,metalness:.85}),latao:b({color:"#c9a468",roughness:.3,metalness:.9}),led:b({color:"#000",emissive:"#ffd9a0",emissiveIntensity:3.4}),fita:b({map:C,roughness:.5})};v.pe.color.setRGB(1.12,1.1,1.06),v.deitada.color.setRGB(1.25,1.2,1.12),v.costas.color.setRGB(1.5,1.35,1.2),v.avesso.color.setRGB(1.12,1.1,1.06),v.piso.color.setRGB(1.25,1.2,1.15);let R=["#efe9dd","#c8b79e","#8f9a94","#e0d3bf","#5c6d66","#b4785a","#f4f1ea","#38464f"].map(L=>b({color:L,roughness:.96,bumpMap:N,bumpScale:.7})),W=(L,k,j,$)=>{let at=L.attributes.position,_t=L.attributes.normal,Rt=L.attributes.uv;for(let $t=0;$t<at.count;$t++){let Ht=at.getX($t),_=at.getY($t),A=at.getZ($t),F=Math.abs(_t.getX($t)),O=Math.abs(_t.getY($t));F>.7?Rt.setXY($t,A,_):O>.7?Rt.setXY($t,Ht,A):Rt.setXY($t,Ht,_)}return L},V=(L,k)=>{let j=L.attributes.uv;for(let $=0;$<j.count;$++)j.setXY($,j.getX($)+k*.37,j.getY($)+k*.23);return L};function H(L,k,j,$=0,at=0,_t=0){let Rt=new ge(k,j);return Rt.position.set($,at,_t),Rt.castShadow=Rt.receiveShadow=!0,L.add(Rt),Rt}let J=(L,k,j,$,at,_t,Rt,$t,Ht=0)=>H(L,V(W(new pn(at-k,_t-j,Rt-$)),Ht),$t,(k+at)/2,(j+_t)/2,($+Rt)/2),G=L=>new si(L.map(k=>new dt(...k)));function st(L,k,j,$,at,_t=0,Rt=0){let $t=new ys(k instanceof si?k:G(k),{depth:$-j-2*_t,bevelEnabled:_t>0,bevelSize:_t,bevelOffset:-_t,bevelThickness:_t,bevelSegments:2,curveSegments:1});return H(L,V($t,Rt),at,0,0,j+_t)}function X(L,k,j,$,at,_t){let Ht=[],_=[];for(let I=0;I<=16;I++)for(let Y=0;Y<=40;Y++){let ot=I/16,xt=Y/40*Math.PI*2,At=Math.min(1,Math.sqrt(ot*5+.02)),kt=.2*At*(1+ot*.06),Xt=(.009+.013*Math.min(1,ot*3))*(1+.55*ot*Math.sin(xt*7+_t*9)+.3*ot*Math.sin(xt*11+_t*4+ot*2));if(Ht.push(Math.cos(xt)*Xt,-ot*at-(1-At)*.02,Math.sin(xt)*kt),Y<40&&I<16){let Mt=I*41+Y;_.push(Mt,Mt+1,Mt+40+1,Mt+1,Mt+40+2,Mt+40+1)}}let A=new Fe;A.setAttribute("position",new de(Ht,3)),A.setAttribute("uv",new de(Ht.filter((I,Y)=>Y%3!==0),2)),A.setIndex(_),A.computeVertexNormals();let F=R[Math.floor(_e(_t*5.1)*R.length)];F.side=Ye;let O=H(L,A,F,k,j-.035,$);O.rotation.y=(_e(_t)-.5)*.12,H(L,new Ms(.014,.0022,6,14,4.2),v.metal,k,j+.004,$).rotation.y=Math.PI/2}let vt=(L,k,j,$)=>{let at=new ys((()=>{let _t=new si,Rt=L/2-$,$t=k/2-$;return _t.absarc(Rt,$t,$,0,Math.PI/2),_t.absarc(-Rt,$t,$,Math.PI/2,Math.PI),_t.absarc(-Rt,-$t,$,Math.PI,Math.PI*1.5),_t.absarc(Rt,-$t,$,Math.PI*1.5,Math.PI*2),_t})(),{depth:j-.02,bevelSize:.008,bevelThickness:.01,bevelSegments:2,curveSegments:5});return at.translate(0,0,-j/2+.01),at};function Tt(L,k,j,$,at,_t,Rt){for(let $t=0;$t<_t;$t++){let Ht=.034+_e(Rt+$t)*.014;H(L,vt(at*(.94+_e(Rt*3+$t)*.06),Ht,.3,Ht*.42),R[Math.floor(_e(Rt*2.3+$t*1.7)*R.length)],k+(_e(Rt+$t*7)-.5)*.012,j+Ht/2,$),j+=Ht+.003}}let Nt=[[[0,0],[.05,0],[.075,.03],[.082,.09],[.06,.15],[.03,.19],[.026,.22],[.034,.235]],[[0,0],[.04,0],[.07,.02],[.095,.05],[.1,.07]],[[0,0],[.045,0],[.055,.06],[.05,.13],[.02,.17],[.018,.25],[.022,.255]]],Kt=[b({color:"#e9e2d4",roughness:.7}),b({color:"#7d4a35",roughness:.75}),b({color:"#46524d",roughness:.6})],oe=(L,k,j,$,at)=>{let _t=Math.floor(at*3)%3,Rt=H(L,new _r(new Vi(Nt[_t].map($t=>new dt(...$t))).getPoints(26),36),Kt[Math.floor(at*7)%3],k,j,$);Rt.material.side=Ye};function Q(L,k,j,$,at,_t){let Rt=0,$t=k+at;for(;k<$t-.02;){let Ht=.018+_e(_t+Rt)*.026,_=.19+_e(_t*2+Rt)*.07;J(L,k,j,$-.08,k+Ht-.001,j+_,$+.08-_e(Rt+_t)*.02,R[Math.floor(_e(_t*9+Rt*3)*R.length)]),k+=Ht,Rt++}}function ut(L,k,j,$,at,_t){let Rt=J(L,k,j,-un+.12,$,j+at,-.1,_t>.5?R[1]:R[4]);return H(L,new Ms(.022,.004,6,16),v.latao,(k+$)/2,j+at*.6,-.094),Rt}let ft={L:3.42,A:2.6,tipo:"reto",cor:"verde"},lt=[],Bt=null,zt=null,Zt=-1,ae=["prateleiras","cabideiro","gavetas","nicho","cabideiro","prateleiras","gavetas","cabideiro","prateleiras","nicho"],tt=Array(12).fill(0),rt=Array(12).fill(0),T=Array(12).fill(!1),Ft=()=>ft.tipo==="escada"?.45:ft.A*.55,it=L=>ft.tipo==="reto"?ft.A:ft.A-(ft.A-Ft())*(L+ft.L/2)/ft.L,It=L=>{L&&(r.remove(L),L.traverse(k=>k.geometry&&k.geometry.dispose()))};function pt(L,k,j,$,at,_t,Rt,$t){let Ht=new je;L.add(Ht);let _=j-k;st(Ht,[[k,$],[k,at-.014],[j,at-.014],[j,$]],-he,0,v.pe,.0014,Rt),J(Ht,k,at-.03,-he-.012,j,at-.002,-he,v.escuro),J(Ht,k+.02,$+.02,-_t,j-.02,$+.032,-he,v.deitada);for(let A of[k+.014,j-.026])J(Ht,A,$+.02,-_t,A+.012,at-.04,-he,v.deitada,Rt);if(J(Ht,k+.014,$+.02,-_t,j-.014,at-.04,-_t+.012,v.deitada),$t){let A=_>.45?2:1;for(let F=0;F<A;F++)Tt(Ht,k+_*(F+.5)/A,$+.034,-.2,_/A-.06,Math.max(1,Math.floor((at-$-.07)/.05)),Rt+F*3)}return Ht}function qt(L,k,j){let $=new je;Bt.add($),k+=.0015,j-=.0015;let at=it(k)-.004,_t=it(j)-.004,Rt=Math.min(at,_t),$t=Rt>1.33,Ht=$t?ae[L]:"gavet\xE3o",_=.07,A=L*1.37+1,F=k+he,O=j-he,I=O-F,Y=bs-.024,ot={g:$,i:L,k:Ht,a:k,b:j,h:Rt,portas:[],gavetas:[]};st($,[[k,_],[k,at],[F,at],[F,_]],-un+.01,Y,v.pe,0,A),st($,[[O,_],[O,_t],[j,_t],[j,_]],-un+.01,Y,v.pe,0,A+2),st($,[[k,at-he],[k,at],[j,_t],[j,_t-he]],-un+.01,Y,v.pe),J($,F,_,-un+.01,O,_+he,Y,v.deitada,A);let xt=(ht,Ot,Vt=Ot)=>{let Wt=new Fe,gt=-un+.02;Wt.setAttribute("position",new de([F,ht,gt,O,ht,gt,O,Vt,gt,F,Ot,gt],3)),Wt.setAttribute("uv",new de([0,0,1,0,1,1,0,1],2)),Wt.setIndex([0,1,2,0,2,3]),Wt.computeVertexNormals();let mt=v.costas;H($,Wt,mt).castShadow=!1},At=ht=>{let Ot=J($,F+.03,ht-.006,-.075,O-.03,ht,-.063,v.led);Ot.castShadow=!1},kt=ht=>{J($,F,ht-he,-un+.02,O,ht,Y-.02,v.deitada,A+ht),At(ht-he)},Xt=(ht,Ot,Vt)=>{let Wt=(F+O)/2,gt=-.3;Ot<.16||(Vt=Math.floor(Vt*5.999),Vt===0?(Tt($,F+I*.27,ht,gt,I*.42,Math.min(5,Math.floor(Ot/.06)),A+ht*9),Tt($,F+I*.75,ht,gt,I*.4,Math.min(3,Math.floor(Ot/.07)),A+ht*5+2)):Vt===1?ut($,F+.03,ht,O-.03,Math.min(.21,Ot-.06),_e(A+ht)):Vt===2?(Q($,F+.02,ht,gt+.05,I*.5,A+ht),Ot>.28&&oe($,O-I*.22,ht,gt+.04,_e(A+ht*3))):Vt===3&&Ot>.28?(oe($,Wt-I*.2,ht,gt,_e(A*3+ht)),oe($,Wt+I*.14,ht,gt+.06,_e(A*5+ht))):Vt===4?(ut($,F+.02,ht,Wt-.008,Math.min(.18,Ot-.06),.2),ut($,Wt+.008,ht,O-.02,Math.min(.18,Ot-.06),.8)):Tt($,Wt,ht,gt,I*.62,Math.min(5,Math.floor(Ot/.06)),A+ht*4))},Mt=(ht,Ot,Vt=.36)=>{let Wt=Math.max(1,Math.round((Ot-ht)/Vt)),gt=(Ot-ht)/Wt;for(let mt=0;mt<Wt;mt++){let xe=ht+mt*gt,Jt=mt===Wt-1;xt(xe,Jt?at-he:xe+gt-he,Jt?_t-he:xe+gt-he),Jt?At(Rt-he-.002):kt(xe+gt),Xt(xe,gt-he,_e(A*2.1+mt*3.3))}};if(Ht==="gavet\xE3o"){let ht=Rt>.75?2:1,Ot=_+.004,Vt=(Rt-Ot-.004)/ht;xt(_,at-he,_t-he);for(let Wt=0;Wt<ht;Wt++){let gt=Wt===ht-1,mt=pt($,k+.001,j-.001,Ot+Wt*Vt,gt?Rt:Ot+(Wt+1)*Vt,.5,A+Wt,!0);mt.position.z=bs,ot.gavetas.push([mt,gt?.34:.2]),gt&&Math.abs(at-_t)>.01&&st($,[[k,Rt-.012],[k,at],[j,_t],[j,Rt-.012]].filter((xe,Jt,ye)=>Jt!==0||at>_t||!0),Y,bs,v.laca)}}else{let ht=_+he;if(Ht==="prateleiras")Mt(ht,Rt);else{let Ot=Ht==="gavetas"?5:2,Vt=Ht==="gavetas"?.2:.22,Wt=Ht==="nicho";xt(ht,ht+Ot*Vt);for(let gt=0;gt<Ot;gt++){let mt=pt($,Wt?k+.001:F+.012,Wt?j-.001:O-.012,(Wt?_+.003:ht)+gt*Vt,(Wt?_+.003:ht)+(gt+1)*Vt,.46,A+gt,!0);mt.position.z=Wt?bs:-.055,ot.gavetas.push([mt,[.12,.27,.06,0,0][Ot-1-gt]])}if(ht+=Ot*Vt+he,kt(ht),Ht==="cabideiro"){let gt=Rt>2.3?2.02:Rt-.03,mt=gt-.09;Rt>2.3?(kt(gt+he),Xt(gt+he,Rt-gt-2*he,.3),xt(gt+he,at-he,_t-he)):At(Rt-he-.002),xt(ht,Rt>2.3?gt:at-he,Rt>2.3?gt:_t-he);let xe=H($,new gs(.011,.011,I,16),v.latao,(F+O)/2,mt,-.3);xe.rotation.z=Math.PI/2;let Jt=Math.floor(I/.058);for(let ye=0;ye<Jt;ye++){let He=_e(A*3+ye);He>.1&&X($,F+I*(ye+.6)/(Jt+.2),mt,-.3,Math.min(mt-ht-.1,.72+He*.34),A+ye*1.13)}}else Mt(ht,Rt,Ht==="nicho"?.42:.36)}if(Ht!=="nicho"){let Ot=L%2===0,Vt=Ot?k:j,Wt=new je;Wt.position.set(Vt,0,bs-.021),$.add(Wt);let gt=.0012,mt=[[k+gt-Vt,_+.003],[k+gt-Vt,at-.002],[j-gt-Vt,_t-.002],[j-gt-Vt,_+.003]],xe=Ot?j-gt-Vt-.026:k+gt-Vt,Jt=it(xe+Vt+.013)-.012;st(Wt,mt,0,.02,v.laca,.0016),st(Wt,mt.map(([ye,He],fe)=>[ye+(fe<2?.003:-.003),He]),-.0015,5e-4,v.avesso),st(Wt,[[xe,_+.005],[xe,Jt],[xe+.026,Jt],[xe+.026,_+.005]],.0204,.034,v.pe,.003,A),ot.portas.push([Wt,Ot?-1:1,Vt])}}$.traverse(ht=>{ht.userData.mod=L}),lt.push(ot)}function Pt(){It(Bt),It(zt),Bt=new je,zt=new je,r.add(zt,Bt),lt=[];let{L,A:k,tipo:j}=ft,$=-L/2,at=L/2,_t=Math.max(1,Math.round(L/.6)),Rt=L/_t;J(Bt,$,0,-un+.02,at,.068,-.07,v.escuro);for(let Y=0;Y<_t;Y++)qt(Y,$+Y*Rt,$+(Y+1)*Rt);let $t=new Hi([[$,0],[at,0],[at,it(at)],[$,it($)]].map(Y=>new dt(...Y))),Ht,_=(k-Ft())/L;if(j==="escada"){let Y=fe=>k+.2-_*(fe-$),ot=Math.round((k-Ft())/.178),xt=L/ot,At=_*xt,kt=[],Xt=$-xt*9,Mt=Xt;kt.push([-14,0],[-14,Y(Xt)+At]);let ht=[];for(;Y(Mt)>.02;){let fe=Y(Mt);kt.push([Mt,fe]);let Oe=Mt+xt;kt.push([Oe,fe]),ht.push([Mt,Oe,fe]),Mt=Oe}kt.push([Mt,0]),Ht=G(kt);for(let[fe,Oe,le]of ht)J(zt,fe-.025,le,-un-.05,Oe,le+.036,.03,v.pe,fe);let Ot=ht.length;for(let fe=0;fe<Ot;fe++){let[Oe,le,$e]=ht[fe];for(let Tn of[.3,.8]){let Ge=Oe+(le-Oe)*Tn,nn=.9+_*(le-Oe)*(.5-Tn)+_*xt*0;H(zt,new gs(.006,.006,nn,8),v.metal,Ge,$e+.036+nn/2,-.03)}}let Vt=ht[0],Wt=ht[Ot-1],gt=Vt[0],mt=Wt[1],xe=(gt+mt)/2,Jt=Vt[2]+.94+_*xt/2,ye=Wt[2]+.94-_*xt/2,He=J(zt,-Math.hypot(mt-gt,ye-Jt)/2,-.018,-.022,Math.hypot(mt-gt,ye-Jt)/2,.018,.022,v.pe);He.position.set(xe,(Jt+ye)/2,-.03),He.rotation.z=Math.atan2(ye-Jt,mt-gt)}else Ht=G([[-14,0],[14,0],[14,8],[-14,8]]);Ht.holes.push($t),st(zt,Ht,-un-.02,0,v.parede);let A=H(zt,new ni(28,9),v.fundo,0,4.4,-un-.02);if(A.castShadow=!1,j==="teto"){let Y=Xt=>k+.03-_*(Xt-$),xt=$+(k+.03)/_,At=new Fe;At.setAttribute("position",new de([-7,Y(-7),0,xt,0,0,xt,0,12,-7,Y(-7),12],3)),At.setAttribute("uv",new de([0,0,9,0,9,12,0,12],2)),At.setIndex([0,1,2,0,2,3]),At.computeVertexNormals();let kt=v.forro;kt.side=Ye,H(zt,At,kt).castShadow=!1}let F=j==="reto"?14:$+(k+(j==="escada"?.2:0))/_-(j==="escada"?.25:.22);J(zt,-14,0,0,$-.002,.1,.014,v.gesso),F>at&&J(zt,at+.002,0,0,F,.1,.014,v.gesso);let O=H(zt,new ni(28,14),v.piso,0,0,6.3);{let Y=O.geometry.attributes.uv;for(let ot=0;ot<Y.count;ot++)Y.setXY(ot,Y.getX(ot)*28,Y.getY(ot)*14)}O.rotation.x=-Math.PI/2,O.castShadow=!1;let I=H(zt,new pn(L,.004,.13),v.fita,0,.003,.3);{let Y=I.geometry.attributes.uv;for(let ot=0;ot<Y.count;ot++)Y.setX(ot,Y.getX(ot)*L)}Ut(),t({n:_t,w:Rt,mods:lt.map(Y=>({k:Y.k,aberto:rt[Y.i]>.5}))})}let S=0,x=0,B=0,Z=0,nt=.1,K=0;function Ut(){if(!S)return;let L=Math.max((ft.A+.06)/(1-nt-.13),(ft.L+(S<700?1.2:1.1))*x/S),k=L*.5-Math.max(.13*L,(L*(1-nt)-ft.A)*.42),j=L/2/Math.tan(a.fov*Math.PI/360)*(1.06-.06*K),$=1.32;a.aspect=S/x,a.position.set(Math.sin(B)*j,$,Math.cos(B)*j),a.lookAt(0,$,0),a.setViewOffset(S,x,0,($-k)/L*x,S,x),a.updateMatrixWorld();let at=(_t,Rt,$t)=>{let Ht=new D(_t,Rt,$t).project(a);return[(Ht.x+1)/2*S,(1-Ht.y)/2*x]};n({largura:at(0,0,.34),altura:at(-ft.L/2-.07,it(-ft.L/2)/2,.02),k:j})}let yt=(L={})=>new ln(4,4,{type:ci,minFilter:Ze,magFilter:Ze,depthBuffer:!1,...L}),Ct=yt({depthBuffer:!0,samples:4}),te=[yt(),yt()],ct=0,Lt=72,Gt=new Bi(-1,1,1,-1,0,1),Yt=new Fe;Yt.setAttribute("position",new de([-1,-1,0,3,-1,0,-1,3,0],3)),Yt.setAttribute("uv",new de([0,0,2,0,0,2],2));let Dt=(L,k)=>{let j=new ge(Yt,new tn({uniforms:L,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:k}));j.frustumCulled=!1;let $=new ii;return $.add(j),[$,L]},[re,jt]=Dt({a:{value:null},b:{value:null},k:{value:1}},"uniform sampler2D a,b;uniform float k;varying vec2 u;void main(){gl_FragColor=mix(texture2D(a,u),min(texture2D(b,u),vec4(8.)),k);}"),[ue,U]=Dt({a:{value:null}},`uniform sampler2D a;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(a,u).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`);function St(L){u(L);let k=s.getDrawingBufferSize(new dt);if(L){let j=a.view.offsetY,$=_e(L*2.3)-.5,at=_e(L*4.9)-.5;a.setViewOffset(S,x,$*S/k.x,j+at*x/k.y,S,x),s.setRenderTarget(Ct),s.render(r,a),a.setViewOffset(S,x,0,j,S,x)}else s.setRenderTarget(Ct),s.render(r,a);jt.a.value=te[0].texture,jt.b.value=Ct.texture,jt.k.value=1/Math.max(1,L),s.setRenderTarget(te[1]),s.render(re,Gt),te.reverse(),U.a.value=te[0].texture,s.setRenderTarget(null),s.render(ue,Gt)}function q(){let L=i.parentNode.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2);if(L.width){S=L.width,x=L.height,s.setPixelRatio(k),s.setSize(S,x,!1);for(let j of[Ct,...te])j.setSize(Math.round(S*k),Math.round(x*k));Ut(),ie()}}let et=!1,bt=!1,Et=0,Qt=L=>L*L*(3-2*L);function ve(L){if(!et){bt=!1;return}let k=Math.min(50,L-Et)/1e3;Et=L;let j=!1;for(let $ of lt){let at=$.i,_t=rt[at]-tt[at];_t&&(j=!0,tt[at]+=_t*(1-Math.exp(-k*5.2)),Math.abs(rt[at]-tt[at])<.002&&(tt[at]=rt[at]));let Rt=tt[at],$t=Pr((Rt-.45)/.55);for(let[Ht,_,A]of $.portas){let F=Rt*1.535;Ht.rotation.y=_*F,Ht.position.x=A-_*Math.sin(F)*.0215}for(let[Ht,_]of $.gavetas)Ht.userData.z===void 0&&(Ht.userData.z=Ht.position.z),Ht.position.z=Ht.userData.z+Qt($.portas.length?$t:Rt)*_}if(Math.abs(Z-B)>4e-4&&(B+=(Z-B)*(1-Math.exp(-k*8)),j=!0,Ut()),j||we)we=!1,ct=0,St(0);else if(ct<Lt){let $=ct?2:1;for(let at=0;at<$;at++)St(++ct)}j||we||ct<Lt?requestAnimationFrame(ve):bt=!1}let we=!0;function ie(){we=!0,!bt&&et&&(bt=!0,Et=performance.now(),requestAnimationFrame(ve))}let Ve=new wr,Ee=null,$i=L=>{let k=i.getBoundingClientRect();Ve.setFromCamera(new dt((L.clientX-k.left)/k.width*2-1,1-(L.clientY-k.top)/k.height*2),a);let j=Ve.intersectObjects([Bt,zt],!0)[0];return j&&j.object.userData.mod};i.addEventListener("mousedown",L=>L.preventDefault()),i.addEventListener("pointerdown",L=>{Ee=[L.clientX,Z,!1],i.setPointerCapture(L.pointerId)}),i.addEventListener("pointermove",L=>{if(!Ee){i.style.cursor=$i(L)===void 0?"grab":"pointer";return}let k=L.clientX-Ee[0];Math.abs(k)>5&&(Ee[2]=!0),Ee[2]&&(Z=Pr(Ee[1]-k/S*1.5,-.62,ft.tipo==="teto"?.08:.62),i.style.cursor="grabbing",ie())}),i.addEventListener("pointerup",L=>{if(Ee&&!Ee[2]){let k=$i(L);k!==void 0&&e(k)}Ee=null}),i.addEventListener("pointercancel",()=>Ee=null),i.addEventListener("webglcontextlost",L=>L.preventDefault());let Ki=()=>t({n:lt.length,w:ft.L/lt.length,mods:lt.map(L=>({k:L.k,aberto:rt[L.i]>.5}))});v.laca.color.set(Zo.verde),Pt();let Je=()=>new Promise(L=>requestAnimationFrame(L)),li=new Set([c.map]);r.traverse(L=>{if(L.material)for(let k of["map","bumpMap","roughnessMap","emissiveMap","normalMap"])L.material[k]&&li.add(L.material[k])});for(let L of li)await Je(),s.initTexture(L);await Je(),u(0),s.setRenderTarget(Ct);let ws=s.compileAsync(r,a);return s.setRenderTarget(null),await ws,await Je(),await s.compileAsync(re,Gt),await s.compileAsync(ue,Gt),await Je(),{poe(L){let k=L.cor&&L.cor!==ft.cor,j=["L","A","tipo"].some($=>L[$]!==void 0&&L[$]!==ft[$]);Object.assign(ft,L),ft.tipo==="teto"&&(B=Z=Math.min(Z,.08)),k&&v.laca.color.set(Zo[ft.cor]),j&&Pt(),ie()},abre(L,k=rt[L]<.5,j=!0){rt[L]=+k,j&&(T[L]=!0),Ki(),ie()},guarda(L,k){ae[L]=k,T[L]=!0,rt[L]=1,Pt(),ie()},rola(L){let k=lt.length,j=!1;for(let at=0;at<k;at++)if(!T[at]){let _t=+(L>.3+.5*at/k&&(k<4||at%3!==2));_t!==rt[at]&&(rt[at]=_t,j=!0)}let $=Pr(L);Math.abs($-K)>.002&&(K=$,Ut(),j=!0),j&&(Ki(),ie())},gira(L){Z=Pr(Z+L,-.62,ft.tipo==="teto"?.08:.62),ie()},vivo(L){et=L,L&&ie()},faixa(L){nt=L,Ut(),ie()},tamanho:q,pronto:()=>!bt&&ct>=Lt}};})();
