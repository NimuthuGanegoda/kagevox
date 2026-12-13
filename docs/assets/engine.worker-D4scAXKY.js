(function(){var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},s=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),c=(e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r},l=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},u=(n,r,o)=>(o=n==null?{}:e(i(n)),l(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));
/**
* @license
* Copyright 2019 Google LLC
* SPDX-License-Identifier: Apache-2.0
*/
let d=Symbol(`Comlink.proxy`),f=Symbol(`Comlink.endpoint`),p=Symbol(`Comlink.releaseProxy`),m=Symbol(`Comlink.finalizer`),h=Symbol(`Comlink.thrown`),g=e=>typeof e==`object`&&!!e||typeof e==`function`,_=/* @__PURE__ */ new Map([[`proxy`,{canHandle:e=>g(e)&&e[d],serialize(e){let{port1:t,port2:n}=new MessageChannel;return y(e,t),[n,[n]]},deserialize(e){return e.start(),S(e)}}],[`throw`,{canHandle:e=>g(e)&&h in e,serialize({value:e}){let t;return t=e instanceof Error?{isError:!0,value:{message:e.message,name:e.name,stack:e.stack}}:{isError:!1,value:e},[t,[]]},deserialize(e){throw e.isError?Object.assign(Error(e.value.message),e.value):e.value}}]]);function v(e,t){for(let n of e)if(t===n||n===`*`||n instanceof RegExp&&n.test(t))return!0;return!1}function y(e,t=globalThis,n=[`*`]){t.addEventListener(`message`,function r(i){if(!i||!i.data)return;if(!v(n,i.origin)){console.warn(`Invalid origin '${i.origin}' for comlink proxy`);return}let{id:a,type:o,path:s}=Object.assign({path:[]},i.data),c=(i.data.argumentList||[]).map(oe),l;try{let t=s.slice(0,-1).reduce((e,t)=>e[t],e),n=s.reduce((e,t)=>e[t],e);switch(o){case`GET`:l=n;break;case`SET`:t[s.slice(-1)[0]]=oe(i.data.value),l=!0;break;case`APPLY`:l=n.apply(t,c);break;case`CONSTRUCT`:l=ie(new n(...c));break;case`ENDPOINT`:{let{port1:t,port2:n}=new MessageChannel;y(e,n),l=re(t,[t])}break;case`RELEASE`:l=void 0;break;default:return}}catch(e){l={value:e,[h]:0}}Promise.resolve(l).catch(e=>({value:e,[h]:0})).then(n=>{let[i,s]=ae(n);t.postMessage(Object.assign(Object.assign({},i),{id:a}),s),o===`RELEASE`&&(t.removeEventListener(`message`,r),x(t),m in e&&typeof e[m]==`function`&&e[m]())}).catch(e=>{let[n,r]=ae({value:/* @__PURE__ */ TypeError(`Unserializable return value`),[h]:0});t.postMessage(Object.assign(Object.assign({},n),{id:a}),r)})}),t.start&&t.start()}function b(e){return e.constructor.name===`MessagePort`}function x(e){b(e)&&e.close()}function S(e,t){let n=/* @__PURE__ */ new Map;return e.addEventListener(`message`,function(e){let{data:t}=e;if(!t||!t.id)return;let r=n.get(t.id);if(r)try{r(t)}finally{n.delete(t.id)}}),te(e,n,[],t)}function C(e){if(e)throw Error(`Proxy has been released and is not useable`)}function w(e){return se(e,/* @__PURE__ */ new Map,{type:`RELEASE`}).then(()=>{x(e)})}let T=/* @__PURE__ */ new WeakMap,E=`FinalizationRegistry`in globalThis&&new FinalizationRegistry(e=>{let t=(T.get(e)||0)-1;T.set(e,t),t===0&&w(e)});function D(e,t){let n=(T.get(t)||0)+1;T.set(t,n),E&&E.register(e,t,e)}function ee(e){E&&E.unregister(e)}function te(e,t,n=[],r=function(){}){let i=!1,a=new Proxy(r,{get(r,o){if(C(i),o===p)return()=>{ee(a),w(e),t.clear(),i=!0};if(o===`then`){if(n.length===0)return{then:()=>a};let r=se(e,t,{type:`GET`,path:n.map(e=>e.toString())}).then(oe);return r.then.bind(r)}return te(e,t,[...n,o])},set(r,a,o){C(i);let[s,c]=ae(o);return se(e,t,{type:`SET`,path:[...n,a].map(e=>e.toString()),value:s},c).then(oe)},apply(r,a,o){C(i);let s=n[n.length-1];if(s===f)return se(e,t,{type:`ENDPOINT`}).then(oe);if(s===`bind`)return te(e,t,n.slice(0,-1));let[c,l]=k(o);return se(e,t,{type:`APPLY`,path:n.map(e=>e.toString()),argumentList:c},l).then(oe)},construct(r,a){C(i);let[o,s]=k(a);return se(e,t,{type:`CONSTRUCT`,path:n.map(e=>e.toString()),argumentList:o},s).then(oe)}});return D(a,e),a}function O(e){return Array.prototype.concat.apply([],e)}function k(e){let t=e.map(ae);return[t.map(e=>e[0]),O(t.map(e=>e[1]))]}let ne=/* @__PURE__ */ new WeakMap;function re(e,t){return ne.set(e,t),e}function ie(e){return Object.assign(e,{[d]:!0})}function ae(e){for(let[t,n]of _)if(n.canHandle(e)){let[r,i]=n.serialize(e);return[{type:`HANDLER`,name:t,value:r},i]}return[{type:`RAW`,value:e},ne.get(e)||[]]}function oe(e){switch(e.type){case`HANDLER`:return _.get(e.name).deserialize(e.value);case`RAW`:return e.value}}function se(e,t,n,r){return new Promise(i=>{let a=ce();t.set(a,i),e.start&&e.start(),e.postMessage(Object.assign({id:a},n),r)})}function ce(){return[,,,,].fill(0).map(()=>Math.floor(Math.random()*(2**53-1)).toString(16)).join(`-`)}function le(e,t=`INTERNAL`){if(e instanceof A)return e;let n=e instanceof Error?e.message:String(e);return ue.test(n)?new A(`OOM`,`out of memory`,n,!0):new A(t,n,e instanceof Error?e.stack:void 0)}var A,ue,de=o((()=>{A=class extends Error{code;detail;recoverable;name=`AppError`;constructor(e,t,n,r=!1){super(t),this.code=e,this.detail=n,this.recoverable=r}},ue=/out of memory|\boom\b|bad_alloc|allocation failed|could not allocate|Maximum memory size exceeded/i}));de();let fe={contentvec:`contentvec`,rmvpe:`rmvpe`,separator:`uvr-hp-vocal`};fe.separator;let pe=(e,t)=>t?pe(t,e%t):e;function me(e){let t=1,n=1;for(let r=1;r<200&&(n*=(e/(2*r))**2,t+=n,!(n<t*1e-17));r++);return t}function he(e,t,n=5){let r=new Float64Array(e),i=(e-1)/2,a=me(n),o=0;for(let s=0;s<e;s++){let c=t*(s-i),l=c===0?1:Math.sin(Math.PI*c)/(Math.PI*c),u=2*s/(e-1)-1,d=me(n*Math.sqrt(Math.max(0,1-u*u)))/a;r[s]=t*l*d,o+=r[s]}for(let t=0;t<e;t++)r[t]/=o;return r}let ge=/* @__PURE__ */ new Map;function _e(e,t){let n=`${e}/${t}`,r=ge.get(n);if(!r){let i=Math.max(e,t),a=10*i,o=he(2*a+1,1/i),s=t-a%t,c=new Float64Array(s+o.length);for(let t=0;t<o.length;t++)c[s+t]=o[t]*e;r={h:c,preRemove:Math.floor((a+s)/t)},ge.set(n,r)}return r}function ve(e,t,n){let r=pe(t,n);t/=r,n/=r;let i=e.length;if(t===1&&n===1)return Float32Array.from(e);let a=Math.floor(i*t/n)+(i*t%n?1:0),{h:o,preRemove:s}=_e(t,n),c=o.length,l=new Float32Array(a);for(let r=0;r<a;r++){let a=(r+s)*n,u=Math.min(i-1,Math.floor(a/t)),d=0;for(let n=Math.max(0,Math.ceil((a-c+1)/t));n<=u;n++)d+=e[n]*o[a-n*t];l[r]=d}return l}let j=(e,t,n)=>ve(e,n,t);
/*!
* ONNX Runtime Web v1.31.1
* Copyright (c) Microsoft Corporation. All rights reserved.
* Licensed under the MIT License.
*/
var ye=Object.create,be=Object.defineProperty,xe=Object.getOwnPropertyDescriptor,Se=Object.getOwnPropertyNames,Ce=Object.getPrototypeOf,we=Object.prototype.hasOwnProperty,Te=(e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error(`Dynamic require of "`+e+`" is not supported`)}),M=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},N=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Ee=(e,t)=>{for(var n in t)be(e,n,{get:t[n],enumerable:!0})},De=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of Se(t))!we.call(e,i)&&i!==n&&be(e,i,{get:()=>t[i],enumerable:!(r=xe(t,i))||r.enumerable});return e},P=(e,t,n)=>(n=e==null?{}:ye(Ce(e)),De(t||!e||!e.__esModule?be(n,`default`,{value:e,enumerable:!0}):n,e)),Oe=e=>De(be({},`__esModule`,{value:!0}),e),ke,Ae,je,Me,Ne,Pe,Fe,Ie=M(()=>{"use strict";ke=/* @__PURE__ */ new Map,Ae=[],je=/* @__PURE__ */ new WeakMap,Me=(e,t,n)=>{if(t&&typeof t.init==`function`&&typeof t.createInferenceSessionHandler==`function`){let r=ke.get(e);if(r===void 0)ke.set(e,{backend:t,priority:n});else{if(r.priority>n)return;if(r.priority===n&&r.backend!==t)throw Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let t=Ae.indexOf(e);t!==-1&&Ae.splice(t,1);for(let t=0;t<Ae.length;t++)if(ke.get(Ae[t]).priority<=n){Ae.splice(t,0,e);return}Ae.push(e)}}else throw TypeError(`not a valid backend`)},Ne=async e=>{let t=ke.get(e);if(!t)return`backend not found.`;if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{if(!n){let n=t.backend,r=je.get(n);t.initPromise=r?r.then(async()=>n.init(e),async()=>n.init(e)):n.init(e),je.set(n,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(e){return n||(t.error=`${e}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Pe=async e=>{let t=e.executionProviders||[],n=t.map(e=>typeof e==`string`?e:e.name),r=n.length===0?Ae:n,i,a=[],o=/* @__PURE__ */ new Set;for(let e of r){let t=await Ne(e);typeof t==`string`?a.push({name:e,err:t}):(i||=t,i===t&&o.add(e))}if(!i)throw Error(`no available backend found. ERR: ${a.map(e=>`[${e.name}] ${e.err}`).join(`, `)}`);for(let{name:e,err:t}of a)n.includes(e)&&console.warn(`removing requested execution provider "${e}" from session options because it is not available: ${t}`);let s=t.filter(e=>o.has(typeof e==`string`?e:e.name));return[i,new Proxy(e,{get:(e,t)=>t===`executionProviders`?s:Reflect.get(e,t)})]},Fe=async()=>{let e=[];for(let t of Ae){if(typeof ke.get(t).backend.createLoraAdapterHandler!=`function`)continue;let n=await Ne(t);if(typeof n!=`string`)return n;e.push({name:t,err:n})}let t=e.length===0?``:` ERR: ${e.map(e=>`[${e.name}] ${e.err}`).join(`, `)}`;throw Error(`no available backend supports LoRA adapters.${t}`)}}),Le=M(()=>{"use strict";Ie()}),Re,ze=M(()=>{"use strict";Re=`1.31.1`}),Be,Ve,He=M(()=>{"use strict";ze(),Be=`warning`,Ve={wasm:{},webgl:{},webgpu:{},versions:{common:Re},set logLevel(e){if(e!==void 0){if(typeof e!=`string`||[`verbose`,`info`,`warning`,`error`,`fatal`].indexOf(e)===-1)throw Error(`Unsupported logging level: ${e}`);Be=e}},get logLevel(){return Be}},Object.defineProperty(Ve,"logLevel",{enumerable:!0})}),F,Ue=M(()=>{"use strict";He(),F=Ve}),We,Ge,Ke,qe,Je,Ye,Xe=M(()=>{"use strict";He(),We=(e,t)=>{(typeof Ve.trace>`u`?!Ve.wasm.trace:!Ve.trace)||console.timeStamp(`${e}::ORT::${t}`)},Ge=(e,t)=>{let n=(/* @__PURE__ */ Error()).stack?.split(/\r\n|\r|\n/g)||[],r=!1;for(let i=0;i<n.length;i++){if(r&&!n[i].includes(`TRACE_FUNC`)){let r=`FUNC_${e}::${n[i].trim().split(` `)[1]}`;t&&(r+=`::${t}`),We(`CPU`,r);return}n[i].includes(`TRACE_FUNC`)&&(r=!0)}},Ke=e=>{(typeof Ve.trace>`u`?!Ve.wasm.trace:!Ve.trace)||Ge(`BEGIN`,e)},qe=e=>{(typeof Ve.trace>`u`?!Ve.wasm.trace:!Ve.trace)||Ge(`END`,e)},Je=e=>{(typeof Ve.trace>`u`?!Ve.wasm.trace:!Ve.trace)||console.time(`ORT::${e}`)},Ye=e=>{(typeof Ve.trace>`u`?!Ve.wasm.trace:!Ve.trace)||console.timeEnd(`ORT::${e}`)}}),Ze,Qe=M(()=>{"use strict";Ie(),Xe(),Ze=class e{constructor(e,t){this.backend=e,this.handler=t}static async create(t){if(Ke(),typeof t!=`string`&&!(t instanceof Uint8Array))throw TypeError(`Unexpected argument[0]: must be 'path' or 'buffer'.`);let n=await Fe(),r=await n.createLoraAdapterHandler(t);return qe(),new e(n,r)}async release(){return this.handler.dispose()}}}),$e,et,tt=M(()=>{"use strict";$e=(e,t)=>{let n=typeof document<`u`?document.createElement(`canvas`):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let r=n.getContext(`2d`);if(r!=null){let i,a;t?.tensorLayout!==void 0&&t.tensorLayout===`NHWC`?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let o=t?.format===void 0?`RGB`:t.format,s=t?.norm,c,l;s===void 0||s.mean===void 0?c=[255,255,255,255]:typeof s.mean==`number`?c=[s.mean,s.mean,s.mean,s.mean]:(c=[s.mean[0],s.mean[1],s.mean[2],0],s.mean[3]!==void 0&&(c[3]=s.mean[3])),s===void 0||s.bias===void 0?l=[0,0,0,0]:typeof s.bias==`number`?l=[s.bias,s.bias,s.bias,s.bias]:(l=[s.bias[0],s.bias[1],s.bias[2],0],s.bias[3]!==void 0&&(l[3]=s.bias[3]));let u=a*i,d=0,f=u,p=u*2,m=-1;o===`RGBA`?(d=0,f=u,p=u*2,m=u*3):o===`RGB`?(d=0,f=u,p=u*2):o===`RBG`&&(d=0,p=u,f=u*2);for(let t=0;t<a;t++)for(let n=0;n<i;n++){let i=(e.data[d++]-l[0])*c[0],a=(e.data[f++]-l[1])*c[1],o=(e.data[p++]-l[2])*c[2],s=m===-1?255:(e.data[m++]-l[3])*c[3];r.fillStyle=`rgba(`+i+`,`+a+`,`+o+`,`+s+`)`,r.fillRect(n,t,1,1)}if(`toDataURL`in n)return n.toDataURL();throw Error(`toDataURL is not supported`)}throw Error(`Can not access image data`)},et=(e,t)=>{let n=typeof document<`u`?document.createElement(`canvas`).getContext(`2d`):new OffscreenCanvas(1,1).getContext(`2d`),r;if(n!=null){let i,a,o;t?.tensorLayout!==void 0&&t.tensorLayout===`NHWC`?(i=e.dims[2],a=e.dims[1],o=e.dims[3]):(i=e.dims[3],a=e.dims[2],o=e.dims[1]);let s=t!==void 0&&t.format!==void 0?t.format:`RGB`,c=t?.norm,l,u;c===void 0||c.mean===void 0?l=[255,255,255,255]:typeof c.mean==`number`?l=[c.mean,c.mean,c.mean,c.mean]:(l=[c.mean[0],c.mean[1],c.mean[2],255],c.mean[3]!==void 0&&(l[3]=c.mean[3])),c===void 0||c.bias===void 0?u=[0,0,0,0]:typeof c.bias==`number`?u=[c.bias,c.bias,c.bias,c.bias]:(u=[c.bias[0],c.bias[1],c.bias[2],0],c.bias[3]!==void 0&&(u[3]=c.bias[3]));let d=a*i;if(t!==void 0&&(t.format!==void 0&&o===4&&t.format!==`RGBA`||o===3&&t.format!==`RGB`&&t.format!==`BGR`))throw Error(`Tensor format doesn't match input tensor dims`);let f=0,p=1,m=2,h=3,g=0,_=d,v=d*2,y=-1;s===`RGBA`?(g=0,_=d,v=d*2,y=d*3):s===`RGB`?(g=0,_=d,v=d*2):s===`RBG`&&(g=0,v=d,_=d*2),r=n.createImageData(i,a);for(let t=0;t<a*i;f+=4,p+=4,m+=4,h+=4,t++)r.data[f]=(e.data[g++]-u[0])*l[0],r.data[p]=(e.data[_++]-u[1])*l[1],r.data[m]=(e.data[v++]-u[2])*l[2],r.data[h]=y===-1?255:(e.data[y++]-u[3])*l[3]}else throw Error(`Can not access image data`);return r}}),nt,rt,it,at,ot,st,ct=M(()=>{"use strict";vt(),nt=(e,t)=>{if(e===void 0)throw Error(`Image buffer must be defined`);if(t.height===void 0||t.width===void 0)throw Error(`Image height and width must be defined`);if(t.tensorLayout===`NHWC`)throw Error(`NHWC Tensor layout is not supported yet`);let{height:n,width:r}=t,i=t.norm??{mean:255,bias:0},a,o;a=typeof i.mean==`number`?[i.mean,i.mean,i.mean,i.mean]:[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],o=typeof i.bias==`number`?[i.bias,i.bias,i.bias,i.bias]:[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let s=t.format===void 0?`RGBA`:t.format,c=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:`RGB`,l=n*r,u=c===`RGBA`?new Float32Array(l*4):new Float32Array(l*3),d=4,f=0,p=1,m=2,h=3,g=0,_=l,v=l*2,y=-1;s===`RGB`&&(d=3,f=0,p=1,m=2,h=-1),c===`RGBA`?y=l*3:c===`RBG`?(g=0,v=l,_=l*2):c===`BGR`&&(v=0,_=l,g=l*2);for(let t=0;t<l;t++,f+=d,m+=d,p+=d,h+=d)u[g++]=(e[f]+o[0])/a[0],u[_++]=(e[p]+o[1])/a[1],u[v++]=(e[m]+o[2])/a[2],y!==-1&&h!==-1&&(u[y++]=(e[h]+o[3])/a[3]);return c===`RGBA`?new _t(`float32`,u,[1,4,n,r]):new _t(`float32`,u,[1,3,n,r])},rt=async(e,t)=>{let n=typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement,r=typeof ImageData<`u`&&e instanceof ImageData,i=typeof ImageBitmap<`u`&&e instanceof ImageBitmap,a=typeof e==`string`,o,s=t??{},c=()=>{if(typeof document<`u`)return document.createElement(`canvas`);if(typeof OffscreenCanvas<`u`)return new OffscreenCanvas(1,1);throw Error(`Canvas is not supported`)},l=e=>typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||e instanceof OffscreenCanvas?e.getContext(`2d`):null;if(n){let n=c();n.width=e.width,n.height=e.height;let r=l(n);if(r!=null){let n=e.height,i=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(n=t.resizedHeight,i=t.resizedWidth),t!==void 0){if(s=t,t.tensorFormat!==void 0)throw Error(`Image input config format must be RGBA for HTMLImageElement`);s.tensorFormat=`RGBA`,s.height=n,s.width=i}else s.tensorFormat=`RGBA`,s.height=n,s.width=i;r.drawImage(e,0,0),o=r.getImageData(0,0,i,n).data}else throw Error(`Can not access image data`)}else if(r){let n,r;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(n=t.resizedHeight,r=t.resizedWidth):(n=e.height,r=e.width),t!==void 0&&(s=t),s.format=`RGBA`,s.height=n,s.width=r,t!==void 0){let t=c();t.width=r,t.height=n;let i=l(t);if(i!=null)i.putImageData(e,0,0),o=i.getImageData(0,0,r,n).data;else throw Error(`Can not access image data`)}else o=e.data}else if(i){if(t===void 0)throw Error(`Please provide image config with format for Imagebitmap`);let n=c();n.width=e.width,n.height=e.height;let r=l(n);if(r!=null){let t=e.height,n=e.width;return r.drawImage(e,0,0,n,t),o=r.getImageData(0,0,n,t).data,s.height=t,s.width=n,nt(o,s)}throw Error(`Can not access image data`)}else{if(a)return new Promise((t,n)=>{let r=c(),i=l(r);if(!e||!i)return n();let a=new Image;a.crossOrigin=`Anonymous`,a.src=e,a.onload=()=>{r.width=a.width,r.height=a.height,i.drawImage(a,0,0,r.width,r.height);let e=i.getImageData(0,0,r.width,r.height);s.height=r.height,s.width=r.width,t(nt(e.data,s))}});throw Error(`Input data provided is not supported - aborted tensor creation`)}if(o!==void 0)return nt(o,s);throw Error(`Input data provided is not supported - aborted tensor creation`)},it=(e,t)=>{let{width:n,height:r,download:i,dispose:a}=t;return new _t({location:`texture`,type:`float32`,texture:e,dims:[1,r,n,4],download:i,dispose:a})},at=(e,t)=>{let{dataType:n,dims:r,download:i,dispose:a}=t;return new _t({location:`gpu-buffer`,type:n??`float32`,gpuBuffer:e,dims:r,download:i,dispose:a})},ot=(e,t)=>{let{dataType:n,dims:r,download:i,dispose:a}=t;return new _t({location:`ml-tensor`,type:n??`float32`,mlTensor:e,dims:r,download:i,dispose:a})},st=(e,t,n)=>new _t({location:`cpu-pinned`,type:e,data:t,dims:n??[t.length]})}),lt,ut,dt,ft,pt=M(()=>{"use strict";lt=/* @__PURE__ */ new Map([[`float32`,Float32Array],[`uint8`,Uint8Array],[`int8`,Int8Array],[`uint16`,Uint16Array],[`int16`,Int16Array],[`int32`,Int32Array],[`bool`,Uint8Array],[`float64`,Float64Array],[`uint32`,Uint32Array],[`int4`,Uint8Array],[`uint4`,Uint8Array]]),ut=/* @__PURE__ */ new Map([[Float32Array,`float32`],[Uint8Array,`uint8`],[Int8Array,`int8`],[Uint16Array,`uint16`],[Int16Array,`int16`],[Int32Array,`int32`],[Float64Array,`float64`],[Uint32Array,`uint32`]]),dt=!1,ft=()=>{if(!dt){dt=!0;let e=typeof BigInt64Array<`u`&&BigInt64Array.from,t=typeof BigUint64Array<`u`&&BigUint64Array.from,n=globalThis.Float16Array,r=typeof n<`u`&&n.from;e&&(lt.set(`int64`,BigInt64Array),ut.set(BigInt64Array,`int64`)),t&&(lt.set(`uint64`,BigUint64Array),ut.set(BigUint64Array,`uint64`)),r?(lt.set(`float16`,n),ut.set(n,`float16`)):lt.set(`float16`,Uint16Array)}}}),mt,ht,gt=M(()=>{"use strict";vt(),mt=e=>{let t=1;for(let n=0;n<e.length;n++){let r=e[n];if(typeof r!=`number`||!Number.isSafeInteger(r))throw TypeError(`dims[${n}] must be an integer, got: ${r}`);if(r<0)throw RangeError(`dims[${n}] must be a non-negative integer, got: ${r}`);t*=r}return t},ht=(e,t)=>{switch(e.location){case`cpu`:return new _t(e.type,e.data,t);case`cpu-pinned`:return new _t({location:`cpu-pinned`,data:e.data,type:e.type,dims:t});case`texture`:return new _t({location:`texture`,texture:e.texture,type:e.type,dims:t});case`gpu-buffer`:return new _t({location:`gpu-buffer`,gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case`ml-tensor`:return new _t({location:`ml-tensor`,mlTensor:e.mlTensor,type:e.type,dims:t});default:throw Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),_t,vt=M(()=>{"use strict";tt(),ct(),pt(),gt(),_t=class{constructor(e,t,n){ft();let r,i;if(typeof e==`object`&&`location`in e)switch(this.dataLocation=e.location,r=e.type,i=e.dims,e.location){case`cpu-pinned`:{let t=lt.get(r);if(!t)throw TypeError(`unsupported type "${r}" to create tensor from pinned buffer`);if(!(e.data instanceof t))throw TypeError(`buffer should be of type ${t.name}`);this.cpuData=e.data;break}case`texture`:if(r!==`float32`)throw TypeError(`unsupported type "${r}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break;case`gpu-buffer`:if(r!==`float32`&&r!==`float16`&&r!==`int32`&&r!==`int64`&&r!==`uint32`&&r!==`uint8`&&r!==`bool`&&r!==`uint4`&&r!==`int4`)throw TypeError(`unsupported type "${r}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break;case`ml-tensor`:if(r!==`float32`&&r!==`float16`&&r!==`int32`&&r!==`int64`&&r!==`uint32`&&r!==`uint64`&&r!==`int8`&&r!==`uint8`&&r!==`bool`&&r!==`uint4`&&r!==`int4`)throw TypeError(`unsupported type "${r}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break;default:throw Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let a,o;if(typeof e==`string`){if(r=e,o=n,e===`string`){if(!Array.isArray(t))throw TypeError(`A string tensor's data must be a string array.`);a=t}else{let n=lt.get(e);if(n===void 0)throw TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e===`float16`&&n===Uint16Array||e===`uint4`||e===`int4`)throw TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${n.name} as data.`);a=e===`uint64`||e===`int64`?n.from(t,BigInt):n.from(t)}else if(t instanceof n)a=t;else if(t instanceof Uint8ClampedArray){if(e===`uint8`)a=Uint8Array.from(t);else throw TypeError(`A Uint8ClampedArray tensor's data must be type of uint8`)}else if(e===`float16`&&t instanceof Uint16Array&&n!==Uint16Array)a=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw TypeError(`A ${r} tensor's data must be type of ${n}`)}}else if(o=t,Array.isArray(e)){if(e.length===0)throw TypeError(`Tensor type cannot be inferred from an empty array.`);let t=typeof e[0];if(t===`string`)r=`string`,a=e;else if(t===`boolean`)r=`bool`,a=Uint8Array.from(e);else throw TypeError(`Invalid element type of data array: ${t}.`)}else if(e instanceof Uint8ClampedArray)r=`uint8`,a=Uint8Array.from(e);else{let t=ut.get(e.constructor);if(t===void 0)throw TypeError(`Unsupported type for tensor data: ${e.constructor}.`);r=t,a=e}if(o===void 0)o=[a.length];else if(!Array.isArray(o))throw TypeError(`A tensor's dims must be a number array`);i=o,this.cpuData=a,this.dataLocation=`cpu`}let a=mt(i);if(this.cpuData&&a!==this.cpuData.length&&(r!==`uint4`&&r!==`int4`||Math.ceil(a/2)!==this.cpuData.length))throw Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=r,this.dims=i,this.size=a}static async fromImage(e,t){return rt(e,t)}static fromTexture(e,t){return it(e,t)}static fromGpuBuffer(e,t){return at(e,t)}static fromMLTensor(e,t){return ot(e,t)}static fromPinnedBuffer(e,t,n){return st(e,t,n)}toDataURL(e){return $e(this,e)}toImageData(e){return et(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw Error(`The data is not stored as a WebGL texture.`);return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw Error(`The data is not stored as a WebGPU buffer.`);return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw Error(`The data is not stored as a WebNN MLTensor.`);return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case`cpu`:case`cpu-pinned`:return this.data;case`texture`:case`gpu-buffer`:case`ml-tensor`:if(!this.downloader)throw Error(`The current tensor is not created with a specified data downloader.`);if(this.isDownloading)throw Error(`The current tensor is being downloaded.`);try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation=`cpu`,this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}default:throw Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw Error(`The current tensor is being downloaded.`);this.disposer&&=(this.disposer(),void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation=`none`}ensureValid(){if(this.dataLocation===`none`)throw Error(`The tensor is disposed.`)}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw Error(`Cannot reshape a tensor that owns GPU resource.`);return ht(this,e)}}}),yt,bt=M(()=>{"use strict";vt(),yt=_t}),xt,St=M(()=>{"use strict";Ie(),Qe(),bt(),Xe(),xt=class e{constructor(e,t){this.handler=e,this.backend=t}async run(e,t,n){Ke(),Je(`InferenceSession.run`);let r={},i={};if(typeof e!=`object`||!e||e instanceof yt||Array.isArray(e))throw TypeError(`'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.`);let a=!0;if(typeof t==`object`){if(t===null)throw TypeError(`Unexpected argument[1]: cannot be null.`);if(t instanceof yt)throw TypeError(`'fetches' cannot be a Tensor`);if(Array.isArray(t)){if(t.length===0)throw TypeError(`'fetches' cannot be an empty array.`);a=!1;for(let e of t){if(typeof e!=`string`)throw TypeError(`'fetches' must be a string array or an object.`);if(this.outputNames.indexOf(e)===-1)throw RangeError(`'fetches' contains invalid output name: ${e}.`);r[e]=null}if(typeof n==`object`&&n)i=n;else if(typeof n<`u`)throw TypeError(`'options' must be an object.`)}else{let e=!1,o=Object.getOwnPropertyNames(t);for(let n of this.outputNames)if(o.indexOf(n)!==-1){let i=t[n];(i===null||i instanceof yt)&&(e=!0,a=!1,r[n]=i)}if(e){if(typeof n==`object`&&n)i=n;else if(typeof n<`u`)throw TypeError(`'options' must be an object.`)}else i=t}}else if(typeof t<`u`)throw TypeError(`Unexpected argument[1]: must be 'fetches' or 'options'.`);for(let t of this.inputNames)if(typeof e[t]>`u`)throw Error(`input '${t}' is missing in 'feeds'.`);if(a)for(let e of this.outputNames)r[e]=null;let o;if(i.activeLoraAdapters!==void 0){if(!Array.isArray(i.activeLoraAdapters))throw TypeError(`'activeLoraAdapters' must be an array.`);o=i.activeLoraAdapters.map(e=>{if(!(e instanceof Ze))throw TypeError(`'activeLoraAdapters' must be an array of LoraAdapter objects.`);if(e.backend!==this.backend)throw Error(`LoRA adapter was created by a different backend than the session.`);return e.handler})}let s=await this.handler.run(e,r,i,o),c={};for(let e in s)if(Object.hasOwnProperty.call(s,e)){let t=s[e];c[e]=t instanceof yt?t:new yt(t.type,t.data,t.dims)}return Ye(`InferenceSession.run`),qe(),c}async release(){return this.handler.dispose()}static async create(t,n,r,i){Ke(),Je(`InferenceSession.create`);let a,o={};if(typeof t==`string`){if(a=t,typeof n==`object`&&n)o=n;else if(typeof n<`u`)throw TypeError(`'options' must be an object.`)}else if(t instanceof Uint8Array){if(a=t,typeof n==`object`&&n)o=n;else if(typeof n<`u`)throw TypeError(`'options' must be an object.`)}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<`u`&&t instanceof SharedArrayBuffer){let e=t,s=0,c=t.byteLength;if(typeof n==`object`&&n)o=n;else if(typeof n==`number`){if(s=n,!Number.isSafeInteger(s))throw RangeError(`'byteOffset' must be an integer.`);if(s<0||s>=e.byteLength)throw RangeError(`'byteOffset' is out of range [0, ${e.byteLength}).`);if(c=t.byteLength-s,typeof r==`number`){if(c=r,!Number.isSafeInteger(c))throw RangeError(`'byteLength' must be an integer.`);if(c<=0||s+c>e.byteLength)throw RangeError(`'byteLength' is out of range (0, ${e.byteLength-s}].`);if(typeof i==`object`&&i)o=i;else if(typeof i<`u`)throw TypeError(`'options' must be an object.`)}else if(typeof r<`u`)throw TypeError(`'byteLength' must be a number.`)}else if(typeof n<`u`)throw TypeError(`'options' must be an object.`);a=new Uint8Array(e,s,c)}else throw TypeError(`Unexpected argument[0]: must be 'path' or 'buffer'.`);let[s,c]=await Pe(o),l=await s.createInferenceSessionHandler(a,c);return Ye(`InferenceSession.create`),qe(),new e(l,s)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Ct,wt=M(()=>{"use strict";St(),Ct=xt}),Tt,Et=M(()=>{"use strict";Qe(),Tt=Ze}),Dt=M(()=>{"use strict";}),Ot=M(()=>{"use strict";}),kt=M(()=>{"use strict";}),At=M(()=>{"use strict";});Ee({},{InferenceSession:()=>Ct,LoraAdapter:()=>Tt,TRACE:()=>We,TRACE_EVENT_BEGIN:()=>Je,TRACE_EVENT_END:()=>Ye,TRACE_FUNC_BEGIN:()=>Ke,TRACE_FUNC_END:()=>qe,Tensor:()=>yt,env:()=>F,registerBackend:()=>Me});var jt=M(()=>{"use strict";Le(),Ue(),wt(),Et(),bt(),Dt(),Ot(),Xe(),kt(),At()});function Mt(e,t,n,r){if(t===void 0)return Nt(e);if(n===void 0)Pt(e,t,1);else if(typeof n==`number`&&r===void 0)Pt(e,t,n);else if(typeof n==`string`&&r===void 0)Pt(e,n,1,t);else if(typeof n==`string`&&typeof r==`number`)Pt(e,n,r,t);else throw TypeError(`input is valid`)}function Nt(e){return{verbose:Mt.verbose.bind(null,e),info:Mt.info.bind(null,e),warning:Mt.warning.bind(null,e),error:Mt.error.bind(null,e),fatal:Mt.fatal.bind(null,e)}}function Pt(e,t,n,r){let i=Bt[r||``]||Bt[``];Lt[e]<Lt[i.minimalSeverity]||(i.logDateTime&&(t=`${(/* @__PURE__ */ new Date()).toISOString()}|${t}`),i.logSourceLocation,Rt[i.provider].log(e,t,r))}var Ft,It,Lt,Rt,zt,Bt,Vt,Ht,Ut,Wt,Gt,Kt=M(()=>{"use strict";Ft=class{log(e,t,n){}},It=class{log(e,t,n){console.log(`${this.color(e)} ${n?`\x1B[35m`+n+`\x1B[0m `:``}${t}`)}color(e){switch(e){case`verbose`:return`\x1B[34;40mv\x1B[0m`;case`info`:return`\x1B[32mi\x1B[0m`;case`warning`:return`\x1B[30;43mw\x1B[0m`;case`error`:return`\x1B[31;40me\x1B[0m`;case`fatal`:return`\x1B[101mf\x1B[0m`;default:throw Error(`unsupported severity: ${e}`)}}},Lt={verbose:1e3,info:2e3,warning:4e3,error:5e3,fatal:6e3},Rt={none:new Ft,console:new It},zt={provider:`console`,minimalSeverity:`warning`,logDateTime:!0,logSourceLocation:!1},Bt={"":zt},(e=>{function t(t,n){e(`verbose`,t,n)}e.verbose=t;function n(t,n){e(`info`,t,n)}e.info=n;function r(t,n){e(`warning`,t,n)}e.warning=r;function i(t,n){e(`error`,t,n)}e.error=i;function a(t,n){e(`fatal`,t,n)}e.fatal=a;function o(e){Bt={},s(``,e||{})}e.reset=o;function s(e,t){if(e===`*`)o(t);else{let n=Bt[e]||zt;Bt[e]={provider:t.provider||n.provider,minimalSeverity:t.minimalSeverity||n.minimalSeverity,logDateTime:t.logDateTime===void 0?n.logDateTime:t.logDateTime,logSourceLocation:t.logSourceLocation===void 0?n.logSourceLocation:t.logSourceLocation}}}e.set=s;function c(e){let t={};e.logLevel&&(t.minimalSeverity=e.logLevel),s(``,t)}e.setWithEnv=c})(Mt||={}),Vt=Mt,Ht=class{constructor(e,t,n,r,i,a){this.category=e,this.name=t,this.startTime=n,this.endCallback=r,this.timer=i,this.ctx=a}async end(){return this.endCallback(this)}async checkTimer(){if(this.ctx===void 0||this.timer===void 0)throw Error(`No webgl timer found`);return this.ctx.endTimer(),this.ctx.waitForQueryAndGetTime(this.timer)}},Ut=class{constructor(e,t,n,r){this.category=e,this.name=t,this.startTime=n,this.endTime=r}},Wt=class{constructor(e,t,n){this._started=!1,this._flushPointer=0,this._started=!1,this._maxNumberEvents=e===void 0?1e4:e,this._flushBatchSize=t===void 0?10:t,this._flushIntervalInMilliseconds=n===void 0?5e3:n}static create(e){return e===void 0?new this:new this(e.maxNumberEvents,e.flushBatchSize,e.flushIntervalInMilliseconds)}start(){this._started=!0,this._timingEvents=[],this._flushTime=Gt(),this._flushPointer=0}stop(){for(this._started=!1;this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer])}event(e,t,n,r){let i=this._started?this.begin(e,t,r):void 0,a=!1,o=n();if(o&&typeof o.then==`function`)return a=!0,new Promise((e,t)=>{o.then(async t=>{i&&await i.end(),e(t)},async e=>{i&&await i.end(),t(e)})});if(!a&&i){let e=i.end();if(e&&typeof e.then==`function`)return new Promise((t,n)=>{e.then(()=>{t(o)},e=>{n(e)})})}return o}begin(e,t,n){if(!this._started)throw Error(`profiler is not started yet`);if(n===void 0){let n=Gt();return this.flush(n),new Ht(e,t,n,e=>this.endSync(e))}{let r=n.beginTimer();return new Ht(e,t,0,async e=>this.end(e),r,n)}}async end(e){let t=await e.checkTimer();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new Ut(e.category,e.name,e.startTime,t)),this.flush(t))}endSync(e){let t=Gt();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new Ut(e.category,e.name,e.startTime,t)),this.flush(t))}logOneEvent(e){Vt.verbose(`Profiler.${e.category}`,`${(e.endTime-e.startTime).toFixed(2)}ms on event '${e.name}' at ${e.endTime.toFixed(2)}`)}flush(e){if(this._timingEvents.length-this._flushPointer>=this._flushBatchSize||e-this._flushTime>=this._flushIntervalInMilliseconds){for(let e=this._flushPointer;this._flushPointer<e+this._flushBatchSize&&this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer]);this._flushTime=Gt()}}get started(){return this._started}},Gt=typeof performance<`u`&&performance.now?()=>performance.now():Date.now});function qt(e,t,n){for(let r of n){let n=r[0],i=r[1],a=r[2],o=r[3],s=r[4];if(e.opType===n){for(let e of t)if((e.domain===i||e.domain===`ai.onnx`&&i===``)&&Jt(e.version,a))return{opImpl:o,opInit:s}}}throw TypeError(`cannot resolve operator '${e.opType}' with opsets: ${t.map(e=>`${e.domain||`ai.onnx`} v${e.version}`).join(`, `)}`)}function Jt(e,t){if(t.endsWith(`+`)){let n=Number.parseInt(t.substring(0,t.length-1),10);return!isNaN(n)&&n<=e}if(t.split(`-`).length===2){let n=t.split(`-`),r=Number.parseInt(n[0],10),i=Number.parseInt(n[1],10);return!isNaN(r)&&!isNaN(i)&&r<=e&&e<=i}return Number.parseInt(t,10)===e}var Yt=M(()=>{"use strict";}),Xt=N(e=>{"use strict";e.__esModule=!0,e.Guid=(function(){function e(t){if(!t)throw TypeError("Invalid argument; `value` has no value.");this.value=e.EMPTY,t&&e.isGuid(t)&&(this.value=t)}return e.isGuid=function(t){var n=t.toString();return t&&(t instanceof e||e.validator.test(n))},e.create=function(){return new e([e.gen(2),e.gen(1),e.gen(1),e.gen(1),e.gen(3)].join(`-`))},e.createEmpty=function(){return new e(`emptyguid`)},e.parse=function(t){return new e(t)},e.raw=function(){return[e.gen(2),e.gen(1),e.gen(1),e.gen(1),e.gen(3)].join(`-`)},e.gen=function(e){for(var t=``,n=0;n<e;n++)t+=((1+Math.random())*65536|0).toString(16).substring(1);return t},e.prototype.equals=function(t){return e.isGuid(t)&&this.value===t.toString()},e.prototype.isEmpty=function(){return this.value===e.EMPTY},e.prototype.toString=function(){return this.value},e.prototype.toJSON=function(){return{value:this.value}},e.validator=/* @__PURE__ */ RegExp(`^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$`,`i`),e.EMPTY=`00000000-0000-0000-0000-000000000000`,e})()});function Zt(e,t,n){this.low=e|0,this.high=t|0,this.unsigned=!!n}function Qt(e){return(e&&e.__isLong__)===!0}function $t(e){var t=Math.clz32(e&-e);return e?31-t:t}function en(e,t){var n,r,i;return t?(e>>>=0,(i=0<=e&&e<256)&&(r=sn[e],r)?r:(n=I(e,0,!0),i&&(sn[e]=n),n)):(e|=0,(i=-128<=e&&e<128)&&(r=on[e],r)?r:(n=I(e,e<0?-1:0,!1),i&&(on[e]=n),n))}function tn(e,t){if(isNaN(e))return t?gn:hn;if(t){if(e<0)return gn;if(e>=fn)return xn}else{if(e<=-pn)return Sn;if(e+1>=pn)return bn}return e<0?tn(-e,t).neg():I(e%dn|0,e/dn|0,t)}function I(e,t,n){return new Zt(e,t,n)}function nn(e,t,n){if(e.length===0)throw Error(`empty string`);if(typeof t==`number`?(n=t,t=!1):t=!!t,e===`NaN`||e===`Infinity`||e===`+Infinity`||e===`-Infinity`)return t?gn:hn;if(n||=10,n<2||36<n)throw RangeError(`radix`);var r;if((r=e.indexOf(`-`))>0)throw Error(`interior hyphen`);if(r===0)return nn(e.substring(1),t,n).neg();for(var i=tn(cn(n,8)),a=hn,o=0;o<e.length;o+=8){var s=Math.min(8,e.length-o),c=parseInt(e.substring(o,o+s),n);if(s<8){var l=tn(cn(n,s));a=a.mul(l).add(tn(c))}else a=a.mul(i),a=a.add(tn(c))}return a.unsigned=t,a}function rn(e,t){return typeof e==`number`?tn(e,t):typeof e==`string`?nn(e,t):I(e.low,e.high,typeof t==`boolean`?t:e.unsigned)}var an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,vn,yn,bn,xn,Sn,L,Cn,wn=M(()=>{an=null;try{an=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}Zt.prototype.__isLong__,Object.defineProperty(Zt.prototype,"__isLong__",{value:!0}),Zt.isLong=Qt,on={},sn={},Zt.fromInt=en,Zt.fromNumber=tn,Zt.fromBits=I,cn=Math.pow,Zt.fromString=nn,Zt.fromValue=rn,ln=65536,un=1<<24,dn=ln*ln,fn=dn*dn,pn=fn/2,mn=en(un),hn=en(0),Zt.ZERO=hn,gn=en(0,!0),Zt.UZERO=gn,_n=en(1),Zt.ONE=_n,vn=en(1,!0),Zt.UONE=vn,yn=en(-1),Zt.NEG_ONE=yn,bn=I(-1,2147483647,!1),Zt.MAX_VALUE=bn,xn=I(-1,-1,!0),Zt.MAX_UNSIGNED_VALUE=xn,Sn=I(0,-2147483648,!1),Zt.MIN_VALUE=Sn,L=Zt.prototype,L.toInt=function(){return this.unsigned?this.low>>>0:this.low},L.toNumber=function(){return this.unsigned?(this.high>>>0)*dn+(this.low>>>0):this.high*dn+(this.low>>>0)},L.toString=function(e){if(e||=10,e<2||36<e)throw RangeError(`radix`);if(this.isZero())return`0`;if(this.isNegative()){if(this.eq(Sn)){var t=tn(e),n=this.div(t),r=n.mul(t).sub(this);return n.toString(e)+r.toInt().toString(e)}return`-`+this.neg().toString(e)}for(var i=tn(cn(e,6),this.unsigned),a=this,o=``;;){var s=a.div(i),c=(a.sub(s.mul(i)).toInt()>>>0).toString(e);if(a=s,a.isZero())return c+o;for(;c.length<6;)c=`0`+c;o=``+c+o}},L.getHighBits=function(){return this.high},L.getHighBitsUnsigned=function(){return this.high>>>0},L.getLowBits=function(){return this.low},L.getLowBitsUnsigned=function(){return this.low>>>0},L.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Sn)?64:this.neg().getNumBitsAbs();for(var e=this.high==0?this.low:this.high,t=31;t>0&&!(e&1<<t);t--);return this.high==0?t+1:t+33},L.isSafeInteger=function(){var e=this.high>>21;return!e||!this.unsigned&&e===-1&&(this.low!==0||this.high!==-2097152)},L.isZero=function(){return this.high===0&&this.low===0},L.eqz=L.isZero,L.isNegative=function(){return!this.unsigned&&this.high<0},L.isPositive=function(){return this.unsigned||this.high>=0},L.isOdd=function(){return(this.low&1)==1},L.isEven=function(){return!(this.low&1)},L.equals=function(e){return Qt(e)||(e=rn(e)),this.unsigned!==e.unsigned&&this.high>>>31==1&&e.high>>>31==1?!1:this.high===e.high&&this.low===e.low},L.eq=L.equals,L.notEquals=function(e){return!this.eq(e)},L.neq=L.notEquals,L.ne=L.notEquals,L.lessThan=function(e){return this.comp(e)<0},L.lt=L.lessThan,L.lessThanOrEqual=function(e){return this.comp(e)<=0},L.lte=L.lessThanOrEqual,L.le=L.lessThanOrEqual,L.greaterThan=function(e){return this.comp(e)>0},L.gt=L.greaterThan,L.greaterThanOrEqual=function(e){return this.comp(e)>=0},L.gte=L.greaterThanOrEqual,L.ge=L.greaterThanOrEqual,L.compare=function(e){if(Qt(e)||(e=rn(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1},L.comp=L.compare,L.negate=function(){return!this.unsigned&&this.eq(Sn)?Sn:this.not().add(_n)},L.neg=L.negate,L.add=function(e){Qt(e)||(e=rn(e));var t=this.high>>>16,n=this.high&65535,r=this.low>>>16,i=this.low&65535,a=e.high>>>16,o=e.high&65535,s=e.low>>>16,c=e.low&65535,l=0,u=0,d=0,f=0;return f+=i+c,d+=f>>>16,f&=65535,d+=r+s,u+=d>>>16,d&=65535,u+=n+o,l+=u>>>16,u&=65535,l+=t+a,l&=65535,I(d<<16|f,l<<16|u,this.unsigned)},L.subtract=function(e){return Qt(e)||(e=rn(e)),this.add(e.neg())},L.sub=L.subtract,L.multiply=function(e){if(this.isZero())return this;if(Qt(e)||(e=rn(e)),an)return I(an.mul(this.low,this.high,e.low,e.high),an.get_high(),this.unsigned);if(e.isZero())return this.unsigned?gn:hn;if(this.eq(Sn))return e.isOdd()?Sn:hn;if(e.eq(Sn))return this.isOdd()?Sn:hn;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(mn)&&e.lt(mn))return tn(this.toNumber()*e.toNumber(),this.unsigned);var t=this.high>>>16,n=this.high&65535,r=this.low>>>16,i=this.low&65535,a=e.high>>>16,o=e.high&65535,s=e.low>>>16,c=e.low&65535,l=0,u=0,d=0,f=0;return f+=i*c,d+=f>>>16,f&=65535,d+=r*c,u+=d>>>16,d&=65535,d+=i*s,u+=d>>>16,d&=65535,u+=n*c,l+=u>>>16,u&=65535,u+=r*s,l+=u>>>16,u&=65535,u+=i*o,l+=u>>>16,u&=65535,l+=t*c+n*s+r*o+i*a,l&=65535,I(d<<16|f,l<<16|u,this.unsigned)},L.mul=L.multiply,L.divide=function(e){if(Qt(e)||(e=rn(e)),e.isZero())throw Error(`division by zero`);if(an)return!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1?this:I((this.unsigned?an.div_u:an.div_s)(this.low,this.high,e.low,e.high),an.get_high(),this.unsigned);if(this.isZero())return this.unsigned?gn:hn;var t,n,r;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return gn;if(e.gt(this.shru(1)))return vn;r=gn}else{if(this.eq(Sn))return e.eq(_n)||e.eq(yn)?Sn:e.eq(Sn)?_n:(t=this.shr(1).div(e).shl(1),t.eq(hn)?e.isNegative()?_n:yn:(n=this.sub(e.mul(t)),r=t.add(n.div(e)),r));if(e.eq(Sn))return this.unsigned?gn:hn;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();r=hn}for(n=this;n.gte(e);){t=Math.max(1,Math.floor(n.toNumber()/e.toNumber()));for(var i=Math.ceil(Math.log(t)/Math.LN2),a=i<=48?1:cn(2,i-48),o=tn(t),s=o.mul(e);s.isNegative()||s.gt(n);)t-=a,o=tn(t,this.unsigned),s=o.mul(e);o.isZero()&&(o=_n),r=r.add(o),n=n.sub(s)}return r},L.div=L.divide,L.modulo=function(e){return Qt(e)||(e=rn(e)),an?I((this.unsigned?an.rem_u:an.rem_s)(this.low,this.high,e.low,e.high),an.get_high(),this.unsigned):this.sub(this.div(e).mul(e))},L.mod=L.modulo,L.rem=L.modulo,L.not=function(){return I(~this.low,~this.high,this.unsigned)},L.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},L.clz=L.countLeadingZeros,L.countTrailingZeros=function(){return this.low?$t(this.low):$t(this.high)+32},L.ctz=L.countTrailingZeros,L.and=function(e){return Qt(e)||(e=rn(e)),I(this.low&e.low,this.high&e.high,this.unsigned)},L.or=function(e){return Qt(e)||(e=rn(e)),I(this.low|e.low,this.high|e.high,this.unsigned)},L.xor=function(e){return Qt(e)||(e=rn(e)),I(this.low^e.low,this.high^e.high,this.unsigned)},L.shiftLeft=function(e){return Qt(e)&&(e=e.toInt()),(e&=63)==0?this:e<32?I(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):I(0,this.low<<e-32,this.unsigned)},L.shl=L.shiftLeft,L.shiftRight=function(e){return Qt(e)&&(e=e.toInt()),(e&=63)==0?this:e<32?I(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):I(this.high>>e-32,this.high>=0?0:-1,this.unsigned)},L.shr=L.shiftRight,L.shiftRightUnsigned=function(e){return Qt(e)&&(e=e.toInt()),(e&=63)==0?this:e<32?I(this.low>>>e|this.high<<32-e,this.high>>>e,this.unsigned):I(e===32?this.high:this.high>>>e-32,0,this.unsigned)},L.shru=L.shiftRightUnsigned,L.shr_u=L.shiftRightUnsigned,L.rotateLeft=function(e){var t;return Qt(e)&&(e=e.toInt()),(e&=63)==0?this:e===32?I(this.high,this.low,this.unsigned):e<32?(t=32-e,I(this.low<<e|this.high>>>t,this.high<<e|this.low>>>t,this.unsigned)):(e-=32,t=32-e,I(this.high<<e|this.low>>>t,this.low<<e|this.high>>>t,this.unsigned))},L.rotl=L.rotateLeft,L.rotateRight=function(e){var t;return Qt(e)&&(e=e.toInt()),(e&=63)==0?this:e===32?I(this.high,this.low,this.unsigned):e<32?(t=32-e,I(this.high<<t|this.low>>>e,this.low<<t|this.high>>>e,this.unsigned)):(e-=32,t=32-e,I(this.low<<t|this.high>>>e,this.high<<t|this.low>>>e,this.unsigned))},L.rotr=L.rotateRight,L.toSigned=function(){return this.unsigned?I(this.low,this.high,!1):this},L.toUnsigned=function(){return this.unsigned?this:I(this.low,this.high,!0)},L.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()},L.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]},L.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]},Zt.fromBytes=function(e,t,n){return n?Zt.fromBytesLE(e,t):Zt.fromBytesBE(e,t)},Zt.fromBytesLE=function(e,t){return new Zt(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)},Zt.fromBytesBE=function(e,t){return new Zt(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)},typeof BigInt==`function`&&(Zt.fromBigInt=function(e,t){return I(Number(BigInt.asIntN(32,e)),Number(BigInt.asIntN(32,e>>BigInt(32))),t)},Zt.fromValue=function(e,t){return typeof e==`bigint`?Zt.fromBigInt(e,t):rn(e,t)},L.toBigInt=function(){var e=BigInt(this.low>>>0);return BigInt(this.unsigned?this.high>>>0:this.high)<<BigInt(32)|e}),Cn=Zt}),Tn=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ArgType=void 0;var t;(function(e){e[e.INPUT=0]=`INPUT`,e[e.OUTPUT=1]=`OUTPUT`})(t||(e.ArgType=t={}))}),En=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.SIZE_PREFIX_LENGTH=e.FILE_IDENTIFIER_LENGTH=e.SIZEOF_INT=e.SIZEOF_SHORT=void 0,e.SIZEOF_SHORT=2,e.SIZEOF_INT=4,e.FILE_IDENTIFIER_LENGTH=4,e.SIZE_PREFIX_LENGTH=4}),Dn=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.isLittleEndian=e.float64=e.float32=e.int32=void 0,e.int32=/* @__PURE__ */ new Int32Array(2),e.float32=new Float32Array(e.int32.buffer),e.float64=new Float64Array(e.int32.buffer),e.isLittleEndian=new Uint16Array(new Uint8Array([1,0]).buffer)[0]===1}),On=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=void 0;var t;(function(e){e[e.UTF8_BYTES=1]=`UTF8_BYTES`,e[e.UTF16_STRING=2]=`UTF16_STRING`})(t||(e.Encoding=t={}))}),kn=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ByteBuffer=void 0;var t=En(),n=On(),r=Dn();e.ByteBuffer=class e{constructor(e){this.bytes_=e,this.position_=0,this.text_decoder_=new TextDecoder}static allocate(t){return new e(new Uint8Array(t))}clear(){this.position_=0}bytes(){return this.bytes_}position(){return this.position_}setPosition(e){this.position_=e}capacity(){return this.bytes_.length}readInt8(e){return this.readUint8(e)<<24>>24}readUint8(e){return this.bytes_[e]}readInt16(e){return this.readUint16(e)<<16>>16}readUint16(e){return this.bytes_[e]|this.bytes_[e+1]<<8}readInt32(e){return this.bytes_[e]|this.bytes_[e+1]<<8|this.bytes_[e+2]<<16|this.bytes_[e+3]<<24}readUint32(e){return this.readInt32(e)>>>0}readInt64(e){return BigInt.asIntN(64,BigInt(this.readUint32(e))+(BigInt(this.readUint32(e+4))<<BigInt(32)))}readUint64(e){return BigInt.asUintN(64,BigInt(this.readUint32(e))+(BigInt(this.readUint32(e+4))<<BigInt(32)))}readFloat32(e){return r.int32[0]=this.readInt32(e),r.float32[0]}readFloat64(e){return r.int32[+!r.isLittleEndian]=this.readInt32(e),r.int32[+!!r.isLittleEndian]=this.readInt32(e+4),r.float64[0]}writeInt8(e,t){this.bytes_[e]=t}writeUint8(e,t){this.bytes_[e]=t}writeInt16(e,t){this.bytes_[e]=t,this.bytes_[e+1]=t>>8}writeUint16(e,t){this.bytes_[e]=t,this.bytes_[e+1]=t>>8}writeInt32(e,t){this.bytes_[e]=t,this.bytes_[e+1]=t>>8,this.bytes_[e+2]=t>>16,this.bytes_[e+3]=t>>24}writeUint32(e,t){this.bytes_[e]=t,this.bytes_[e+1]=t>>8,this.bytes_[e+2]=t>>16,this.bytes_[e+3]=t>>24}writeInt64(e,t){this.writeInt32(e,Number(BigInt.asIntN(32,t))),this.writeInt32(e+4,Number(BigInt.asIntN(32,t>>BigInt(32))))}writeUint64(e,t){this.writeUint32(e,Number(BigInt.asUintN(32,t))),this.writeUint32(e+4,Number(BigInt.asUintN(32,t>>BigInt(32))))}writeFloat32(e,t){r.float32[0]=t,this.writeInt32(e,r.int32[0])}writeFloat64(e,t){r.float64[0]=t,this.writeInt32(e,r.int32[+!r.isLittleEndian]),this.writeInt32(e+4,r.int32[+!!r.isLittleEndian])}getBufferIdentifier(){if(this.bytes_.length<this.position_+t.SIZEOF_INT+t.FILE_IDENTIFIER_LENGTH)throw Error(`FlatBuffers: ByteBuffer is too short to contain an identifier.`);let e=``;for(let n=0;n<t.FILE_IDENTIFIER_LENGTH;n++)e+=String.fromCharCode(this.readInt8(this.position_+t.SIZEOF_INT+n));return e}__offset(e,t){let n=e-this.readInt32(e);return t<this.readInt16(n)?this.readInt16(n+t):0}__union(e,t){return e.bb_pos=t+this.readInt32(t),e.bb=this,e}__string(e,r){e+=this.readInt32(e);let i=this.readInt32(e);e+=t.SIZEOF_INT;let a=this.bytes_.subarray(e,e+i);return r===n.Encoding.UTF8_BYTES?a:this.text_decoder_.decode(a)}__union_with_string(e,t){return typeof e==`string`?this.__string(t):this.__union(e,t)}__indirect(e){return e+this.readInt32(e)}__vector(e){return e+this.readInt32(e)+t.SIZEOF_INT}__vector_len(e){return this.readInt32(e+this.readInt32(e))}__has_identifier(e){if(e.length!=t.FILE_IDENTIFIER_LENGTH)throw Error(`FlatBuffers: file identifier must be length `+t.FILE_IDENTIFIER_LENGTH);for(let n=0;n<t.FILE_IDENTIFIER_LENGTH;n++)if(e.charCodeAt(n)!=this.readInt8(this.position()+t.SIZEOF_INT+n))return!1;return!0}createScalarList(e,t){let n=[];for(let r=0;r<t;++r){let t=e(r);t!==null&&n.push(t)}return n}createObjList(e,t){let n=[];for(let r=0;r<t;++r){let t=e(r);t!==null&&n.push(t.unpack())}return n}}}),An=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Builder=void 0;var t=kn(),n=En();e.Builder=class e{constructor(e){this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null,this.text_encoder=new TextEncoder;let n;n=e||1024,this.bb=t.ByteBuffer.allocate(n),this.space=n}clear(){this.bb.clear(),this.space=this.bb.capacity(),this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null}forceDefaults(e){this.force_defaults=e}dataBuffer(){return this.bb}asUint8Array(){return this.bb.bytes().subarray(this.bb.position(),this.bb.position()+this.offset())}prep(t,n){t>this.minalign&&(this.minalign=t);let r=~(this.bb.capacity()-this.space+n)+1&t-1;for(;this.space<r+t+n;){let t=this.bb.capacity();this.bb=e.growByteBuffer(this.bb),this.space+=this.bb.capacity()-t}this.pad(r)}pad(e){for(let t=0;t<e;t++)this.bb.writeInt8(--this.space,0)}writeInt8(e){this.bb.writeInt8(--this.space,e)}writeInt16(e){this.bb.writeInt16(this.space-=2,e)}writeInt32(e){this.bb.writeInt32(this.space-=4,e)}writeInt64(e){this.bb.writeInt64(this.space-=8,e)}writeFloat32(e){this.bb.writeFloat32(this.space-=4,e)}writeFloat64(e){this.bb.writeFloat64(this.space-=8,e)}addInt8(e){this.prep(1,0),this.writeInt8(e)}addInt16(e){this.prep(2,0),this.writeInt16(e)}addInt32(e){this.prep(4,0),this.writeInt32(e)}addInt64(e){this.prep(8,0),this.writeInt64(e)}addFloat32(e){this.prep(4,0),this.writeFloat32(e)}addFloat64(e){this.prep(8,0),this.writeFloat64(e)}addFieldInt8(e,t,n){(this.force_defaults||t!=n)&&(this.addInt8(t),this.slot(e))}addFieldInt16(e,t,n){(this.force_defaults||t!=n)&&(this.addInt16(t),this.slot(e))}addFieldInt32(e,t,n){(this.force_defaults||t!=n)&&(this.addInt32(t),this.slot(e))}addFieldInt64(e,t,n){(this.force_defaults||t!==n)&&(this.addInt64(t),this.slot(e))}addFieldFloat32(e,t,n){(this.force_defaults||t!=n)&&(this.addFloat32(t),this.slot(e))}addFieldFloat64(e,t,n){(this.force_defaults||t!=n)&&(this.addFloat64(t),this.slot(e))}addFieldOffset(e,t,n){(this.force_defaults||t!=n)&&(this.addOffset(t),this.slot(e))}addFieldStruct(e,t,n){t!=n&&(this.nested(t),this.slot(e))}nested(e){if(e!=this.offset())throw TypeError(`FlatBuffers: struct must be serialized inline.`)}notNested(){if(this.isNested)throw TypeError(`FlatBuffers: object serialization must not be nested.`)}slot(e){this.vtable!==null&&(this.vtable[e]=this.offset())}offset(){return this.bb.capacity()-this.space}static growByteBuffer(e){let n=e.capacity();if(n&3221225472)throw Error(`FlatBuffers: cannot grow buffer beyond 2 gigabytes.`);let r=n<<1,i=t.ByteBuffer.allocate(r);return i.setPosition(r-n),i.bytes().set(e.bytes(),r-n),i}addOffset(e){this.prep(n.SIZEOF_INT,0),this.writeInt32(this.offset()-e+n.SIZEOF_INT)}startObject(e){this.notNested(),this.vtable??=[],this.vtable_in_use=e;for(let t=0;t<e;t++)this.vtable[t]=0;this.isNested=!0,this.object_start=this.offset()}endObject(){if(this.vtable==null||!this.isNested)throw Error(`FlatBuffers: endObject called without startObject`);this.addInt32(0);let e=this.offset(),t=this.vtable_in_use-1;for(;t>=0&&this.vtable[t]==0;t--);let r=t+1;for(;t>=0;t--)this.addInt16(this.vtable[t]==0?0:e-this.vtable[t]);this.addInt16(e-this.object_start);let i=(r+2)*n.SIZEOF_SHORT;this.addInt16(i);let a=0,o=this.space;e:for(t=0;t<this.vtables.length;t++){let e=this.bb.capacity()-this.vtables[t];if(i==this.bb.readInt16(e)){for(let t=n.SIZEOF_SHORT;t<i;t+=n.SIZEOF_SHORT)if(this.bb.readInt16(o+t)!=this.bb.readInt16(e+t))continue e;a=this.vtables[t];break}}return a?(this.space=this.bb.capacity()-e,this.bb.writeInt32(this.space,a-e)):(this.vtables.push(this.offset()),this.bb.writeInt32(this.bb.capacity()-e,this.offset()-e)),this.isNested=!1,e}finish(e,t,r){let i=r?n.SIZE_PREFIX_LENGTH:0;if(t){let e=t;if(this.prep(this.minalign,n.SIZEOF_INT+n.FILE_IDENTIFIER_LENGTH+i),e.length!=n.FILE_IDENTIFIER_LENGTH)throw TypeError(`FlatBuffers: file identifier must be length `+n.FILE_IDENTIFIER_LENGTH);for(let t=n.FILE_IDENTIFIER_LENGTH-1;t>=0;t--)this.writeInt8(e.charCodeAt(t))}this.prep(this.minalign,n.SIZEOF_INT+i),this.addOffset(e),i&&this.addInt32(this.bb.capacity()-this.space),this.bb.setPosition(this.space)}finishSizePrefixed(e,t){this.finish(e,t,!0)}requiredField(e,t){let n=this.bb.capacity()-e,r=n-this.bb.readInt32(n);if(!(t<this.bb.readInt16(r)&&this.bb.readInt16(r+t)!=0))throw TypeError(`FlatBuffers: field `+t+` must be set`)}startVector(e,t,r){this.notNested(),this.vector_num_elems=t,this.prep(n.SIZEOF_INT,e*t),this.prep(r,e*t)}endVector(){return this.writeInt32(this.vector_num_elems),this.offset()}createSharedString(e){if(!e)return 0;if(this.string_maps||=/* @__PURE__ */ new Map,this.string_maps.has(e))return this.string_maps.get(e);let t=this.createString(e);return this.string_maps.set(e,t),t}createString(e){if(e==null)return 0;let t;return t=e instanceof Uint8Array?e:this.text_encoder.encode(e),this.addInt8(0),this.startVector(1,t.length,1),this.bb.setPosition(this.space-=t.length),this.bb.bytes().set(t,this.space),this.endVector()}createByteVector(e){return e==null?0:(this.startVector(1,e.length,1),this.bb.setPosition(this.space-=e.length),this.bb.bytes().set(e,this.space),this.endVector())}createObjectOffset(e){return e===null?0:typeof e==`string`?this.createString(e):e.pack(this)}createObjectOffsetList(e){let t=[];for(let n=0;n<e.length;++n){let r=e[n];if(r!==null)t.push(this.createObjectOffset(r));else throw TypeError(`FlatBuffers: Argument for createObjectOffsetList cannot contain null.`)}return t}createStructOffsetList(e,t){return t(this,e.length),this.createObjectOffsetList(e.slice().reverse()),this.endVector()}}}),jn=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=e.ByteBuffer=e.Builder=e.isLittleEndian=e.int32=e.float64=e.float32=e.SIZE_PREFIX_LENGTH=e.SIZEOF_SHORT=e.SIZEOF_INT=e.FILE_IDENTIFIER_LENGTH=void 0;var t=En();Object.defineProperty(e,"FILE_IDENTIFIER_LENGTH",{enumerable:!0,get:function(){return t.FILE_IDENTIFIER_LENGTH}}),Object.defineProperty(e,"SIZEOF_INT",{enumerable:!0,get:function(){return t.SIZEOF_INT}}),Object.defineProperty(e,"SIZEOF_SHORT",{enumerable:!0,get:function(){return t.SIZEOF_SHORT}}),Object.defineProperty(e,"SIZE_PREFIX_LENGTH",{enumerable:!0,get:function(){return t.SIZE_PREFIX_LENGTH}});var n=Dn();Object.defineProperty(e,"float32",{enumerable:!0,get:function(){return n.float32}}),Object.defineProperty(e,"float64",{enumerable:!0,get:function(){return n.float64}}),Object.defineProperty(e,"int32",{enumerable:!0,get:function(){return n.int32}}),Object.defineProperty(e,"isLittleEndian",{enumerable:!0,get:function(){return n.isLittleEndian}});var r=An();Object.defineProperty(e,"Builder",{enumerable:!0,get:function(){return r.Builder}});var i=kn();Object.defineProperty(e,"ByteBuffer",{enumerable:!0,get:function(){return i.ByteBuffer}});var a=On();Object.defineProperty(e,"Encoding",{enumerable:!0,get:function(){return a.Encoding}})}),Mn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ArgTypeAndIndex=void 0;var i=r(jn()),a=Tn();e.ArgTypeAndIndex=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsArgTypeAndIndex(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsArgTypeAndIndex(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}argType(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt8(this.bb_pos+e):a.ArgType.INPUT}index(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.readUint32(this.bb_pos+e):0}static startArgTypeAndIndex(e){e.startObject(2)}static addArgType(e,t){e.addFieldInt8(0,t,a.ArgType.INPUT)}static addIndex(e,t){e.addFieldInt32(1,t,0)}static endArgTypeAndIndex(e){return e.endObject()}static createArgTypeAndIndex(t,n,r){return e.startArgTypeAndIndex(t),e.addArgType(t,n),e.addIndex(t,r),e.endArgTypeAndIndex(t)}}}),Nn=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.AttributeType=void 0;var t;(function(e){e[e.UNDEFINED=0]=`UNDEFINED`,e[e.FLOAT=1]=`FLOAT`,e[e.INT=2]=`INT`,e[e.STRING=3]=`STRING`,e[e.TENSOR=4]=`TENSOR`,e[e.GRAPH=5]=`GRAPH`,e[e.FLOATS=6]=`FLOATS`,e[e.INTS=7]=`INTS`,e[e.STRINGS=8]=`STRINGS`,e[e.TENSORS=9]=`TENSORS`,e[e.GRAPHS=10]=`GRAPHS`,e[e.SPARSE_TENSOR=11]=`SPARSE_TENSOR`,e[e.SPARSE_TENSORS=12]=`SPARSE_TENSORS`})(t||(e.AttributeType=t={}))}),Pn=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.NodeType=void 0;var t;(function(e){e[e.Primitive=0]=`Primitive`,e[e.Fused=1]=`Fused`})(t||(e.NodeType=t={}))}),Fn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Node=void 0;var i=r(jn()),a=nr(),o=Pn();e.Node=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsNode(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsNode(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}name(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}docString(e){let t=this.bb.__offset(this.bb_pos,6);return t?this.bb.__string(this.bb_pos+t,e):null}domain(e){let t=this.bb.__offset(this.bb_pos,8);return t?this.bb.__string(this.bb_pos+t,e):null}sinceVersion(){let e=this.bb.__offset(this.bb_pos,10);return e?this.bb.readInt32(this.bb_pos+e):0}index(){let e=this.bb.__offset(this.bb_pos,12);return e?this.bb.readUint32(this.bb_pos+e):0}opType(e){let t=this.bb.__offset(this.bb_pos,14);return t?this.bb.__string(this.bb_pos+t,e):null}type(){let e=this.bb.__offset(this.bb_pos,16);return e?this.bb.readInt32(this.bb_pos+e):o.NodeType.Primitive}executionProviderType(e){let t=this.bb.__offset(this.bb_pos,18);return t?this.bb.__string(this.bb_pos+t,e):null}inputs(e,t){let n=this.bb.__offset(this.bb_pos,20);return n?this.bb.__string(this.bb.__vector(this.bb_pos+n)+e*4,t):null}inputsLength(){let e=this.bb.__offset(this.bb_pos,20);return e?this.bb.__vector_len(this.bb_pos+e):0}outputs(e,t){let n=this.bb.__offset(this.bb_pos,22);return n?this.bb.__string(this.bb.__vector(this.bb_pos+n)+e*4,t):null}outputsLength(){let e=this.bb.__offset(this.bb_pos,22);return e?this.bb.__vector_len(this.bb_pos+e):0}attributes(e,t){let n=this.bb.__offset(this.bb_pos,24);return n?(t||new a.Attribute).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}attributesLength(){let e=this.bb.__offset(this.bb_pos,24);return e?this.bb.__vector_len(this.bb_pos+e):0}inputArgCounts(e){let t=this.bb.__offset(this.bb_pos,26);return t?this.bb.readInt32(this.bb.__vector(this.bb_pos+t)+e*4):0}inputArgCountsLength(){let e=this.bb.__offset(this.bb_pos,26);return e?this.bb.__vector_len(this.bb_pos+e):0}inputArgCountsArray(){let e=this.bb.__offset(this.bb_pos,26);return e?new Int32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+e),this.bb.__vector_len(this.bb_pos+e)):null}implicitInputs(e,t){let n=this.bb.__offset(this.bb_pos,28);return n?this.bb.__string(this.bb.__vector(this.bb_pos+n)+e*4,t):null}implicitInputsLength(){let e=this.bb.__offset(this.bb_pos,28);return e?this.bb.__vector_len(this.bb_pos+e):0}static startNode(e){e.startObject(13)}static addName(e,t){e.addFieldOffset(0,t,0)}static addDocString(e,t){e.addFieldOffset(1,t,0)}static addDomain(e,t){e.addFieldOffset(2,t,0)}static addSinceVersion(e,t){e.addFieldInt32(3,t,0)}static addIndex(e,t){e.addFieldInt32(4,t,0)}static addOpType(e,t){e.addFieldOffset(5,t,0)}static addType(e,t){e.addFieldInt32(6,t,o.NodeType.Primitive)}static addExecutionProviderType(e,t){e.addFieldOffset(7,t,0)}static addInputs(e,t){e.addFieldOffset(8,t,0)}static createInputsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startInputsVector(e,t){e.startVector(4,t,4)}static addOutputs(e,t){e.addFieldOffset(9,t,0)}static createOutputsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startOutputsVector(e,t){e.startVector(4,t,4)}static addAttributes(e,t){e.addFieldOffset(10,t,0)}static createAttributesVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startAttributesVector(e,t){e.startVector(4,t,4)}static addInputArgCounts(e,t){e.addFieldOffset(11,t,0)}static createInputArgCountsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addInt32(t[n]);return e.endVector()}static startInputArgCountsVector(e,t){e.startVector(4,t,4)}static addImplicitInputs(e,t){e.addFieldOffset(12,t,0)}static createImplicitInputsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startImplicitInputsVector(e,t){e.startVector(4,t,4)}static endNode(e){return e.endObject()}static createNode(t,n,r,i,a,o,s,c,l,u,d,f,p,m){return e.startNode(t),e.addName(t,n),e.addDocString(t,r),e.addDomain(t,i),e.addSinceVersion(t,a),e.addIndex(t,o),e.addOpType(t,s),e.addType(t,c),e.addExecutionProviderType(t,l),e.addInputs(t,u),e.addOutputs(t,d),e.addAttributes(t,f),e.addInputArgCounts(t,p),e.addImplicitInputs(t,m),e.endNode(t)}}}),In=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.EdgeEnd=void 0,e.EdgeEnd=class{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}nodeIndex(){return this.bb.readUint32(this.bb_pos)}srcArgIndex(){return this.bb.readInt32(this.bb_pos+4)}dstArgIndex(){return this.bb.readInt32(this.bb_pos+8)}static sizeOf(){return 12}static createEdgeEnd(e,t,n,r){return e.prep(4,12),e.writeInt32(r),e.writeInt32(n),e.writeInt32(t),e.offset()}}}),Ln=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodeEdge=void 0;var i=r(jn()),a=In();e.NodeEdge=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsNodeEdge(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsNodeEdge(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}nodeIndex(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readUint32(this.bb_pos+e):0}inputEdges(e,t){let n=this.bb.__offset(this.bb_pos,6);return n?(t||new a.EdgeEnd).__init(this.bb.__vector(this.bb_pos+n)+e*12,this.bb):null}inputEdgesLength(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.__vector_len(this.bb_pos+e):0}outputEdges(e,t){let n=this.bb.__offset(this.bb_pos,8);return n?(t||new a.EdgeEnd).__init(this.bb.__vector(this.bb_pos+n)+e*12,this.bb):null}outputEdgesLength(){let e=this.bb.__offset(this.bb_pos,8);return e?this.bb.__vector_len(this.bb_pos+e):0}static startNodeEdge(e){e.startObject(3)}static addNodeIndex(e,t){e.addFieldInt32(0,t,0)}static addInputEdges(e,t){e.addFieldOffset(1,t,0)}static startInputEdgesVector(e,t){e.startVector(12,t,4)}static addOutputEdges(e,t){e.addFieldOffset(2,t,0)}static startOutputEdgesVector(e,t){e.startVector(12,t,4)}static endNodeEdge(e){return e.endObject()}static createNodeEdge(t,n,r,i){return e.startNodeEdge(t),e.addNodeIndex(t,n),e.addInputEdges(t,r),e.addOutputEdges(t,i),e.endNodeEdge(t)}}}),Rn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodesToOptimizeIndices=void 0;var i=r(jn());e.NodesToOptimizeIndices=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsNodesToOptimizeIndices(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsNodesToOptimizeIndices(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}nodeIndices(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.readUint32(this.bb.__vector(this.bb_pos+t)+e*4):0}nodeIndicesLength(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.__vector_len(this.bb_pos+e):0}nodeIndicesArray(){let e=this.bb.__offset(this.bb_pos,4);return e?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+e),this.bb.__vector_len(this.bb_pos+e)):null}numInputs(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.readUint32(this.bb_pos+e):0}numOutputs(){let e=this.bb.__offset(this.bb_pos,8);return e?this.bb.readUint32(this.bb_pos+e):0}hasVariadicInput(){let e=this.bb.__offset(this.bb_pos,10);return e?!!this.bb.readInt8(this.bb_pos+e):!1}hasVariadicOutput(){let e=this.bb.__offset(this.bb_pos,12);return e?!!this.bb.readInt8(this.bb_pos+e):!1}numVariadicInputs(){let e=this.bb.__offset(this.bb_pos,14);return e?this.bb.readUint32(this.bb_pos+e):0}numVariadicOutputs(){let e=this.bb.__offset(this.bb_pos,16);return e?this.bb.readUint32(this.bb_pos+e):0}static startNodesToOptimizeIndices(e){e.startObject(7)}static addNodeIndices(e,t){e.addFieldOffset(0,t,0)}static createNodeIndicesVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addInt32(t[n]);return e.endVector()}static startNodeIndicesVector(e,t){e.startVector(4,t,4)}static addNumInputs(e,t){e.addFieldInt32(1,t,0)}static addNumOutputs(e,t){e.addFieldInt32(2,t,0)}static addHasVariadicInput(e,t){e.addFieldInt8(3,+t,0)}static addHasVariadicOutput(e,t){e.addFieldInt8(4,+t,0)}static addNumVariadicInputs(e,t){e.addFieldInt32(5,t,0)}static addNumVariadicOutputs(e,t){e.addFieldInt32(6,t,0)}static endNodesToOptimizeIndices(e){return e.endObject()}static createNodesToOptimizeIndices(t,n,r,i,a,o,s,c){return e.startNodesToOptimizeIndices(t),e.addNodeIndices(t,n),e.addNumInputs(t,r),e.addNumOutputs(t,i),e.addHasVariadicInput(t,a),e.addHasVariadicOutput(t,o),e.addNumVariadicInputs(t,s),e.addNumVariadicOutputs(t,c),e.endNodesToOptimizeIndices(t)}}}),zn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecord=void 0;var i=r(jn()),a=Rn();e.RuntimeOptimizationRecord=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsRuntimeOptimizationRecord(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsRuntimeOptimizationRecord(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}actionId(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}nodesToOptimizeIndices(e){let t=this.bb.__offset(this.bb_pos,6);return t?(e||new a.NodesToOptimizeIndices).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}producedOpIds(e,t){let n=this.bb.__offset(this.bb_pos,10);return n?this.bb.__string(this.bb.__vector(this.bb_pos+n)+e*4,t):null}producedOpIdsLength(){let e=this.bb.__offset(this.bb_pos,10);return e?this.bb.__vector_len(this.bb_pos+e):0}static startRuntimeOptimizationRecord(e){e.startObject(4)}static addActionId(e,t){e.addFieldOffset(0,t,0)}static addNodesToOptimizeIndices(e,t){e.addFieldOffset(1,t,0)}static addProducedOpIds(e,t){e.addFieldOffset(3,t,0)}static createProducedOpIdsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startProducedOpIdsVector(e,t){e.startVector(4,t,4)}static endRuntimeOptimizationRecord(e){return e.endObject()}}}),Bn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecordContainerEntry=void 0;var i=r(jn()),a=zn();e.RuntimeOptimizationRecordContainerEntry=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsRuntimeOptimizationRecordContainerEntry(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsRuntimeOptimizationRecordContainerEntry(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}optimizerName(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}runtimeOptimizationRecords(e,t){let n=this.bb.__offset(this.bb_pos,6);return n?(t||new a.RuntimeOptimizationRecord).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}runtimeOptimizationRecordsLength(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.__vector_len(this.bb_pos+e):0}static startRuntimeOptimizationRecordContainerEntry(e){e.startObject(2)}static addOptimizerName(e,t){e.addFieldOffset(0,t,0)}static addRuntimeOptimizationRecords(e,t){e.addFieldOffset(1,t,0)}static createRuntimeOptimizationRecordsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startRuntimeOptimizationRecordsVector(e,t){e.startVector(4,t,4)}static endRuntimeOptimizationRecordContainerEntry(e){let t=e.endObject();return e.requiredField(t,4),t}static createRuntimeOptimizationRecordContainerEntry(t,n,r){return e.startRuntimeOptimizationRecordContainerEntry(t),e.addOptimizerName(t,n),e.addRuntimeOptimizationRecords(t,r),e.endRuntimeOptimizationRecordContainerEntry(t)}}}),Vn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizations=void 0;var i=r(jn()),a=Bn();e.RuntimeOptimizations=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsRuntimeOptimizations(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsRuntimeOptimizations(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}records(e,t){let n=this.bb.__offset(this.bb_pos,4);return n?(t||new a.RuntimeOptimizationRecordContainerEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}recordsLength(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.__vector_len(this.bb_pos+e):0}static startRuntimeOptimizations(e){e.startObject(1)}static addRecords(e,t){e.addFieldOffset(0,t,0)}static createRecordsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startRecordsVector(e,t){e.startVector(4,t,4)}static endRuntimeOptimizations(e){return e.endObject()}static createRuntimeOptimizations(t,n){return e.startRuntimeOptimizations(t),e.addRecords(t,n),e.endRuntimeOptimizations(t)}}}),Hn=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TensorDataType=void 0;var t;(function(e){e[e.UNDEFINED=0]=`UNDEFINED`,e[e.FLOAT=1]=`FLOAT`,e[e.UINT8=2]=`UINT8`,e[e.INT8=3]=`INT8`,e[e.UINT16=4]=`UINT16`,e[e.INT16=5]=`INT16`,e[e.INT32=6]=`INT32`,e[e.INT64=7]=`INT64`,e[e.STRING=8]=`STRING`,e[e.BOOL=9]=`BOOL`,e[e.FLOAT16=10]=`FLOAT16`,e[e.DOUBLE=11]=`DOUBLE`,e[e.UINT32=12]=`UINT32`,e[e.UINT64=13]=`UINT64`,e[e.COMPLEX64=14]=`COMPLEX64`,e[e.COMPLEX128=15]=`COMPLEX128`,e[e.BFLOAT16=16]=`BFLOAT16`,e[e.FLOAT8E4M3FN=17]=`FLOAT8E4M3FN`,e[e.FLOAT8E4M3FNUZ=18]=`FLOAT8E4M3FNUZ`,e[e.FLOAT8E5M2=19]=`FLOAT8E5M2`,e[e.FLOAT8E5M2FNUZ=20]=`FLOAT8E5M2FNUZ`})(t||(e.TensorDataType=t={}))}),Un=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Tensor=void 0;var i=r(jn()),a=Hn();e.Tensor=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsTensor(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsTensor(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}name(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}docString(e){let t=this.bb.__offset(this.bb_pos,6);return t?this.bb.__string(this.bb_pos+t,e):null}dims(e){let t=this.bb.__offset(this.bb_pos,8);return t?this.bb.readInt64(this.bb.__vector(this.bb_pos+t)+e*8):BigInt(0)}dimsLength(){let e=this.bb.__offset(this.bb_pos,8);return e?this.bb.__vector_len(this.bb_pos+e):0}dataType(){let e=this.bb.__offset(this.bb_pos,10);return e?this.bb.readInt32(this.bb_pos+e):a.TensorDataType.UNDEFINED}rawData(e){let t=this.bb.__offset(this.bb_pos,12);return t?this.bb.readUint8(this.bb.__vector(this.bb_pos+t)+e):0}rawDataLength(){let e=this.bb.__offset(this.bb_pos,12);return e?this.bb.__vector_len(this.bb_pos+e):0}rawDataArray(){let e=this.bb.__offset(this.bb_pos,12);return e?new Uint8Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+e),this.bb.__vector_len(this.bb_pos+e)):null}stringData(e,t){let n=this.bb.__offset(this.bb_pos,14);return n?this.bb.__string(this.bb.__vector(this.bb_pos+n)+e*4,t):null}stringDataLength(){let e=this.bb.__offset(this.bb_pos,14);return e?this.bb.__vector_len(this.bb_pos+e):0}externalDataOffset(){let e=this.bb.__offset(this.bb_pos,16);return e?this.bb.readInt64(this.bb_pos+e):BigInt(`-1`)}static startTensor(e){e.startObject(7)}static addName(e,t){e.addFieldOffset(0,t,0)}static addDocString(e,t){e.addFieldOffset(1,t,0)}static addDims(e,t){e.addFieldOffset(2,t,0)}static createDimsVector(e,t){e.startVector(8,t.length,8);for(let n=t.length-1;n>=0;n--)e.addInt64(t[n]);return e.endVector()}static startDimsVector(e,t){e.startVector(8,t,8)}static addDataType(e,t){e.addFieldInt32(3,t,a.TensorDataType.UNDEFINED)}static addRawData(e,t){e.addFieldOffset(4,t,0)}static createRawDataVector(e,t){e.startVector(1,t.length,1);for(let n=t.length-1;n>=0;n--)e.addInt8(t[n]);return e.endVector()}static startRawDataVector(e,t){e.startVector(1,t,1)}static addStringData(e,t){e.addFieldOffset(5,t,0)}static createStringDataVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startStringDataVector(e,t){e.startVector(4,t,4)}static addExternalDataOffset(e,t){e.addFieldInt64(6,t,BigInt(`-1`))}static endTensor(e){return e.endObject()}static createTensor(t,n,r,i,a,o,s,c){return e.startTensor(t),e.addName(t,n),e.addDocString(t,r),e.addDims(t,i),e.addDataType(t,a),e.addRawData(t,o),e.addStringData(t,s),e.addExternalDataOffset(t,c),e.endTensor(t)}}}),Wn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SparseTensor=void 0;var i=r(jn()),a=Un();e.SparseTensor=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsSparseTensor(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsSparseTensor(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}values(e){let t=this.bb.__offset(this.bb_pos,4);return t?(e||new a.Tensor).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}indices(e){let t=this.bb.__offset(this.bb_pos,6);return t?(e||new a.Tensor).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}dims(e){let t=this.bb.__offset(this.bb_pos,8);return t?this.bb.readInt64(this.bb.__vector(this.bb_pos+t)+e*8):BigInt(0)}dimsLength(){let e=this.bb.__offset(this.bb_pos,8);return e?this.bb.__vector_len(this.bb_pos+e):0}static startSparseTensor(e){e.startObject(3)}static addValues(e,t){e.addFieldOffset(0,t,0)}static addIndices(e,t){e.addFieldOffset(1,t,0)}static addDims(e,t){e.addFieldOffset(2,t,0)}static createDimsVector(e,t){e.startVector(8,t.length,8);for(let n=t.length-1;n>=0;n--)e.addInt64(t[n]);return e.endVector()}static startDimsVector(e,t){e.startVector(8,t,8)}static endSparseTensor(e){return e.endObject()}}}),Gn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.MapType=void 0;var i=r(jn()),a=Hn(),o=$n();e.MapType=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsMapType(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsMapType(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}keyType(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt32(this.bb_pos+e):a.TensorDataType.UNDEFINED}valueType(e){let t=this.bb.__offset(this.bb_pos,6);return t?(e||new o.TypeInfo).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}static startMapType(e){e.startObject(2)}static addKeyType(e,t){e.addFieldInt32(0,t,a.TensorDataType.UNDEFINED)}static addValueType(e,t){e.addFieldOffset(1,t,0)}static endMapType(e){return e.endObject()}}}),Kn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SequenceType=void 0;var i=r(jn()),a=$n();e.SequenceType=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsSequenceType(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsSequenceType(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}elemType(e){let t=this.bb.__offset(this.bb_pos,4);return t?(e||new a.TypeInfo).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}static startSequenceType(e){e.startObject(1)}static addElemType(e,t){e.addFieldOffset(0,t,0)}static endSequenceType(e){return e.endObject()}static createSequenceType(t,n){return e.startSequenceType(t),e.addElemType(t,n),e.endSequenceType(t)}}}),qn=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValueType=void 0;var t;(function(e){e[e.UNKNOWN=0]=`UNKNOWN`,e[e.VALUE=1]=`VALUE`,e[e.PARAM=2]=`PARAM`})(t||(e.DimensionValueType=t={}))}),Jn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValue=void 0;var i=r(jn()),a=qn();e.DimensionValue=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsDimensionValue(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsDimensionValue(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}dimType(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt8(this.bb_pos+e):a.DimensionValueType.UNKNOWN}dimValue(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.readInt64(this.bb_pos+e):BigInt(`0`)}dimParam(e){let t=this.bb.__offset(this.bb_pos,8);return t?this.bb.__string(this.bb_pos+t,e):null}static startDimensionValue(e){e.startObject(3)}static addDimType(e,t){e.addFieldInt8(0,t,a.DimensionValueType.UNKNOWN)}static addDimValue(e,t){e.addFieldInt64(1,t,BigInt(`0`))}static addDimParam(e,t){e.addFieldOffset(2,t,0)}static endDimensionValue(e){return e.endObject()}static createDimensionValue(t,n,r,i){return e.startDimensionValue(t),e.addDimType(t,n),e.addDimValue(t,r),e.addDimParam(t,i),e.endDimensionValue(t)}}}),Yn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Dimension=void 0;var i=r(jn()),a=Jn();e.Dimension=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsDimension(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsDimension(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}value(e){let t=this.bb.__offset(this.bb_pos,4);return t?(e||new a.DimensionValue).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}denotation(e){let t=this.bb.__offset(this.bb_pos,6);return t?this.bb.__string(this.bb_pos+t,e):null}static startDimension(e){e.startObject(2)}static addValue(e,t){e.addFieldOffset(0,t,0)}static addDenotation(e,t){e.addFieldOffset(1,t,0)}static endDimension(e){return e.endObject()}static createDimension(t,n,r){return e.startDimension(t),e.addValue(t,n),e.addDenotation(t,r),e.endDimension(t)}}}),Xn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Shape=void 0;var i=r(jn()),a=Yn();e.Shape=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsShape(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsShape(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}dim(e,t){let n=this.bb.__offset(this.bb_pos,4);return n?(t||new a.Dimension).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}dimLength(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.__vector_len(this.bb_pos+e):0}static startShape(e){e.startObject(1)}static addDim(e,t){e.addFieldOffset(0,t,0)}static createDimVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startDimVector(e,t){e.startVector(4,t,4)}static endShape(e){return e.endObject()}static createShape(t,n){return e.startShape(t),e.addDim(t,n),e.endShape(t)}}}),Zn=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TensorTypeAndShape=void 0;var i=r(jn()),a=Xn(),o=Hn();e.TensorTypeAndShape=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsTensorTypeAndShape(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsTensorTypeAndShape(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}elemType(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt32(this.bb_pos+e):o.TensorDataType.UNDEFINED}shape(e){let t=this.bb.__offset(this.bb_pos,6);return t?(e||new a.Shape).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}static startTensorTypeAndShape(e){e.startObject(2)}static addElemType(e,t){e.addFieldInt32(0,t,o.TensorDataType.UNDEFINED)}static addShape(e,t){e.addFieldOffset(1,t,0)}static endTensorTypeAndShape(e){return e.endObject()}}}),Qn=N(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfoValue=void 0,e.unionToTypeInfoValue=a,e.unionListToTypeInfoValue=o;var t=Gn(),n=Kn(),r=Zn(),i;(function(e){e[e.NONE=0]=`NONE`,e[e.tensor_type=1]=`tensor_type`,e[e.sequence_type=2]=`sequence_type`,e[e.map_type=3]=`map_type`})(i||(e.TypeInfoValue=i={}));function a(e,a){switch(i[e]){case`NONE`:return null;case`tensor_type`:return a(new r.TensorTypeAndShape);case`sequence_type`:return a(new n.SequenceType);case`map_type`:return a(new t.MapType);default:return null}}function o(e,a,o){switch(i[e]){case`NONE`:return null;case`tensor_type`:return a(o,new r.TensorTypeAndShape);case`sequence_type`:return a(o,new n.SequenceType);case`map_type`:return a(o,new t.MapType);default:return null}}}),$n=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfo=void 0;var i=r(jn()),a=Qn();e.TypeInfo=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsTypeInfo(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsTypeInfo(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}denotation(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}valueType(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.readUint8(this.bb_pos+e):a.TypeInfoValue.NONE}value(e){let t=this.bb.__offset(this.bb_pos,8);return t?this.bb.__union(e,this.bb_pos+t):null}static startTypeInfo(e){e.startObject(3)}static addDenotation(e,t){e.addFieldOffset(0,t,0)}static addValueType(e,t){e.addFieldInt8(1,t,a.TypeInfoValue.NONE)}static addValue(e,t){e.addFieldOffset(2,t,0)}static endTypeInfo(e){return e.endObject()}static createTypeInfo(t,n,r,i){return e.startTypeInfo(t),e.addDenotation(t,n),e.addValueType(t,r),e.addValue(t,i),e.endTypeInfo(t)}}}),er=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ValueInfo=void 0;var i=r(jn()),a=$n();e.ValueInfo=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsValueInfo(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsValueInfo(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}name(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}docString(e){let t=this.bb.__offset(this.bb_pos,6);return t?this.bb.__string(this.bb_pos+t,e):null}type(e){let t=this.bb.__offset(this.bb_pos,8);return t?(e||new a.TypeInfo).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}static startValueInfo(e){e.startObject(3)}static addName(e,t){e.addFieldOffset(0,t,0)}static addDocString(e,t){e.addFieldOffset(1,t,0)}static addType(e,t){e.addFieldOffset(2,t,0)}static endValueInfo(e){return e.endObject()}}}),tr=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Graph=void 0;var i=r(jn()),a=Fn(),o=Ln(),s=Vn(),c=Wn(),l=Un(),u=er();e.Graph=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsGraph(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsGraph(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}initializers(e,t){let n=this.bb.__offset(this.bb_pos,4);return n?(t||new l.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}initializersLength(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.__vector_len(this.bb_pos+e):0}nodeArgs(e,t){let n=this.bb.__offset(this.bb_pos,6);return n?(t||new u.ValueInfo).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}nodeArgsLength(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.__vector_len(this.bb_pos+e):0}nodes(e,t){let n=this.bb.__offset(this.bb_pos,8);return n?(t||new a.Node).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}nodesLength(){let e=this.bb.__offset(this.bb_pos,8);return e?this.bb.__vector_len(this.bb_pos+e):0}maxNodeIndex(){let e=this.bb.__offset(this.bb_pos,10);return e?this.bb.readUint32(this.bb_pos+e):0}nodeEdges(e,t){let n=this.bb.__offset(this.bb_pos,12);return n?(t||new o.NodeEdge).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}nodeEdgesLength(){let e=this.bb.__offset(this.bb_pos,12);return e?this.bb.__vector_len(this.bb_pos+e):0}inputs(e,t){let n=this.bb.__offset(this.bb_pos,14);return n?this.bb.__string(this.bb.__vector(this.bb_pos+n)+e*4,t):null}inputsLength(){let e=this.bb.__offset(this.bb_pos,14);return e?this.bb.__vector_len(this.bb_pos+e):0}outputs(e,t){let n=this.bb.__offset(this.bb_pos,16);return n?this.bb.__string(this.bb.__vector(this.bb_pos+n)+e*4,t):null}outputsLength(){let e=this.bb.__offset(this.bb_pos,16);return e?this.bb.__vector_len(this.bb_pos+e):0}sparseInitializers(e,t){let n=this.bb.__offset(this.bb_pos,18);return n?(t||new c.SparseTensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}sparseInitializersLength(){let e=this.bb.__offset(this.bb_pos,18);return e?this.bb.__vector_len(this.bb_pos+e):0}runtimeOptimizations(e){let t=this.bb.__offset(this.bb_pos,20);return t?(e||new s.RuntimeOptimizations).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}static startGraph(e){e.startObject(9)}static addInitializers(e,t){e.addFieldOffset(0,t,0)}static createInitializersVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startInitializersVector(e,t){e.startVector(4,t,4)}static addNodeArgs(e,t){e.addFieldOffset(1,t,0)}static createNodeArgsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startNodeArgsVector(e,t){e.startVector(4,t,4)}static addNodes(e,t){e.addFieldOffset(2,t,0)}static createNodesVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startNodesVector(e,t){e.startVector(4,t,4)}static addMaxNodeIndex(e,t){e.addFieldInt32(3,t,0)}static addNodeEdges(e,t){e.addFieldOffset(4,t,0)}static createNodeEdgesVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startNodeEdgesVector(e,t){e.startVector(4,t,4)}static addInputs(e,t){e.addFieldOffset(5,t,0)}static createInputsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startInputsVector(e,t){e.startVector(4,t,4)}static addOutputs(e,t){e.addFieldOffset(6,t,0)}static createOutputsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startOutputsVector(e,t){e.startVector(4,t,4)}static addSparseInitializers(e,t){e.addFieldOffset(7,t,0)}static createSparseInitializersVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startSparseInitializersVector(e,t){e.startVector(4,t,4)}static addRuntimeOptimizations(e,t){e.addFieldOffset(8,t,0)}static endGraph(e){return e.endObject()}}}),nr=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Attribute=void 0;var i=r(jn()),a=Nn(),o=tr(),s=Un();e.Attribute=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsAttribute(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsAttribute(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}name(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}docString(e){let t=this.bb.__offset(this.bb_pos,6);return t?this.bb.__string(this.bb_pos+t,e):null}type(){let e=this.bb.__offset(this.bb_pos,8);return e?this.bb.readInt32(this.bb_pos+e):a.AttributeType.UNDEFINED}f(){let e=this.bb.__offset(this.bb_pos,10);return e?this.bb.readFloat32(this.bb_pos+e):0}i(){let e=this.bb.__offset(this.bb_pos,12);return e?this.bb.readInt64(this.bb_pos+e):BigInt(`0`)}s(e){let t=this.bb.__offset(this.bb_pos,14);return t?this.bb.__string(this.bb_pos+t,e):null}t(e){let t=this.bb.__offset(this.bb_pos,16);return t?(e||new s.Tensor).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}g(e){let t=this.bb.__offset(this.bb_pos,18);return t?(e||new o.Graph).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}floats(e){let t=this.bb.__offset(this.bb_pos,20);return t?this.bb.readFloat32(this.bb.__vector(this.bb_pos+t)+e*4):0}floatsLength(){let e=this.bb.__offset(this.bb_pos,20);return e?this.bb.__vector_len(this.bb_pos+e):0}floatsArray(){let e=this.bb.__offset(this.bb_pos,20);return e?new Float32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+e),this.bb.__vector_len(this.bb_pos+e)):null}ints(e){let t=this.bb.__offset(this.bb_pos,22);return t?this.bb.readInt64(this.bb.__vector(this.bb_pos+t)+e*8):BigInt(0)}intsLength(){let e=this.bb.__offset(this.bb_pos,22);return e?this.bb.__vector_len(this.bb_pos+e):0}strings(e,t){let n=this.bb.__offset(this.bb_pos,24);return n?this.bb.__string(this.bb.__vector(this.bb_pos+n)+e*4,t):null}stringsLength(){let e=this.bb.__offset(this.bb_pos,24);return e?this.bb.__vector_len(this.bb_pos+e):0}tensors(e,t){let n=this.bb.__offset(this.bb_pos,26);return n?(t||new s.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}tensorsLength(){let e=this.bb.__offset(this.bb_pos,26);return e?this.bb.__vector_len(this.bb_pos+e):0}graphs(e,t){let n=this.bb.__offset(this.bb_pos,28);return n?(t||new o.Graph).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}graphsLength(){let e=this.bb.__offset(this.bb_pos,28);return e?this.bb.__vector_len(this.bb_pos+e):0}static startAttribute(e){e.startObject(13)}static addName(e,t){e.addFieldOffset(0,t,0)}static addDocString(e,t){e.addFieldOffset(1,t,0)}static addType(e,t){e.addFieldInt32(2,t,a.AttributeType.UNDEFINED)}static addF(e,t){e.addFieldFloat32(3,t,0)}static addI(e,t){e.addFieldInt64(4,t,BigInt(`0`))}static addS(e,t){e.addFieldOffset(5,t,0)}static addT(e,t){e.addFieldOffset(6,t,0)}static addG(e,t){e.addFieldOffset(7,t,0)}static addFloats(e,t){e.addFieldOffset(8,t,0)}static createFloatsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addFloat32(t[n]);return e.endVector()}static startFloatsVector(e,t){e.startVector(4,t,4)}static addInts(e,t){e.addFieldOffset(9,t,0)}static createIntsVector(e,t){e.startVector(8,t.length,8);for(let n=t.length-1;n>=0;n--)e.addInt64(t[n]);return e.endVector()}static startIntsVector(e,t){e.startVector(8,t,8)}static addStrings(e,t){e.addFieldOffset(10,t,0)}static createStringsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startStringsVector(e,t){e.startVector(4,t,4)}static addTensors(e,t){e.addFieldOffset(11,t,0)}static createTensorsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startTensorsVector(e,t){e.startVector(4,t,4)}static addGraphs(e,t){e.addFieldOffset(12,t,0)}static createGraphsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startGraphsVector(e,t){e.startVector(4,t,4)}static endAttribute(e){return e.endObject()}}}),rr=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedKernelCreateInfos=void 0;var i=r(jn());e.DeprecatedKernelCreateInfos=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsDeprecatedKernelCreateInfos(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsDeprecatedKernelCreateInfos(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}nodeIndices(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.readUint32(this.bb.__vector(this.bb_pos+t)+e*4):0}nodeIndicesLength(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.__vector_len(this.bb_pos+e):0}nodeIndicesArray(){let e=this.bb.__offset(this.bb_pos,4);return e?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+e),this.bb.__vector_len(this.bb_pos+e)):null}kernelDefHashes(e){let t=this.bb.__offset(this.bb_pos,6);return t?this.bb.readUint64(this.bb.__vector(this.bb_pos+t)+e*8):BigInt(0)}kernelDefHashesLength(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.__vector_len(this.bb_pos+e):0}static startDeprecatedKernelCreateInfos(e){e.startObject(2)}static addNodeIndices(e,t){e.addFieldOffset(0,t,0)}static createNodeIndicesVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addInt32(t[n]);return e.endVector()}static startNodeIndicesVector(e,t){e.startVector(4,t,4)}static addKernelDefHashes(e,t){e.addFieldOffset(1,t,0)}static createKernelDefHashesVector(e,t){e.startVector(8,t.length,8);for(let n=t.length-1;n>=0;n--)e.addInt64(t[n]);return e.endVector()}static startKernelDefHashesVector(e,t){e.startVector(8,t,8)}static endDeprecatedKernelCreateInfos(e){return e.endObject()}static createDeprecatedKernelCreateInfos(t,n,r){return e.startDeprecatedKernelCreateInfos(t),e.addNodeIndices(t,n),e.addKernelDefHashes(t,r),e.endDeprecatedKernelCreateInfos(t)}}}),ir=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedNodeIndexAndKernelDefHash=void 0;var i=r(jn());e.DeprecatedNodeIndexAndKernelDefHash=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsDeprecatedNodeIndexAndKernelDefHash(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsDeprecatedNodeIndexAndKernelDefHash(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}nodeIndex(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readUint32(this.bb_pos+e):0}kernelDefHash(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.readUint64(this.bb_pos+e):BigInt(`0`)}static startDeprecatedNodeIndexAndKernelDefHash(e){e.startObject(2)}static addNodeIndex(e,t){e.addFieldInt32(0,t,0)}static addKernelDefHash(e,t){e.addFieldInt64(1,t,BigInt(`0`))}static endDeprecatedNodeIndexAndKernelDefHash(e){return e.endObject()}static createDeprecatedNodeIndexAndKernelDefHash(t,n,r){return e.startDeprecatedNodeIndexAndKernelDefHash(t),e.addNodeIndex(t,n),e.addKernelDefHash(t,r),e.endDeprecatedNodeIndexAndKernelDefHash(t)}}}),ar=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSubGraphSessionState=void 0;var i=r(jn()),a=or();e.DeprecatedSubGraphSessionState=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsDeprecatedSubGraphSessionState(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsDeprecatedSubGraphSessionState(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}graphId(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}sessionState(e){let t=this.bb.__offset(this.bb_pos,6);return t?(e||new a.DeprecatedSessionState).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}static startDeprecatedSubGraphSessionState(e){e.startObject(2)}static addGraphId(e,t){e.addFieldOffset(0,t,0)}static addSessionState(e,t){e.addFieldOffset(1,t,0)}static endDeprecatedSubGraphSessionState(e){let t=e.endObject();return e.requiredField(t,4),t}}}),or=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSessionState=void 0;var i=r(jn()),a=rr(),o=ar();e.DeprecatedSessionState=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsDeprecatedSessionState(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsDeprecatedSessionState(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}kernels(e){let t=this.bb.__offset(this.bb_pos,4);return t?(e||new a.DeprecatedKernelCreateInfos).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}subGraphSessionStates(e,t){let n=this.bb.__offset(this.bb_pos,6);return n?(t||new o.DeprecatedSubGraphSessionState).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}subGraphSessionStatesLength(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.__vector_len(this.bb_pos+e):0}static startDeprecatedSessionState(e){e.startObject(2)}static addKernels(e,t){e.addFieldOffset(0,t,0)}static addSubGraphSessionStates(e,t){e.addFieldOffset(1,t,0)}static createSubGraphSessionStatesVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startSubGraphSessionStatesVector(e,t){e.startVector(4,t,4)}static endDeprecatedSessionState(e){return e.endObject()}static createDeprecatedSessionState(t,n,r){return e.startDeprecatedSessionState(t),e.addKernels(t,n),e.addSubGraphSessionStates(t,r),e.endDeprecatedSessionState(t)}}}),sr=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrArgsEntry=void 0;var i=r(jn()),a=Mn();e.KernelTypeStrArgsEntry=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsKernelTypeStrArgsEntry(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsKernelTypeStrArgsEntry(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}kernelTypeStr(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}args(e,t){let n=this.bb.__offset(this.bb_pos,6);return n?(t||new a.ArgTypeAndIndex).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}argsLength(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.__vector_len(this.bb_pos+e):0}static startKernelTypeStrArgsEntry(e){e.startObject(2)}static addKernelTypeStr(e,t){e.addFieldOffset(0,t,0)}static addArgs(e,t){e.addFieldOffset(1,t,0)}static createArgsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startArgsVector(e,t){e.startVector(4,t,4)}static endKernelTypeStrArgsEntry(e){let t=e.endObject();return e.requiredField(t,4),t}static createKernelTypeStrArgsEntry(t,n,r){return e.startKernelTypeStrArgsEntry(t),e.addKernelTypeStr(t,n),e.addArgs(t,r),e.endKernelTypeStrArgsEntry(t)}}}),cr=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OpIdKernelTypeStrArgsEntry=void 0;var i=r(jn()),a=sr();e.OpIdKernelTypeStrArgsEntry=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsOpIdKernelTypeStrArgsEntry(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsOpIdKernelTypeStrArgsEntry(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}opId(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}kernelTypeStrArgs(e,t){let n=this.bb.__offset(this.bb_pos,6);return n?(t||new a.KernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}kernelTypeStrArgsLength(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.__vector_len(this.bb_pos+e):0}static startOpIdKernelTypeStrArgsEntry(e){e.startObject(2)}static addOpId(e,t){e.addFieldOffset(0,t,0)}static addKernelTypeStrArgs(e,t){e.addFieldOffset(1,t,0)}static createKernelTypeStrArgsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startKernelTypeStrArgsVector(e,t){e.startVector(4,t,4)}static endOpIdKernelTypeStrArgsEntry(e){let t=e.endObject();return e.requiredField(t,4),t}static createOpIdKernelTypeStrArgsEntry(t,n,r){return e.startOpIdKernelTypeStrArgsEntry(t),e.addOpId(t,n),e.addKernelTypeStrArgs(t,r),e.endOpIdKernelTypeStrArgsEntry(t)}}}),lr=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrResolver=void 0;var i=r(jn()),a=cr();e.KernelTypeStrResolver=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsKernelTypeStrResolver(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsKernelTypeStrResolver(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}opKernelTypeStrArgs(e,t){let n=this.bb.__offset(this.bb_pos,4);return n?(t||new a.OpIdKernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}opKernelTypeStrArgsLength(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.__vector_len(this.bb_pos+e):0}static startKernelTypeStrResolver(e){e.startObject(1)}static addOpKernelTypeStrArgs(e,t){e.addFieldOffset(0,t,0)}static createOpKernelTypeStrArgsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startOpKernelTypeStrArgsVector(e,t){e.startVector(4,t,4)}static endKernelTypeStrResolver(e){return e.endObject()}static createKernelTypeStrResolver(t,n){return e.startKernelTypeStrResolver(t),e.addOpKernelTypeStrArgs(t,n),e.endKernelTypeStrResolver(t)}}}),ur=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OperatorSetId=void 0;var i=r(jn());e.OperatorSetId=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsOperatorSetId(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsOperatorSetId(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}domain(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}version(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.readInt64(this.bb_pos+e):BigInt(`0`)}static startOperatorSetId(e){e.startObject(2)}static addDomain(e,t){e.addFieldOffset(0,t,0)}static addVersion(e,t){e.addFieldInt64(1,t,BigInt(`0`))}static endOperatorSetId(e){return e.endObject()}static createOperatorSetId(t,n,r){return e.startOperatorSetId(t),e.addDomain(t,n),e.addVersion(t,r),e.endOperatorSetId(t)}}}),dr=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.StringStringEntry=void 0;var i=r(jn());e.StringStringEntry=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsStringStringEntry(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsStringStringEntry(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}key(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}value(e){let t=this.bb.__offset(this.bb_pos,6);return t?this.bb.__string(this.bb_pos+t,e):null}static startStringStringEntry(e){e.startObject(2)}static addKey(e,t){e.addFieldOffset(0,t,0)}static addValue(e,t){e.addFieldOffset(1,t,0)}static endStringStringEntry(e){return e.endObject()}static createStringStringEntry(t,n,r){return e.startStringStringEntry(t),e.addKey(t,n),e.addValue(t,r),e.endStringStringEntry(t)}}}),fr=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Model=void 0;var i=r(jn()),a=tr(),o=ur(),s=dr();e.Model=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsModel(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsModel(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}irVersion(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt64(this.bb_pos+e):BigInt(`0`)}opsetImport(e,t){let n=this.bb.__offset(this.bb_pos,6);return n?(t||new o.OperatorSetId).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}opsetImportLength(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.__vector_len(this.bb_pos+e):0}producerName(e){let t=this.bb.__offset(this.bb_pos,8);return t?this.bb.__string(this.bb_pos+t,e):null}producerVersion(e){let t=this.bb.__offset(this.bb_pos,10);return t?this.bb.__string(this.bb_pos+t,e):null}domain(e){let t=this.bb.__offset(this.bb_pos,12);return t?this.bb.__string(this.bb_pos+t,e):null}modelVersion(){let e=this.bb.__offset(this.bb_pos,14);return e?this.bb.readInt64(this.bb_pos+e):BigInt(`0`)}docString(e){let t=this.bb.__offset(this.bb_pos,16);return t?this.bb.__string(this.bb_pos+t,e):null}graph(e){let t=this.bb.__offset(this.bb_pos,18);return t?(e||new a.Graph).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}graphDocString(e){let t=this.bb.__offset(this.bb_pos,20);return t?this.bb.__string(this.bb_pos+t,e):null}metadataProps(e,t){let n=this.bb.__offset(this.bb_pos,22);return n?(t||new s.StringStringEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}metadataPropsLength(){let e=this.bb.__offset(this.bb_pos,22);return e?this.bb.__vector_len(this.bb_pos+e):0}static startModel(e){e.startObject(10)}static addIrVersion(e,t){e.addFieldInt64(0,t,BigInt(`0`))}static addOpsetImport(e,t){e.addFieldOffset(1,t,0)}static createOpsetImportVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startOpsetImportVector(e,t){e.startVector(4,t,4)}static addProducerName(e,t){e.addFieldOffset(2,t,0)}static addProducerVersion(e,t){e.addFieldOffset(3,t,0)}static addDomain(e,t){e.addFieldOffset(4,t,0)}static addModelVersion(e,t){e.addFieldInt64(5,t,BigInt(`0`))}static addDocString(e,t){e.addFieldOffset(6,t,0)}static addGraph(e,t){e.addFieldOffset(7,t,0)}static addGraphDocString(e,t){e.addFieldOffset(8,t,0)}static addMetadataProps(e,t){e.addFieldOffset(9,t,0)}static createMetadataPropsVector(e,t){e.startVector(4,t.length,4);for(let n=t.length-1;n>=0;n--)e.addOffset(t[n]);return e.endVector()}static startMetadataPropsVector(e,t){e.startVector(4,t,4)}static endModel(e){return e.endObject()}}}),pr=N(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]}),n=e&&e.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=e&&e.__importStar||(function(){var e=function(t){return e=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},e(t)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=e(r),o=0;o<a.length;o++)a[o]!=="default"&&t(i,r,a[o]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.InferenceSession=void 0;var i=r(jn()),a=lr(),o=fr();e.InferenceSession=class e{constructor(){this.bb=null,this.bb_pos=0}__init(e,t){return this.bb_pos=e,this.bb=t,this}static getRootAsInferenceSession(t,n){return(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static getSizePrefixedRootAsInferenceSession(t,n){return t.setPosition(t.position()+i.SIZE_PREFIX_LENGTH),(n||new e).__init(t.readInt32(t.position())+t.position(),t)}static bufferHasIdentifier(e){return e.__has_identifier(`ORTM`)}ortVersion(e){let t=this.bb.__offset(this.bb_pos,4);return t?this.bb.__string(this.bb_pos+t,e):null}model(e){let t=this.bb.__offset(this.bb_pos,6);return t?(e||new o.Model).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}kernelTypeStrResolver(e){let t=this.bb.__offset(this.bb_pos,10);return t?(e||new a.KernelTypeStrResolver).__init(this.bb.__indirect(this.bb_pos+t),this.bb):null}static startInferenceSession(e){e.startObject(4)}static addOrtVersion(e,t){e.addFieldOffset(0,t,0)}static addModel(e,t){e.addFieldOffset(1,t,0)}static addKernelTypeStrResolver(e,t){e.addFieldOffset(3,t,0)}static endInferenceSession(e){return e.endObject()}static finishInferenceSessionBuffer(e,t){e.finish(t,`ORTM`)}static finishSizePrefixedInferenceSessionBuffer(e,t){e.finish(t,`ORTM`,!0)}}}),mr,hr,gr,_r,vr,yr,br,xr,Sr=M(()=>{"use strict";P(Tn()),P(Mn()),mr=P(nr()),hr=P(Nn()),P(rr()),P(ir()),P(or()),P(ar()),P(Yn()),P(Jn()),P(qn()),P(In()),gr=P(tr()),_r=P(pr()),P(sr()),P(lr()),P(Gn()),P(fr()),vr=P(Fn()),P(Ln()),P(Pn()),P(Rn()),P(cr()),P(ur()),P(zn()),P(Bn()),P(Vn()),P(Kn()),P(Xn()),P(Wn()),P(dr()),P(Un()),yr=P(Hn()),br=P(Zn()),P($n()),xr=P(Qn()),P(er())}),Cr=M(()=>{"use strict";Sr()}),wr=N((e,t)=>{"use strict";t.exports=n;function n(e,t){for(var n=Array(arguments.length-1),r=0,i=2,a=!0;i<arguments.length;)n[r++]=arguments[i++];return new Promise(function(i,o){n[r]=function(e){if(a){if(a=!1,e)o(e);else{for(var t=Array(arguments.length-1),n=0;n<t.length;)t[n++]=arguments[n];i.apply(null,t)}}};try{e.apply(t||null,n)}catch(e){a&&(a=!1,o(e))}})}}),Tr=N(e=>{"use strict";var t=e;t.length=function(e){var t=e.length;if(!t)return 0;for(var n=0;--t%4>1&&e.charAt(t)===`=`;)++n;return Math.ceil(e.length*3)/4-n};var n=Array(64),r=Array(123);for(i=0;i<64;)r[n[i]=i<26?i+65:i<52?i+71:i<62?i-4:i-59|43]=i++;var i;t.encode=function(e,t,r){for(var i=null,a=[],o=0,s=0,c;t<r;){var l=e[t++];switch(s){case 0:a[o++]=n[l>>2],c=(l&3)<<4,s=1;break;case 1:a[o++]=n[c|l>>4],c=(l&15)<<2,s=2;break;case 2:a[o++]=n[c|l>>6],a[o++]=n[l&63],s=0}o>8191&&((i||=[]).push(String.fromCharCode.apply(String,a)),o=0)}return s&&(a[o++]=n[c],a[o++]=61,s===1&&(a[o++]=61)),i?(o&&i.push(String.fromCharCode.apply(String,a.slice(0,o))),i.join(``)):String.fromCharCode.apply(String,a.slice(0,o))};var a=`invalid encoding`;t.decode=function(e,t,n){for(var i=n,o=0,s,c=0;c<e.length;){var l=e.charCodeAt(c++);if(l===61&&o>1)break;if((l=r[l])===void 0)throw Error(a);switch(o){case 0:s=l,o=1;break;case 1:t[n++]=s<<2|(l&48)>>4,s=l,o=2;break;case 2:t[n++]=(s&15)<<4|(l&60)>>2,s=l,o=3;break;case 3:t[n++]=(s&3)<<6|l,o=0}}if(o===1)throw Error(a);return n-i},t.test=function(e){return/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(e)}}),Er=N((e,t)=>{"use strict";t.exports=n;function n(){this._listeners=Object.create(null)}n.prototype.on=function(e,t,n){return(this._listeners[e]||(this._listeners[e]=[])).push({fn:t,ctx:n||this}),this},n.prototype.off=function(e,t){if(e===void 0)this._listeners=Object.create(null);else if(t===void 0)this._listeners[e]=[];else{var n=this._listeners[e];if(!n)return this;for(var r=0;r<n.length;)n[r].fn===t?n.splice(r,1):++r}return this},n.prototype.emit=function(e){var t=this._listeners[e];if(t){for(var n=[],r=1;r<arguments.length;)n.push(arguments[r++]);for(r=0;r<t.length;)t[r].fn.apply(t[r++].ctx,n)}return this}}),Dr=N((e,t)=>{"use strict";t.exports=n(n);function n(e){return typeof Float32Array<`u`?(function(){var t=new Float32Array([-0]),n=new Uint8Array(t.buffer),r=n[3]===128;function i(e,r,i){t[0]=e,r[i]=n[0],r[i+1]=n[1],r[i+2]=n[2],r[i+3]=n[3]}function a(e,r,i){t[0]=e,r[i]=n[3],r[i+1]=n[2],r[i+2]=n[1],r[i+3]=n[0]}e.writeFloatLE=r?i:a,e.writeFloatBE=r?a:i;function o(e,r){return n[0]=e[r],n[1]=e[r+1],n[2]=e[r+2],n[3]=e[r+3],t[0]}function s(e,r){return n[3]=e[r],n[2]=e[r+1],n[1]=e[r+2],n[0]=e[r+3],t[0]}e.readFloatLE=r?o:s,e.readFloatBE=r?s:o})():(function(){function t(e,t,n,r){var i=+(t<0);if(i&&(t=-t),t===0)e(1/t>0?0:2147483648,n,r);else if(isNaN(t))e(2143289344,n,r);else if(t>34028234663852886e22)e((i<<31|2139095040)>>>0,n,r);else if(t<11754943508222875e-54)e((i<<31|Math.round(t/1401298464324817e-60))>>>0,n,r);else{var a=Math.floor(Math.log(t)/Math.LN2),o=Math.round(t*2**-a*8388608)&8388607;e((i<<31|a+127<<23|o)>>>0,n,r)}}e.writeFloatLE=t.bind(null,r),e.writeFloatBE=t.bind(null,i);function n(e,t,n){var r=e(t,n),i=(r>>31)*2+1,a=r>>>23&255,o=r&8388607;return a===255?o?NaN:1/0*i:a===0?i*1401298464324817e-60*o:i*2**(a-150)*(o+8388608)}e.readFloatLE=n.bind(null,a),e.readFloatBE=n.bind(null,o)})(),typeof Float64Array<`u`?(function(){var t=new Float64Array([-0]),n=new Uint8Array(t.buffer),r=n[7]===128;function i(e,r,i){t[0]=e,r[i]=n[0],r[i+1]=n[1],r[i+2]=n[2],r[i+3]=n[3],r[i+4]=n[4],r[i+5]=n[5],r[i+6]=n[6],r[i+7]=n[7]}function a(e,r,i){t[0]=e,r[i]=n[7],r[i+1]=n[6],r[i+2]=n[5],r[i+3]=n[4],r[i+4]=n[3],r[i+5]=n[2],r[i+6]=n[1],r[i+7]=n[0]}e.writeDoubleLE=r?i:a,e.writeDoubleBE=r?a:i;function o(e,r){return n[0]=e[r],n[1]=e[r+1],n[2]=e[r+2],n[3]=e[r+3],n[4]=e[r+4],n[5]=e[r+5],n[6]=e[r+6],n[7]=e[r+7],t[0]}function s(e,r){return n[7]=e[r],n[6]=e[r+1],n[5]=e[r+2],n[4]=e[r+3],n[3]=e[r+4],n[2]=e[r+5],n[1]=e[r+6],n[0]=e[r+7],t[0]}e.readDoubleLE=r?o:s,e.readDoubleBE=r?s:o})():(function(){function t(e,t,n,r,i,a){var o=+(r<0);if(o&&(r=-r),r===0)e(0,i,a+t),e(1/r>0?0:2147483648,i,a+n);else if(isNaN(r))e(0,i,a+t),e(2146959360,i,a+n);else if(r>17976931348623157e292)e(0,i,a+t),e((o<<31|2146435072)>>>0,i,a+n);else{var s;if(r<22250738585072014e-324)s=r/5e-324,e(s>>>0,i,a+t),e((o<<31|s/4294967296)>>>0,i,a+n);else{var c=Math.floor(Math.log(r)/Math.LN2);c===1024&&(c=1023),s=r*2**-c,e(s*4503599627370496>>>0,i,a+t),e((o<<31|c+1023<<20|s*1048576&1048575)>>>0,i,a+n)}}}e.writeDoubleLE=t.bind(null,r,0,4),e.writeDoubleBE=t.bind(null,i,4,0);function n(e,t,n,r,i){var a=e(r,i+t),o=e(r,i+n),s=(o>>31)*2+1,c=o>>>20&2047,l=4294967296*(o&1048575)+a;return c===2047?l?NaN:1/0*s:c===0?s*5e-324*l:s*2**(c-1075)*(l+4503599627370496)}e.readDoubleLE=n.bind(null,a,0,4),e.readDoubleBE=n.bind(null,o,4,0)})(),e}function r(e,t,n){t[n]=e&255,t[n+1]=e>>>8&255,t[n+2]=e>>>16&255,t[n+3]=e>>>24}function i(e,t,n){t[n]=e>>>24,t[n+1]=e>>>16&255,t[n+2]=e>>>8&255,t[n+3]=e&255}function a(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0}function o(e,t){return(e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3])>>>0}}),Or=N((e,t)=>{"use strict";t.exports=n;function n(e){try{if(typeof Te!=`function`)return null;var t=Te(e);return t&&(t.length||Object.keys(t).length)?t:null}catch{return null}}}),kr=N(e=>{"use strict";var t=e,n=`�`;t.length=function(e){for(var t=0,n=0,r=0;r<e.length;++r)n=e.charCodeAt(r),n<128?t+=1:n<2048?t+=2:(n&64512)==55296&&(e.charCodeAt(r+1)&64512)==56320?(++r,t+=4):t+=3;return t},t.read=function(e,t,r){if(r-t<1)return``;for(var i=``,a=t;a<r;){var o=e[a++];if(o<=127)i+=String.fromCharCode(o);else if(o>=192&&o<224){var s=(o&31)<<6|e[a++]&63;i+=s>=128?String.fromCharCode(s):n}else if(o>=224&&o<240){var c=(o&15)<<12|(e[a++]&63)<<6|e[a++]&63;i+=c>=2048?String.fromCharCode(c):n}else if(o>=240){var l=(o&7)<<18|(e[a++]&63)<<12|(e[a++]&63)<<6|e[a++]&63;l<65536||l>1114111?i+=n:(l-=65536,i+=String.fromCharCode(55296+(l>>10)),i+=String.fromCharCode(56320+(l&1023)))}}return i},t.write=function(e,t,n){for(var r=n,i,a,o=0;o<e.length;++o)i=e.charCodeAt(o),i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)==55296&&((a=e.charCodeAt(o+1))&64512)==56320?(i=65536+((i&1023)<<10)+(a&1023),++o,t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128);return n-r}}),Ar=N((e,t)=>{"use strict";t.exports=n;function n(e,t,n){var r=n||8192,i=r>>>1,a=null,o=r;return function(n){if(n<1||n>i)return e(n);o+n>r&&(a=e(r),o=0);var s=t.call(a,o,o+=n);return o&7&&(o=(o|7)+1),s}}}),jr=N((e,t)=>{"use strict";t.exports=r;var n=Nr();function r(e,t){this.lo=e>>>0,this.hi=t>>>0}var i=r.zero=new r(0,0);i.toNumber=function(){return 0},i.zzEncode=i.zzDecode=function(){return this},i.length=function(){return 1};var a=r.zeroHash=`\0\0\0\0\0\0\0\0`;r.fromNumber=function(e){if(e===0)return i;var t=e<0;t&&(e=-e);var n=e>>>0,a=(e-n)/4294967296>>>0;return t&&(a=~a>>>0,n=~n>>>0,++n>4294967295&&(n=0,++a>4294967295&&(a=0))),new r(n,a)},r.from=function(e){if(typeof e==`number`)return r.fromNumber(e);if(n.isString(e)){if(n.Long)e=n.Long.fromString(e);else return r.fromNumber(parseInt(e,10))}return e.low||e.high?new r(e.low>>>0,e.high>>>0):i},r.prototype.toNumber=function(e){if(!e&&this.hi>>>31){var t=~this.lo+1>>>0,n=~this.hi>>>0;return t||(n=n+1>>>0),-(t+n*4294967296)}return this.lo+this.hi*4294967296},r.prototype.toLong=function(e){return n.Long?new n.Long(this.lo|0,this.hi|0,!!e):{low:this.lo|0,high:this.hi|0,unsigned:!!e}};var o=String.prototype.charCodeAt;r.fromHash=function(e){return e===a?i:new r((o.call(e,0)|o.call(e,1)<<8|o.call(e,2)<<16|o.call(e,3)<<24)>>>0,(o.call(e,4)|o.call(e,5)<<8|o.call(e,6)<<16|o.call(e,7)<<24)>>>0)},r.prototype.toHash=function(){return String.fromCharCode(this.lo&255,this.lo>>>8&255,this.lo>>>16&255,this.lo>>>24,this.hi&255,this.hi>>>8&255,this.hi>>>16&255,this.hi>>>24)},r.prototype.zzEncode=function(){var e=this.hi>>31;return this.hi=((this.hi<<1|this.lo>>>31)^e)>>>0,this.lo=(this.lo<<1^e)>>>0,this},r.prototype.zzDecode=function(){var e=-(this.lo&1);return this.lo=((this.lo>>>1|this.hi<<31)^e)>>>0,this.hi=(this.hi>>>1^e)>>>0,this},r.prototype.length=function(){var e=this.lo,t=(this.lo>>>28|this.hi<<4)>>>0,n=this.hi>>>24;return n===0?t===0?e<16384?e<128?1:2:e<2097152?3:4:t<16384?t<128?5:6:t<2097152?7:8:n<128?9:10}}),Mr=N((e,t)=>{(function(n,r){function i(e){return e.default||e}typeof define==`function`&&define.amd?define([],function(){var e={};return r(e),i(e)}):typeof e==`object`?(r(e),typeof t==`object`&&(t.exports=i(e))):(function(){var e={};r(e),n.Long=i(e)})()})(typeof globalThis<`u`?globalThis:typeof self<`u`?self:e,function(e){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var t=null;try{t=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function n(e,t,n){this.low=e|0,this.high=t|0,this.unsigned=!!n}n.prototype.__isLong__,Object.defineProperty(n.prototype,"__isLong__",{value:!0});function r(e){return(e&&e.__isLong__)===!0}function i(e){var t=Math.clz32(e&-e);return e?31-t:t}n.isLong=r;var a={},o={};function s(e,t){var n,r,i;return t?(e>>>=0,(i=0<=e&&e<256)&&(r=o[e],r)?r:(n=l(e,0,!0),i&&(o[e]=n),n)):(e|=0,(i=-128<=e&&e<128)&&(r=a[e],r)?r:(n=l(e,e<0?-1:0,!1),i&&(a[e]=n),n))}n.fromInt=s;function c(e,t){if(isNaN(e))return t?b:y;if(t){if(e<0)return b;if(e>=g)return T}else{if(e<=-_)return E;if(e+1>=_)return w}return e<0?c(-e,t).neg():l(e%h|0,e/h|0,t)}n.fromNumber=c;function l(e,t,r){return new n(e,t,r)}n.fromBits=l;var u=Math.pow;function d(e,t,n){if(e.length===0)throw Error(`empty string`);if(typeof t==`number`?(n=t,t=!1):t=!!t,e===`NaN`||e===`Infinity`||e===`+Infinity`||e===`-Infinity`)return t?b:y;if(n||=10,n<2||36<n)throw RangeError(`radix`);var r;if((r=e.indexOf(`-`))>0)throw Error(`interior hyphen`);if(r===0)return d(e.substring(1),t,n).neg();for(var i=c(u(n,8)),a=y,o=0;o<e.length;o+=8){var s=Math.min(8,e.length-o),l=parseInt(e.substring(o,o+s),n);if(s<8){var f=c(u(n,s));a=a.mul(f).add(c(l))}else a=a.mul(i),a=a.add(c(l))}return a.unsigned=t,a}n.fromString=d;function f(e,t){return typeof e==`number`?c(e,t):typeof e==`string`?d(e,t):l(e.low,e.high,typeof t==`boolean`?t:e.unsigned)}n.fromValue=f;var p=65536,m=1<<24,h=p*p,g=h*h,_=g/2,v=s(m),y=s(0);n.ZERO=y;var b=s(0,!0);n.UZERO=b;var x=s(1);n.ONE=x;var S=s(1,!0);n.UONE=S;var C=s(-1);n.NEG_ONE=C;var w=l(-1,2147483647,!1);n.MAX_VALUE=w;var T=l(-1,-1,!0);n.MAX_UNSIGNED_VALUE=T;var E=l(0,-2147483648,!1);n.MIN_VALUE=E;var D=n.prototype;D.toInt=function(){return this.unsigned?this.low>>>0:this.low},D.toNumber=function(){return this.unsigned?(this.high>>>0)*h+(this.low>>>0):this.high*h+(this.low>>>0)},D.toString=function(e){if(e||=10,e<2||36<e)throw RangeError(`radix`);if(this.isZero())return`0`;if(this.isNegative()){if(this.eq(E)){var t=c(e),n=this.div(t),r=n.mul(t).sub(this);return n.toString(e)+r.toInt().toString(e)}return`-`+this.neg().toString(e)}for(var i=c(u(e,6),this.unsigned),a=this,o=``;;){var s=a.div(i),l=(a.sub(s.mul(i)).toInt()>>>0).toString(e);if(a=s,a.isZero())return l+o;for(;l.length<6;)l=`0`+l;o=``+l+o}},D.getHighBits=function(){return this.high},D.getHighBitsUnsigned=function(){return this.high>>>0},D.getLowBits=function(){return this.low},D.getLowBitsUnsigned=function(){return this.low>>>0},D.getNumBitsAbs=function(){if(this.isNegative())return this.eq(E)?64:this.neg().getNumBitsAbs();for(var e=this.high==0?this.low:this.high,t=31;t>0&&!(e&1<<t);t--);return this.high==0?t+1:t+33},D.isSafeInteger=function(){var e=this.high>>21;return!e||!this.unsigned&&e===-1&&(this.low!==0||this.high!==-2097152)},D.isZero=function(){return this.high===0&&this.low===0},D.eqz=D.isZero,D.isNegative=function(){return!this.unsigned&&this.high<0},D.isPositive=function(){return this.unsigned||this.high>=0},D.isOdd=function(){return(this.low&1)==1},D.isEven=function(){return!(this.low&1)},D.equals=function(e){return r(e)||(e=f(e)),this.unsigned!==e.unsigned&&this.high>>>31==1&&e.high>>>31==1?!1:this.high===e.high&&this.low===e.low},D.eq=D.equals,D.notEquals=function(e){return!this.eq(e)},D.neq=D.notEquals,D.ne=D.notEquals,D.lessThan=function(e){return this.comp(e)<0},D.lt=D.lessThan,D.lessThanOrEqual=function(e){return this.comp(e)<=0},D.lte=D.lessThanOrEqual,D.le=D.lessThanOrEqual,D.greaterThan=function(e){return this.comp(e)>0},D.gt=D.greaterThan,D.greaterThanOrEqual=function(e){return this.comp(e)>=0},D.gte=D.greaterThanOrEqual,D.ge=D.greaterThanOrEqual,D.compare=function(e){if(r(e)||(e=f(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1},D.comp=D.compare,D.negate=function(){return!this.unsigned&&this.eq(E)?E:this.not().add(x)},D.neg=D.negate,D.add=function(e){r(e)||(e=f(e));var t=this.high>>>16,n=this.high&65535,i=this.low>>>16,a=this.low&65535,o=e.high>>>16,s=e.high&65535,c=e.low>>>16,u=e.low&65535,d=0,p=0,m=0,h=0;return h+=a+u,m+=h>>>16,h&=65535,m+=i+c,p+=m>>>16,m&=65535,p+=n+s,d+=p>>>16,p&=65535,d+=t+o,d&=65535,l(m<<16|h,d<<16|p,this.unsigned)},D.subtract=function(e){return r(e)||(e=f(e)),this.add(e.neg())},D.sub=D.subtract,D.multiply=function(e){if(this.isZero())return this;if(r(e)||(e=f(e)),t)return l(t.mul(this.low,this.high,e.low,e.high),t.get_high(),this.unsigned);if(e.isZero())return this.unsigned?b:y;if(this.eq(E))return e.isOdd()?E:y;if(e.eq(E))return this.isOdd()?E:y;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(v)&&e.lt(v))return c(this.toNumber()*e.toNumber(),this.unsigned);var n=this.high>>>16,i=this.high&65535,a=this.low>>>16,o=this.low&65535,s=e.high>>>16,u=e.high&65535,d=e.low>>>16,p=e.low&65535,m=0,h=0,g=0,_=0;return _+=o*p,g+=_>>>16,_&=65535,g+=a*p,h+=g>>>16,g&=65535,g+=o*d,h+=g>>>16,g&=65535,h+=i*p,m+=h>>>16,h&=65535,h+=a*d,m+=h>>>16,h&=65535,h+=o*u,m+=h>>>16,h&=65535,m+=n*p+i*d+a*u+o*s,m&=65535,l(g<<16|_,m<<16|h,this.unsigned)},D.mul=D.multiply,D.divide=function(e){if(r(e)||(e=f(e)),e.isZero())throw Error(`division by zero`);if(t)return!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1?this:l((this.unsigned?t.div_u:t.div_s)(this.low,this.high,e.low,e.high),t.get_high(),this.unsigned);if(this.isZero())return this.unsigned?b:y;var n,i,a;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return b;if(e.gt(this.shru(1)))return S;a=b}else{if(this.eq(E))return e.eq(x)||e.eq(C)?E:e.eq(E)?x:(n=this.shr(1).div(e).shl(1),n.eq(y)?e.isNegative()?x:C:(i=this.sub(e.mul(n)),a=n.add(i.div(e)),a));if(e.eq(E))return this.unsigned?b:y;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();a=y}for(i=this;i.gte(e);){n=Math.max(1,Math.floor(i.toNumber()/e.toNumber()));for(var o=Math.ceil(Math.log(n)/Math.LN2),s=o<=48?1:u(2,o-48),d=c(n),p=d.mul(e);p.isNegative()||p.gt(i);)n-=s,d=c(n,this.unsigned),p=d.mul(e);d.isZero()&&(d=x),a=a.add(d),i=i.sub(p)}return a},D.div=D.divide,D.modulo=function(e){return r(e)||(e=f(e)),t?l((this.unsigned?t.rem_u:t.rem_s)(this.low,this.high,e.low,e.high),t.get_high(),this.unsigned):this.sub(this.div(e).mul(e))},D.mod=D.modulo,D.rem=D.modulo,D.not=function(){return l(~this.low,~this.high,this.unsigned)},D.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},D.clz=D.countLeadingZeros,D.countTrailingZeros=function(){return this.low?i(this.low):i(this.high)+32},D.ctz=D.countTrailingZeros,D.and=function(e){return r(e)||(e=f(e)),l(this.low&e.low,this.high&e.high,this.unsigned)},D.or=function(e){return r(e)||(e=f(e)),l(this.low|e.low,this.high|e.high,this.unsigned)},D.xor=function(e){return r(e)||(e=f(e)),l(this.low^e.low,this.high^e.high,this.unsigned)},D.shiftLeft=function(e){return r(e)&&(e=e.toInt()),(e&=63)==0?this:e<32?l(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):l(0,this.low<<e-32,this.unsigned)},D.shl=D.shiftLeft,D.shiftRight=function(e){return r(e)&&(e=e.toInt()),(e&=63)==0?this:e<32?l(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):l(this.high>>e-32,this.high>=0?0:-1,this.unsigned)},D.shr=D.shiftRight,D.shiftRightUnsigned=function(e){return r(e)&&(e=e.toInt()),(e&=63)==0?this:e<32?l(this.low>>>e|this.high<<32-e,this.high>>>e,this.unsigned):l(e===32?this.high:this.high>>>e-32,0,this.unsigned)},D.shru=D.shiftRightUnsigned,D.shr_u=D.shiftRightUnsigned,D.rotateLeft=function(e){var t;return r(e)&&(e=e.toInt()),(e&=63)==0?this:e===32?l(this.high,this.low,this.unsigned):e<32?(t=32-e,l(this.low<<e|this.high>>>t,this.high<<e|this.low>>>t,this.unsigned)):(e-=32,t=32-e,l(this.high<<e|this.low>>>t,this.low<<e|this.high>>>t,this.unsigned))},D.rotl=D.rotateLeft,D.rotateRight=function(e){var t;return r(e)&&(e=e.toInt()),(e&=63)==0?this:e===32?l(this.high,this.low,this.unsigned):e<32?(t=32-e,l(this.high<<t|this.low>>>e,this.low<<t|this.high>>>e,this.unsigned)):(e-=32,t=32-e,l(this.low<<t|this.high>>>e,this.high<<t|this.low>>>e,this.unsigned))},D.rotr=D.rotateRight,D.toSigned=function(){return this.unsigned?l(this.low,this.high,!1):this},D.toUnsigned=function(){return this.unsigned?this:l(this.low,this.high,!0)},D.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()},D.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]},D.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]},n.fromBytes=function(e,t,r){return r?n.fromBytesLE(e,t):n.fromBytesBE(e,t)},n.fromBytesLE=function(e,t){return new n(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)},n.fromBytesBE=function(e,t){return new n(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)},typeof BigInt==`function`&&(n.fromBigInt=function(e,t){return l(Number(BigInt.asIntN(32,e)),Number(BigInt.asIntN(32,e>>BigInt(32))),t)},n.fromValue=function(e,t){return typeof e==`bigint`?n.fromBigInt(e,t):f(e,t)},D.toBigInt=function(){var e=BigInt(this.low>>>0);return BigInt(this.unsigned?this.high>>>0:this.high)<<BigInt(32)|e}),e.default=n})}),Nr=N(e=>{"use strict";var t=e;t.asPromise=wr(),t.base64=Tr(),t.EventEmitter=Er(),t.float=Dr(),t.inquire=Or(),t.utf8=kr(),t.pool=Ar(),t.LongBits=jr();function n(e){return e===`__proto__`||e===`prototype`||e===`constructor`}t.isUnsafeProperty=n,t.isNode=!!(typeof global<`u`&&global&&global.process&&global.process.versions&&global.process.versions.node),t.global=t.isNode&&global||typeof window<`u`&&window||typeof self<`u`&&self||e,t.emptyArray=Object.freeze?Object.freeze([]):[],t.emptyObject=Object.freeze?Object.freeze({}):{},t.isInteger=Number.isInteger||function(e){return typeof e==`number`&&isFinite(e)&&Math.floor(e)===e},t.isString=function(e){return typeof e==`string`||e instanceof String},t.isObject=function(e){return e&&typeof e==`object`},t.isset=t.isSet=function(e,t){var n=e[t];return n!=null&&Object.hasOwnProperty.call(e,t)?typeof n!=`object`||(Array.isArray(n)?n.length:Object.keys(n).length)>0:!1},t.Buffer=(function(){try{var e=t.global.Buffer;return e.prototype.utf8Write?e:null}catch{return null}})(),t._Buffer_from=null,t._Buffer_allocUnsafe=null,t.newBuffer=function(e){return typeof e==`number`?t.Buffer?t._Buffer_allocUnsafe(e):new t.Array(e):t.Buffer?t._Buffer_from(e):typeof Uint8Array>`u`?e:new Uint8Array(e)},t.Array=typeof Uint8Array<`u`?Uint8Array:Array,t.Long=t.global.dcodeIO&&t.global.dcodeIO.Long||t.global.Long||(function(){try{var e=Mr();return e&&e.isLong?e:null}catch{return null}})(),t.key2Re=/^true|false|0|1$/,t.key32Re=/^-?(?:0|[1-9][0-9]*)$/,t.key64Re=/^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/,t.longToHash=function(e){return e?t.LongBits.from(e).toHash():t.LongBits.zeroHash},t.longFromHash=function(e,n){var r=t.LongBits.fromHash(e);return t.Long?t.Long.fromBits(r.lo,r.hi,n):r.toNumber(!!n)};function r(e){var t=typeof arguments[arguments.length-1]==`boolean`,r=t?arguments.length-1:arguments.length;t&&=arguments[arguments.length-1];for(var i=1;i<r;++i){var a=arguments[i];if(a)for(var o=Object.keys(a),s=0;s<o.length;++s)n(o[s])||e[o[s]]!==void 0&&t||(e[o[s]]=a[o[s]])}return e}t.merge=r,t.nestingLimit=32,t.recursionLimit=100,t.makeProp=function(e,t){Object.defineProperty(e,t,{enumerable:!0,configurable:!0,writable:!0})},t.lcFirst=function(e){return e.charAt(0).toLowerCase()+e.substring(1)};function i(e){function t(e,n){if(!(this instanceof t))return new t(e,n);Object.defineProperty(this,"message",{get:function(){return e}}),Error.captureStackTrace?Error.captureStackTrace(this,t):Object.defineProperty(this,"stack",{value:(/* @__PURE__ */ Error()).stack||``}),n&&r(this,n)}return t.prototype=Object.create(Error.prototype,{constructor:{value:t,writable:!0,enumerable:!1,configurable:!0},name:{get:function(){return e},set:void 0,enumerable:!1,configurable:!0},toString:{value:function(){return this.name+`: `+this.message},writable:!0,enumerable:!1,configurable:!0}}),t}t.newError=i,t.ProtocolError=i(`ProtocolError`),t.oneOfGetter=function(e){for(var t={},n=0;n<e.length;++n)t[e[n]]=1;return function(){for(var e=Object.keys(this),n=e.length-1;n>-1;--n)if(t[e[n]]===1&&this[e[n]]!==void 0&&this[e[n]]!==null)return e[n]}},t.oneOfSetter=function(e){return function(t){for(var n=0;n<e.length;++n)e[n]!==t&&delete this[e[n]]}},t.toJSONOptions={longs:String,enums:String,bytes:String,json:!0},t._configure=function(){var e=t.Buffer;e?(t._Buffer_from=e.from!==Uint8Array.from&&e.from||function(t,n){return new e(t,n)},t._Buffer_allocUnsafe=e.allocUnsafe||function(t){return new e(t)}):t._Buffer_from=t._Buffer_allocUnsafe=null}}),R=N((e,t)=>{"use strict";t.exports=u;var n=Nr(),r,i=n.LongBits,a=n.base64,o=n.utf8;function s(e,t,n){this.fn=e,this.len=t,this.next=void 0,this.val=n}function c(){}function l(e){this.head=e.head,this.tail=e.tail,this.len=e.len,this.next=e.states}function u(){this.len=0,this.head=new s(c,0,0),this.tail=this.head,this.states=null}var d=function(){return n.Buffer?function(){return(u.create=function(){return new r})()}:function(){return new u}};u.create=d(),u.alloc=function(e){return new n.Array(e)},n.Array!==Array&&(u.alloc=n.pool(u.alloc,n.Array.prototype.subarray)),u.prototype._push=function(e,t,n){return this.tail=this.tail.next=new s(e,t,n),this.len+=t,this};function f(e,t,n){t[n]=e&255}function p(e,t,n){for(;e>127;)t[n++]=e&127|128,e>>>=7;t[n]=e}function m(e,t){this.len=e,this.next=void 0,this.val=t}m.prototype=Object.create(s.prototype),m.prototype.fn=p,u.prototype.uint32=function(e){return this.len+=(this.tail=this.tail.next=new m((e>>>=0)<128?1:e<16384?2:e<2097152?3:e<268435456?4:5,e)).len,this},u.prototype.int32=function(e){return(e|=0)<0?this._push(h,10,i.fromNumber(e)):this.uint32(e)},u.prototype.sint32=function(e){return this.uint32((e<<1^e>>31)>>>0)};function h(e,t,n){for(var r=e.lo,i=e.hi;i;)t[n++]=r&127|128,r=(r>>>7|i<<25)>>>0,i>>>=7;for(;r>127;)t[n++]=r&127|128,r>>>=7;t[n++]=r}u.prototype.uint64=function(e){var t=i.from(e);return this._push(h,t.length(),t)},u.prototype.int64=u.prototype.uint64,u.prototype.sint64=function(e){var t=i.from(e).zzEncode();return this._push(h,t.length(),t)},u.prototype.bool=function(e){return this._push(f,1,+!!e)};function g(e,t,n){t[n]=e&255,t[n+1]=e>>>8&255,t[n+2]=e>>>16&255,t[n+3]=e>>>24}u.prototype.fixed32=function(e){return this._push(g,4,e>>>0)},u.prototype.sfixed32=u.prototype.fixed32,u.prototype.fixed64=function(e){var t=i.from(e);return this._push(g,4,t.lo)._push(g,4,t.hi)},u.prototype.sfixed64=u.prototype.fixed64,u.prototype.float=function(e){return this._push(n.float.writeFloatLE,4,e)},u.prototype.double=function(e){return this._push(n.float.writeDoubleLE,8,e)};var _=n.Array.prototype.set?function(e,t,n){t.set(e,n)}:function(e,t,n){for(var r=0;r<e.length;++r)t[n+r]=e[r]};u.prototype.bytes=function(e){var t=e.length>>>0;if(!t)return this._push(f,1,0);if(n.isString(e)){var r=u.alloc(t=a.length(e));a.decode(e,r,0),e=r}return this.uint32(t)._push(_,t,e)},u.prototype.string=function(e){var t=o.length(e);return t?this.uint32(t)._push(o.write,t,e):this._push(f,1,0)},u.prototype.fork=function(){return this.states=new l(this),this.head=this.tail=new s(c,0,0),this.len=0,this},u.prototype.reset=function(){return this.states?(this.head=this.states.head,this.tail=this.states.tail,this.len=this.states.len,this.states=this.states.next):(this.head=this.tail=new s(c,0,0),this.len=0),this},u.prototype.ldelim=function(){var e=this.head,t=this.tail,n=this.len;return this.reset().uint32(n),n&&(this.tail.next=e.next,this.tail=t,this.len+=n),this},u.prototype.finish=function(){for(var e=this.head.next,t=this.constructor.alloc(this.len),n=0;e;)e.fn(e.val,t,n),n+=e.len,e=e.next;return t},u._configure=function(e){r=e,u.create=d(),r._configure()}}),Pr=N((e,t)=>{"use strict";t.exports=i;var n=R();(i.prototype=Object.create(n.prototype)).constructor=i;var r=Nr();function i(){n.call(this)}i._configure=function(){i.alloc=r._Buffer_allocUnsafe,i.writeBytesBuffer=r.Buffer&&r.Buffer.prototype instanceof Uint8Array&&r.Buffer.prototype.set.name===`set`?function(e,t,n){t.set(e,n)}:function(e,t,n){if(e.copy)e.copy(t,n,0,e.length);else for(var r=0;r<e.length;)t[n++]=e[r++]}},i.prototype.bytes=function(e){r.isString(e)&&(e=r._Buffer_from(e,`base64`));var t=e.length>>>0;return this.uint32(t),t&&this._push(i.writeBytesBuffer,t,e),this};function a(e,t,n){e.length<40?r.utf8.write(e,t,n):t.utf8Write?t.utf8Write(e,n):t.write(e,n)}i.prototype.string=function(e){var t=r.Buffer.byteLength(e);return this.uint32(t),t&&this._push(a,t,e),this},i._configure()}),Fr=N((e,t)=>{"use strict";t.exports=s;var n=Nr(),r,i=n.LongBits,a=n.utf8;function o(e,t){return RangeError(`index out of range: `+e.pos+` + `+(t||1)+` > `+e.len)}function s(e){this.buf=e,this.pos=0,this.len=e.length}var c=typeof Uint8Array<`u`?function(e){if(e instanceof Uint8Array||Array.isArray(e))return new s(e);throw Error(`illegal buffer`)}:function(e){if(Array.isArray(e))return new s(e);throw Error(`illegal buffer`)},l=function(){return n.Buffer?function(e){return(s.create=function(e){return n.Buffer.isBuffer(e)?new r(e):c(e)})(e)}:c};s.create=l(),s.prototype._slice=n.Array.prototype.subarray||n.Array.prototype.slice,s.prototype.uint32=(function(){var e=4294967295;return function(){if(e=(this.buf[this.pos]&127)>>>0,this.buf[this.pos++]<128||(e=(e|(this.buf[this.pos]&127)<<7)>>>0,this.buf[this.pos++]<128)||(e=(e|(this.buf[this.pos]&127)<<14)>>>0,this.buf[this.pos++]<128)||(e=(e|(this.buf[this.pos]&127)<<21)>>>0,this.buf[this.pos++]<128)||(e=(e|(this.buf[this.pos]&15)<<28)>>>0,this.buf[this.pos++]<128))return e;if((this.pos+=5)>this.len)throw this.pos=this.len,o(this,10);return e}})(),s.prototype.int32=function(){return this.uint32()|0},s.prototype.sint32=function(){var e=this.uint32();return e>>>1^-(e&1)};function u(){var e=new i(0,0),t=0;if(this.len-this.pos>4){for(;t<4;++t)if(e.lo=(e.lo|(this.buf[this.pos]&127)<<t*7)>>>0,this.buf[this.pos++]<128)return e;if(e.lo=(e.lo|(this.buf[this.pos]&127)<<28)>>>0,e.hi=(e.hi|(this.buf[this.pos]&127)>>4)>>>0,this.buf[this.pos++]<128)return e;t=0}else{for(;t<3;++t){if(this.pos>=this.len)throw o(this);if(e.lo=(e.lo|(this.buf[this.pos]&127)<<t*7)>>>0,this.buf[this.pos++]<128)return e}return e.lo=(e.lo|(this.buf[this.pos++]&127)<<t*7)>>>0,e}if(this.len-this.pos>4){for(;t<5;++t)if(e.hi=(e.hi|(this.buf[this.pos]&127)<<t*7+3)>>>0,this.buf[this.pos++]<128)return e}else for(;t<5;++t){if(this.pos>=this.len)throw o(this);if(e.hi=(e.hi|(this.buf[this.pos]&127)<<t*7+3)>>>0,this.buf[this.pos++]<128)return e}throw Error(`invalid varint encoding`)}s.prototype.bool=function(){return this.uint32()!==0};function d(e,t){return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0}s.prototype.fixed32=function(){if(this.pos+4>this.len)throw o(this,4);return d(this.buf,this.pos+=4)},s.prototype.sfixed32=function(){if(this.pos+4>this.len)throw o(this,4);return d(this.buf,this.pos+=4)|0};function f(){if(this.pos+8>this.len)throw o(this,8);return new i(d(this.buf,this.pos+=4),d(this.buf,this.pos+=4))}s.prototype.float=function(){if(this.pos+4>this.len)throw o(this,4);var e=n.float.readFloatLE(this.buf,this.pos);return this.pos+=4,e},s.prototype.double=function(){if(this.pos+8>this.len)throw o(this,4);var e=n.float.readDoubleLE(this.buf,this.pos);return this.pos+=8,e},s.prototype.bytes=function(){var e=this.uint32(),t=this.pos,r=this.pos+e;if(r>this.len)throw o(this,e);if(this.pos+=e,Array.isArray(this.buf))return this.buf.slice(t,r);if(t===r){var i=n.Buffer;return i?i.alloc(0):new this.buf.constructor(0)}return this._slice.call(this.buf,t,r)},s.prototype.string=function(){var e=this.bytes();return a.read(e,0,e.length)},s.prototype.skip=function(e){if(typeof e==`number`){if(this.pos+e>this.len)throw o(this,e);this.pos+=e}else do if(this.pos>=this.len)throw o(this);while(this.buf[this.pos++]&128);return this},s.recursionLimit=n.recursionLimit,s.prototype.skipType=function(e,t){if(t===void 0&&(t=0),t>s.recursionLimit)throw Error(`maximum nesting depth exceeded`);switch(e){case 0:this.skip();break;case 1:this.skip(8);break;case 2:this.skip(this.uint32());break;case 3:for(;(e=this.uint32()&7)!=4;)this.skipType(e,t+1);break;case 5:this.skip(4);break;default:throw Error(`invalid wire type `+e+` at offset `+this.pos)}return this},s._configure=function(e){r=e,s.create=l(),r._configure();var t=n.Long?`toLong`:`toNumber`;n.merge(s.prototype,{int64:function(){return u.call(this)[t](!1)},uint64:function(){return u.call(this)[t](!0)},sint64:function(){return u.call(this).zzDecode()[t](!1)},fixed64:function(){return f.call(this)[t](!0)},sfixed64:function(){return f.call(this)[t](!1)}})}}),z=N((e,t)=>{"use strict";t.exports=i;var n=Fr();(i.prototype=Object.create(n.prototype)).constructor=i;var r=Nr();function i(e){n.call(this,e)}i._configure=function(){r.Buffer&&(i.prototype._slice=r.Buffer.prototype.slice)},i.prototype.string=function(){var e=this.uint32();return this.buf.utf8Slice?this.buf.utf8Slice(this.pos,this.pos=Math.min(this.pos+e,this.len)):this.buf.toString(`utf-8`,this.pos,this.pos=Math.min(this.pos+e,this.len))},i._configure()}),Ir=N((e,t)=>{"use strict";t.exports=r;var n=Nr();(r.prototype=Object.create(n.EventEmitter.prototype)).constructor=r;function r(e,t,r){if(typeof e!=`function`)throw TypeError(`rpcImpl must be a function`);n.EventEmitter.call(this),this.rpcImpl=e,this.requestDelimited=!!t,this.responseDelimited=!!r}r.prototype.rpcCall=function e(t,r,i,a,o){if(!a)throw TypeError(`request must be specified`);var s=this;if(!o)return n.asPromise(e,s,t,r,i,a);if(!s.rpcImpl)setTimeout(function(){o(Error(`already ended`))},0);else try{return s.rpcImpl(t,r[s.requestDelimited?`encodeDelimited`:`encode`](a).finish(),function(e,n){if(e)return s.emit(`error`,e,t),o(e);if(n===null)s.end(!0);else{if(!(n instanceof i))try{n=i[s.responseDelimited?`decodeDelimited`:`decode`](n)}catch(e){return s.emit(`error`,e,t),o(e)}return s.emit(`data`,n,t),o(null,n)}})}catch(e){s.emit(`error`,e,t),setTimeout(function(){o(e)},0);return}},r.prototype.end=function(e){return this.rpcImpl&&(e||this.rpcImpl(null,null,null),this.rpcImpl=null,this.emit(`end`).off()),this}}),B=N(e=>{"use strict";var t=e;t.Service=Ir()}),Lr=N((e,t)=>{"use strict";t.exports=Object.create(null)}),Rr=N(e=>{"use strict";var t=e;t.build=`minimal`,t.Writer=R(),t.BufferWriter=Pr(),t.Reader=Fr(),t.BufferReader=z(),t.util=Nr(),t.rpc=B(),t.roots=Lr(),t.configure=n;function n(){t.util._configure(),t.Writer._configure(t.BufferWriter),t.Reader._configure(t.BufferReader)}n()}),zr=N((e,t)=>{"use strict";t.exports=Rr()}),Br=N((e,t)=>{"use strict";var n=zr(),r=n.Reader,i=n.Writer,a=n.util,o=n.roots.default||(n.roots.default={});o.onnx=(function(){var e={};return e.Version=(function(){var e={},t=Object.create(e);return t[e[0]=`_START_VERSION`]=0,t[e[1]=`IR_VERSION_2017_10_10`]=1,t[e[2]=`IR_VERSION_2017_10_30`]=2,t[e[3]=`IR_VERSION_2017_11_3`]=3,t[e[4]=`IR_VERSION_2019_1_22`]=4,t[e[5]=`IR_VERSION_2019_3_18`]=5,t[e[6]=`IR_VERSION_2019_9_19`]=6,t[e[7]=`IR_VERSION_2020_5_8`]=7,t[e[8]=`IR_VERSION_2021_7_30`]=8,t[e[9]=`IR_VERSION`]=9,t})(),e.AttributeProto=(function(){function e(e){if(this.floats=[],this.ints=[],this.strings=[],this.tensors=[],this.graphs=[],this.sparseTensors=[],this.typeProtos=[],e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.name=``,e.prototype.refAttrName=``,e.prototype.docString=``,e.prototype.type=0,e.prototype.f=0,e.prototype.i=a.Long?a.Long.fromBits(0,0,!1):0,e.prototype.s=a.newBuffer([]),e.prototype.t=null,e.prototype.g=null,e.prototype.sparseTensor=null,e.prototype.tp=null,e.prototype.floats=a.emptyArray,e.prototype.ints=a.emptyArray,e.prototype.strings=a.emptyArray,e.prototype.tensors=a.emptyArray,e.prototype.graphs=a.emptyArray,e.prototype.sparseTensors=a.emptyArray,e.prototype.typeProtos=a.emptyArray,e.create=function(t){return new e(t)},e.encode=function(e,t){if(t||=i.create(),e.name!=null&&Object.hasOwnProperty.call(e,`name`)&&t.uint32(10).string(e.name),e.f!=null&&Object.hasOwnProperty.call(e,`f`)&&t.uint32(21).float(e.f),e.i!=null&&Object.hasOwnProperty.call(e,`i`)&&t.uint32(24).int64(e.i),e.s!=null&&Object.hasOwnProperty.call(e,`s`)&&t.uint32(34).bytes(e.s),e.t!=null&&Object.hasOwnProperty.call(e,`t`)&&o.onnx.TensorProto.encode(e.t,t.uint32(42).fork()).ldelim(),e.g!=null&&Object.hasOwnProperty.call(e,`g`)&&o.onnx.GraphProto.encode(e.g,t.uint32(50).fork()).ldelim(),e.floats!=null&&e.floats.length){t.uint32(58).fork();for(var n=0;n<e.floats.length;++n)t.float(e.floats[n]);t.ldelim()}if(e.ints!=null&&e.ints.length){t.uint32(66).fork();for(var n=0;n<e.ints.length;++n)t.int64(e.ints[n]);t.ldelim()}if(e.strings!=null&&e.strings.length)for(var n=0;n<e.strings.length;++n)t.uint32(74).bytes(e.strings[n]);if(e.tensors!=null&&e.tensors.length)for(var n=0;n<e.tensors.length;++n)o.onnx.TensorProto.encode(e.tensors[n],t.uint32(82).fork()).ldelim();if(e.graphs!=null&&e.graphs.length)for(var n=0;n<e.graphs.length;++n)o.onnx.GraphProto.encode(e.graphs[n],t.uint32(90).fork()).ldelim();if(e.docString!=null&&Object.hasOwnProperty.call(e,`docString`)&&t.uint32(106).string(e.docString),e.tp!=null&&Object.hasOwnProperty.call(e,`tp`)&&o.onnx.TypeProto.encode(e.tp,t.uint32(114).fork()).ldelim(),e.typeProtos!=null&&e.typeProtos.length)for(var n=0;n<e.typeProtos.length;++n)o.onnx.TypeProto.encode(e.typeProtos[n],t.uint32(122).fork()).ldelim();if(e.type!=null&&Object.hasOwnProperty.call(e,`type`)&&t.uint32(160).int32(e.type),e.refAttrName!=null&&Object.hasOwnProperty.call(e,`refAttrName`)&&t.uint32(170).string(e.refAttrName),e.sparseTensor!=null&&Object.hasOwnProperty.call(e,`sparseTensor`)&&o.onnx.SparseTensorProto.encode(e.sparseTensor,t.uint32(178).fork()).ldelim(),e.sparseTensors!=null&&e.sparseTensors.length)for(var n=0;n<e.sparseTensors.length;++n)o.onnx.SparseTensorProto.encode(e.sparseTensors[n],t.uint32(186).fork()).ldelim();return t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.AttributeProto;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.name=e.string();break;case 21:i.refAttrName=e.string();break;case 13:i.docString=e.string();break;case 20:i.type=e.int32();break;case 2:i.f=e.float();break;case 3:i.i=e.int64();break;case 4:i.s=e.bytes();break;case 5:i.t=o.onnx.TensorProto.decode(e,e.uint32());break;case 6:i.g=o.onnx.GraphProto.decode(e,e.uint32());break;case 22:i.sparseTensor=o.onnx.SparseTensorProto.decode(e,e.uint32());break;case 14:i.tp=o.onnx.TypeProto.decode(e,e.uint32());break;case 7:if(i.floats&&i.floats.length||(i.floats=[]),(a&7)==2)for(var s=e.uint32()+e.pos;e.pos<s;)i.floats.push(e.float());else i.floats.push(e.float());break;case 8:if(i.ints&&i.ints.length||(i.ints=[]),(a&7)==2)for(var s=e.uint32()+e.pos;e.pos<s;)i.ints.push(e.int64());else i.ints.push(e.int64());break;case 9:i.strings&&i.strings.length||(i.strings=[]),i.strings.push(e.bytes());break;case 10:i.tensors&&i.tensors.length||(i.tensors=[]),i.tensors.push(o.onnx.TensorProto.decode(e,e.uint32()));break;case 11:i.graphs&&i.graphs.length||(i.graphs=[]),i.graphs.push(o.onnx.GraphProto.decode(e,e.uint32()));break;case 23:i.sparseTensors&&i.sparseTensors.length||(i.sparseTensors=[]),i.sparseTensors.push(o.onnx.SparseTensorProto.decode(e,e.uint32()));break;case 15:i.typeProtos&&i.typeProtos.length||(i.typeProtos=[]),i.typeProtos.push(o.onnx.TypeProto.decode(e,e.uint32()));break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.name!=null&&e.hasOwnProperty(`name`)&&!a.isString(e.name))return`name: string expected`;if(e.refAttrName!=null&&e.hasOwnProperty(`refAttrName`)&&!a.isString(e.refAttrName))return`refAttrName: string expected`;if(e.docString!=null&&e.hasOwnProperty(`docString`)&&!a.isString(e.docString))return`docString: string expected`;if(e.type!=null&&e.hasOwnProperty(`type`))switch(e.type){default:return`type: enum value expected`;case 0:case 1:case 2:case 3:case 4:case 5:case 11:case 13:case 6:case 7:case 8:case 9:case 10:case 12:case 14:}if(e.f!=null&&e.hasOwnProperty(`f`)&&typeof e.f!=`number`)return`f: number expected`;if(e.i!=null&&e.hasOwnProperty(`i`)&&!a.isInteger(e.i)&&!(e.i&&a.isInteger(e.i.low)&&a.isInteger(e.i.high)))return`i: integer|Long expected`;if(e.s!=null&&e.hasOwnProperty(`s`)&&!(e.s&&typeof e.s.length==`number`||a.isString(e.s)))return`s: buffer expected`;if(e.t!=null&&e.hasOwnProperty(`t`)){var t=o.onnx.TensorProto.verify(e.t);if(t)return`t.`+t}if(e.g!=null&&e.hasOwnProperty(`g`)){var t=o.onnx.GraphProto.verify(e.g);if(t)return`g.`+t}if(e.sparseTensor!=null&&e.hasOwnProperty(`sparseTensor`)){var t=o.onnx.SparseTensorProto.verify(e.sparseTensor);if(t)return`sparseTensor.`+t}if(e.tp!=null&&e.hasOwnProperty(`tp`)){var t=o.onnx.TypeProto.verify(e.tp);if(t)return`tp.`+t}if(e.floats!=null&&e.hasOwnProperty(`floats`)){if(!Array.isArray(e.floats))return`floats: array expected`;for(var n=0;n<e.floats.length;++n)if(typeof e.floats[n]!=`number`)return`floats: number[] expected`}if(e.ints!=null&&e.hasOwnProperty(`ints`)){if(!Array.isArray(e.ints))return`ints: array expected`;for(var n=0;n<e.ints.length;++n)if(!a.isInteger(e.ints[n])&&!(e.ints[n]&&a.isInteger(e.ints[n].low)&&a.isInteger(e.ints[n].high)))return`ints: integer|Long[] expected`}if(e.strings!=null&&e.hasOwnProperty(`strings`)){if(!Array.isArray(e.strings))return`strings: array expected`;for(var n=0;n<e.strings.length;++n)if(!(e.strings[n]&&typeof e.strings[n].length==`number`||a.isString(e.strings[n])))return`strings: buffer[] expected`}if(e.tensors!=null&&e.hasOwnProperty(`tensors`)){if(!Array.isArray(e.tensors))return`tensors: array expected`;for(var n=0;n<e.tensors.length;++n){var t=o.onnx.TensorProto.verify(e.tensors[n]);if(t)return`tensors.`+t}}if(e.graphs!=null&&e.hasOwnProperty(`graphs`)){if(!Array.isArray(e.graphs))return`graphs: array expected`;for(var n=0;n<e.graphs.length;++n){var t=o.onnx.GraphProto.verify(e.graphs[n]);if(t)return`graphs.`+t}}if(e.sparseTensors!=null&&e.hasOwnProperty(`sparseTensors`)){if(!Array.isArray(e.sparseTensors))return`sparseTensors: array expected`;for(var n=0;n<e.sparseTensors.length;++n){var t=o.onnx.SparseTensorProto.verify(e.sparseTensors[n]);if(t)return`sparseTensors.`+t}}if(e.typeProtos!=null&&e.hasOwnProperty(`typeProtos`)){if(!Array.isArray(e.typeProtos))return`typeProtos: array expected`;for(var n=0;n<e.typeProtos.length;++n){var t=o.onnx.TypeProto.verify(e.typeProtos[n]);if(t)return`typeProtos.`+t}}return null},e.fromObject=function(e){if(e instanceof o.onnx.AttributeProto)return e;var t=new o.onnx.AttributeProto;switch(e.name!=null&&(t.name=String(e.name)),e.refAttrName!=null&&(t.refAttrName=String(e.refAttrName)),e.docString!=null&&(t.docString=String(e.docString)),e.type){default:if(typeof e.type==`number`){t.type=e.type;break}break;case`UNDEFINED`:case 0:t.type=0;break;case`FLOAT`:case 1:t.type=1;break;case`INT`:case 2:t.type=2;break;case`STRING`:case 3:t.type=3;break;case`TENSOR`:case 4:t.type=4;break;case`GRAPH`:case 5:t.type=5;break;case`SPARSE_TENSOR`:case 11:t.type=11;break;case`TYPE_PROTO`:case 13:t.type=13;break;case`FLOATS`:case 6:t.type=6;break;case`INTS`:case 7:t.type=7;break;case`STRINGS`:case 8:t.type=8;break;case`TENSORS`:case 9:t.type=9;break;case`GRAPHS`:case 10:t.type=10;break;case`SPARSE_TENSORS`:case 12:t.type=12;break;case`TYPE_PROTOS`:case 14:t.type=14}if(e.f!=null&&(t.f=Number(e.f)),e.i!=null&&(a.Long?(t.i=a.Long.fromValue(e.i)).unsigned=!1:typeof e.i==`string`?t.i=parseInt(e.i,10):typeof e.i==`number`?t.i=e.i:typeof e.i==`object`&&(t.i=new a.LongBits(e.i.low>>>0,e.i.high>>>0).toNumber())),e.s!=null&&(typeof e.s==`string`?a.base64.decode(e.s,t.s=a.newBuffer(a.base64.length(e.s)),0):e.s.length>=0&&(t.s=e.s)),e.t!=null){if(typeof e.t!=`object`)throw TypeError(`.onnx.AttributeProto.t: object expected`);t.t=o.onnx.TensorProto.fromObject(e.t)}if(e.g!=null){if(typeof e.g!=`object`)throw TypeError(`.onnx.AttributeProto.g: object expected`);t.g=o.onnx.GraphProto.fromObject(e.g)}if(e.sparseTensor!=null){if(typeof e.sparseTensor!=`object`)throw TypeError(`.onnx.AttributeProto.sparseTensor: object expected`);t.sparseTensor=o.onnx.SparseTensorProto.fromObject(e.sparseTensor)}if(e.tp!=null){if(typeof e.tp!=`object`)throw TypeError(`.onnx.AttributeProto.tp: object expected`);t.tp=o.onnx.TypeProto.fromObject(e.tp)}if(e.floats){if(!Array.isArray(e.floats))throw TypeError(`.onnx.AttributeProto.floats: array expected`);t.floats=[];for(var n=0;n<e.floats.length;++n)t.floats[n]=Number(e.floats[n])}if(e.ints){if(!Array.isArray(e.ints))throw TypeError(`.onnx.AttributeProto.ints: array expected`);t.ints=[];for(var n=0;n<e.ints.length;++n)a.Long?(t.ints[n]=a.Long.fromValue(e.ints[n])).unsigned=!1:typeof e.ints[n]==`string`?t.ints[n]=parseInt(e.ints[n],10):typeof e.ints[n]==`number`?t.ints[n]=e.ints[n]:typeof e.ints[n]==`object`&&(t.ints[n]=new a.LongBits(e.ints[n].low>>>0,e.ints[n].high>>>0).toNumber())}if(e.strings){if(!Array.isArray(e.strings))throw TypeError(`.onnx.AttributeProto.strings: array expected`);t.strings=[];for(var n=0;n<e.strings.length;++n)typeof e.strings[n]==`string`?a.base64.decode(e.strings[n],t.strings[n]=a.newBuffer(a.base64.length(e.strings[n])),0):e.strings[n].length>=0&&(t.strings[n]=e.strings[n])}if(e.tensors){if(!Array.isArray(e.tensors))throw TypeError(`.onnx.AttributeProto.tensors: array expected`);t.tensors=[];for(var n=0;n<e.tensors.length;++n){if(typeof e.tensors[n]!=`object`)throw TypeError(`.onnx.AttributeProto.tensors: object expected`);t.tensors[n]=o.onnx.TensorProto.fromObject(e.tensors[n])}}if(e.graphs){if(!Array.isArray(e.graphs))throw TypeError(`.onnx.AttributeProto.graphs: array expected`);t.graphs=[];for(var n=0;n<e.graphs.length;++n){if(typeof e.graphs[n]!=`object`)throw TypeError(`.onnx.AttributeProto.graphs: object expected`);t.graphs[n]=o.onnx.GraphProto.fromObject(e.graphs[n])}}if(e.sparseTensors){if(!Array.isArray(e.sparseTensors))throw TypeError(`.onnx.AttributeProto.sparseTensors: array expected`);t.sparseTensors=[];for(var n=0;n<e.sparseTensors.length;++n){if(typeof e.sparseTensors[n]!=`object`)throw TypeError(`.onnx.AttributeProto.sparseTensors: object expected`);t.sparseTensors[n]=o.onnx.SparseTensorProto.fromObject(e.sparseTensors[n])}}if(e.typeProtos){if(!Array.isArray(e.typeProtos))throw TypeError(`.onnx.AttributeProto.typeProtos: array expected`);t.typeProtos=[];for(var n=0;n<e.typeProtos.length;++n){if(typeof e.typeProtos[n]!=`object`)throw TypeError(`.onnx.AttributeProto.typeProtos: object expected`);t.typeProtos[n]=o.onnx.TypeProto.fromObject(e.typeProtos[n])}}return t},e.toObject=function(e,t){t||={};var n={};if((t.arrays||t.defaults)&&(n.floats=[],n.ints=[],n.strings=[],n.tensors=[],n.graphs=[],n.typeProtos=[],n.sparseTensors=[]),t.defaults){if(n.name=``,n.f=0,a.Long){var r=new a.Long(0,0,!1);n.i=t.longs===String?r.toString():t.longs===Number?r.toNumber():r}else n.i=t.longs===String?`0`:0;t.bytes===String?n.s=``:(n.s=[],t.bytes!==Array&&(n.s=a.newBuffer(n.s))),n.t=null,n.g=null,n.docString=``,n.tp=null,n.type=t.enums===String?`UNDEFINED`:0,n.refAttrName=``,n.sparseTensor=null}if(e.name!=null&&e.hasOwnProperty(`name`)&&(n.name=e.name),e.f!=null&&e.hasOwnProperty(`f`)&&(n.f=t.json&&!isFinite(e.f)?String(e.f):e.f),e.i!=null&&e.hasOwnProperty(`i`)&&(n.i=typeof e.i==`number`?t.longs===String?String(e.i):e.i:t.longs===String?a.Long.prototype.toString.call(e.i):t.longs===Number?new a.LongBits(e.i.low>>>0,e.i.high>>>0).toNumber():e.i),e.s!=null&&e.hasOwnProperty(`s`)&&(n.s=t.bytes===String?a.base64.encode(e.s,0,e.s.length):t.bytes===Array?Array.prototype.slice.call(e.s):e.s),e.t!=null&&e.hasOwnProperty(`t`)&&(n.t=o.onnx.TensorProto.toObject(e.t,t)),e.g!=null&&e.hasOwnProperty(`g`)&&(n.g=o.onnx.GraphProto.toObject(e.g,t)),e.floats&&e.floats.length){n.floats=[];for(var i=0;i<e.floats.length;++i)n.floats[i]=t.json&&!isFinite(e.floats[i])?String(e.floats[i]):e.floats[i]}if(e.ints&&e.ints.length){n.ints=[];for(var i=0;i<e.ints.length;++i)typeof e.ints[i]==`number`?n.ints[i]=t.longs===String?String(e.ints[i]):e.ints[i]:n.ints[i]=t.longs===String?a.Long.prototype.toString.call(e.ints[i]):t.longs===Number?new a.LongBits(e.ints[i].low>>>0,e.ints[i].high>>>0).toNumber():e.ints[i]}if(e.strings&&e.strings.length){n.strings=[];for(var i=0;i<e.strings.length;++i)n.strings[i]=t.bytes===String?a.base64.encode(e.strings[i],0,e.strings[i].length):t.bytes===Array?Array.prototype.slice.call(e.strings[i]):e.strings[i]}if(e.tensors&&e.tensors.length){n.tensors=[];for(var i=0;i<e.tensors.length;++i)n.tensors[i]=o.onnx.TensorProto.toObject(e.tensors[i],t)}if(e.graphs&&e.graphs.length){n.graphs=[];for(var i=0;i<e.graphs.length;++i)n.graphs[i]=o.onnx.GraphProto.toObject(e.graphs[i],t)}if(e.docString!=null&&e.hasOwnProperty(`docString`)&&(n.docString=e.docString),e.tp!=null&&e.hasOwnProperty(`tp`)&&(n.tp=o.onnx.TypeProto.toObject(e.tp,t)),e.typeProtos&&e.typeProtos.length){n.typeProtos=[];for(var i=0;i<e.typeProtos.length;++i)n.typeProtos[i]=o.onnx.TypeProto.toObject(e.typeProtos[i],t)}if(e.type!=null&&e.hasOwnProperty(`type`)&&(n.type=t.enums===String?o.onnx.AttributeProto.AttributeType[e.type]===void 0?e.type:o.onnx.AttributeProto.AttributeType[e.type]:e.type),e.refAttrName!=null&&e.hasOwnProperty(`refAttrName`)&&(n.refAttrName=e.refAttrName),e.sparseTensor!=null&&e.hasOwnProperty(`sparseTensor`)&&(n.sparseTensor=o.onnx.SparseTensorProto.toObject(e.sparseTensor,t)),e.sparseTensors&&e.sparseTensors.length){n.sparseTensors=[];for(var i=0;i<e.sparseTensors.length;++i)n.sparseTensors[i]=o.onnx.SparseTensorProto.toObject(e.sparseTensors[i],t)}return n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.AttributeProto`},e.AttributeType=(function(){var e={},t=Object.create(e);return t[e[0]=`UNDEFINED`]=0,t[e[1]=`FLOAT`]=1,t[e[2]=`INT`]=2,t[e[3]=`STRING`]=3,t[e[4]=`TENSOR`]=4,t[e[5]=`GRAPH`]=5,t[e[11]=`SPARSE_TENSOR`]=11,t[e[13]=`TYPE_PROTO`]=13,t[e[6]=`FLOATS`]=6,t[e[7]=`INTS`]=7,t[e[8]=`STRINGS`]=8,t[e[9]=`TENSORS`]=9,t[e[10]=`GRAPHS`]=10,t[e[12]=`SPARSE_TENSORS`]=12,t[e[14]=`TYPE_PROTOS`]=14,t})(),e})(),e.ValueInfoProto=(function(){function e(e){if(e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.name=``,e.prototype.type=null,e.prototype.docString=``,e.create=function(t){return new e(t)},e.encode=function(e,t){return t||=i.create(),e.name!=null&&Object.hasOwnProperty.call(e,`name`)&&t.uint32(10).string(e.name),e.type!=null&&Object.hasOwnProperty.call(e,`type`)&&o.onnx.TypeProto.encode(e.type,t.uint32(18).fork()).ldelim(),e.docString!=null&&Object.hasOwnProperty.call(e,`docString`)&&t.uint32(26).string(e.docString),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.ValueInfoProto;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.name=e.string();break;case 2:i.type=o.onnx.TypeProto.decode(e,e.uint32());break;case 3:i.docString=e.string();break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.name!=null&&e.hasOwnProperty(`name`)&&!a.isString(e.name))return`name: string expected`;if(e.type!=null&&e.hasOwnProperty(`type`)){var t=o.onnx.TypeProto.verify(e.type);if(t)return`type.`+t}return e.docString!=null&&e.hasOwnProperty(`docString`)&&!a.isString(e.docString)?`docString: string expected`:null},e.fromObject=function(e){if(e instanceof o.onnx.ValueInfoProto)return e;var t=new o.onnx.ValueInfoProto;if(e.name!=null&&(t.name=String(e.name)),e.type!=null){if(typeof e.type!=`object`)throw TypeError(`.onnx.ValueInfoProto.type: object expected`);t.type=o.onnx.TypeProto.fromObject(e.type)}return e.docString!=null&&(t.docString=String(e.docString)),t},e.toObject=function(e,t){t||={};var n={};return t.defaults&&(n.name=``,n.type=null,n.docString=``),e.name!=null&&e.hasOwnProperty(`name`)&&(n.name=e.name),e.type!=null&&e.hasOwnProperty(`type`)&&(n.type=o.onnx.TypeProto.toObject(e.type,t)),e.docString!=null&&e.hasOwnProperty(`docString`)&&(n.docString=e.docString),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.ValueInfoProto`},e})(),e.NodeProto=(function(){function e(e){if(this.input=[],this.output=[],this.attribute=[],e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.input=a.emptyArray,e.prototype.output=a.emptyArray,e.prototype.name=``,e.prototype.opType=``,e.prototype.domain=``,e.prototype.attribute=a.emptyArray,e.prototype.docString=``,e.create=function(t){return new e(t)},e.encode=function(e,t){if(t||=i.create(),e.input!=null&&e.input.length)for(var n=0;n<e.input.length;++n)t.uint32(10).string(e.input[n]);if(e.output!=null&&e.output.length)for(var n=0;n<e.output.length;++n)t.uint32(18).string(e.output[n]);if(e.name!=null&&Object.hasOwnProperty.call(e,`name`)&&t.uint32(26).string(e.name),e.opType!=null&&Object.hasOwnProperty.call(e,`opType`)&&t.uint32(34).string(e.opType),e.attribute!=null&&e.attribute.length)for(var n=0;n<e.attribute.length;++n)o.onnx.AttributeProto.encode(e.attribute[n],t.uint32(42).fork()).ldelim();return e.docString!=null&&Object.hasOwnProperty.call(e,`docString`)&&t.uint32(50).string(e.docString),e.domain!=null&&Object.hasOwnProperty.call(e,`domain`)&&t.uint32(58).string(e.domain),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.NodeProto;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.input&&i.input.length||(i.input=[]),i.input.push(e.string());break;case 2:i.output&&i.output.length||(i.output=[]),i.output.push(e.string());break;case 3:i.name=e.string();break;case 4:i.opType=e.string();break;case 7:i.domain=e.string();break;case 5:i.attribute&&i.attribute.length||(i.attribute=[]),i.attribute.push(o.onnx.AttributeProto.decode(e,e.uint32()));break;case 6:i.docString=e.string();break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.input!=null&&e.hasOwnProperty(`input`)){if(!Array.isArray(e.input))return`input: array expected`;for(var t=0;t<e.input.length;++t)if(!a.isString(e.input[t]))return`input: string[] expected`}if(e.output!=null&&e.hasOwnProperty(`output`)){if(!Array.isArray(e.output))return`output: array expected`;for(var t=0;t<e.output.length;++t)if(!a.isString(e.output[t]))return`output: string[] expected`}if(e.name!=null&&e.hasOwnProperty(`name`)&&!a.isString(e.name))return`name: string expected`;if(e.opType!=null&&e.hasOwnProperty(`opType`)&&!a.isString(e.opType))return`opType: string expected`;if(e.domain!=null&&e.hasOwnProperty(`domain`)&&!a.isString(e.domain))return`domain: string expected`;if(e.attribute!=null&&e.hasOwnProperty(`attribute`)){if(!Array.isArray(e.attribute))return`attribute: array expected`;for(var t=0;t<e.attribute.length;++t){var n=o.onnx.AttributeProto.verify(e.attribute[t]);if(n)return`attribute.`+n}}return e.docString!=null&&e.hasOwnProperty(`docString`)&&!a.isString(e.docString)?`docString: string expected`:null},e.fromObject=function(e){if(e instanceof o.onnx.NodeProto)return e;var t=new o.onnx.NodeProto;if(e.input){if(!Array.isArray(e.input))throw TypeError(`.onnx.NodeProto.input: array expected`);t.input=[];for(var n=0;n<e.input.length;++n)t.input[n]=String(e.input[n])}if(e.output){if(!Array.isArray(e.output))throw TypeError(`.onnx.NodeProto.output: array expected`);t.output=[];for(var n=0;n<e.output.length;++n)t.output[n]=String(e.output[n])}if(e.name!=null&&(t.name=String(e.name)),e.opType!=null&&(t.opType=String(e.opType)),e.domain!=null&&(t.domain=String(e.domain)),e.attribute){if(!Array.isArray(e.attribute))throw TypeError(`.onnx.NodeProto.attribute: array expected`);t.attribute=[];for(var n=0;n<e.attribute.length;++n){if(typeof e.attribute[n]!=`object`)throw TypeError(`.onnx.NodeProto.attribute: object expected`);t.attribute[n]=o.onnx.AttributeProto.fromObject(e.attribute[n])}}return e.docString!=null&&(t.docString=String(e.docString)),t},e.toObject=function(e,t){t||={};var n={};if((t.arrays||t.defaults)&&(n.input=[],n.output=[],n.attribute=[]),t.defaults&&(n.name=``,n.opType=``,n.docString=``,n.domain=``),e.input&&e.input.length){n.input=[];for(var r=0;r<e.input.length;++r)n.input[r]=e.input[r]}if(e.output&&e.output.length){n.output=[];for(var r=0;r<e.output.length;++r)n.output[r]=e.output[r]}if(e.name!=null&&e.hasOwnProperty(`name`)&&(n.name=e.name),e.opType!=null&&e.hasOwnProperty(`opType`)&&(n.opType=e.opType),e.attribute&&e.attribute.length){n.attribute=[];for(var r=0;r<e.attribute.length;++r)n.attribute[r]=o.onnx.AttributeProto.toObject(e.attribute[r],t)}return e.docString!=null&&e.hasOwnProperty(`docString`)&&(n.docString=e.docString),e.domain!=null&&e.hasOwnProperty(`domain`)&&(n.domain=e.domain),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.NodeProto`},e})(),e.TrainingInfoProto=(function(){function e(e){if(this.initializationBinding=[],this.updateBinding=[],e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.initialization=null,e.prototype.algorithm=null,e.prototype.initializationBinding=a.emptyArray,e.prototype.updateBinding=a.emptyArray,e.create=function(t){return new e(t)},e.encode=function(e,t){if(t||=i.create(),e.initialization!=null&&Object.hasOwnProperty.call(e,`initialization`)&&o.onnx.GraphProto.encode(e.initialization,t.uint32(10).fork()).ldelim(),e.algorithm!=null&&Object.hasOwnProperty.call(e,`algorithm`)&&o.onnx.GraphProto.encode(e.algorithm,t.uint32(18).fork()).ldelim(),e.initializationBinding!=null&&e.initializationBinding.length)for(var n=0;n<e.initializationBinding.length;++n)o.onnx.StringStringEntryProto.encode(e.initializationBinding[n],t.uint32(26).fork()).ldelim();if(e.updateBinding!=null&&e.updateBinding.length)for(var n=0;n<e.updateBinding.length;++n)o.onnx.StringStringEntryProto.encode(e.updateBinding[n],t.uint32(34).fork()).ldelim();return t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.TrainingInfoProto;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.initialization=o.onnx.GraphProto.decode(e,e.uint32());break;case 2:i.algorithm=o.onnx.GraphProto.decode(e,e.uint32());break;case 3:i.initializationBinding&&i.initializationBinding.length||(i.initializationBinding=[]),i.initializationBinding.push(o.onnx.StringStringEntryProto.decode(e,e.uint32()));break;case 4:i.updateBinding&&i.updateBinding.length||(i.updateBinding=[]),i.updateBinding.push(o.onnx.StringStringEntryProto.decode(e,e.uint32()));break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.initialization!=null&&e.hasOwnProperty(`initialization`)){var t=o.onnx.GraphProto.verify(e.initialization);if(t)return`initialization.`+t}if(e.algorithm!=null&&e.hasOwnProperty(`algorithm`)){var t=o.onnx.GraphProto.verify(e.algorithm);if(t)return`algorithm.`+t}if(e.initializationBinding!=null&&e.hasOwnProperty(`initializationBinding`)){if(!Array.isArray(e.initializationBinding))return`initializationBinding: array expected`;for(var n=0;n<e.initializationBinding.length;++n){var t=o.onnx.StringStringEntryProto.verify(e.initializationBinding[n]);if(t)return`initializationBinding.`+t}}if(e.updateBinding!=null&&e.hasOwnProperty(`updateBinding`)){if(!Array.isArray(e.updateBinding))return`updateBinding: array expected`;for(var n=0;n<e.updateBinding.length;++n){var t=o.onnx.StringStringEntryProto.verify(e.updateBinding[n]);if(t)return`updateBinding.`+t}}return null},e.fromObject=function(e){if(e instanceof o.onnx.TrainingInfoProto)return e;var t=new o.onnx.TrainingInfoProto;if(e.initialization!=null){if(typeof e.initialization!=`object`)throw TypeError(`.onnx.TrainingInfoProto.initialization: object expected`);t.initialization=o.onnx.GraphProto.fromObject(e.initialization)}if(e.algorithm!=null){if(typeof e.algorithm!=`object`)throw TypeError(`.onnx.TrainingInfoProto.algorithm: object expected`);t.algorithm=o.onnx.GraphProto.fromObject(e.algorithm)}if(e.initializationBinding){if(!Array.isArray(e.initializationBinding))throw TypeError(`.onnx.TrainingInfoProto.initializationBinding: array expected`);t.initializationBinding=[];for(var n=0;n<e.initializationBinding.length;++n){if(typeof e.initializationBinding[n]!=`object`)throw TypeError(`.onnx.TrainingInfoProto.initializationBinding: object expected`);t.initializationBinding[n]=o.onnx.StringStringEntryProto.fromObject(e.initializationBinding[n])}}if(e.updateBinding){if(!Array.isArray(e.updateBinding))throw TypeError(`.onnx.TrainingInfoProto.updateBinding: array expected`);t.updateBinding=[];for(var n=0;n<e.updateBinding.length;++n){if(typeof e.updateBinding[n]!=`object`)throw TypeError(`.onnx.TrainingInfoProto.updateBinding: object expected`);t.updateBinding[n]=o.onnx.StringStringEntryProto.fromObject(e.updateBinding[n])}}return t},e.toObject=function(e,t){t||={};var n={};if((t.arrays||t.defaults)&&(n.initializationBinding=[],n.updateBinding=[]),t.defaults&&(n.initialization=null,n.algorithm=null),e.initialization!=null&&e.hasOwnProperty(`initialization`)&&(n.initialization=o.onnx.GraphProto.toObject(e.initialization,t)),e.algorithm!=null&&e.hasOwnProperty(`algorithm`)&&(n.algorithm=o.onnx.GraphProto.toObject(e.algorithm,t)),e.initializationBinding&&e.initializationBinding.length){n.initializationBinding=[];for(var r=0;r<e.initializationBinding.length;++r)n.initializationBinding[r]=o.onnx.StringStringEntryProto.toObject(e.initializationBinding[r],t)}if(e.updateBinding&&e.updateBinding.length){n.updateBinding=[];for(var r=0;r<e.updateBinding.length;++r)n.updateBinding[r]=o.onnx.StringStringEntryProto.toObject(e.updateBinding[r],t)}return n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.TrainingInfoProto`},e})(),e.ModelProto=(function(){function e(e){if(this.opsetImport=[],this.metadataProps=[],this.trainingInfo=[],this.functions=[],e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.irVersion=a.Long?a.Long.fromBits(0,0,!1):0,e.prototype.opsetImport=a.emptyArray,e.prototype.producerName=``,e.prototype.producerVersion=``,e.prototype.domain=``,e.prototype.modelVersion=a.Long?a.Long.fromBits(0,0,!1):0,e.prototype.docString=``,e.prototype.graph=null,e.prototype.metadataProps=a.emptyArray,e.prototype.trainingInfo=a.emptyArray,e.prototype.functions=a.emptyArray,e.create=function(t){return new e(t)},e.encode=function(e,t){if(t||=i.create(),e.irVersion!=null&&Object.hasOwnProperty.call(e,`irVersion`)&&t.uint32(8).int64(e.irVersion),e.producerName!=null&&Object.hasOwnProperty.call(e,`producerName`)&&t.uint32(18).string(e.producerName),e.producerVersion!=null&&Object.hasOwnProperty.call(e,`producerVersion`)&&t.uint32(26).string(e.producerVersion),e.domain!=null&&Object.hasOwnProperty.call(e,`domain`)&&t.uint32(34).string(e.domain),e.modelVersion!=null&&Object.hasOwnProperty.call(e,`modelVersion`)&&t.uint32(40).int64(e.modelVersion),e.docString!=null&&Object.hasOwnProperty.call(e,`docString`)&&t.uint32(50).string(e.docString),e.graph!=null&&Object.hasOwnProperty.call(e,`graph`)&&o.onnx.GraphProto.encode(e.graph,t.uint32(58).fork()).ldelim(),e.opsetImport!=null&&e.opsetImport.length)for(var n=0;n<e.opsetImport.length;++n)o.onnx.OperatorSetIdProto.encode(e.opsetImport[n],t.uint32(66).fork()).ldelim();if(e.metadataProps!=null&&e.metadataProps.length)for(var n=0;n<e.metadataProps.length;++n)o.onnx.StringStringEntryProto.encode(e.metadataProps[n],t.uint32(114).fork()).ldelim();if(e.trainingInfo!=null&&e.trainingInfo.length)for(var n=0;n<e.trainingInfo.length;++n)o.onnx.TrainingInfoProto.encode(e.trainingInfo[n],t.uint32(162).fork()).ldelim();if(e.functions!=null&&e.functions.length)for(var n=0;n<e.functions.length;++n)o.onnx.FunctionProto.encode(e.functions[n],t.uint32(202).fork()).ldelim();return t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.ModelProto;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.irVersion=e.int64();break;case 8:i.opsetImport&&i.opsetImport.length||(i.opsetImport=[]),i.opsetImport.push(o.onnx.OperatorSetIdProto.decode(e,e.uint32()));break;case 2:i.producerName=e.string();break;case 3:i.producerVersion=e.string();break;case 4:i.domain=e.string();break;case 5:i.modelVersion=e.int64();break;case 6:i.docString=e.string();break;case 7:i.graph=o.onnx.GraphProto.decode(e,e.uint32());break;case 14:i.metadataProps&&i.metadataProps.length||(i.metadataProps=[]),i.metadataProps.push(o.onnx.StringStringEntryProto.decode(e,e.uint32()));break;case 20:i.trainingInfo&&i.trainingInfo.length||(i.trainingInfo=[]),i.trainingInfo.push(o.onnx.TrainingInfoProto.decode(e,e.uint32()));break;case 25:i.functions&&i.functions.length||(i.functions=[]),i.functions.push(o.onnx.FunctionProto.decode(e,e.uint32()));break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.irVersion!=null&&e.hasOwnProperty(`irVersion`)&&!a.isInteger(e.irVersion)&&!(e.irVersion&&a.isInteger(e.irVersion.low)&&a.isInteger(e.irVersion.high)))return`irVersion: integer|Long expected`;if(e.opsetImport!=null&&e.hasOwnProperty(`opsetImport`)){if(!Array.isArray(e.opsetImport))return`opsetImport: array expected`;for(var t=0;t<e.opsetImport.length;++t){var n=o.onnx.OperatorSetIdProto.verify(e.opsetImport[t]);if(n)return`opsetImport.`+n}}if(e.producerName!=null&&e.hasOwnProperty(`producerName`)&&!a.isString(e.producerName))return`producerName: string expected`;if(e.producerVersion!=null&&e.hasOwnProperty(`producerVersion`)&&!a.isString(e.producerVersion))return`producerVersion: string expected`;if(e.domain!=null&&e.hasOwnProperty(`domain`)&&!a.isString(e.domain))return`domain: string expected`;if(e.modelVersion!=null&&e.hasOwnProperty(`modelVersion`)&&!a.isInteger(e.modelVersion)&&!(e.modelVersion&&a.isInteger(e.modelVersion.low)&&a.isInteger(e.modelVersion.high)))return`modelVersion: integer|Long expected`;if(e.docString!=null&&e.hasOwnProperty(`docString`)&&!a.isString(e.docString))return`docString: string expected`;if(e.graph!=null&&e.hasOwnProperty(`graph`)){var n=o.onnx.GraphProto.verify(e.graph);if(n)return`graph.`+n}if(e.metadataProps!=null&&e.hasOwnProperty(`metadataProps`)){if(!Array.isArray(e.metadataProps))return`metadataProps: array expected`;for(var t=0;t<e.metadataProps.length;++t){var n=o.onnx.StringStringEntryProto.verify(e.metadataProps[t]);if(n)return`metadataProps.`+n}}if(e.trainingInfo!=null&&e.hasOwnProperty(`trainingInfo`)){if(!Array.isArray(e.trainingInfo))return`trainingInfo: array expected`;for(var t=0;t<e.trainingInfo.length;++t){var n=o.onnx.TrainingInfoProto.verify(e.trainingInfo[t]);if(n)return`trainingInfo.`+n}}if(e.functions!=null&&e.hasOwnProperty(`functions`)){if(!Array.isArray(e.functions))return`functions: array expected`;for(var t=0;t<e.functions.length;++t){var n=o.onnx.FunctionProto.verify(e.functions[t]);if(n)return`functions.`+n}}return null},e.fromObject=function(e){if(e instanceof o.onnx.ModelProto)return e;var t=new o.onnx.ModelProto;if(e.irVersion!=null&&(a.Long?(t.irVersion=a.Long.fromValue(e.irVersion)).unsigned=!1:typeof e.irVersion==`string`?t.irVersion=parseInt(e.irVersion,10):typeof e.irVersion==`number`?t.irVersion=e.irVersion:typeof e.irVersion==`object`&&(t.irVersion=new a.LongBits(e.irVersion.low>>>0,e.irVersion.high>>>0).toNumber())),e.opsetImport){if(!Array.isArray(e.opsetImport))throw TypeError(`.onnx.ModelProto.opsetImport: array expected`);t.opsetImport=[];for(var n=0;n<e.opsetImport.length;++n){if(typeof e.opsetImport[n]!=`object`)throw TypeError(`.onnx.ModelProto.opsetImport: object expected`);t.opsetImport[n]=o.onnx.OperatorSetIdProto.fromObject(e.opsetImport[n])}}if(e.producerName!=null&&(t.producerName=String(e.producerName)),e.producerVersion!=null&&(t.producerVersion=String(e.producerVersion)),e.domain!=null&&(t.domain=String(e.domain)),e.modelVersion!=null&&(a.Long?(t.modelVersion=a.Long.fromValue(e.modelVersion)).unsigned=!1:typeof e.modelVersion==`string`?t.modelVersion=parseInt(e.modelVersion,10):typeof e.modelVersion==`number`?t.modelVersion=e.modelVersion:typeof e.modelVersion==`object`&&(t.modelVersion=new a.LongBits(e.modelVersion.low>>>0,e.modelVersion.high>>>0).toNumber())),e.docString!=null&&(t.docString=String(e.docString)),e.graph!=null){if(typeof e.graph!=`object`)throw TypeError(`.onnx.ModelProto.graph: object expected`);t.graph=o.onnx.GraphProto.fromObject(e.graph)}if(e.metadataProps){if(!Array.isArray(e.metadataProps))throw TypeError(`.onnx.ModelProto.metadataProps: array expected`);t.metadataProps=[];for(var n=0;n<e.metadataProps.length;++n){if(typeof e.metadataProps[n]!=`object`)throw TypeError(`.onnx.ModelProto.metadataProps: object expected`);t.metadataProps[n]=o.onnx.StringStringEntryProto.fromObject(e.metadataProps[n])}}if(e.trainingInfo){if(!Array.isArray(e.trainingInfo))throw TypeError(`.onnx.ModelProto.trainingInfo: array expected`);t.trainingInfo=[];for(var n=0;n<e.trainingInfo.length;++n){if(typeof e.trainingInfo[n]!=`object`)throw TypeError(`.onnx.ModelProto.trainingInfo: object expected`);t.trainingInfo[n]=o.onnx.TrainingInfoProto.fromObject(e.trainingInfo[n])}}if(e.functions){if(!Array.isArray(e.functions))throw TypeError(`.onnx.ModelProto.functions: array expected`);t.functions=[];for(var n=0;n<e.functions.length;++n){if(typeof e.functions[n]!=`object`)throw TypeError(`.onnx.ModelProto.functions: object expected`);t.functions[n]=o.onnx.FunctionProto.fromObject(e.functions[n])}}return t},e.toObject=function(e,t){t||={};var n={};if((t.arrays||t.defaults)&&(n.opsetImport=[],n.metadataProps=[],n.trainingInfo=[],n.functions=[]),t.defaults){if(a.Long){var r=new a.Long(0,0,!1);n.irVersion=t.longs===String?r.toString():t.longs===Number?r.toNumber():r}else n.irVersion=t.longs===String?`0`:0;if(n.producerName=``,n.producerVersion=``,n.domain=``,a.Long){var r=new a.Long(0,0,!1);n.modelVersion=t.longs===String?r.toString():t.longs===Number?r.toNumber():r}else n.modelVersion=t.longs===String?`0`:0;n.docString=``,n.graph=null}if(e.irVersion!=null&&e.hasOwnProperty(`irVersion`)&&(n.irVersion=typeof e.irVersion==`number`?t.longs===String?String(e.irVersion):e.irVersion:t.longs===String?a.Long.prototype.toString.call(e.irVersion):t.longs===Number?new a.LongBits(e.irVersion.low>>>0,e.irVersion.high>>>0).toNumber():e.irVersion),e.producerName!=null&&e.hasOwnProperty(`producerName`)&&(n.producerName=e.producerName),e.producerVersion!=null&&e.hasOwnProperty(`producerVersion`)&&(n.producerVersion=e.producerVersion),e.domain!=null&&e.hasOwnProperty(`domain`)&&(n.domain=e.domain),e.modelVersion!=null&&e.hasOwnProperty(`modelVersion`)&&(n.modelVersion=typeof e.modelVersion==`number`?t.longs===String?String(e.modelVersion):e.modelVersion:t.longs===String?a.Long.prototype.toString.call(e.modelVersion):t.longs===Number?new a.LongBits(e.modelVersion.low>>>0,e.modelVersion.high>>>0).toNumber():e.modelVersion),e.docString!=null&&e.hasOwnProperty(`docString`)&&(n.docString=e.docString),e.graph!=null&&e.hasOwnProperty(`graph`)&&(n.graph=o.onnx.GraphProto.toObject(e.graph,t)),e.opsetImport&&e.opsetImport.length){n.opsetImport=[];for(var i=0;i<e.opsetImport.length;++i)n.opsetImport[i]=o.onnx.OperatorSetIdProto.toObject(e.opsetImport[i],t)}if(e.metadataProps&&e.metadataProps.length){n.metadataProps=[];for(var i=0;i<e.metadataProps.length;++i)n.metadataProps[i]=o.onnx.StringStringEntryProto.toObject(e.metadataProps[i],t)}if(e.trainingInfo&&e.trainingInfo.length){n.trainingInfo=[];for(var i=0;i<e.trainingInfo.length;++i)n.trainingInfo[i]=o.onnx.TrainingInfoProto.toObject(e.trainingInfo[i],t)}if(e.functions&&e.functions.length){n.functions=[];for(var i=0;i<e.functions.length;++i)n.functions[i]=o.onnx.FunctionProto.toObject(e.functions[i],t)}return n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.ModelProto`},e})(),e.StringStringEntryProto=(function(){function e(e){if(e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.key=``,e.prototype.value=``,e.create=function(t){return new e(t)},e.encode=function(e,t){return t||=i.create(),e.key!=null&&Object.hasOwnProperty.call(e,`key`)&&t.uint32(10).string(e.key),e.value!=null&&Object.hasOwnProperty.call(e,`value`)&&t.uint32(18).string(e.value),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.StringStringEntryProto;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.key=e.string();break;case 2:i.value=e.string();break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){return typeof e!=`object`||!e?`object expected`:e.key!=null&&e.hasOwnProperty(`key`)&&!a.isString(e.key)?`key: string expected`:e.value!=null&&e.hasOwnProperty(`value`)&&!a.isString(e.value)?`value: string expected`:null},e.fromObject=function(e){if(e instanceof o.onnx.StringStringEntryProto)return e;var t=new o.onnx.StringStringEntryProto;return e.key!=null&&(t.key=String(e.key)),e.value!=null&&(t.value=String(e.value)),t},e.toObject=function(e,t){t||={};var n={};return t.defaults&&(n.key=``,n.value=``),e.key!=null&&e.hasOwnProperty(`key`)&&(n.key=e.key),e.value!=null&&e.hasOwnProperty(`value`)&&(n.value=e.value),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.StringStringEntryProto`},e})(),e.TensorAnnotation=(function(){function e(e){if(this.quantParameterTensorNames=[],e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.tensorName=``,e.prototype.quantParameterTensorNames=a.emptyArray,e.create=function(t){return new e(t)},e.encode=function(e,t){if(t||=i.create(),e.tensorName!=null&&Object.hasOwnProperty.call(e,`tensorName`)&&t.uint32(10).string(e.tensorName),e.quantParameterTensorNames!=null&&e.quantParameterTensorNames.length)for(var n=0;n<e.quantParameterTensorNames.length;++n)o.onnx.StringStringEntryProto.encode(e.quantParameterTensorNames[n],t.uint32(18).fork()).ldelim();return t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.TensorAnnotation;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.tensorName=e.string();break;case 2:i.quantParameterTensorNames&&i.quantParameterTensorNames.length||(i.quantParameterTensorNames=[]),i.quantParameterTensorNames.push(o.onnx.StringStringEntryProto.decode(e,e.uint32()));break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.tensorName!=null&&e.hasOwnProperty(`tensorName`)&&!a.isString(e.tensorName))return`tensorName: string expected`;if(e.quantParameterTensorNames!=null&&e.hasOwnProperty(`quantParameterTensorNames`)){if(!Array.isArray(e.quantParameterTensorNames))return`quantParameterTensorNames: array expected`;for(var t=0;t<e.quantParameterTensorNames.length;++t){var n=o.onnx.StringStringEntryProto.verify(e.quantParameterTensorNames[t]);if(n)return`quantParameterTensorNames.`+n}}return null},e.fromObject=function(e){if(e instanceof o.onnx.TensorAnnotation)return e;var t=new o.onnx.TensorAnnotation;if(e.tensorName!=null&&(t.tensorName=String(e.tensorName)),e.quantParameterTensorNames){if(!Array.isArray(e.quantParameterTensorNames))throw TypeError(`.onnx.TensorAnnotation.quantParameterTensorNames: array expected`);t.quantParameterTensorNames=[];for(var n=0;n<e.quantParameterTensorNames.length;++n){if(typeof e.quantParameterTensorNames[n]!=`object`)throw TypeError(`.onnx.TensorAnnotation.quantParameterTensorNames: object expected`);t.quantParameterTensorNames[n]=o.onnx.StringStringEntryProto.fromObject(e.quantParameterTensorNames[n])}}return t},e.toObject=function(e,t){t||={};var n={};if((t.arrays||t.defaults)&&(n.quantParameterTensorNames=[]),t.defaults&&(n.tensorName=``),e.tensorName!=null&&e.hasOwnProperty(`tensorName`)&&(n.tensorName=e.tensorName),e.quantParameterTensorNames&&e.quantParameterTensorNames.length){n.quantParameterTensorNames=[];for(var r=0;r<e.quantParameterTensorNames.length;++r)n.quantParameterTensorNames[r]=o.onnx.StringStringEntryProto.toObject(e.quantParameterTensorNames[r],t)}return n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.TensorAnnotation`},e})(),e.GraphProto=(function(){function e(e){if(this.node=[],this.initializer=[],this.sparseInitializer=[],this.input=[],this.output=[],this.valueInfo=[],this.quantizationAnnotation=[],e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.node=a.emptyArray,e.prototype.name=``,e.prototype.initializer=a.emptyArray,e.prototype.sparseInitializer=a.emptyArray,e.prototype.docString=``,e.prototype.input=a.emptyArray,e.prototype.output=a.emptyArray,e.prototype.valueInfo=a.emptyArray,e.prototype.quantizationAnnotation=a.emptyArray,e.create=function(t){return new e(t)},e.encode=function(e,t){if(t||=i.create(),e.node!=null&&e.node.length)for(var n=0;n<e.node.length;++n)o.onnx.NodeProto.encode(e.node[n],t.uint32(10).fork()).ldelim();if(e.name!=null&&Object.hasOwnProperty.call(e,`name`)&&t.uint32(18).string(e.name),e.initializer!=null&&e.initializer.length)for(var n=0;n<e.initializer.length;++n)o.onnx.TensorProto.encode(e.initializer[n],t.uint32(42).fork()).ldelim();if(e.docString!=null&&Object.hasOwnProperty.call(e,`docString`)&&t.uint32(82).string(e.docString),e.input!=null&&e.input.length)for(var n=0;n<e.input.length;++n)o.onnx.ValueInfoProto.encode(e.input[n],t.uint32(90).fork()).ldelim();if(e.output!=null&&e.output.length)for(var n=0;n<e.output.length;++n)o.onnx.ValueInfoProto.encode(e.output[n],t.uint32(98).fork()).ldelim();if(e.valueInfo!=null&&e.valueInfo.length)for(var n=0;n<e.valueInfo.length;++n)o.onnx.ValueInfoProto.encode(e.valueInfo[n],t.uint32(106).fork()).ldelim();if(e.quantizationAnnotation!=null&&e.quantizationAnnotation.length)for(var n=0;n<e.quantizationAnnotation.length;++n)o.onnx.TensorAnnotation.encode(e.quantizationAnnotation[n],t.uint32(114).fork()).ldelim();if(e.sparseInitializer!=null&&e.sparseInitializer.length)for(var n=0;n<e.sparseInitializer.length;++n)o.onnx.SparseTensorProto.encode(e.sparseInitializer[n],t.uint32(122).fork()).ldelim();return t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.GraphProto;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.node&&i.node.length||(i.node=[]),i.node.push(o.onnx.NodeProto.decode(e,e.uint32()));break;case 2:i.name=e.string();break;case 5:i.initializer&&i.initializer.length||(i.initializer=[]),i.initializer.push(o.onnx.TensorProto.decode(e,e.uint32()));break;case 15:i.sparseInitializer&&i.sparseInitializer.length||(i.sparseInitializer=[]),i.sparseInitializer.push(o.onnx.SparseTensorProto.decode(e,e.uint32()));break;case 10:i.docString=e.string();break;case 11:i.input&&i.input.length||(i.input=[]),i.input.push(o.onnx.ValueInfoProto.decode(e,e.uint32()));break;case 12:i.output&&i.output.length||(i.output=[]),i.output.push(o.onnx.ValueInfoProto.decode(e,e.uint32()));break;case 13:i.valueInfo&&i.valueInfo.length||(i.valueInfo=[]),i.valueInfo.push(o.onnx.ValueInfoProto.decode(e,e.uint32()));break;case 14:i.quantizationAnnotation&&i.quantizationAnnotation.length||(i.quantizationAnnotation=[]),i.quantizationAnnotation.push(o.onnx.TensorAnnotation.decode(e,e.uint32()));break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.node!=null&&e.hasOwnProperty(`node`)){if(!Array.isArray(e.node))return`node: array expected`;for(var t=0;t<e.node.length;++t){var n=o.onnx.NodeProto.verify(e.node[t]);if(n)return`node.`+n}}if(e.name!=null&&e.hasOwnProperty(`name`)&&!a.isString(e.name))return`name: string expected`;if(e.initializer!=null&&e.hasOwnProperty(`initializer`)){if(!Array.isArray(e.initializer))return`initializer: array expected`;for(var t=0;t<e.initializer.length;++t){var n=o.onnx.TensorProto.verify(e.initializer[t]);if(n)return`initializer.`+n}}if(e.sparseInitializer!=null&&e.hasOwnProperty(`sparseInitializer`)){if(!Array.isArray(e.sparseInitializer))return`sparseInitializer: array expected`;for(var t=0;t<e.sparseInitializer.length;++t){var n=o.onnx.SparseTensorProto.verify(e.sparseInitializer[t]);if(n)return`sparseInitializer.`+n}}if(e.docString!=null&&e.hasOwnProperty(`docString`)&&!a.isString(e.docString))return`docString: string expected`;if(e.input!=null&&e.hasOwnProperty(`input`)){if(!Array.isArray(e.input))return`input: array expected`;for(var t=0;t<e.input.length;++t){var n=o.onnx.ValueInfoProto.verify(e.input[t]);if(n)return`input.`+n}}if(e.output!=null&&e.hasOwnProperty(`output`)){if(!Array.isArray(e.output))return`output: array expected`;for(var t=0;t<e.output.length;++t){var n=o.onnx.ValueInfoProto.verify(e.output[t]);if(n)return`output.`+n}}if(e.valueInfo!=null&&e.hasOwnProperty(`valueInfo`)){if(!Array.isArray(e.valueInfo))return`valueInfo: array expected`;for(var t=0;t<e.valueInfo.length;++t){var n=o.onnx.ValueInfoProto.verify(e.valueInfo[t]);if(n)return`valueInfo.`+n}}if(e.quantizationAnnotation!=null&&e.hasOwnProperty(`quantizationAnnotation`)){if(!Array.isArray(e.quantizationAnnotation))return`quantizationAnnotation: array expected`;for(var t=0;t<e.quantizationAnnotation.length;++t){var n=o.onnx.TensorAnnotation.verify(e.quantizationAnnotation[t]);if(n)return`quantizationAnnotation.`+n}}return null},e.fromObject=function(e){if(e instanceof o.onnx.GraphProto)return e;var t=new o.onnx.GraphProto;if(e.node){if(!Array.isArray(e.node))throw TypeError(`.onnx.GraphProto.node: array expected`);t.node=[];for(var n=0;n<e.node.length;++n){if(typeof e.node[n]!=`object`)throw TypeError(`.onnx.GraphProto.node: object expected`);t.node[n]=o.onnx.NodeProto.fromObject(e.node[n])}}if(e.name!=null&&(t.name=String(e.name)),e.initializer){if(!Array.isArray(e.initializer))throw TypeError(`.onnx.GraphProto.initializer: array expected`);t.initializer=[];for(var n=0;n<e.initializer.length;++n){if(typeof e.initializer[n]!=`object`)throw TypeError(`.onnx.GraphProto.initializer: object expected`);t.initializer[n]=o.onnx.TensorProto.fromObject(e.initializer[n])}}if(e.sparseInitializer){if(!Array.isArray(e.sparseInitializer))throw TypeError(`.onnx.GraphProto.sparseInitializer: array expected`);t.sparseInitializer=[];for(var n=0;n<e.sparseInitializer.length;++n){if(typeof e.sparseInitializer[n]!=`object`)throw TypeError(`.onnx.GraphProto.sparseInitializer: object expected`);t.sparseInitializer[n]=o.onnx.SparseTensorProto.fromObject(e.sparseInitializer[n])}}if(e.docString!=null&&(t.docString=String(e.docString)),e.input){if(!Array.isArray(e.input))throw TypeError(`.onnx.GraphProto.input: array expected`);t.input=[];for(var n=0;n<e.input.length;++n){if(typeof e.input[n]!=`object`)throw TypeError(`.onnx.GraphProto.input: object expected`);t.input[n]=o.onnx.ValueInfoProto.fromObject(e.input[n])}}if(e.output){if(!Array.isArray(e.output))throw TypeError(`.onnx.GraphProto.output: array expected`);t.output=[];for(var n=0;n<e.output.length;++n){if(typeof e.output[n]!=`object`)throw TypeError(`.onnx.GraphProto.output: object expected`);t.output[n]=o.onnx.ValueInfoProto.fromObject(e.output[n])}}if(e.valueInfo){if(!Array.isArray(e.valueInfo))throw TypeError(`.onnx.GraphProto.valueInfo: array expected`);t.valueInfo=[];for(var n=0;n<e.valueInfo.length;++n){if(typeof e.valueInfo[n]!=`object`)throw TypeError(`.onnx.GraphProto.valueInfo: object expected`);t.valueInfo[n]=o.onnx.ValueInfoProto.fromObject(e.valueInfo[n])}}if(e.quantizationAnnotation){if(!Array.isArray(e.quantizationAnnotation))throw TypeError(`.onnx.GraphProto.quantizationAnnotation: array expected`);t.quantizationAnnotation=[];for(var n=0;n<e.quantizationAnnotation.length;++n){if(typeof e.quantizationAnnotation[n]!=`object`)throw TypeError(`.onnx.GraphProto.quantizationAnnotation: object expected`);t.quantizationAnnotation[n]=o.onnx.TensorAnnotation.fromObject(e.quantizationAnnotation[n])}}return t},e.toObject=function(e,t){t||={};var n={};if((t.arrays||t.defaults)&&(n.node=[],n.initializer=[],n.input=[],n.output=[],n.valueInfo=[],n.quantizationAnnotation=[],n.sparseInitializer=[]),t.defaults&&(n.name=``,n.docString=``),e.node&&e.node.length){n.node=[];for(var r=0;r<e.node.length;++r)n.node[r]=o.onnx.NodeProto.toObject(e.node[r],t)}if(e.name!=null&&e.hasOwnProperty(`name`)&&(n.name=e.name),e.initializer&&e.initializer.length){n.initializer=[];for(var r=0;r<e.initializer.length;++r)n.initializer[r]=o.onnx.TensorProto.toObject(e.initializer[r],t)}if(e.docString!=null&&e.hasOwnProperty(`docString`)&&(n.docString=e.docString),e.input&&e.input.length){n.input=[];for(var r=0;r<e.input.length;++r)n.input[r]=o.onnx.ValueInfoProto.toObject(e.input[r],t)}if(e.output&&e.output.length){n.output=[];for(var r=0;r<e.output.length;++r)n.output[r]=o.onnx.ValueInfoProto.toObject(e.output[r],t)}if(e.valueInfo&&e.valueInfo.length){n.valueInfo=[];for(var r=0;r<e.valueInfo.length;++r)n.valueInfo[r]=o.onnx.ValueInfoProto.toObject(e.valueInfo[r],t)}if(e.quantizationAnnotation&&e.quantizationAnnotation.length){n.quantizationAnnotation=[];for(var r=0;r<e.quantizationAnnotation.length;++r)n.quantizationAnnotation[r]=o.onnx.TensorAnnotation.toObject(e.quantizationAnnotation[r],t)}if(e.sparseInitializer&&e.sparseInitializer.length){n.sparseInitializer=[];for(var r=0;r<e.sparseInitializer.length;++r)n.sparseInitializer[r]=o.onnx.SparseTensorProto.toObject(e.sparseInitializer[r],t)}return n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.GraphProto`},e})(),e.TensorProto=(function(){function e(e){if(this.dims=[],this.floatData=[],this.int32Data=[],this.stringData=[],this.int64Data=[],this.externalData=[],this.doubleData=[],this.uint64Data=[],e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.dims=a.emptyArray,e.prototype.dataType=0,e.prototype.segment=null,e.prototype.floatData=a.emptyArray,e.prototype.int32Data=a.emptyArray,e.prototype.stringData=a.emptyArray,e.prototype.int64Data=a.emptyArray,e.prototype.name=``,e.prototype.docString=``,e.prototype.rawData=a.newBuffer([]),e.prototype.externalData=a.emptyArray,e.prototype.dataLocation=0,e.prototype.doubleData=a.emptyArray,e.prototype.uint64Data=a.emptyArray,e.create=function(t){return new e(t)},e.encode=function(e,t){if(t||=i.create(),e.dims!=null&&e.dims.length){t.uint32(10).fork();for(var n=0;n<e.dims.length;++n)t.int64(e.dims[n]);t.ldelim()}if(e.dataType!=null&&Object.hasOwnProperty.call(e,`dataType`)&&t.uint32(16).int32(e.dataType),e.segment!=null&&Object.hasOwnProperty.call(e,`segment`)&&o.onnx.TensorProto.Segment.encode(e.segment,t.uint32(26).fork()).ldelim(),e.floatData!=null&&e.floatData.length){t.uint32(34).fork();for(var n=0;n<e.floatData.length;++n)t.float(e.floatData[n]);t.ldelim()}if(e.int32Data!=null&&e.int32Data.length){t.uint32(42).fork();for(var n=0;n<e.int32Data.length;++n)t.int32(e.int32Data[n]);t.ldelim()}if(e.stringData!=null&&e.stringData.length)for(var n=0;n<e.stringData.length;++n)t.uint32(50).bytes(e.stringData[n]);if(e.int64Data!=null&&e.int64Data.length){t.uint32(58).fork();for(var n=0;n<e.int64Data.length;++n)t.int64(e.int64Data[n]);t.ldelim()}if(e.name!=null&&Object.hasOwnProperty.call(e,`name`)&&t.uint32(66).string(e.name),e.rawData!=null&&Object.hasOwnProperty.call(e,`rawData`)&&t.uint32(74).bytes(e.rawData),e.doubleData!=null&&e.doubleData.length){t.uint32(82).fork();for(var n=0;n<e.doubleData.length;++n)t.double(e.doubleData[n]);t.ldelim()}if(e.uint64Data!=null&&e.uint64Data.length){t.uint32(90).fork();for(var n=0;n<e.uint64Data.length;++n)t.uint64(e.uint64Data[n]);t.ldelim()}if(e.docString!=null&&Object.hasOwnProperty.call(e,`docString`)&&t.uint32(98).string(e.docString),e.externalData!=null&&e.externalData.length)for(var n=0;n<e.externalData.length;++n)o.onnx.StringStringEntryProto.encode(e.externalData[n],t.uint32(106).fork()).ldelim();return e.dataLocation!=null&&Object.hasOwnProperty.call(e,`dataLocation`)&&t.uint32(112).int32(e.dataLocation),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.TensorProto;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:if(i.dims&&i.dims.length||(i.dims=[]),(a&7)==2)for(var s=e.uint32()+e.pos;e.pos<s;)i.dims.push(e.int64());else i.dims.push(e.int64());break;case 2:i.dataType=e.int32();break;case 3:i.segment=o.onnx.TensorProto.Segment.decode(e,e.uint32());break;case 4:if(i.floatData&&i.floatData.length||(i.floatData=[]),(a&7)==2)for(var s=e.uint32()+e.pos;e.pos<s;)i.floatData.push(e.float());else i.floatData.push(e.float());break;case 5:if(i.int32Data&&i.int32Data.length||(i.int32Data=[]),(a&7)==2)for(var s=e.uint32()+e.pos;e.pos<s;)i.int32Data.push(e.int32());else i.int32Data.push(e.int32());break;case 6:i.stringData&&i.stringData.length||(i.stringData=[]),i.stringData.push(e.bytes());break;case 7:if(i.int64Data&&i.int64Data.length||(i.int64Data=[]),(a&7)==2)for(var s=e.uint32()+e.pos;e.pos<s;)i.int64Data.push(e.int64());else i.int64Data.push(e.int64());break;case 8:i.name=e.string();break;case 12:i.docString=e.string();break;case 9:i.rawData=e.bytes();break;case 13:i.externalData&&i.externalData.length||(i.externalData=[]),i.externalData.push(o.onnx.StringStringEntryProto.decode(e,e.uint32()));break;case 14:i.dataLocation=e.int32();break;case 10:if(i.doubleData&&i.doubleData.length||(i.doubleData=[]),(a&7)==2)for(var s=e.uint32()+e.pos;e.pos<s;)i.doubleData.push(e.double());else i.doubleData.push(e.double());break;case 11:if(i.uint64Data&&i.uint64Data.length||(i.uint64Data=[]),(a&7)==2)for(var s=e.uint32()+e.pos;e.pos<s;)i.uint64Data.push(e.uint64());else i.uint64Data.push(e.uint64());break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.dims!=null&&e.hasOwnProperty(`dims`)){if(!Array.isArray(e.dims))return`dims: array expected`;for(var t=0;t<e.dims.length;++t)if(!a.isInteger(e.dims[t])&&!(e.dims[t]&&a.isInteger(e.dims[t].low)&&a.isInteger(e.dims[t].high)))return`dims: integer|Long[] expected`}if(e.dataType!=null&&e.hasOwnProperty(`dataType`)&&!a.isInteger(e.dataType))return`dataType: integer expected`;if(e.segment!=null&&e.hasOwnProperty(`segment`)){var n=o.onnx.TensorProto.Segment.verify(e.segment);if(n)return`segment.`+n}if(e.floatData!=null&&e.hasOwnProperty(`floatData`)){if(!Array.isArray(e.floatData))return`floatData: array expected`;for(var t=0;t<e.floatData.length;++t)if(typeof e.floatData[t]!=`number`)return`floatData: number[] expected`}if(e.int32Data!=null&&e.hasOwnProperty(`int32Data`)){if(!Array.isArray(e.int32Data))return`int32Data: array expected`;for(var t=0;t<e.int32Data.length;++t)if(!a.isInteger(e.int32Data[t]))return`int32Data: integer[] expected`}if(e.stringData!=null&&e.hasOwnProperty(`stringData`)){if(!Array.isArray(e.stringData))return`stringData: array expected`;for(var t=0;t<e.stringData.length;++t)if(!(e.stringData[t]&&typeof e.stringData[t].length==`number`||a.isString(e.stringData[t])))return`stringData: buffer[] expected`}if(e.int64Data!=null&&e.hasOwnProperty(`int64Data`)){if(!Array.isArray(e.int64Data))return`int64Data: array expected`;for(var t=0;t<e.int64Data.length;++t)if(!a.isInteger(e.int64Data[t])&&!(e.int64Data[t]&&a.isInteger(e.int64Data[t].low)&&a.isInteger(e.int64Data[t].high)))return`int64Data: integer|Long[] expected`}if(e.name!=null&&e.hasOwnProperty(`name`)&&!a.isString(e.name))return`name: string expected`;if(e.docString!=null&&e.hasOwnProperty(`docString`)&&!a.isString(e.docString))return`docString: string expected`;if(e.rawData!=null&&e.hasOwnProperty(`rawData`)&&!(e.rawData&&typeof e.rawData.length==`number`||a.isString(e.rawData)))return`rawData: buffer expected`;if(e.externalData!=null&&e.hasOwnProperty(`externalData`)){if(!Array.isArray(e.externalData))return`externalData: array expected`;for(var t=0;t<e.externalData.length;++t){var n=o.onnx.StringStringEntryProto.verify(e.externalData[t]);if(n)return`externalData.`+n}}if(e.dataLocation!=null&&e.hasOwnProperty(`dataLocation`))switch(e.dataLocation){default:return`dataLocation: enum value expected`;case 0:case 1:}if(e.doubleData!=null&&e.hasOwnProperty(`doubleData`)){if(!Array.isArray(e.doubleData))return`doubleData: array expected`;for(var t=0;t<e.doubleData.length;++t)if(typeof e.doubleData[t]!=`number`)return`doubleData: number[] expected`}if(e.uint64Data!=null&&e.hasOwnProperty(`uint64Data`)){if(!Array.isArray(e.uint64Data))return`uint64Data: array expected`;for(var t=0;t<e.uint64Data.length;++t)if(!a.isInteger(e.uint64Data[t])&&!(e.uint64Data[t]&&a.isInteger(e.uint64Data[t].low)&&a.isInteger(e.uint64Data[t].high)))return`uint64Data: integer|Long[] expected`}return null},e.fromObject=function(e){if(e instanceof o.onnx.TensorProto)return e;var t=new o.onnx.TensorProto;if(e.dims){if(!Array.isArray(e.dims))throw TypeError(`.onnx.TensorProto.dims: array expected`);t.dims=[];for(var n=0;n<e.dims.length;++n)a.Long?(t.dims[n]=a.Long.fromValue(e.dims[n])).unsigned=!1:typeof e.dims[n]==`string`?t.dims[n]=parseInt(e.dims[n],10):typeof e.dims[n]==`number`?t.dims[n]=e.dims[n]:typeof e.dims[n]==`object`&&(t.dims[n]=new a.LongBits(e.dims[n].low>>>0,e.dims[n].high>>>0).toNumber())}if(e.dataType!=null&&(t.dataType=e.dataType|0),e.segment!=null){if(typeof e.segment!=`object`)throw TypeError(`.onnx.TensorProto.segment: object expected`);t.segment=o.onnx.TensorProto.Segment.fromObject(e.segment)}if(e.floatData){if(!Array.isArray(e.floatData))throw TypeError(`.onnx.TensorProto.floatData: array expected`);t.floatData=[];for(var n=0;n<e.floatData.length;++n)t.floatData[n]=Number(e.floatData[n])}if(e.int32Data){if(!Array.isArray(e.int32Data))throw TypeError(`.onnx.TensorProto.int32Data: array expected`);t.int32Data=[];for(var n=0;n<e.int32Data.length;++n)t.int32Data[n]=e.int32Data[n]|0}if(e.stringData){if(!Array.isArray(e.stringData))throw TypeError(`.onnx.TensorProto.stringData: array expected`);t.stringData=[];for(var n=0;n<e.stringData.length;++n)typeof e.stringData[n]==`string`?a.base64.decode(e.stringData[n],t.stringData[n]=a.newBuffer(a.base64.length(e.stringData[n])),0):e.stringData[n].length>=0&&(t.stringData[n]=e.stringData[n])}if(e.int64Data){if(!Array.isArray(e.int64Data))throw TypeError(`.onnx.TensorProto.int64Data: array expected`);t.int64Data=[];for(var n=0;n<e.int64Data.length;++n)a.Long?(t.int64Data[n]=a.Long.fromValue(e.int64Data[n])).unsigned=!1:typeof e.int64Data[n]==`string`?t.int64Data[n]=parseInt(e.int64Data[n],10):typeof e.int64Data[n]==`number`?t.int64Data[n]=e.int64Data[n]:typeof e.int64Data[n]==`object`&&(t.int64Data[n]=new a.LongBits(e.int64Data[n].low>>>0,e.int64Data[n].high>>>0).toNumber())}if(e.name!=null&&(t.name=String(e.name)),e.docString!=null&&(t.docString=String(e.docString)),e.rawData!=null&&(typeof e.rawData==`string`?a.base64.decode(e.rawData,t.rawData=a.newBuffer(a.base64.length(e.rawData)),0):e.rawData.length>=0&&(t.rawData=e.rawData)),e.externalData){if(!Array.isArray(e.externalData))throw TypeError(`.onnx.TensorProto.externalData: array expected`);t.externalData=[];for(var n=0;n<e.externalData.length;++n){if(typeof e.externalData[n]!=`object`)throw TypeError(`.onnx.TensorProto.externalData: object expected`);t.externalData[n]=o.onnx.StringStringEntryProto.fromObject(e.externalData[n])}}switch(e.dataLocation){default:if(typeof e.dataLocation==`number`){t.dataLocation=e.dataLocation;break}break;case`DEFAULT`:case 0:t.dataLocation=0;break;case`EXTERNAL`:case 1:t.dataLocation=1}if(e.doubleData){if(!Array.isArray(e.doubleData))throw TypeError(`.onnx.TensorProto.doubleData: array expected`);t.doubleData=[];for(var n=0;n<e.doubleData.length;++n)t.doubleData[n]=Number(e.doubleData[n])}if(e.uint64Data){if(!Array.isArray(e.uint64Data))throw TypeError(`.onnx.TensorProto.uint64Data: array expected`);t.uint64Data=[];for(var n=0;n<e.uint64Data.length;++n)a.Long?(t.uint64Data[n]=a.Long.fromValue(e.uint64Data[n])).unsigned=!0:typeof e.uint64Data[n]==`string`?t.uint64Data[n]=parseInt(e.uint64Data[n],10):typeof e.uint64Data[n]==`number`?t.uint64Data[n]=e.uint64Data[n]:typeof e.uint64Data[n]==`object`&&(t.uint64Data[n]=new a.LongBits(e.uint64Data[n].low>>>0,e.uint64Data[n].high>>>0).toNumber(!0))}return t},e.toObject=function(e,t){t||={};var n={};if((t.arrays||t.defaults)&&(n.dims=[],n.floatData=[],n.int32Data=[],n.stringData=[],n.int64Data=[],n.doubleData=[],n.uint64Data=[],n.externalData=[]),t.defaults&&(n.dataType=0,n.segment=null,n.name=``,t.bytes===String?n.rawData=``:(n.rawData=[],t.bytes!==Array&&(n.rawData=a.newBuffer(n.rawData))),n.docString=``,n.dataLocation=t.enums===String?`DEFAULT`:0),e.dims&&e.dims.length){n.dims=[];for(var r=0;r<e.dims.length;++r)typeof e.dims[r]==`number`?n.dims[r]=t.longs===String?String(e.dims[r]):e.dims[r]:n.dims[r]=t.longs===String?a.Long.prototype.toString.call(e.dims[r]):t.longs===Number?new a.LongBits(e.dims[r].low>>>0,e.dims[r].high>>>0).toNumber():e.dims[r]}if(e.dataType!=null&&e.hasOwnProperty(`dataType`)&&(n.dataType=e.dataType),e.segment!=null&&e.hasOwnProperty(`segment`)&&(n.segment=o.onnx.TensorProto.Segment.toObject(e.segment,t)),e.floatData&&e.floatData.length){n.floatData=[];for(var r=0;r<e.floatData.length;++r)n.floatData[r]=t.json&&!isFinite(e.floatData[r])?String(e.floatData[r]):e.floatData[r]}if(e.int32Data&&e.int32Data.length){n.int32Data=[];for(var r=0;r<e.int32Data.length;++r)n.int32Data[r]=e.int32Data[r]}if(e.stringData&&e.stringData.length){n.stringData=[];for(var r=0;r<e.stringData.length;++r)n.stringData[r]=t.bytes===String?a.base64.encode(e.stringData[r],0,e.stringData[r].length):t.bytes===Array?Array.prototype.slice.call(e.stringData[r]):e.stringData[r]}if(e.int64Data&&e.int64Data.length){n.int64Data=[];for(var r=0;r<e.int64Data.length;++r)typeof e.int64Data[r]==`number`?n.int64Data[r]=t.longs===String?String(e.int64Data[r]):e.int64Data[r]:n.int64Data[r]=t.longs===String?a.Long.prototype.toString.call(e.int64Data[r]):t.longs===Number?new a.LongBits(e.int64Data[r].low>>>0,e.int64Data[r].high>>>0).toNumber():e.int64Data[r]}if(e.name!=null&&e.hasOwnProperty(`name`)&&(n.name=e.name),e.rawData!=null&&e.hasOwnProperty(`rawData`)&&(n.rawData=t.bytes===String?a.base64.encode(e.rawData,0,e.rawData.length):t.bytes===Array?Array.prototype.slice.call(e.rawData):e.rawData),e.doubleData&&e.doubleData.length){n.doubleData=[];for(var r=0;r<e.doubleData.length;++r)n.doubleData[r]=t.json&&!isFinite(e.doubleData[r])?String(e.doubleData[r]):e.doubleData[r]}if(e.uint64Data&&e.uint64Data.length){n.uint64Data=[];for(var r=0;r<e.uint64Data.length;++r)typeof e.uint64Data[r]==`number`?n.uint64Data[r]=t.longs===String?String(e.uint64Data[r]):e.uint64Data[r]:n.uint64Data[r]=t.longs===String?a.Long.prototype.toString.call(e.uint64Data[r]):t.longs===Number?new a.LongBits(e.uint64Data[r].low>>>0,e.uint64Data[r].high>>>0).toNumber(!0):e.uint64Data[r]}if(e.docString!=null&&e.hasOwnProperty(`docString`)&&(n.docString=e.docString),e.externalData&&e.externalData.length){n.externalData=[];for(var r=0;r<e.externalData.length;++r)n.externalData[r]=o.onnx.StringStringEntryProto.toObject(e.externalData[r],t)}return e.dataLocation!=null&&e.hasOwnProperty(`dataLocation`)&&(n.dataLocation=t.enums===String?o.onnx.TensorProto.DataLocation[e.dataLocation]===void 0?e.dataLocation:o.onnx.TensorProto.DataLocation[e.dataLocation]:e.dataLocation),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.TensorProto`},e.DataType=(function(){var e={},t=Object.create(e);return t[e[0]=`UNDEFINED`]=0,t[e[1]=`FLOAT`]=1,t[e[2]=`UINT8`]=2,t[e[3]=`INT8`]=3,t[e[4]=`UINT16`]=4,t[e[5]=`INT16`]=5,t[e[6]=`INT32`]=6,t[e[7]=`INT64`]=7,t[e[8]=`STRING`]=8,t[e[9]=`BOOL`]=9,t[e[10]=`FLOAT16`]=10,t[e[11]=`DOUBLE`]=11,t[e[12]=`UINT32`]=12,t[e[13]=`UINT64`]=13,t[e[14]=`COMPLEX64`]=14,t[e[15]=`COMPLEX128`]=15,t[e[16]=`BFLOAT16`]=16,t[e[17]=`FLOAT8E4M3FN`]=17,t[e[18]=`FLOAT8E4M3FNUZ`]=18,t[e[19]=`FLOAT8E5M2`]=19,t[e[20]=`FLOAT8E5M2FNUZ`]=20,t})(),e.Segment=(function(){function e(e){if(e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.begin=a.Long?a.Long.fromBits(0,0,!1):0,e.prototype.end=a.Long?a.Long.fromBits(0,0,!1):0,e.create=function(t){return new e(t)},e.encode=function(e,t){return t||=i.create(),e.begin!=null&&Object.hasOwnProperty.call(e,`begin`)&&t.uint32(8).int64(e.begin),e.end!=null&&Object.hasOwnProperty.call(e,`end`)&&t.uint32(16).int64(e.end),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.TensorProto.Segment;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.begin=e.int64();break;case 2:i.end=e.int64();break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){return typeof e!=`object`||!e?`object expected`:e.begin!=null&&e.hasOwnProperty(`begin`)&&!a.isInteger(e.begin)&&!(e.begin&&a.isInteger(e.begin.low)&&a.isInteger(e.begin.high))?`begin: integer|Long expected`:e.end!=null&&e.hasOwnProperty(`end`)&&!a.isInteger(e.end)&&!(e.end&&a.isInteger(e.end.low)&&a.isInteger(e.end.high))?`end: integer|Long expected`:null},e.fromObject=function(e){if(e instanceof o.onnx.TensorProto.Segment)return e;var t=new o.onnx.TensorProto.Segment;return e.begin!=null&&(a.Long?(t.begin=a.Long.fromValue(e.begin)).unsigned=!1:typeof e.begin==`string`?t.begin=parseInt(e.begin,10):typeof e.begin==`number`?t.begin=e.begin:typeof e.begin==`object`&&(t.begin=new a.LongBits(e.begin.low>>>0,e.begin.high>>>0).toNumber())),e.end!=null&&(a.Long?(t.end=a.Long.fromValue(e.end)).unsigned=!1:typeof e.end==`string`?t.end=parseInt(e.end,10):typeof e.end==`number`?t.end=e.end:typeof e.end==`object`&&(t.end=new a.LongBits(e.end.low>>>0,e.end.high>>>0).toNumber())),t},e.toObject=function(e,t){t||={};var n={};if(t.defaults){if(a.Long){var r=new a.Long(0,0,!1);n.begin=t.longs===String?r.toString():t.longs===Number?r.toNumber():r}else n.begin=t.longs===String?`0`:0;if(a.Long){var r=new a.Long(0,0,!1);n.end=t.longs===String?r.toString():t.longs===Number?r.toNumber():r}else n.end=t.longs===String?`0`:0}return e.begin!=null&&e.hasOwnProperty(`begin`)&&(n.begin=typeof e.begin==`number`?t.longs===String?String(e.begin):e.begin:t.longs===String?a.Long.prototype.toString.call(e.begin):t.longs===Number?new a.LongBits(e.begin.low>>>0,e.begin.high>>>0).toNumber():e.begin),e.end!=null&&e.hasOwnProperty(`end`)&&(n.end=typeof e.end==`number`?t.longs===String?String(e.end):e.end:t.longs===String?a.Long.prototype.toString.call(e.end):t.longs===Number?new a.LongBits(e.end.low>>>0,e.end.high>>>0).toNumber():e.end),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.TensorProto.Segment`},e})(),e.DataLocation=(function(){var e={},t=Object.create(e);return t[e[0]=`DEFAULT`]=0,t[e[1]=`EXTERNAL`]=1,t})(),e})(),e.SparseTensorProto=(function(){function e(e){if(this.dims=[],e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.values=null,e.prototype.indices=null,e.prototype.dims=a.emptyArray,e.create=function(t){return new e(t)},e.encode=function(e,t){if(t||=i.create(),e.values!=null&&Object.hasOwnProperty.call(e,`values`)&&o.onnx.TensorProto.encode(e.values,t.uint32(10).fork()).ldelim(),e.indices!=null&&Object.hasOwnProperty.call(e,`indices`)&&o.onnx.TensorProto.encode(e.indices,t.uint32(18).fork()).ldelim(),e.dims!=null&&e.dims.length){t.uint32(26).fork();for(var n=0;n<e.dims.length;++n)t.int64(e.dims[n]);t.ldelim()}return t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.SparseTensorProto;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.values=o.onnx.TensorProto.decode(e,e.uint32());break;case 2:i.indices=o.onnx.TensorProto.decode(e,e.uint32());break;case 3:if(i.dims&&i.dims.length||(i.dims=[]),(a&7)==2)for(var s=e.uint32()+e.pos;e.pos<s;)i.dims.push(e.int64());else i.dims.push(e.int64());break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.values!=null&&e.hasOwnProperty(`values`)){var t=o.onnx.TensorProto.verify(e.values);if(t)return`values.`+t}if(e.indices!=null&&e.hasOwnProperty(`indices`)){var t=o.onnx.TensorProto.verify(e.indices);if(t)return`indices.`+t}if(e.dims!=null&&e.hasOwnProperty(`dims`)){if(!Array.isArray(e.dims))return`dims: array expected`;for(var n=0;n<e.dims.length;++n)if(!a.isInteger(e.dims[n])&&!(e.dims[n]&&a.isInteger(e.dims[n].low)&&a.isInteger(e.dims[n].high)))return`dims: integer|Long[] expected`}return null},e.fromObject=function(e){if(e instanceof o.onnx.SparseTensorProto)return e;var t=new o.onnx.SparseTensorProto;if(e.values!=null){if(typeof e.values!=`object`)throw TypeError(`.onnx.SparseTensorProto.values: object expected`);t.values=o.onnx.TensorProto.fromObject(e.values)}if(e.indices!=null){if(typeof e.indices!=`object`)throw TypeError(`.onnx.SparseTensorProto.indices: object expected`);t.indices=o.onnx.TensorProto.fromObject(e.indices)}if(e.dims){if(!Array.isArray(e.dims))throw TypeError(`.onnx.SparseTensorProto.dims: array expected`);t.dims=[];for(var n=0;n<e.dims.length;++n)a.Long?(t.dims[n]=a.Long.fromValue(e.dims[n])).unsigned=!1:typeof e.dims[n]==`string`?t.dims[n]=parseInt(e.dims[n],10):typeof e.dims[n]==`number`?t.dims[n]=e.dims[n]:typeof e.dims[n]==`object`&&(t.dims[n]=new a.LongBits(e.dims[n].low>>>0,e.dims[n].high>>>0).toNumber())}return t},e.toObject=function(e,t){t||={};var n={};if((t.arrays||t.defaults)&&(n.dims=[]),t.defaults&&(n.values=null,n.indices=null),e.values!=null&&e.hasOwnProperty(`values`)&&(n.values=o.onnx.TensorProto.toObject(e.values,t)),e.indices!=null&&e.hasOwnProperty(`indices`)&&(n.indices=o.onnx.TensorProto.toObject(e.indices,t)),e.dims&&e.dims.length){n.dims=[];for(var r=0;r<e.dims.length;++r)typeof e.dims[r]==`number`?n.dims[r]=t.longs===String?String(e.dims[r]):e.dims[r]:n.dims[r]=t.longs===String?a.Long.prototype.toString.call(e.dims[r]):t.longs===Number?new a.LongBits(e.dims[r].low>>>0,e.dims[r].high>>>0).toNumber():e.dims[r]}return n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.SparseTensorProto`},e})(),e.TensorShapeProto=(function(){function e(e){if(this.dim=[],e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.dim=a.emptyArray,e.create=function(t){return new e(t)},e.encode=function(e,t){if(t||=i.create(),e.dim!=null&&e.dim.length)for(var n=0;n<e.dim.length;++n)o.onnx.TensorShapeProto.Dimension.encode(e.dim[n],t.uint32(10).fork()).ldelim();return t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.TensorShapeProto;e.pos<n;){var a=e.uint32();a>>>3==1?(i.dim&&i.dim.length||(i.dim=[]),i.dim.push(o.onnx.TensorShapeProto.Dimension.decode(e,e.uint32()))):e.skipType(a&7)}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.dim!=null&&e.hasOwnProperty(`dim`)){if(!Array.isArray(e.dim))return`dim: array expected`;for(var t=0;t<e.dim.length;++t){var n=o.onnx.TensorShapeProto.Dimension.verify(e.dim[t]);if(n)return`dim.`+n}}return null},e.fromObject=function(e){if(e instanceof o.onnx.TensorShapeProto)return e;var t=new o.onnx.TensorShapeProto;if(e.dim){if(!Array.isArray(e.dim))throw TypeError(`.onnx.TensorShapeProto.dim: array expected`);t.dim=[];for(var n=0;n<e.dim.length;++n){if(typeof e.dim[n]!=`object`)throw TypeError(`.onnx.TensorShapeProto.dim: object expected`);t.dim[n]=o.onnx.TensorShapeProto.Dimension.fromObject(e.dim[n])}}return t},e.toObject=function(e,t){t||={};var n={};if((t.arrays||t.defaults)&&(n.dim=[]),e.dim&&e.dim.length){n.dim=[];for(var r=0;r<e.dim.length;++r)n.dim[r]=o.onnx.TensorShapeProto.Dimension.toObject(e.dim[r],t)}return n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.TensorShapeProto`},e.Dimension=(function(){function e(e){if(e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}e.prototype.dimValue=null,e.prototype.dimParam=null,e.prototype.denotation=``;var t;return Object.defineProperty(e.prototype,"value",{get:a.oneOfGetter(t=[`dimValue`,`dimParam`]),set:a.oneOfSetter(t)}),e.create=function(t){return new e(t)},e.encode=function(e,t){return t||=i.create(),e.dimValue!=null&&Object.hasOwnProperty.call(e,`dimValue`)&&t.uint32(8).int64(e.dimValue),e.dimParam!=null&&Object.hasOwnProperty.call(e,`dimParam`)&&t.uint32(18).string(e.dimParam),e.denotation!=null&&Object.hasOwnProperty.call(e,`denotation`)&&t.uint32(26).string(e.denotation),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.TensorShapeProto.Dimension;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.dimValue=e.int64();break;case 2:i.dimParam=e.string();break;case 3:i.denotation=e.string();break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;var t={};if(e.dimValue!=null&&e.hasOwnProperty(`dimValue`)&&(t.value=1,!a.isInteger(e.dimValue)&&!(e.dimValue&&a.isInteger(e.dimValue.low)&&a.isInteger(e.dimValue.high))))return`dimValue: integer|Long expected`;if(e.dimParam!=null&&e.hasOwnProperty(`dimParam`)){if(t.value===1)return`value: multiple values`;if(t.value=1,!a.isString(e.dimParam))return`dimParam: string expected`}return e.denotation!=null&&e.hasOwnProperty(`denotation`)&&!a.isString(e.denotation)?`denotation: string expected`:null},e.fromObject=function(e){if(e instanceof o.onnx.TensorShapeProto.Dimension)return e;var t=new o.onnx.TensorShapeProto.Dimension;return e.dimValue!=null&&(a.Long?(t.dimValue=a.Long.fromValue(e.dimValue)).unsigned=!1:typeof e.dimValue==`string`?t.dimValue=parseInt(e.dimValue,10):typeof e.dimValue==`number`?t.dimValue=e.dimValue:typeof e.dimValue==`object`&&(t.dimValue=new a.LongBits(e.dimValue.low>>>0,e.dimValue.high>>>0).toNumber())),e.dimParam!=null&&(t.dimParam=String(e.dimParam)),e.denotation!=null&&(t.denotation=String(e.denotation)),t},e.toObject=function(e,t){t||={};var n={};return t.defaults&&(n.denotation=``),e.dimValue!=null&&e.hasOwnProperty(`dimValue`)&&(n.dimValue=typeof e.dimValue==`number`?t.longs===String?String(e.dimValue):e.dimValue:t.longs===String?a.Long.prototype.toString.call(e.dimValue):t.longs===Number?new a.LongBits(e.dimValue.low>>>0,e.dimValue.high>>>0).toNumber():e.dimValue,t.oneofs&&(n.value=`dimValue`)),e.dimParam!=null&&e.hasOwnProperty(`dimParam`)&&(n.dimParam=e.dimParam,t.oneofs&&(n.value=`dimParam`)),e.denotation!=null&&e.hasOwnProperty(`denotation`)&&(n.denotation=e.denotation),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.TensorShapeProto.Dimension`},e})(),e})(),e.TypeProto=(function(){function e(e){if(e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}e.prototype.tensorType=null,e.prototype.sequenceType=null,e.prototype.mapType=null,e.prototype.optionalType=null,e.prototype.sparseTensorType=null,e.prototype.denotation=``;var t;return Object.defineProperty(e.prototype,"value",{get:a.oneOfGetter(t=[`tensorType`,`sequenceType`,`mapType`,`optionalType`,`sparseTensorType`]),set:a.oneOfSetter(t)}),e.create=function(t){return new e(t)},e.encode=function(e,t){return t||=i.create(),e.tensorType!=null&&Object.hasOwnProperty.call(e,`tensorType`)&&o.onnx.TypeProto.Tensor.encode(e.tensorType,t.uint32(10).fork()).ldelim(),e.sequenceType!=null&&Object.hasOwnProperty.call(e,`sequenceType`)&&o.onnx.TypeProto.Sequence.encode(e.sequenceType,t.uint32(34).fork()).ldelim(),e.mapType!=null&&Object.hasOwnProperty.call(e,`mapType`)&&o.onnx.TypeProto.Map.encode(e.mapType,t.uint32(42).fork()).ldelim(),e.denotation!=null&&Object.hasOwnProperty.call(e,`denotation`)&&t.uint32(50).string(e.denotation),e.sparseTensorType!=null&&Object.hasOwnProperty.call(e,`sparseTensorType`)&&o.onnx.TypeProto.SparseTensor.encode(e.sparseTensorType,t.uint32(66).fork()).ldelim(),e.optionalType!=null&&Object.hasOwnProperty.call(e,`optionalType`)&&o.onnx.TypeProto.Optional.encode(e.optionalType,t.uint32(74).fork()).ldelim(),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.TypeProto;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.tensorType=o.onnx.TypeProto.Tensor.decode(e,e.uint32());break;case 4:i.sequenceType=o.onnx.TypeProto.Sequence.decode(e,e.uint32());break;case 5:i.mapType=o.onnx.TypeProto.Map.decode(e,e.uint32());break;case 9:i.optionalType=o.onnx.TypeProto.Optional.decode(e,e.uint32());break;case 8:i.sparseTensorType=o.onnx.TypeProto.SparseTensor.decode(e,e.uint32());break;case 6:i.denotation=e.string();break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;var t={};if(e.tensorType!=null&&e.hasOwnProperty(`tensorType`)){t.value=1;var n=o.onnx.TypeProto.Tensor.verify(e.tensorType);if(n)return`tensorType.`+n}if(e.sequenceType!=null&&e.hasOwnProperty(`sequenceType`)){if(t.value===1)return`value: multiple values`;t.value=1;var n=o.onnx.TypeProto.Sequence.verify(e.sequenceType);if(n)return`sequenceType.`+n}if(e.mapType!=null&&e.hasOwnProperty(`mapType`)){if(t.value===1)return`value: multiple values`;t.value=1;var n=o.onnx.TypeProto.Map.verify(e.mapType);if(n)return`mapType.`+n}if(e.optionalType!=null&&e.hasOwnProperty(`optionalType`)){if(t.value===1)return`value: multiple values`;t.value=1;var n=o.onnx.TypeProto.Optional.verify(e.optionalType);if(n)return`optionalType.`+n}if(e.sparseTensorType!=null&&e.hasOwnProperty(`sparseTensorType`)){if(t.value===1)return`value: multiple values`;t.value=1;var n=o.onnx.TypeProto.SparseTensor.verify(e.sparseTensorType);if(n)return`sparseTensorType.`+n}return e.denotation!=null&&e.hasOwnProperty(`denotation`)&&!a.isString(e.denotation)?`denotation: string expected`:null},e.fromObject=function(e){if(e instanceof o.onnx.TypeProto)return e;var t=new o.onnx.TypeProto;if(e.tensorType!=null){if(typeof e.tensorType!=`object`)throw TypeError(`.onnx.TypeProto.tensorType: object expected`);t.tensorType=o.onnx.TypeProto.Tensor.fromObject(e.tensorType)}if(e.sequenceType!=null){if(typeof e.sequenceType!=`object`)throw TypeError(`.onnx.TypeProto.sequenceType: object expected`);t.sequenceType=o.onnx.TypeProto.Sequence.fromObject(e.sequenceType)}if(e.mapType!=null){if(typeof e.mapType!=`object`)throw TypeError(`.onnx.TypeProto.mapType: object expected`);t.mapType=o.onnx.TypeProto.Map.fromObject(e.mapType)}if(e.optionalType!=null){if(typeof e.optionalType!=`object`)throw TypeError(`.onnx.TypeProto.optionalType: object expected`);t.optionalType=o.onnx.TypeProto.Optional.fromObject(e.optionalType)}if(e.sparseTensorType!=null){if(typeof e.sparseTensorType!=`object`)throw TypeError(`.onnx.TypeProto.sparseTensorType: object expected`);t.sparseTensorType=o.onnx.TypeProto.SparseTensor.fromObject(e.sparseTensorType)}return e.denotation!=null&&(t.denotation=String(e.denotation)),t},e.toObject=function(e,t){t||={};var n={};return t.defaults&&(n.denotation=``),e.tensorType!=null&&e.hasOwnProperty(`tensorType`)&&(n.tensorType=o.onnx.TypeProto.Tensor.toObject(e.tensorType,t),t.oneofs&&(n.value=`tensorType`)),e.sequenceType!=null&&e.hasOwnProperty(`sequenceType`)&&(n.sequenceType=o.onnx.TypeProto.Sequence.toObject(e.sequenceType,t),t.oneofs&&(n.value=`sequenceType`)),e.mapType!=null&&e.hasOwnProperty(`mapType`)&&(n.mapType=o.onnx.TypeProto.Map.toObject(e.mapType,t),t.oneofs&&(n.value=`mapType`)),e.denotation!=null&&e.hasOwnProperty(`denotation`)&&(n.denotation=e.denotation),e.sparseTensorType!=null&&e.hasOwnProperty(`sparseTensorType`)&&(n.sparseTensorType=o.onnx.TypeProto.SparseTensor.toObject(e.sparseTensorType,t),t.oneofs&&(n.value=`sparseTensorType`)),e.optionalType!=null&&e.hasOwnProperty(`optionalType`)&&(n.optionalType=o.onnx.TypeProto.Optional.toObject(e.optionalType,t),t.oneofs&&(n.value=`optionalType`)),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.TypeProto`},e.Tensor=(function(){function e(e){if(e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.elemType=0,e.prototype.shape=null,e.create=function(t){return new e(t)},e.encode=function(e,t){return t||=i.create(),e.elemType!=null&&Object.hasOwnProperty.call(e,`elemType`)&&t.uint32(8).int32(e.elemType),e.shape!=null&&Object.hasOwnProperty.call(e,`shape`)&&o.onnx.TensorShapeProto.encode(e.shape,t.uint32(18).fork()).ldelim(),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.TypeProto.Tensor;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.elemType=e.int32();break;case 2:i.shape=o.onnx.TensorShapeProto.decode(e,e.uint32());break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.elemType!=null&&e.hasOwnProperty(`elemType`)&&!a.isInteger(e.elemType))return`elemType: integer expected`;if(e.shape!=null&&e.hasOwnProperty(`shape`)){var t=o.onnx.TensorShapeProto.verify(e.shape);if(t)return`shape.`+t}return null},e.fromObject=function(e){if(e instanceof o.onnx.TypeProto.Tensor)return e;var t=new o.onnx.TypeProto.Tensor;if(e.elemType!=null&&(t.elemType=e.elemType|0),e.shape!=null){if(typeof e.shape!=`object`)throw TypeError(`.onnx.TypeProto.Tensor.shape: object expected`);t.shape=o.onnx.TensorShapeProto.fromObject(e.shape)}return t},e.toObject=function(e,t){t||={};var n={};return t.defaults&&(n.elemType=0,n.shape=null),e.elemType!=null&&e.hasOwnProperty(`elemType`)&&(n.elemType=e.elemType),e.shape!=null&&e.hasOwnProperty(`shape`)&&(n.shape=o.onnx.TensorShapeProto.toObject(e.shape,t)),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.TypeProto.Tensor`},e})(),e.Sequence=(function(){function e(e){if(e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.elemType=null,e.create=function(t){return new e(t)},e.encode=function(e,t){return t||=i.create(),e.elemType!=null&&Object.hasOwnProperty.call(e,`elemType`)&&o.onnx.TypeProto.encode(e.elemType,t.uint32(10).fork()).ldelim(),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.TypeProto.Sequence;e.pos<n;){var a=e.uint32();a>>>3==1?i.elemType=o.onnx.TypeProto.decode(e,e.uint32()):e.skipType(a&7)}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.elemType!=null&&e.hasOwnProperty(`elemType`)){var t=o.onnx.TypeProto.verify(e.elemType);if(t)return`elemType.`+t}return null},e.fromObject=function(e){if(e instanceof o.onnx.TypeProto.Sequence)return e;var t=new o.onnx.TypeProto.Sequence;if(e.elemType!=null){if(typeof e.elemType!=`object`)throw TypeError(`.onnx.TypeProto.Sequence.elemType: object expected`);t.elemType=o.onnx.TypeProto.fromObject(e.elemType)}return t},e.toObject=function(e,t){t||={};var n={};return t.defaults&&(n.elemType=null),e.elemType!=null&&e.hasOwnProperty(`elemType`)&&(n.elemType=o.onnx.TypeProto.toObject(e.elemType,t)),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.TypeProto.Sequence`},e})(),e.Map=(function(){function e(e){if(e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.keyType=0,e.prototype.valueType=null,e.create=function(t){return new e(t)},e.encode=function(e,t){return t||=i.create(),e.keyType!=null&&Object.hasOwnProperty.call(e,`keyType`)&&t.uint32(8).int32(e.keyType),e.valueType!=null&&Object.hasOwnProperty.call(e,`valueType`)&&o.onnx.TypeProto.encode(e.valueType,t.uint32(18).fork()).ldelim(),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.TypeProto.Map;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.keyType=e.int32();break;case 2:i.valueType=o.onnx.TypeProto.decode(e,e.uint32());break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.keyType!=null&&e.hasOwnProperty(`keyType`)&&!a.isInteger(e.keyType))return`keyType: integer expected`;if(e.valueType!=null&&e.hasOwnProperty(`valueType`)){var t=o.onnx.TypeProto.verify(e.valueType);if(t)return`valueType.`+t}return null},e.fromObject=function(e){if(e instanceof o.onnx.TypeProto.Map)return e;var t=new o.onnx.TypeProto.Map;if(e.keyType!=null&&(t.keyType=e.keyType|0),e.valueType!=null){if(typeof e.valueType!=`object`)throw TypeError(`.onnx.TypeProto.Map.valueType: object expected`);t.valueType=o.onnx.TypeProto.fromObject(e.valueType)}return t},e.toObject=function(e,t){t||={};var n={};return t.defaults&&(n.keyType=0,n.valueType=null),e.keyType!=null&&e.hasOwnProperty(`keyType`)&&(n.keyType=e.keyType),e.valueType!=null&&e.hasOwnProperty(`valueType`)&&(n.valueType=o.onnx.TypeProto.toObject(e.valueType,t)),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.TypeProto.Map`},e})(),e.Optional=(function(){function e(e){if(e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.elemType=null,e.create=function(t){return new e(t)},e.encode=function(e,t){return t||=i.create(),e.elemType!=null&&Object.hasOwnProperty.call(e,`elemType`)&&o.onnx.TypeProto.encode(e.elemType,t.uint32(10).fork()).ldelim(),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.TypeProto.Optional;e.pos<n;){var a=e.uint32();a>>>3==1?i.elemType=o.onnx.TypeProto.decode(e,e.uint32()):e.skipType(a&7)}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.elemType!=null&&e.hasOwnProperty(`elemType`)){var t=o.onnx.TypeProto.verify(e.elemType);if(t)return`elemType.`+t}return null},e.fromObject=function(e){if(e instanceof o.onnx.TypeProto.Optional)return e;var t=new o.onnx.TypeProto.Optional;if(e.elemType!=null){if(typeof e.elemType!=`object`)throw TypeError(`.onnx.TypeProto.Optional.elemType: object expected`);t.elemType=o.onnx.TypeProto.fromObject(e.elemType)}return t},e.toObject=function(e,t){t||={};var n={};return t.defaults&&(n.elemType=null),e.elemType!=null&&e.hasOwnProperty(`elemType`)&&(n.elemType=o.onnx.TypeProto.toObject(e.elemType,t)),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.TypeProto.Optional`},e})(),e.SparseTensor=(function(){function e(e){if(e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.elemType=0,e.prototype.shape=null,e.create=function(t){return new e(t)},e.encode=function(e,t){return t||=i.create(),e.elemType!=null&&Object.hasOwnProperty.call(e,`elemType`)&&t.uint32(8).int32(e.elemType),e.shape!=null&&Object.hasOwnProperty.call(e,`shape`)&&o.onnx.TensorShapeProto.encode(e.shape,t.uint32(18).fork()).ldelim(),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.TypeProto.SparseTensor;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.elemType=e.int32();break;case 2:i.shape=o.onnx.TensorShapeProto.decode(e,e.uint32());break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.elemType!=null&&e.hasOwnProperty(`elemType`)&&!a.isInteger(e.elemType))return`elemType: integer expected`;if(e.shape!=null&&e.hasOwnProperty(`shape`)){var t=o.onnx.TensorShapeProto.verify(e.shape);if(t)return`shape.`+t}return null},e.fromObject=function(e){if(e instanceof o.onnx.TypeProto.SparseTensor)return e;var t=new o.onnx.TypeProto.SparseTensor;if(e.elemType!=null&&(t.elemType=e.elemType|0),e.shape!=null){if(typeof e.shape!=`object`)throw TypeError(`.onnx.TypeProto.SparseTensor.shape: object expected`);t.shape=o.onnx.TensorShapeProto.fromObject(e.shape)}return t},e.toObject=function(e,t){t||={};var n={};return t.defaults&&(n.elemType=0,n.shape=null),e.elemType!=null&&e.hasOwnProperty(`elemType`)&&(n.elemType=e.elemType),e.shape!=null&&e.hasOwnProperty(`shape`)&&(n.shape=o.onnx.TensorShapeProto.toObject(e.shape,t)),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.TypeProto.SparseTensor`},e})(),e})(),e.OperatorSetIdProto=(function(){function e(e){if(e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.domain=``,e.prototype.version=a.Long?a.Long.fromBits(0,0,!1):0,e.create=function(t){return new e(t)},e.encode=function(e,t){return t||=i.create(),e.domain!=null&&Object.hasOwnProperty.call(e,`domain`)&&t.uint32(10).string(e.domain),e.version!=null&&Object.hasOwnProperty.call(e,`version`)&&t.uint32(16).int64(e.version),t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.OperatorSetIdProto;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.domain=e.string();break;case 2:i.version=e.int64();break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){return typeof e!=`object`||!e?`object expected`:e.domain!=null&&e.hasOwnProperty(`domain`)&&!a.isString(e.domain)?`domain: string expected`:e.version!=null&&e.hasOwnProperty(`version`)&&!a.isInteger(e.version)&&!(e.version&&a.isInteger(e.version.low)&&a.isInteger(e.version.high))?`version: integer|Long expected`:null},e.fromObject=function(e){if(e instanceof o.onnx.OperatorSetIdProto)return e;var t=new o.onnx.OperatorSetIdProto;return e.domain!=null&&(t.domain=String(e.domain)),e.version!=null&&(a.Long?(t.version=a.Long.fromValue(e.version)).unsigned=!1:typeof e.version==`string`?t.version=parseInt(e.version,10):typeof e.version==`number`?t.version=e.version:typeof e.version==`object`&&(t.version=new a.LongBits(e.version.low>>>0,e.version.high>>>0).toNumber())),t},e.toObject=function(e,t){t||={};var n={};if(t.defaults){if(n.domain=``,a.Long){var r=new a.Long(0,0,!1);n.version=t.longs===String?r.toString():t.longs===Number?r.toNumber():r}else n.version=t.longs===String?`0`:0}return e.domain!=null&&e.hasOwnProperty(`domain`)&&(n.domain=e.domain),e.version!=null&&e.hasOwnProperty(`version`)&&(n.version=typeof e.version==`number`?t.longs===String?String(e.version):e.version:t.longs===String?a.Long.prototype.toString.call(e.version):t.longs===Number?new a.LongBits(e.version.low>>>0,e.version.high>>>0).toNumber():e.version),n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.OperatorSetIdProto`},e})(),e.OperatorStatus=(function(){var e={},t=Object.create(e);return t[e[0]=`EXPERIMENTAL`]=0,t[e[1]=`STABLE`]=1,t})(),e.FunctionProto=(function(){function e(e){if(this.input=[],this.output=[],this.attribute=[],this.attributeProto=[],this.node=[],this.opsetImport=[],e)for(var t=Object.keys(e),n=0;n<t.length;++n)e[t[n]]!=null&&(this[t[n]]=e[t[n]])}return e.prototype.name=``,e.prototype.input=a.emptyArray,e.prototype.output=a.emptyArray,e.prototype.attribute=a.emptyArray,e.prototype.attributeProto=a.emptyArray,e.prototype.node=a.emptyArray,e.prototype.docString=``,e.prototype.opsetImport=a.emptyArray,e.prototype.domain=``,e.create=function(t){return new e(t)},e.encode=function(e,t){if(t||=i.create(),e.name!=null&&Object.hasOwnProperty.call(e,`name`)&&t.uint32(10).string(e.name),e.input!=null&&e.input.length)for(var n=0;n<e.input.length;++n)t.uint32(34).string(e.input[n]);if(e.output!=null&&e.output.length)for(var n=0;n<e.output.length;++n)t.uint32(42).string(e.output[n]);if(e.attribute!=null&&e.attribute.length)for(var n=0;n<e.attribute.length;++n)t.uint32(50).string(e.attribute[n]);if(e.node!=null&&e.node.length)for(var n=0;n<e.node.length;++n)o.onnx.NodeProto.encode(e.node[n],t.uint32(58).fork()).ldelim();if(e.docString!=null&&Object.hasOwnProperty.call(e,`docString`)&&t.uint32(66).string(e.docString),e.opsetImport!=null&&e.opsetImport.length)for(var n=0;n<e.opsetImport.length;++n)o.onnx.OperatorSetIdProto.encode(e.opsetImport[n],t.uint32(74).fork()).ldelim();if(e.domain!=null&&Object.hasOwnProperty.call(e,`domain`)&&t.uint32(82).string(e.domain),e.attributeProto!=null&&e.attributeProto.length)for(var n=0;n<e.attributeProto.length;++n)o.onnx.AttributeProto.encode(e.attributeProto[n],t.uint32(90).fork()).ldelim();return t},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim()},e.decode=function(e,t){e instanceof r||(e=r.create(e));for(var n=t===void 0?e.len:e.pos+t,i=new o.onnx.FunctionProto;e.pos<n;){var a=e.uint32();switch(a>>>3){case 1:i.name=e.string();break;case 4:i.input&&i.input.length||(i.input=[]),i.input.push(e.string());break;case 5:i.output&&i.output.length||(i.output=[]),i.output.push(e.string());break;case 6:i.attribute&&i.attribute.length||(i.attribute=[]),i.attribute.push(e.string());break;case 11:i.attributeProto&&i.attributeProto.length||(i.attributeProto=[]),i.attributeProto.push(o.onnx.AttributeProto.decode(e,e.uint32()));break;case 7:i.node&&i.node.length||(i.node=[]),i.node.push(o.onnx.NodeProto.decode(e,e.uint32()));break;case 8:i.docString=e.string();break;case 9:i.opsetImport&&i.opsetImport.length||(i.opsetImport=[]),i.opsetImport.push(o.onnx.OperatorSetIdProto.decode(e,e.uint32()));break;case 10:i.domain=e.string();break;default:e.skipType(a&7)}}return i},e.decodeDelimited=function(e){return e instanceof r||(e=new r(e)),this.decode(e,e.uint32())},e.verify=function(e){if(typeof e!=`object`||!e)return`object expected`;if(e.name!=null&&e.hasOwnProperty(`name`)&&!a.isString(e.name))return`name: string expected`;if(e.input!=null&&e.hasOwnProperty(`input`)){if(!Array.isArray(e.input))return`input: array expected`;for(var t=0;t<e.input.length;++t)if(!a.isString(e.input[t]))return`input: string[] expected`}if(e.output!=null&&e.hasOwnProperty(`output`)){if(!Array.isArray(e.output))return`output: array expected`;for(var t=0;t<e.output.length;++t)if(!a.isString(e.output[t]))return`output: string[] expected`}if(e.attribute!=null&&e.hasOwnProperty(`attribute`)){if(!Array.isArray(e.attribute))return`attribute: array expected`;for(var t=0;t<e.attribute.length;++t)if(!a.isString(e.attribute[t]))return`attribute: string[] expected`}if(e.attributeProto!=null&&e.hasOwnProperty(`attributeProto`)){if(!Array.isArray(e.attributeProto))return`attributeProto: array expected`;for(var t=0;t<e.attributeProto.length;++t){var n=o.onnx.AttributeProto.verify(e.attributeProto[t]);if(n)return`attributeProto.`+n}}if(e.node!=null&&e.hasOwnProperty(`node`)){if(!Array.isArray(e.node))return`node: array expected`;for(var t=0;t<e.node.length;++t){var n=o.onnx.NodeProto.verify(e.node[t]);if(n)return`node.`+n}}if(e.docString!=null&&e.hasOwnProperty(`docString`)&&!a.isString(e.docString))return`docString: string expected`;if(e.opsetImport!=null&&e.hasOwnProperty(`opsetImport`)){if(!Array.isArray(e.opsetImport))return`opsetImport: array expected`;for(var t=0;t<e.opsetImport.length;++t){var n=o.onnx.OperatorSetIdProto.verify(e.opsetImport[t]);if(n)return`opsetImport.`+n}}return e.domain!=null&&e.hasOwnProperty(`domain`)&&!a.isString(e.domain)?`domain: string expected`:null},e.fromObject=function(e){if(e instanceof o.onnx.FunctionProto)return e;var t=new o.onnx.FunctionProto;if(e.name!=null&&(t.name=String(e.name)),e.input){if(!Array.isArray(e.input))throw TypeError(`.onnx.FunctionProto.input: array expected`);t.input=[];for(var n=0;n<e.input.length;++n)t.input[n]=String(e.input[n])}if(e.output){if(!Array.isArray(e.output))throw TypeError(`.onnx.FunctionProto.output: array expected`);t.output=[];for(var n=0;n<e.output.length;++n)t.output[n]=String(e.output[n])}if(e.attribute){if(!Array.isArray(e.attribute))throw TypeError(`.onnx.FunctionProto.attribute: array expected`);t.attribute=[];for(var n=0;n<e.attribute.length;++n)t.attribute[n]=String(e.attribute[n])}if(e.attributeProto){if(!Array.isArray(e.attributeProto))throw TypeError(`.onnx.FunctionProto.attributeProto: array expected`);t.attributeProto=[];for(var n=0;n<e.attributeProto.length;++n){if(typeof e.attributeProto[n]!=`object`)throw TypeError(`.onnx.FunctionProto.attributeProto: object expected`);t.attributeProto[n]=o.onnx.AttributeProto.fromObject(e.attributeProto[n])}}if(e.node){if(!Array.isArray(e.node))throw TypeError(`.onnx.FunctionProto.node: array expected`);t.node=[];for(var n=0;n<e.node.length;++n){if(typeof e.node[n]!=`object`)throw TypeError(`.onnx.FunctionProto.node: object expected`);t.node[n]=o.onnx.NodeProto.fromObject(e.node[n])}}if(e.docString!=null&&(t.docString=String(e.docString)),e.opsetImport){if(!Array.isArray(e.opsetImport))throw TypeError(`.onnx.FunctionProto.opsetImport: array expected`);t.opsetImport=[];for(var n=0;n<e.opsetImport.length;++n){if(typeof e.opsetImport[n]!=`object`)throw TypeError(`.onnx.FunctionProto.opsetImport: object expected`);t.opsetImport[n]=o.onnx.OperatorSetIdProto.fromObject(e.opsetImport[n])}}return e.domain!=null&&(t.domain=String(e.domain)),t},e.toObject=function(e,t){t||={};var n={};if((t.arrays||t.defaults)&&(n.input=[],n.output=[],n.attribute=[],n.node=[],n.opsetImport=[],n.attributeProto=[]),t.defaults&&(n.name=``,n.docString=``,n.domain=``),e.name!=null&&e.hasOwnProperty(`name`)&&(n.name=e.name),e.input&&e.input.length){n.input=[];for(var r=0;r<e.input.length;++r)n.input[r]=e.input[r]}if(e.output&&e.output.length){n.output=[];for(var r=0;r<e.output.length;++r)n.output[r]=e.output[r]}if(e.attribute&&e.attribute.length){n.attribute=[];for(var r=0;r<e.attribute.length;++r)n.attribute[r]=e.attribute[r]}if(e.node&&e.node.length){n.node=[];for(var r=0;r<e.node.length;++r)n.node[r]=o.onnx.NodeProto.toObject(e.node[r],t)}if(e.docString!=null&&e.hasOwnProperty(`docString`)&&(n.docString=e.docString),e.opsetImport&&e.opsetImport.length){n.opsetImport=[];for(var r=0;r<e.opsetImport.length;++r)n.opsetImport[r]=o.onnx.OperatorSetIdProto.toObject(e.opsetImport[r],t)}if(e.domain!=null&&e.hasOwnProperty(`domain`)&&(n.domain=e.domain),e.attributeProto&&e.attributeProto.length){n.attributeProto=[];for(var r=0;r<e.attributeProto.length;++r)n.attributeProto[r]=o.onnx.AttributeProto.toObject(e.attributeProto[r],t)}return n},e.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},e.getTypeUrl=function(e){return e===void 0&&(e=`type.googleapis.com`),e+`/onnx.FunctionProto`},e})(),e})(),t.exports=o});function Vr(e,t){if(!e)throw Error(typeof t==`string`?t:t())}function Hr(e){return new TextDecoder().decode(e)}var Ur,Wr,Gr,Kr,qr,Jr,Yr,V,Xr,Zr,Qr,$r,ei=M(()=>{"use strict";wn(),Ur=P(Br()),li(),Wr=class{static arraysEqual(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}},Gr=class{static preprocessInputShapes(e,t){return[e.length===1?[1,e[0]]:e,t.length===1?[t[0],1]:t]}static postprocessOutputShape(e,t,n){t===1&&e.splice(e.length-2,1),n===1&&e.pop()}static calcMatMulShape(e,t){return e[1]===t[0]?[e[0],t[1]]:void 0}},Kr=class e{static calcShape(e,t,n=!1){let r=e.length,i=t.length;if(r===0)return t;if(i===0)return e;let a=Math.max(e.length,t.length),o=Array(a);if(n){if(r<2||i<2)return;let n=Gr.calcMatMulShape([e[r-2],e[r-1]],[t[i-2],t[i-1]]);if(n===void 0)return;[o[a-2],o[a-1]]=n}for(let s=n?3:1;s<=a;s++){let n=r-s<0?1:e[r-s],c=i-s<0?1:t[i-s];if(n!==c&&n>1&&c>1)return;o[a-s]=Math.max(n,c)}return o}static index(t,n){let r=Array(n.length);return e.fillIndex(t,n,r),r}static fillIndex(e,t,n){let r=e.length-t.length;for(let i=0;i<t.length;i++)n[i]=e[r+i]%t[i]}static calc(t,n,r,i,a){let o=e.calcShape(t.dims,n.dims);if(o){if(i&&!V.areEqual(o,t.dims))return;let s=V.size(o),c=i?t:new ci(o,a||t.type);if(o.length===0)c.set([],r(t.get([]),n.get([])));else{let i=Array(o.length),a=Array(t.dims.length),l=Array(n.dims.length),u=0,d=0,f=!1,p=!1;t.dims.length===0&&(u=t.get([]),f=!0),n.dims.length===0&&(d=n.get([]),p=!0);let m;for(let h=0;h<s;h++){m=h;for(let e=o.length-1;e>=0;e--)i[e]=m%o[e],m=Math.floor(m/o[e]);f||(e.fillIndex(i,t.dims,a),u=t.get(a)),p||(e.fillIndex(i,n.dims,l),d=n.get(l)),c.set(i,r(u,d))}}return c}}static isValidBroadcast(e,t){let n=e.length,r=t.length;if(n>r)return!1;for(let i=1;i<=n;i++)if(e[n-i]!==1&&e[n-i]!==t[r-i])return!1;return!0}static getBroadcastDims(e,t){let n=e.length,r=[];for(let i=0;i<n;i++){let a=n-1-i,o=e[a]||1;(t[t.length-1-i]||1)>1&&o===1&&r.unshift(a)}return r}},qr=class{static getShapeOfGemmResult(e,t,n,r,i){if(e.length!==2||n.length!==2)throw Error(`shape need to be of size 2`);let a,o,s;t?(a=e[1],o=e[0]):(a=e[0],o=e[1]);let c=-1;if(r?(s=n[0],c=1):(s=n[1],c=0),n[c]!==o)throw Error(`dimension mismatch`);if(a<=0||s<=0||o<=0)throw Error(`invalid shape specified`);if(i&&!Kr.isValidBroadcast(i,[a,s]))throw Error(`gemm: invalid bias shape for broadcast`);return[a,s,o]}},Jr=class e{static tensorDataTypeFromProto(e){switch(e){case Ur.onnx.TensorProto.DataType.INT8:return`int8`;case Ur.onnx.TensorProto.DataType.UINT8:return`uint8`;case Ur.onnx.TensorProto.DataType.BOOL:return`bool`;case Ur.onnx.TensorProto.DataType.INT16:return`int16`;case Ur.onnx.TensorProto.DataType.UINT16:return`uint16`;case Ur.onnx.TensorProto.DataType.INT32:return`int32`;case Ur.onnx.TensorProto.DataType.UINT32:return`uint32`;case Ur.onnx.TensorProto.DataType.FLOAT:return`float32`;case Ur.onnx.TensorProto.DataType.DOUBLE:return`float64`;case Ur.onnx.TensorProto.DataType.STRING:return`string`;case Ur.onnx.TensorProto.DataType.INT64:return`int32`;case Ur.onnx.TensorProto.DataType.UINT64:return`uint32`;default:throw Error(`unsupported data type: ${Ur.onnx.TensorProto.DataType[e]}`)}}static tensorDataTypeStringToEnum(e){switch(e){case`int8`:return Ur.onnx.TensorProto.DataType.INT8;case`uint8`:return Ur.onnx.TensorProto.DataType.UINT8;case`bool`:return Ur.onnx.TensorProto.DataType.BOOL;case`int16`:return Ur.onnx.TensorProto.DataType.INT16;case`uint16`:return Ur.onnx.TensorProto.DataType.UINT16;case`int32`:return Ur.onnx.TensorProto.DataType.INT32;case`uint32`:return Ur.onnx.TensorProto.DataType.UINT32;case`float32`:return Ur.onnx.TensorProto.DataType.FLOAT;case`float64`:return Ur.onnx.TensorProto.DataType.DOUBLE;case`string`:return Ur.onnx.TensorProto.DataType.STRING;case`int64`:return Ur.onnx.TensorProto.DataType.INT64;case`uint64`:return Ur.onnx.TensorProto.DataType.UINT64;default:throw Error(`unsupported data type: ${e}`)}}static tensorDimsFromProto(e){return e.map(e=>Cn.isLong(e)?e.toNumber():e)}static tensorValueTypeFromProto(t){return{tensorType:e.tensorDataTypeFromProto(t.elemType),shape:{dims:e.tensorDimsFromProto(t.shape.dim.map(e=>e.dimValue))}}}static tensorDimsFromORTFormat(e){let t=[];for(let n=0;n<e.dimsLength();n++)t.push(Yr.longToNumber(e.dims(n)));return t}static tensorAttributesFromORTFormat(e){let t=[];for(let n=0;n<e.attributesLength();n++)t.push(e.attributes(n));return t}},Yr=class{static longToNumber(e){return Cn.isLong(e)?e.toNumber():typeof e==`bigint`?Number(e):e}static isLong(e){return Cn.isLong(e)||typeof e==`bigint`}},V=class e{static size(t){return e.getSizeFromDimensionRange(t,0,t.length)}static sizeFromDimension(t,n){if(n<0||n>t.length)throw Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return e.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return e.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(e,t,n){let r=1;for(let i=t;i<n;i++){if(e[i]<=0)throw Error(`cannot get valid size from specified dimension range. Most likely the range contains 0 or negative values in them.`);r*=e[i]}return r}static computeStrides(e){let t=e.length;if(t===0)return[];if(t===1)return[1];let n=Array(t);n[t-1]=1,n[t-2]=e[t-1];for(let r=t-3;r>=0;--r)n[r]=n[r+1]*e[r+1];return n}static transpose(e){return e.slice().reverse()}static indicesToOffset(e,t,n){n===void 0&&(n=e.length);let r=0;for(let i=0;i<n;++i)r+=t[i]*e[i];return r}static offsetToIndices(e,t){let n=t.length;if(n===0)return[];if(n===1)return[e*t[0]];let r=Array(t.length);for(let n=0;n<r.length-1;++n)r[n]=Math.floor(e/t[n]),e-=r[n]*t[n];return r[r.length-1]=e,r}static normalizeAxis(e,t){if(e<-t&&e>=t)throw Error(`unsupported axis for this operation.`);return e<0?e+t:e}static normalizeAxes(e,t){return e.map(e=>this.normalizeAxis(e,t))}static incrementIndex(e,t,n){if(t.length===0||e.length===0)throw Error(`Index incrementing unsupported for scalar Tensor`);if(n===void 0)n=t.length;else if(n<=0||n>t.length)throw Error(`Incorrect axis to increment on`);for(let r=n-1;r>=0&&(e[r]++,!(e[r]<t[r]));--r)e[r]=0}static calculateReshapedDims(t,n){if(n.length===0){if(t.length===0||e.size(t)===1)return[];throw Error(`cannot reshape to a scalar Tensor`)}let r=n.length,i=Array(r),a=-1,o=1;for(let e=0;e<r;e++){if(n[e]<-1)throw Error(`a dimension in shape hints cannot be less than -1`);if(n[e]===-1){if(a!==-1)throw Error(`at most one dimension in shape hints can be -1`);a=e}else{if(n[e]===0){if(e>=t.length)throw Error(`the dimension with value zero exceeds the dimension size of the input tensor`);i[e]=t[e]}else i[e]=n[e];o*=i[e]}}let s=e.size(t);if(a!==-1){if(s%o!==0)throw Error(`the input tensor cannot be reshaped to the requested shape. Input shape: [${t}] Output shape: [${n}]`);i[a]=s/o}else if(o!==s)throw Error(`reshapedDims and originalDims don't have matching sizes`);return i}static sortBasedOnPerm(e,t){return t?t.map(t=>e[t]):e.slice().reverse()}static padShape(e,t){let n=e.length;return e.map((e,r)=>e+t[r]+t[r+n])}static areEqual(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}static validateDimsAndCalcSize(e){if(e.length>6)throw TypeError(`Only rank 0 to 6 is supported for tensor shape.`);let t=1;for(let n of e){if(!Number.isInteger(n))throw TypeError(`Invalid shape: ${n} is not an integer`);if(n<0||n>2147483647)throw TypeError(`Invalid shape: length ${n} is not allowed`);t*=n}return t}static flattenShape(e,t){t<0&&(t+=e.length);let n=e.reduce((e,t)=>e*t,1),r=e.slice(t).reduce((e,t)=>e*t,1);return[n/r,r]}static squeezeShape(t,n){let r=[];n=e.normalizeAxes(n,t.length);for(let e=0;e<t.length;e++){let i=n.indexOf(e)>=0;if(i&&t[e]!==1)throw Error(`squeeze an axis of size different than 1`);(n.length===0&&t[e]>1||n.length>0&&!i)&&r.push(t[e])}return r}static unsqueezeShape(t,n){let r=Array(t.length+n.length);r.fill(0);for(let t=0;t<n.length;t++){let i=e.normalizeAxis(n[t],r.length);if(i>=r.length)throw Error(`'axes' has an out of range axis`);if(r[i]!==0)throw Error(`'axes' has a duplicate axis`);r[i]=1}let i=0;for(let e=0;e<r.length;e++)r[e]===0&&(r[e]=t[i++]);if(i!==t.length)throw Error(`the unsqueezed dimension could not be established`);return r}},Xr=class e{static splitShape(t,n,r,i){if(r.length===0){if(!i)throw Error(`need to know number of outputs when the 'split' attribute is not specified`);e.determineSplit(t[n],i,r)}let a=[],o=[0];for(let e=0;e<r.length;++e){e!==0&&o.push(o[e-1]+r[e-1]);let i=t.slice();i[n]=r[e],a.push(i)}return[a,o]}static determineSplit(e,t,n){if(e%t!==0)throw Error(`cannot split tensor to equal sized parts`);for(let r=0;r<t;++r)n.push(e/t)}},Zr=class e{static adjustPoolAttributes(e,t,n,r,i,a){if(!e&&n.length!==t.length-2)throw Error(`length of specified kernel shapes should be 2 less than length of input dimensions`);if(e)for(let e=0;e<t.length-2;e++)e>=n.length?n.push(t[e+2]):n[e]=t[e+2];for(let e=0;e<n.length;e++)if(e<r.length){if(r[e]<0)throw Error(`strides should be greater than or equal to 1`)}else r.push(1);for(let e=0;e<n.length;e++)if(e<i.length){if(i[e]<0)throw Error(`dilations should be greater than or equal to 1`)}else i.push(1);for(let e=0;e<n.length*2;e++)if(e<a.length){if(a[e]<0)throw Error(`pad should be greater than or equal to 1`)}else a.push(0);for(let e=0;e<n.length;e++){if(n[e]<=0)throw Error(`kernel shapes need to be greater than 0`);if(a[e]>=n[e]||a[e+n.length]>=n[e])throw Error(`pads should be smaller than kernel`)}}static adjustPadsBasedOnAutoPad(t,n,r,i,a,o){if(o){if(a.length!==2*(t.length-2))throw Error(`length of pads should be twice the length of data dimensions`);if(n.length!==t.length-2)throw Error(`length of strides should be the length of data dimensions`);if(i.length!==t.length-2)throw Error(`length of kernel shapes should be the length of data dimensions`);for(let s=0;s<t.length-2;s++)e.adjustPadAndReturnShape(t[s+2],n[s],r[s],i[s],a,s,s+t.length-2,o)}}static computePoolOutputShape(t,n,r,i,a,o,s,c=0){if(n.length<=0)throw Error(`input shape must be of size greater than 0`);let l=[n[0],n[1]];return e.computeShapeHelper(t,n,l,r,i,a,o,s,c),l}static computeConvOutputShape(t,n,r,i,a,o,s){if(t.length<=0||n.length<=0)throw Error(`invalid input tensor dims or invalid filter tensor dims`);let c=[t[0],n[0]];return e.computeShapeHelper(!1,t,c,r,i,a,o,s),c}static computeShapeHelper(t,n,r,i,a,o,s,c,l=0){if(t)for(let e=0;e<n.length-2;e++)r.push(1);else for(let t=0;t<n.length-2;t++)r.push(e.adjustPadAndReturnShape(n[t+2],i[t],a[t],o[t],s,t,t+n.length-2,c,l))}static computeOutputSize(e,t,n,r,i){let a=Math.floor(e/t)+1;return i===1&&(a=Math.ceil(e/t)+1,(a-1)*t>=n+r&&--a),a}static adjustPadAndReturnShape(t,n,r,i,a,o,s,c,l=0){let u=r*(i-1)+1;if(c&&c!==`NOTSET`)switch(c){case`VALID`:return a[o]=0,a[s]=0,e.computeOutputSize(t-u,n,t,0,l);case`SAME_LOWER`:case`SAME_UPPER`:if(r!==1)throw Error(`Dilation not supported for SAME_UPPER or SAME_LOWER`);{let r=(Math.floor((t+n-1)/n)-1)*n+i-t;return a[o]=Math.floor(c===`SAME_LOWER`?(r+1)/2:r/2),a[s]=r-a[o],e.computeOutputSize(t+a[o]+a[s]-u,n,t,a[o],l)}default:throw Error(`Unsupported AutoPad type`)}else return e.computeOutputSize(t+a[o]+a[s]-u,n,t,a[o],l)}},Qr=-34028234663852886e22,$r=34028234663852886e22});function ti(e){switch(e){case`bool`:case`int8`:case`uint8`:return 1;case`int16`:case`uint16`:return 2;case`int32`:case`uint32`:case`float32`:return 4;case`float64`:return 8;default:throw Error(`cannot calculate sizeof() on type ${e}`)}}function ni(e){switch(e){case H.onnx.TensorProto.DataType.UINT8:case H.onnx.TensorProto.DataType.INT8:case H.onnx.TensorProto.DataType.BOOL:return 1;case H.onnx.TensorProto.DataType.UINT16:case H.onnx.TensorProto.DataType.INT16:return 2;case H.onnx.TensorProto.DataType.FLOAT:case H.onnx.TensorProto.DataType.INT32:case H.onnx.TensorProto.DataType.UINT32:return 4;case H.onnx.TensorProto.DataType.INT64:case H.onnx.TensorProto.DataType.DOUBLE:case H.onnx.TensorProto.DataType.UINT64:return 8;default:throw Error(`cannot calculate sizeof() on type ${H.onnx.TensorProto.DataType[e]}`)}}function ri(e,t){return new(ii(t))(e)}function ii(e){switch(e){case`bool`:case`uint8`:return Uint8Array;case`int8`:return Int8Array;case`int16`:return Int16Array;case`uint16`:return Uint16Array;case`int32`:return Int32Array;case`uint32`:return Uint32Array;case`int64`:return BigInt64Array;case`float32`:return Float32Array;case`float64`:return Float64Array;default:throw Error(`unspecified error`)}}function ai(e,t){if(t===H.onnx.TensorProto.DataType.INT64||t===yr.TensorDataType.INT64){if(e.greaterThanOrEqual(2147483648)||e.lessThan(-2147483648))throw TypeError(`int64 is not supported`)}else if(t===H.onnx.TensorProto.DataType.UINT32||t===yr.TensorDataType.UINT32||t===H.onnx.TensorProto.DataType.UINT64||t===yr.TensorDataType.UINT64){if(e.greaterThanOrEqual(4294967296)||e.lessThan(0))throw TypeError(`uint64 is not supported`)}else throw TypeError(`not a LONG type: ${H.onnx.TensorProto.DataType[t]}`);return e.toNumber()}function oi(e,t,n){switch(t){case H.onnx.TensorProto.DataType.BOOL:case H.onnx.TensorProto.DataType.UINT8:return e.getUint8(n);case H.onnx.TensorProto.DataType.INT8:return e.getInt8(n);case H.onnx.TensorProto.DataType.UINT16:return e.getUint16(n,!0);case H.onnx.TensorProto.DataType.INT16:return e.getInt16(n,!0);case H.onnx.TensorProto.DataType.FLOAT:return e.getFloat32(n,!0);case H.onnx.TensorProto.DataType.INT32:return e.getInt32(n,!0);case H.onnx.TensorProto.DataType.UINT32:return e.getUint32(n,!0);case H.onnx.TensorProto.DataType.INT64:return ai(Cn.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!1),t);case H.onnx.TensorProto.DataType.DOUBLE:return e.getFloat64(n,!0);case H.onnx.TensorProto.DataType.UINT64:return ai(Cn.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!0),t);default:throw Error(`cannot read from DataView for type ${H.onnx.TensorProto.DataType[t]}`)}}var si,H,ci,li=M(()=>{"use strict";si=P(Xt()),wn(),Cr(),H=P(Br()),ei(),ci=class e{constructor(e,t,n,r,i,a=si.Guid.create()){this.dims=e,this.type=t,this.dataProvider=n,this.asyncDataProvider=r,this.cache=i,this.dataId=a,this.size=V.validateDimsAndCalcSize(e);let o=this.size,s=n===void 0&&r===void 0&&i===void 0;if(i!==void 0&&i.length!==o)throw RangeError(`Input dims doesn't match data length.`);if(t===`string`){if(i!==void 0&&(!Array.isArray(i)||!i.every(e=>typeof e==`string`)))throw TypeError(`cache should be a string array`);s&&(this.cache=Array(o))}else{if(i!==void 0){let e=ii(t);if(!(i instanceof e))throw TypeError(`cache should be type ${e.name}`)}if(s){let e=new ArrayBuffer(o*ti(t));this.cache=ri(e,t)}}}get data(){if(this.cache===void 0){let e=this.dataProvider(this.dataId);if(e.length!==this.size)throw Error(`Length of data provided by the Data Provider is inconsistent with the dims of this Tensor.`);this.cache=e}return this.cache}get stringData(){if(this.type!==`string`)throw TypeError(`data type is not string`);return this.data}get integerData(){switch(this.type){case`uint8`:case`int8`:case`uint16`:case`int16`:case`int32`:case`uint32`:case`bool`:return this.data;default:throw TypeError(`data type is not integer (uint8, int8, uint16, int16, int32, uint32, bool)`)}}get floatData(){switch(this.type){case`float32`:case`float64`:return this.data;default:throw TypeError(`data type is not float (float32, float64)`)}}get numberData(){if(this.type!==`string`)return this.data;throw TypeError(`type cannot be non-number (string)`)}get(e){return this.data[V.indicesToOffset(e,this.strides)]}set(e,t){this.data[V.indicesToOffset(e,this.strides)]=t}async getData(){return this.cache===void 0&&(this.cache=await this.asyncDataProvider(this.dataId)),this.cache}get strides(){return this._strides||=V.computeStrides(this.dims),this._strides}static fromProto(t){if(!t)throw Error(`cannot construct Value from an empty tensor`);let n=Jr.tensorDataTypeFromProto(t.dataType),r=Jr.tensorDimsFromProto(t.dims),i=new e(r,n);if(n===`string`)t.stringData.forEach((e,t)=>{i.data[t]=Hr(e)});else if(t.rawData&&typeof t.rawData.byteLength==`number`&&t.rawData.byteLength>0){let e=i.data,n=new DataView(t.rawData.buffer,t.rawData.byteOffset,t.rawData.byteLength),r=ni(t.dataType),a=t.rawData.byteLength/r;if(t.rawData.byteLength%r!==0)throw Error(`invalid buffer length`);if(e.length!==a)throw Error(`buffer length mismatch`);for(let i=0;i<a;i++){let a=oi(n,t.dataType,i*r);e[i]=a}}else{let e;switch(t.dataType){case H.onnx.TensorProto.DataType.FLOAT:e=t.floatData;break;case H.onnx.TensorProto.DataType.INT32:case H.onnx.TensorProto.DataType.INT16:case H.onnx.TensorProto.DataType.UINT16:case H.onnx.TensorProto.DataType.INT8:case H.onnx.TensorProto.DataType.UINT8:case H.onnx.TensorProto.DataType.BOOL:e=t.int32Data;break;case H.onnx.TensorProto.DataType.INT64:e=t.int64Data;break;case H.onnx.TensorProto.DataType.DOUBLE:e=t.doubleData;break;case H.onnx.TensorProto.DataType.UINT32:case H.onnx.TensorProto.DataType.UINT64:e=t.uint64Data;break;default:throw Error(`unspecific error`)}if(e==null)throw Error(`failed to populate data from a tensorproto value`);let n=i.data;if(n.length!==e.length)throw Error(`array length mismatch`);for(let r=0;r<e.length;r++){let i=e[r];Cn.isLong(i)?n[r]=ai(i,t.dataType):n[r]=i}}return i}static fromData(t,n,r){return new e(n,r,void 0,void 0,t)}static fromOrtTensor(t){if(!t)throw Error(`cannot construct Value from an empty tensor`);let n=Jr.tensorDimsFromORTFormat(t),r=Jr.tensorDataTypeFromProto(t.dataType()),i=new e(n,r);if(r===`string`)for(let e=0;e<t.stringDataLength();e++)i.data[e]=t.stringData(e);else if(t.rawDataArray()&&typeof t.rawDataLength()==`number`&&t.rawDataLength()>0){let e=i.data,n=new DataView(t.rawDataArray().buffer,t.rawDataArray().byteOffset,t.rawDataLength()),r=ni(t.dataType()),a=t.rawDataLength()/r;if(t.rawDataLength()%r!==0)throw Error(`invalid buffer length`);if(e.length!==a)throw Error(`buffer length mismatch`);for(let i=0;i<a;i++){let a=oi(n,t.dataType(),i*r);e[i]=a}}return i}}});function U(e){return e===1?pi:mi}function ui(e){let t=U(e);return`${t.version}
      precision highp float;
      ${t.attribute} vec3 position;
      ${t.attribute} vec2 textureCoord;

      ${t.varyingVertex} vec2 TexCoords;

      void main()
      {
          gl_Position = vec4(position, 1.0);
          TexCoords = textureCoord;
      }`}function di(e){let t=U(e);return`${t.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${t.varyingFrag} vec2 TexCoords;
    ${t.outputDeclaration}
    const vec2 halfCR = vec2(0.5, 0.5);

    // Custom vector types to handle higher dimenalities.
    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    `}function fi(e,t){return`
  void main() {
    int indices[${t}];
    toVec(TexCoords, indices);
    vec4 result = vec4(process(indices));
    ${U(e).output} = result;
  }
  `}var pi,mi,hi=M(()=>{"use strict";pi={version:``,attribute:`attribute`,varyingVertex:`varying`,varyingFrag:`varying`,texture2D:`texture2D`,output:`gl_FragColor`,outputDeclaration:``},mi={version:`#version 300 es`,attribute:`in`,varyingVertex:`out`,varyingFrag:`in`,texture2D:`texture`,output:`outputColor`,outputDeclaration:`out vec4 outputColor;`}}),gi=M(()=>{"use strict";});async function _i(e,t=e=>0,n){return new Promise((r,i)=>{let a=0,o=()=>{if(e()){r();return}a++;let s=t(a);n!=null&&a>=n?i():setTimeout(o,s)};o()})}function vi(e){return Vr(typeof e<`u`&&e.length!==0,()=>`empty string found for sampler name`),`get`+e.charAt(0).toUpperCase()+e.slice(1)}function yi(e){return Vr(typeof e<`u`&&e.length!==0,()=>`empty string found for sampler name`),`get`+e.charAt(0).toUpperCase()+e.slice(1)+`AtOutCoords`}function bi(e,t){let n=JSON.parse(JSON.stringify(e));return n=t,n}function xi(e,t){return t.map(t=>e[t]).join(`, `)}function Si(e){if(e<=1)return`int`;if(e===2)return`ivec2`;if(e===3)return`ivec3`;if(e===4)return`ivec4`;if(e===5)return`ivec5`;if(e===6)return`ivec6`;throw Error(`GPU for rank ${e} is not yet supported`)}function Ci(e=6){return[`x`,`y`,`z`,`w`,`u`,`v`].slice(0,e)}var wi=M(()=>{"use strict";ei()});function Ti(e,t){return Ci(t).map(t=>`${e}.${t}`)}function Ei(e,t){return t===1?[e]:Ti(e,t)}function Di(){return`
    float getChannel(vec4 frag, int dim) {
      int modCoord = imod(dim, 2);
      return modCoord == 0 ? frag.r : frag.g;
    }

    float getChannel(vec4 frag, vec2 innerDims) {
      vec2 modCoord = mod(innerDims, 2.);
      return modCoord.x == 0. ?
        (modCoord.y == 0. ? frag.r : frag.g) :
        (modCoord.y == 0. ? frag.b : frag.a);
    }
  `}var Oi=M(()=>{"use strict";wi()});function ki(e,t,n){if(e===0)return`false`;if(e===1)return`rc > ${t[0]}`;let r=``;for(let i=e-2;i<e;i++)r+=`${n[i]} >= ${t[i-e+2]}`,i<e-1&&(r+=`||`);return r}function Ai(e,t){let n=e.length;if(n===0)return`getA(), 0, 0, 0`;if(n===1)return`getA(rc),
            rc + 1 >= ${e[0]} ? 0. : getA(rc + 1),
            0, 0`;let r=``;if(n>2)for(let e=0;e<n-2;++e)r+=`${t[e]},`;return`getA(${r}r, c),
          rEdge ? 0. : getA(${r}rp1, c),
          cEdge ? 0. : getA(${r}r, cp1),
          rEdge || cEdge ? 0. : getA(${r}rp1, cp1)`}function ji(e,t,n,r){return e===0||e===1?``:`
    int r = ${t[e-2]};
    int c = ${t[e-1]};
    int rp1 = ${t[e-2]} + 1;
    int cp1 = ${t[e-1]} + 1;
    bool rEdge = rp1 >= ${r};
    bool cEdge = cp1 >= ${n};
    `}var Mi,Ni,Pi,Fi=M(()=>{"use strict";hi(),gi(),wi(),Oi(),Mi={name:`pack`,inputNames:[`A`],inputTypes:[1]},Ni=(e,t)=>{let n=U(e.session.backend.glContext.version),r=t.dims,i=r.length,a=t.dims.length,o=Si(a),s=Ei(`rc`,a),c=ji(a,s,r[r.length-2],r[r.length-1]),l;l=i===0?[1,1]:i===1?[r[0],1]:[r[a-1],r[a-2]];let u=ki(a,l,s),d=Ai(r,s),f=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${u}) {
            ${n.output} = vec4(0);
          } else {
            ${c}

            ${n.output} = vec4(${d});
          }
        }
      `;return{...Mi,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:2},shaderSource:f}},Pi=(e,t)=>({...Mi,get:()=>Ni(e,t)})});function Ii(e){if(e.length===0)return[1,1,1];let t=1;for(let n=0;n<e.length-2;++n)t*=e[n];return[t,e.length>1?e[e.length-2]:1,e[e.length-1]]}function Li(e,t){let n=!1;return n=e.length===0||t.length===0?!0:e.length<2||t.length<2?e[e.length-1]===t[t.length-1]:e[e.length-1]===t[t.length-1]&&e[e.length-2]===t[t.length-2],n}function Ri(e){let t=V.computeStrides(e),n=[`b`,`r`,`c`],r=`index`;return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t.map((e,i)=>`${`int ${n[i]} = ${r} / ${e}`}; ${i===t.length-1?`int ${n[i+1]} = ${r} - ${n[i]} * ${e}`:`index -= ${n[i]} * ${e}`};`).join(``)}
      return ivec3(b, r, c);
    }
  `}function zi(e){let t=V.computeStrides(e);return`
  int getFlattenedIndex(ivec3 coords) {
    // reverse y, z order
    return coords.x * ${t[0]} + coords.z * ${t[1]} + coords.y;
  }
`}var Bi,Vi,Hi,Ui=M(()=>{"use strict";ei(),hi(),gi(),Oi(),Bi=e=>({name:`Reshape (packed)`,inputTypes:[2],inputNames:[`A`],cacheHint:`${e}`}),Vi=(e,t,n,r)=>{let i=t.dims,a=r,o=``;for(let e=0;e<4;e++){let t=``;switch(e){case 0:t=`outputCoords = rc;`;break;case 1:t=`outputCoords = ivec3(rc.x, rc.y+1, rc.z);`;break;case 2:t=`outputCoords = ivec3(rc.x, rc.y, rc.z+1);`;break;case 3:t=`outputCoords = ivec3(rc.x, rc.y+1, rc.z+1);`;break;default:throw Error()}o+=`
        ${t}
        ${e>0?`if(outputCoords.y < rows && outputCoords.z < cols){`:``}
          int flattenedIndex = getFlattenedIndex(outputCoords);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flattenedIndex);
          vec2 innerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${e}] = getChannel(getA(inputRC.x, inputRC.y, inputRC.z), innerDims);

        ${e>0?`}`:``}
      `}let s=U(e.session.backend.glContext.version),c=`
      ${Ri(i)}
      ${zi(a)}
      ${Di()}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.0);

        ivec3 outputCoords;
        int rows = ${a[2]};
        int cols = ${a[1]};

        ${o}
        ${s.output} = result;
      }
    `;return{...n,output:{dims:a,type:t.type,textureType:2},shaderSource:c,hasMain:!0}},Hi=(e,t,n)=>{let r=Bi(n);return{...r,get:()=>Vi(e,t,r,n)}}}),Wi,Gi=M(()=>{"use strict";hi(),gi(),Wi=(e,t)=>{let n=t.shape,r=U(e.session.backend.glContext.version),i=`
    const float FLOAT_MAX = 1.70141184e38;
    const float FLOAT_MIN = 1.17549435e-38;

    bool isNaN(float val) {
      return (val < 1.0 || 0.0 < val || val == 0.0) ? false : true;
    }

    highp vec4 encodeAsUint8(highp float v) {
      if (isNaN(v)) {
        return vec4(255, 255, 255, 255);
      }

      highp float av = abs(v);

      if(av < FLOAT_MIN) {
        return vec4(0.0, 0.0, 0.0, 0.0);
      } else if(v > FLOAT_MAX) {
        return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
      } else if(v < -FLOAT_MAX) {
        return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
      }

      highp vec4 c = vec4(0,0,0,0);

      highp float e = floor(log2(av));
      highp float m = exp2(fract(log2(av))) - 1.0;

      c[2] = floor(128.0 * m);
      m -= c[2] / 128.0;
      c[1] = floor(32768.0 * m);
      m -= c[1] / 32768.0;
      c[0] = floor(8388608.0 * m);

      highp float ebias = e + 127.0;
      c[3] = floor(ebias / 2.0);
      ebias -= c[3] * 2.0;
      c[2] += floor(ebias) * 128.0;

      c[3] += 128.0 * step(0.0, -v);

      return c / 255.0;
    }

    void main() {
      float value = ${r.texture2D}(X,TexCoords).r;
      ${r.output} = encodeAsUint8(value);
    }`,a={name:`Uint8Encode`,inputTypes:[0],inputNames:[`X`],output:{dims:n,type:t.tensor.type,textureType:3},shaderSource:i,hasMain:!0};return e.executeProgram(a,[t.tensor])}});function Ki(e,t){if(e===1)return`rc`;let n=``;for(let r=0;r<e;r++)n+=t[r],r<e-1&&(n+=`,`);return n}var qi,Ji,Yi,Xi=M(()=>{"use strict";hi(),gi(),wi(),Oi(),qi={name:`unpack`,inputNames:[`A`],inputTypes:[2]},Ji=(e,t)=>{let n=t.dims.length,r=Ei(`rc`,n),i=r.slice(-2),a=Si(n),o=Di(),s=t.dims.length===0?``:Ki(n,r),c=n<=1?`rc`:`vec2(${i.join(`,`)})`,l=`
    ${o}
    void main() {
      ${a} rc = getOutputCoords();

       // Sample the texture with the coords to get the rgba channel value.
       vec4 packedInput = getA(${s});

       ${U(e.session.backend.glContext.version).output} = vec4(getChannel(packedInput, ${c}), 0, 0, 0);
     }
   `;return{...qi,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:l}},Yi=(e,t)=>({...qi,get:()=>Ji(e,t)})}),Zi,Qi,$i,ea=M(()=>{"use strict";Kt(),Zi=class{constructor(e,t=1){if(t===1)this.internalFormat=e.R32F,this.format=e.RED,this.textureType=e.FLOAT,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA32F,this.format=e.RGBA,this.textureType=e.FLOAT,this.channelSize=t;else throw Error(`Invalid number of channels: ${t}`)}encode(e,t){let n,r;return e.constructor!==Float32Array&&(Vt.warning(`Encoder`,`data was not of type Float32; creating new Float32Array`),r=new Float32Array(e)),t*this.channelSize>e.length?(Vt.warning(`Encoder`,`Source data too small. Allocating larger array`),r=e,n=this.allocate(t*this.channelSize),r.forEach((e,t)=>n[t]=e)):(r=e,n=r),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((e,t)=>t%4==0).subarray(0,t):e.subarray(0,t)}},Qi=class{constructor(e,t=1,n){if(t!==1&&t!==4)throw Error(`Invalid number of channels: ${t}`);this.internalFormat=e.RGBA,this.format=e.RGBA,this.channelSize=t,this.textureType=n||e.FLOAT}encode(e,t){let n=e;return this.channelSize===1&&(Vt.verbose(`Encoder`,`Exploding into a larger array`),n=this.allocate(t),e.forEach((e,t)=>n[t*4]=e)),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((e,t)=>t%4==0).subarray(0,t):e.subarray(0,t)}},$i=class{constructor(e,t=1){if(this.channelSize=4,t===1)this.internalFormat=e.ALPHA,this.format=e.ALPHA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA,this.format=e.RGBA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else throw Error(`Invalid number of channels: ${t}`)}encode(e,t){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}allocate(e){return new Uint8Array(e*this.channelSize)}decode(e,t){if(e instanceof Uint8Array)return e.subarray(0,t);throw Error(`Invalid array type: ${e.constructor}`)}}}),ta,na,ra,ia=M(()=>{"use strict";ei(),gi(),ta=(e,t,n)=>{let r=n===0||n===1?1:4,i=n===2,a=n===1||n===2,o=n===4?t.length-1:void 0,s=n===4?t.map((e,n)=>n===t.length-1?e*4:e):void 0;return ra(e,t,r,s,{isPacked:i,reverseWH:a,breakAxis:o})},na=(e,t,n)=>{let r=ta(e,t,n);return[r.width,r.height]},ra=(e,t,n=1,r,i)=>{let a=!!(i&&i.isPacked),[o,s]=e.computeTextureWH(a&&r||t,i),c=t.length,l=t.slice(0);if(c===0&&(l=[1]),n===1)r=t;else if(a){if(n!==4)throw Error(`a packed texture must be 4-channel`);r=t,c>0&&(l[c-1]=Math.ceil(l[c-1]/2)),c>1&&(l[c-2]=Math.ceil(l[c-2]/2))}else if(!r)throw Error(`Unpacked shape is needed when using channels > 1`);return{width:o,height:s,channels:n,isPacked:a,shape:l,strides:V.computeStrides(l),unpackedShape:r,reversedWH:i&&i.reverseWH}}}),aa,oa,sa=M(()=>{"use strict";Kt(),li(),ei(),Fi(),Ui(),Gi(),Xi(),ea(),ia(),gi(),aa=(e,t)=>{let n=t.map(e=>`${e.unpackedShape.join(`,`)};${e.width}x${e.height}`).join(`_`),r=e.name;return e.cacheHint&&(r+=`[`+e.cacheHint+`]`),r+=`:`+n,r},oa=class{constructor(e){this.session=e,this.packedTextureDataCache=/* @__PURE__ */ new Map,this.unpackedTextureDataCache=/* @__PURE__ */ new Map}calculateTextureWidthAndHeight(e,t){return na(this.session.layoutStrategy,e,t)}executeProgram(e,t){if(t.length<e.inputNames.length)throw Error(`Input size mustn't be less than ${e.inputNames.length}.`);if(e.inputNames.length!==e.inputTypes.length)throw Error(`input names size does not match input types`);let n=[];for(let r=0;r<e.inputNames.length;++r)n[r]=this.getOrCreateTextureData(t[r],e.inputTypes[r]);let r=aa(e,n),i=this.session.programManager.getArtifact(r),a=i?i.programInfo:typeof e.get==`function`?e.get():e,o=ta(this.session.layoutStrategy,a.output.dims,a.output.textureType),s=this.createTextureData(o,a.output.type);return i||(i=this.session.programManager.build(a,n,s),this.session.programManager.setArtifact(r,i)),this.runProgram(i,n,s),s}run(e,t){return this.executeProgram(e,t).tensor}runProgram(e,t,n){for(let n=0;n<t.length;++n)if(!!t[n].isPacked!=(e.programInfo.inputTypes[n]===2))throw Error(`input[${n}] property packed inconsistent`);if(!!n.isPacked!=(e.programInfo.output.textureType===2))throw Error(`output property packed inconsistent`);this.session.programManager.run(e,t,n)}getOrCreateTextureData(e,t){let n=this.getTextureData(e.dataId,t===2);if(!n&&(n=this.getTextureData(e.dataId,t!==2),n))return t===2?this.pack(n):this.unpack(n);if(!n){let r=ta(this.session.layoutStrategy,e.dims,t);if(t===4){let n=e.dims;if(n.length===4){let r=[n[0],Math.ceil(n[1]*n[2]*n[3]/4)],i=ta(this.session.layoutStrategy,r,t),a=e.numberData;if(n[1]*n[2]*n[3]%4!=0){let t=n[0],r=n[1]*n[2]*n[3],i=Math.ceil(r*1/4)*4,o=t*i;a=new Float32Array(o);for(let n=0;n<t;++n){let t=n*r,o=n*i+n%1*r;a.set(e.numberData.subarray(t,t+r),o)}}return this.createTextureData(i,e.type,a,e,1)}}if(t===2){let t=ra(this.session.layoutStrategy,e.dims,1,[],{reverseWH:!0}),r=this.createTextureData(t,e.type,e.numberData,e,1);n=this.pack(r)}else n=this.createTextureData(r,e.type,e.numberData,e,1)}return n}createTextureDataFromLayoutBindTensor(e,t,n,r){return this.createTextureData(e,t,n,r,1)}createTextureData(e,t,n,r,i){Vt.verbose(`InferenceHandler`,`Creating TextureData: layout:[${JSON.stringify(e)}]`);let a=this.session.textureManager.createTextureFromLayout(t,e,n,i);return this.createTextureDataFromTexture(e,t,a,r)}reshapeUnpacked(e,t){let n=this.getOrCreateTextureData(e,0),r={channels:n.channels,height:n.height,width:n.width,shape:t.length===0?[1]:t,strides:V.computeStrides(t),unpackedShape:t};return this.createTextureDataFromTexture(r,e.type,n.texture).tensor}reshapePacked(e,t){let n=this.getOrCreateTextureData(e,2);if(Li(e.dims,t)){let r={channels:n.channels,height:n.height,width:n.width,shape:t.length===0?[1]:t,strides:V.computeStrides(t),unpackedShape:t,isPacked:!0};return this.createTextureDataFromTexture(r,e.type,n.texture).tensor}let r=Ii(e.dims),i=Ii(t),a=this.reshapePacked(e,r),o=this.run(Hi(this,a,i),[a]);return this.reshapePacked(o,t)}cast(e,t){let n=this.getOrCreateTextureData(e,0);return this.createTextureDataFromTexture(n,t,n.texture).tensor}createTextureDataFromTexture(e,t,n,r,i){let a={...e,tensor:r||new ci(e.unpackedShape,t,e=>this.readTexture(a),async e=>this.readTextureAsync(a),void 0,i),texture:n};return this.setTextureData(a.tensor.dataId,a,e.isPacked),a}getTextureData(e,t=!1){return this.session.isInitializer(e)?this.session.getTextureData(e,t):t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){this.session.isInitializer(e)?this.session.setTextureData(e,t,n):(n?this.packedTextureDataCache:this.unpackedTextureDataCache).set(e,t)}isTextureLayoutCached(e,t=!1){return!!this.getTextureData(e.dataId,t)}dispose(){this.session.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.packedTextureDataCache=/* @__PURE__ */ new Map,this.unpackedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.unpackedTextureDataCache=/* @__PURE__ */ new Map}readTexture(e){return e.isPacked?this.readTexture(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTexture(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(Wi(this,e))}async readTextureAsync(e){return e.isPacked?this.readTextureAsync(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTextureAsync(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(Wi(this,e))}pack(e){return this.executeProgram(Pi(this,e.tensor),[e.tensor])}unpack(e){return this.executeProgram(Yi(this,e.tensor),[e.tensor])}}}),ca,la,ua=M(()=>{"use strict";ca=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(`;`),this.key}},la=e=>new ca(e)}),da,fa,pa,ma,ha,ga=M(()=>{"use strict";ua(),hi(),gi(),da={name:`BatchNormalization`,inputNames:[`A`,`Scale`,`B`,`Mean`,`Variance`],inputTypes:[0,0,0,0,0]},fa=(e,t,n)=>(ha(t),[e.run({...da,cacheHint:n.cacheKey,get:()=>ma(e,t,n)},t)]),pa=e=>{let t=e.attributes.getFloat(`epsilon`,1e-5),n=e.attributes.getFloat(`momentum`,.9),r=e.attributes.getInt(`spatial`,1);return la({epsilon:t,momentum:n,spatial:r})},ma=(e,t,n)=>{let r=U(e.session.backend.glContext.version),i=t[0].dims.length,[a,o]=e.calculateTextureWidthAndHeight(t[1].dims,0),s=`
  float process(int[${i}] indices) {
    vec2 position = offsetToCoords(indices[1], ${a}, ${o});
    float scale = getColorAsFloat(${r.texture2D}(Scale, position));
    float mean = getColorAsFloat(${r.texture2D}(Mean, position));
    float variance = getColorAsFloat(${r.texture2D}(Variance, position));
    float b = getColorAsFloat(${r.texture2D}(B, position));

    return scale * ( (_A(indices) - mean) / sqrt(variance + float(${n.epsilon})) ) + b;
  }`;return{...da,output:{dims:t[0].dims,type:t[0].type,textureType:0},shaderSource:s}},ha=e=>{if(!e||e.length!==5)throw Error(`BatchNormalization requires 5 inputs.`);let t=e[0],n=e[1],r=e[2],i=e[3],a=e[4];if(t.dims.length<3||n.dims.length!==1||r.dims.length!==1||i.dims.length!==1||a.dims.length!==1||n.dims[0]!==t.dims[1]||r.dims[0]!==t.dims[1]||i.dims[0]!==t.dims[1]||a.dims[0]!==t.dims[1])throw Error(`invalid input shape.`);if(t.type!==`float32`&&t.type!==`float64`||n.type!==`float32`&&n.type!==`float64`||r.type!==`float32`&&r.type!==`float64`||i.type!==`float32`&&i.type!==`float64`||a.type!==`float32`&&a.type!==`float64`)throw Error(`invalid input tensor types.`)}}),_a,va,W,ya,ba,xa=M(()=>{"use strict";_a=class{constructor(e,t,n,r){this.glContext=e,this.programInfo=t,this.inputTextureLayouts=n,this.outputTextureLayout=r}},va=class{constructor(e){this.context=e}},W=class{constructor(e,t){this.routineBody=e,this.dependencies=t}},ya=class{constructor(e,t,n){this.name=e,this.dependencies=n||[],t&&(this.routineBody=t)}addDependency(e){e&&this.dependencies.push(e)}},ba=class{static returnOrderedNodes(e){if(!e||e.length===0)return[];if(e.length===1)return e;let t=/* @__PURE__ */ new Set,n=/* @__PURE__ */ new Set,r=[];return this.createOrderedNodes(e,t,n,r),r}static createOrderedNodes(e,t,n,r){for(let i=0;i<e.length;++i)this.dfsTraverse(e[i],t,n,r)}static dfsTraverse(e,t,n,r){if(!e||n.has(e.name))return;if(t.has(e.name))throw Error(`Cyclic dependency detected. Can't topologically sort routines needed for shader.`);t.add(e.name);let i=e.dependencies;if(i&&i.length>0)for(let e=0;e<i.length;++e)this.dfsTraverse(i[e],t,n,r);r.push(e),n.add(e.name),t.delete(e.name)}}});function Sa(){let e=`add_`;return{body:`
  float ${e}(float a, float b) {
    return a + b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 + v2;
  }
  `,name:e,type:0}}function Ca(){let e=`div_`;return{body:`
  float ${e}(float a, float b) {
    return a / b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 / v2;
  }
  `,name:e,type:0}}function wa(){let e=`mul_`;return{body:`
  float ${e}(float a, float b) {
    return a * b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 * v2;
  }
  `,name:e,type:0}}function Ta(){let e=`sub_`;return{body:`
  float ${e}(float a, float b) {
    return a - b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 - v2;
  }
  `,name:e,type:0}}function Ea(){let e=`equal_`;return{body:`
  float ${e}(float a, float b) {
    return float(a == b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(equal(v1, v2));
  }
  `,name:e,type:0}}function Da(){let e=`greater_`;return{body:`
  float ${e}(float a, float b) {
    return float(a > b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r > v2.r ,
      v1.g > v2.g,
      v1.b > v2.b,
      v1.a > v2.a );
  }
  `,name:e,type:0}}function Oa(){let e=`less_`;return{body:`
  float ${e}(float a, float b) {
    return float(a < b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r < v2.r ,
                v1.g < v2.g,
                v1.b < v2.b,
                v1.a < v2.a );
  }
  `,name:e,type:0}}function ka(){let e=`and_`;return{body:`
  float ${e}(float a, float b) {
    return float( bool(a) && bool(b) );
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r && b2.r ,
                b1.g && b2.g,
                b1.b && b2.b,
                b1.a && b2.a );
  }
  `,name:e,type:0}}function Aa(){return{body:`
  float or_(float a, float b) {
    return float( bool(a) || bool(b) );
  }
  vec4 or_(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r || b2.r ,
                b1.g || b2.g,
                b1.b || b2.b,
                b1.a || b2.a );
  }
  `,name:`or_`,type:0}}function ja(){let e=`xor_`;return{body:`
  float ${e}(float a, float b) {
    return float( bool(a) ^^ bool(b) );
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r ^^ b2.r ,
                b1.g ^^ b2.g,
                b1.b ^^ b2.b,
                b1.a ^^ b2.a );
  }
  `,name:e,type:0}}function Ma(){return Pa(`pow`)}function Na(){let e=`prelu_`;return{body:`
  float ${e}(float a, float b) {
    return a < 0.0 ? a * b: a;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(
      v1.r < 0.0 ? v1.r * v2.r: v1.r,
      v1.g < 0.0 ? v1.g * v2.g: v1.g,
      v1.b < 0.0 ? v1.b * v2.b: v1.b,
      v1.a < 0.0 ? v1.a * v2.a: v1.a
      );
  }
  `,name:e,type:0}}function Pa(e){let t=`${e}_`;return{body:`
  float ${t}(float a, float b) {
    return ${e}(a, b);
  }
  vec4 ${t}(vec4 v1, vec4 v2) {
    return ${e}(v1, v2);
  }
  `,name:t,type:0}}var Fa,Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa,Ga,Ka,qa,Ja,Ya=M(()=>{"use strict";ei(),xa(),hi(),gi(),Fa=(e,t,n,r=t[0].type,i)=>{let a=e.session.pack?2:0;return{name:n.name,inputNames:[`A`,`B`],inputTypes:[a,a],cacheHint:i,get:()=>Ia(e,t,n,r)}},Ia=(e,t,n,r=t[0].type)=>{let i=e.session.pack?2:0,a=!V.areEqual(t[0].dims,t[1].dims),o=t[0].dims,s=e.session.pack;if(a){let a=Kr.calcShape(t[0].dims,t[1].dims,!1);if(!a)throw Error(`Can't perform binary op on the given tensors`);o=a;let c=o.length,l=t[0].dims.length===0?1:t[0].dims.length,u=t[1].dims.length===0?1:t[1].dims.length,d=t[0].dims.length===0?`aindices[0] = 0;`:`bcastIndices_A(indices, aindices);`,f=t[1].dims.length===0?`bindices[0] = 0;`:`bcastIndices_B(indices, bindices);`,p=U(e.session.backend.glContext.version),m=s?`
      ${n.body}
      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();
        vec4 result = ${n.name}(a, b);
        ${p.output} = result;
      }`:`
      ${n.body}
      float process(int indices[${c}]) {
        int aindices[${l}];
        int bindices[${u}];
        ${d}
        ${f}
        return ${n.name}(_A(aindices), _B(bindices));
      }`;return{name:n.name,inputNames:[`A`,`B`],inputTypes:[i,i],output:{dims:o,type:r,textureType:i},shaderSource:m,hasMain:s}}let c=U(e.session.backend.glContext.version),l=`
    ${n.body}
    void main() {
      vec4 v1 = ${c.texture2D}(A, TexCoords);
      vec4 v2 = ${c.texture2D}(B, TexCoords);
      vec4 result = ${n.name}(v1, v2);
      ${c.output} = result;
    }
    `;return{name:n.name,inputNames:[`A`,`B`],inputTypes:[i,i],output:{dims:t[0].dims,type:r,textureType:i},shaderSource:l,hasMain:!0}},La=(e,t)=>[e.run(Fa(e,t,Sa()),t)],Ra=(e,t)=>[e.run(Fa(e,t,ka(),`bool`),t)],za=(e,t)=>[e.run(Fa(e,t,Ca()),t)],Ba=(e,t)=>[e.run(Fa(e,t,Ea(),`bool`),t)],Va=(e,t)=>[e.run(Fa(e,t,Da(),`bool`),t)],Ha=(e,t)=>[e.run(Fa(e,t,Oa(),`bool`),t)],Ua=(e,t)=>[e.run(Fa(e,t,wa()),t)],Wa=(e,t)=>[e.run(Fa(e,t,Aa(),`bool`),t)],Ga=(e,t)=>[e.run(Fa(e,t,Ma()),t)],Ka=(e,t)=>[e.run(Fa(e,t,Na()),t)],qa=(e,t)=>[e.run(Fa(e,t,Ta()),t)],Ja=(e,t)=>[e.run(Fa(e,t,ja(),`bool`),t)]}),Xa,Za,Qa,$a=M(()=>{"use strict";ei(),Xa=(e,t,n)=>(Qa(t),[e.cast(t[0],n)]),Za=e=>Jr.tensorDataTypeFromProto(e.attributes.getInt(`to`)),Qa=e=>{if(!e||e.length!==1)throw Error(`Cast requires 1 input.`);if(e[0].type===`string`)throw Error(`Invalid input type.`)}}),eo,to,no,ro,io=M(()=>{"use strict";hi(),gi(),wi(),Oi(),eo=(e,t)=>({name:`Concat (packed)`,inputNames:Array.from({length:e},(e,t)=>`X${t}`),inputTypes:Array(e).fill(2),cacheHint:t}),to=(e,t,n,r)=>{let i=n[0].dims.slice();if(r>=i.length||r<-1*i.length)throw Error(`axis specified for concat doesn't match input dimensionality`);r<0&&(r=i.length+r);let a=i.slice(0);for(let e=1;e<n.length;e++){let t=n[e].dims.slice();for(let e=0;e<i.length;e++)if(e===r)a[r]+=t[e];else if(i[e]!==t[e])throw Error(`non concat dimensions must match`)}let o=a.length,s=Ei(`coords`,o),c=Si(o),l=Di(),u=n.map(e=>e.dims),d=Ci(o),f=Array(u.length-1);f[0]=u[0][r];for(let e=1;e<f.length;e++)f[e]=f[e-1]+u[e][r];let p=d[r],m=d.slice(-2),h=d.join(),g=`if (${p} < ${f[0]}) {
        return getChannel(
            getX0(${h}), vec2(${m.join()}));
        }`;for(let e=1;e<f.length;e++){let t=f[e-1];g+=`
            if (${p} < ${f[e]}  && ${p} >= ${f[e-1]}) {
              return getChannel(
                getX${e}(${ro(d,p,t)}),
                vec2(${ro(m,p,t)}));
            }`}let _=f.length,v=f[f.length-1];g+=`
            return getChannel(
              getX${_}(${ro(d,p,v)}),
              vec2(${ro(m,p,v)}));`;let y=U(e.session.backend.glContext.version),b=`
          ${l}
          float getValue(${d.map(e=>`int `+e)}) {
            ${g}
          }

          void main() {
            ${c} coords = getOutputCoords();
            int lastDim = coords.${d[o-1]};
            coords.${d[o-1]} = coords.${d[o-2]};
            coords.${d[o-2]} = lastDim;

            vec4 result = vec4(getValue(${s}), 0., 0., 0.);

            ${s[o-1]} = ${s[o-1]} + 1;
            if (${s[o-1]} < ${a[o-1]}) {
              result.g = getValue(${s});
            }

            ${s[o-2]} = ${s[o-2]} + 1;
            if (${s[o-2]} < ${a[o-2]}) {
              result.a = getValue(${s});
            }

            ${s[o-1]} = ${s[o-1]} - 1;
            if (${s[o-2]} < ${a[o-2]} &&
                ${s[o-1]} < ${a[o-1]}) {
              result.b = getValue(${s});
            }
            ${y.output} = result;
          }
        `;return{...t,output:{dims:a,type:n[0].type,textureType:2},shaderSource:b,hasMain:!0}},no=(e,t,n)=>{let r=eo(t.length,n.cacheKey);return{...r,get:()=>to(e,r,t,n.axis)}},ro=(e,t,n)=>{let r=e.indexOf(t);return e.map((e,t)=>t===r?`${e} - ${n}`:e).join()}}),ao,oo,so,co,lo,uo,fo,po,mo,ho,go=M(()=>{"use strict";ua(),gi(),io(),ao=(e,t,n)=>(ho(t),e.session.pack&&t[0].dims.length>1?[e.run(no(e,t,n),t)]:[e.run(co(e,t,n),t)]),oo=(e,t)=>({name:`Concat`,inputNames:Array.from({length:e},(e,t)=>`X${t}`),inputTypes:Array(e).fill(0),cacheHint:t}),so=(e,t,n,r)=>{let i=n[0].dims.slice();if(r>=i.length||r<-1*i.length)throw Error(`axis specified for concat doesn't match input dimensionality`);r<0&&(r=i.length+r);let a=i.slice(0);for(let e=1;e<n.length;e++){let t=n[e].dims.slice();for(let e=0;e<i.length;e++)if(e===r)a[r]+=t[e];else if(i[e]!==t[e])throw Error(`non concat dimensions must match`)}let o=a.length,s=Array(n.length),c=0;for(let e=0;e<s.length;++e)c+=n[e].dims[r],s[e]=c;let l=``;l=n.length<5?lo(s):uo(s);let u=`
        ${fo(n.length,o)}
        ${po(s)}
        ${l}
        float process(int indices[${o}]) {
          int textureIndex = getTextureWhereDataResides (indices[${r}]);

          if(textureIndex != 0) {
            indices[${r}] = indices[${r}] - int(getSizeInConcatAxisValueFromIndex(textureIndex-int(1)));
          }

          return fetchDataFromCorrectTexture(textureIndex, indices);
        }`;return{...t,output:{dims:a,type:n[0].type,textureType:0},shaderSource:u}},co=(e,t,n)=>{let r=oo(t.length,n.cacheKey);return{...r,get:()=>so(e,r,t,n.axis)}},lo=e=>`int getTextureWhereDataResides(int index) {
      ${e.map((e,t)=>`if(index<${e}) {return ${t};}
`).join(``)}
    }`,uo=e=>lo(e),fo=(e,t)=>{let n=[`float fetchDataFromCorrectTexture(int textureIndex, int indices[${t}]) {`];for(let t=0;t<e;++t)t===0?n.push(`	if (textureIndex == ${t}) { return _X${t}(indices); }`):t===e-1?n.push(`	else { return _X${t}(indices); }`):n.push(`	else if (textureIndex == ${t}) { return _X${t}(indices); }`);return n.push(`	}`),n.join(`
`)},po=e=>{let t=[`int getSizeInConcatAxisValueFromIndex(int index) {`];for(let n=0;n<e.length;++n)n===0?t.push(`	if (index == ${n}) { return ${e[n]}; }`):n===e.length-1?t.push(`	else { return ${e[n]}; }`):t.push(`	else if (index == ${n}) { return ${e[n]}; }`);return t.push(`	}`),t.join(`
`)},mo=e=>la({axis:e.attributes.getInt(`axis`)}),ho=e=>{if(!e||e.length<1)throw Error(`too few inputs`);let t=e[0].type,n=e[0].dims.length;if(t===`string`)throw Error(`string tensor is not supported yet`);for(let r of e){if(r.type!==t)throw Error(`input tensors should be one type`);if(r.dims.length!==n)throw Error(`input tensors should have the same shape`)}}});function _o(){return Ro(`abs`)}function vo(){return Ro(`acos`)}function yo(){return Ro(`asin`)}function bo(){return Ro(`atan`)}function xo(){return Ro(`ceil`)}function So(){return Ro(`cos`)}function Co(e){return{body:`
  const float alpha = float(${e});

  float elu_(float a) {
    return a >= 0.0 ? a: (exp(a) - 1.0) * alpha;
  }
  vec4 elu_(vec4 v) {
    return vec4(elu_(v.x), elu_(v.y), elu_(v.z), elu_(v.w));
  }
  `,name:`elu`,type:0}}function wo(){return Ro(`exp`)}function To(){return Ro(`floor`)}function Eo(e,t){let n=`clip`;return{body:`
  const float min = float(${e});
  const float max = float(${t});

  float ${n}_(float a) {
    return clamp(a, min, max);
  }
  vec4 ${n}_(vec4 v) {
    return clamp(v, min, max);
  }
  `,name:n,type:0}}function Do(){let e=`indentity`;return{body:`
  float ${e}_(float a) {
    return a;
  }
  vec4 ${e}_(vec4 v) {
    return v;
  }
  `,name:e,type:0}}function Oo(e){let t=`leakyRelu`;return{body:`
  const float alpha = float(${e});

  float ${t}_(float a) {
    return a < 0.0 ? a * alpha : a;
  }
  vec4 ${t}_(vec4 v) {
    return vec4(${t}_(v.x), ${t}_(v.y), ${t}_(v.z), ${t}_(v.w));
  }
  `,name:t,type:0}}function ko(){return Ro(`log`)}function Ao(){return{body:`
  float neg_(float a) {
    return -a;
  }
  vec4 neg_(vec4 v) {
    return -v;
  }
  `,name:`neg`,type:0}}function jo(){return{body:`
  float not_(float a) {
    return float( ! bool(a) );
  }
  bool not_(bool a) {
    return !a;
  }
  vec4 not_(vec4 v) {
    return vec4(!bool(v.x), !bool(v.y), !bool(v.z), !bool(v.w));
  }
  bvec4 not_(bvec4 v) {
    return bvec4(!v.x, !v.y, !v.z, !v.w);
  }
  `,name:`not`,type:0}}function Mo(){return Ro(`sin`)}function No(){let e=`relu`;return{body:`
  float ${e}_(float a) {
    return max( a, 0.0 );
  }
  vec4 ${e}_(vec4 v) {
    return max( v, 0.0 );
  }
  `,name:e,type:0}}function Po(){let e=`sigmoid`;return{body:`
  float ${e}_(float a) {
    return 1.0 / (1.0 + exp(-a));
  }
  vec4 ${e}_(vec4 v) {
    return 1.0 / (1.0 + exp(-v));
  }
  `,name:e,type:0}}function Fo(){return Ro(`sqrt`)}function Io(){return Ro(`tan`)}function Lo(){let e=`tanh`;return{body:`
  float ${e}_(float a) {
    a = clamp(a, -10., 10.);
    a = exp(2.*a);
    return (a - 1.) / (a + 1.);
  }
  vec4 ${e}_(vec4 v) {
    v = clamp(v, -10., 10.);
    v = exp(2.*v);
    return (v - 1.) / (v + 1.);
  }
  `,name:e,type:0}}function Ro(e){return{body:`
  float ${e}_(float a) {
    return ${e}(a);
  }
  vec4 ${e}_(vec4 v) {
    return ${e}(v);
  }
  `,name:e,type:0}}var zo,Bo,Vo,Ho,Uo,Wo,Go,Ko,qo,Jo,Yo,Xo,Zo,Qo,$o,es,ts,ns,rs,is,as,os,ss,cs,ls,us,ds,fs,ps=M(()=>{"use strict";ua(),ei(),xa(),hi(),gi(),zo=(e,t,n,r)=>{let i=e.session.pack?2:0,a=U(e.session.backend.glContext.version);return{...t,output:{dims:n.dims,type:n.type,textureType:i},shaderSource:`
     ${r.body}
     void main() {
       vec4 v = ${a.texture2D}(A, TexCoords);
       v = ${r.name}_(v);
       ${a.output} = v;
     }
     `,hasMain:!0}},Bo=(e,t,n,r)=>{let i=e.session.pack?2:0,a={name:n.name,inputTypes:[i],inputNames:[`A`],cacheHint:r};return{...a,get:()=>zo(e,a,t,n)}},Vo=(e,t)=>[e.run(Bo(e,t[0],_o()),t)],Ho=(e,t)=>[e.run(Bo(e,t[0],vo()),t)],Uo=(e,t)=>[e.run(Bo(e,t[0],yo()),t)],Wo=(e,t)=>[e.run(Bo(e,t[0],bo()),t)],Go=(e,t,n)=>[e.run(Bo(e,t[0],Eo(n.min,n.max),n.cacheKey),t)],Ko=e=>la({min:e.attributes.getFloat(`min`,Qr),max:e.attributes.getFloat(`max`,$r)}),qo=(e,t)=>{let n=Jo(e,t);return Go(e,[t[0]],n)},Jo=(e,t)=>{if(t.length>=3&&(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)))throw Error(`dynamic clip attributes are not allowed`);let n=t.length>=3?t[1].numberData[0]:Qr,r=t.length>=3?t[2].numberData[0]:$r;return la({min:n,max:r})},Yo=(e,t)=>[e.run(Bo(e,t[0],xo()),t)],Xo=(e,t)=>[e.run(Bo(e,t[0],So()),t)],Zo=(e,t,n)=>[e.run(Bo(e,t[0],Co(n.alpha),n.cacheKey),t)],Qo=e=>la({alpha:e.attributes.getFloat(`alpha`,1)}),$o=(e,t)=>[e.run(Bo(e,t[0],wo()),t)],es=(e,t)=>[e.run(Bo(e,t[0],To()),t)],ts=(e,t)=>[e.run(Bo(e,t[0],Do()),t)],ns=(e,t,n)=>[e.run(Bo(e,t[0],Oo(n.alpha),n.cacheKey),t)],rs=e=>la({alpha:e.attributes.getFloat(`alpha`,.01)}),is=(e,t)=>[e.run(Bo(e,t[0],ko()),t)],as=(e,t)=>[e.run(Bo(e,t[0],Ao()),t)],os=(e,t)=>[e.run(Bo(e,t[0],jo()),t)],ss=(e,t)=>[e.run(Bo(e,t[0],No()),t)],cs=(e,t)=>[e.run(Bo(e,t[0],Po()),t)],ls=(e,t)=>[e.run(Bo(e,t[0],Mo()),t)],us=(e,t)=>[e.run(Bo(e,t[0],Fo()),t)],ds=(e,t)=>[e.run(Bo(e,t[0],Io()),t)],fs=(e,t)=>[e.run(Bo(e,t[0],Lo()),t)]});function ms(e){let t;switch(e.activation){case`Relu`:t=No();break;case`Sigmoid`:t=Po();break;case`Clip`:t=Eo(e.clipMin,e.clipMax);break;default:return{activationFunction:``,applyActivation:``}}let n=t.name;return{activationFunction:t.body,applyActivation:`value = ${n}_(value);`}}var hs,gs=M(()=>{"use strict";ei(),ps(),hs=e=>{let t=e.getString(`activation`,``);if(t===`Clip`){let[n,r]=e.getFloats(`activation_params`,[Qr,$r]);return{activation:t,clipMax:r,clipMin:n,activationCacheKey:`${t}:${n},${r}`}}return{activation:t,activationCacheKey:t}}}),_s,vs,ys,bs=M(()=>{"use strict";Kt(),hi(),gi(),ac(),gs(),_s=(e,t)=>({name:`GroupedConv`,inputNames:e?[`X`,`W`,`Bias`]:[`X`,`W`],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),vs=(e,t,n,r)=>{let i=t.length>2?`value += getBias(output_channel);`:``,a=t[0].dims.slice(),o=t[1].dims.slice(),s=o[0]/r.group;Vt.verbose(`GroupedConv`,`autpPad:${r.autoPad}, dilations:${r.dilations}, group:${r.group}, kernelShape:${r.kernelShape}, pads:${r.pads}, strides:${r.strides}`);let c=Zs(a,o,r.dilations,r.pads,r.strides),l=U(e.session.backend.glContext.version),{activationFunction:u,applyActivation:d}=ms(r),f=`
  const ivec2 strides = ivec2(${r.strides[0]}, ${r.strides[1]});
  const ivec2 pads = ivec2(${r.pads[0]}, ${r.pads[1]});
  ${u}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;
    ivec2 xRCCorner = coords.zw * strides - pads;
    int group_id = output_channel / ${s};

    float value = 0.0;
    for (int wInChannel = 0; wInChannel < ${o[1]}; wInChannel++) {
      int input_channel = group_id * ${o[1]} + wInChannel;
      for (int wHeight = 0; wHeight < ${o[2]}; wHeight++) {
        int xHeight = xRCCorner.x + wHeight * ${r.dilations[0]};

        if (xHeight < 0 || xHeight >= ${a[2]}) {
          continue;
        }

        for (int wWidth = 0; wWidth < ${o[3]}; wWidth++) {
          int xWidth = xRCCorner.y + wWidth * ${r.dilations[1]};
          if (xWidth < 0 || xWidth >= ${a[3]}) {
            continue;
          }

          float xVal = getX(batch, input_channel, xWidth, xHeight);
          float wVal = getW(output_channel, wInChannel, wWidth, wHeight);
          value += xVal*wVal;
        }
      }
    }
    ${i}
    ${d}
    ${l.output} = vec4(value, .0, .0, .0);
  }
`;return{...n,output:{dims:c,type:t[0].type,textureType:0},shaderSource:f,hasMain:!0}},ys=(e,t,n)=>{let r=_s(t.length>2,n.cacheKey);return{...r,get:()=>vs(e,t,r,n)}}}),xs,Ss,Cs,ws=M(()=>{"use strict";hi(),gi(),Oi(),xs=e=>({name:`Im2Col (packed)`,inputNames:[`A`],inputTypes:[2],cacheHint:e}),Ss=(e,t,n,r,i,a)=>{let o=n.dims,s=r.dims,c=i.length,l=[s[1]*s[2]*s[3],i[2]*i[3]],u=s[2]*s[3],d=Di(),f=U(e.session.backend.glContext.version),p=``;for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)p+=`
            blockIndex = rc.x + ${t};
            pos = rc.y + ${e};

            if(blockIndex < ${l[1]} && pos < ${l[0]}) {
              offsetY = int(blockIndex / (${i[c-1]})) * ${a.strides[0]} -
                ${a.pads[0]};
              d0 = offsetY + ${a.dilations[0]} * (imod(pos, ${u}) / ${s[2]});

              if(d0 < ${o[2]} && d0 >= 0) {
                offsetX = imod(blockIndex, ${i[c-1]}) * ${a.strides[1]} -
                  ${a.pads[1]};
                d1 = offsetX + ${a.dilations[1]} * imod(imod(pos, ${u}), ${s[2]});

                if(d1 < ${o[3]} && d1 >= 0) {

                  ch = int(float(pos)/ ${u}.);
                    innerDims = vec2(d0, d1);
                    result[${e*2+t}] = getChannel(
                      getA(0, ch, int(innerDims.x),
                      int(innerDims.y)), innerDims);
                }
              }
            }

          `;let m=`
      ${d}

      void main() {
        ivec2 rc = getOutputCoords();
          vec4 result = vec4(0.0);
          int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
          vec2 innerDims;
          ${p}
          ${f.output} = result;
      }
            `;return{...t,output:{dims:l,type:n.type,textureType:2},shaderSource:m,hasMain:!0}},Cs=(e,t,n,r,i)=>{let a=xs(i.cacheKey);return{...a,get:()=>Ss(e,a,t,n,r,i)}}});function Ts(e,t,n){let r=t[0].dims,i=t[1].dims,a=Kr.calcShape(r,i,!0);if(!a)throw Error(`Can't use matmul on the given tensors`);let o=Si(a.length),s=Ci(),{activationFunction:c,applyActivation:l}=ms(n),u=t.length>2,d=u?`value += getBiasForMatmul();`:``,f=u?`${Ds(o,s,t[2].dims,a,!1)}`:``,p=a.length,m=r.length,h=i.length,g=`
    ${c}
    ${f}
    float process(int indices[${p}]) {
        int a[${m}];
        int b[${h}];
        bcastMatmulIndices_A(indices, a);
        bcastMatmulIndices_B(indices, b);

        float value;
        for (int k=0; k<${r[r.length-1]}; ++k) {
            a[${m-1}] = k;
            b[${h-2}] = k;
            value += _A(a) * _B(b);
        }
        ${d}
        ${l}
        return value;
    }`;return{...e,output:{dims:a,type:t[0].type,textureType:0},shaderSource:g}}function Es(e,t){let n=As(e.length>2,t.activationCacheKey);return{...n,get:()=>Ts(n,e,t)}}function Ds(e,t,n,r,i){let a=``,o=n.length,s=r.length,c=s-o;a=s<2&&o>0?`coords`:n.map((e,n)=>`coords.${t[n+c]}`).join(`, `);let l=Kr.getBroadcastDims(n,r).map(e=>`coords.${t[e+c]} = 0;`).join(`
`),u=V.size(n)===1,d=`vec4(outputValue.xx, outputValue.yy)`;return u&&(d=`vec4(outputValue.x)`),i?`
vec4 getBiasForMatmul() {
  ${e} coords = getOutputCoords();
  ${l}
  vec4 outputValue = getBias(${a});
  return ${d};
}`:`
float getBiasForMatmul() {
  ${e} coords = getOutputCoords();
  ${l}
  return getBias(coords.x);
}`}var Os,ks,As,js,Ms=M(()=>{"use strict";ei(),gi(),wi(),gs(),zs(),Os=(e,t,n)=>(js(t),e.session.pack?[e.run(Rs(e,t,n),t)]:[e.run(Es(t,n),t)]),ks=e=>hs(e.attributes),As=(e,t)=>({name:`MatMul`,inputNames:e?[`A`,`B`,`Bias`]:[`A`,`B`],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),js=e=>{if(!e||e.length!==2)throw Error(`MatMul requires 2 inputs.`);if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw Error(`shared dimension does not match.`);if(e[0].type!==`float32`&&e[0].type!==`float64`||e[1].type!==`float32`&&e[1].type!==`float64`)throw Error(`inputs should be float type`);if(e[0].type!==e[1].type)throw Error(`inputs types should match`)}});function Ns(e,t,n,r){let i=[],a=[],o=n[0].dims,s=n[1].dims,c=o.length,l=s.length,u=r.length,d=u-c,f=u-l;i=o.map((e,n)=>`coords.${t[n+d]}`),i[c-1]=`i*2`,i.join(`, `),a=s.map((e,n)=>`coords.${t[n+f]}`),a[l-2]=`i*2`,a.join(`, `);let p=Kr.getBroadcastDims(o,r),m=Kr.getBroadcastDims(s,r),h=p.map(e=>`coords.${t[e+d]} = 0;`).join(`
`),g=m.map(e=>`coords.${t[e+f]} = 0;`).join(`
`),_=`int lastDim = coords.${t[u-1]};
  coords.${t[u-1]} = coords.${t[u-2]};
  coords.${t[u-2]} = lastDim;`;return`
vec4 getAAtOutCoordsMatmul(int i) {
  ${e} coords = getOutputCoords();
  ${_}
  ${h}
  vec4 outputValue = getA(${i});
  return outputValue;
}

vec4 getBAtOutCoordsMatmul(int i) {
  ${e} coords = getOutputCoords();
  ${_}
  ${g}
  vec4 outputValue = getB(${a});
  return outputValue;
}`}function Ps(e,t){let n=``;for(let r=0;r<t-2;r++)n+=`rc.${e[r]}, `;return n+=`rc.${e[t-2]}, i*2`,n}function Fs(e,t){let n=``;for(let r=0;r<t-2;r++)n+=`rc.${e[r]}, `;return n+=`i*2, rc.${e[t-1]}`,n}var Is,Ls,Rs,zs=M(()=>{"use strict";ei(),hi(),gi(),wi(),gs(),Ms(),Is=(e,t)=>({name:`MatMul (packed)`,inputNames:e?[`A`,`B`,`Bias`]:[`A`,`B`],inputTypes:e?[2,2,2]:[2,2],cacheHint:t}),Ls=(e,t,n,r)=>{let i=n.length>2,a=i?`value += getBiasForMatmul();`:``,o=n[0].dims,s=n[1].dims,c=Kr.calcShape(o,s,!0),l=!V.areEqual(n[0].dims,n[1].dims);if(!c)throw Error(`Can't use matmul on the given tensors`);let u=o[o.length-1],d=Math.ceil(u/2),f=o.length,p=s.length,m=U(e.session.backend.glContext.version),h=Si(c.length),g=c.length,_=Ci(),{activationFunction:v,applyActivation:y}=ms(r),b=i?`${Ds(h,_,n[2].dims,c,!0)}`:``,x=l?`${Ns(h,_,n,c)}`:``,S=l?`getAAtOutCoordsMatmul(i)`:`getA(${Ps(_,f)})`,C=l?`getBAtOutCoordsMatmul(i)`:`getB(${Fs(_,p)})`,w=`
            ${x}
            ${b}
            ${v}
            void main() {
              ${l?``:`${h} rc =
          getOutputCoords(); int lastDim = rc.${_[g-1]}; rc.${_[g-1]} =
          rc.${_[g-2]}; rc.${_[g-2]} = lastDim;
      `}

              vec4 value = vec4(0);
              for (int i = 0; i < ${d}; i++) {
                vec4 a = ${S};
                vec4 b = ${C};

                value += (a.rrbb * b.rgrg);
                value += (a.ggaa * b.baba);
              }
              ${a}
              ${y}
              ${m.output} = value;
            }`;return{...t,output:{dims:c,type:n[0].type,textureType:2},shaderSource:w,hasMain:!0}},Rs=(e,t,n)=>{let r=Is(t.length>2,n.activationCacheKey);return{...r,get:()=>Ls(e,r,t,n)}}}),Bs,Vs=M(()=>{"use strict";ac(),ws(),zs(),Bs=(e,t,n)=>{let r=t[0].dims,i=t[1].dims,a=Zs(r,i,n.dilations,n.pads,n.strides),o=e.run(Cs(e,t[0],t[1],a,n),[t[0]]),s=e.reshapePacked(t[1],[i[0],i[1]*i[2]*i[3]]),c=t.length===3?[s,o,t[2]]:[s,o],l=e.run(Rs(e,c,n),c);return e.reshapePacked(l,a)}}),Hs,Us,Ws,Gs,Ks=M(()=>{"use strict";gi(),Hs=e=>({name:`Im2Col`,inputNames:[`X`],inputTypes:[0],cacheHint:e}),Us=(e,t,n,r,i,a)=>{let o=n.dims,s=r.dims,c=i.length,l=Gs(o,s,i,4),u=`
        const int XC = ${o[1]};
        const int XH = ${o[2]};
        const int XW = ${o[3]};
        const int KH = ${a.kernelShape[0]};
        const int KW = ${a.kernelShape[1]};
        const int dilationH = ${a.dilations[0]};
        const int dilationW = ${a.dilations[1]};
        const int strideH = ${a.strides[0]};
        const int strideW = ${a.strides[1]};
        const int padH = ${a.pads[0]};
        const int padW = ${a.pads[1]};
        const int KHKW = KH*KW;
        const int XCKHKW = XC * KHKW;
        const int outputChannels = 4;
        vec4 process(int indices[${c}]) {
          int b  = indices[0]; // batch size
          int oh = indices[1] * strideH - padH; //output height
          int ow = indices[2] * strideW - padW; //output width
          int p = indices[3] * outputChannels; //patch
          vec4 value = vec4(0.0);
          for(int i=0; i < outputChannels; ++i) {
            if(p < XCKHKW) {
              int patchC = p / KHKW;
              int patchH = (p - patchC*KHKW) / KW;
              int patchW = (p - patchC*KHKW) - patchH * KW;
              int xh2 = oh + patchH * dilationH;
              int xw2 = ow + patchW * dilationW;
              int x[${o.length}];
              x[0] = b;
              x[1] = patchC;
              x[2] = xh2;
              x[3] = xw2;
              if(xh2 >= 0 &&
                  xh2 < XH &&
                  xw2 >= 0 &&
                  xw2 < XW) {
                value[i] = _X(x);
              }
            }
            ++p;
          }
          return value;
        }
        `;return{...t,output:{dims:l,type:n.type,textureType:4},shaderSource:u}},Ws=(e,t,n,r,i)=>{let a=Hs(i.cacheKey);return{...a,get:()=>Us(e,a,t,n,r,i)}},Gs=(e,t,n,r=4)=>[n[0],n[2],n[3],Math.ceil(e[1]*t[2]*t[3]/r)]}),qs,Js,Ys,Xs=M(()=>{"use strict";ei(),hi(),gi(),gs(),Ks(),qs=(e,t)=>({name:`ConvDotProduct`,inputNames:e?[`Im2Col`,`K`,`B`]:[`Im2Col`,`K`],inputTypes:e?[0,4,0]:[0,4],cacheKey:t.activationCacheKey}),Js=(e,t,n,r,i)=>{let a=n[0].dims,o=n[1].dims,s=[o[0],Math.ceil(a[1]*o[2]*o[3]/4)],c=Gs(a,o,r),[l,u]=e.calculateTextureWidthAndHeight(s,4),d=V.computeStrides(c),[f,p]=e.calculateTextureWidthAndHeight(c,4),m=r.length,h=n.length<3?`0.0`:`_B(b)`,g=Math.ceil(a[1]*o[2]*o[3]/4),{activationFunction:_,applyActivation:v}=ms(i),y=U(e.session.backend.glContext.version),b=`
${_}
float process(int indices[${m}]) {
  int b[1];
  b[0] = indices[1];
  int im2col[4];
  im2col[0] = indices[0];
  im2col[1] = indices[2];
  im2col[2] = indices[3];
  int im2colOffset = im2col[0] * ${d[0]} + im2col[1] * ${d[1]} + im2col[2] * ${d[2]};
  int kernelOffset = indices[1] * ${s[1]};
  float value = ${h};
  for (int i = 0; i < ${g}; ++i) {
    vec2 im2colCoords = offsetToCoords(im2colOffset, ${f}, ${p});
    vec2 kernelCoords = offsetToCoords(kernelOffset, ${l}, ${u});
    value += dot(${y.texture2D}(Im2Col, im2colCoords), ${y.texture2D}(K, kernelCoords));
    ++im2colOffset;
    ++kernelOffset;
  }
  ${v}
  return value;
}`;return{...t,output:{dims:r,type:n[0].type,textureType:0},shaderSource:b}},Ys=(e,t,n,r)=>{let i=qs(t.length>2,r);return{...i,get:()=>Js(e,i,t,n,r)}}}),Zs,Qs,$s,ec,tc,nc,rc,ic,ac=M(()=>{"use strict";ua(),ei(),bs(),Vs(),Xs(),gs(),Ks(),Ms(),Zs=(e,t,n,r,i)=>{let a=e[0],o=e.slice(2),s=o.length,c=t[0],l=t.slice(2).map((e,t)=>e+(e-1)*(n[t]-1)),u=o.map((e,t)=>e+r[t]+r[t+s]).map((e,t)=>Math.floor((e-l[t]+i[t])/i[t]));return[a,c].concat(...u)},Qs=(e,t,n)=>(ic(t,n),$s(e,t,n)),$s=(e,t,n)=>{let r=nc(n,t),i=e.session.pack,a=r.kernelShape[0]===1&&r.kernelShape[1]===1;return r.group>1?[e.run(ys(e,t,r),t)]:a&&i?[ec(e,t,r)]:i&&t[0].dims.length===4&&t[0].dims[0]===1&&!a?[Bs(e,t,r)]:[tc(e,t,r)]},ec=(e,t,n)=>{let r=t[0].dims,i=t[1].dims,a=Zs(r,i,n.dilations,n.pads,n.strides),o=e.reshapeUnpacked(t[0],[r[1],r[2]*r[3]]),s=e.reshapeUnpacked(t[1],[i[0],i[1]]),c=t.length>2?[s,o,t[2]]:[s,o],l=e.run(Es(c,n),c);return e.reshapeUnpacked(l,a)},tc=(e,t,n)=>{let r=t[0].dims,i=t[1].dims,a=Zs(r,i,n.dilations,n.pads,n.strides),o=e.run(Ws(e,t[0],t[1],a,n),[t[0]]),s=t.length===3?[o,t[1],t[2]]:[o,t[1]];return e.run(Ys(e,t,a,n),s)},nc=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let e=2;e<t[1].dims.length;++e)n.push(t[1].dims[e]);let r=e.pads.slice();Zr.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,r,e.autoPad);let i=Object.assign({},e);return Object.assign(i,{kernelShape:n,pads:r,cacheKey:e.cacheKey}),i},rc=e=>{let t=e.attributes,n=hs(t),r=t.getString(`auto_pad`,`NOTSET`),i=t.getInts(`dilations`,[1,1]),a=t.getInt(`group`,1),o=t.getInts(`kernel_shape`,[]),s=t.getInts(`pads`,[0,0,0,0]),c=t.getInts(`strides`,[1,1]);return la({autoPad:r,dilations:i,group:a,kernelShape:o,pads:s,strides:c,...n})},ic=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw Error(`Conv requires 2 or 3 inputs`);if(e[0].dims.length!==4||e[1].dims.length!==4)throw Error(`currently only support 2-dimensional conv`);if(e[0].dims[1]!==e[1].dims[1]*t.group)throw Error(`FILTER_IN_CHANNEL should be equal to DATA_CHANNEL`);if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw Error(`invalid bias`);let n=e[0].dims.length-2;if(t.dilations.length!==n)throw Error(`dilations should be ${n}D`);if(t.strides.length!==n)throw Error(`strides should be ${n}D`);if(t.pads.length!==n*2)throw Error(`pads should be ${n*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw Error(`invalid kernel shape`);if(e[0].type!==`float32`||e[1].type!==`float32`)throw Error(`Conv input(X,W) should be float tensor`);if(e.length===3&&e[2].type!==`float32`)throw Error(`Conv input(bias) should be float tensor`)}}),oc,sc,cc,lc,uc,dc,fc,pc,mc,hc,gc,_c,vc=M(()=>{"use strict";ua(),hi(),gi(),gs(),oc=(e,t,n,r,i,a)=>(e-1)*t+n+(r-1)*i+1-a,sc=(e,t,n,r,i)=>{let a=Math.floor(e/2);t===`SAME_UPPER`?(n[r]=a,n[i]=e-a):t===`SAME_LOWER`&&(n[r]=e-a,n[i]=a)},cc=(e,t,n,r,i,a,o,s)=>{let c=e.length-2,l=s.length===0;for(let u=0;u<c;++u){let d=l?e[u+2]*a[u]:s[u],f=oc(e[u+2],a[u],i[u],t[u],n[u],d);sc(f,r,i,u,u+c),l&&s.push(a[u]*(e[u+2]-1)+o[u]+(t[u]-1)*n[u]+1-i[u]-i[u+c])}},lc=(e,t,n)=>(_c(t,n),uc(e,t,n)),uc=(e,t,n)=>{let r=hc(n,t);return[mc(e,t,r)]},dc=(e,t)=>({name:`ConvTranspose`,inputNames:e?[`X`,`W`,`B`]:[`X`,`W`],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),fc=(e,t,n,r)=>{let i=t.length>2?`getB(output_channel)`:`0.0`,a=t[0].dims,o=t[1].dims,s=o[1],c=o[0]/r.group,l=[t[0].dims[0],t[1].dims[1]*r.group,...r.outputShape],u=U(e.session.backend.glContext.version),{activationFunction:d,applyActivation:f}=ms(r),p=`
  const ivec2 strides = ivec2(${r.strides[0]}, ${r.strides[1]});
  const ivec2 pads = ivec2(${r.pads[0]}, ${r.pads[1]});
  ${d}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;

    ivec2 loc = coords.zw + pads;

    int group_id = output_channel / ${s};
    int wOutChannel = output_channel - group_id * ${s};

    float value = ${i};
    for (int inChannelOffset = 0; inChannelOffset < ${c}; inChannelOffset++) {
      int input_channel = group_id * ${c} + inChannelOffset;
      for (int wWOff = 0; wWOff < ${o[2]}; wWOff++) {
        for (int wHOff = 0; wHOff < ${o[3]}; wHOff++) {
          ivec2 wOff = ivec2(wWOff * ${r.dilations[0]}, wHOff * ${r.dilations[1]});
          ivec2 wLoc = loc - wOff;
          ivec2 wLocIn = wLoc / strides;
          if (
            wLocIn * strides == wLoc &&
            wLocIn.x >= 0 && wLocIn.x < ${a[2]} &&
            wLocIn.y >= 0 && wLocIn.y < ${a[3]}
          ) {
            float xVal = getX(batch, input_channel, wLocIn.y, wLocIn.x);
            float wVal = getW(input_channel, wOutChannel, wHOff, wWOff);
            value += xVal * wVal;
          }
        }
      }
    }
    ${f}
    ${u.output} = vec4(value, .0, .0, .0);
  }
`;return{...n,output:{dims:l,type:t[0].type,textureType:0},shaderSource:p,hasMain:!0}},pc=(e,t,n)=>{let r=dc(t.length>2,n.cacheKey);return{...r,get:()=>fc(e,t,r,n)}},mc=(e,t,n)=>e.run(pc(e,t,n),t),hc=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let e=2;e<t[1].dims.length;++e)n.push(t[1].dims[e]);let r=e.pads.slice(),i=e.outputShape.slice(),a=t[0].dims;cc(a,n,e.dilations,e.autoPad,r,e.strides,e.outputPadding,i);let o=Object.assign({},e);return Object.assign(o,{kernelShape:n,pads:r,outputShape:i,cacheKey:e.cacheKey}),o},gc=e=>{let t=e.attributes,n=hs(t),r=t.getString(`auto_pad`,`NOTSET`),i=t.getInts(`dilations`,[1,1]),a=t.getInt(`group`,1),o=t.getInts(`kernel_shape`,[]),s=t.getInts(`output_padding`,[0,0]),c=t.getInts(`output_shape`,[]),l=t.getInts(`pads`,[0,0,0,0]),u=t.getInts(`strides`,[1,1]);return la({autoPad:r,dilations:i,group:a,kernelShape:o,outputPadding:s,outputShape:c,pads:l,strides:u,...n})},_c=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw Error(`Conv requires 2 or 3 inputs`);if(e[0].dims.length!==4||e[1].dims.length!==4)throw Error(`currently only support 2-dimensional conv`);if(e[0].dims[1]!==e[1].dims[0])throw Error(`FILTER_IN_CHANNEL should be equal to DATA_CHANNEL`);let n=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==n))throw Error(`invalid bias`);let r=e[0].dims.length-2;if(t.dilations.length!==r)throw Error(`dilations should be ${r}D`);if(t.strides.length!==r)throw Error(`strides should be ${r}D`);if(t.pads.length!==r*2)throw Error(`pads should be ${r*2}D`);if(t.outputPadding.length!==r)throw Error(`output_padding should be ${r}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw Error(`invalid kernel shape`);if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw Error(`invalid output shape`);if(e[0].type!==`float32`||e[1].type!==`float32`)throw Error(`ConvTranspose input(X,W) should be float tensor`);if(e.length===3&&e[2].type!==`float32`)throw Error(`ConvTranspose input(bias) should be float tensor`)}}),yc,bc,xc,Sc,Cc,wc,Tc,Ec,Dc=M(()=>{"use strict";ua(),ei(),gi(),yc={name:`Transpose`,inputNames:[`A`],inputTypes:[0]},bc=(e,t,n)=>(Ec(t),[e.run({...yc,cacheHint:n.cacheKey,get:()=>Sc(e,t[0],n.perm)},t)]),xc=e=>la({perm:e.attributes.getInts(`perm`,[])}),Sc=(e,t,n)=>{let r=t.dims;n=Cc(r,n);let i=wc(r,n),a=r.length,o=`
      ${Tc(`perm`,n,a)}
      float process(int indices[${a}]) {
        int a[${a}];
        perm(a, indices);
        return _A(a);
      }`;return{...yc,output:{dims:i,type:t.type,textureType:0},shaderSource:o}},Cc=(e,t)=>(t&&t.length!==e.length&&(t=[...e.keys()].reverse()),t),wc=(e,t)=>(t=Cc(e,t),V.sortBasedOnPerm(e,t)),Tc=(e,t,n)=>{let r=[];r.push(`void ${e}(out int a[${n}], int src[${n}]) {`);for(let e=0;e<n;++e)r.push(`	a[${t[e]}]=src[${e}];`);return r.push(`	}`),r.join(`
`)},Ec=e=>{if(!e||e.length!==1)throw Error(`Transpose requires 1 input.`);if(e[0].type!==`float32`&&e[0].type!==`float64`)throw Error(`input should be float tensor`)}}),Oc,kc,Ac,jc=M(()=>{"use strict";Dc(),Oc=(e,t,n)=>{Ac(t);let r=n.blocksize,i=r*r,a=n.mode===`DCR`?[0,3,4,1,5,2]:[0,1,4,2,5,3],o=n.mode===`DCR`?[t[0].dims[0],r,r,t[0].dims[1]/i,t[0].dims[2],t[0].dims[3]]:[t[0].dims[0],t[0].dims[1]/i,r,r,t[0].dims[2],t[0].dims[3]],s=e.reshapeUnpacked(t[0],o),c={perm:a,cacheKey:`${a}`},[l]=bc(e,[s],c),u=[t[0].dims[0],t[0].dims[1]/i,t[0].dims[2]*r,t[0].dims[3]*r];return[e.reshapeUnpacked(l,u)]},kc=e=>{let t=e.attributes.getInt(`blocksize`);if(t<1)throw Error(`blocksize must be >= 1, but got : ${t} for DepthToSpace`);let n=e.attributes.getString(`mode`,`DCR`);if(n!==`DCR`&&n!==`CRD`)throw Error(`unrecognized mode: ${n} for DepthToSpace`);return{mode:n,blocksize:t}},Ac=e=>{if(e.length!==1)throw Error(`DepthToSpace expect 1 inputs, but got ${e.length}`);if(e[0].type===`string`||e[0].dims.length!==4)throw TypeError(`DepthToSpace input should be a 4-D numeric tensor`)}}),Mc,Nc,Pc,Fc=M(()=>{"use strict";ei(),Mc=(e,t,n)=>{Pc(t,n);let r=V.flattenShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],r)]},Nc=e=>e.attributes.getInt(`axis`,1),Pc=(e,t)=>{if(!e||e.length!==1)throw Error(`Flatten requires 1 input.`);let n=e[0].dims.length;if(n===0)throw Error(`scalar tensor is not supported.`);if(t<-n||t>n)throw Error(`Invalid axis`);if(e[0].type===`string`)throw Error(`string tensor is not supported.`)}}),Ic,Lc=M(()=>{"use strict";Ic=[`float32`,`float64`,`int32`,`int16`,`int8`,`uint16`,`uint32`,`uint8`]}),Rc,zc,Bc,Vc,Hc,Uc,Wc=M(()=>{"use strict";ua(),Lc(),ei(),gi(),Rc=(e,t,n)=>(Uc(t,n.axis),[e.run(Hc(e,t,n),t)]),zc=e=>la({axis:e.attributes.getInt(`axis`,0)}),Bc={name:`Gather`,inputNames:[`A`,`B`],inputTypes:[0,0]},Vc=(e,t,n,r)=>{let i=n[0].dims.slice(),a=n[1].dims.slice(),o=Array(i.length+a.length-1);r=V.normalizeAxis(r,i.length);let s=[];for(let e=0;e<o.length;e++)e<r?(o[e]=i[e],s.push(`inputIdx[${e}] = outputIdx[${e}];`)):e<r+a.length?(o[e]=a[e-r],s.push(`indexDataIdx[${e-r}] = outputIdx[${e}];`)):(o[e]=i[e-a.length+1],s.push(`inputIdx[${e-a.length+1}] = outputIdx[${e}];`));let c=`
      float process(int outputIdx[${o.length||1}]) {
        int inputIdx[${i.length}];
        int indexDataIdx[${a.length||1}];
        indexDataIdx[0] = 0;
        ${s.join(`
        `)}
        int idx = int(_B(indexDataIdx));
        inputIdx[${r}] = idx < 0 ? idx + ${i[r]} : idx;
        return _A(inputIdx);
      }`;return{...t,output:{dims:o,type:n[0].type,textureType:0},shaderSource:c}},Hc=(e,t,n)=>{let r={...Bc,cacheHint:n.cacheKey};return{...r,get:()=>Vc(e,r,t,n.axis)}},Uc=(e,t)=>{if(!e||e.length!==2)throw Error(`Gather requires 2 inputs.`);let n=e[0].dims.length;if(n<1)throw Error(`Invalid input shape.`);if(t<-n||t>n-1)throw Error(`Invalid axis.`);if(Ic.indexOf(e[0].type)===-1||e[1].type!==`int32`&&e[1].type!==`int16`)throw Error(`Invaid input type.`)}}),Gc,Kc,qc,Jc,Yc,Xc,Zc,Qc=M(()=>{"use strict";ua(),ei(),gi(),Gc=(e,t,n)=>(Zc(t,n),[e.run(Yc(t,n),t)]),Kc=(e,t)=>{let n=e.attributes.getInt(`transA`,0)!==0,r=e.attributes.getInt(`transB`,0)!==0,i=e.attributes.getFloat(`alpha`,1),a=e.attributes.getFloat(`beta`,1);return la({transA:n,transB:r,alpha:i,beta:a,isOptionalC:t})},qc=e=>Kc(e,!1),Jc=e=>Kc(e,!0),Yc=(e,t)=>{let n={name:`Gemm`,inputNames:e.length===3?[`A`,`B`,`C`]:[`A`,`B`],inputTypes:e.length===3?[0,0,0]:[0,0],key:t.cacheKey};return{...n,get:()=>Xc(n,e,t)}},Xc=(e,t,n)=>{let r=t[0].dims.slice(),i=t[1].dims.slice(),[a,o]=qr.getShapeOfGemmResult(r,n.transA,i,n.transB,t.length===3?t[2].dims:void 0),s=[a,o];if(!s)throw Error(`Can't use gemm on the given tensors`);let c=r[r.length-1],l=``;n.transA&&(c=r[0]),n.transA&&n.transB?l=`value += _A_T(a) * _B_T(b);`:n.transA&&!n.transB?l=`value += _A_T(a) * _B(b);`:!n.transA&&n.transB?l=`value += _A(a) * _B_T(b);`:!n.transA&&!n.transB&&(l=`value += _A(a) * _B(b);`);let u=s.length,d=t.length===3?`int c[${t[2].dims.length}];`:``,f=t.length===3?`bcastIndices_C(indices, c);`:``,p=t.length===3?`value += beta * _C(c);`:``,m=`
      float process(int indices[${u}]) {
          int a[${u}];
          int b[${u}];
          ${d}

          copyVec(indices, a);
          copyVec(indices, b);
          ${f}

          float value = 0.0;
          for (int k=0; k<${c}; ++k) {
              a[${u-1}] = k;
              b[${u-2}] = k;
              ${l}
          }

          value = value * alpha;
          ${p}
          return value;
      }`;return{...e,output:{dims:s,type:t[0].type,textureType:0},variables:[{name:`alpha`,type:`float`,data:n.alpha},{name:`beta`,type:`float`,data:n.beta}],shaderSource:m}},Zc=(e,t)=>{if(!e)throw Error(`Input is missing`);if(t.isOptionalC&&(e.length<2||e.length>3))throw Error(`Invaid input shape.`);if(!t.isOptionalC&&e.length!==3)throw Error(`Gemm requires 3 inputs`);if(e.length===3&&e[2].dims.length!==1&&e[2].dims.length!==2)throw Error(`Invalid input shape of C`);if(e[0].type!==`float32`&&e[0].type!==`float64`||e[1].type!==`float32`&&e[1].type!==`float64`||e.length===3&&e[2].type!==`float32`&&e[2].type!==`float64`)throw Error(`Invalid input type.`);if(e[0].type!==e[1].type||e.length===3&&e[0].type!==e[2].type)throw Error(`Input types are mismatched`)}}),$c,el,tl,nl,rl,il,al,ol=M(()=>{"use strict";ua(),gi(),$c=(e,t,n)=>(al(t),[e.run(rl(e,t,n),t)]),el=e=>{let t=e.attributes.getFloat(`scale`),n=e.attributes.getFloats(`bias`);return la({scale:t,bias:n})},tl={name:`ImageScaler`,inputNames:[`X`],inputTypes:[0]},nl=(e,t,n,r)=>{let i=n[0].dims.slice(),a=i.length,o=`
      ${il(r.bias.length)}
      float process(int indices[${a}]) {
        return _X(indices) * scale + getBias(bias, indices[1]);
      }`;return{...t,output:{dims:i,type:n[0].type,textureType:0},variables:[{name:`bias`,type:`float`,arrayLength:r.bias.length,data:r.bias},{name:`scale`,type:`float`,data:r.scale}],shaderSource:o}},rl=(e,t,n)=>{let r={...tl,cacheHint:n.cacheKey};return{...r,get:()=>nl(e,r,t,n)}},il=e=>{let t=[`float getBias(float bias[${e}], int channel) {`];for(let n=0;n<e;++n)n===0?t.push(`	if (channel == ${n}) { return bias[${n}]; }`):n===e-1?t.push(`	else { return bias[${n}]; }`):t.push(`	else if (channel == ${n}) { return bias[${n}]; }`);return t.push(`	}`),t.join(`
`)},al=e=>{if(!e||e.length!==1)throw Error(`ImageScaler requires 1 input.`);if(e[0].dims.length!==4)throw Error(`Invalid input shape.`);if(e[0].type!==`float32`&&e[0].type!==`float64`)throw Error(`Invalid input type.`)}}),sl,cl,ll,ul,dl,fl,pl,ml,hl,gl=M(()=>{"use strict";hi(),gi(),sl=(e,t,n)=>{hl(t);let r=e.run(dl(t[0]),t);return[e.run(ml(e,t[0],n,r.dims),[t[0],r,t[1],t[2]])]},cl=e=>e.attributes.getFloat(`epsilon`,1e-5),ll={name:`InstanceNormalization_MeanAndVariance`,inputNames:[`X`],inputTypes:[0]},ul=(e,t)=>{let n=t.dims.slice(),r=n[1],i=n[2]*n[3],a=[n[0],r],o=`
      vec4 process(int[2] indices) {
        vec4 v = vec4(0.0);
        int a[4];
        a[0] = indices[0];
        a[1] = indices[1];
        float temp = 0.0;
        for(int a2=0; a2<${n[2]}; a2++) {
          a[2] = a2;
          for(int a3=0; a3<${n[3]}; a3++) {
            a[3] = a3;
            float x = _X(a);
            temp += x;
          }
        }
        float mean = temp / float(${i});
        temp = 0.0;
        for(int a2=0; a2<${n[2]}; a2++) {
          a[2] = a2;
          for(int a3=0; a3<${n[3]}; a3++) {
            a[3] = a3;
            float x = _X(a);
            temp += (x - mean) * (x - mean);
          }
        }
        v.r = mean;
        v.g = temp / float(${i});

        return v;
      }`;return{...e,output:{dims:a,type:t.type,textureType:4},shaderSource:o}},dl=e=>({...ll,get:()=>ul(ll,e)}),fl={name:`InstanceNormalization_ComputeOutput`,inputNames:[`X`,`MeanAndVariance`,`Scale`,`B`],inputTypes:[0,4,0,0]},pl=(e,t,n,r,i)=>{let a=U(e.session.backend.glContext.version),[o,s]=e.calculateTextureWidthAndHeight(i,4),[c,l]=[o/4,s],u=`
      vec4 get_MeanAndVariance(int[2] mv) {
        int offset = indicesToOffset_MeanAndVariance(mv);
        vec2 coords = offsetToCoords(offset, ${c}, ${l});
        return ${a.texture2D}(MeanAndVariance, coords);
      }

      float process(int[4] indices) {
        int mv[2];
        mv[0] = indices[0];
        mv[1] = indices[1];
        vec4 mean_and_variance = get_MeanAndVariance(mv);
        float mean = mean_and_variance.r;
        float variance = mean_and_variance.g;

        int sb[1];
        sb[0] = indices[1];
        float scale = _Scale(sb);
        float b = _B(sb);

        return scale * (_X(indices) - mean) / sqrt(variance + epsilon) + b;
      }`;return{...t,output:{dims:n.dims,type:n.type,textureType:0},variables:[{name:`epsilon`,type:`float`,data:r}],shaderSource:u}},ml=(e,t,n,r)=>{let i={...fl,cacheHint:`${n}`};return{...i,get:()=>pl(e,i,t,n,r)}},hl=e=>{if(!e||e.length!==3)throw Error(`InstanceNormalization requires 3 inputs.`);let t=e[0],n=e[1],r=e[2];if(t.dims.length<3||n.dims.length!==1||r.dims.length!==1)throw Error(`Invalid input shape.`);if(n.dims[0]!==t.dims[1]||r.dims[0]!==t.dims[1])throw Error(`Input shapes are mismatched.`);if(t.type!==`float32`&&t.type!==`float64`||n.type!==`float32`&&n.type!==`float64`||r.type!==`float32`&&r.type!==`float64`)throw Error(`Invalid input type.`);if(e[0].dims.length!==4)throw Error(`Only support 4-D input shape.`)}});function _l(e,t){let n=e[0].dims[1],r=e[0].dims.length,i=-Math.floor((t.size-1)/2),a=Math.ceil((t.size-1)/2),o=`float(${t.alpha}) / float(${t.size})`,s=`
    float process(int indices[${r}]) {
        int c = indices[1];
        float x = _X(indices);
        float square_sum = 0.0;

        for (int i = ${i}; i <= ${a}; i++) {
          int idx = c + i;
          if (c >= 0 && c < ${n}) {
            indices[1] = idx;
            float j = _X(indices);
            square_sum += j * j;
          }
        }
        return x / pow(${`float(${t.bias})`} + ${o} * square_sum, ${`float(${t.beta})`});
    }`;return{...xl,cacheHint:t.cacheKey,output:{dims:e[0].dims,type:e[0].type,textureType:0},shaderSource:s}}function vl(e,t){return{...xl,cacheHint:t.cacheKey,get:()=>_l(e,t)}}var yl,bl,xl,Sl,Cl=M(()=>{"use strict";ua(),gi(),yl=(e,t,n)=>(Sl(t),[e.run(vl(t,n),t)]),bl=e=>{let t=e.attributes.getFloat(`alpha`,1e-4),n=e.attributes.getFloat(`beta`,.75),r=e.attributes.getFloat(`bias`,1),i=e.attributes.getInt(`size`);return la({alpha:t,beta:n,bias:r,size:i})},xl={name:`LRN`,inputNames:[`X`],inputTypes:[0]},Sl=e=>{if(!e||e.length!==1)throw Error(`LRN requires 1 input.`);if(e[0].dims.length!==4)throw Error(`currently only support LRN for input with "NCHW" format`);if(e[0].type!==`float32`)throw Error(`input should be float type`)}}),wl,Tl,El,Dl,Ol,kl,Al,jl,Ml,Nl,Pl,Fl,Il,Ll=M(()=>{"use strict";ua(),ei(),hi(),gi(),wl={name:`Pad`,inputNames:[`A`],inputTypes:[0]},Tl=(e,t,n)=>(jl(t),[e.run({...wl,cacheHint:n.cacheKey,get:()=>Al(e,t[0],n)},t)]),El=e=>{let t=e.attributes.getString(`mode`,`constant`),n=e.attributes.getFloat(`value`,0),r=e.attributes.getInts(`pads`);return la({mode:t,value:n,pads:r})},Dl=(e,t,n)=>{Ml(t);let r=kl(e,t,n);return Tl(e,[t[0]],r)},Ol=e=>e.attributes.getString(`mode`,`constant`),kl=(e,t,n)=>{if(!e.session.isInitializer(t[1].dataId)||t.length>=3&&!e.session.isInitializer(t[2].dataId))throw Error(`dynamic pad attributes are not allowed`);let r=Array.from(t[1].integerData),i=t.length>=3?t[2].floatData[0]:0;return la({mode:n,pads:r,value:i})},Al=(e,t,n)=>{let r=V.padShape(t.dims.slice(),n.pads),i=r.length,a=`
      ${Nl(e,t,n)}
      float process(int[${i}] indices) {
          return padA(indices);
      }`;return{name:`Pad`,inputNames:[`A`],inputTypes:[0],output:{dims:r,type:t.type,textureType:0},shaderSource:a}},jl=e=>{if(!e||e.length!==1)throw Error(`Pad requires 1 input`);if(e[0].type!==`float32`&&e[0].type!==`float64`)throw Error(`Invalid input type.`)},Ml=e=>{if(!e||e.length!==2&&e.length!==3)throw Error(`Pad requires 2 or 3 inputs`);if(e[1].type!==`int32`||e.length>=3&&e[2].type===`string`)throw Error(`Invalid input type.`)},Nl=(e,t,n)=>{let r=U(e.session.backend.glContext.version),[i,a]=e.calculateTextureWidthAndHeight(t.dims,0),o=V.computeStrides(t.dims);switch(n.mode){case`constant`:return Pl(r,t.dims,o,i,a,n.pads,n.value);case`reflect`:return Fl(r,t.dims,o,i,a,n.pads);case`edge`:return Il(r,t.dims,o,i,a,n.pads);default:throw Error(`Invalid mode`)}},Pl=(e,t,n,r,i,a,o)=>{let s=t.length,c=``;for(let e=s-1;e>=0;--e)c+=`
        k = m[${e}] - ${a[e]};
        if (k < 0)  return constant;
        if (k >= ${t[e]}) return constant;
        offset += k * ${n[e]};
        `;return`
      float padA(int m[${s}]) {
        const float constant = float(${o});
        int offset = 0;
        int k = 0;
        ${c}
        vec2 coords = offsetToCoords(offset, ${r}, ${i});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},Fl=(e,t,n,r,i,a)=>{let o=t.length,s=``;for(let e=o-1;e>=0;--e)s+=`
        k = m[${e}] - ${a[e]};
        if (k < 0) { k = -k; }
        {
          const int _2n_1 = ${2*(t[e]-1)};
          k = int( mod( float(k), float(_2n_1) ) ) ;
          if(k >= ${t[e]}) { k = _2n_1 - k; }
        }
        offset += k * ${n[e]};
        `;return`
      float padA(int m[${o}]) {
        int offset = 0;
        int k = 0;
        ${s}
        vec2 coords = offsetToCoords(offset, ${r}, ${i});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},Il=(e,t,n,r,i,a)=>{let o=t.length,s=``;for(let e=o-1;e>=0;--e)s+=`
        k = m[${e}] - ${a[e]};
        if (k < 0)  k = 0;
        if (k >= ${t[e]}) k = ${t[e]-1};
        offset += k * ${n[e]};
      `;return`
      float padA(int m[${o}]) {
        int offset = 0;
        int k = 0;
        ${s}
        vec2 coords = offsetToCoords(offset, ${r}, ${i});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `}}),Rl,zl,Bl,Vl,Hl,Ul,Wl,Gl,Kl,ql,Jl,Yl,Xl,Zl,Ql,$l,eu=M(()=>{"use strict";ua(),ei(),gi(),Rl=(e,t,n)=>{Xl(t);let r={name:`AveragePool`,inputNames:[`X`],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...r,get:()=>Bl(t,r,!1,n)},t)]},zl=e=>{let t=e.attributes.getString(`auto_pad`,`NOTSET`),n=e.attributes.getInt(`ceil_mode`,0),r=e.attributes.getInt(`count_include_pad`,0)!==0,i=e.attributes.getInts(`kernel_shape`),a=e.attributes.getInts(`strides`,[]),o=e.attributes.getInts(`pads`,[]);if(n!==0)throw Error(`using ceil() in shape computation is not yet supported for AveragePool`);return la({autoPad:t,ceilMode:n,countIncludePad:r,kernelShape:i,strides:a,pads:o})},Bl=(e,t,n,r)=>{let[i,a]=Kl(e,r,n),o=V.size(i.kernelShape),s=``;i.countIncludePad?s+=`value /= float(${o});`:s+=`value /= float(${o} - pad);`;let c=`
        ${Zl(e[0].dims,i,`value += _X(x);`,s,`0.0`)}
      `;return{...t,output:{dims:a,type:e[0].type,textureType:0},shaderSource:c}},Vl=(e,t,n)=>{Xl(t);let r={name:`GlobalAveragePool`,inputNames:[`X`],inputTypes:[0],cacheHint:`${n.countIncludePad}`};return[e.run({...r,get:()=>Bl(t,r,!0,n)},t)]},Hl=e=>{let t=e.attributes.getInt(`count_include_pad`,0)!==0;return la({autoPad:``,ceilMode:0,countIncludePad:t,kernelShape:[],strides:[],pads:[]})},Ul=(e,t,n)=>{Xl(t);let r={name:`MaxPool`,inputNames:[`X`],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...r,get:()=>Gl(t,r,!1,n)},t)]},Wl=e=>{let t=e.attributes.getString(`auto_pad`,`NOTSET`),n=e.attributes.getInt(`ceil_mode`,0),r=e.attributes.getInts(`kernel_shape`),i=e.attributes.getInts(`strides`,[]),a=e.attributes.getInts(`pads`,[]),o=e.attributes.getInt(`storage_order`,0),s=e.attributes.getInts(`dilations`,[]);if(o!==0)throw Error(`column major storage order is not yet supported for MaxPool`);if(n!==0)throw Error(`using ceil() in shape computation is not yet supported for MaxPool`);return la({autoPad:t,ceilMode:n,countIncludePad:!1,kernelShape:r,strides:i,pads:a,storageOrder:o,dilations:s})},Gl=(e,t,n,r)=>{let[i,a]=Kl(e,r,n),o=`
      ${Zl(e[0].dims,i,`
      value = max(_X(x), value);
    `,``,`-1e5`)}
    `;return{...t,output:{dims:a,type:e[0].type,textureType:0},shaderSource:o}},Kl=(e,t,n)=>{let r=e[0].dims.slice(),i=Object.hasOwnProperty.call(t,`dilations`),a=t.kernelShape.slice(),o=t.strides.slice(),s=i?t.dilations.slice():[],c=t.pads.slice();Zr.adjustPoolAttributes(n,r,a,o,s,c);let l=Zr.computePoolOutputShape(n,r,o,s,a,c,t.autoPad),u=Object.assign({},t);return i?Object.assign(u,{kernelShape:a,strides:o,pads:c,dilations:s,cacheKey:t.cacheKey}):Object.assign(u,{kernelShape:a,strides:o,pads:c,cacheKey:t.cacheKey}),[u,l]},ql={autoPad:``,ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[],cacheKey:``},Jl={name:`GlobalMaxPool`,inputNames:[`X`],inputTypes:[0]},Yl=(e,t)=>(Xl(t),[e.run({...Jl,get:()=>Gl(t,Jl,!0,ql)},t)]),Xl=e=>{if(!e||e.length!==1)throw Error(`Pool ops requires 1 input.`);if(e[0].type!==`float32`&&e[0].type!==`float64`)throw Error(`Invalid input type.`)},Zl=(e,t,n,r,i)=>{let a=e.length;if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],s=t.strides[t.strides.length-1],c=t.pads[t.pads.length/2-1],l=t.pads[t.pads.length-1],u=e[a-1],d=``,f=``,p=``;if(d=c+l===0?`
          for (int i = 0; i < ${o}; i++) {
            x[${a} - 1] = indices[${a} - 1] * ${s} - ${c} + i;
            ${n}
          }`:`
          for (int i = 0; i < ${o}; i++) {
            x[${a} - 1] = indices[${a} - 1] * ${s} - ${c} + i;
            if (x[${a} - 1] < 0 || x[${a} - 1] >= ${u}) {
              pad++;
              continue;
            }
            ${n}
          }`,t.kernelShape.length===2){let n=t.kernelShape[t.kernelShape.length-2],r=t.strides[t.strides.length-2],i=t.pads[t.pads.length/2-2],s=t.pads[t.pads.length-2],c=e[a-2];f=i+s===0?`
            for (int j = 0; j < ${n}; j++) {
              x[${a} - 2] = indices[${a} - 2] * ${r} - ${i} + j;
            `:`
            for (int j = 0; j < ${n}; j++) {
              x[${a} - 2] = indices[${a} - 2] * ${r} - ${i} + j;
              if (x[${a} - 2] < 0 || x[${a} - 2] >= ${c}) {
                pad+= ${o};
                continue;
              }
          `,p=`
          }
        `}return`
        float process(int indices[${a}]) {
          int x[${a}];
          copyVec(indices, x);

          float value = ${i};
          int pad = 0;
          ${f}
          ${d}
          ${p}
          ${r}
          return value;
        }
      `}{let o=V.size(t.kernelShape),s=V.computeStrides(t.kernelShape),c=s.length,l=t.pads.length,u=$l(c),d=Ql(e,`inputDims`),f=Ql(t.pads,`pads`),p=Ql(s,`kernelStrides`),m=Ql(t.strides,`strides`),h=t.pads.reduce((e,t)=>e+t),g=``;return g=h?`
            if (x[j] >= inputDims[j] || x[j] < 0) {
              pad++;
              isPad = true;
              break;
            }
          }
          if (!isPad) {
            ${n}
          }`:`
          }
          ${n}
        `,`
        ${u}
        float process(int indices[${a}]) {
          int x[${a}];
          copyVec(indices, x);
          int offset[${c}];
          int pads[${l}];
          int inputDims[${a}];
          int kernelStrides[${c}];
          int strides[${c}];
          ${f}
          ${d}
          ${m}
          ${p}

          float value = ${i};
          int pad = 0;
          bool isPad = false;
          for (int i = 0; i < ${o}; i++) {
            offsetToIndices(i, kernelStrides, offset);
            isPad = false;
            for (int j = ${a} - ${c}; j < ${a}; j++) {
              x[j] = indices[j] * strides[j - ${a} + ${c}]
                + offset[j - ${a} + ${c}] - pads[j - 2];
              ${g}
          }
          ${r}

          return value;
        }
      `}},Ql=(e,t)=>{let n=``;for(let r=0;r<e.length;r++)n+=`
      ${t}[${r}] = ${e[r]};
    `;return n},$l=e=>`
  void offsetToIndices(int offset, int[${e}] strides, out int[${e}] indices) {
    if (${e} == 0) {
      return;
    }
    for (int i = 0; i < ${e} - 1; ++i) {
      indices[i] = offset / strides[i];
      offset -= indices[i] * strides[i];
    }
    indices[${e} - 1] = offset;
  }`}),tu,nu,ru,iu,au,ou,su,cu,lu,uu,du,fu=M(()=>{"use strict";ua(),Lc(),ei(),gi(),tu=(e,t,n,r,i)=>{iu(t);let a={name:r,inputNames:[`A`],inputTypes:[0]};return[e.run({...a,cacheHint:n.cacheKey,get:()=>ru(e,t,n,r,i,a)},t)]},nu=e=>{let t=e.attributes.getInts(`axes`,[]),n=e.attributes.getInt(`keepdims`,1)===1;return la({axes:t,keepDims:n})},ru=(e,t,n,r,i,a)=>{let o=[],s=t[0].dims.length||1,c=[],l=V.normalizeAxes(n.axes,t[0].dims.length),u=i(t,l),d=u[1];for(let e=0;e<t[0].dims.length;e++)l.indexOf(e)>=0||l.length===0?(n.keepDims&&o.push(1),d=`
          for(int j${e} = 0; j${e} < ${t[0].dims[e]}; j${e}++) {
            inputIdx[${e}] = j${e};
            ${d}
          }`):(c.push(`inputIdx[${e}] = outputIdx[${o.length}];`),o.push(t[0].dims[e]));let f=`
      float process(int outputIdx[${o.length||1}]) {
        float value;                 // final result
        int inputIdx[${s}];      // addressing input data
        ${c.join(`
`)}
        ${u[0]}       // init ops for reduce max/min
        ${d}
        ${u[2]}       // final computation for reduce mean
        return value;
      }`;return{...a,output:{dims:o,type:t[0].type,textureType:0},shaderSource:f}},iu=e=>{if(!e||e.length!==1)throw Error(`Reduce op requires 1 input.`);if(Ic.indexOf(e[0].type)===-1)throw Error(`Invalid input type.`)},au=(e,t,n)=>tu(e,t,n,`ReduceSum`,()=>[`value = 0.0;`,`value += _A(inputIdx);`,``]),ou=(e,t,n)=>tu(e,t,n,`ReduceMean`,(e,t)=>{let n=1;for(let r=0;r<e[0].dims.length;r++)(t.indexOf(r)>=0||t.length===0)&&(n*=e[0].dims[r]);return[`value = 0.0;`,`value += _A(inputIdx);`,`value /= ${n}.;`]}),su=(e,t,n)=>tu(e,t,n,`ReduceMax`,(e,t)=>{let n=[];for(let r=0;r<e[0].dims.length;r++)(t.indexOf(r)>=0||t.length===0)&&n.push(`inputIdx[${r}] = 0;`);return[`${n.join(`
`)}
value = _A(inputIdx);`,`value = max(value, _A(inputIdx));`,``]}),cu=(e,t,n)=>tu(e,t,n,`ReduceMin`,(e,t)=>{let n=[];for(let r=0;r<e[0].dims.length;r++)(t.indexOf(r)>=0||t.length===0)&&n.push(`inputIdx[${r}] = 0;`);return[`${n.join(`
`)}
value = _A(inputIdx);`,`value = min(value, _A(inputIdx));`,``]}),lu=(e,t,n)=>tu(e,t,n,`ReduceProd`,()=>[`value = 1.0;`,`value *= _A(inputIdx);`,``]),uu=(e,t,n)=>tu(e,t,n,`ReduceLogSum`,()=>[`value = 0.0;`,`value += _A(inputIdx);`,`value = log(value);`]),du=(e,t,n)=>tu(e,t,n,`ReduceLogSumSquare`,()=>[`float t; value = 0.0;`,`t = _A(inputIdx); value += t * t;`,``])}),pu,mu=M(()=>{"use strict";ei(),pu=(e,t)=>{let n=V.calculateReshapedDims(t[0].dims,t[1].integerData);return e.session.pack?[e.reshapePacked(t[0],n)]:[e.reshapeUnpacked(t[0],n)]}}),hu,gu,_u,vu,yu,bu,xu,Su,Cu=M(()=>{"use strict";ua(),hi(),gi(),hu={name:`Upsample`,inputNames:[`X`],inputTypes:[0]},gu=(e,t,n)=>(xu(t,n),[e.run({...hu,cacheHint:n.cacheKey,get:()=>bu(e,t,n)},t)]),_u=e=>yu(e,7),vu=e=>yu(e,9),yu=(e,t)=>{let n=t>=10,r=e.attributes.getString(`mode`,`nearest`);if(r!==`nearest`&&r!==`linear`&&(t<11||r!==`cubic`))throw Error(`unrecognized mode: ${r}`);let i=[];t<9&&(i=e.attributes.getFloats(`scales`),Su(i,r,n));let a=e.attributes.getFloat(`extrapolation_value`,0),o=t>10?e.attributes.getString(`coordinate_transformation_mode`,`half_pixel`):`asymmetric`;if([`asymmetric`,`pytorch_half_pixel`,`tf_half_pixel_for_nn`,`align_corners`,`tf_crop_and_resize`,`half_pixel`].indexOf(o)===-1)throw Error(`coordinate_transform_mode '${o}' is not supported`);let s=o===`tf_crop_and_resize`,c=s,l=r===`nearest`&&t>=11?e.attributes.getString(`nearest_mode`,`round_prefer_floor`):``;if([`round_prefer_floor`,`round_prefer_ceil`,`floor`,`ceil`,``].indexOf(l)===-1)throw Error(`nearest_mode '${l}' is not supported`);let u=e.attributes.getFloat(`cubic_coeff_a`,-.75),d=e.attributes.getInt(`exclude_outside`,0)!==0;if(d&&r!==`cubic`)throw Error(`exclude_outside can be set to 1 only when mode is CUBIC.`);let f=t<11||r===`nearest`&&o===`asymmetric`&&l===`floor`,p=0,m=0,h=0;return t>10?e.inputs.length>2?(p=1,m=2,h=3):(m=1,h=2):t===9&&(m=1),la({opset:t,isResize:n,mode:r,scales:i,extrapolationValue:a,coordinateTransformMode:o,useExtrapolation:c,needRoiInput:s,nearestMode:l,cubicCoefficientA:u,excludeOutside:d,useNearest2xOptimization:f,roiInputIdx:p,scalesInputIdx:m,sizesInputIdx:h})},bu=(e,t,n)=>{let r=U(e.session.backend.glContext.version),[i,a]=e.calculateTextureWidthAndHeight(t[0].dims,0),o=t[0].dims.map((e,t)=>Math.floor(e*n.scales[t])),[s,c]=e.calculateTextureWidthAndHeight(o,0),l=o.length,u=Array(l),d=Array(l),f=`
      int output_pitches[${l}];
      int input_pitches[${l}];
      `;for(let e=l-1;e>=0;e--)u[e]=e===l-1?1:u[e+1]*o[e+1],d[e]=e===l-1?1:d[e+1]*t[0].dims[e+1],f+=`
        output_pitches[${e}] = ${u[e]};
        input_pitches[${e}] = ${d[e]};
        `;let p=`
      float getInputFloat(int index) {
        vec2 coords = offsetToCoords(index, ${i}, ${a});
        float value = getColorAsFloat(${r.texture2D}(X, coords));
        return value;
      }
      `,m=n.mode===`nearest`?`
    ${p}
    float process(int indices[${l}]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${s}, ${c});

      ${f}

      int d, m;
      for (int dim = 0; dim < ${l}; ++dim) {
        d = output_index / output_pitches[dim];
        m = output_index - d * output_pitches[dim];
        output_index = m;

        if (scales[dim] != 1 && d > 0) {
          int d2 = d / scales[dim];
          m = d - d2 * scales[dim];
          d = d2;
        }
        input_index += input_pitches[dim] * d;
      }

      return getInputFloat(input_index);
    }`:l===4?`
    ${p}
    float process(int indices[4]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${s}, ${c});

      ${f}

      int m;
      int index_of_dim0, index_of_dim1, index_of_dim2, index_of_dim3;
      index_of_dim0 = output_index / output_pitches[0];
      m = output_index - index_of_dim0 * output_pitches[0];
      index_of_dim1 = m / output_pitches[1];
      m = m - index_of_dim1 * output_pitches[1];
      index_of_dim2 = m / output_pitches[2];
      m = m - index_of_dim2 * output_pitches[2];
      index_of_dim3 = m;

      int index_of_input_dim2, index_of_input_dim3, x_offset, y_offset;
      index_of_input_dim2 = index_of_dim2 / scales[2];
      y_offset = index_of_dim2 - index_of_input_dim2 * scales[2];
      index_of_input_dim3 = index_of_dim3 / scales[3];
      x_offset = index_of_dim3 - index_of_input_dim3 * scales[3];

      input_index = index_of_dim0 * input_pitches[0] +
            index_of_dim1 * input_pitches[1] +
            index_of_input_dim2 * input_pitches[2] +
            index_of_input_dim3;

      float x00 = getInputFloat(input_index);
      float x10, x01, x11;

      bool end_of_dim2 = false;
      if (index_of_input_dim2 == (${t[0].dims[2]} - 1)) {
        // It's the end in dimension 2
        x01 = x00;
        end_of_dim2 = true;
      } else {
        x01 = getInputFloat(input_index + input_pitches[2]);
      }

      if (index_of_input_dim3 == (input_pitches[2] - 1)) {
        // It's the end in dimension 3
        x10 = x00;
        x11 = x01;
      }
      else {
        x10 = getInputFloat(input_index + 1);
        x11 = end_of_dim2 ? x10 : getInputFloat(input_index + input_pitches[2] + 1);
      }

      float y0 = x00 + float(y_offset) * (x01 - x00) / float(scales[2]);
      float y1 = x10 + float(y_offset) * (x11 - x10) / float(scales[2]);
      return y0 + float(x_offset) * (y1 - y0) / float(scales[3]);
    }`:`
    ${p}
    float process(int indices[2]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${s}, ${c});

      ${f}

      int m;
      int index_of_dim0, index_of_dim1;
      index_of_dim0 = output_index / output_pitches[0];
      m = output_index - index_of_dim0 * output_pitches[0];
      index_of_dim1 = m;

      int index_of_input_dim0, index_of_input_dim1, x_offset, y_offset;
      index_of_input_dim0 = index_of_dim0 / scales[0];
      y_offset = index_of_dim0 - index_of_input_dim0 * scales[0];
      index_of_input_dim1 = index_of_dim1 / scales[1];
      x_offset = index_of_dim1 - index_of_input_dim1 * scales[1];

      input_index = index_of_input_dim0 * input_pitches[0] + index_of_input_dim1;

      float x00 = getInputFloat(input_index);
      float x10, x01, x11;

      bool end_of_dim0 = false;
      if (index_of_input_dim0 == (${t[0].dims[0]} - 1)) {
        // It's the end in dimension 0
        x01 = x00;
        end_of_dim0 = true;
      } else {
        x01 = getInputFloat(input_index + input_pitches[0]);
      }

      if (index_of_input_dim1 == (input_pitches[0] - 1)) {
        // It's the end in dimension 1
        x10 = x00;
        x11 = x01;
      }
      else {
        x10 = getInputFloat(input_index + 1);
        x11 = end_of_dim0 ? x10 : getInputFloat(input_index + input_pitches[0] + 1);
      }

      float y0 = x00 + float(y_offset) * (x01 - x00) / float(scales[0]);
      float y1 = x10 + float(y_offset) * (x11 - x10) / float(scales[0]);
      return y0 + float(x_offset) * (y1 - y0) / float(scales[1]);
    }`;return{...hu,output:{dims:o,type:t[0].type,textureType:0},shaderSource:m,variables:[{name:`scales`,type:`int`,arrayLength:n.scales.length,data:n.scales.map(e=>Math.ceil(e))}]}},xu=(e,t)=>{if(!e||t.opset<9&&e.length!==1||t.opset>=9&&t.opset<11&&e.length!==2||t.opset>=11&&e.length<2)throw Error(`invalid inputs.`);if(t.scales.length>0&&e[0].dims.length!==t.scales.length)throw Error(`Invalid input shape.`);if(e[0].type===`string`)throw Error(`Invalid input tensor types.`)},Su=(e,t,n)=>{if(n){for(let t of e)if(t<=0)throw Error(`Scale value should be greater than 0.`)}else for(let t of e)if(t<1)throw Error(`Scale value should be greater than or equal to 1.`);if((t===`linear`||t===`cubic`)&&e.length!==2&&(e.length!==4||e[0]!==1||e[1]!==1))throw Error(`'Linear' mode and 'Cubic' mode only support 2-D inputs ('Bilinear', 'Bicubic')         or 4-D inputs with the corresponding outermost 2 scale values being 1         in the ${n?`Resize`:`Upsample`} opeartor.`)}}),wu,Tu,Eu,Du,Ou,ku,Au,ju,Mu=M(()=>{"use strict";hi(),gi(),wi(),Oi(),Cu(),wu={name:`Resize`,inputNames:[`A`],inputTypes:[2]},Tu=(e,t,n)=>(xu(t,n),[e.run({...wu,cacheHint:n.cacheKey,get:()=>Ou(e,t,n)},t)]),Eu=e=>yu(e,10),Du=e=>yu(e,11),Ou=(e,t,n)=>{let r=U(e.session.backend.glContext.version),[i,a]=ku(t,n);if(i.every(e=>e===1)&&n.coordinateTransformMode!==`tf_crop_and_resize`)return{...wu,output:{dims:a,type:t[0].type,textureType:2},hasMain:!0,shaderSource:`void main() {
                    vec4 v = ${r.texture2D}(X, TexCoords);
                    ${r.output} = v;
                }`};let o=a.length;if(o<2)throw Error(`output dimension should be at least 2, but got ${o}`);let s=a[o-2],c=a[o-1],l=t[0].dims;if(o!==l.length)throw Error(`output dimension should match input ${l.length}, but got ${o}`);let u=l[o-2],d=l[o-1],f=i[o-2],p=i[o-1],m=``;if(n.mode!==`linear`)throw Error(`resize (packed) does not support mode: '${n.mode}'`);switch(n.coordinateTransformMode){case`asymmetric`:m=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        return vec4(coords) / scaleWHWH;
                    }
                `;break;case`half_pixel`:m=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        return (vec4(coords) + 0.5) / scaleWHWH - 0.5;
                    }
                `;break;case`pytorch_half_pixel`:m=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        vec4 fcoords = vec4(coords);
                        return vec4(
                            ${c}.0 > 1.0 ? (fcoords.x + 0.5) / scaleWHWH.x - 0.5 : 0.0,
                            ${s}.0 > 1.0 ? (fcoords.y + 0.5) / scaleWHWH.y - 0.5 : 0.0,
                            ${c}.0 > 1.0 ? (fcoords.z + 0.5) / scaleWHWH.z - 0.5 : 0.0,
                            ${s}.0 > 1.0 ? (fcoords.w + 0.5) / scaleWHWH.w - 0.5 : 0.0
                          );
                    }
                `;break;case`align_corners`:m=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        vec4 resized = vec4(${c}.0 - 1.0, ${s}.0 - 1.0, ${c}.0 - 1.0,
                            ${s}.0 - 1.0);
                        vec4 original = vec4(${d}.0 - 1.0, ${u}.0 - 1.0, ${d}.0 - 1.0,
                            ${u}.0 - 1.0);
                        vec4 new_scale = original / resized;
                        return vec4(coords) * new_scale;
                    }
                `;break;default:throw Error(`resize (packed) does not support coordinateTransformMode:                                 '${n.coordinateTransformMode}'`)}let h=Si(o),g=`
            const vec2 inputWH = vec2(${u}.0, ${d}.0);
            const vec4 scaleWHWH = vec4(float(${f}), float(${p}), float(${f}), float(${p}));
            ${Di()}
            ${m}
            float getAValue(int x10, int r, int c, int d) {
                return getChannel(getA(x10, r, c, d), vec2(c, d));
            }
            void main() {
                ${h} rc = getOutputCoords();

                int batch = rc[0];
                int depth = rc[1];

                // retrieve the 4 coordinates that is used in the 4 packed output values.
                ivec4 coords = ivec4(rc.wz, rc.w + 1, rc.z + 1);

                // calculate the source index in fraction
                vec4 sourceFrac = getSourceFracIndex(coords);

                // get the lower and upper bound of the 4 values that will be packed into one texel.
                ivec4 x00 = ivec4(max(sourceFrac.xy, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.xy)));
                ivec4 x01 = ivec4(max(sourceFrac.xw, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.xw)));
                ivec4 x10 = ivec4(max(sourceFrac.zy, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.zy)));
                ivec4 x11 = ivec4(max(sourceFrac.zw, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.zw)));

                bool hasNextRow = rc.w < ${s-1};
                bool hasNextCol = rc.z < ${c-1};

                // pack x00, x01, x10, x11's top-left corner into one vec4 structure
                vec4 topLeft = vec4(
                    getAValue(batch, depth, x00.x, x00.y),
                    hasNextCol ? getAValue(batch, depth, x01.x, x01.y) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.x, x10.y) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.x, x11.y) : 0.0);

                // pack x00, x01, x10, x11's top-right corner into one vec4 structure
                vec4 topRight = vec4(
                    getAValue(batch, depth, x00.x, x00.w),
                    hasNextCol ? getAValue(batch, depth, x01.x, x01.w) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.x, x10.w) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.x, x11.w) : 0.0);

                // pack x00, x01, x10, x11's bottom-left corner into one vec4 structure
                vec4 bottomLeft = vec4(
                    getAValue(batch, depth, x00.z, x00.y),
                    hasNextCol ? getAValue(batch, depth, x01.z, x01.y) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.z, x10.y) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.z, x11.y) : 0.0);

                // pack x00, x01, x10, x11's bottom-right corner into one vec4 structure
                vec4 bottomRight = vec4(
                    getAValue(batch, depth, x00.z, x00.w),
                    hasNextCol ? getAValue(batch, depth, x01.z, x01.w) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.z, x10.w) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.z, x11.w) : 0.0);

                // calculate the interpolation fraction on u and v direction
                vec4 frac = vec4(sourceFrac) - floor(sourceFrac);
                vec4 clampFrac = clamp(frac, vec4(0.0), vec4(1.0));

                vec4 top = mix(topLeft, topRight, clampFrac.ywyw);
                vec4 bottom = mix(bottomLeft, bottomRight, clampFrac.ywyw);
                vec4 newValue = mix(top, bottom, clampFrac.xxzz);

                ${r.output} = vec4(newValue);
            }
        `;return{...wu,output:{dims:a,type:t[0].type,textureType:2},hasMain:!0,shaderSource:g}},ku=(e,t)=>{let n=e[0].dims,r=t.scales,i;if(r.length===0){let a=e[t.scalesInputIdx];if(a&&a.size!==0){if(e[t.sizesInputIdx])throw Error(`Only one of scales or sizes must be provided as input.`);r=Au(a,t.mode,t.isResize)}else{let a=e[t.sizesInputIdx];if(!a||a.size===0)throw Error(`Either scales or sizes MUST be provided as input.`);i=Array.from(a.integerData),r=ju(i,n,t.mode,t.isResize)}}else if(e[t.sizesInputIdx])throw Error(`Only one of scales or sizes must be provided as input.`);let a=i||n.map((e,t)=>Math.floor(e*r[t]));return[r,a]},Au=(e,t,n)=>{let r=Array.from(e.floatData);return Su(r,t,n),r},ju=(e,t,n,r)=>{let i=t.length,a=Array(i);for(let n=0,r=i;n<r;n++)if(t[n]===0){if(e[n]!==0)throw Error(`Input dim is zero but required output dim is non-zero.`);a[n]=1}else a[n]=e[n]/t[n];return Su(a,n,r),a}}),Nu,Pu,Fu=M(()=>{"use strict";li(),Nu=(e,t)=>(Pu(t),[new ci([t[0].dims.length],`int32`,void 0,void 0,new Int32Array(t[0].dims))]),Pu=e=>{if(!e||e.length!==1)throw Error(`Shape requires 1 input.`)}}),Iu,Lu,Ru,zu,Bu,Vu,Hu,Uu,Wu=M(()=>{"use strict";ua(),Lc(),ei(),gi(),Iu={name:`Slice`,inputNames:[`A`],inputTypes:[0]},Lu=(e,t,n)=>(Bu(t),[e.run({...Iu,cacheHint:n.cacheKey,get:()=>zu(e,t[0],n)},t)]),Ru=e=>{let t=e.attributes.getInts(`starts`),n=e.attributes.getInts(`ends`),r=e.attributes.getInts(`axes`,[]);return la({starts:t,ends:n,axes:r})},zu=(e,t,n)=>{let r=n.axes.length===0?t.dims.slice(0).map((e,t)=>t):n.axes,i=V.normalizeAxes(r,t.dims.length),a=n.starts.map((e,n)=>e>t.dims[i[n]]-1?t.dims[i[n]]:V.normalizeAxis(e,t.dims[i[n]])),o=n.ends.map((e,n)=>e>t.dims[i[n]]-1?t.dims[i[n]]:V.normalizeAxis(e,t.dims[i[n]])),s=t.dims.slice(),c=[];for(let e=0;e<i.length;e++)s[i[e]]=o[e]-a[e],a[e]>0&&c.push(`outputIdx[${i[e]}] += ${a[e]};`);let l=`
      float process(int outputIdx[${s.length}]) {
        ${c.join(`
      `)}
        return _A(outputIdx);
      }`;return{...Iu,output:{dims:s,type:t.type,textureType:0},shaderSource:l}},Bu=e=>{if(!e||e.length!==1)throw Error(`Slice requires 1 input.`);if(Ic.indexOf(e[0].type)===-1)throw Error(`Invalid input type.`)},Vu=(e,t)=>{Uu(t);let n=Hu(e,t);return[e.run({...Iu,cacheHint:n.cacheKey,get:()=>zu(e,t[0],n)},[t[0]])]},Hu=(e,t)=>{if(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)||t.length>=4&&!e.session.isInitializer(t[3].dataId)||t.length>=5&&!e.session.isInitializer(t[4].dataId))throw Error(`dynamic slice attributes are not allowed`);if(t.length>=5&&t[4].integerData.some(e=>e!==1))throw Error(`currently non-1 steps is not supported for Slice`);let n=Array.from(t[1].integerData),r=Array.from(t[2].integerData),i=t.length>=4?Array.from(t[3].integerData):[];return{starts:n,ends:r,axes:i,cacheKey:`${i};${n};${r}`}},Uu=e=>{if(!e||e.length<3||e.length>5)throw Error(`Invalid input number.`);if(e[1].type!==`int32`||e[1].dims.length!==1||e[2].type!==`int32`||e[2].dims.length!==1||e.length>=4&&(e[3].type!==`int32`||e[3].dims.length!==1)||e.length>=5&&(e[4].type!==`int32`||e[4].dims.length!==1))throw Error(`Invalid input type.`)}}),Gu,Ku,qu,Ju,Yu,Xu,Zu,Qu,$u,ed,td,nd,rd=M(()=>{"use strict";ua(),ei(),hi(),gi(),Dc(),Gu={name:`SoftmaxComputeMax`,inputNames:[`A`],inputTypes:[0]},Ku={name:`SoftmaxComputeScale`,inputNames:[`A`,`Max`],inputTypes:[0,0]},qu={name:`SoftMax`,inputNames:[`A`,`Max`,`Norm`],inputTypes:[0,0,0]},Ju=(e,t,n)=>{nd(t);let r=t[0].dims.slice(),i=V.normalizeAxis(n.axis,r.length),a=V.sizeToDimension(r,i),o=V.sizeFromDimension(r,i);return Qu(e,t,n,a,o)},Yu=e=>la({axis:e.attributes.getInt(`axis`,1)}),Xu=e=>la({axis:e.attributes.getInt(`axis`,-1)}),Zu=(e,t,n)=>{nd(t);let r=t[0].dims.slice(),i=V.normalizeAxis(n.axis,r.length),a=r.length,o=i!==a-1,s=[],c=[],l=[],u;o&&(c=Array.from({length:a}).map((e,t)=>t),c[i]=a-1,c[a-1]=i,c.map(e=>s.push(r[e])),u=la({perm:c}),l=bc(e,t,u));let d=o?V.sizeToDimension(s,a-1):V.sizeToDimension(r,a-1),f=o?V.sizeFromDimension(s,a-1):V.sizeFromDimension(r,a-1),p=Qu(e,o?l:t,n,d,f);return o?bc(e,p,u):p},Qu=(e,t,n,r,i)=>{let a=$u(e,t[0],r,i,[r]),o=e.run({...Gu,cacheHint:n.cacheKey,get:()=>a},t),s=ed(e,t[0],r,i,a.output.dims,[r]),c=e.run({...Ku,cacheHint:n.cacheKey,get:()=>s},[t[0],o]),l=td(e,t[0],r,i,a.output.dims,s.output.dims);return[e.run({...qu,cacheHint:n.cacheKey,get:()=>l},[t[0],o,c])]},$u=(e,t,n,r,i)=>{let[a,o]=e.calculateTextureWidthAndHeight(t.dims,0),s=i.length;if(n<1||r<1)throw Error(`Logical row count N and feature count D must be greater than or equal to 1`);if(i.length!==1)throw Error(`Dimensionality of the output should be 1`);if(i[0]!==n)throw Error(`Shape of the output should be equal to logical row count`);let c=U(e.session.backend.glContext.version),l=`
      float process(int[${s}] indices) {
        int logical_row_start_offset = indices[0] * ${r};

        float max = getColorAsFloat(${c.texture2D}(A, offsetToCoords(logical_row_start_offset, ${a},
        ${o} )));
        for(int i=1; i<${r}; ++i)
        {
          float current = getColorAsFloat(${c.texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${a}, ${o})));
          if(current > max)
          max = current;
        }

        return max;
      }`;return{...Gu,output:{dims:i,type:t.type,textureType:0},shaderSource:l}},ed=(e,t,n,r,i,a)=>{let[o,s]=e.calculateTextureWidthAndHeight(t.dims,0),c=a.length;if(n<1||r<1)throw Error(`Logical row count N and feature count D must be greater than or equal to 1`);if(a.length!==1)throw Error(`Dimensionality of the output should be 1`);if(a[0]!==n)throw Error(`Shape of the output should be equal to logical row count`);if(i.length!==1)throw Error(`Dimensionality of the intermediate results should be 1`);if(i[0]!==n)throw Error(`Shape of the intermediate results should be equal to logical row count`);let l=`
      float process(int[${c}] indices) {
        int logical_row_start_offset = indices[0] * ${r};

        float norm_factor = 0.0;
        float max = _Max(indices);
        for(int i=0; i<${r}; ++i)
        {
          norm_factor += exp(getColorAsFloat(${U(e.session.backend.glContext.version).texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${o}, ${s}))) - max);
        }

        return norm_factor;
      }`;return{...Ku,output:{dims:a,type:t.type,textureType:0},shaderSource:l}},td=(e,t,n,r,i,a)=>{let[o,s]=e.calculateTextureWidthAndHeight(t.dims,0),c=t.dims.length;if(n<1||r<1)throw Error(`Logical row count N and feature count D must be greater than or equal to 1`);if(i.length!==1||a.length!==1)throw Error(`Dimensionality of the intermediate results should be 1`);if(i[0]!==n||a[0]!==n)throw Error(`Shape of the intermediate results should be equal to logical row count`);let l=`
      float process(int[${c}] indices) {

      // get offset of current logical tensor index from the 2-D texture coordinates (TexCoords)
      int offset = coordsToOffset(TexCoords, ${o}, ${s});

      //determine the logical row for this index
      int logical_row_index[1];
      logical_row_index[0] = offset / ${r};

      float norm_factor = _Norm(logical_row_index);

      // avoid possible division by 0
      // if norm_facor is 0, all elements are zero
      // if so, return 0
      if(norm_factor == 0.0)
        return 0.0;

      return exp(_A(indices) - _Max(logical_row_index)) / norm_factor;
    }`;return{...qu,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:l}},nd=e=>{if(!e||e.length!==1)throw Error(`Softmax requires 1 input.`);if(e[0].type!==`float32`&&e[0].type!==`float64`)throw Error(`Invalid input type`)}}),id,ad,od,sd,cd,ld,ud=M(()=>{"use strict";ua(),ei(),gi(),id={name:`Split`,inputNames:[`A`],inputTypes:[0]},ad=(e,t,n)=>{ld(t);let r=V.normalizeAxis(n.axis,t[0].dims.length),i=sd(e,t,r,n),a=[];for(let o=0;o<i;++o)a.push(e.run({...id,cacheHint:`${n.cacheKey};${o}`,get:()=>cd(e,t[0],n,r,o)},t));return a},od=e=>{let t=e.attributes.getInt(`axis`,0),n=e.attributes.getInts(`split`,[]),r=e.outputs.length;return la({axis:t,split:n,numOutputs:r})},sd=(e,t,n,r)=>{let[,i]=Xr.splitShape(t[0].dims,n,r.split,r.numOutputs);return i.length},cd=(e,t,n,r,i)=>{let[a,o]=Xr.splitShape(t.dims,r,n.split,n.numOutputs),s=o[i],c=a[i],l=`
      float process(int indices[${c.length}]) {
        indices[${r}] += ${s};
        return _A(indices);
      }
    `;return{...id,cacheHint:`${n.cacheKey}:${i}`,output:{dims:c,type:t.type,textureType:0},shaderSource:l}},ld=e=>{if(!e||e.length!==1)throw Error(`Split requires one input.`);if(e[0].type!==`int8`&&e[0].type!==`uint8`&&e[0].type!==`int16`&&e[0].type!==`uint16`&&e[0].type!==`int32`&&e[0].type!==`uint32`&&e[0].type!==`float32`&&e[0].type!==`float64`&&e[0].type!==`bool`)throw Error(`Invalid input type.`)}}),dd,fd,pd,md,hd,gd=M(()=>{"use strict";ei(),dd=(e,t,n)=>{md(t);let r=V.squeezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],r)]},fd=(e,t)=>(hd(t),dd(e,[t[0]],Array.from(t[1].integerData))),pd=e=>e.attributes.getInts(`axes`),md=e=>{if(!e||e.length!==1)throw Error(`Squeeze requires 1 input.`);if(e[0].type===`string`)throw Error(`invalid input tensor types.`)},hd=e=>{if(!e||e.length!==2)throw Error(`Squeeze requires 2 inputs.`);if(e[1].type!==`int32`)throw Error(`Invalid input type.`)}}),_d,vd,yd,bd=M(()=>{"use strict";hi(),gi(),_d=(e,t)=>{yd(t);let n={name:`Sum`,inputNames:t.map((e,t)=>`X${t}`),inputTypes:Array(t.length).fill(0)};return[e.run({...n,get:()=>vd(e,t,n)},t)]},vd=(e,t,n)=>{let r=U(e.session.backend.glContext.version),i=t[0].dims.slice(),a=`
      void main() {
        vec4 result = ${t.map((e,t)=>`${r.texture2D}(X${t},TexCoords)`).join(` + `)};
        ${r.output} = result;
      }
    `;return{...n,output:{dims:i,type:t[0].type,textureType:0},hasMain:!0,shaderSource:a}},yd=e=>{if(!e||e.length===0)throw Error(`Sum requires inputs.`);let t=e[0].dims.length;for(let n=1;n<e.length;n++){if(t!==e[n].dims.length)throw Error(`Input shapes are mismatched.`);for(let r=0;r<t;r++)if(e[0].dims[r]!==e[n].dims[r])throw Error(`Input shapes are not matched.`)}if(e[0].type!==`float32`&&e[0].type!==`float64`)throw Error(`Invalid input type.`);for(let t=1;t<e.length;t++)if(e[0].type!==e[t].type)throw Error(`Input types are not matched.`)}}),xd,Sd,Cd,wd=M(()=>{"use strict";Lc(),gi(),xd=(e,t)=>{Cd(t);let n={name:`Tile`,inputNames:[`A`],inputTypes:[0]};return[e.run({...n,get:()=>Sd(e,t,n)},t)]},Sd=(e,t,n)=>{let r=t[0].dims.slice(),i=Array(r.length),a=[];for(let e=0;e<r.length;e++)i[e]=r[e]*t[1].numberData[e],a.push(`inputIdx[${e}] = int(mod(float(outputIdx[${e}]), ${r[e]}.));`);let o=i.length,s=`
      float process(int outputIdx[${o}]) {
        int inputIdx[${o}];
        ${a.join(`
`)}
        return _A(inputIdx);
      }
    `;return{...n,output:{dims:i,type:t[0].type,textureType:0},shaderSource:s}},Cd=e=>{if(!e||e.length!==2)throw Error(`Tile requires 2 input.`);if(e[1].dims.length!==1)throw Error(`The second input shape must 1 dimension.`);if(e[1].dims[0]!==e[0].dims.length)throw Error(`Invalid input shape.`);if(Ic.indexOf(e[0].type)===-1)throw Error(`Invalid input type.`);if(e[1].type!==`int32`&&e[1].type!==`int16`)throw Error(`Invalid repeat type.`)}}),Td,Ed,Dd,Od,kd,Ad=M(()=>{"use strict";ei(),Td=(e,t,n)=>{Od(t);let r=V.unsqueezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],r)]},Ed=(e,t)=>(kd(t),Td(e,[t[0]],Array.from(t[1].integerData))),Dd=e=>e.attributes.getInts(`axes`),Od=e=>{if(!e||e.length!==1)throw Error(`Unsqueeze requires 1 input.`);if(e[0].type===`string`)throw Error(`invalid input tensor types.`)},kd=e=>{if(!e||e.length!==2)throw Error(`Unsqueeze requires 2 inputs.`);if(e[1].type!==`int32`)throw Error(`Invalid input type.`)}}),jd,Md=M(()=>{"use strict";ga(),Ya(),$a(),go(),ac(),vc(),jc(),Fc(),Wc(),Qc(),ol(),gl(),Cl(),Ms(),Ll(),eu(),fu(),mu(),Mu(),Fu(),Wu(),rd(),ud(),gd(),bd(),wd(),Dc(),ps(),Ad(),Cu(),jd=[[`Abs`,``,`6+`,Vo],[`Acos`,``,`7+`,Ho],[`Add`,``,`7+`,La],[`And`,``,`7+`,Ra],[`Asin`,``,`7+`,Uo],[`Atan`,``,`7+`,Wo],[`AveragePool`,``,`7+`,Rl,zl],[`BatchNormalization`,``,`7+`,fa,pa],[`Cast`,``,`6+`,Xa,Za],[`Ceil`,``,`6+`,Yo],[`Clip`,``,`6-10`,Go,Ko],[`Clip`,``,`11+`,qo],[`Concat`,``,`4+`,ao,mo],[`Conv`,``,`1+`,Qs,rc],[`ConvTranspose`,``,`1+`,lc,gc],[`Cos`,``,`7+`,Xo],[`Div`,``,`7+`,za],[`Dropout`,``,`7+`,ts],[`DepthToSpace`,``,`1+`,Oc,kc],[`Equal`,``,`7+`,Ba],[`Elu`,``,`6+`,Zo,Qo],[`Exp`,``,`6+`,$o],[`Flatten`,``,`1+`,Mc,Nc],[`Floor`,``,`6+`,es],[`FusedConv`,`com.microsoft`,`1+`,Qs,rc],[`Gather`,``,`1+`,Rc,zc],[`Gemm`,``,`7-10`,Gc,qc],[`Gemm`,``,`11+`,Gc,Jc],[`GlobalAveragePool`,``,`1+`,Vl,Hl],[`GlobalMaxPool`,``,`1+`,Yl],[`Greater`,``,`7+`,Va],[`Identity`,``,`1+`,ts],[`ImageScaler`,``,`1+`,$c,el],[`InstanceNormalization`,``,`6+`,sl,cl],[`LeakyRelu`,``,`6+`,ns,rs],[`Less`,``,`7+`,Ha],[`LRN`,``,`1+`,yl,bl],[`Log`,``,`6+`,is],[`MatMul`,``,`1+`,Os,ks],[`MaxPool`,``,`1+`,Ul,Wl],[`Mul`,``,`7+`,Ua],[`Neg`,``,`6+`,as],[`Not`,``,`1+`,os],[`Or`,``,`7+`,Wa],[`Pad`,``,`2-10`,Tl,El],[`Pad`,``,`11+`,Dl,Ol],[`Pow`,``,`7+`,Ga],[`PRelu`,``,`7+`,Ka],[`ReduceLogSum`,``,`1+`,uu,nu],[`ReduceMax`,``,`1+`,su,nu],[`ReduceMean`,``,`1+`,ou,nu],[`ReduceMin`,``,`1+`,cu,nu],[`ReduceProd`,``,`1+`,lu,nu],[`ReduceSum`,``,`1-12`,au,nu],[`ReduceSumSquare`,``,`1+`,du,nu],[`Relu`,``,`6+`,ss],[`Reshape`,``,`5+`,pu],[`Resize`,``,`10`,Tu,Eu],[`Resize`,``,`11+`,Tu,Du],[`Shape`,``,`1+`,Nu],[`Sigmoid`,``,`6+`,cs],[`Sin`,``,`7+`,ls],[`Slice`,``,`10+`,Vu],[`Slice`,``,`1-9`,Lu,Ru],[`Softmax`,``,`1-12`,Ju,Yu],[`Softmax`,``,`13+`,Zu,Xu],[`Split`,``,`2-12`,ad,od],[`Sqrt`,``,`6+`,us],[`Squeeze`,``,`1-12`,dd,pd],[`Squeeze`,``,`13+`,fd],[`Sub`,``,`7+`,qa],[`Sum`,``,`6+`,_d],[`Tan`,``,`7+`,ds],[`Tanh`,``,`6+`,fs],[`Tile`,``,`6+`,xd],[`Transpose`,``,`1+`,bc,xc],[`Upsample`,``,`7-8`,gu,_u],[`Upsample`,``,`9`,gu,vu],[`Unsqueeze`,``,`1-12`,Td,Dd],[`Unsqueeze`,``,`13+`,Ed],[`Xor`,``,`7+`,Ja]]});function Nd(e){let t={},n;for(;(n=Pd.exec(e))!==null;){let e=n[3].split(`,`).map(e=>{let t=e.trim().split(` `);return t&&t.length===2?{type:t[0],name:t[1]}:null}).filter(e=>e!==null);t[n[2]]={params:e,body:n[4]}}for(let r in t){let i=Fd.replace(`__FUNC__`,r),a=new RegExp(i,`gm`);for(;(n=a.exec(e))!==null;){let i=n[1],a=n[2],o=n[3].split(`,`),s=i?`${i} ${a};`:``,c=t[r].body,l=``;t[r].params.forEach((e,t)=>{e&&(l+=`${e.type} ${e.name} = ${o[t]};
`)}),c=`${l}
 ${c}`,c=c.replace(`return`,`${a} = `);let u=`
      ${s}
      {
        ${c}
      }
      `;e=e.replace(n[0],u)}}return e=e.replace(Pd,``),e}var Pd,Fd,Id=M(()=>{"use strict";Pd=/@inline[\s\n\r]+(\w+)[\s\n\r]+([0-9a-zA-Z_]+)\s*\(([^)]*)\)\s*{(([^}]|[\n\r])*)}/gm,Fd=`(\\w+)?\\s+([_0-9a-zA-Z]+)\\s+=\\s+__FUNC__\\((.*)\\)\\s*;`});function Ld(e,t){let n=[],r=[],i=t!=null&&Array.isArray(t)&&t.length===0,a=t==null||i?null:Rd(t,e).sort(),o=0;for(let t=0;t<e.length;++t){if(a!=null){if(a[o]===t&&e[t]!==1)throw Error(`Can't squeeze axis ${t} since its dim '${e[t]}' is not 1`);(a[o]==null||a[o]>t)&&e[t]===1&&(n.push(e[t]),r.push(t)),a[o]<=t&&o++}e[t]!==1&&(n.push(e[t]),r.push(t))}return{newShape:n,keptDims:r}}function Rd(e,t){let n=t.length;return e=e==null?t.map((e,t)=>t):[].concat(e),Vr(e.every(e=>e>=-n&&e<n),()=>`All values in axis param must be in range [-${n}, ${n}) but got axis ${e}`),Vr(e.every(zd),()=>`All values in axis param must be integers but got axis ${e}`),e.map(e=>e<0?n+e:e)}function zd(e){return e%1==0}function Bd(e){if(e.length===0)return 1;let t=e[0];for(let n=1;n<e.length;n++)t*=e[n];return t}function Vd(e){let t=Math.ceil(Math.sqrt(e));return[t,Math.ceil(e/t)]}var Hd,Ud=M(()=>{"use strict";Kt(),ei(),Hd=class{constructor(e){this.maxTextureSize=e}computeTextureWH(e,t){let n=this.computeTexture(e,t);return t&&t.isPacked&&(n[0]/=2,n[1]/=2),t&&t.reverseWH?[n[1],n[0]]:n}computeTexture(e,t){let n=t&&t.isPacked;if(e.length===0)return n?[2,2]:[1,1];let r=this.maxTextureSize;if(t&&t.breakAxis!==void 0){let n=t.breakAxis>=e.length?1:e.slice(t.breakAxis).reduce((e,t)=>e*t),i=t.breakAxis<=0?1:e.slice(0,t.breakAxis).reduce((e,t)=>e*t);if(n>r||i>r)Vt.verbose(`TextureLayout`,`Given width/height preferences were unattainable: shape:${e}, breakAxis:${t.breakAxis}`);else return[n,i]}let i=e.slice(0);n&&(r*=2,i=i.map((e,t)=>t>=i.length-2?i[t]%2==0?i[t]:i[t]+1:i[t]),i.length===1&&(i=[2,i[0]])),i.length!==2&&(i=Ld(i).newShape);let a=Bd(i);return i.length<=1&&a<=r?[1,a]:i.length===2&&i[0]<=r&&i[1]<=r?i:i.length===3&&i[0]*i[1]<=r&&i[2]<=r?[i[0]*i[1],i[2]]:i.length===3&&i[0]<=r&&i[1]*i[2]<=r?[i[0],i[1]*i[2]]:i.length===4&&i[0]*i[1]*i[2]<=r&&i[3]<=r?[i[0]*i[1]*i[2],i[3]]:i.length===4&&i[0]<=r&&i[1]*i[2]*i[3]<=r?[i[0],i[1]*i[2]*i[3]]:n?Vd(a/4).map(e=>e*2):Vd(a)}}}),Wd,Gd=M(()=>{"use strict";ei(),xa(),hi(),Ud(),wi(),Wd=class extends va{constructor(e){super(e)}getFunctions(){return{...this.offsetToCoords(),...this.coordsToOffset(),...this.toVec(),...this.valueFrom(),...this.getCommonUtilFuncs(),...this.getInputsSamplingSnippets(),...this.getOutputSamplingSnippet()}}getCustomTypes(){return{}}offsetToCoords(){return{offsetToCoords:new W(`
      vec2 offsetToCoords(int offset, int width, int height) {
        int t = offset / width;
        int s = offset - t*width;
        vec2 coords = (vec2(s,t) + vec2(0.5,0.5)) / vec2(width, height);
        return coords;
      }
      `)}}coordsToOffset(){return{coordsToOffset:new W(`
      int coordsToOffset(vec2 coords, int width, int height) {
        float s = coords.s * float(width);
        float t = coords.t * float(height);
        int offset = int(t) * width + int(s);
        return offset;
      }
      `)}}getOutputSamplingSnippet(){let e=this.context.outputTextureLayout;return e.isPacked?this.getPackedOutputSamplingSnippet(e):this.getUnpackedOutputSamplingSnippet(e)}getPackedOutputSamplingSnippet(e){let t=e.unpackedShape,n=[e.width,e.height],r={},i=`getOutputCoords`;switch(t.length){case 0:r[i]=this.getOutputScalarCoords();break;case 1:r[i]=this.getOutputPacked1DCoords(t,n);break;case 2:r[i]=this.getOutputPacked2DCoords(t,n);break;case 3:r[i]=this.getOutputPacked3DCoords(t,n);break;default:r[i]=this.getOutputPackedNDCoords(t,n)}let a=`
      void setOutput(vec4 val) {
        ${U(this.context.glContext.version).output} = val;
      }
    `;return r.floatTextureSetRGBA=new W(a),r}getUnpackedOutputSamplingSnippet(e){let t=e.unpackedShape,n=[e.width,e.height],r={},i=`getOutputCoords`;switch(t.length){case 0:r[i]=this.getOutputScalarCoords();break;case 1:r[i]=this.getOutputUnpacked1DCoords(t,n);break;case 2:r[i]=this.getOutputUnpacked2DCoords(t,n);break;case 3:r[i]=this.getOutputUnpacked3DCoords(t,n);break;case 4:r[i]=this.getOutputUnpacked4DCoords(t,n);break;case 5:r[i]=this.getOutputUnpacked5DCoords(t,n);break;case 6:r[i]=this.getOutputUnpacked6DCoords(t,n);break;default:throw Error(`Unsupported output dimensionality: ${t.length}`)}let a=`
        void setOutput(float val) {
          ${U(this.context.glContext.version).output} = vec4(val, 0, 0, 0);
        }
    `;return r.floatTextureSetR=new W(a),r}getOutputScalarCoords(){return new W(`
      int getOutputCoords() {
        return 0;
      }
    `)}getOutputPacked1DCoords(e,t){let n=t,r=``;return n[0]===1?(r=`
          int getOutputCoords() {
            return 2 * int(TexCoords.y * ${n[1]}.0);
          }
        `,new W(r)):n[1]===1?(r=`
          int getOutputCoords() {
            return 2 * int(TexCoords.x * ${n[0]}.0);
          }
        `,new W(r)):(r=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                 vec2(${n[0]}, ${n[1]}));
          return 2 * (resTexRC.y * ${n[0]} + resTexRC.x);
        }
      `,new W(r))}getOutputPacked2DCoords(e,t){let n=``;if(Wr.arraysEqual(e,t))return n=`
        ivec2 getOutputCoords() {
          return 2 * ivec2(TexCoords.xy * vec2(${t[0]}, ${t[1]}));
        }
      `,new W(n);let r=t,i=Math.ceil(e[1]/2);return n=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${r[0]}, ${r[1]}));

          int index = resTexRC.y * ${r[0]} + resTexRC.x;

          // reverse r and c order for packed texture
          int r = imod(index, ${i}) * 2;
          int c = 2 * (index / ${i});

          return ivec2(r, c);
        }
      `,new W(n)}getOutputPacked3DCoords(e,t){let n=[t[0],t[1]],r=Math.ceil(e[2]/2),i=r*Math.ceil(e[1]/2),a=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${n[0]}, ${n[1]}));
          int index = resTexRC.y * ${n[0]} + resTexRC.x;

          int b = index / ${i};
          index -= b * ${i};

          // reverse r and c order for packed texture
          int r = imod(index, ${r}) * 2;
          int c = 2 * (index / ${r});

          return ivec3(b, r, c);
        }
      `;return new W(a)}getOutputPackedNDCoords(e,t){let n=[t[0],t[1]],r=Math.ceil(e[e.length-1]/2),i=r*Math.ceil(e[e.length-2]/2),a=i,o=``,s=`b, r, c`;for(let t=2;t<e.length-1;t++)a*=e[e.length-t-1],o=`
      int b${t} = index / ${a};
      index -= b${t} * ${a};
    `+o,s=`b${t}, `+s;let c=`
      ivec${e.length} getOutputCoords() {
        ivec2 resTexRC = ivec2(TexCoords.xy *
                              vec2(${n[0]}, ${n[1]}));
        int index = resTexRC.y * ${n[0]} + resTexRC.x;

        ${o}

        int b = index / ${i};
        index -= b * ${i};

        // reverse r and c order for packed texture
        int r = imod(index, ${r}) * 2;
        int c = 2 * (index / ${r});

        return ivec${e.length}(${s});
      }
    `;return new W(c)}getOutputUnpacked1DCoords(e,t){let n=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          return resTexRC.y * ${t[0]} + resTexRC.x;
        }
      `;return new W(n)}getOutputUnpacked2DCoords(e,t){let n=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          int r = index / ${e[1]};
          int c = index - r * ${e[1]};
          return ivec2(r, c);
        }
      `;return new W(n)}getOutputUnpacked3DCoords(e,t){let n=``,r=e.length,i=null;r<2&&(i=[]),i=Array(r-1),i[r-2]=e[r-1];for(let t=r-3;t>=0;--t)i[t]=i[t+1]*e[t+1];let a=[`r`,`c`,`d`],o=i.map((e,t)=>`${`int ${a[t]} = index / ${e}`}; ${t===i.length-1?`int ${a[t+1]} = index - ${a[t]} * ${e}`:`index -= ${a[t]} * ${e}`};`).join(``);return n=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${o}
          return ivec3(r, c, d);
        }
      `,new W(n)}getOutputUnpacked4DCoords(e,t){let n=``,r=e.length,i=null;r<2&&(i=[]),i=Array(r-1),i[r-2]=e[r-1];for(let t=r-3;t>=0;--t)i[t]=i[t+1]*e[t+1];let a=[`r`,`c`,`d`,`d2`],o=i.map((e,t)=>`${`int ${a[t]} = index / ${e}`}; ${t===i.length-1?`int ${a[t+1]} = index - ${a[t]} * ${e}`:`index -= ${a[t]} * ${e}`};`).join(``);return n=`
      ivec4 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${o}
          return ivec4(r, c, d, d2);
        }
      `,new W(n)}getOutputUnpacked5DCoords(e,t){let n=``,r=e.length,i=null;r<2&&(i=[]),i=Array(r-1),i[r-2]=e[r-1];for(let t=r-3;t>=0;--t)i[t]=i[t+1]*e[t+1];let a=[`r`,`c`,`d`,`d2`,`d3`],o=i.map((e,t)=>`${`int ${a[t]} = index / ${e}`}; ${t===i.length-1?`int ${a[t+1]} = index - ${a[t]} * ${e}`:`index -= ${a[t]} * ${e}`};`).join(``);return n=`
      ivec5 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${o}
          return ivec5(r, c, d, d2, d3);
        }
      `,new W(n)}getOutputUnpacked6DCoords(e,t){let n=``,r=e.length,i=null;r<2&&(i=[]),i=Array(r-1),i[r-2]=e[r-1];for(let t=r-3;t>=0;--t)i[t]=i[t+1]*e[t+1];let a=[`r`,`c`,`d`,`d2`,`d3`,`d4`],o=i.map((e,t)=>`${`int ${a[t]} = index / ${e}`}; ${t===i.length-1?`int ${a[t+1]} = index - ${a[t]} * ${e}`:`index -= ${a[t]} * ${e}`};`).join(``);return n=`
     ivec6 getOutputCoords() {
         ivec2 resTexRC = ivec2(TexCoords.xy *
                               vec2(${t[0]}, ${t[1]}));
         int index = resTexRC.y * ${t[0]} + resTexRC.x;
         ${o}
         return ivec6(r, c, d, d2, d3, d4);
       }
     `,new W(n)}getCommonUtilFuncs(){let e={},t=`uvFromFlat`;e[t]=new W(`
    vec2 uvFromFlat(int texNumR, int texNumC, int index) {
      int texC = index / texNumR;
      int texR = index - texC * texNumR;
      // TODO: swap texR, texC order in following function so row is corresponding to u and column is corresponding to
      //       v.
      return (vec2(texR, texC) + halfCR) / vec2(texNumR, texNumC);
    }
    `),t=`packedUVfrom1D`,e[t]=new W(`
      vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
        int texelIndex = index / 2;
        int texR = texelIndex / texNumC;
        int texC = texelIndex - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t=`packedUVfrom2D`,e[t]=new W(`
      vec2 packedUVfrom2D(int texNumR, int texNumC, int texelsInLogicalRow, int row, int col) {
        int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
        int texR = texelIndex / texNumC;
        int texC = texelIndex - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t=`packedUVfrom3D`,e[t]=new W(`
      vec2 packedUVfrom3D(int texNumR, int texNumC,
          int texelsInBatch, int texelsInLogicalRow, int b,
          int row, int col) {
        int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
        int texR = index / texNumC;
        int texC = index - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t=`sampleTexture`;let n=U(this.context.glContext.version);return e[t]=new W(`
        float sampleTexture(sampler2D textureSampler, vec2 uv) {
            return ${n.texture2D}(textureSampler, uv).r;
        }`),e}getInputsSamplingSnippets(){let e={},t=this.context.outputTextureLayout;return this.context.programInfo.inputNames.forEach((n,r)=>{let i=this.context.inputTextureLayouts[r],a=vi(n);i.isPacked?e[a]=this.getPackedSamplerFromInput(a,n,i):e[a]=this.getUnpackedSamplerFromInput(a,n,i);let o=yi(n);i.unpackedShape.length<=t.unpackedShape.length&&(i.isPacked?e[o]=this.getPackedSamplerAtOutputCoords(o,i,t,n):e[o]=this.getUnpackedSamplerAtOutputCoords(o,i,t,n))}),e}getPackedSamplerAtOutputCoords(e,t,n,r){let i=t.unpackedShape,a=n.unpackedShape,o=vi(r),s=i.length,c=a.length,l=Kr.getBroadcastDims(i,a),u=Si(c),d=c-s,f,p=Ci();f=s===0?``:c<2&&l.length>=1?`coords = 0;`:l.map(e=>`coords.${p[e+d]} = 0;`).join(`
`);let m=``;m=c<2&&s>0?`coords`:i.map((e,t)=>`coords.${p[t+d]}`).join(`, `);let h=`return outputValue;`,g=V.size(i)===1,_=V.size(a)===1;if(s===1&&!g&&!_)h=`
        return vec4(outputValue.xy, outputValue.xy);
      `;else if(g&&!_)h=c===1?`
          return vec4(outputValue.x, outputValue.x, 0., 0.);
        `:`
          return vec4(outputValue.x);
        `;else if(l.length){let e=s-2,t=s-1;l.indexOf(e)>-1&&l.indexOf(t)>-1?h=`return vec4(outputValue.x);`:l.indexOf(e)>-1?h=`return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);`:l.indexOf(t)>-1&&(h=`return vec4(outputValue.xx, outputValue.zz);`)}let v=`
      vec4 ${e}() {
        ${u} coords = getOutputCoords();
        ${`
        int lastDim = coords.${p[c-1]};
        coords.${p[c-1]} = coords.${p[c-2]};
        coords.${p[c-2]} = lastDim;
      `}
        ${f}
        vec4 outputValue = ${o}(${m});
        ${h}
      }
    `;return new W(v,[`coordinates.getOutputCoords`])}getUnpackedSamplerAtOutputCoords(e,t,n,r){let i=[n.width,n.height],a=[t.width,t.height],o=t.unpackedShape.length,s=n.unpackedShape.length,c=t.unpackedShape,l=n.unpackedShape,u=vi(r);if(o===s&&Wr.arraysEqual(a,i)){let t=`
          float ${e}() {
            return sampleTexture(${r}, TexCoords);
          }
        `;return new W(t,[`coordinates.sampleTexture`])}let d=Si(s),f=Kr.getBroadcastDims(c,l),p=s-o,m,h=Ci();m=o===0?``:s<2&&f.length>=1?`coords = 0;`:f.map(e=>`coords.${h[e+p]} = 0;`).join(`
`);let g=``;g=s<2&&o>0?`coords`:t.unpackedShape.map((e,t)=>`coords.${h[t+p]}`).join(`, `);let _=`
        float ${e}() {
          ${d} coords = getOutputCoords();
          ${m}
          return ${u}(${g});
        }
      `;return new W(_,[`coordinates.getOutputCoords`])}getPackedSamplerFromInput(e,t,n){switch(n.unpackedShape.length){case 0:return this.getPackedSamplerScalar(e,t);case 1:return this.getPackedSampler1D(e,t,n);case 2:return this.getPackedSampler2D(e,t,n);case 3:return this.getPackedSampler3D(e,t,n);default:return this.getPackedSamplerND(e,t,n)}}getUnpackedSamplerFromInput(e,t,n){let r=n.unpackedShape;switch(r.length){case 0:return this.getUnpackedSamplerScalar(e,t,n);case 1:return this.getUnpackedSampler1D(e,t,n);case 2:return this.getUnpackedSampler2D(e,t,n);case 3:return this.getUnpackedSampler3D(e,t,n);case 4:return this.getUnpackedSampler4D(e,t,n);case 5:return this.getUnpackedSampler5D(e,t,n);case 6:return this.getUnpackedSampler6D(e,t,n);default:throw Error(`Unsupported dimension ${r.length}-D`)}}getPackedSamplerScalar(e,t){let n=`
          vec4 ${e}() {
            return ${U(this.context.glContext.version).texture2D}(${t}, halfCR);
          }
        `;return new W(n)}getPackedSampler1D(e,t,n){let r=[n.width,n.height],i=[r[1],r[0]],a=U(this.context.glContext.version),o=`vec4 ${e}(int index) {
      vec2 uv = packedUVfrom1D(
      ${i[0]}, ${i[1]}, index);
      return ${a.texture2D}(${t}, uv);
    }`;return new W(o,[`coordinates.packedUVfrom1D`])}getPackedSampler2D(e,t,n){let r=n.unpackedShape,i=[n.width,n.height],a=U(this.context.glContext.version),o=i[0],s=i[1];if(i!=null&&Wr.arraysEqual(r,i)){let n=`vec4 ${e}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${s}.0, ${o}.0);
        return ${a.texture2D}(${t}, uv);
      }`;return new W(n)}let c=i,l=Math.ceil(r[1]/2),u=`vec4 ${e}(int row, int col) {
      vec2 uv = packedUVfrom2D(${c[1]}, ${c[0]}, ${l}, row, col);
      return ${a.texture2D}(${t}, uv);
    }`;return new W(u,[`coordinates.packedUVfrom2D`])}getPackedSampler3D(e,t,n){let r=n.unpackedShape,i=[n.width,n.height],a=[i[0],i[1]],o=U(this.context.glContext.version);if(r[0]===1){let i=r.slice(1),a=[1,2],o=bi(r,i),s=[`b`,`row`,`col`],c=JSON.parse(JSON.stringify(n));c.unpackedShape=o;let l=this.getPackedSamplerFromInput(e,t,c),u=`${l.routineBody}
      vec4 ${e}(int b, int row, int col) {
        return ${e}(${xi(s,a)});
      } `;return new W(u,l.dependencies)}let s=a[0],c=a[1],l=Math.ceil(r[2]/2),u=`vec4 ${e}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${c}, ${s}, ${l*Math.ceil(r[1]/2)}, ${l}, b, row, col);
      return ${o.texture2D}(${t}, uv);}`;return new W(u,[`coordinates.packedUVfrom3D`])}getPackedSamplerND(e,t,n){let r=n.unpackedShape,i=r.length,a=[n.width,n.height],o=U(this.context.glContext.version),s=[a[0],a[1]],c=s[1],l=s[0],u=Math.ceil(r[i-1]/2),d=u*Math.ceil(r[i-2]/2),f=`int b, int row, int col`,p=`b * ${d} + (row / 2) * ${u} + (col / 2)`;for(let e=2;e<i-1;e++)f=`int b${e}, `+f,d*=r[i-e-1],p=`b${e} * ${d} + `+p;let m=`vec4 ${e}(${f}) {
      int index = ${p};
      int texR = index / ${l};
      int texC = index - texR * ${l};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${l}, ${c});
      return ${o.texture2D}(${t}, uv);
    }`;return new W(m)}getUnpackedSamplerScalar(e,t,n){let[r,i]=[n.width,n.height];if(r===1&&i===1){let n=`
          float ${e}() {
            return sampleTexture(${t}, halfCR);
          }
        `;return new W(n,[`coordinates.sampleTexture`])}let a=`
        float ${e}() {
          int offset_${t} = coordsToOffset(TexCoords, ${r}, ${i});
          vec2 uv = uvFromFlat(${r}, ${i}, offset_${t});
          return sampleTexture(${t}, uv);
        }
      `;return new W(a,[`coordinates.uvFromFlat`,`coordinates.sampleTexture`,`coordinates.coordsToOffset`])}getUnpackedSampler1D(e,t,n){let r=n.width,i=n.height;if(i===1&&r===1){let n=`
        float ${e}(int index) {
          return sampleTexture(${t}, halfCR);
        }
      `;return new W(n,[`coordinates.sampleTexture`])}if(i===1){let n=`
          float ${e}(int index) {
            vec2 uv = vec2((float(index) + 0.5) / ${r}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new W(n,[`coordinates.sampleTexture`])}if(r===1){let n=`
          float ${e}(int index) {
            vec2 uv = vec2(0.5, (float(index) + 0.5) / ${i}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new W(n,[`coordinates.sampleTexture`])}let a=`
        float ${e}(int index) {
          vec2 uv = uvFromFlat(${r}, ${i}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new W(a,[`coordinates.uvFromFlat`,`coordinates.sampleTexture`])}getUnpackedSampler2D(e,t,n){let r=n.unpackedShape,i=[n.height,n.width];if(i!=null&&Wr.arraysEqual(r,i)){let n=`
          float ${e}(int row, int col) {
            vec2 uv = (vec2(row, col) + halfCR) / vec2(${i[1]}.0, ${i[0]}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new W(n,[`coordinates.sampleTexture`])}let{newShape:a,keptDims:o}=Ld(r),s=a;if(s.length<r.length){let i=bi(r,s),a=JSON.parse(JSON.stringify(n));a.unpackedShape=i;let c=`
          ${this.getUnpackedSamplerFromInput(e,t,a).routineBody}
          float ${e}(int row, int col) {
            return ${e}(${xi([`col`,`row`],o)});
          }
        `;return new W(c,[`coordinates.sampleTexture`])}let c=i[1],l=i[0];if(l===1){let n=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${c}, ${l});
            float index = dot(vec3(row, col, offset_${t}), vec3(${r[1]}, 1, 1));
            vec2 uv = vec2(0.5, (index + 0.5) / ${c}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new W(n,[`coordinates.sampleTexture`,`coordinates.coordsToOffset`])}if(c===1){let n=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${c}, ${l});
            float index = dot(vec3(row, col, offset_${t}), vec3(${r[1]}, 1, 1));
            vec2 uv = vec2((index + 0.5) / ${l}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new W(n,[`coordinates.sampleTexture`,`coordinates.coordsToOffset`])}let u=`
        float ${e}(int row, int col) {
          int index = col * ${r[1]} + row;
          vec2 uv = uvFromFlat(${c}, ${l}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new W(u,[`coordinates.uvFromFlat`,`coordinates.sampleTexture`,`coordinates.coordsToOffset`])}getUnpackedSampler3D(e,t,n){let r=n.unpackedShape,i=r[1]*r[2],a=r[2],{newShape:o,keptDims:s}=Ld(r),c=o;if(c.length<r.length){let i=bi(r,c),a=[`batch`,`col`,`row`],o=JSON.parse(JSON.stringify(n));o.unpackedShape=i;let l=this.getUnpackedSamplerFromInput(e,t,o),u=s.reverse(),d=`
          ${l.routineBody}
          float ${e}(int batch, int row, int col) {
            return ${e}(${xi(a,u)});
          }
        `;return new W(d,l.dependencies)}let l=`
          float ${e}(int depth, int row, int col) {
            // Explicitly use integer operations as dot() only works on floats.
            int index = depth * ${i} + col * ${a} + row;
            vec2 uv = uvFromFlat(${n.width}, ${n.height}, index);
            return sampleTexture(${t}, uv);
          }
      `;return new W(l,[`coordinates.uvFromFlat`,`coordinates.sampleTexture`,`coordinates.coordsToOffset`])}getUnpackedSampler4D(e,t,n){let r=n.unpackedShape,i=r[3],a=r[2]*i,o=`
        float ${e}(int row, int col, int depth, int depth2) {
          int index = row * ${r[1]*a} + col * ${a} +
              depth2 * ${i} + depth;
          vec2 uv = uvFromFlat(${n.width}, ${n.height}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new W(o,[`coordinates.uvFromFlat`,`coordinates.sampleTexture`])}getUnpackedSampler5D(e,t,n){let r=n.unpackedShape,i=r[4],a=r[3]*i,o=r[2]*a,s=r[1]*o,{newShape:c,keptDims:l}=Ld(r);if(c.length<r.length){let i=bi(r,c),a=[`row`,`col`,`depth`,`depth2`,`depth3`],o=JSON.parse(JSON.stringify(n));o.unpackedShape=i;let s=`
          ${this.getUnpackedSamplerFromInput(e,t,o).routineBody}
          float ${e}(int row, int col, int depth, int depth2, int depth3) {
            return ${e}(${xi(a,l)});
          }
        `;return new W(s,[`coordinates.sampleTexture`,`coordinates.uvFromFlat`])}let u=`
        float ${e}(int row, int col, int depth, int depth2, int depth3) {
          int index = row * ${s} + col * ${o} + depth * ${a} +
          depth3 * ${i} + depth2;
          vec2 uv = uvFromFlat(${n.width}, ${n.height}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new W(u,[`coordinates.sampleTexture`,`coordinates.uvFromFlat`])}getUnpackedSampler6D(e,t,n){let r=n.unpackedShape,i=r[5],a=r[4]*i,o=r[3]*a,s=r[2]*o,c=r[1]*s,{newShape:l,keptDims:u}=Ld(r);if(l.length<r.length){let i=bi(r,l),a=[`row`,`col`,`depth`,`depth2`,`depth3`,`depth4`],o=JSON.parse(JSON.stringify(n));o.unpackedShape=i;let s=`
            ${this.getUnpackedSamplerFromInput(e,t,o).routineBody}
            float ${e}(int row, int col, int depth,
              int depth2, int depth3, int depth4) {
              return ${e}(${xi(a,u)});
            }
          `;return new W(s,[`coordinates.sampleTexture`,`coordinates.uvFromFlat`])}let d=`
          float ${e}(int row, int col, int depth,
            int depth2, int depth3, int depth4) {
            int index = row * ${c} + col * ${s} + depth * ${o} +
            depth2 * ${a} + depth3 * ${i} + depth4;
            vec2 uv = uvFromFlat(${n.width}, ${n.height}, index);
            return sampleTexture(${t}, uv);
          }
        `;return new W(d,[`coordinates.uvFromFlat`,`coordinates.sampleTexture`,`coordinates.coordsToOffset`])}toVec(){let e=this.context.outputTextureLayout,t=e.shape.length,n=e.strides,r=e.width,i=e.height,a=[];for(let e=0;e<t-1;++e)a.push(`
        c[${e}] = offset / ${n[e]};`),a.push(`
        offset -= c[${e}] * ${n[e]};`);a.push(`
        c[${t-1}] = offset;`);let o=`
      void toVec(vec2 texCoords, out int c[${t}]) {
        int offset = coordsToOffset(texCoords, ${r}, ${i});
        ${a.join(``)}
      }
      void toVec(int offset, out int c[${t}]) {
        ${a.join(``)}
      }
    `;return{toVec:new W(o,[`coordinates.coordsToOffset`])}}valueFrom(){let e={};return this.context.programInfo.inputNames.forEach((t,n)=>{let r=this.context.inputTextureLayouts[n],i=(r.unpackedShape.length>0?r.unpackedShape:r.shape).length,a=`_${t}`;e[a]=new W(this.getValueFromSingle(t,i,r.width,r.height,!1),[`shapeUtils.indicesToOffset${a}`,`coordinates.offsetToCoords`,`fragcolor.getColorAsFloat`]),a+=`_T`,e[a]=new W(this.getValueFromSingle(t,i,r.width,r.height,!0),[`shapeUtils.indicesToOffset${a}`,`coordinates.offsetToCoords`,`fragcolor.getColorAsFloat`])}),e}getValueFromSingle(e,t,n,r,i){let a=`_${e}`;i&&(a+=`_T`);let o=U(this.context.glContext.version);return`
        float ${a}(int m[${t}]) {
          int offset = indicesToOffset${a}(m);
          vec2 coords = offsetToCoords(offset, ${n}, ${r});
          float value = getColorAsFloat(${o.texture2D}(${e}, coords));
          return value;
        }
        `}getPackedValueFrom(e,t,n,r,i){let a=`_${e}_Pack`;i&&(a+=`_T`);let o=U(this.context.glContext.version);return`
        vec4 ${a}(int m[${t}]) {
          int offset = indicesToOffset_${e}(m);
          vec2 coords = offsetToCoords(offset, ${n}, ${r});
          return ${o.texture2D}(${e}, coords);
        }
        `}}}),Kd,qd=M(()=>{"use strict";xa(),Kd=class e extends va{constructor(e){super(e)}getFunctions(){return{...this.encodeFloat32(),...this.decodeFloat32()}}getCustomTypes(){return{}}encodeFloat32(){return{encode:new W(`highp vec4 encode(highp float f) {
        return vec4(f, 0.0, 0.0, 0.0);
      }
        `)}}decodeFloat32(){return{decode:new W(`highp float decode(highp vec4 rgba) {
        return rgba.r;
      }
        `)}}encodeUint8(){let t=e.isLittleEndian()?`rgba.rgba=rgba.abgr;`:``;return{encode:new W(`
      highp vec4 encode(highp float f) {
        highp float F = abs(f);
        highp float Sign = step(0.0,-f);
        highp float Exponent = floor(log2(F));
        highp float Mantissa = (exp2(- Exponent) * F);
        Exponent = floor(log2(F) + 127.0) + floor(log2(Mantissa));
        highp vec4 rgba;
        rgba[0] = 128.0 * Sign  + floor(Exponent*exp2(-1.0));
        rgba[1] = 128.0 * mod(Exponent,2.0) + mod(floor(Mantissa*128.0),128.0);
        rgba[2] = floor(mod(floor(Mantissa*exp2(23.0 -8.0)),exp2(8.0)));
        rgba[3] = floor(exp2(23.0)*mod(Mantissa,exp2(-15.0)));
        ${t}
        rgba = rgba / 255.0; // values need to be normalized to [0,1]
        return rgba;
    }
        `)}}decodeUint8(){let t=e.isLittleEndian()?`rgba.rgba=rgba.abgr;`:``;return{decode:new W(`
        highp float decode(highp vec4 rgba) {
          rgba = rgba * 255.0; // values need to be de-normalized from [0,1] to [0,255]
          ${t}
          highp float Sign = 1.0 - step(128.0,rgba[0])*2.0;
          highp float Exponent = 2.0 * mod(rgba[0],128.0) + step(128.0,rgba[1]) - 127.0;
          highp float Mantissa = mod(rgba[1],128.0)*65536.0 + rgba[2]*256.0 +rgba[3] + float(0x800000);
          highp float Result =  Sign * exp2(Exponent) * (Mantissa * exp2(-23.0 ));
          return Result;
      }
        `)}}static isLittleEndian(){let e=/* @__PURE__ */ new ArrayBuffer(4),t=new Uint32Array(e),n=new Uint8Array(e);if(t[0]=3735928559,n[0]===239)return!0;if(n[0]===222)return!1;throw Error(`unknown endianness`)}}}),Jd,Yd=M(()=>{"use strict";xa(),hi(),Jd=class extends va{constructor(e){super(e)}getFunctions(){return{...this.setFragColor(),...this.getColorAsFloat()}}getCustomTypes(){return{}}setFragColor(){let e=U(this.context.glContext.version);return{setFragColor:new W(`
        void setFragColor(float value) {
            ${e.output} = encode(value);
        }
        `,[`encoding.encode`])}}getColorAsFloat(){return{getColorAsFloat:new W(`
        float getColorAsFloat(vec4 color) {
            return decode(color);
        }
        `,[`encoding.decode`])}}}}),Xd,Zd=M(()=>{"use strict";xa(),Xd=class e extends va{constructor(e){super(e)}getFunctions(){return{...this.bcastIndex(),...this.bcastMatmulIndex(),...this.offsetToIndices(),...this.indicesToOffset(),...this.incrementIndices()}}getCustomTypes(){return{}}bcastIndex(){let e=this.context.outputTextureLayout.shape.length,t={};return this.context.programInfo.inputNames.forEach((n,r)=>{let i=this.context.inputTextureLayouts[r].unpackedShape;if(i.length<=e){let r=i.length,a=e-r,o=`bcastIndices_${n}`,s=``;for(let e=0;e<r;++e)s+=`
          realIndices[${e}] = int( mod(float(bcastedIndices[${a+e}]), ${i[e]}.0) );
          `;let c=`
        void ${o} (int bcastedIndices[${e}], out int realIndices[${r}]) {
          ${s}
        }
        `;t[o]=new W(c)}}),t}bcastMatmulIndex(){let e=this.context.outputTextureLayout.shape.length,t={};return this.context.programInfo.inputNames.forEach((n,r)=>{let i=this.context.inputTextureLayouts[r].shape;if(!(i.length<2||i.length>e)){let r=i.length,a=e-r,o=`bcastMatmulIndices_${n}`,s=``;for(let e=0;e<r-2;++e)s+=`
          realIndices[${e}] = int( mod(float(bcastedIndices[${a+e}]), ${i[e]}.0) );
          `;let c=`
        void ${o}(int bcastedIndices[${e}], out int realIndices[${r}]) {
          ${s}
          realIndices[${r-1}] = bcastedIndices[${e-1}];
          realIndices[${r-2}] = bcastedIndices[${e-2}];
        }
        `;t[o]=new W(c)}}),t}indicesToOffset(){let t={};return this.context.programInfo.inputNames.forEach((n,r)=>{let i=this.context.inputTextureLayouts[r].shape,a=this.context.inputTextureLayouts[r].strides,o=i.length,s=`indicesToOffset_${n}`;t[s]=new W(e.indexToOffsetSingle(s,o,a)),s=`indicesToOffset_${n}_T`,t[s]=new W(e.indexToOffsetSingle(s,o,a.slice().reverse()))}),t}static indexToOffsetSingle(e,t,n){let r=``;for(let e=t-1;e>=0;--e)r+=`
        offset += indices[${e}] * ${n[e]};
        `;return`
      int ${e}(int indices[${t}]) {
        int offset = 0;
        ${r}
        return offset;
      }
      `}offsetToIndices(){let t={};return this.context.programInfo.inputNames.forEach((n,r)=>{let i=this.context.inputTextureLayouts[r].shape,a=this.context.inputTextureLayouts[r].strides,o=i.length,s=`offsetToIndices_${n}`;t[s]=new W(e.offsetToIndicesSingle(s,o,a)),s=`offsetToIndices_${n}_T`,t[s]=new W(e.offsetToIndicesSingle(s,o,a.slice().reverse()))}),t}static offsetToIndicesSingle(e,t,n){let r=[];for(let e=0;e<t-1;++e)r.push(`
      indices[${e}] = offset / ${n[e]};`),r.push(`
        offset -= indices[${e}] * ${n[e]};`);return r.push(`
      indices[${t-1}] = offset;`),`
      void ${e}(int offset, out int indices[${t}]) {
        ${r.join(``)}
      }
      `}incrementIndices(){let e={};return this.context.programInfo.inputNames.forEach((t,n)=>{let r=this.context.inputTextureLayouts[n].shape,i=r.length,a=`incrementIndices_${t}`,o=``;for(let e=0;e<i;++e)o+=`
        shape[${e}] = ${r[e]};`;let s=`
        void ${a}(int axis, out int indices[${i}]) {
          int shape[${i}];
          ${o};
          for(int i = ${i} -1 ; i >= 0; --i) {
            if(i > axis) continue;
            indices[i] += 1;
            if(indices[i] < shape[i]) {
              break;
            }
            indices[i] = 0;
          }
        }
        `;e[a]=new W(s)}),e}}}),Qd,$d=M(()=>{"use strict";xa(),Qd=class extends va{constructor(e){super(e)}getCustomTypes(){return{}}getFunctions(){return{...this.binaryVecFunctions(),...this.copyVec(),...this.setVecItem(),...this.getVecItem()}}binaryVecFunctions(){let e=this.context.outputTextureLayout.shape.length,t={add:`+=`,sub:`-=`,mul:`*=`,div:`/=`},n={};for(let r in t){let i=`${r}Vec`,a=``;for(let n=0;n<e;++n)a+=`
          dest[${n}] ${t[r]} src[${n}];
          `;let o=`
        void ${i}(int src[${e}], out int dest[${e}]) {
          ${a}
        }
        `;n[i]=new W(o)}return n}copyVec(){let e=this.context.outputTextureLayout.shape.length,t=``;for(let n=0;n<e;++n)t+=`
        dest[${n}] = src[${n}];
        `;let n=`
      void copyVec(int src[${e}], out int dest[${e}]) {
        ${t}
      }
      `;return{copyVec:new W(n)}}setVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
        if(index < 0)
            index =${e} + index;
        if (index == 0)
            m[0] = value;
        `;for(let n=1;n<e-1;++n)t+=`
        else if (index == ${n})
            m[${n}] = value;
            `;t+=`
        else
            m[${e-1}] = value;
        `;let n=`
      void setVecItem(out int m[${e}], int index, int value) {
        ${t}
      }
        `;return{setVecItem:new W(n)}}getVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
        if(index < 0)
            index = ${e} + index;
        if (index == 0)
            return m[0];
      `;for(let n=1;n<e-1;++n)t+=`
        else if (index == ${n})
            return m[${n}];
      `;t+=`
        else
            return m[${e-1}];
        `;let n=`
      int getVecItem(int m[${e}], int index) {
        ${t}
      }
    `;return{getVecItem:new W(n)}}}}),ef,tf=M(()=>{"use strict";Gd(),qd(),Yd(),Zd(),$d(),ef={encoding:Kd,fragcolor:Jd,vec:Qd,shapeUtils:Xd,coordinates:Wd}}),nf,rf=M(()=>{"use strict";xa(),Id(),tf(),hi(),nf=class{constructor(e,t,n,r){this.libs={},this.glslLibRoutineDependencyGraph={},this.context=new _a(e,t,n,r),Object.keys(ef).forEach(e=>{let t=new ef[e](this.context);this.libs[e]=t});let i=this.glslLibRoutineDependencyGraph;for(let e in this.libs){let t=this.libs[e].getFunctions();for(let n in t){let r=e+`.`+n,a;i[r]?(a=i[r],a.routineBody=t[n].routineBody):(a=new ya(r,t[n].routineBody),i[r]=a);let o=t[n].dependencies;if(o)for(let e=0;e<o.length;++e)if(i[o[e]])a.addDependency(i[o[e]]);else{let t=new ya(o[e]);i[o[e]]=t,a.addDependency(t)}}}}preprocess(){let e=this.context.programInfo,t=e.shaderSource;return this.context.programInfo.hasMain||(t=`${t}
      ${fi(this.context.glContext.version,this.context.outputTextureLayout.shape.length)}`),t=Nd(t),`${di(this.context.glContext.version)}
    ${this.getUniforms(e.inputNames,e.variables)}
    ${this.getImports(t)}
    ${t}`}getImports(e){let t=this.selectGlslLibRoutinesToBeIncluded(e);if(t.length===0)return``;let n=``;for(let e=0;e<t.length;++e)if(t[e].routineBody)n+=t[e].routineBody+`
`;else throw Error(`Missing body for the Glsl Library routine: ${t[e].name}`);return n}selectGlslLibRoutinesToBeIncluded(e){let t=[];return Object.keys(this.glslLibRoutineDependencyGraph).forEach(n=>{let r=n.split(`.`)[1];e.indexOf(r)!==-1&&t.push(this.glslLibRoutineDependencyGraph[n])}),ba.returnOrderedNodes(t)}getUniforms(e,t){let n=[];if(e)for(let t of e)n.push(`uniform sampler2D ${t};`);if(t)for(let e of t)n.push(`uniform ${e.type} ${e.name}${e.arrayLength?`[${e.arrayLength}]`:``};`);return n.join(`
`)}}}),af,of=M(()=>{"use strict";jt(),Kt(),rf(),hi(),af=class{constructor(e,t,n){this.profiler=e,this.glContext=t,this.textureLayoutStrategy=n,this.repo=/* @__PURE__ */ new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n){this.profiler.event(`op`,`ProgramManager.run ${e.programInfo.name??`unknown kernel`}`,()=>{let r=this.glContext.gl,i=e.program;r.useProgram(i);try{this.bindOutput(n),this.attributesBound||this.bindAttributes(e.attribLocations),this.bindUniforms(e.uniformLocations,e.programInfo.variables??[],t)}catch(t){throw Vt.error(`ProgramManager`,e.programInfo.shaderSource),t}this.profiler.event(`backend`,`GlContext.draw()`,()=>{this.glContext.draw()})},this.glContext)}dispose(){this.vertexShader&&this.glContext.deleteShader(this.vertexShader),this.repo.forEach(e=>this.glContext.deleteProgram(e.program))}build(e,t,n){return this.profiler.event(`backend`,`ProgramManager.build`,()=>{let r=new nf(this.glContext,e,t,n),i=r.preprocess(),a=this.compile(i);return{programInfo:e,program:a,uniformLocations:this.getUniformLocations(a,r.context.programInfo.inputNames,r.context.programInfo.variables),attribLocations:this.getAttribLocations(a)}})}compile(e){if(!this.vertexShader){Vt.verbose(`ProrgramManager`,`Compiling and caching Vertex shader for the first time`);let e=ui(this.glContext.version);this.vertexShader=this.glContext.compileShader(e,this.glContext.gl.VERTEX_SHADER)}F.debug&&Vt.verbose(`ProrgramManager`,`FragShader:
${e}
`);let t=this.glContext.compileShader(e,this.glContext.gl.FRAGMENT_SHADER),n=this.glContext.createProgram(this.vertexShader,t);return this.glContext.deleteShader(t),n}bindOutput(e){let t=e.width,n=e.height;Vt.verbose(`ProrgramManager`,`Binding output texture to Framebuffer: w/h=${t}/${n}, shape=${e.shape}, type=${e.tensor.type}`),this.glContext.attachFramebuffer(e.texture,t,n)}bindAttributes(e){let t=e.position,n=e.textureCoord;this.glContext.setVertexAttributes(t,n),this.attributesBound=!0}bindUniforms(e,t,n){let r=this.glContext.gl,i=0;for(let{name:a,type:o,location:s,arrayLength:c}of e){let e=t.find(e=>e.name===a)?.data;if(o!==`sampler2D`&&!e)throw Error(`variable '${a}' does not have data defined in program info`);switch(o){case`sampler2D`:this.bindTexture(n[i],s,i),i++;break;case`float`:c?r.uniform1fv(s,e):r.uniform1f(s,e);break;case`int`:c?r.uniform1iv(s,e):r.uniform1i(s,e);break;default:throw Error(`Uniform not implemented: ${o}`)}}}bindTexture(e,t,n){this.glContext.bindTextureToUniform(e.texture,n,t)}getAttribLocations(e){return{position:this.getAttribLocation(e,`position`),textureCoord:this.getAttribLocation(e,`textureCoord`)}}getUniformLocations(e,t,n){let r=[];if(t)for(let n of t)r.push({name:n,type:`sampler2D`,location:this.getUniformLocation(e,n)});if(n)for(let t of n)r.push({...t,location:this.getUniformLocation(e,t.name)});return r}getUniformLocation(e,t){let n=this.glContext.gl.getUniformLocation(e,t);if(n===null)throw Error(`Uniform ${t} not found.`);return n}getAttribLocation(e,t){return this.glContext.gl.getAttribLocation(e,t)}}}),sf,cf=M(()=>{"use strict";Kt(),ea(),sf=class{constructor(e,t,n,r){this.glContext=e,this.layoutStrategy=t,this.profiler=n,this.config=r,this.pendingRead=/* @__PURE__ */ new Map,r.reuseTextures&&(this.inUseTextures=/* @__PURE__ */ new Map,this.idleTextures=/* @__PURE__ */ new Map,this.textureLookup=/* @__PURE__ */ new Map)}createTextureFromLayout(e,t,n,r){let i=this.toEncoderType(e),a=this.glContext.getEncoder(i,t.channels||1,r);if(t.isPacked&&r===1)throw Error(`not implemented`);let o=t.width,s=t.height,c,l;if(this.config.reuseTextures){c=`${o}x${s}_${a.format}_${a.internalFormat}_${a.textureType}`,l=this.inUseTextures.get(c),l||(l=[],this.inUseTextures.set(c,l));let t=this.idleTextures.get(c);if(t&&t.length>0){let i=t.pop();return l.push(i),r===1&&this.glContext.updateTexture(i,o,s,a,this.toTextureData(e,n)),i}}Vt.verbose(`TextureManager`,`Creating new texture of size ${t.width}x${t.height}`);let u=this.glContext.allocateTexture(o,s,a,this.toTextureData(e,n));return this.config.reuseTextures&&(l.push(u),this.textureLookup.set(u,c)),u}readTexture(e,t,n){return n||=1,this.profiler.event(`backend`,`TextureManager.readTexture`,()=>{let r=e.shape.reduce((e,t)=>e*t)*n,i=this.glContext.readTexture(e.texture,e.width,e.height,r,this.toEncoderType(t),n);return this.toTensorData(t,i)})}async readTextureAsync(e,t,n){let r=e.tensor.dataId;if(n||=1,this.pendingRead.has(r)){let e=this.pendingRead.get(r);return new Promise(t=>e?.push(t))}return this.profiler.event(`backend`,`TextureManager.readTextureAsync`,async()=>{this.pendingRead.set(r,[]);let i=e.shape.reduce((e,t)=>e*t)*n;await this.glContext.createAndWaitForFence();let a=this.glContext.readTexture(e.texture,e.width,e.height,i,this.toEncoderType(t),n),o=this.toTensorData(t,a),s=this.pendingRead.get(r);return this.pendingRead.delete(r),s?.forEach(e=>e(o)),o})}readUint8TextureAsFloat(e){return this.profiler.event(`backend`,`TextureManager.readUint8TextureAsFloat`,()=>{let t=e.shape.reduce((e,t)=>e*t),n=this.glContext.readTexture(e.texture,e.width,e.height,t*4,`byte`,4);return new Float32Array(n.buffer,n.byteOffset,t)})}releaseTexture(e,t){let n;if(this.config.reuseTextures&&(n=this.textureLookup.get(e.texture),n)){t&&this.textureLookup.delete(n);let r=this.inUseTextures.get(n);if(r){let t=r.indexOf(e.texture);if(t!==-1){r.splice(t,1);let i=this.idleTextures.get(n);i||(i=[],this.idleTextures.set(n,i)),i.push(e.texture)}}}(!n||t)&&(Vt.verbose(`TextureManager`,`Deleting texture of size ${e.width}x${e.height}`),this.glContext.deleteTexture(e.texture))}toTensorData(e,t){switch(e){case`int16`:return t instanceof Int16Array?t:Int16Array.from(t);case`int32`:return t instanceof Int32Array?t:Int32Array.from(t);case`int8`:return t instanceof Int8Array?t:Int8Array.from(t);case`uint16`:return t instanceof Uint16Array?t:Uint16Array.from(t);case`uint32`:return t instanceof Uint32Array?t:Uint32Array.from(t);case`uint8`:case`bool`:return t instanceof Uint8Array?t:Uint8Array.from(t);case`float32`:return t instanceof Float32Array?t:Float32Array.from(t);case`float64`:return t instanceof Float64Array?t:Float64Array.from(t);default:throw Error(`TensorData type ${e} is not supported`)}}toTextureData(e,t){if(t)return t instanceof Float32Array?t:new Float32Array(t)}toEncoderType(e){return`float`}clearActiveTextures(){this.glContext.clearActiveTextures()}}}),lf,uf=M(()=>{"use strict";Kt(),Yt(),sa(),Md(),of(),Ud(),cf(),lf=class{constructor(e,t){this.backend=e,this.context=t,this.layoutStrategy=new Hd(e.glContext.maxTextureSize),this.programManager=new af(this.context.profiler,e.glContext,this.layoutStrategy),this.textureManager=new sf(e.glContext,this.layoutStrategy,this.context.profiler,{reuseTextures:e.textureCacheMode===`full`}),this.packedTextureDataCache=/* @__PURE__ */ new Map,this.unpackedTextureDataCache=/* @__PURE__ */ new Map,this.pack=e.pack,this.pack2unpackMap=/* @__PURE__ */ new Map,this.unpack2packMap=/* @__PURE__ */ new Map}createInferenceHandler(){return new oa(this)}onGraphInitialized(e){let t=e.getValues().filter(e=>e.from===-1&&e.tensor).map(e=>e.tensor.dataId);this.initializers=new Set(t)}isInitializer(e){return this.initializers?this.initializers.has(e):!1}addInitializer(e){this.initializers.add(e)}getTextureData(e,t){return t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){Vt.verbose(`WebGLSessionHandler`,`Storing Texture data in cache`),n?this.packedTextureDataCache.set(e,t):this.unpackedTextureDataCache.set(e,t)}dispose(){this.programManager.dispose(),this.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.packedTextureDataCache=/* @__PURE__ */ new Map,this.unpackedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.unpackedTextureDataCache=/* @__PURE__ */ new Map}resolve(e,t,n){let r=qt(e,t,jd);return{impl:r.opImpl,context:r.opInit?r.opInit(e,n):e}}}});function df(e){let t=0;for(;t<e.length&&e[t]();++t);return t-1}var ff,pf=M(()=>{"use strict";jt(),ea(),ea(),wi(),ff=class{constructor(e,t){this.frameBufferBound=!1,this.itemsToPoll=[],this.gl=e,this.version=t,this.getExtensions(),this.vertexbuffer=this.createVertexbuffer(),this.framebuffer=this.createFramebuffer(),this.queryVitalParameters()}allocateTexture(e,t,n,r){let i=this.gl,a=i.createTexture();i.bindTexture(i.TEXTURE_2D,a),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE);let o=r?n.encode(r,e*t):null;return i.texImage2D(i.TEXTURE_2D,0,n.internalFormat,e,t,0,n.format,n.textureType,o),this.checkError(),a}updateTexture(e,t,n,r,i){let a=this.gl;a.bindTexture(a.TEXTURE_2D,e);let o=r.encode(i,t*n);a.texSubImage2D(a.TEXTURE_2D,0,0,0,t,n,r.format,r.textureType,o),this.checkError()}attachFramebuffer(e,t,n){let r=this.gl;r.bindTexture(r.TEXTURE_2D,e),r.bindFramebuffer(r.FRAMEBUFFER,this.framebuffer),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0),this.checkError(),r.viewport(0,0,t,n),r.scissor(0,0,t,n)}readTexture(e,t,n,r,i,a){let o=this.gl;a||=1,this.frameBufferBound||this.attachFramebuffer(e,t,n);let s=this.getEncoder(i,a),c=s.allocate(t*n);return o.bindTexture(o.TEXTURE_2D,e),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0),o.readPixels(0,0,t,n,o.RGBA,s.textureType,c),this.checkError(),s.decode(c,r)}isFramebufferReady(){return!0}getActiveTexture(){let e=this.gl;return`TEXTURE${e.getParameter(this.gl.ACTIVE_TEXTURE)-e.TEXTURE0}`}getTextureBinding(){return this.gl.getParameter(this.gl.TEXTURE_BINDING_2D)}getFramebufferBinding(){return this.gl.getParameter(this.gl.FRAMEBUFFER_BINDING)}setVertexAttributes(e,t){let n=this.gl;n.vertexAttribPointer(e,3,n.FLOAT,!1,20,0),n.enableVertexAttribArray(e),t!==-1&&(n.vertexAttribPointer(t,2,n.FLOAT,!1,20,12),n.enableVertexAttribArray(t)),this.checkError()}createProgram(e,t){let n=this.gl,r=n.createProgram();return n.attachShader(r,e),n.attachShader(r,t),n.linkProgram(r),r}compileShader(e,t){let n=this.gl,r=n.createShader(t);if(!r)throw Error(`createShader() returned null with type ${t}`);if(n.shaderSource(r,e),n.compileShader(r),n.getShaderParameter(r,n.COMPILE_STATUS)===!1)throw Error(`Failed to compile shader: ${n.getShaderInfoLog(r)}
Shader source:
${e}`);return r}deleteShader(e){this.gl.deleteShader(e)}bindTextureToUniform(e,t,n){let r=this.gl;r.activeTexture(r.TEXTURE0+t),this.checkError(),r.bindTexture(r.TEXTURE_2D,e),this.checkError(),r.uniform1i(n,t),this.checkError()}draw(){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4),this.checkError()}checkError(){if(F.debug){let e=this.gl,t=e.getError(),n=``;switch(t){case e.NO_ERROR:return;case e.INVALID_ENUM:n=`INVALID_ENUM`;break;case e.INVALID_VALUE:n=`INVALID_VALUE`;break;case e.INVALID_OPERATION:n=`INVALID_OPERATION`;break;case e.INVALID_FRAMEBUFFER_OPERATION:n=`INVALID_FRAMEBUFFER_OPERATION`;break;case e.OUT_OF_MEMORY:n=`OUT_OF_MEMORY`;break;case e.CONTEXT_LOST_WEBGL:n=`CONTEXT_LOST_WEBGL`;break;default:n=`Unknown WebGL Error: ${t.toString(16)}`}throw Error(n)}}deleteTexture(e){this.gl.deleteTexture(e)}deleteProgram(e){this.gl.deleteProgram(e)}getEncoder(e,t,n=0){if(this.version===2)return new Zi(this.gl,t);switch(e){case`float`:return n===1||this.isRenderFloat32Supported?new Qi(this.gl,t):new Qi(this.gl,t,this.textureHalfFloatExtension.HALF_FLOAT_OES);case`int`:throw Error(`not implemented`);case`byte`:return new $i(this.gl,t);default:throw Error(`Invalid dataType: ${e}`)}}clearActiveTextures(){let e=this.gl;for(let t=0;t<this.maxTextureImageUnits;++t)e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,null)}dispose(){if(this.disposed)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(this.framebuffer),e.bindBuffer(e.ARRAY_BUFFER,null),e.deleteBuffer(this.vertexbuffer),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null),e.finish(),this.disposed=!0}createDefaultGeometry(){return new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0])}createVertexbuffer(){let e=this.gl,t=e.createBuffer();if(!t)throw Error(`createBuffer() returned null`);let n=this.createDefaultGeometry();return e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW),this.checkError(),t}createFramebuffer(){let e=this.gl.createFramebuffer();if(!e)throw Error(`createFramebuffer returned null`);return e}queryVitalParameters(){let e=this.gl;if(this.isFloatTextureAttachableToFrameBuffer=this.checkFloatTextureAttachableToFrameBuffer(),this.isRenderFloat32Supported=this.checkRenderFloat32(),this.isFloat32DownloadSupported=this.checkFloat32Download(),this.version===1&&!this.textureHalfFloatExtension&&!this.isRenderFloat32Supported)throw Error(`both float32 and float16 TextureType are not supported`);this.isBlendSupported=!this.isRenderFloat32Supported||this.checkFloat32Blend(),this.maxTextureSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.maxTextureImageUnits=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),this.version}getExtensions(){this.version===2?(this.colorBufferFloatExtension=this.gl.getExtension(`EXT_color_buffer_float`),this.disjointTimerQueryWebgl2Extension=this.gl.getExtension(`EXT_disjoint_timer_query_webgl2`)):(this.textureFloatExtension=this.gl.getExtension(`OES_texture_float`),this.textureHalfFloatExtension=this.gl.getExtension(`OES_texture_half_float`))}checkFloatTextureAttachableToFrameBuffer(){let e=this.gl,t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t);let n=this.version===2?e.RGBA32F:e.RGBA;e.texImage2D(e.TEXTURE_2D,0,n,1,1,0,e.RGBA,e.FLOAT,null);let r=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let i=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(t),e.deleteFramebuffer(r),i}checkRenderFloat32(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension)return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Download(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension||!this.gl.getExtension(`WEBGL_color_buffer_float`))return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Blend(){let e=this.gl,t,n,r,i,a;try{t=e.createTexture(),n=e.createFramebuffer(),e.bindTexture(e.TEXTURE_2D,t);let o=this.version===2?e.RGBA32F:e.RGBA;return e.texImage2D(e.TEXTURE_2D,0,o,1,1,0,e.RGBA,e.FLOAT,null),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.enable(e.BLEND),r=e.createShader(e.VERTEX_SHADER),!r||(e.shaderSource(r,`void main(){}`),e.compileShader(r),i=e.createShader(e.FRAGMENT_SHADER),!i)||(e.shaderSource(i,`precision highp float;void main(){gl_FragColor=vec4(0.5);}`),e.compileShader(i),a=e.createProgram(),!a)?!1:(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.useProgram(a),e.drawArrays(e.POINTS,0,1),e.getError()===e.NO_ERROR)}finally{e.disable(e.BLEND),a&&e.deleteProgram(a),r&&e.deleteShader(r),i&&e.deleteShader(i),n&&(e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(n)),t&&(e.bindTexture(e.TEXTURE_2D,null),e.deleteTexture(t))}}beginTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension,n=e.createQuery();return e.beginQuery(t.TIME_ELAPSED_EXT,n),n}throw Error(`WebGL1 profiling currently not supported.`)}endTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension;e.endQuery(t.TIME_ELAPSED_EXT)}else throw Error(`WebGL1 profiling currently not supported`)}isTimerResultAvailable(e){let t=!1,n=!1;if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let r=this.gl,i=this.disjointTimerQueryWebgl2Extension;t=r.getQueryParameter(e,r.QUERY_RESULT_AVAILABLE),n=r.getParameter(i.GPU_DISJOINT_EXT)}else throw Error(`WebGL1 profiling currently not supported`);return t&&!n}getTimerResult(e){let t=0;if(this.version===2){let n=this.gl;t=n.getQueryParameter(e,n.QUERY_RESULT),n.deleteQuery(e)}else throw Error(`WebGL1 profiling currently not supported`);return t/1e6}async waitForQueryAndGetTime(e){return await _i(()=>this.isTimerResultAvailable(e)),this.getTimerResult(e)}async createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n=e,r=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),t=r===null?()=>!0:()=>{let e=n.clientWaitSync(r,0,0);return e===n.ALREADY_SIGNALED||e===n.CONDITION_SATISFIED},{query:r,isFencePassed:t}}async pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=df(this.itemsToPoll.map(e=>e.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:e}=this.itemsToPoll[t];e()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}async addItemToPoll(e,t){this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),!(this.itemsToPoll.length>1)&&await _i(()=>(this.pollItems(),this.itemsToPoll.length===0))}}});function mf(e){let t;if((!e||e===`webgl2`)&&`webgl2`in vf?t=vf.webgl2:(!e||e===`webgl`)&&`webgl`in vf&&(t=vf.webgl),!t)try{t=hf(_f(),e)}catch{t=hf(gf(),e)}e=e||t.version===1?`webgl`:`webgl2`;let n=t.gl;return vf[e]=t,n.isContextLost()?(delete vf[e],mf(e)):(n.disable(n.DEPTH_TEST),n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.disable(n.DITHER),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SAMPLE_COVERAGE),n.enable(n.SCISSOR_TEST),n.enable(n.CULL_FACE),n.cullFace(n.BACK),t)}function hf(e,t){let n={alpha:!1,depth:!1,antialias:!1,stencil:!1,preserveDrawingBuffer:!1,premultipliedAlpha:!1,failIfMajorPerformanceCaveat:!1},r,i=n;if((!t||t===`webgl2`)&&(r=e.getContext(`webgl2`,i),r))try{return new ff(r,2)}catch(e){Vt.warning(`GlContextFactory`,`failed to create WebGLContext using contextId 'webgl2'. Error: ${e}`)}if((!t||t===`webgl`)&&(r=e.getContext(`webgl`,i)||e.getContext(`experimental-webgl`,i),r))try{return new ff(r,1)}catch(e){Vt.warning(`GlContextFactory`,`failed to create WebGLContext using contextId 'webgl' or 'experimental-webgl'. Error: ${e}`)}throw Error(`WebGL is not supported`)}function gf(){if(typeof document>`u`)throw TypeError(`failed to create canvas: document is not supported`);let e=document.createElement(`canvas`);return e.width=1,e.height=1,e}function _f(){if(typeof OffscreenCanvas>`u`)throw TypeError(`failed to create offscreen canvas: OffscreenCanvas is not supported`);return new OffscreenCanvas(1,1)}var vf,yf=M(()=>{"use strict";Kt(),pf(),vf={}}),bf,xf=M(()=>{"use strict";jt(),Kt(),uf(),yf(),bf=class{get contextId(){return F.webgl.contextId}set contextId(e){F.webgl.contextId=e}get matmulMaxBatchSize(){return F.webgl.matmulMaxBatchSize}set matmulMaxBatchSize(e){F.webgl.matmulMaxBatchSize=e}get textureCacheMode(){return F.webgl.textureCacheMode}set textureCacheMode(e){F.webgl.textureCacheMode=e}get pack(){return F.webgl.pack}set pack(e){F.webgl.pack=e}get async(){return F.webgl.async}set async(e){F.webgl.async=e}initialize(){try{return this.glContext=mf(this.contextId),typeof this.matmulMaxBatchSize!=`number`&&(this.matmulMaxBatchSize=16),typeof this.textureCacheMode!=`string`&&(this.textureCacheMode=`full`),typeof this.pack!=`boolean`&&(this.pack=!1),typeof this.async!=`boolean`&&(this.async=!1),Vt.setWithEnv(F),F.webgl.context||Object.defineProperty(F.webgl,"context",{value:this.glContext.gl}),Vt.verbose(`WebGLBackend`,`Created WebGLContext: ${typeof this.glContext} with matmulMaxBatchSize: ${this.matmulMaxBatchSize}; textureCacheMode: ${this.textureCacheMode}; pack: ${this.pack}; async: ${this.async}.`),!0}catch(e){return Vt.warning(`WebGLBackend`,`Unable to initialize WebGLBackend. ${e}`),!1}}createSessionHandler(e){return new lf(this,e)}dispose(){this.glContext.dispose()}}});async function Sf(e){if(e){let t=typeof e==`string`?[e]:e;for(let e of t){let t=Tf.get(e);if(t)return t;let n=await Cf(e);if(n)return n}}else return Sf([`webgl`]);throw Error(`no available backend to use`)}async function Cf(e){let t=Ef;if(typeof t[e]<`u`&&wf(t[e])){let n=t[e],r=n.initialize();if(typeof r==`object`&&`then`in r&&(r=await r),r)return Tf.set(e,n),n}}function wf(e){let t=e;return`initialize`in t&&typeof t.initialize==`function`&&`createSessionHandler`in t&&typeof t.createSessionHandler==`function`&&`dispose`in t&&typeof t.dispose==`function`}var Tf,Ef,Df=M(()=>{"use strict";xf(),Tf=/* @__PURE__ */ new Map,Ef={webgl:new bf}}),Of,kf,Af=M(()=>{"use strict";Kt(),Of=class{constructor(e,t){this.op=e,this.node=t}},kf=class{constructor(e,t,n){this.graph=e,this.profiler=n,this.initialize(t)}initialize(e){this.profiler.event(`session`,`ExecutionPlan.initialize`,()=>{let t=this.graph.getNodes();if(t.length!==e.length)throw Error(`The size of nodes and OPs do not match.`);this._ops=e.map((e,n)=>new Of(e,t[n])),this.reset(),this._starter=[],this._ops.forEach((e,t)=>{let n=!0;for(let t of e.node.inputs)if(!this._values[t]&&this.graph.getInputIndices().indexOf(t)===-1){n=!1;break}n&&this._starter.push(t)})})}reset(){this._values=this.graph.getValues().map(e=>e.tensor)}async execute(e,t){return this.profiler.event(`session`,`ExecutionPlan.execute`,async()=>{this.reset();let n=e.createInferenceHandler(),r=this.graph.getInputIndices();if(t.length!==r.length)throw Error(`number of input tensors don't match the number of inputs to the model: actual: ${t.length} expected: ${r.length}`);t.forEach((e,t)=>{let n=r[t];this._values[n]=e});let i=this._starter.slice(0),a=this.graph.getValues(),o=this.graph.getNodes(),s=0;for(;s<i.length;){let e=i[s++],t=this._ops[e],r=t.node.inputs.map(e=>this._values[e]);if(r.indexOf(void 0)!==-1)throw Error(`unresolved input detected: op: ${t.node}`);let c=r;Vt.verbose(`ExecPlan`,`Running op:${t.node.name} (${c.map((e,n)=>`'${t.node.inputs[n]}': ${e.type}[${e.dims.join(`,`)}]`).join(`, `)})`);let l=await this.profiler.event(`node`,t.node.name,async()=>t.op.impl(n,c,t.op.context));if(l.length!==t.node.outputs.length)throw Error(`the size of output does not match model definition.`);l.forEach((e,n)=>{let r=t.node.outputs[n];if(this._values[r])throw Error(`output [${r}] already has value: op:${t.node.name}`);this._values[r]=e});let u=/* @__PURE__ */ new Set;l.forEach((e,n)=>{let r=t.node.outputs[n];for(let e of a[r].to){let t=o[e],n=!0;for(let e of t.inputs)if(!this._values[e]){n=!1;break}n&&u.add(e)}}),i.push(...u)}let c=[];for(let e=0;e<this.graph.getOutputIndices().length;e++){let t=this.graph.getOutputIndices()[e],n=this._values[t];if(n===void 0)throw Error(`required output [${t}] does not have value`);t===0?await n.getData():n.data,c.push(n)}return Vt.verbose(`ExecPlan`,`disposing of inferenceHandler`),n.dispose(),c})}}}),G,jf,Mf=M(()=>{"use strict";Cr(),G=P(Br()),li(),ei(),jf=class e{constructor(t){if(this._attributes=/* @__PURE__ */ new Map,t!=null){for(let n of t)n instanceof G.onnx.AttributeProto?this._attributes.set(n.name,[e.getValue(n),e.getType(n)]):n instanceof mr.Attribute&&this._attributes.set(n.name(),[e.getValue(n),e.getType(n)]);if(this._attributes.size<t.length)throw Error(`duplicated attribute names`)}}set(e,t,n){this._attributes.set(e,[n,t])}delete(e){this._attributes.delete(e)}getFloat(e,t){return this.get(e,`float`,t)}getInt(e,t){return this.get(e,`int`,t)}getString(e,t){return this.get(e,`string`,t)}getTensor(e,t){return this.get(e,`tensor`,t)}getFloats(e,t){return this.get(e,`floats`,t)}getInts(e,t){return this.get(e,`ints`,t)}getStrings(e,t){return this.get(e,`strings`,t)}getTensors(e,t){return this.get(e,`tensors`,t)}get(e,t,n){let r=this._attributes.get(e);if(r===void 0){if(n!==void 0)return n;throw Error(`required attribute not found: ${e}`)}if(r[1]!==t)throw Error(`type mismatch: expected ${t} but got ${r[1]}`);return r[0]}static getType(e){let t=e instanceof G.onnx.AttributeProto?e.type:e.type();switch(t){case G.onnx.AttributeProto.AttributeType.FLOAT:return`float`;case G.onnx.AttributeProto.AttributeType.INT:return`int`;case G.onnx.AttributeProto.AttributeType.STRING:return`string`;case G.onnx.AttributeProto.AttributeType.TENSOR:return`tensor`;case G.onnx.AttributeProto.AttributeType.FLOATS:return`floats`;case G.onnx.AttributeProto.AttributeType.INTS:return`ints`;case G.onnx.AttributeProto.AttributeType.STRINGS:return`strings`;case G.onnx.AttributeProto.AttributeType.TENSORS:return`tensors`;default:throw Error(`attribute type is not supported yet: ${G.onnx.AttributeProto.AttributeType[t]}`)}}static getValue(e){let t=e instanceof G.onnx.AttributeProto?e.type:e.type();if(t===G.onnx.AttributeProto.AttributeType.GRAPH||t===G.onnx.AttributeProto.AttributeType.GRAPHS)throw Error(`graph attribute is not supported yet`);let n=this.getValueNoCheck(e);if(t===G.onnx.AttributeProto.AttributeType.INT&&Yr.isLong(n))return Yr.longToNumber(n);if(t===G.onnx.AttributeProto.AttributeType.INTS){let e=n,t=Array(e.length);for(let n=0;n<e.length;n++){let r=e[n];t[n]=Yr.longToNumber(r)}return t}if(t===G.onnx.AttributeProto.AttributeType.TENSOR)return e instanceof G.onnx.AttributeProto?ci.fromProto(n):ci.fromOrtTensor(n);if(t===G.onnx.AttributeProto.AttributeType.TENSORS){if(e instanceof G.onnx.AttributeProto)return n.map(e=>ci.fromProto(e));if(e instanceof mr.Attribute)return n.map(e=>ci.fromOrtTensor(e))}return t===G.onnx.AttributeProto.AttributeType.STRING&&e instanceof G.onnx.AttributeProto?Hr(n):t===G.onnx.AttributeProto.AttributeType.STRINGS&&e instanceof G.onnx.AttributeProto?n.map(Hr):n}static getValueNoCheck(e){return e instanceof G.onnx.AttributeProto?this.getValueNoCheckFromOnnxFormat(e):this.getValueNoCheckFromOrtFormat(e)}static getValueNoCheckFromOnnxFormat(e){switch(e.type){case G.onnx.AttributeProto.AttributeType.FLOAT:return e.f;case G.onnx.AttributeProto.AttributeType.INT:return e.i;case G.onnx.AttributeProto.AttributeType.STRING:return e.s;case G.onnx.AttributeProto.AttributeType.TENSOR:return e.t;case G.onnx.AttributeProto.AttributeType.GRAPH:return e.g;case G.onnx.AttributeProto.AttributeType.FLOATS:return e.floats;case G.onnx.AttributeProto.AttributeType.INTS:return e.ints;case G.onnx.AttributeProto.AttributeType.STRINGS:return e.strings;case G.onnx.AttributeProto.AttributeType.TENSORS:return e.tensors;case G.onnx.AttributeProto.AttributeType.GRAPHS:return e.graphs;default:throw Error(`unsupported attribute type: ${G.onnx.AttributeProto.AttributeType[e.type]}`)}}static getValueNoCheckFromOrtFormat(e){switch(e.type()){case hr.AttributeType.FLOAT:return e.f();case hr.AttributeType.INT:return e.i();case hr.AttributeType.STRING:return e.s();case hr.AttributeType.TENSOR:return e.t();case hr.AttributeType.GRAPH:return e.g();case hr.AttributeType.FLOATS:return e.floatsArray();case hr.AttributeType.INTS:{let t=[];for(let n=0;n<e.intsLength();n++)t.push(e.ints(n));return t}case hr.AttributeType.STRINGS:{let t=[];for(let n=0;n<e.stringsLength();n++)t.push(e.strings(n));return t}case hr.AttributeType.TENSORS:{let t=[];for(let n=0;n<e.tensorsLength();n++)t.push(e.tensors(n));return t}default:throw Error(`unsupported attribute type: ${hr.AttributeType[e.type()]}`)}}}}),Nf,Pf,Ff,If,Lf,Rf=M(()=>{"use strict";Mf(),Cr(),Nf=P(Br()),li(),ei(),Pf={from:(e,t)=>new Lf(e,t)},Ff=class{constructor(e){this._from=void 0,this._to=[],this.tensor=void 0,this.type=void 0,e&&(this.type=Jr.tensorValueTypeFromProto(e.type.tensorType))}get from(){return this._from}get to(){return this._to}},If=class{constructor(e,t){e instanceof Nf.onnx.NodeProto?(this.name=e.name,this.opType=e.opType,this.attributes=new jf(e.attribute)):e instanceof vr.Node&&(this.name=t??e.name(),this.opType=e.opType(),this.attributes=new jf(Jr.tensorAttributesFromORTFormat(e))),this.inputs=[],this.outputs=[],this.executeNode=!0}},Lf=class{constructor(e,t){if(!e)throw TypeError(`graph is empty`);this.buildGraph(e),this.transformGraph(t),this.checkIsAcyclic()}getInputIndices(){return this._allInputIndices}getInputNames(){return this._allInputNames}getOutputIndices(){return this._allOutputIndices}getOutputNames(){return this._allOutputNames}getValues(){return this._allData}getNodes(){return this._nodes}buildGraph(e){if(e instanceof Nf.onnx.GraphProto)this.buildGraphFromOnnxFormat(e);else if(e instanceof gr.Graph)this.buildGraphFromOrtFormat(e);else throw TypeError(`Graph type is not supported.`)}buildGraphFromOnnxFormat(e){let t=/* @__PURE__ */ new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=/* @__PURE__ */ new Map;if(!e.input)throw Error(`missing information in graph: input`);let r=[];for(let n of e.input){if(t.has(n.name))throw Error(`duplicated input name: ${n.name}`);let e=this._allData.push(new Ff(n))-1;t.set(n.name,e),r.push(n.name)}if(!e.initializer)throw Error(`missing information in graph: initializer`);for(let n of e.initializer){let e=t.get(n.name);if(e===void 0){let r=new Ff;r.type={shape:{dims:Jr.tensorDimsFromProto(n.dims)},tensorType:Jr.tensorDataTypeFromProto(n.dataType)},e=this._allData.push(r)-1,t.set(n.name,e)}this._allData[e]._from=-1,this._allData[e].tensor=ci.fromProto(n)}for(let e=0;e<this._allData.length;e++)this._allData[e].tensor||(this._allInputIndices.push(e),this._allInputNames.push(r[e]));if(!e.output)throw Error(`missing information in graph: output`);for(let n of e.output){if(t.has(n.name))throw Error(`duplicated output name: ${n.name}`);let e=this._allData.push(new Ff(n))-1;t.set(n.name,e),this._allOutputIndices.push(e),this._allOutputNames.push(n.name)}if(!e.node)throw Error(`missing information in graph: node`);for(let t of e.node){if(!t.name)for(let e=0;;e++){let r=`unnamed_${t.opType}_${e}`;if(!n.has(r)){t.name=r;break}}if(n.has(t.name))throw Error(`duplicated node name: ${t.name}`);let e=this._nodes.push(new If(t))-1;n.set(t.name,e)}for(let n=0;n<this._nodes.length;n++){let r=this._nodes[n],i=e.node[n];if(!i.output)throw Error(`missing output for node: ${i.name}`);for(let e of i.output){let a=t.get(e);if(typeof a>`u`&&(a=this._allData.push(new Ff)-1,t.set(e,a)),r.outputs.push(a),this._allData[a]._from!==void 0)throw Error(`multiple nodes output to one data value: ${a}`);if(this._allData[a]._from=n,i.opType===`Constant`){if(!i.attribute||i.attribute.length!==1||!i.attribute[0].t)throw Error(`missing attributes or missing tensor value in attributes for this Constant operator`);if(!i.output||i.output.length!==1)throw Error(`missing output or incorrect number of outputs for this Constant operator`);r.outputs.pop(),r.executeNode=!1,this._allData[a]._from=-1,this._allData[a].tensor=ci.fromProto(i.attribute[0].t)}}}for(let n=0;n<this._nodes.length;n++){let r=this._nodes[n],i=e.node[n];if(!i.input)throw Error(`missing input for node: ${i.name}`);for(let e of i.input){let a=t.get(e);if(typeof a>`u`){if(e===``&&(i.input.length===3||i.input.length===4)&&i.opType===`Resize`)continue;throw Error(`unrecognized input '${e}' for node: ${i.name}`)}r.inputs.push(a),this._allData[a]._to.push(n)}}return!0}buildGraphFromOrtFormat(e){let t=/* @__PURE__ */ new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=/* @__PURE__ */ new Map,r=[];for(let n=0;n<e.inputsLength();n++){let i=e.inputs(n);if(t.has(i))throw Error(`duplicated input name: ${i}`);for(let n=0;n<e.nodeArgsLength();n++)if(e.nodeArgs(n)?.name()===i){let a=new Ff;if(e.nodeArgs(n)?.type()?.valueType()!==xr.TypeInfoValue.tensor_type)throw Error(`Unexpected value type for the nodeArg.`);let o=e.nodeArgs(n).type().value(new br.TensorTypeAndShape),s=Jr.tensorDataTypeFromProto(o.elemType()),c=o.shape(),l=[];for(let e=0;e<c.dimLength();e++)l.push(Yr.longToNumber(c.dim(e).value().dimValue()));a.type={shape:{dims:l},tensorType:s};let u=this._allData.push(a)-1;t.set(i,u),r.push(i)}}for(let n=0;n<e.initializersLength();n++){let r=e.initializers(n),i=t.get(r.name());if(i===void 0){let e=new Ff,n=Jr.tensorDimsFromORTFormat(r),a=Jr.tensorDataTypeFromProto(r.dataType());e.type={shape:{dims:n},tensorType:a},i=this._allData.push(e)-1,t.set(r.name(),i)}this._allData[i]._from=-1,this._allData[i].tensor=ci.fromOrtTensor(r)}for(let e=0;e<this._allData.length;e++)this._allData[e].tensor||(this._allInputIndices.push(e),this._allInputNames.push(r[e]));for(let n=0;n<e.outputsLength();n++){let r=e.outputs(n);if(t.has(r))throw Error(`duplicated output name: ${r}`);let i=this._allData.push(new Ff)-1;t.set(r,i),this._allOutputIndices.push(i),this._allOutputNames.push(r)}if(!e.nodes)throw Error(`missing information in graph: node`);for(let t=0;t<e.nodesLength();t++){let r=e.nodes(t),i=r.name();if(!i)for(let e=0;i=`unnamed_${r.opType()}_${e}`,n.has(i);e++);if(n.has(i))throw Error(`duplicated node name: ${i}`);let a=this._nodes.push(new If(r,i))-1;n.set(i,a)}for(let n=0;n<this._nodes.length;n++){let r=this._nodes[n],i=e.nodes(n);if(i==null)throw Error(`No node exists at index ${n}`);if(i?.outputsLength()===0)throw Error(`missing output for node: ${i.name}`);for(let e=0;e<i?.outputsLength();e++){let a=i?.outputs(e),o=t.get(a);if(typeof o>`u`&&(o=this._allData.push(new Ff)-1,t.set(a,o)),r.outputs.push(o),this._allData[o]._from!==void 0)throw Error(`multiple nodes output to one data value: ${o}`);if(this._allData[o]._from=n,i.opType()===`Constant`){if(i.attributesLength()!==1||!i.attributes(0).t())throw Error(`missing attributes or missing tensor value in attributes for this Constant operator`);if(i.outputsLength()!==1)throw Error(`missing output or incorrect number of outputs for this Constant operator`);r.outputs.pop(),r.executeNode=!1,this._allData[o]._from=-1,this._allData[o].tensor=ci.fromOrtTensor(i.attributes(0).t())}}}for(let n=0;n<this._nodes.length;n++){let r=this._nodes[n],i=e.nodes(n);if(i.inputsLength()===0)throw Error(`missing input for node: ${i.name}`);for(let e=0;e<i.inputsLength();e++){let a=i.inputs(e),o=t.get(a);if(typeof o>`u`)throw Error(`unrecognized input '${a}' for node: ${i.name()}`);r.inputs.push(o),this._allData[o]._to.push(n)}}}checkIsAcyclic(){let e=/* @__PURE__ */ new Set;this._allInputIndices.forEach(t=>{this._allData[t]._to.forEach(t=>{e.add(t)})});let t=Array.from(e),n=Array(this._nodes.length).fill(`white`);for(;t.length>0;){let e=t.pop();n[e]===`gray`?n[e]=`black`:(t.push(e),n[e]=`gray`,this._nodes[e].outputs.forEach(r=>{let i=this._allData[r];if(typeof i.tensor<`u`)throw Error(`node outputs should not be initialized`);if(i._from!==e)throw Error(`from property of the Value object doesn't match index of Node being processed`);i._to.forEach(e=>{if(n[e]===`gray`)throw Error(`model graph is cyclic`);n[e]===`white`&&t.push(e)})}))}}transformGraph(e){this.removeAllIdentityNodes(),this.removeAllDropoutNodes(),this.fuseConvActivationNodes(),e&&e.transformGraph(this),this.finalizeGraph()}finalizeGraph(){let e=0,t=[this._nodes.length,0],n=0;for(let e=0;e<this._nodes.length;e++)t[e]=n,this._nodes[e].executeNode?(n!==e&&(this._nodes[n]=this._nodes[e]),n++):this._nodes[e].outputs.forEach(e=>{this._allData[e]._from=-2});this._nodes.splice(n,this._nodes.length-n);for(let e=0;e<this._allData.length;e++){let n=this._allData[e];n._from!==void 0&&n._from!==-1&&n._from!==-2&&(n._from=t[n._from]);for(let e=0;e<n._to.length;e++)if(n._to[e]>=0)n._to[e]=t[n._to[e]];else throw Error(`Trying to update a removed node`)}e=0;for(let t=0;t<this._allData.length;t++)if(this._allData[t].from===-2&&this._allOutputIndices.indexOf(t+e)===-1)e++,this._allData.splice(t,1),t--;else if(e>0){let n=-1;this._allData[t].from!==void 0&&this._allData[t].from!==-1?(n=this._nodes[this._allData[t].from].outputs.indexOf(t+e),n!==-1&&(this._nodes[this._allData[t].from].outputs[n]=t)):(n=this._allInputIndices.indexOf(t+e),n!==-1&&(this._allInputIndices[n]=t)),this._allData[t].to.forEach(r=>{n=this._nodes[r].inputs.indexOf(t+e),n!==-1&&(this._nodes[r].inputs[n]=t)}),this._allData[t].to.length===0&&(n=this._allOutputIndices.indexOf(t+e),n!==-1&&(this._allOutputIndices[n]=t))}}deleteNode(e){let t=this._nodes[e];if(t.outputs.length>1){for(let e=1;e<t.outputs.length;e++)if(this._allData[t.outputs[e]].to.length>0)throw Error(`Node deletion with more than one output connected to other nodes is not supported. `)}t.executeNode=!1;let n=t.inputs[0],r=t.outputs[0],i=this._allData[r].to;for(let n=0;n<t.inputs.length;n++){let r=this._allData[t.inputs[n]].to.indexOf(e);if(r===-1)throw Error(`The Value object doesn't have the current Node in it's 'to' property `);this._allData[t.inputs[n]].to.splice(r,1)}this._allData[r]._to=[];let a=this._allOutputIndices.indexOf(r);if(a!==-1&&(this._allOutputIndices[a]=n),i&&i.length>0)for(let e of i){let t=this._nodes[e].inputs.indexOf(r);if(t===-1)throw Error(`The Node object doesn't have the output Value in it's 'inputs' property `);this._nodes[e].inputs[t]=n,this._allData[n].to.push(e)}}removeAllDropoutNodes(){let e=0;for(let t of this._nodes){if(t.opType===`Dropout`){if(t.inputs.length!==1)throw Error(`Dropout nodes should only contain one input. `);if(t.outputs.length!==1&&t.outputs.length!==2)throw Error(`Dropout nodes should contain either 1 or 2 output(s)`);if(t.outputs.length===2&&this._allData[t.outputs[1]]._to.length!==0)throw Error(`Dropout nodes's second output should not be referenced by other nodes`);this.deleteNode(e)}e++}}removeAllIdentityNodes(){let e=0;for(let t of this._nodes)t.opType===`Identity`&&this.deleteNode(e),e++}isActivation(e){switch(e.opType){case`Relu`:case`Sigmoid`:case`Clip`:return!0;default:return!1}}fuseConvActivationNodes(){for(let e of this._nodes)if(e.opType===`Conv`){let t=this._allData[e.outputs[0]]._to;if(t.length===1&&this.isActivation(this._nodes[t[0]])){let n=this._nodes[t[0]];if(n.opType===`Clip`){if(n.inputs.length===1)try{e.attributes.set(`activation_params`,`floats`,[n.attributes.getFloat(`min`),n.attributes.getFloat(`max`)])}catch{e.attributes.set(`activation_params`,`floats`,[Qr,$r])}else if(n.inputs.length>=3&&this._allData[n.inputs[1]].tensor!==void 0&&this._allData[n.inputs[2]].tensor!==void 0)e.attributes.set(`activation_params`,`floats`,[this._allData[n.inputs[1]].tensor.floatData[0],this._allData[n.inputs[2]].tensor.floatData[0]]);else continue}e.attributes.set(`activation`,`string`,n.opType),this.deleteNode(t[0])}}}}}),zf,Bf,Vf,Hf=M(()=>{"use strict";zf=P(jn()),Rf(),Cr(),Bf=P(Br()),ei(),Vf=class{constructor(){}load(e,t,n){let r;if(!n)try{this.loadFromOnnxFormat(e,t);return}catch(e){if(n!==void 0)throw e;r=e}try{this.loadFromOrtFormat(e,t)}catch(e){throw n===void 0?/* @__PURE__ */ Error(`Failed to load model as ONNX format: ${r}
as ORT format: ${e}`):e}}loadFromOnnxFormat(e,t){let n=Bf.onnx.ModelProto.decode(e);if(Yr.longToNumber(n.irVersion)<3)throw Error(`only support ONNX model with IR_VERSION>=3`);this._opsets=n.opsetImport.map(e=>({domain:e.domain,version:Yr.longToNumber(e.version)})),this._graph=Pf.from(n.graph,t)}loadFromOrtFormat(e,t){let n=new zf.ByteBuffer(e),r=_r.InferenceSession.getRootAsInferenceSession(n).model();if(Yr.longToNumber(r.irVersion())<3)throw Error(`only support ONNX model with IR_VERSION>=3`);this._opsets=[];for(let e=0;e<r.opsetImportLength();e++){let t=r.opsetImport(e);this._opsets.push({domain:t?.domain(),version:Yr.longToNumber(t.version())})}this._graph=Pf.from(r.graph(),t)}get graph(){return this._graph}get opsets(){return this._opsets}}}),Uf,Wf=M(()=>{"use strict";Df(),Af(),Kt(),Hf(),Uf=class{constructor(e={}){this._initialized=!1,this.backendHint=e.backendHint,this.profiler=Wt.create(e.profiler),this.context={profiler:this.profiler,graphInputTypes:[],graphInputDims:[]}}get inputNames(){return this._model.graph.getInputNames()}get outputNames(){return this._model.graph.getOutputNames()}startProfiling(){this.profiler.start()}endProfiling(){this.profiler.stop()}async loadModel(e,t,n){await this.profiler.event(`session`,`Session.loadModel`,async()=>{let r=await Sf(this.backendHint);if(this.sessionHandler=r.createSessionHandler(this.context),this._model=new Vf,typeof e==`string`){let t=e.endsWith(`.ort`);{let n=await(await fetch(e)).arrayBuffer();this.initialize(new Uint8Array(n),t)}}else if(ArrayBuffer.isView(e))this.initialize(e);else{let r=new Uint8Array(e,t||0,n||e.byteLength);this.initialize(r)}})}initialize(e,t){if(this._initialized)throw Error(`already initialized`);this.profiler.event(`session`,`Session.initialize`,()=>{let n=this.sessionHandler.transformGraph?this.sessionHandler:void 0;this._model.load(e,n,t),this.sessionHandler.onGraphInitialized&&this.sessionHandler.onGraphInitialized(this._model.graph),this.initializeOps(this._model.graph),this._executionPlan=new kf(this._model.graph,this._ops,this.profiler)}),this._initialized=!0}async run(e){if(!this._initialized)throw Error(`session not initialized yet`);return this.profiler.event(`session`,`Session.run`,async()=>{let t=this.normalizeAndValidateInputs(e),n=await this._executionPlan.execute(this.sessionHandler,t);return this.createOutput(n)})}normalizeAndValidateInputs(e){let t=this._model.graph.getInputNames();if(Array.isArray(e)){if(e.length!==t.length)throw Error(`incorrect input array length: expected ${t.length} but got ${e.length}`)}else{if(e.size!==t.length)throw Error(`incorrect input map size: expected ${t.length} but got ${e.size}`);let n=Array(e.size),r=0;for(let i=0;i<t.length;++i){let a=e.get(t[i]);if(!a)throw Error(`missing input tensor for: '${name}'`);n[r++]=a}e=n}if(!this.context.graphInputTypes||this.context.graphInputTypes.length===0||!this.context.graphInputDims||this.context.graphInputDims.length===0){let t=this._model.graph.getInputIndices(),n=this._model.graph.getValues(),r=Array(t.length);for(let i=0;i<t.length;++i){let a=n[t[i]];r[i]=a.type.shape.dims,this.context.graphInputTypes.push(a.type.tensorType),this.context.graphInputDims.push(e[i].dims)}this.validateInputTensorDims(r,e,!0)}else this.validateInputTensorDims(this.context.graphInputDims,e,!1);return this.validateInputTensorTypes(this.context.graphInputTypes,e),e}validateInputTensorTypes(e,t){for(let n=0;n<t.length;n++){let r=e[n],i=t[n].type;if(r!==i)throw Error(`input tensor[${n}] check failed: expected type '${r}' but got ${i}`)}}validateInputTensorDims(e,t,n){for(let r=0;r<t.length;r++){let i=e[r],a=t[r].dims;if(!this.compareTensorDims(i,a,n))throw Error(`input tensor[${r}] check failed: expected shape '[${i.join(`,`)}]' but got [${a.join(`,`)}]`)}}compareTensorDims(e,t,n){if(e.length!==t.length)return!1;for(let r=0;r<e.length;++r)if(e[r]!==t[r]&&(!n||e[r]!==0))return!1;return!0}createOutput(e){let t=this._model.graph.getOutputNames();if(e.length!==t.length)throw Error(`expected number of outputs do not match number of generated outputs`);let n=/* @__PURE__ */ new Map;for(let r=0;r<t.length;++r)n.set(t[r],e[r]);return n}initializeOps(e){let t=e.getNodes();this._ops=Array(t.length);for(let n=0;n<t.length;n++)this._ops[n]=this.sessionHandler.resolve(t[n],this._model.opsets,e)}}}),Gf,Kf=M(()=>{"use strict";jt(),li(),Gf=class{constructor(e){this.session=e,this.inputNames=this.session.inputNames,this.outputNames=this.session.outputNames}get inputMetadata(){throw Error(`Getting model metadata is not supported in webgl backend.`)}get outputMetadata(){throw Error(`Getting model metadata is not supported in webgl backend.`)}async dispose(){}async run(e,t,n){let r=/* @__PURE__ */ new Map;for(let t in e)if(Object.hasOwnProperty.call(e,t)){let n=e[t];r.set(t,new ci(n.dims,n.type,void 0,void 0,n.data))}let i=await this.session.run(r),a={};return i.forEach((e,t)=>{a[t]=new yt(e.type,e.data,e.dims)}),a}startProfiling(){this.session.startProfiling()}endProfiling(){this.session.endProfiling()}}}),qf,Jf=M(()=>{"use strict";qf=e=>{if(e?.epContextDataRead)throw Error(`session option "epContextDataRead" is not supported by ONNX Runtime Web`)}}),Yf={};Ee(Yf,{onnxjsBackend:()=>Zf});var Xf,Zf,Qf=M(()=>{"use strict";Wf(),Kf(),Jf(),Xf=class{async init(){}async createInferenceSessionHandler(e,t){qf(t);let n=new Uf(t);return await n.loadModel(e),new Gf(n)}},Zf=new Xf}),$f=M(()=>{"use strict";}),ep={};Ee(ep,{default:()=>rp});var tp,np,rp,ip=M(()=>{"use strict";KC(),Pp(),wp(),tp=`ort-wasm-proxy-worker`,np=globalThis.self?.name===tp,np&&(self.onmessage=e=>{let{type:t,in:n}=e.data;try{switch(t){case`init-wasm`:Mp(n.wasm).then(()=>{kC(n).then(()=>{postMessage({type:t})},e=>{postMessage({type:t,err:e})})},e=>{postMessage({type:t,err:e})});break;case`init-ep`:{let{epName:e,env:r}=n;AC(r,e).then(()=>{postMessage({type:t})},e=>{postMessage({type:t,err:e})});break}case`copy-from`:{let{buffer:e}=n,r=PC(e);postMessage({type:t,out:r});break}case`create`:{let{model:e,options:r}=n;FC(e,r).then(e=>{postMessage({type:t,out:e})},e=>{postMessage({type:t,err:e})});break}case`release`:IC(n),postMessage({type:t});break;case`run`:{let{sessionId:e,inputIndices:r,inputs:i,outputIndices:a,options:o}=n;UC(e,r,i,a,Array(a.length).fill(null),o).then(e=>{e.some(e=>e[3]!==`cpu`)?postMessage({type:t,err:`Proxy does not support non-cpu tensor location.`}):postMessage({type:t,out:e},GC([...i,...e]))},e=>{postMessage({type:t,err:e})});break}case`end-profiling`:WC(n),postMessage({type:t})}}catch(e){postMessage({type:t,err:e})}}),rp=np?null:e=>new Worker(e??pp,{type:`module`,name:tp})}),ap={};Ee(ap,{default:()=>sp});async function op(e={}){var t=e,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,i=r&&self.name?.startsWith(`em-pthread`);t.mountExternalData=(e,n)=>{e.startsWith(`./`)&&(e=e.substring(2)),(t.jd||=/* @__PURE__ */ new Map).set(e,n)},t.unmountExternalData=()=>{delete t.jd,delete t.ke,delete t.je,delete t.le},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let a=e=>async(...n)=>{try{if(t.hd)throw Error(`Session already started`);let r=t.hd={Vd:n[0],errors:[]},i=await e(...n);if(t.hd!==r)throw Error(`Session mismatch`);t.pd?.flush();let a=r.errors;if(0<a.length){let e=await Promise.all(a);if(e=e.filter(e=>e),0<e.length)throw Error(e.join(`
`))}return i}finally{t.hd=null}};t.jsepInit=(e,n)=>{if(e===`webgpu`){[t.pd,t.Ld,t.Pd,t.rd,t.Od,t.ic,t.Qd,t.Sd,t.Md,t.Nd,t.Rd]=n;let e=t.pd;t.jsepRegisterBuffer=(t,n,r,i)=>e.registerBuffer(t,n,r,i),t.jsepGetBuffer=t=>e.getBuffer(t),t.jsepCreateDownloader=(t,n,r)=>e.createDownloader(t,n,r),t.jsepOnCreateSession=t=>{e.onCreateSession(t)},t.jsepOnReleaseSession=t=>{e.onReleaseSession(t)},t.jsepOnRunStart=t=>e.onRunStart(t),t.Td=(t,n)=>{e.upload(t,n)}}else if(e===`webnn`){let e=n[0];[t.ce,t.Cd,t.webnnEnsureTensor,t.Dd,t.webnnDownloadTensor,t.be,t.webnnEnableTraceEvent]=n.slice(1),t.webnnReleaseTensorId=t.Cd,t.webnnUploadTensor=t.Dd,t.webnnRegisterMLContext=t.be,t.webnnOnRunStart=t=>e.onRunStart(t),t.webnnOnRunEnd=e.onRunEnd.bind(e),t.webnnOnReleaseSession=t=>{e.onReleaseSession(t)},t.webnnCreateMLTensorDownloader=(t,n)=>e.createMLTensorDownloader(t,n),t.webnnRegisterMLTensor=(t,n,r,i)=>e.registerMLTensor(t,n,r,i),t.webnnCreateMLContext=t=>e.createMLContext(t),t.webnnRegisterGraphInput=e.registerGraphInput.bind(e),t.webnnIsGraphInput=e.isGraphInput.bind(e),t.webnnRegisterGraphOutput=e.registerGraphOutput.bind(e),t.webnnIsGraphOutput=e.isGraphOutput.bind(e),t.webnnCreateTemporaryTensor=e.createTemporaryTensor.bind(e),t.webnnIsGraphInputOutputTypeSupported=e.isGraphInputOutputTypeSupported.bind(e)}};let o=()=>{let e=e=>(...t)=>{let n=nn;return t=e(...t),nn==n?t:new Promise((e,t)=>{un={resolve:e,reject:t}})};(n=>{for(let r of n)t[r]=e(t[r])})(`_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput`.split(` `)),a!==void 0&&(t._OrtRun=a(t._OrtRun),t._OrtRunWithBinding=a(t._OrtRunWithBinding)),o=void 0};t.asyncInit=()=>{o?.()};var s,c,l=(e,t)=>{throw t},u=self.location.href,d=``;if(n||r){try{d=new URL(`.`,u).href}catch{}r&&(c=e=>{var t=new XMLHttpRequest;return t.open(`GET`,e,!1),t.responseType=`arraybuffer`,t.send(null),new Uint8Array(t.response)}),s=async e=>{if(C(e))return new Promise((t,n)=>{var r=new XMLHttpRequest;r.open(`GET`,e,!0),r.responseType=`arraybuffer`,r.onload=()=>{r.status==200||r.status==0&&r.response?t(r.response):n(r.status)},r.onerror=n,r.send(null)});var t=await fetch(e,{credentials:`same-origin`});if(t.ok)return t.arrayBuffer();throw Error(t.status+` : `+t.url)}}var f,p,m,h,g,_,v=console.log.bind(console),y=console.error.bind(console),b=v,x=y,S=!1,C=e=>e.startsWith(`file://`);function w(){P.buffer!=E.buffer&&ce()}if(i){let e=function(n){try{var r=n.data,i=r.bd;if(i===`load`){let n=[];self.onmessage=e=>n.push(e),_=()=>{postMessage({bd:`loaded`});for(let t of n)e(t);self.onmessage=e};for(let e of r.Hd)t[e]&&!t[e].proxy||(t[e]=(...t)=>{postMessage({bd:`callHandler`,Fd:e,args:t})},e==`print`&&(b=t[e]),e==`printErr`&&(x=t[e]));P=r.Zd,ce(),p=r.$d,de(),_a()}else if(i===`run`){(function(e){var t=(w(),k)[e+52>>>2>>>0];e=(w(),k)[e+56>>>2>>>0],Fr(t,t-e),z(t)})(r.ad),Dr(r.ad,0,0,1,0,0),N(),Kt(r.ad),T||=(Cr(),!0);try{Oe(r.Xd,r.nd)}catch(e){if(e!=`unwind`)throw e}}else r.target!==`setimmediate`&&(i===`checkMailbox`?T&&qt():i&&(x(`worker: received unknown command ${i}`),x(r)))}catch(e){throw Or(),e}};var T=!1;self.onunhandledrejection=e=>{throw e.reason||e},self.onmessage=e}var E,D,ee,te,O,k,ne,re,ie,ae,oe,se=!1;function ce(){var e=P.buffer;t.HEAP8=E=new Int8Array(e),ee=new Int16Array(e),t.HEAPU8=D=new Uint8Array(e),te=new Uint16Array(e),t.HEAP32=O=new Int32Array(e),t.HEAPU32=k=new Uint32Array(e),ne=new Float32Array(e),re=new Float64Array(e),ie=new BigInt64Array(e),ae=new BigUint64Array(e)}function le(){se=!0,i?_():Di.vb()}function A(e){throw x(e=`Aborted(`+e+`)`),S=!0,e=new WebAssembly.RuntimeError(e+`. Build with -sASSERTIONS for more info.`),g?.(e),e}function ue(){return{a:{na:ji,jb:Ai,g:je,G:Ne,f:Re,o:ze,h:Be,$:Ve,b:He,S:F,Ja:We,n:Ge,aa:Xe,_a:Ze,Fa:Qe,Ha:$e,$a:et,Ya:tt,Ra:nt,Xa:rt,la:it,Ga:at,Da:ot,Za:st,Ea:ct,eb:lt,ga:_t,ya:vt,wa:Et,fa:Ot,N:kt,I:At,xa:Nt,_:Vt,za:Ht,Ua:Ut,Ba:Jt,Ka:Xt,ua:Zt,ha:Qt,Ta:Kt,bb:$t,Q:pn,r:bn,c:xt,kb:xn,y:Sn,M:L,D:Cn,m:wn,s:Tn,lb:En,J:Dn,R:On,j:kn,u:An,q:jn,k:Mn,Oa:Nn,Pa:Ln,Qa:Rn,Ma:zn,Na:Bn,va:Un,gb:Wn,db:qn,v:Xn,ba:Zn,ia:Qn,cb:Gn,V:$n,ab:er,Ca:tr,F:Hn,U:nr,ma:sr,Aa:cr,ib:or,hb:lr,Va:pr,Wa:mr,Ia:xe,T:hr,La:gr,ka:_r,Sa:vr,ja:br,nb:ha,oa:ua,ob:ma,pa:la,H:Qi,e:Fi,t:Ni,w:Mi,B:Ki,pb:oa,Z:aa,x:zi,qa:sa,X:da,ca:ia,qb:ra,ea:Li,O:qi,sb:ea,ra:na,tb:$i,L:Xi,Y:ca,d:Pi,A:Ri,l:Ii,mb:ga,p:Vi,z:Hi,C:Bi,E:Ui,K:Ji,sa:Zi,P:fa,da:Yi,W:pa,ub:Gi,ta:Wi,rb:ta,i:xr,a:P,fb:ye}}}async function de(){function e(e,n){var r=Di=e.exports;e={};for(let[t,n]of Object.entries(r))typeof n==`function`?(r=tn(n),e[t]=r):e[t]=n;return Di=e,Di=(function(){var e=Di,t=e=>t=>e(t)>>>0,n=e=>()=>e()>>>0;return(e=Object.assign({},e)).wb=t(e.wb),e.ec=n(e.ec),e.gc=t(e.gc),e.uc=t(e.uc),e.vc=n(e.vc),e.zc=t(e.zc),e})(),we.push(Di.hc),Sr=(e=Di).wb,Cr=e.xb,t._OrtInit=e.yb,t._OrtGetLastError=e.zb,t._OrtCreateSessionOptions=e.Ab,t._OrtAppendExecutionProvider=e.Bb,t._OrtGetEpDevices=e.Cb,t._OrtEpDevice_EpName=e.Db,t._OrtAppendExecutionProviderV2=e.Eb,t._OrtAddFreeDimensionOverride=e.Fb,t._OrtAddSessionConfigEntry=e.Gb,t._OrtReleaseSessionOptions=e.Hb,t._OrtCreateSession=e.Ib,t._OrtReleaseSession=e.Jb,t._OrtGetInputOutputCount=e.Kb,t._OrtGetInputOutputMetadata=e.Lb,t._OrtFree=e.Mb,t._OrtCreateTensor=e.Nb,t._OrtGetTensorData=e.Ob,t._OrtReleaseTensor=e.Pb,t._OrtCreateLoraAdapter=e.Qb,t._OrtReleaseLoraAdapter=e.Rb,t._OrtCreateRunOptions=e.Sb,t._OrtAddRunConfigEntry=e.Tb,t._OrtRunOptionsAddActiveLoraAdapter=e.Ub,t._OrtReleaseRunOptions=e.Vb,t._OrtCreateBinding=e.Wb,t._OrtBindInput=e.Xb,t._OrtBindOutput=e.Yb,t._OrtClearBoundOutputs=e.Zb,t._OrtReleaseBinding=e._b,t._OrtRunWithBinding=e.$b,t._OrtRun=e.ac,t._OrtEndProfiling=e.bc,t._JsepOutput=e.cc,t._JsepGetNodeName=e.dc,wr=e.ec,Tr=t._free=e.fc,Er=t._malloc=e.gc,Dr=e.jc,Or=e.kc,kr=e.lc,Ar=e.mc,jr=e.nc,Mr=e.oc,Nr=e.pc,R=e.qc,Pr=e.rc,Fr=e.sc,z=e.tc,Ir=e.uc,B=e.vc,Lr=e.wc,Rr=e.xc,zr=e.yc,Br=e.zc,Vr=e.Ac,Hr=e.Bc,Ur=e.Cc,Wr=e.Dc,Gr=e.Ec,Kr=e.Fc,qr=e.Gc,Jr=e.Hc,Yr=e.Ic,V=e.Jc,Xr=e.Kc,Zr=e.Lc,Qr=e.Mc,$r=e.Nc,ei=e.Oc,ti=e.Pc,ni=e.Qc,ri=e.Rc,ii=e.Sc,ai=e.Tc,oi=e.Uc,si=e.Vc,H=e.Wc,ci=e.Xc,li=e.Yc,U=e._c,ui=e.$c,di=e.kd,fi=e.ld,pi=e.qd,mi=e.vd,hi=e.wd,gi=e.xd,_i=e.yd,vi=e.zd,yi=e.Ad,bi=e.Bd,xi=e.Gd,Si=e.Jd,Ci=e.fe,wi=e.ge,Ti=e.he,Ei=e.ie,p=n,Di}var n,r=ue();return t.instantiateWasm?new Promise(n=>{t.instantiateWasm(r,(t,r)=>{n(e(t,r))})}):i?e(new WebAssembly.Instance(p,ue()),p):(oe??=t.locateFile?t.locateFile?t.locateFile(`ort-wasm-simd-threaded.jsep.wasm`,d):d+`ort-wasm-simd-threaded.jsep.wasm`:new URL(new URL(`ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm`,self.location.href).href,``+self.location.href).href,n=await(async function(e){var t=oe;if(!f&&!C(t))try{var n=fetch(t,{credentials:`same-origin`});return await WebAssembly.instantiateStreaming(n,e)}catch(e){x(`wasm streaming compile failed: ${e}`),x(`falling back to ArrayBuffer instantiation`)}return(async function(e,t){try{var n=await(async function(e){if(!f)try{var t=await s(e);return new Uint8Array(t)}catch{}if(e==oe&&f)e=new Uint8Array(f);else{if(!c)throw`both async and sync fetching of the wasm failed`;e=c(e)}return e})(e);return await WebAssembly.instantiate(n,t)}catch(e){x(`failed to asynchronously prepare wasm: ${e}`),A(e)}})(t,e)})(r),e(n.instance,n.module))}class fe{name=`ExitStatus`;constructor(e){this.message=`Program terminated with exit(${e})`,this.status=e}}var pe=e=>{e.terminate(),e.onmessage=()=>{}},me=[],he=0,ge=null,_e=e=>{Se.length==0&&(De(),Ee(Se[0]));var t=Se.pop();if(!t)return 6;Ce.push(t),Te[e.ad]=t,t.ad=e.ad;var n={bd:`run`,Xd:e.Wd,nd:e.nd,ad:e.ad};return t.postMessage(n,e.ud),0},ve=0,j=(e,t,...n)=>{var r,i=16*n.length,a=B(),o=Ir(i),s=o>>>3;for(r of n)typeof r==`bigint`?((w(),ie)[s++>>>0]=1n,(w(),ie)[s++>>>0]=r):((w(),ie)[s++>>>0]=0n,(w(),re)[s++>>>0]=r);return e=kr(e,0,i,o,t),z(a),e};function ye(e){if(i)return j(0,1,e);if(m=e,!(0<ve)){for(var t of Ce)pe(t);for(t of Se)pe(t);Se=[],Ce=[],Te={},S=!0}l(0,new fe(e))}function be(e){if(i)return j(1,0,e);xe(e)}var xe=e=>{if(m=e,i)throw be(e),`unwind`;ye(e)},Se=[],Ce=[],we=[],Te={},M=e=>{var t=e.ad;delete Te[t],Se.push(e),Ce.splice(Ce.indexOf(e),1),e.ad=0,Ar(t)};function N(){we.forEach(e=>e())}var Ee=e=>new Promise(n=>{e.onmessage=r=>{var i=r.data;if(r=i.bd,i.md&&i.md!=wr()){var a=Te[i.md];a?a.postMessage(i,i.ud):x(`Internal error! Worker sent a message "${r}" to target pthread ${i.md}, but that thread no longer exists!`)}else r===`checkMailbox`?qt():r===`spawnThread`?_e(i):r===`cleanupThread`?Wt(()=>{M(Te[i.Yd])}):r===`loaded`?(e.loaded=!0,n(e)):i.target===`setimmediate`?e.postMessage(i):r===`uncaughtException`?e.onerror(i.error):r===`callHandler`?t[i.Fd](...i.args):r&&x(`worker sent an unknown command ${r}`)},e.onerror=e=>{throw x(`worker sent an error! ${e.filename}:${e.lineno}: ${e.message}`),e};var r,i=[];for(r of[])t.propertyIsEnumerable(r)&&i.push(r);e.postMessage({bd:`load`,Hd:i,Zd:P,$d:p})});function De(){var e=new Worker((()=>{let e=URL;return self.location.href>`file:`&&self.location.href<`file;`?new e(`ort.all.bundle.min.mjs`,self.location.href):new URL(self.location.href)})(),{type:`module`,workerData:`em-pthread`,name:`em-pthread`});Se.push(e)}var P,Oe=(e,t)=>{ve=0,e=Hr(e,t),0<ve?m=e:jr(e)},ke=[],Ae=0;function je(e){var t=new Ie(e>>>=0);return(w(),E)[t.cd+12>>>0]==0&&(Pe(t,!0),Ae--),Fe(t,!1),ke.push(t),Br(e)}var Me=0,Ne=()=>{R(0,0);var e=ke.pop();Lr(e.od),Me=0};function Pe(e,t){t=+!!t,(w(),E)[e.cd+12>>>0]=t}function Fe(e,t){t=+!!t,(w(),E)[e.cd+13>>>0]=t}class Ie{constructor(e){this.od=e,this.cd=e-24}}var Le=e=>{var t=Me;if(!t)return Pr(0),0;var n=new Ie(t);(w(),k)[n.cd+16>>>2>>>0]=t;var r=(w(),k)[n.cd+4>>>2>>>0];if(!r)return Pr(0),t;for(var i of e){if(i===0||i===r)break;if(zr(i,r,n.cd+16))return Pr(i),t}return Pr(r),t};function Re(){return Le([])}function ze(e){return Le([e>>>0])}function Be(e,t,n,r){return Le([e>>>0,t>>>0,n>>>0,r>>>0])}var Ve=()=>{var e=ke.pop();e||A(`no exception to throw`);var t=e.od;throw(w(),E)[e.cd+13>>>0]==0&&(ke.push(e),Fe(e,!0),Pe(e,!1),Ae++),Rr(t),Me=t};function He(e,t,n){var r=new Ie(e>>>=0);throw t>>>=0,n>>>=0,(w(),k)[r.cd+16>>>2>>>0]=0,(w(),k)[r.cd+4>>>2>>>0]=t,(w(),k)[r.cd+8>>>2>>>0]=n,Rr(e),Ae++,Me=e}var F=()=>Ae;function Ue(e,t,n,r){return i?j(2,1,e,t,n,r):We(e,t,n,r)}function We(e,t,n,r){if(e>>>=0,t>>>=0,n>>>=0,r>>>=0,!globalThis.SharedArrayBuffer)return 6;var a=[];return i&&a.length===0?Ue(e,t,n,r):(e={Wd:n,ad:e,nd:r,ud:a},i?(e.bd=`spawnThread`,postMessage(e,a),0):_e(e))}function Ge(e){throw Me||=e>>>0,Me}var Ke=globalThis.TextDecoder&&new TextDecoder,qe=(e,t,n,r)=>{if(n=t+n,r)return n;for(;e[t]&&!(t>=n);)++t;return t},Je=(e,t=0,n,r)=>{if(16<(n=qe(e,t>>>=0,n,r))-t&&e.buffer&&Ke)return Ke.decode(e.buffer instanceof ArrayBuffer?e.subarray(t,n):e.slice(t,n));for(r=``;t<n;){var i=e[t++];if(128&i){var a=63&e[t++];if((224&i)==192)r+=String.fromCharCode((31&i)<<6|a);else{var o=63&e[t++];65536>(i=(240&i)==224?(15&i)<<12|a<<6|o:(7&i)<<18|a<<12|o<<6|63&e[t++])?r+=String.fromCharCode(i):(i-=65536,r+=String.fromCharCode(55296|i>>10,56320|1023&i))}}else r+=String.fromCharCode(i)}return r},Ye=(e,t,n)=>(e>>>=0)?Je((w(),D),e,t,n):``;function Xe(e,t,n){return i?j(3,1,e,t,n):0}function Ze(e,t){if(i)return j(4,1,e,t)}function Qe(e,t){if(i)return j(5,1,e,t)}function $e(e,t,n){if(i)return j(6,1,e,t,n)}function et(e,t,n){return i?j(7,1,e,t,n):0}function tt(e,t){if(i)return j(8,1,e,t)}function nt(e,t,n){if(i)return j(9,1,e,t,n)}function rt(e,t,n,r){if(i)return j(10,1,e,t,n,r)}function it(e,t,n,r){if(i)return j(11,1,e,t,n,r)}function at(e,t,n,r){if(i)return j(12,1,e,t,n,r)}function ot(e){if(i)return j(13,1,e)}function st(e,t){if(i)return j(14,1,e,t)}function ct(e,t,n){if(i)return j(15,1,e,t,n)}var lt=()=>A(``),ut=e=>{e>>>=0;for(var t=``;;){var n=(w(),D)[e++>>>0];if(!n)return t;t+=String.fromCharCode(n)}},dt={},ft={},pt={},mt=class extends Error{constructor(e){super(e),this.name=`BindingError`}};function ht(e,t,n={}){return(function(e,t,n={}){var r=t.name;if(!e)throw new mt(`type "${r}" must have a positive integer typeid pointer`);if(ft.hasOwnProperty(e)){if(n.Id)return;throw new mt(`Cannot register type '${r}' twice`)}ft[e]=t,delete pt[e],dt.hasOwnProperty(e)&&(t=dt[e],delete dt[e],t.forEach(e=>e()))})(e,t,n)}var gt=(e,t,n)=>{switch(t){case 1:return n?e=>(w(),E)[e>>>0]:e=>(w(),D)[e>>>0];case 2:return n?e=>(w(),ee)[e>>>1>>>0]:e=>(w(),te)[e>>>1>>>0];case 4:return n?e=>(w(),O)[e>>>2>>>0]:e=>(w(),k)[e>>>2>>>0];case 8:return n?e=>(w(),ie)[e>>>3>>>0]:e=>(w(),ae)[e>>>3>>>0];default:throw TypeError(`invalid integer width (${t}): ${e}`)}};function _t(e,t,n,r,i){e>>>=0,n>>>=0,t=ut(t>>>0);let a=e=>e;if(r=r===0n){let e=8*n;a=t=>BigInt.asUintN(e,t),i=a(i)}ht(e,{name:t,Zc:a,ed:(e,t)=>(typeof t==`number`&&(t=BigInt(t)),t),dd:gt(t,n,!r),gd:null})}function vt(e,t,n,r){ht(e>>>=0,{name:t=ut(t>>>0),Zc:function(e){return!!e},ed:function(e,t){return t?n:r},dd:function(e){return this.Zc((w(),D)[e>>>0])},gd:null})}var yt=[],bt=[0,1,,1,null,1,!0,1,!1,1];function xt(e){9<(e>>>=0)&&--bt[e+1]===0&&(bt[e]=void 0,yt.push(e))}var St=e=>{if(!e)throw new mt(`Cannot use deleted val. handle = ${e}`);return bt[e]},Ct=e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let t=yt.pop()||bt.length;return bt[t]=e,bt[t+1]=1,t}};function wt(e){return this.Zc((w(),k)[e>>>2>>>0])}var Tt={name:`emscripten::val`,Zc:e=>{var t=St(e);return xt(e),t},ed:(e,t)=>Ct(t),dd:wt,gd:null};function Et(e){return ht(e>>>0,Tt)}var Dt=(e,t)=>{switch(t){case 4:return function(e){return this.Zc((w(),ne)[e>>>2>>>0])};case 8:return function(e){return this.Zc((w(),re)[e>>>3>>>0])};default:throw TypeError(`invalid float width (${t}): ${e}`)}};function Ot(e,t,n){n>>>=0,ht(e>>>=0,{name:t=ut(t>>>0),Zc:e=>e,ed:(e,t)=>t,dd:Dt(t,n),gd:null})}function kt(e,t,n,r,i){e>>>=0,n>>>=0,t=ut(t>>>0);let a=e=>e;if(r===0){var o=32-8*n;a=e=>e<<o>>>o,i=a(i)}ht(e,{name:t,Zc:a,ed:(e,t)=>t,dd:gt(t,n,r!==0),gd:null})}function At(e,t,n){function r(e){var t=(w(),k)[e>>>2>>>0];return e=(w(),k)[e+4>>>2>>>0],new i((w(),E).buffer,e,t)}var i=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][t];ht(e>>>=0,{name:n=ut(n>>>0),Zc:r,dd:r},{Id:!0})}var jt=(e,t,n)=>{var r=(w(),D);if(t>>>=0,0<n){var i=t;n=t+n-1;for(var a=0;a<e.length;++a){var o=e.codePointAt(a);if(127>=o){if(t>=n)break;r[t++>>>0]=o}else if(2047>=o){if(t+1>=n)break;r[t++>>>0]=192|o>>6,r[t++>>>0]=128|63&o}else if(65535>=o){if(t+2>=n)break;r[t++>>>0]=224|o>>12,r[t++>>>0]=128|o>>6&63,r[t++>>>0]=128|63&o}else{if(t+3>=n)break;r[t++>>>0]=240|o>>18,r[t++>>>0]=128|o>>12&63,r[t++>>>0]=128|o>>6&63,r[t++>>>0]=128|63&o,a++}}r[t>>>0]=0,e=t-i}else e=0;return e},Mt=e=>{for(var t=0,n=0;n<e.length;++n){var r=e.charCodeAt(n);127>=r?t++:2047>=r?t+=2:55296<=r&&57343>=r?(t+=4,++n):t+=3}return t};function Nt(e,t){ht(e>>>=0,{name:t=ut(t>>>0),Zc(e){var t=(w(),k)[e>>>2>>>0];return t=Ye(e+4,t,!0),Tr(e),t},ed(e,t){t instanceof ArrayBuffer&&(t=new Uint8Array(t));var n=typeof t==`string`;if(!(n||ArrayBuffer.isView(t)&&t.BYTES_PER_ELEMENT==1))throw new mt(`Cannot pass non-string to std::string`);var r=n?Mt(t):t.length,i=Er(4+r+1),a=i+4;return(w(),k)[i>>>2>>>0]=r,n?jt(t,a,r+1):(w(),D).set(t,a>>>0),e!==null&&e.push(Tr,i),i},dd:wt,gd(e){Tr(e)}})}var Pt=globalThis.TextDecoder?new TextDecoder(`utf-16le`):void 0,Ft=(e,t,n)=>{if(e>>>=1,16<(t=qe((w(),te),e,t/2,n))-e&&Pt)return Pt.decode((w(),te).slice(e,t));for(n=``;e<t;++e){var r=(w(),te)[e>>>0];n+=String.fromCharCode(r)}return n},It=(e,t,n)=>{if(n??=2147483647,2>n)return 0;var r=t;n=(n-=2)<2*e.length?n/2:e.length;for(var i=0;i<n;++i){var a=e.charCodeAt(i);(w(),ee)[t>>>1>>>0]=a,t+=2}return(w(),ee)[t>>>1>>>0]=0,t-r},Lt=e=>2*e.length,Rt=(e,t,n)=>{var r=``;e>>>=2;for(var i=0;!(i>=t/4);i++){var a=(w(),k)[e+i>>>0];if(!a&&!n)break;r+=String.fromCodePoint(a)}return r},zt=(e,t,n)=>{if(t>>>=0,n??=2147483647,4>n)return 0;var r=t;n=r+n-4;for(var i=0;i<e.length;++i){var a=e.codePointAt(i);if(65535<a&&i++,(w(),O)[t>>>2>>>0]=a,(t+=4)+4>n)break}return(w(),O)[t>>>2>>>0]=0,t-r},Bt=e=>{for(var t=0,n=0;n<e.length;++n)65535<e.codePointAt(n)&&n++,t+=4;return t};function Vt(e,t,n){if(e>>>=0,t>>>=0,n=ut(n>>>=0),t===2)var r=Ft,i=It,a=Lt;else r=Rt,i=zt,a=Bt;ht(e,{name:n,Zc:e=>{var n=(w(),k)[e>>>2>>>0];return n=r(e+4,n*t,!0),Tr(e),n},ed:(e,r)=>{if(typeof r!=`string`)throw new mt(`Cannot pass non-string to C++ string type ${n}`);var o=a(r),s=Er(4+o+t);return(w(),k)[s>>>2>>>0]=o/t,i(r,s+4,o+t),e!==null&&e.push(Tr,s),s},dd:wt,gd(e){Tr(e)}})}function Ht(e,t){ht(e>>>=0,{Kd:!0,name:t=ut(t>>>0),Zc:()=>{},ed:()=>{}})}function Ut(e){Dr(e>>>0,!r,1,!n,131072,!1),N()}var Wt=e=>{if(!S)try{if(e(),!(0<ve))try{i?wr()&&jr(m):xe(m)}catch(e){e instanceof fe||e==`unwind`||l(0,e)}}catch(e){e instanceof fe||e==`unwind`||l(0,e)}},Gt=!Atomics.waitAsync||globalThis.navigator?.userAgent&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function Kt(e){e>>>=0,Gt||(Atomics.waitAsync((w(),O),e>>>2,e).value.then(qt),e+=128,Atomics.store((w(),O),e>>>2,1))}var qt=()=>Wt(()=>{var e=wr();e&&(Kt(e),Nr())});function Jt(e,t){(e>>>=0)==t>>>0?setTimeout(qt):i?postMessage({md:e,bd:`checkMailbox`}):(e=Te[e])&&e.postMessage({bd:`checkMailbox`})}var Yt=[];function Xt(e,t,n,r,i){for(t>>>=0,i>>>=0,Yt.length=0,n=i>>>3,r=i+r>>>3;n<r;){var a=(w(),ie)[n++>>>0]?(w(),ie)[n++>>>0]:(w(),re)[n++>>>0];Yt.push(a)}return(t?ki[t]:Oi[e])(...Yt)}var Zt=()=>{ve=0};function Qt(e){e>>>=0,i?postMessage({bd:`cleanupThread`,Yd:e}):M(Te[e])}function $t(e){}var en=e=>{try{e()}catch(e){A(e)}};function tn(e){var t=(...t)=>{an.push(e);try{return e(...t)}finally{S||(an.pop(),nn&&I===1&&an.length===0&&(I=0,ve+=1,en(wi),typeof Fibers<`u`&&Fibers.ne()))}};return cn.set(e,t),t}var I=0,nn=null,rn=0,an=[],on=/* @__PURE__ */ new Map,sn=/* @__PURE__ */ new Map,cn=/* @__PURE__ */ new Map,ln=0,un=null,dn=[],fn=e=>(function(e){if(!S){if(I===0){var t=!1,n=!1;e((e=0)=>{if(!S&&(rn=e,t=!0,n)){I=2,en(()=>Ti(nn)),typeof MainLoop<`u`&&MainLoop.Ed&&MainLoop.resume(),e=!1;try{var r=(function(){var e=(w(),O)[nn+8>>>2>>>0];return e=sn.get(e),e=cn.get(e),--ve,e()})()}catch(t){r=t,e=!0}var i=!1;if(!nn){var a=un;a&&(un=null,(e?a.reject:a.resolve)(r),i=!0)}if(e&&!i)throw r}}),n=!0,t||(I=1,nn=(function(){var e=Er(65548),t=e+12;if((w(),k)[e>>>2>>>0]=t,(w(),k)[e+4>>>2>>>0]=t+65536,t=an[0],!on.has(t)){var n=ln++;on.set(t,n),sn.set(n,t)}return t=on.get(t),(w(),O)[e+8>>>2>>>0]=t,e})(),typeof MainLoop<`u`&&MainLoop.Ed&&MainLoop.pause(),en(()=>Ci(nn)))}else I===2?(I=0,en(Ei),Tr(nn),nn=null,dn.forEach(Wt)):A(`invalid state: ${I}`);return rn}})(t=>{e().then(t)});function pn(e){return e>>>=0,fn(async()=>Ct(await St(e)))}var mn=[],hn=e=>{var t=mn.length;return mn.push(e),t},gn=(e,t)=>{for(var n=Array(e),r=0;r<e;++r){var i=r,a=(w(),k)[t+4*r>>>2>>>0],o=ft[a];if(o===void 0)throw e=`parameter ${r}`,a=Sr(a),t=ut(a),Tr(a),new mt(`${e} has unknown type ${t}`);n[i]=o}return n},_n=(e,t,n)=>{var r=[];return e=e(r,n),r.length&&((w(),k)[t>>>2>>>0]=Ct(r)),e},vn={},yn=e=>{var t=vn[e];return t===void 0?ut(e):t};function bn(e,t,n){var[r,...i]=gn(e,t>>>0);t=r.ed.bind(r);var a=i.map(e=>e.dd.bind(e));e--;var o={toValue:St};switch(e=a.map((e,t)=>{var n=`argFromPtr${t}`;return o[n]=e,`${n}(args${t?`+`+8*t:``})`}),n){case 0:var s=`toValue(handle)`;break;case 2:s=`new (toValue(handle))`;break;case 3:s=``;break;case 1:o.getStringOrSymbol=yn,s=`toValue(handle)[getStringOrSymbol(methodName)]`}return s+=`(${e})`,r.Kd||(o.toReturnWire=t,o.emval_returnValue=_n,s=`return emval_returnValue(toReturnWire, destructorsRef, ${s})`),s=`return function (handle, methodName, destructorsRef, args) {
  ${s}
  }`,n=Function(Object.keys(o),s)(...Object.values(o)),s=`methodCaller<(${i.map(e=>e.name)}) => ${r.name}>`,hn(Object.defineProperty(n,"name",{value:s}))}function xn(e,t){return t>>>=0,(e=St(e>>>0))==St(t)}function Sn(e){return(e>>>=0)?(e=yn(e),Ct(globalThis[e])):Ct(globalThis)}function L(e){return e=yn(e>>>0),Ct(t[e])}function Cn(e,t){return t>>>=0,e=St(e>>>0),t=St(t),Ct(e[t])}function wn(e){9<(e>>>=0)&&(bt[e+1]+=1)}function Tn(e,t,n,r,i){return mn[e>>>0](t>>>0,n>>>0,r>>>0,i>>>0)}function En(e,t,n,r,i){return Tn(e>>>0,t>>>0,n>>>0,r>>>0,i>>>0)}function Dn(){return Ct([])}function On(e){e=St(e>>>0);for(var t=Array(e.length),n=0;n<e.length;n++)t[n]=e[n];return Ct(t)}function kn(e){return Ct(yn(e>>>0))}function An(){return Ct({})}function jn(e){for(var t=St(e>>>=0);t.length;){var n=t.pop();t.pop()(n)}xt(e)}function Mn(e,t,n){t>>>=0,n>>>=0,e=St(e>>>0),t=St(t),n=St(n),e[t]=n}function Nn(e,t){e=-9007199254740992>e||9007199254740992<e?NaN:Number(e),t>>>=0,e=/* @__PURE__ */ new Date(1e3*e),(w(),O)[t>>>2>>>0]=e.getUTCSeconds(),(w(),O)[t+4>>>2>>>0]=e.getUTCMinutes(),(w(),O)[t+8>>>2>>>0]=e.getUTCHours(),(w(),O)[t+12>>>2>>>0]=e.getUTCDate(),(w(),O)[t+16>>>2>>>0]=e.getUTCMonth(),(w(),O)[t+20>>>2>>>0]=e.getUTCFullYear()-1900,(w(),O)[t+24>>>2>>>0]=e.getUTCDay(),e=(e.getTime()-Date.UTC(e.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(w(),O)[t+28>>>2>>>0]=e}var Pn=e=>e%4==0&&(e%100!=0||e%400==0),Fn=[0,31,60,91,121,152,182,213,244,274,305,335],In=[0,31,59,90,120,151,181,212,243,273,304,334];function Ln(e,t){e=-9007199254740992>e||9007199254740992<e?NaN:Number(e),t>>>=0,e=/* @__PURE__ */ new Date(1e3*e),(w(),O)[t>>>2>>>0]=e.getSeconds(),(w(),O)[t+4>>>2>>>0]=e.getMinutes(),(w(),O)[t+8>>>2>>>0]=e.getHours(),(w(),O)[t+12>>>2>>>0]=e.getDate(),(w(),O)[t+16>>>2>>>0]=e.getMonth(),(w(),O)[t+20>>>2>>>0]=e.getFullYear()-1900,(w(),O)[t+24>>>2>>>0]=e.getDay();var n=(Pn(e.getFullYear())?Fn:In)[e.getMonth()]+e.getDate()-1|0;(w(),O)[t+28>>>2>>>0]=n,(w(),O)[t+36>>>2>>>0]=-60*e.getTimezoneOffset(),n=new Date(e.getFullYear(),6,1).getTimezoneOffset();var r=new Date(e.getFullYear(),0,1).getTimezoneOffset();e=0|(n!=r&&e.getTimezoneOffset()==Math.min(r,n)),(w(),O)[t+32>>>2>>>0]=e}function Rn(e){e>>>=0;var t=new Date((w(),O)[e+20>>>2>>>0]+1900,(w(),O)[e+16>>>2>>>0],(w(),O)[e+12>>>2>>>0],(w(),O)[e+8>>>2>>>0],(w(),O)[e+4>>>2>>>0],(w(),O)[e>>>2>>>0],0),n=(w(),O)[e+32>>>2>>>0],r=t.getTimezoneOffset(),i=new Date(t.getFullYear(),6,1).getTimezoneOffset(),a=new Date(t.getFullYear(),0,1).getTimezoneOffset(),o=Math.min(a,i);return 0>n?(w(),O)[e+32>>>2>>>0]=+(i!=a&&o==r):0<n!=(o==r)&&(i=Math.max(a,i),t.setTime(t.getTime()+6e4*((0<n?o:i)-r))),(w(),O)[e+24>>>2>>>0]=t.getDay(),n=(Pn(t.getFullYear())?Fn:In)[t.getMonth()]+t.getDate()-1|0,(w(),O)[e+28>>>2>>>0]=n,(w(),O)[e>>>2>>>0]=t.getSeconds(),(w(),O)[e+4>>>2>>>0]=t.getMinutes(),(w(),O)[e+8>>>2>>>0]=t.getHours(),(w(),O)[e+12>>>2>>>0]=t.getDate(),(w(),O)[e+16>>>2>>>0]=t.getMonth(),(w(),O)[e+20>>>2>>>0]=t.getYear(),e=t.getTime(),BigInt(isNaN(e)?-1:e/1e3)}function zn(e,t,n,r,a,o,s){return i?j(16,1,e,t,n,r,a,o,s):-52}function Bn(e,t,n,r,a,o){if(i)return j(17,1,e,t,n,r,a,o)}var Vn={},Hn=()=>performance.timeOrigin+performance.now();function Un(e,t){return i?j(18,1,e,t):(Vn[e]&&(clearTimeout(Vn[e].id),delete Vn[e]),t&&(Vn[e]={id:setTimeout(()=>{delete Vn[e],Wt(()=>Mr(e,performance.timeOrigin+performance.now()))},t),me:t}),0)}function Wn(e,t,n,r){e>>>=0,t>>>=0,n>>>=0,r>>>=0;var i=(/* @__PURE__ */ new Date()).getFullYear(),a=new Date(i,0,1).getTimezoneOffset();i=new Date(i,6,1).getTimezoneOffset();var o=Math.max(a,i);(w(),k)[e>>>2>>>0]=60*o,(w(),O)[t>>>2>>>0]=+(a!=i),e=(t=e=>{var t=Math.abs(e);return`UTC${0<=e?`-`:`+`}${String(Math.floor(t/60)).padStart(2,`0`)}${String(t%60).padStart(2,`0`)}`})(a),t=t(i),i<a?(jt(e,n,17),jt(t,r,17)):(jt(e,r,17),jt(t,n,17))}var Gn=()=>Date.now(),Kn=1;function qn(e,t,n){if(n>>>=0,!(0<=e&&3>=e))return 28;if(e===0)e=Date.now();else{if(!Kn)return 52;e=performance.timeOrigin+performance.now()}return e=Math.round(1e6*e),(w(),ie)[n>>>3>>>0]=BigInt(e),0}var Jn=[],Yn=(e,t)=>{Jn.length=0;for(var n;n=(w(),D)[e++>>>0];){var r=n!=105;t+=(r&=n!=112)&&t%8?4:0,Jn.push(n==112?(w(),k)[t>>>2>>>0]:n==106?(w(),ie)[t>>>3>>>0]:n==105?(w(),O)[t>>>2>>>0]:(w(),re)[t>>>3>>>0]),t+=r?8:4}return Jn};function Xn(e,t,n){return e>>>=0,t=Yn(t>>>0,n>>>0),ki[e](...t)}function Zn(e,t,n){return e>>>=0,t=Yn(t>>>0,n>>>0),ki[e](...t)}var Qn=()=>{};function $n(e,t){return x(Ye(e>>>0,t>>>0))}var er=()=>{throw ve+=1,`unwind`};function tr(){return 4294901760}var nr=()=>navigator.hardwareConcurrency,rr={},ir=e=>{var t;return(t=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(e))?+t[1]:(t=/:(\d+):\d+(?:\)|$)/.exec(e))?2147483648|t[1]:0},ar=e=>{for(var t of e)(e=ir(t))&&(rr[e]=t)};function or(){var e=Error().stack.toString().split(`
`);return e[0]==`Error`&&e.shift(),ar(e),rr.sd=ir(e[3]),rr.Ud=e,rr.sd}function sr(e){if(!(e=rr[e>>>0]))return 0;var t;if(t=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(e))e=t[1];else if(t=/^\s+at (.*) \(.*\)$/.exec(e))e=t[1];else{if(!(t=/^(.+?)@/.exec(e)))return 0;e=t[1]}Tr(sr.td??0),t=Mt(e)+1;var n=Er(t);return n&&jt(e,n,t),sr.td=n,sr.td}function cr(e){e>>>=0;var t=(w(),D).length;if(e<=t||4294901760<e)return!1;for(var n=1;4>=n;n*=2){var r=t*(1+.2/n);r=Math.min(r,e+100663296);e:{r=(Math.min(4294901760,65536*Math.ceil(Math.max(e,r)/65536))-P.buffer.byteLength+65535)/65536|0;try{P.grow(r),ce();var i=1;break e}catch{}i=void 0}if(i)return!0}return!1}function lr(e,t,n){if(e>>>=0,t>>>=0,rr.sd==e)var r=rr.Ud;else(r=Error().stack.toString().split(`
`))[0]==`Error`&&r.shift(),ar(r);for(var i=3;r[i]&&ir(r[i])!=e;)++i;for(e=0;e<n&&r[e+i];++e)(w(),O)[t+4*e>>>2>>>0]=ir(r[e+i]);return e}var ur,dr={},fr=()=>{if(!ur){var e,t={USER:`web_user`,LOGNAME:`web_user`,PATH:`/`,PWD:`/`,HOME:`/home/web_user`,LANG:(globalThis.navigator?.language??`C`).replace(`-`,`_`)+`.UTF-8`,_:`./this.program`};for(e in dr)dr[e]===void 0?delete t[e]:t[e]=dr[e];var n=[];for(e in t)n.push(`${e}=${t[e]}`);ur=n}return ur};function pr(e,t){if(i)return j(19,1,e,t);e>>>=0,t>>>=0;var n,r=0,a=0;for(n of fr()){var o=t+r;(w(),k)[e+a>>>2>>>0]=o,r+=jt(n,o,1/0)+1,a+=4}return 0}function mr(e,t){if(i)return j(20,1,e,t);e>>>=0,t>>>=0;var n=fr();for(var r of((w(),k)[e>>>2>>>0]=n.length,e=0,n))e+=Mt(r)+1;return(w(),k)[t>>>2>>>0]=e,0}function hr(e){return i?j(21,1,e):52}function gr(e,t,n,r,a){return i?j(22,1,e,t,n,r,a):52}function _r(e,t,n,r){return i?j(23,1,e,t,n,r):52}function vr(e,t,n,r){return i?j(24,1,e,t,n,r):70}var yr=[null,[],[]];function br(e,t,n,r){if(i)return j(25,1,e,t,n,r);t>>>=0,n>>>=0,r>>>=0;for(var a=0,o=0;o<n;o++){var s=(w(),k)[t>>>2>>>0],c=(w(),k)[t+4>>>2>>>0];t+=8;for(var l=0;l<c;l++){var u=e,d=(w(),D)[s+l>>>0],f=yr[u];d===0||d===10?((u===1?b:x)(Je(f)),f.length=0):f.push(d)}a+=c}return(w(),k)[r>>>2>>>0]=a,0}function xr(e){return e>>>0}i||(function(){for(var e=t.numThreads-1;e--;)De();me.push(async()=>{var e=(async function(){if(!i)return Promise.all(Se.map(Ee))})();he++,await e,--he==0&&ge&&(e=ge,ge=null,e())})})(),i||(P=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),ce()),t.wasmBinary&&(f=t.wasmBinary),t.stackSave=()=>B(),t.stackRestore=e=>z(e),t.stackAlloc=e=>Ir(e),t.setValue=function(e,t,n=`i8`){switch(n.endsWith(`*`)&&(n=`*`),n){case`i1`:case`i8`:(w(),E)[e>>>0]=t;break;case`i16`:(w(),ee)[e>>>1>>>0]=t;break;case`i32`:(w(),O)[e>>>2>>>0]=t;break;case`i64`:(w(),ie)[e>>>3>>>0]=BigInt(t);break;case`float`:(w(),ne)[e>>>2>>>0]=t;break;case`double`:(w(),re)[e>>>3>>>0]=t;break;case`*`:(w(),k)[e>>>2>>>0]=t;break;default:A(`invalid type for setValue: ${n}`)}},t.getValue=function(e,t=`i8`){switch(t.endsWith(`*`)&&(t=`*`),t){case`i1`:case`i8`:return(w(),E)[e>>>0];case`i16`:return(w(),ee)[e>>>1>>>0];case`i32`:return(w(),O)[e>>>2>>>0];case`i64`:return(w(),ie)[e>>>3>>>0];case`float`:return(w(),ne)[e>>>2>>>0];case`double`:return(w(),re)[e>>>3>>>0];case`*`:return(w(),k)[e>>>2>>>0];default:A(`invalid type for getValue: ${t}`)}},t.UTF8ToString=Ye,t.stringToUTF8=jt,t.lengthBytesUTF8=Mt;var Sr,Cr,wr,Tr,Er,Dr,Or,kr,Ar,jr,Mr,Nr,R,Pr,Fr,z,Ir,B,Lr,Rr,zr,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr,V,Xr,Zr,Qr,$r,ei,ti,ni,ri,ii,ai,oi,si,H,ci,li,U,ui,di,fi,pi,mi,hi,gi,_i,vi,yi,bi,xi,Si,Ci,wi,Ti,Ei,Di,Oi=[ye,be,Ue,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,zn,Bn,Un,pr,mr,hr,gr,_r,vr,br],ki={1124124:(e,n,r,i,a)=>{if(t===void 0||!t.jd)return 1;if((e=Ye(Number(e>>>0))).startsWith(`./`)&&(e=e.substring(2)),!(e=t.jd.get(e)))return 2;if(n=Number(n>>>0),r=Number(r>>>0),i=Number(i>>>0),n+r>e.byteLength)return 3;try{let o=e.subarray(n,n+r);switch(a){case 0:(w(),D).set(o,i>>>0);break;case 1:t.ae?t.ae(i,o):t.Td(i,o);break;default:return 4}return 0}catch{return 4}},1124948:()=>typeof navigator<`u`&&navigator.de?1:0,1125020:(e,n,r)=>{t.Dd(e,(w(),D).subarray(n>>>0,n+r>>>0))},1125084:()=>t.ce(),1125126:e=>{t.Cd(e)},1125163:()=>{t.Md()},1125194:()=>{t.Nd()},1125223:()=>{t.Rd()},1125248:e=>t.Ld(e),1125281:e=>t.Pd(e),1125313:(e,n,r)=>{t.rd(Number(e),Number(n),Number(r),!0)},1125376:(e,n,r)=>{t.rd(Number(e),Number(n),Number(r))},1125433:()=>typeof wasmOffsetConverter<`u`,1125490:e=>{t.ic(`Abs`,e,void 0)},1125541:e=>{t.ic(`Neg`,e,void 0)},1125592:e=>{t.ic(`Floor`,e,void 0)},1125645:e=>{t.ic(`Ceil`,e,void 0)},1125697:e=>{t.ic(`Reciprocal`,e,void 0)},1125755:e=>{t.ic(`Sqrt`,e,void 0)},1125807:e=>{t.ic(`Exp`,e,void 0)},1125858:e=>{t.ic(`Erf`,e,void 0)},1125909:e=>{t.ic(`Sigmoid`,e,void 0)},1125964:(e,n,r)=>{t.ic(`HardSigmoid`,e,{alpha:n,beta:r})},1126043:e=>{t.ic(`HardSwish`,e,void 0)},1126100:e=>{t.ic(`Log`,e,void 0)},1126151:e=>{t.ic(`Sin`,e,void 0)},1126202:e=>{t.ic(`Cos`,e,void 0)},1126253:e=>{t.ic(`Tan`,e,void 0)},1126304:e=>{t.ic(`Asin`,e,void 0)},1126356:e=>{t.ic(`Acos`,e,void 0)},1126408:e=>{t.ic(`Atan`,e,void 0)},1126460:e=>{t.ic(`Sinh`,e,void 0)},1126512:e=>{t.ic(`Cosh`,e,void 0)},1126564:e=>{t.ic(`Asinh`,e,void 0)},1126617:e=>{t.ic(`Acosh`,e,void 0)},1126670:e=>{t.ic(`Atanh`,e,void 0)},1126723:e=>{t.ic(`Tanh`,e,void 0)},1126775:e=>{t.ic(`Not`,e,void 0)},1126826:(e,n,r)=>{t.ic(`Clip`,e,{min:n,max:r})},1126895:e=>{t.ic(`Clip`,e,void 0)},1126947:(e,n)=>{t.ic(`Elu`,e,{alpha:n})},1127005:e=>{t.ic(`Gelu`,e,void 0)},1127057:e=>{t.ic(`Relu`,e,void 0)},1127109:(e,n)=>{t.ic(`LeakyRelu`,e,{alpha:n})},1127173:(e,n)=>{t.ic(`ThresholdedRelu`,e,{alpha:n})},1127243:(e,n)=>{t.ic(`Cast`,e,{to:n})},1127301:e=>{t.ic(`Add`,e,void 0)},1127352:e=>{t.ic(`Sub`,e,void 0)},1127403:e=>{t.ic(`Mul`,e,void 0)},1127454:e=>{t.ic(`Div`,e,void 0)},1127505:e=>{t.ic(`Pow`,e,void 0)},1127556:e=>{t.ic(`Equal`,e,void 0)},1127609:e=>{t.ic(`Greater`,e,void 0)},1127664:e=>{t.ic(`GreaterOrEqual`,e,void 0)},1127726:e=>{t.ic(`Less`,e,void 0)},1127778:e=>{t.ic(`LessOrEqual`,e,void 0)},1127837:(e,n,r,i,a)=>{t.ic(`ReduceMean`,e,{keepDims:!!n,noopWithEmptyAxes:!!r,axes:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[]})},1128012:(e,n,r,i,a)=>{t.ic(`ReduceMax`,e,{keepDims:!!n,noopWithEmptyAxes:!!r,axes:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[]})},1128186:(e,n,r,i,a)=>{t.ic(`ReduceMin`,e,{keepDims:!!n,noopWithEmptyAxes:!!r,axes:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[]})},1128360:(e,n,r,i,a)=>{t.ic(`ReduceProd`,e,{keepDims:!!n,noopWithEmptyAxes:!!r,axes:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[]})},1128535:(e,n,r,i,a)=>{t.ic(`ReduceSum`,e,{keepDims:!!n,noopWithEmptyAxes:!!r,axes:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[]})},1128709:(e,n,r,i,a)=>{t.ic(`ReduceL1`,e,{keepDims:!!n,noopWithEmptyAxes:!!r,axes:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[]})},1128882:(e,n,r,i,a)=>{t.ic(`ReduceL2`,e,{keepDims:!!n,noopWithEmptyAxes:!!r,axes:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[]})},1129055:(e,n,r,i,a)=>{t.ic(`ReduceLogSum`,e,{keepDims:!!n,noopWithEmptyAxes:!!r,axes:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[]})},1129232:(e,n,r,i,a)=>{t.ic(`ReduceSumSquare`,e,{keepDims:!!n,noopWithEmptyAxes:!!r,axes:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[]})},1129412:(e,n,r,i,a)=>{t.ic(`ReduceLogSumExp`,e,{keepDims:!!n,noopWithEmptyAxes:!!r,axes:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[]})},1129592:e=>{t.ic(`Where`,e,void 0)},1129645:(e,n,r)=>{t.ic(`Transpose`,e,{perm:n?Array.from((w(),O).subarray(Number(n)>>>0,Number(r)>>>0)):[]})},1129769:(e,n,r,i)=>{t.ic(`DepthToSpace`,e,{blocksize:n,mode:Ye(r),format:i?`NHWC`:`NCHW`})},1129902:(e,n,r,i)=>{t.ic(`DepthToSpace`,e,{blocksize:n,mode:Ye(r),format:i?`NHWC`:`NCHW`})},1130035:(e,n,r,i)=>{t.ic(`DFT`,e,{axis:n,inverse:r,onesided:i})},1130127:(e,n,r,i,a,o,s,c,l,u,d,f,p,m,h)=>{t.ic(`ConvTranspose`,e,{format:l?`NHWC`:`NCHW`,autoPad:n,dilations:[r],group:i,kernelShape:[a],pads:[o,s],strides:[c],wIsConst:()=>!!(w(),E)[u>>>0],outputPadding:d?Array.from((w(),O).subarray(Number(d)>>>0,Number(f)>>>0)):[],outputShape:p?Array.from((w(),O).subarray(Number(p)>>>0,Number(m)>>>0)):[],activation:Ye(h)})},1130560:(e,n,r,i,a,o,s,c,l,u,d,f,p,m)=>{t.ic(`ConvTranspose`,e,{format:c?`NHWC`:`NCHW`,autoPad:n,dilations:Array.from((w(),O).subarray(Number(r)>>>0,(Number(r)>>>0)+2>>>0)),group:i,kernelShape:Array.from((w(),O).subarray(Number(a)>>>0,(Number(a)>>>0)+2>>>0)),pads:Array.from((w(),O).subarray(Number(o)>>>0,(Number(o)>>>0)+4>>>0)),strides:Array.from((w(),O).subarray(Number(s)>>>0,(Number(s)>>>0)+2>>>0)),wIsConst:()=>!!(w(),E)[l>>>0],outputPadding:u?Array.from((w(),O).subarray(Number(u)>>>0,Number(d)>>>0)):[],outputShape:f?Array.from((w(),O).subarray(Number(f)>>>0,Number(p)>>>0)):[],activation:Ye(m)})},1131221:(e,n,r,i,a,o,s,c,l,u,d,f,p,m,h)=>{t.ic(`ConvTranspose`,e,{format:l?`NHWC`:`NCHW`,autoPad:n,dilations:[r],group:i,kernelShape:[a],pads:[o,s],strides:[c],wIsConst:()=>!!(w(),E)[u>>>0],outputPadding:d?Array.from((w(),O).subarray(Number(d)>>>0,Number(f)>>>0)):[],outputShape:p?Array.from((w(),O).subarray(Number(p)>>>0,Number(m)>>>0)):[],activation:Ye(h)})},1131654:(e,n,r,i,a,o,s,c,l,u,d,f,p,m)=>{t.ic(`ConvTranspose`,e,{format:c?`NHWC`:`NCHW`,autoPad:n,dilations:Array.from((w(),O).subarray(Number(r)>>>0,(Number(r)>>>0)+2>>>0)),group:i,kernelShape:Array.from((w(),O).subarray(Number(a)>>>0,(Number(a)>>>0)+2>>>0)),pads:Array.from((w(),O).subarray(Number(o)>>>0,(Number(o)>>>0)+4>>>0)),strides:Array.from((w(),O).subarray(Number(s)>>>0,(Number(s)>>>0)+2>>>0)),wIsConst:()=>!!(w(),E)[l>>>0],outputPadding:u?Array.from((w(),O).subarray(Number(u)>>>0,Number(d)>>>0)):[],outputShape:f?Array.from((w(),O).subarray(Number(f)>>>0,Number(p)>>>0)):[],activation:Ye(m)})},1132315:(e,n)=>{t.ic(`GlobalAveragePool`,e,{format:n?`NHWC`:`NCHW`})},1132406:(e,n,r,i,a,o,s,c,l,u,d,f,p,m)=>{t.ic(`AveragePool`,e,{format:m?`NHWC`:`NCHW`,auto_pad:n,ceil_mode:r,count_include_pad:i,storage_order:a,dilations:o?Array.from((w(),O).subarray(Number(o)>>>0,Number(s)>>>0)):[],kernel_shape:c?Array.from((w(),O).subarray(Number(c)>>>0,Number(l)>>>0)):[],pads:u?Array.from((w(),O).subarray(Number(u)>>>0,Number(d)>>>0)):[],strides:f?Array.from((w(),O).subarray(Number(f)>>>0,Number(p)>>>0)):[]})},1132885:(e,n)=>{t.ic(`GlobalAveragePool`,e,{format:n?`NHWC`:`NCHW`})},1132976:(e,n,r,i,a,o,s,c,l,u,d,f,p,m)=>{t.ic(`AveragePool`,e,{format:m?`NHWC`:`NCHW`,auto_pad:n,ceil_mode:r,count_include_pad:i,storage_order:a,dilations:o?Array.from((w(),O).subarray(Number(o)>>>0,Number(s)>>>0)):[],kernel_shape:c?Array.from((w(),O).subarray(Number(c)>>>0,Number(l)>>>0)):[],pads:u?Array.from((w(),O).subarray(Number(u)>>>0,Number(d)>>>0)):[],strides:f?Array.from((w(),O).subarray(Number(f)>>>0,Number(p)>>>0)):[]})},1133455:(e,n)=>{t.ic(`GlobalMaxPool`,e,{format:n?`NHWC`:`NCHW`})},1133542:(e,n,r,i,a,o,s,c,l,u,d,f,p,m)=>{t.ic(`MaxPool`,e,{format:m?`NHWC`:`NCHW`,auto_pad:n,ceil_mode:r,count_include_pad:i,storage_order:a,dilations:o?Array.from((w(),O).subarray(Number(o)>>>0,Number(s)>>>0)):[],kernel_shape:c?Array.from((w(),O).subarray(Number(c)>>>0,Number(l)>>>0)):[],pads:u?Array.from((w(),O).subarray(Number(u)>>>0,Number(d)>>>0)):[],strides:f?Array.from((w(),O).subarray(Number(f)>>>0,Number(p)>>>0)):[]})},1134017:(e,n)=>{t.ic(`GlobalMaxPool`,e,{format:n?`NHWC`:`NCHW`})},1134104:(e,n,r,i,a,o,s,c,l,u,d,f,p,m)=>{t.ic(`MaxPool`,e,{format:m?`NHWC`:`NCHW`,auto_pad:n,ceil_mode:r,count_include_pad:i,storage_order:a,dilations:o?Array.from((w(),O).subarray(Number(o)>>>0,Number(s)>>>0)):[],kernel_shape:c?Array.from((w(),O).subarray(Number(c)>>>0,Number(l)>>>0)):[],pads:u?Array.from((w(),O).subarray(Number(u)>>>0,Number(d)>>>0)):[],strides:f?Array.from((w(),O).subarray(Number(f)>>>0,Number(p)>>>0)):[]})},1134579:(e,n,r,i,a)=>{t.ic(`Gemm`,e,{alpha:n,beta:r,transA:i,transB:a})},1134683:e=>{t.ic(`MatMul`,e,void 0)},1134737:(e,n,r,i)=>{t.ic(`ArgMax`,e,{keepDims:!!n,selectLastIndex:!!r,axis:i})},1134845:(e,n,r,i)=>{t.ic(`ArgMin`,e,{keepDims:!!n,selectLastIndex:!!r,axis:i})},1134953:(e,n)=>{t.ic(`Softmax`,e,{axis:n})},1135016:(e,n)=>{t.ic(`Concat`,e,{axis:n})},1135076:(e,n,r,i,a)=>{t.ic(`Split`,e,{axis:n,numOutputs:r,splitSizes:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[]})},1135232:e=>{t.ic(`Expand`,e,void 0)},1135286:(e,n)=>{t.ic(`Gather`,e,{axis:Number(n)})},1135357:(e,n)=>{t.ic(`GatherElements`,e,{axis:Number(n)})},1135436:(e,n)=>{t.ic(`GatherND`,e,{batch_dims:Number(n)})},1135515:(e,n,r,i,a,o,s,c,l,u,d)=>{t.ic(`Resize`,e,{antialias:n,axes:r?Array.from((w(),O).subarray(Number(r)>>>0,Number(i)>>>0)):[],coordinateTransformMode:Ye(a),cubicCoeffA:o,excludeOutside:s,extrapolationValue:c,keepAspectRatioPolicy:Ye(l),mode:Ye(u),nearestMode:Ye(d)})},1135877:(e,n,r,i,a,o,s)=>{t.ic(`Slice`,e,{starts:n?Array.from((w(),O).subarray(Number(n)>>>0,Number(r)>>>0)):[],ends:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[],axes:o?Array.from((w(),O).subarray(Number(o)>>>0,Number(s)>>>0)):[]})},1136141:e=>{t.ic(`Tile`,e,void 0)},1136193:(e,n,r)=>{t.ic(`InstanceNormalization`,e,{epsilon:n,format:r?`NHWC`:`NCHW`})},1136307:(e,n,r)=>{t.ic(`InstanceNormalization`,e,{epsilon:n,format:r?`NHWC`:`NCHW`})},1136421:e=>{t.ic(`Range`,e,void 0)},1136474:(e,n)=>{t.ic(`Einsum`,e,{equation:Ye(n)})},1136555:(e,n,r,i,a)=>{t.ic(`Pad`,e,{mode:n,value:r,pads:i?Array.from((w(),O).subarray(Number(i)>>>0,Number(a)>>>0)):[]})},1136698:(e,n,r,i,a,o)=>{t.ic(`BatchNormalization`,e,{epsilon:n,momentum:r,spatial:!!a,trainingMode:!!i,format:o?`NHWC`:`NCHW`})},1136867:(e,n,r,i,a,o)=>{t.ic(`BatchNormalization`,e,{epsilon:n,momentum:r,spatial:!!a,trainingMode:!!i,format:o?`NHWC`:`NCHW`})},1137036:(e,n,r)=>{t.ic(`CumSum`,e,{exclusive:Number(n),reverse:Number(r)})},1137133:(e,n,r)=>{t.ic(`DequantizeLinear`,e,{axis:n,blockSize:r})},1137223:(e,n,r,i,a)=>{t.ic(`GridSample`,e,{align_corners:n,mode:Ye(r),padding_mode:Ye(i),format:a?`NHWC`:`NCHW`})},1137393:(e,n,r,i,a)=>{t.ic(`GridSample`,e,{align_corners:n,mode:Ye(r),padding_mode:Ye(i),format:a?`NHWC`:`NCHW`})},1137563:(e,n)=>{t.ic(`ScatterND`,e,{reduction:Ye(n)})},1137648:(e,n,r,i,a,o,s,c,l)=>{t.ic(`Attention`,e,{numHeads:n,isUnidirectional:r,maskFilterValue:i,scale:a,doRotary:o,qkvHiddenSizes:s?Array.from((w(),O).subarray(Number(c)>>>0,Number(c)+s>>>0)):[],pastPresentShareBuffer:!!l})},1137920:e=>{t.ic(`BiasAdd`,e,void 0)},1137975:e=>{t.ic(`BiasSplitGelu`,e,void 0)},1138036:e=>{t.ic(`FastGelu`,e,void 0)},1138092:(e,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)=>{t.ic(`Conv`,e,{format:f?`NHWC`:`NCHW`,auto_pad:n,dilations:r?Array.from((w(),O).subarray(Number(r)>>>0,Number(i)>>>0)):[],group:a,kernel_shape:o?Array.from((w(),O).subarray(Number(o)>>>0,Number(s)>>>0)):[],pads:c?Array.from((w(),O).subarray(Number(c)>>>0,Number(l)>>>0)):[],strides:u?Array.from((w(),O).subarray(Number(u)>>>0,Number(d)>>>0)):[],w_is_const:()=>!!(w(),E)[Number(p)>>>0],activation:Ye(m),activation_params:h?Array.from((w(),ne).subarray(Number(h)>>>0,Number(g)>>>0)):[]})},1138676:e=>{t.ic(`Gelu`,e,void 0)},1138728:(e,n,r,i,a,o,s,c,l)=>{t.ic(`GroupQueryAttention`,e,{numHeads:n,kvNumHeads:r,scale:i,softcap:a,doRotary:o,rotaryInterleaved:s,smoothSoftmax:c,localWindowSize:l})},1138945:(e,n,r,i)=>{t.ic(`LayerNormalization`,e,{axis:n,epsilon:r,simplified:!!i})},1139056:(e,n,r,i)=>{t.ic(`LayerNormalization`,e,{axis:n,epsilon:r,simplified:!!i})},1139167:(e,n,r,i,a,o)=>{t.ic(`MatMulNBits`,e,{k:n,n:r,accuracyLevel:i,bits:a,blockSize:o})},1139294:(e,n,r,i,a,o)=>{t.ic(`MultiHeadAttention`,e,{numHeads:n,isUnidirectional:r,maskFilterValue:i,scale:a,doRotary:o})},1139453:(e,n)=>{t.ic(`QuickGelu`,e,{alpha:n})},1139517:(e,n,r,i,a)=>{t.ic(`RotaryEmbedding`,e,{interleaved:!!n,numHeads:r,rotaryEmbeddingDim:i,scale:a})},1139656:(e,n,r)=>{t.ic(`SkipLayerNormalization`,e,{epsilon:n,simplified:!!r})},1139758:(e,n,r)=>{t.ic(`SkipLayerNormalization`,e,{epsilon:n,simplified:!!r})},1139860:(e,n,r,i)=>{t.ic(`GatherBlockQuantized`,e,{gatherAxis:n,quantizeAxis:r,blockSize:i})},1139981:e=>{t.Qd(e)},1140015:(e,n)=>t.Sd(Number(e),Number(n),t.hd.Vd,t.hd.errors)};function Ai(e,n,r){return fn(async()=>{await t.Od(Number(e),Number(n),Number(r))})}function ji(){return typeof wasmOffsetConverter<`u`}function Mi(e,t,n,r){var i=B();try{return Xr(e,t,n,r)}catch(e){if(z(i),e!==e+0)throw e;R(1,0)}}function Ni(e,t,n){var r=B();try{return Yr(e,t,n)}catch(e){if(z(r),e!==e+0)throw e;R(1,0)}}function Pi(e){var t=B();try{qr(e)}catch(e){if(z(t),e!==e+0)throw e;R(1,0)}}function Fi(e,t){var n=B();try{return Hr(e,t)}catch(e){if(z(n),e!==e+0)throw e;R(1,0)}}function Ii(e,t,n){var r=B();try{Vr(e,t,n)}catch(e){if(z(r),e!==e+0)throw e;R(1,0)}}function Li(e,t,n,r){var i=B();try{return ti(e,t,n,r)}catch(e){if(z(i),e!==e+0)throw e;R(1,0)}}function Ri(e,t){var n=B();try{Zr(e,t)}catch(e){if(z(n),e!==e+0)throw e;R(1,0)}}function zi(e,t,n,r,i,a,o){var s=B();try{return V(e,t,n,r,i,a,o)}catch(e){if(z(s),e!==e+0)throw e;R(1,0)}}function Bi(e,t,n,r,i,a){var o=B();try{Ur(e,t,n,r,i,a)}catch(e){if(z(o),e!==e+0)throw e;R(1,0)}}function Vi(e,t,n,r){var i=B();try{Gr(e,t,n,r)}catch(e){if(z(i),e!==e+0)throw e;R(1,0)}}function Hi(e,t,n,r,i){var a=B();try{Jr(e,t,n,r,i)}catch(e){if(z(a),e!==e+0)throw e;R(1,0)}}function Ui(e,t,n,r,i,a,o){var s=B();try{$r(e,t,n,r,i,a,o)}catch(e){if(z(s),e!==e+0)throw e;R(1,0)}}function Wi(e,t,n,r,i,a,o){var s=B();try{ei(e,t,n,r,i,a,o)}catch(e){if(z(s),e!==e+0)throw e;R(1,0)}}function Gi(e,t,n,r,i,a,o,s){var c=B();try{ai(e,t,n,r,i,a,o,s)}catch(e){if(z(c),e!==e+0)throw e;R(1,0)}}function Ki(e,t,n,r,i){var a=B();try{return Qr(e,t,n,r,i)}catch(e){if(z(a),e!==e+0)throw e;R(1,0)}}function qi(e,t,n){var r=B();try{return Kr(e,t,n)}catch(e){if(z(r),e!==e+0)throw e;R(1,0)}}function Ji(e,t,n,r,i,a,o,s){var c=B();try{oi(e,t,n,r,i,a,o,s)}catch(e){if(z(c),e!==e+0)throw e;R(1,0)}}function Yi(e,t,n,r,i,a,o,s,c,l,u,d){var f=B();try{ni(e,t,n,r,i,a,o,s,c,l,u,d)}catch(e){if(z(f),e!==e+0)throw e;R(1,0)}}function Xi(e,t,n){var r=B();try{return si(e,t,n)}catch(e){if(z(r),e!==e+0)throw e;return R(1,0),0n}}function Zi(e,t,n,r,i,a,o,s,c){var l=B();try{Wr(e,t,n,r,i,a,o,s,c)}catch(e){if(z(l),e!==e+0)throw e;R(1,0)}}function Qi(e){var t=B();try{return H(e)}catch(e){if(z(t),e!==e+0)throw e;R(1,0)}}function $i(e,t){var n=B();try{return xi(e,t)}catch(e){if(z(n),e!==e+0)throw e;return R(1,0),0n}}function ea(e,t,n,r){var i=B();try{return ci(e,t,n,r)}catch(e){if(z(i),e!==e+0)throw e;R(1,0)}}function ta(e,t,n,r,i,a,o){var s=B();try{Si(e,t,n,r,i,a,o)}catch(e){if(z(s),e!==e+0)throw e;R(1,0)}}function na(e){var t=B();try{return li(e)}catch(e){if(z(t),e!==e+0)throw e;return R(1,0),0n}}function ra(e,t,n,r,i){var a=B();try{return mi(e,t,n,r,i)}catch(e){if(z(a),e!==e+0)throw e;R(1,0)}}function ia(e,t,n,r,i,a){var o=B();try{return hi(e,t,n,r,i,a)}catch(e){if(z(o),e!==e+0)throw e;R(1,0)}}function aa(e,t,n,r,i,a){var o=B();try{return ri(e,t,n,r,i,a)}catch(e){if(z(o),e!==e+0)throw e;R(1,0)}}function oa(e,t,n,r,i,a){var o=B();try{return gi(e,t,n,r,i,a)}catch(e){if(z(o),e!==e+0)throw e;R(1,0)}}function sa(e,t,n,r,i,a,o,s){var c=B();try{return ii(e,t,n,r,i,a,o,s)}catch(e){if(z(c),e!==e+0)throw e;R(1,0)}}function ca(e,t,n,r,i){var a=B();try{return _i(e,t,n,r,i)}catch(e){if(z(a),e!==e+0)throw e;return R(1,0),0n}}function la(e,t,n,r){var i=B();try{return vi(e,t,n,r)}catch(e){if(z(i),e!==e+0)throw e;R(1,0)}}function ua(e,t,n,r){var i=B();try{return yi(e,t,n,r)}catch(e){if(z(i),e!==e+0)throw e;R(1,0)}}function da(e,t,n,r,i,a,o,s,c,l,u,d){var f=B();try{return bi(e,t,n,r,i,a,o,s,c,l,u,d)}catch(e){if(z(f),e!==e+0)throw e;R(1,0)}}function fa(e,t,n,r,i,a,o,s,c,l,u){var d=B();try{fi(e,t,n,r,i,a,o,s,c,l,u)}catch(e){if(z(d),e!==e+0)throw e;R(1,0)}}function pa(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){var g=B();try{pi(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}catch(e){if(z(g),e!==e+0)throw e;R(1,0)}}function ma(e,t,n){var r=B();try{return U(e,t,n)}catch(e){if(z(r),e!==e+0)throw e;R(1,0)}}function ha(e,t,n){var r=B();try{return ui(e,t,n)}catch(e){if(z(r),e!==e+0)throw e;R(1,0)}}function ga(e,t,n,r){var i=B();try{di(e,t,n,r)}catch(e){if(z(i),e!==e+0)throw e;R(1,0)}}function _a(){if(0<he)ge=_a;else if(i)h?.(t),le();else{for(var e=me;0<e.length;)e.shift()(t);0<he?ge=_a:(t.calledRun=!0,S||(le(),h?.(t)))}}return i||(Di=await de(),_a()),t.PTR_SIZE=4,se?t:new Promise((e,t)=>{h=e,g=t})}var sp,cp,lp=M(()=>{"use strict";sp=op,cp=globalThis.self?.name?.startsWith(`em-pthread`),cp&&op()}),up,dp,fp,pp,mp,hp,gp,_p,vp,yp,bp,xp,Sp,Cp,wp=M(()=>{"use strict";$f(),up=typeof location>`u`?void 0:location.origin,dp=self.location.href>`file:`&&self.location.href<`file;`,fp=()=>dp?new URL(new URL(`ort.all.bundle.min.mjs`,self.location.href).href,up).href:self.location.href,pp=fp(),mp=()=>{if(pp&&!pp.startsWith(`blob:`))return pp.substring(0,pp.lastIndexOf(`/`)+1)},hp=(e,t)=>{try{let n=t??pp;return(n?new URL(e,n):new URL(e)).origin===up}catch{return!1}},gp=(e,t)=>{let n=t??pp;try{return(n?new URL(e,n):new URL(e)).href}catch{return}},_p=(e,t)=>`${t??`./`}${e}`,vp=async e=>{let t=await(await fetch(e,{credentials:`same-origin`})).blob();return URL.createObjectURL(t)},yp=async e=>(await import(
/*webpackIgnore:true*/
/*@vite-ignore*/
e)).default,bp=(ip(),Oe(ep)).default,xp=async()=>{if(!pp)throw Error(`Failed to load proxy worker: cannot determine the script source URL.`);if(hp(pp))return[void 0,bp()];let e=await vp(pp);return[e,bp(e)]},Sp=(lp(),Oe(ap)).default,Cp=async(e,t,n,r)=>{let i=Sp&&!(e||t);if(i){if(pp)i=hp(pp)||r&&!n;else if(r&&!n)i=!0;else throw Error(`cannot determine the script source URL.`)}if(i)return[void 0,Sp];{let r=`ort-wasm-simd-threaded.jsep.mjs`,i=e??gp(r,t),a=n&&i&&!hp(i,t),o=a?await vp(i):i??_p(r,t);return[a?o:void 0,await yp(o)]}}}),Tp,Ep,Dp,Op,kp,Ap,jp,Mp,Np,Pp=M(()=>{"use strict";wp(),Ep=!1,Dp=!1,Op=!1,kp=()=>{if(typeof SharedArrayBuffer>`u`)return!1;try{return typeof MessageChannel<`u`&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Ap=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},jp=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Mp=async e=>{if(Ep)return Promise.resolve();if(Dp)throw Error(`multiple calls to 'initializeWebAssembly()' detected.`);if(Op)throw Error(`previous call to 'initializeWebAssembly()' failed.`);Dp=!0;let t=e.initTimeout,n=e.numThreads;if(e.simd!==!1){if(e.simd===`relaxed`){if(!jp())throw Error(`Relaxed WebAssembly SIMD is not supported in the current environment.`)}else if(!Ap())throw Error(`WebAssembly SIMD is not supported in the current environment.`)}let r=kp();n>1&&!r&&(typeof self<`u`&&!self.crossOriginIsolated&&console.warn(`env.wasm.numThreads is set to `+n+`, but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info.`),console.warn(`WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading.`),e.numThreads=n=1);let i=e.wasmPaths,a=typeof i==`string`?i:void 0,o=i?.mjs,s=o?.href??o,c=i?.wasm,l=c?.href??c,u=e.wasmBinary,[d,f]=await Cp(s,a,n>1,!!u||!!l),p=!1,m=[];if(t>0&&m.push(new Promise(e=>{setTimeout(()=>{p=!0,e()},t)})),m.push(new Promise((e,t)=>{let r={numThreads:n};if(u)r.wasmBinary=u,r.locateFile=e=>e;else if(l||a)r.locateFile=e=>l??a+e;else if(s&&s.indexOf(`blob:`)!==0)r.locateFile=e=>new URL(e,s).href;else if(d){let e=mp();e&&(r.locateFile=t=>e+t)}f(r).then(t=>{Dp=!1,Ep=!0,Tp=t,e(),d&&URL.revokeObjectURL(d)},e=>{Dp=!1,Op=!0,t(e)})})),await Promise.race(m),p)throw Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},Np=()=>{if(Ep&&Tp)return Tp;throw Error(`WebAssembly is not initialized yet.`)}}),Fp,Ip,Lp,Rp=M(()=>{"use strict";Pp(),Fp=(e,t)=>{let n=Np(),r=n.lengthBytesUTF8(e)+1,i=n._malloc(r);return n.stringToUTF8(e,i,r),t.push(i),i},Ip=(e,t,n,r)=>{if(typeof e==`object`&&e){if(n.has(e))throw Error(`Circular reference in options`);n.add(e)}Object.entries(e).forEach(([e,i])=>{let a=t?t+e:e;if(typeof i==`object`)Ip(i,a+`.`,n,r);else if(typeof i==`string`||typeof i==`number`)r(a,i.toString());else if(typeof i==`boolean`)r(a,i?`1`:`0`);else throw Error(`Can't handle extra config type: ${typeof i}`)})},Lp=e=>{let t=Np(),n=t.stackSave();try{let n=t.PTR_SIZE,r=t.stackAlloc(2*n);t._OrtGetLastError(r,r+n);let i=Number(t.getValue(r,n===4?`i32`:`i64`)),a=t.getValue(r+n,`*`),o=a?t.UTF8ToString(a):``;throw Error(`${e} ERROR_CODE: ${i}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(n)}}}),zp,Bp=M(()=>{"use strict";Pp(),Rp(),zp=(e,t)=>{let n=Np(),r=0,i=[],a=e||{};try{if(e?.logSeverityLevel===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!=`number`||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!=`number`||!Number.isInteger(e.logVerbosityLevel))throw Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(a.terminate=!1);let o=0;e?.tag!==void 0&&(o=Fp(e.tag,i)),r=n._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,o),r===0&&Lp(`Can't create run options.`),e?.extra!==void 0&&Ip(e.extra,``,/* @__PURE__ */ new WeakSet,(e,t)=>{let a=Fp(e,i),o=Fp(t,i);n._OrtAddRunConfigEntry(r,a,o)!==0&&Lp(`Can't set a run config entry: ${e} - ${t}.`)});for(let e of t)n._OrtRunOptionsAddActiveLoraAdapter(r,e)!==0&&Lp(`Can't add an active LoRA adapter.`);return[r,i]}catch(e){throw r!==0&&n._OrtReleaseRunOptions(r),i.forEach(e=>n._free(e)),e}}}),Vp,Hp,Up,Wp,Gp,Kp,qp=M(()=>{"use strict";Pp(),Rp(),Vp=e=>{switch(e){case`disabled`:return 0;case`basic`:return 1;case`extended`:return 2;case`layout`:return 3;case`all`:return 99;default:throw Error(`unsupported graph optimization level: ${e}`)}},Hp=e=>{switch(e){case`sequential`:return 0;case`parallel`:return 1;default:throw Error(`unsupported execution mode: ${e}`)}},Up=e=>{e.extra||={},e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||=`1`,e.executionProviders&&e.executionProviders.some(e=>(typeof e==`string`?e:e.name)===`webgpu`)&&(e.enableMemPattern=!1)},Wp=(e,t,n,r)=>{let i=Fp(t,r),a=Fp(n,r);Np()._OrtAddSessionConfigEntry(e,i,a)!==0&&Lp(`Can't set a session config entry: ${t} - ${n}.`)},Gp=async(e,t,n)=>{let r=t.executionProviders;for(let t of r){let r=typeof t==`string`?t:t.name,i=[];switch(r){case`webnn`:if(r=`WEBNN`,Wp(e,`session.disable_quant_qdq`,`1`,n),Wp(e,`session.disable_qdq_constant_folding`,`1`,n),typeof t!=`string`){let r=t?.deviceType;r&&Wp(e,`deviceType`,r,n)}break;case`webgpu`:if(r=`JS`,typeof t!=`string`){let r=t;if(r?.preferredLayout){if(r.preferredLayout!==`NCHW`&&r.preferredLayout!==`NHWC`)throw Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${r.preferredLayout}`);Wp(e,`preferredLayout`,r.preferredLayout,n)}}break;case`wasm`:case`cpu`:continue;default:throw Error(`not supported execution provider: ${r}`)}let a=i.length,o=0,s=0;if(a>0){o=Np()._malloc(a*Np().PTR_SIZE),n.push(o),s=Np()._malloc(a*Np().PTR_SIZE),n.push(s);for(let e=0;e<a;e++)Np().setValue(o+e*Np().PTR_SIZE,i[e][0],`*`),Np().setValue(s+e*Np().PTR_SIZE,i[e][1],`*`)}let c;{let t=Fp(r,n);c=await Np()._OrtAppendExecutionProvider(e,t,o,s,a)}c!==0&&Lp(`Can't append execution provider: ${r}.`)}},Kp=async e=>{let t=Np(),n=0,r=[],i=e||{};Up(i);try{let e=Vp(i.graphOptimizationLevel??`all`),a=Hp(i.executionMode??`sequential`),o=typeof i.logId==`string`?Fp(i.logId,r):0,s=i.logSeverityLevel??2;if(!Number.isInteger(s)||s<0||s>4)throw Error(`log severity level is not valid: ${s}`);let c=i.logVerbosityLevel??0;if(!Number.isInteger(c)||c<0||c>4)throw Error(`log verbosity level is not valid: ${c}`);let l=typeof i.optimizedModelFilePath==`string`?Fp(i.optimizedModelFilePath,r):0;if(n=t._OrtCreateSessionOptions(e,!!i.enableCpuMemArena,!!i.enableMemPattern,a,!!i.enableProfiling,0,o,s,c,l),n===0&&Lp(`Can't create session options.`),i.executionProviders&&await Gp(n,i,r),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!=`boolean`)throw Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);Wp(n,`enableGraphCapture`,i.enableGraphCapture.toString(),r)}if(i.freeDimensionOverrides)for(let[e,a]of Object.entries(i.freeDimensionOverrides)){if(typeof e!=`string`)throw Error(`free dimension override name must be a string: ${e}`);if(typeof a!=`number`||!Number.isInteger(a)||a<0)throw Error(`free dimension override value must be a non-negative integer: ${a}`);let i=Fp(e,r);t._OrtAddFreeDimensionOverride(n,i,a)!==0&&Lp(`Can't set a free dimension override: ${e} - ${a}.`)}return i.extra!==void 0&&Ip(i.extra,``,/* @__PURE__ */ new WeakSet,(e,t)=>{Wp(n,e,t,r)}),[n,r]}catch(e){throw n!==0&&t._OrtReleaseSessionOptions(n)!==0&&Lp(`Can't release session options.`),r.forEach(e=>t._free(e)),e}}}),Jp,Yp,Xp,Zp,Qp,$p,em,tm,K=M(()=>{"use strict";Jp=e=>{switch(e){case`int8`:return 3;case`uint8`:return 2;case`bool`:return 9;case`int16`:return 5;case`uint16`:return 4;case`int32`:return 6;case`uint32`:return 12;case`float16`:return 10;case`float32`:return 1;case`float64`:return 11;case`string`:return 8;case`int64`:return 7;case`uint64`:return 13;case`int4`:return 22;case`uint4`:return 21;default:throw Error(`unsupported data type: ${e}`)}},Yp=e=>{switch(e){case 3:return`int8`;case 2:return`uint8`;case 9:return`bool`;case 5:return`int16`;case 4:return`uint16`;case 6:return`int32`;case 12:return`uint32`;case 10:return`float16`;case 1:return`float32`;case 11:return`float64`;case 8:return`string`;case 7:return`int64`;case 13:return`uint64`;case 22:return`int4`;case 21:return`uint4`;default:throw Error(`unsupported data type: ${e}`)}},Xp=(e,t)=>{let n=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],r=typeof t==`number`?t:t.reduce((e,t)=>e*t,1);return n>0?Math.ceil(r*n):void 0},Zp=e=>{switch(e){case`float16`:return typeof Float16Array<`u`?Float16Array:Uint16Array;case`float32`:return Float32Array;case`uint8`:return Uint8Array;case`int8`:return Int8Array;case`uint16`:return Uint16Array;case`int16`:return Int16Array;case`int32`:return Int32Array;case`bool`:return Uint8Array;case`float64`:return Float64Array;case`uint32`:return Uint32Array;case`int64`:return BigInt64Array;case`uint64`:return BigUint64Array;default:throw Error(`unsupported type: ${e}`)}},Qp=e=>{switch(e){case`verbose`:return 0;case`info`:return 1;case`warning`:return 2;case`error`:return 3;case`fatal`:return 4;default:throw Error(`unsupported logging level: ${e}`)}},$p=e=>e===`float32`||e===`float16`||e===`int32`||e===`int64`||e===`uint32`||e===`uint8`||e===`bool`||e===`uint4`||e===`int4`,em=e=>e===`float32`||e===`float16`||e===`int32`||e===`int64`||e===`uint32`||e===`uint64`||e===`int8`||e===`uint8`||e===`bool`||e===`uint4`||e===`int4`,tm=e=>{switch(e){case`none`:return 0;case`cpu`:return 1;case`cpu-pinned`:return 2;case`texture`:return 3;case`gpu-buffer`:return 4;case`ml-tensor`:return 5;default:throw Error(`unsupported data location: ${e}`)}}}),nm,rm=M(()=>{"use strict";$f(),nm=async e=>{if(typeof e==`string`){let t=await fetch(e);if(!t.ok)throw Error(`failed to load external data file: ${e}`);let n=t.headers.get(`Content-Length`),r=n?parseInt(n,10):0;if(r<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw Error(`failed to load external data file: ${e}, no response body.`);let n=t.body.getReader(),i;try{i=new ArrayBuffer(r)}catch(e){if(e instanceof RangeError){let e=Math.ceil(r/65536);i=new WebAssembly.Memory({initial:e,maximum:e}).buffer}else throw e}let a=0;for(;;){let{done:e,value:t}=await n.read();if(e)break;let r=t.byteLength;new Uint8Array(i,a,r).set(t),a+=r}return new Uint8Array(i,0,r)}}return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),im,am,om,sm,cm,lm,um,dm=M(()=>{"use strict";K(),im=[`V`,`I`,`W`,`E`,`F`],am=(e,t)=>{console.log(`[${im[e]},${(/* @__PURE__ */ new Date()).toISOString()}]${t}`)},cm=(e,t)=>{om=e,sm=t},lm=(e,t)=>{let n=Qp(e);n>=Qp(om)&&am(n,typeof t==`function`?t():t)},um=(...e)=>{sm&&lm(...e)}}),fm,pm,q,mm,hm,gm,_m,J=M(()=>{"use strict";fm=class{static calcMatMulShape(e,t){return e[1]===t[0]?[e[0],t[1]]:void 0}},pm=class{static calcShape(e,t,n=!1){let r=e.length,i=t.length;if(r===0)return t;if(i===0)return e;let a=Math.max(e.length,t.length),o=Array(a);if(n){if(r<2||i<2)return;let n=fm.calcMatMulShape([e[r-2],e[r-1]],[t[i-2],t[i-1]]);if(n===void 0)return;[o[a-2],o[a-1]]=n}for(let s=n?3:1;s<=a;s++){let n=r-s<0?1:e[r-s],c=i-s<0?1:t[i-s];if(n!==c&&n>1&&c>1)return;let l=Math.max(n,c);if(n&&c)o[a-s]=Math.max(n,c);else{if(l>1)return;o[a-s]=0}}return o}static isValidBroadcast(e,t){let n=e.length,r=t.length;if(n>r)return!1;for(let i=1;i<=n;i++)if(e[n-i]!==1&&e[n-i]!==t[r-i])return!1;return!0}},q=class e{static size(t){return e.getSizeFromDimensionRange(t,0,t.length)}static convertShape(e,t=4){let n=e.length;if(n===0)return[];let r=Array(n),i=n-1;for(;i>=0;){if(e[i]%t===0){r[i]=e[i]/t;break}if(t%e[i]!==0)throw Error(`cannot convert shape`);r[i]=1,t/=e[i],i--}for(i--;i>=0;i--)r[i]=e[i];return r}static sizeFromDimension(t,n){if(n<0||n>t.length)throw Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return e.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return e.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(e,t,n){let r=1;for(let i=t;i<n;i++){if(e[i]<0)throw Error(`cannot get valid size from specified dimension range. Most likely the range contains negative values in them.`);r*=Number(e[i])}return r}static computeStrides(e){let t=e.length;if(t===0)return[];if(t===1)return[1];let n=Array(t);n[t-1]=1,n[t-2]=e[t-1];for(let r=t-3;r>=0;--r)n[r]=n[r+1]*e[r+1];return n}static normalizeAxis(e,t){if(e<-t&&e>=t)throw Error(`unsupported axis for this operation.`);return e<0?e+t:e}static normalizeAxes(e,t){return e.map(n=>this.normalizeAxis(n,t??e.length))}static sortBasedOnPerm(e,t){return t?t.map(t=>e[t]):e.slice().reverse()}static padShape(e,t){let n=e.length;return e.map((e,r)=>e+t[r]+t[r+n])}static areEqual(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}},mm=class e{static adjustPoolAttributes(e,t,n,r,i,a){if(!e&&n.length!==t.length-2)throw Error(`length of specified kernel shapes should be 2 less than length of input dimensions`);if(e)for(let e=0;e<t.length-2;e++)e>=n.length?n.push(t[e+2]):n[e]=t[e+2];for(let e=0;e<n.length;e++)if(e<r.length){if(r[e]<0)throw Error(`strides should be greater than or equal to 1`)}else r.push(1);for(let e=0;e<n.length;e++)if(e<i.length){if(i[e]<0)throw Error(`dilations should be greater than or equal to 1`)}else i.push(1);for(let e=0;e<n.length*2;e++)if(e<a.length){if(a[e]<0)throw Error(`pad should be greater than or equal to 1`)}else a.push(0);for(let e=0;e<n.length;e++){if(n[e]<=0)throw Error(`kernel shapes need to be greater than 0`);if(a[e]>=n[e]||a[e+n.length]>=n[e])throw Error(`pads should be smaller than kernel`)}}static adjustPadsBasedOnAutoPad(t,n,r,i,a,o,s){if(s){if(a.length!==2*(t.length-2))throw Error(`length of pads should be twice the length of data dimensions`);if(n.length!==t.length-2)throw Error(`length of strides should be the length of data dimensions`);if(i.length!==t.length-2)throw Error(`length of kernel shapes should be the length of data dimensions`);for(let c=0;c<t.length-2;c++)e.adjustPadAndReturnShape(t[c+(o?1:2)],n[c],r[c],i[c],a,c,c+t.length-2,s)}}static computePoolOutputShape(t,n,r,i,a,o,s,c=0){if(n.length<=0)throw Error(`input shape must be of size greater than 0`);let l=[n[0],n[1]];return e.computeShapeHelper(t,n,l,r,i,a,o,s,c),l}static computeConvOutputShape(t,n,r,i,a,o,s){if(t.length<=0||n.length<=0)throw Error(`invalid input tensor dims or invalid filter tensor dims`);let c=[t[0],n[0]];return e.computeShapeHelper(!1,t,c,r,i,a,o,s),c}static computeShapeHelper(t,n,r,i,a,o,s,c,l=0){if(t)for(let e=0;e<n.length-2;e++)r.push(1);else for(let t=0;t<n.length-2;t++)r.push(e.adjustPadAndReturnShape(n[t+2],i[t],a[t],o[t],s,t,t+n.length-2,c,l))}static computeOutputSize(e,t,n,r,i){let a=Math.floor(e/t)+1;return i===1&&(a=Math.ceil(e/t)+1,(a-1)*t>=n+r&&--a),a}static adjustPadAndReturnShape(t,n,r,i,a,o,s,c,l=0){let u=r*(i-1)+1;if(c&&c!==`NOTSET`)switch(c){case`VALID`:return a[o]=0,a[s]=0,e.computeOutputSize(t-u,n,t,0,l);case`SAME_LOWER`:case`SAME_UPPER`:if(r!==1)throw Error(`Dilation not supported for SAME_UPPER or SAME_LOWER`);{let r=(Math.floor((t+n-1)/n)-1)*n+i-t;return a[o]=Math.floor(c===`SAME_LOWER`?(r+1)/2:r/2),a[s]=r-a[o],e.computeOutputSize(t+a[o]+a[s]-u,n,t,a[o],l)}default:throw Error(`Unsupported AutoPad type`)}else return e.computeOutputSize(t+a[o]+a[s]-u,n,t,a[o],l)}},hm=class{static getShapeOfGemmResult(e,t,n,r,i){if(e.length!==2||n.length!==2)throw Error(`shape need to be of size 2`);let a,o,s;t?(a=e[1],o=e[0]):(a=e[0],o=e[1]);let c=-1;if(r?(s=n[0],c=1):(s=n[1],c=0),n[c]!==o)throw Error(`dimension mismatch`);if(a<=0||s<=0||o<=0)throw Error(`invalid shape specified`);if(i&&!pm.isValidBroadcast(i,[a,s]))throw Error(`gemm: invalid bias shape for broadcast`);return[a,s,o]}},gm=-34028234663852886e22,_m=34028234663852886e22}),vm,ym=M(()=>{"use strict";K(),vm=(e,t)=>new(Zp(t))(e)}),bm,xm,Sm,Cm,wm,Tm,Em,Dm,Om,km,Am,jm=M(()=>{"use strict";K(),dm(),bm=/* @__PURE__ */ new Map([[`float32`,32],[`float16`,16],[`int32`,32],[`uint32`,32],[`int64`,64],[`uint64`,64],[`int8`,8],[`uint8`,8],[`int4`,4],[`uint4`,4]]),xm=(e,t)=>{if(t===`int32`)return e;let n=bm.get(t);if(!n)throw Error(`WebNN backend does not support data type: ${t}`);let r=n/8;if(e.byteLength%r!==0)throw Error(`Invalid Uint8Array length - must be a multiple of ${r}.`);let i=e.byteLength/r,a=new(Zp(t))(e.buffer,e.byteOffset,i);switch(t){case`int64`:case`uint64`:{let e=new Int32Array(i);for(let t=0;t<i;t++){let n=a[t];if(n>2147483647n||n<-2147483648n)throw Error(`Can not convert int64 data to int32 - value out of range.`);e[t]=Number(n)}return new Uint8Array(e.buffer)}case`int8`:case`uint8`:case`uint32`:{if(t===`uint32`&&a.some(e=>e>2147483647))throw Error(`Can not convert uint32 data to int32 - value out of range.`);let e=Int32Array.from(a,Number);return new Uint8Array(e.buffer)}default:throw Error(`Unsupported data conversion from ${t} to 'int32'`)}},Sm=(e,t)=>{if(t===`int32`)return e;if(e.byteLength%4!=0)throw Error(`Invalid Uint8Array length - must be a multiple of 4 (int32).`);let n=e.byteLength/4,r=new Int32Array(e.buffer,e.byteOffset,n);switch(t){case`int64`:{let e=BigInt64Array.from(r,BigInt);return new Uint8Array(e.buffer)}case`uint64`:{if(r.some(e=>e<0))throw Error(`Can not convert int32 data to uin64 - negative value found.`);let e=BigUint64Array.from(r,BigInt);return new Uint8Array(e.buffer)}case`int8`:{if(r.some(e=>e<-128||e>127))throw Error(`Can not convert int32 data to int8 - value out of range.`);let e=Int8Array.from(r,Number);return new Uint8Array(e.buffer)}case`uint8`:if(r.some(e=>e<0||e>255))throw Error(`Can not convert int32 data to uint8 - value out of range.`);return Uint8Array.from(r,Number);case`uint32`:{if(r.some(e=>e<0))throw Error(`Can not convert int32 data to uint32 - negative value found.`);let e=Uint32Array.from(r,Number);return new Uint8Array(e.buffer)}default:throw Error(`Unsupported data conversion from 'int32' to ${t}`)}},Cm=1,wm=()=>Cm++,Tm=/* @__PURE__ */ new Map([[`int8`,`int32`],[`uint8`,`int32`],[`uint32`,`int32`],[`int64`,`int32`]]),Em=(e,t)=>{let n=bm.get(e);if(!n)throw Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((e,t)=>e*t)*n/8):0},Dm=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:n,tensor:r,dataType:i,shape:a,fallbackDataType:o}=e;this.sessionId=t,this.mlContext=n,this.mlTensor=r,this.dataType=i,this.tensorShape=a,this.fallbackDataType=o}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Em(this.dataType,this.tensorShape)}destroy(){um(`verbose`,()=>`[WebNN] TensorWrapper.destroy`),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),n=Sm(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(n);return}return new Uint8Array(n).buffer}return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,n){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===n.length&&this.tensorShape.every((e,t)=>e===n[t])}setIsDataConverted(e){this.isDataConverted=e}},Om=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,n,r){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),o;if(!a?.input.dataTypes.includes(t)){if(o=Tm.get(t),!o||!a?.input.dataTypes.includes(o))throw Error(`WebNN backend does not support data type: ${t}`);um(`verbose`,()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${o}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,n))return this.wrapper.tensor;if(r){if(this.wrapper.byteLength!==Em(t,n))throw Error(`Unable to copy data to tensor with different size.`);this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let s=typeof MLTensorUsage>`u`?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,n,s,!0,!0,o),r&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType){if(this.wrapper.fallbackType===`int32`)t=xm(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`)}if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}um(`verbose`,()=>`Data size does not match tensor size. Releasing tensor.`),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Sm(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}return t.buffer}if(!this.wrapper)throw Error(`Tensor has not been created.`);return e?this.wrapper.read(e):this.wrapper.read()}},km=class{constructor(e){this.backend=e,this.tensorTrackersById=/* @__PURE__ */ new Map,this.freeTensors=[],this.externalTensors=/* @__PURE__ */ new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw Error(`MLContext not found for session.`);return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=wm();return this.tensorTrackersById.set(e,new Om(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,n,r,i){um(`verbose`,()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${n}, shape: ${r}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw Error(`Tensor not found.`);return a.ensureTensor(e,n,r,i)}upload(e,t){let n=this.tensorTrackersById.get(e);if(!n)throw Error(`Tensor not found.`);n.upload(t)}async download(e,t){um(`verbose`,()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let n=this.tensorTrackersById.get(e);if(!n)throw Error(`Tensor not found.`);return n.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,n,r){let i=this.getMLContext(e),a=wm(),o=new Dm({sessionId:e,context:i,tensor:t,dataType:n,shape:r});return this.tensorTrackersById.set(a,new Om(this,o)),this.externalTensors.add(o),a}async getCachedTensor(e,t,n,r,i,a,o){let s=this.getMLContext(e);for(let[r,i]of this.freeTensors.entries())if(i.canReuseTensor(s,t,n)){um(`verbose`,()=>`[WebNN] Reusing tensor {dataType: ${t}, ${o?`fallbackDataType: ${o},`:``} shape: ${n}`);let i=this.freeTensors.splice(r,1)[0];return i.sessionId=e,i}um(`verbose`,()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${o?`fallbackDataType: ${o},`:``} shape: ${n}}`);let c=await s.createTensor({dataType:o??t,shape:n,dimensions:n,usage:r,writable:i,readable:a});return new Dm({sessionId:e,context:s,tensor:c,dataType:t,shape:n,fallbackDataType:o})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Am=(...e)=>new km(...e)}),Mm,Nm,Pm,Fm=M(()=>{"use strict";K(),Pp(),ym(),jm(),dm(),Mm=/* @__PURE__ */ new Map([[1,`float32`],[10,`float16`],[6,`int32`],[12,`uint32`],[7,`int64`],[13,`uint64`],[22,`int4`],[21,`uint4`],[3,`int8`],[2,`uint8`],[9,`uint8`]]),Nm=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let n=Object.keys(e).sort(),r=Object.keys(t).sort();return n.length===r.length&&n.every((n,i)=>n===r[i]&&e[n]===t[n])},Pm=class{constructor(e){this.tensorManager=Am(this),this.mlContextBySessionId=/* @__PURE__ */ new Map,this.sessionIdsByMLContext=/* @__PURE__ */ new Map,this.mlContextCache=[],this.sessionGraphInputs=/* @__PURE__ */ new Map,this.sessionGraphOutputs=/* @__PURE__ */ new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=/* @__PURE__ */ new Map,this.mlOpSupportLimitsBySessionId=/* @__PURE__ */ new Map,cm(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw Error(`No active session`);return this.activeSessionId}onRunStart(e){um(`verbose`,()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){um(`verbose`,()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let e of t)um(`verbose`,()=>`[WebNN] releasing temporary tensor {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let t=this.mlContextCache.findIndex(t=>t.gpuDevice===e);if(t!==-1)return this.mlContextCache[t].mlContext;{let t=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:t}),t}}if(e===void 0){let e=this.mlContextCache.findIndex(e=>e.options===void 0&&e.gpuDevice===void 0);if(e!==-1)return this.mlContextCache[e].mlContext;{let e=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:e}),e}}let t=this.mlContextCache.findIndex(t=>Nm(t.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let t=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:t}),t}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let n=this.sessionIdsByMLContext.get(t);n||(n=/* @__PURE__ */ new Set,this.sessionIdsByMLContext.set(t,n)),n.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let n=this.sessionIdsByMLContext.get(t);if(n.delete(e),n.size===0){this.sessionIdsByMLContext.delete(t);let e=this.mlContextCache.findIndex(e=>e.mlContext===t);e!==-1&&this.mlContextCache.splice(e,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){um(`verbose`,()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,n,r,i){let a=Mm.get(n);if(!a)throw Error(`Unsupported ONNX data type: ${n}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,r,i)}async createTemporaryTensor(e,t,n){um(`verbose`,()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${n}}`);let r=Mm.get(t);if(!r)throw Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,r,n,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!Np().shouldTransferToMLTensor)throw Error(`Trying to upload to a MLTensor while shouldTransferToMLTensor is false`);um(`verbose`,()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let n=await this.tensorManager.download(e);return vm(n,t)}}registerMLTensor(e,t,n,r){let i=Mm.get(n);if(!i)throw Error(`Unsupported ONNX data type: ${n}`);let a=this.tensorManager.registerTensor(e,t,i,r);return um(`verbose`,()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${r}} -> {tensorId: ${a}}`),a}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let n=this.sessionGraphInputs.get(e);return n?n.includes(t):!1}isGraphOutput(e,t){let n=this.sessionGraphOutputs.get(e);return n?n.includes(t):!1}isGraphInputOutputTypeSupported(e,t,n=!0){let r=Mm.get(Jp(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof r>`u`?!1:n?!!i?.input.dataTypes.includes(r):!!i?.output.dataTypes.includes(r)}flush(){}}}),Im=M(()=>{"use strict";}),Lm,Rm,zm,Bm,Vm,Hm,Um,Wm,Gm,Km=M(()=>{"use strict";dm(),Im(),Lm=/* @__PURE__ */ new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Rm=[],zm=e=>Math.ceil(Number(e)/16)*16,Bm=e=>{for(let t=0;t<Rm.length;t++){let n=Rm[t];if(e<=n)return n}return Math.ceil(e/16)*16},Vm=1,Hm=()=>Vm++,Um=async(e,t,n,r)=>{let i=zm(n),a=e.device.createBuffer({size:i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let o=e.getCommandEncoder();e.endComputePass(),o.copyBufferToBuffer(t,0,a,0,i),e.flush(),await a.mapAsync(GPUMapMode.READ);let s=a.getMappedRange();if(r){let e=r();return e.set(new Uint8Array(s,0,n)),e}return new Uint8Array(s.slice(0,n))}finally{a.destroy()}},Wm=class{constructor(e){this.backend=e,this.storageCache=/* @__PURE__ */ new Map,this.freeBuffers=/* @__PURE__ */ new Map,this.freeUniformBuffers=/* @__PURE__ */ new Map,this.buffersPending=[],this.capturedPendingBuffers=/* @__PURE__ */ new Map;for(let[e]of Lm)Rm.push(e),this.freeBuffers.set(e,[]),this.freeUniformBuffers.set(e,[]);this.sessionCount=0}upload(e,t){let n=t.buffer,r=t.byteOffset,i=t.byteLength,a=zm(i),o=this.storageCache.get(e);if(!o)throw Error(`gpu data for uploading does not exist`);if(Number(o.originalSize)!==i)throw Error(`inconsistent data size. gpu data size=${o.originalSize}, data size=${i}`);if(a===i&&r%4==0)this.backend.device.queue.writeBuffer(o.gpuData.buffer,0,n,r,i);else{let e=new Uint8Array(a);e.set(t),this.backend.device.queue.writeBuffer(o.gpuData.buffer,0,e,0,a)}um(`verbose`,()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let n=this.storageCache.get(e);if(!n)throw Error(`source gpu data for memcpy does not exist`);let r=this.storageCache.get(t);if(!r)throw Error(`destination gpu data for memcpy does not exist`);if(n.originalSize!==r.originalSize)throw Error(`inconsistent source and destination gpu data size`);let i=zm(n.originalSize),a=this.backend.getCommandEncoder();this.backend.endComputePass(),a.copyBufferToBuffer(n.gpuData.buffer,0,r.gpuData.buffer,0,i)}registerExternalBuffer(e,t,n){let r;if(n){if(r=n[0],e===n[1])return um(`verbose`,()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${r}, buffer is the same, skip.`),r;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else r=Hm();return this.storageCache.set(r,{gpuData:{id:r,type:0,buffer:e},originalSize:t}),um(`verbose`,()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${r}, registered.`),r}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),um(`verbose`,()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let n=Bm(e),r,i=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,a=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(i||a){let e=(i?this.freeBuffers:this.freeUniformBuffers).get(n);r=e&&e.length>0?e.pop():this.backend.device.createBuffer({size:n,usage:t})}else r=this.backend.device.createBuffer({size:n,usage:t});let o={id:Hm(),type:0,buffer:r};return this.storageCache.set(o.id,{gpuData:o,originalSize:Number(e)}),um(`verbose`,()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${o.id}`),o}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e==`bigint`?Number(e):e,n=this.storageCache.get(t);if(!n){if(this.storageCache.size===0)return 0;throw Error(`releasing data does not exist`)}return um(`verbose`,()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${n.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(n.gpuData.buffer),n.originalSize}async download(e,t){let n=this.storageCache.get(Number(e));if(!n)throw Error(`data does not exist`);await Um(this.backend,n.gpuData.buffer,n.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0){if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Lm.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let n=this.freeBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let n=this.freeUniformBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(e=>{e.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(e=>{e.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(e=>{e.destroy()})}),this.storageCache=/* @__PURE__ */ new Map,this.freeBuffers=/* @__PURE__ */ new Map,this.freeUniformBuffers=/* @__PURE__ */ new Map,this.capturedPendingBuffers=/* @__PURE__ */ new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(e=>{e.destroy()}),this.capturedPendingBuffers.delete(e)),--this.sessionCount,this.sessionCount===0&&(um(`warning`,()=>`[WebGPU] Clearing webgpu buffer cache`),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.storageCache=/* @__PURE__ */ new Map)}},Gm=(...e)=>new Wm(...e)}),qm,Jm,Ym=M(()=>{"use strict";qm=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(`;`),this.key}},Jm=e=>new qm(e)}),Xm,Zm,Qm,$m,Y,eh,th,nh,rh,X,ih,Z,Q,ah,oh,sh,ch,$=M(()=>{"use strict";K(),J(),Xm=64,Zm=(e,t)=>{if(t===3)throw Error(`vec3 has same alignment as vec4, use vec4 instead`);switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:`f16`;case 1:return t>1?`vec${t}<f32>`:`f32`;case 6:return t>1?`vec${t}<i32>`:`i32`;case 12:return t>1?`vec${t}<u32>`:`u32`;case 7:if(t>1)throw Error(`currently not supported vecX of uint64 yet`);return[`vec2<u32>`,`i32`];case 13:if(t>1)throw Error(`currently not supported vecX of uint64 yet`);return[`vec2<u32>`,`u32`];case 9:if(t!==4)throw Error(`bool must be vec4`);return[`u32`,`vec4<bool>`];case 22:return`i32`;case 21:return`u32`;default:throw Error(`Unknown data type: ${e}`)}},Qm=(e,t=1)=>{let n=Zm(e,t);return typeof n==`string`?n:n[0]},$m=(e,t=1)=>{let n=Zm(e,t);return typeof n==`string`?n:n[1]},Y=(...e)=>{let t=[];return e.forEach(e=>{e.length!==0&&t.push({type:12,data:e},{type:12,data:q.computeStrides(e)})}),t},eh=e=>e%4==0?4:e%2==0?2:1,th=(e=`f32`,t,n=`0`)=>!t||t===1?`${e}(${n})`:`vec${t}<${e}>(${n})`,nh=(e,t,n)=>e===`f32`?n:t===1?`f32(${n})`:`vec${t}<f32>(${n})`,rh=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,X=(e,t,n,r)=>e.startsWith(`uniforms.`)&&n>4?typeof t==`string`?r===`f16`?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:r===`f16`?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:n>1?`${e}[${t}]`:e,ih=(e,t,n,r,i)=>{let a=typeof n==`number`,o=a?n:n.length,s=[...Array(o).keys()],c=o<2?`u32`:o<=4?`vec${o}<u32>`:`array<u32, ${o}>`,l=Zm(t,i),u=typeof l==`string`?l:l[1],d={indices:c,value:u,storage:typeof l==`string`?l:l[0],tensor:t},f=e=>typeof e==`string`?e:`${e}u`,p={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},m=a?`uniforms.`:``,h=`${m}${e}_shape`,g=`${m}${e}_strides`,_=``;for(let e=0;e<o-1;e++)_+=`
    let dim${e} = current / ${X(g,e,o)};
    let rest${e} = current % ${X(g,e,o)};
    indices[${e}] = dim${e};
    current = rest${e};
    `;_+=`indices[${o-1}] = current;`;let v=o<2?``:`
  fn o2i_${e}(offset: u32) -> ${d.indices} {
    var indices: ${d.indices};
    var current = offset;
    ${_}
    return indices;
  }`,y=t=>(p.offsetToIndices=!0,o<2?t:`o2i_${e}(${t})`),b=[];if(o>=2)for(let e=o-1;e>=0;e--)b.push(`${X(g,e,o)} * (indices[${e}])`);let x=o<2?``:`
  fn i2o_${e}(indices: ${d.indices}) -> u32 {
    return ${b.join(`+`)};
  }`,S=t=>(p.indicesToOffset=!0,o<2?t:`i2o_${e}(${t})`),C=(...e)=>o===0?`0u`:`${d.indices}(${e.map(f).join(`,`)})`,w=(e,t)=>o<2?`${e}`:`${X(e,t,o)}`,T=(e,t,n)=>o<2?`${e}=${n};`:`${X(e,t,o)}=${n};`,E={},D=(t,n)=>{p.broadcastedIndicesToOffset=!0;let r=`${n.name}broadcastedIndicesTo${e}Offset`;if(r in E)return`${r}(${t})`;let i=[];for(let e=o-1;e>=0;e--){let t=n.indicesGet(`outputIndices`,e+n.rank-o);i.push(`${w(g,e)} * (${t} % ${w(h,e)})`)}return E[r]=`fn ${r}(outputIndices: ${n.type.indices}) -> u32 {
             return ${i.length>0?i.join(`+`):`0u`};
           }`,`${r}(${t})`},ee=(t,n)=>(()=>{if(d.storage===d.value)return`${e}[${t}]=${n};`;if(d.storage===`vec2<u32>`&&d.value===`i32`)return`${e}[${t}]=vec2<u32>(u32(${n}), select(0u, 0xFFFFFFFFu, ${n} < 0));`;if(d.storage===`vec2<u32>`&&d.value===`u32`)return`${e}[${t}]=vec2<u32>(u32(${n}), 0u);`;if(d.storage===`u32`&&d.value===`vec4<bool>`)return`${e}[${t}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${n}));`;throw Error(`not supported combination of storage type ${d.storage} and value type ${d.value} yet`)})(),te=t=>(()=>{if(d.storage===d.value)return`${e}[${t}]`;if(d.storage===`vec2<u32>`&&d.value===`i32`)return`i32(${e}[${t}].x)`;if(d.storage===`vec2<u32>`&&d.value===`u32`)return`u32(${e}[${t}].x)`;if(d.storage===`u32`&&d.value===`vec4<bool>`)return`vec4<bool>(bool(${e}[${t}] & 0xFFu), bool(${e}[${t}] & 0xFF00u), bool(${e}[${t}] & 0xFF0000u), bool(${e}[${t}] & 0xFF000000u))`;throw Error(`not supported combination of storage type ${d.storage} and value type ${d.value} yet`)})(),O=o<2?``:`
  fn get_${e}ByIndices(indices: ${d.indices}) -> ${u} {
    return ${te(`i2o_${e}(indices)`)};
  }`,k=o<2?``:(()=>{let t=s.map(e=>`d${e}: u32`).join(`, `),n=s.map(e=>`d${e}`).join(`, `);return`
  fn get_${e}(${t}) -> ${u} {
    return get_${e}ByIndices(${C(n)});
  }`})(),ne=(...t)=>{if(t.length!==o)throw Error(`indices length must be ${o}`);let n=t.map(f).join(`,`);return o===0?te(`0u`):o===1?te(n[0]):(p.get=!0,p.getByIndices=!0,p.indicesToOffset=!0,`get_${e}(${n})`)},re=t=>o<2?te(t):(p.getByIndices=!0,p.indicesToOffset=!0,`get_${e}ByIndices(${t})`),ie=o<2?``:`
  fn set_${e}ByIndices(indices: ${d.indices}, value: ${u}) {
    ${ee(`i2o_${e}(indices)`,`value`)}
  }`,ae=o<2?``:(()=>{let t=s.map(e=>`d${e}: u32`).join(`, `),n=s.map(e=>`d${e}`).join(`, `);return`
  fn set_${e}(${t}, value: ${u}) {
    set_${e}ByIndices(${C(n)}, value);
  }`})();return{impl:()=>{let e=[],t=!1;return p.offsetToIndices&&(e.push(v),t=!0),p.indicesToOffset&&(e.push(x),t=!0),p.broadcastedIndicesToOffset&&(Object.values(E).forEach(t=>e.push(t)),t=!0),p.set&&(e.push(ae),t=!0),p.setByIndices&&(e.push(ie),t=!0),p.get&&(e.push(k),t=!0),p.getByIndices&&(e.push(O),t=!0),!a&&t&&e.unshift(`const ${h} = ${d.indices}(${n.join(`,`)});`,`const ${g} = ${d.indices}(${q.computeStrides(n).join(`,`)});`),e.join(`
`)},type:d,offsetToIndices:y,indicesToOffset:S,broadcastedIndicesToOffset:D,indices:C,indicesGet:w,indicesSet:T,set:(...t)=>{if(t.length!==o+1)throw Error(`indices length must be ${o}`);let n=t[o];if(typeof n!=`string`)throw Error(`value must be string`);let r=t.slice(0,o).map(f).join(`,`);return o===0?ee(`0u`,n):o===1?ee(r[0],n):(p.set=!0,p.setByIndices=!0,p.indicesToOffset=!0,`set_${e}(${r}, ${n})`)},setByOffset:ee,setByIndices:(t,n)=>o<2?ee(t,n):(p.setByIndices=!0,p.indicesToOffset=!0,`set_${e}ByIndices(${t}, ${n});`),get:ne,getByOffset:te,getByIndices:re,usage:r,name:e,strides:g,shape:h,rank:o}},Z=(e,t,n,r=1)=>ih(e,t,n,`input`,r),Q=(e,t,n,r=1)=>ih(e,t,n,`output`,r),ah=(e,t,n)=>ih(e,t,n,`atomicOutput`,1),oh=(e,t,n,r=1)=>ih(e,t,n,`internal`,r),sh=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e==`number`?`${e}u`:e}) { return; }`}mainStart(e=Xm){let t=typeof e==`number`?e:e[0],n=typeof e==`number`?1:e[1],r=typeof e==`number`?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||n>this.limits.maxComputeWorkgroupSizeY||r>this.limits.maxComputeWorkgroupSizeZ)throw Error(`workgroup size [${t}, ${n}, ${r}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*n*r>this.limits.maxComputeInvocationsPerWorkgroup)throw Error(`workgroup size [${t}, ${n}, ${r}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let i=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1;return`@compute @workgroup_size(${t}, ${n}, ${r})
  fn main(${i?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`}) {
    ${i?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*n*r}u + local_idx;`}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith(`uniforms.`)&&this.uniforms.push({name:e.shape.replace(`uniforms.`,``),type:`u32`,length:e.rank}),e.strides.startsWith(`uniforms.`)&&this.uniforms.push({name:e.strides.replace(`uniforms.`,``),type:`u32`,length:e.rank}))}declareVariable(e,t){if(e.usage===`internal`)throw Error(`cannot use internal variable with declareVariable(). use registerInternalVariables() instead.`);this.variables.push(e),this.appendVariableUniforms(e);let n=e.usage===`input`?`read`:`read_write`,r=e.usage===`atomicOutput`?`atomic<i32>`:e.type.storage;return`@group(0) @binding(${t}) var<storage, ${n}> ${e.name}: array<${r}>;`}declareVariables(...e){return e.map(e=>this.declareVariable(e,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!==`internal`)throw Error(`cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.`);this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(e=>this.registerInternalVariable(e)),this}registerUniform(e,t,n=1){return this.uniforms.push({name:e,type:t,length:n}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return``;let e=[];for(let{name:t,type:n,length:r}of this.uniforms)if(r&&r>4)n===`f16`?e.push(`@align(16) ${t}:array<mat2x4<${n}>, ${Math.ceil(r/8)}>`):e.push(`${t}:array<vec4<${n}>, ${Math.ceil(r/4)}>`);else{let i=r==null||r===1?n:`vec${r}<${n}>`;e.push(`${t}:${i}`)}return`
      struct Uniforms { ${e.join(`, `)} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=e=>[12,10,1,6][[`u32`,`f16`,`f32`,`i32`].indexOf(e)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},ch=(e,t)=>new sh(e,t)}),lh,uh,dh,fh,ph,mh,hh,gh,_h,vh=M(()=>{"use strict";K(),J(),Ym(),$(),lh=(e,t)=>{if(!e||e.length!==1)throw Error(`Transpose requires 1 input.`);if(t.length!==0&&t.length!==e[0].dims.length)throw Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},uh=(e,t)=>t.length===0?[...Array(e).keys()].reverse():t,dh=(e,t)=>q.sortBasedOnPerm(e,uh(e.length,t)),fh=(e,t,n,r)=>{let i=`fn perm(i: ${r.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`;for(let n=0;n<t;++n)i+=`a[${e[n]}]=i[${n}];`;return i+=`return a;}`},ph=(e,t)=>{let n=[],r=[];for(let i=0;i<e.length;++i)e[i]!==1&&n.push(e[i]),e[t[i]]!==1&&r.push(t[i]);return{newShape:n,newPerm:r}},mh=(e,t)=>{let n=0;for(let r=0;r<e.length;++r)if(t[e[r]]!==1){if(e[r]<n)return!1;n=e[r]}return!0},hh=(e,t)=>{let n=e.dataType,r=e.dims.length,i=uh(r,t),a=dh(e.dims,i),o=e.dims,s=a,c=r<2||mh(i,e.dims),l;if(c)return l=e=>{let t=Z(`input`,n,o,4),r=Q(`output`,n,s,4);return`
  ${e.registerUniform(`output_size`,`u32`).declareVariables(t,r)}
  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
    output[global_idx] = input[global_idx];
  }`},{name:`TransposeCopy`,shaderCache:{inputDependencies:[`type`]},getRunData:()=>{let t=q.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(t/64/4)},programUniforms:[{type:12,data:Math.ceil(t/4)}]}},getShaderSource:l};let{newShape:u,newPerm:d}=ph(e.dims,i),f=q.areEqual(d,[2,3,1]),p=q.areEqual(d,[3,1,2]);return u.length===2||f||p?(o=f?[u[0],u[1]*u[2]]:p?[u[0]*u[1],u[2]]:u,s=[o[1],o[0]],l=e=>{let t=Z(`a`,n,o.length),r=Q(`output`,n,s.length);return`
  ${e.registerUniform(`output_size`,`u32`).declareVariables(t,r)}
  var<workgroup> tile : array<array<${r.type.value}, 17>, 16>;
  ${e.mainStart([16,16,1])}
    let stride = (uniforms.output_shape[1] - 1) / 16 + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * 16u + local_id.x;
    let input_row = workgroup_id_x * 16u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${t.getByIndices(`${t.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * 16u + local_id.x;
    let output_row = workgroup_id_y * 16u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${r.setByIndices(`${r.type.indices}(output_row, output_col)`,`tile[local_id.x][local_id.y]`)}
    }
  }`},{name:`TransposeShared`,shaderCache:{inputDependencies:[`type`]},getRunData:()=>{let t=q.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(s[1]/16),y:Math.ceil(s[0]/16)},programUniforms:[{type:12,data:t},...Y(o,s)]}},getShaderSource:l}):(l=e=>{let t=Z(`a`,n,o.length),a=Q(`output`,n,s.length);return`
  ${e.registerUniform(`output_size`,`u32`).declareVariables(t,a)}

  ${fh(i,r,t,a)}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}

    let indices = ${a.offsetToIndices(`global_idx`)};
    let aIndices = perm(indices);

    ${a.setByOffset(`global_idx`,t.getByIndices(`aIndices`))}
  }`},{name:`Transpose`,shaderCache:{hint:`${t}`,inputDependencies:[`rank`]},getRunData:()=>{let t=q.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(t/64)},programUniforms:[{type:12,data:t},...Y(o,s)]}},getShaderSource:l})},gh=(e,t)=>{lh(e.inputs,t.perm),e.compute(hh(e.inputs[0],t.perm))},_h=e=>Jm({perm:e.perm})}),yh,bh,xh,Sh,Ch,wh,Th,Eh,Dh,Oh,kh,Ah,jh,Mh,Nh,Ph,Fh,Ih,Lh,Rh,zh,Bh=M(()=>{"use strict";K(),J(),$(),pg(),vh(),yh={max:`select(bestValue, candidate, candidate > bestValue)`,min:`select(bestValue, candidate, candidate < bestValue)`,mean:`bestValue + candidate`,sum:`bestValue + candidate`,prod:`bestValue * candidate`,sumSquare:`bestValue + candidate * candidate`,logSumExp:`bestValue + exp(candidate)`,l1:`bestValue + abs(candidate)`,l2:`bestValue + candidate * candidate`,logSum:`bestValue + candidate`},bh={max:`select(bestValue, candidate, candidate > bestValue)`,min:`select(bestValue, candidate, candidate < bestValue)`,mean:`bestValue + candidate`,sum:`bestValue + candidate`,prod:`bestValue * candidate`,sumSquare:`bestValue + candidate`,logSumExp:`bestValue + candidate`,l1:`bestValue + candidate`,l2:`bestValue + candidate`,logSum:`bestValue + candidate`},xh={max:`_A[offset]`,min:`_A[offset]`,mean:`0`,sum:`0`,prod:`1`,sumSquare:`0`,logSumExp:`0`,l1:`0`,l2:`0`,logSum:`0`},Sh={max:`bestValue`,min:`bestValue`,sum:`bestValue`,prod:`bestValue`,sumSquare:`bestValue`,logSumExp:`log(bestValue)`,l1:`bestValue`,l2:`sqrt(bestValue)`,logSum:`log(bestValue)`},Ch=(e,t)=>{let n=[];for(let r=t-e;r<t;++r)n.push(r);return n},wh=(e,t)=>{let n=[],r=e.length;for(let i=0;i<r;i++)t.indexOf(i)===-1&&n.push(e[i]);return[n,t.map(t=>e[t])]},Th=(e,t)=>{let n=e.length+t.length,r=[],i=0;for(let a=0;a<n;a++)t.indexOf(a)===-1?r.push(e[i++]):r.push(1);return r},Eh=(e,t)=>{for(let n=0;n<e.length;++n)if(e[e.length-n-1]!==t-1-n)return!1;return!0},Dh=(e,t)=>{let n=[];if(!Eh(e,t)){for(let r=0;r<t;++r)e.indexOf(r)===-1&&n.push(r);e.forEach(e=>n.push(e))}return n},Oh=(e,t,n,r,i,a,o)=>{let s=n[0].dims,c=q.size(a),l=q.size(o),u=Z(`_A`,n[0].dataType,s),d=Q(`output`,i,a),f=64;c===1&&(f=256);let p=`
          var<workgroup> aBestValues : array<f32, ${f}>;
       `;return{name:e,shaderCache:{hint:`${t};${f}`,inputDependencies:[`type`]},getShaderSource:e=>`
        ${e.registerUniform(`reduceSize`,`u32`).declareVariables(u,d)}
        ${p}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${e.mainStart(f)}

          let outputIndex = global_idx / ${f};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${xh[r]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${f}) {
           let candidate = f32(${u.getByOffset(`offset + k`)});
           bestValue = ${yh[r]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${f}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${bh[r]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${d.setByOffset(`outputIndex`,`${r===`mean`?`${d.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${d.type.storage}(${Sh[r]})`}`)};
         }
        }`,getRunData:()=>({outputs:[{dims:a,dataType:i}],dispatchGroup:{x:c},programUniforms:[{type:12,data:l}]})}},kh=(e,t,n,r)=>{let i=e.inputs.length===1?n:Wh(e.inputs,n),a=i.axes;a.length===0&&!i.noopWithEmptyAxes&&(a=e.inputs[0].dims.map((e,t)=>t));let o=q.normalizeAxes(a,e.inputs[0].dims.length),s=o,c=e.inputs[0],l=Dh(s,e.inputs[0].dims.length);l.length>0&&(c=e.compute(hh(e.inputs[0],l),{inputs:[0],outputs:[-1]})[0],s=Ch(s.length,c.dims.length));let[u,d]=wh(c.dims,s),f=u;i.keepDims&&(f=Th(u,o)),e.compute(Oh(t,i.cacheKey,[c],r,e.inputs[0].dataType,f,d),{inputs:[c]})},Ah=(e,t)=>{kh(e,`ReduceMeanShared`,t,`mean`)},jh=(e,t)=>{kh(e,`ReduceL1Shared`,t,`l1`)},Mh=(e,t)=>{kh(e,`ReduceL2Shared`,t,`l2`)},Nh=(e,t)=>{kh(e,`ReduceLogSumExpShared`,t,`logSumExp`)},Ph=(e,t)=>{kh(e,`ReduceMaxShared`,t,`max`)},Fh=(e,t)=>{kh(e,`ReduceMinShared`,t,`min`)},Ih=(e,t)=>{kh(e,`ReduceProdShared`,t,`prod`)},Lh=(e,t)=>{kh(e,`ReduceSumShared`,t,`sum`)},Rh=(e,t)=>{kh(e,`ReduceSumSquareShared`,t,`sumSquare`)},zh=(e,t)=>{kh(e,`ReduceLogSumShared`,t,`logSum`)}}),Vh,Hh,Uh,Wh,Gh,Kh,qh,Jh,Yh,Xh,Zh,Qh,$h,eg,tg,ng,rg,ig,ag,og,sg,cg,lg,ug,dg,fg,pg=M(()=>{"use strict";K(),J(),Ym(),$(),Bh(),Vh=e=>{if(!e||e.length===0||e.length>2)throw Error(`Reduce op requires 1 or 2 inputs.`);if(e.length===2&&e[1].dims.length!==1)throw Error(`Invalid axes input dims.`)},Hh=e=>[``,``,`var value = ${e.getByIndices(`input_indices`)};`,``],Uh=(e,t,n,r,i,a,o=!1,s=!1)=>{let c=[],l=n[0].dims,u=l.length,d=q.normalizeAxes(i,u),f=!s&&d.length===0;l.forEach((e,t)=>{f||d.indexOf(t)>=0?o&&c.push(1):c.push(e)});let p=c.length,m=q.size(c);return{name:e,shaderCache:t,getShaderSource:e=>{let t=[],i=Z(`_A`,n[0].dataType,u),s=Q(`output`,a,p),c=r(i,s,d),m=c[2];for(let e=0,n=0;e<u;e++)f||d.indexOf(e)>=0?(o&&n++,m=`for(var j${e}: u32 = 0; j${e} < ${l[e]}; j${e}++) {
                  ${c[2].includes(`last_index`)?`let last_index = j${e};`:``}
                  ${i.indicesSet(`input_indices`,e,`j${e}`)}
                  ${m}
                }`):(t.push(`${i.indicesSet(`input_indices`,e,s.indicesGet(`output_indices`,n))};`),n++);return`

        ${e.registerUniform(`output_size`,`u32`).declareVariables(i,s)}

        ${e.mainStart()}
          ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
          var input_indices: ${i.type.indices};
          let output_indices = ${s.offsetToIndices(`global_idx`)};

          ${t.join(`
`)}
          ${c[0]}       // init ops for reduce max/min
          ${c[1]}
          ${m}
          ${c[3]}
          ${c.length===4?s.setByOffset(`global_idx`,`value`):c.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:c,dataType:a}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},...Y(l,c)]})}},Wh=(e,t)=>{let n=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(e=>n.push(Number(e))),Jm({axes:n,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Gh=(e,t,n,r)=>{let i=e.inputs,a=i.length===1?n:Wh(i,n);e.compute(Uh(t,{hint:a.cacheKey,inputDependencies:[`rank`]},[i[0]],a.noopWithEmptyAxes&&a.axes.length===0?Hh:r,a.axes,i[0].dataType,a.keepDims,a.noopWithEmptyAxes),{inputs:[0]})},Kh=(e,t)=>{Vh(e.inputs),Gh(e,`ReduceLogSum`,t,(e,t)=>[`var value = ${t.type.storage}(0);`,``,`value += ${e.getByIndices(`input_indices`)};`,`value = log(value);`])},qh=(e,t)=>{Vh(e.inputs),Gh(e,`ReduceL1`,t,(e,t)=>[`var value = ${t.type.storage}(0);`,``,`value += abs(${e.getByIndices(`input_indices`)});`,``])},Jh=(e,t)=>{Vh(e.inputs),Gh(e,`ReduceL2`,t,(e,t)=>[`var t = ${t.type.value}(0); var value = ${t.type.value}(0);`,``,`t = ${e.getByIndices(`input_indices`)}; value += (t * t);`,`value = sqrt(value);`])},Yh=(e,t)=>{Vh(e.inputs),Gh(e,`ReduceLogSumExp`,t,(e,t)=>[`var value = ${t.type.storage}(0);`,``,`value += exp(${e.getByIndices(`input_indices`)});`,`value = log(value);`])},Xh=(e,t)=>{Vh(e.inputs),Gh(e,`ReduceMax`,t,(e,t,n)=>{let r=[];for(let t=0;t<e.rank;t++)(n.indexOf(t)>=0||n.length===0)&&r.push(e.indicesSet(`input_indices`,t,0));return[`${r.join(`
`)}`,`var value = ${e.getByIndices(`input_indices`)};`,`value = max(value, ${e.getByIndices(`input_indices`)});`,``]})},Zh=(e,t)=>{Vh(e.inputs),Gh(e,`ReduceMean`,t,(t,n,r)=>{let i=1;for(let n=0;n<t.rank;n++)(r.indexOf(n)>=0||r.length===0)&&(i*=e.inputs[0].dims[n]);return[`var sum = f32(0);`,``,`sum += f32(${t.getByIndices(`input_indices`)});`,`let value = ${n.type.value}(sum / ${i});`]})},Qh=(e,t)=>{Vh(e.inputs),Gh(e,`ReduceMin`,t,(e,t,n)=>{let r=[];for(let t=0;t<e.rank;t++)(n.indexOf(t)>=0||n.length===0)&&r.push(`input_indices[${t}] = 0;`);return[`${r.join(`
`)}`,`var value = ${e.getByIndices(`input_indices`)};`,`value = min(value, ${e.getByIndices(`input_indices`)});`,``]})},$h=(e,t)=>{Vh(e.inputs),Gh(e,`ReduceProd`,t,(e,t)=>[`var value = ${t.type.storage}(1);`,``,`value *= ${e.getByIndices(`input_indices`)};`,``])},eg=(e,t)=>{Vh(e.inputs),Gh(e,`ReduceSum`,t,(e,t)=>[`var value = ${t.type.storage}(0);`,``,`value += ${e.getByIndices(`input_indices`)};`,``])},tg=(e,t)=>{Vh(e.inputs),Gh(e,`ReduceSumSquare`,t,(e,t)=>[`var t = ${t.type.value}(0); var value = ${t.type.value}(0);`,``,`t = ${e.getByIndices(`input_indices`)}; value += t * t;`,``])},ng=(e,t,n)=>{if(t.length===0)return n;let r=1,i=1;for(let n=0;n<t.length;n++)t.indexOf(n)===-1?r*=e[n]:i*=e[n];return i<32&&r>1024},rg=(e,t)=>{ng(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Zh(e,t):Ah(e,t)},ig=(e,t)=>{ng(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?qh(e,t):jh(e,t)},ag=(e,t)=>{ng(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Jh(e,t):Mh(e,t)},og=(e,t)=>{ng(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Yh(e,t):Nh(e,t)},sg=(e,t)=>{ng(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Xh(e,t):Ph(e,t)},cg=(e,t)=>{ng(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Qh(e,t):Fh(e,t)},lg=(e,t)=>{ng(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?$h(e,t):Ih(e,t)},ug=(e,t)=>{ng(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?eg(e,t):Lh(e,t)},dg=(e,t)=>{ng(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?tg(e,t):Rh(e,t)},fg=(e,t)=>{ng(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Kh(e,t):zh(e,t)}}),mg,hg,gg,_g,vg=M(()=>{"use strict";K(),Ym(),pg(),mg=e=>{if(!e||e.length===0||e.length>2)throw Error(`ArgMinMaxOp op requires 1 or 2 inputs.`);if(e[0].dataType!==1)throw Error(`Invalid input type.`)},hg=(e,t)=>{mg(e.inputs),e.compute(Uh(`ArgMin`,{hint:t.cacheKey,inputDependencies:[`rank`]},[e.inputs[0]],(e,n,r)=>{let i=[];for(let t=0;t<e.rank;t++)(r.indexOf(t)>=0||r.length===0)&&i.push(`input_indices[${t}] = 0;`);return[`${i.join(`
`)}`,`var value = ${e.getByIndices(`input_indices`)};
var best_index : i32 = 0;`,`if (${e.getByIndices(`input_indices`)} ${t.selectLastIndex>0?`<=`:`<`} value) {
         value = ${e.getByIndices(`input_indices`)};
         best_index = i32(last_index);
       }`,``,n.setByOffset(`global_idx`,`best_index`)]},[t.axis],7,t.keepDims),{inputs:[0]})},gg=(e,t)=>{mg(e.inputs),e.compute(Uh(`argMax`,{hint:t.cacheKey,inputDependencies:[`rank`]},[e.inputs[0]],(e,n,r)=>{let i=[];for(let t=0;t<e.rank;t++)(r.indexOf(t)>=0||r.length===0)&&i.push(`input_indices[${t}] = 0;`);return[`${i.join(`
`)}`,`var value = ${e.getByIndices(`input_indices`)};
var best_index : i32 = 0;`,`if (${e.getByIndices(`input_indices`)} ${t.selectLastIndex>0?`>=`:`>`} value) {
         value = ${e.getByIndices(`input_indices`)};
         best_index = i32(last_index);
       }`,``,n.setByOffset(`global_idx`,`best_index`)]},[t.axis],7,t.keepDims),{inputs:[0]})},_g=e=>Jm(e)}),yg,bg,xg,Sg,Cg,wg,Tg,Eg,Dg=M(()=>{"use strict";K(),J(),Im(),$(),yg=(e,t)=>{let n=e[0],r=e[1],i=e[2],a=e[3],o=e[4],s=e[5];if(o&&s)throw Error(`Attention cannot have both past and attention_bias`);if(n.dims.length!==3)throw Error(`Input "input" must have 3 dimensions`);let c=n.dims[0],l=n.dims[1],u=n.dims[2];if(i.dims.length!==1)throw Error(`Input "bias" is expected to have 1 dimensions`);if(r.dims.length!==2)throw Error(`Input "weights" is expected to have 2 dimensions`);if(r.dims[0]!==u)throw Error(`Input 1 dimension 0 should have same length as dimension 2 of input 0`);if(i.dims[0]!==r.dims[1])throw Error(`Input "bias" dimension 0 should have same length as dimension 1 of input "weights"`);let d=i.dims[0]/3,f=d,p=f;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw Error(`qkv_hidden_sizes attribute should have 3 elements`);for(let e of t.qkvHiddenSizes)if(e%t.numHeads!==0)throw Error(`qkv_hidden_sizes should be divisible by num_heads`);d=t.qkvHiddenSizes[0],f=t.qkvHiddenSizes[1],p=t.qkvHiddenSizes[2]}let m=l;if(d!==f)throw Error(`qkv_hidden_sizes first element should be same as the second`);if(i.dims[0]!==d+f+p)throw Error(`Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes`);let h=0;if(o){if(f!==p)throw Error(`Input "past" expect k_hidden_size == v_hidden_size`);if(o.dims.length!==5)throw Error(`Input "past" must have 5 dimensions`);if(o.dims[0]!==2)throw Error(`Input "past" first dimension must be 2`);if(o.dims[1]!==c)throw Error(`Input "past" second dimension must be batch_size`);if(o.dims[2]!==t.numHeads)throw Error(`Input "past" third dimension must be num_heads`);if(o.dims[4]!==f/t.numHeads)throw Error(`Input "past" fifth dimension must be k_hidden_size / num_heads`);t.pastPresentShareBuffer||(h=o.dims[3])}let g=m+h;if(a)throw Error(`Mask not supported`);if(o)throw Error(`past is not supported`);if(s){if(s.dims.length!==4)throw Error(`Input "attention_bias" must have 4 dimensions`);if(s.dims[0]!==c||s.dims[1]!==t.numHeads||s.dims[2]!==l||s.dims[3]!==g)throw Error(`Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)`)}return{batchSize:c,sequenceLength:l,pastSequenceLength:h,kvSequenceLength:m,totalSequenceLength:g,maxSequenceLength:-1,inputHiddenSize:u,hiddenSize:d,vHiddenSize:p,headSize:Math.floor(d/t.numHeads),vHeadSize:Math.floor(p/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:0,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},bg=(e,t,n)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset(`0`)});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset(`batchIdx`)}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${n?`let past_sequence_length = uniforms.past_sequence_length`:``};
    let present_sequence_length = total_sequence_length;
    `,xg=(e,t,n,r,i,a,o,s)=>{let c=eh(o?1:a),l=64,u=a/c;u<l&&(l=32);let d=Math.ceil(a/c/l),f=[{type:12,data:t},{type:12,data:n},{type:12,data:r},{type:12,data:i},{type:12,data:u},{type:12,data:d}],p=Qm(e.dataType,c),m=$m(1,c),h=[`type`];return o&&h.push(`type`),s&&h.push(`type`),{name:`AttentionProbsSoftmax`,shaderCache:{hint:`${l};${p};${c}`,inputDependencies:h},getShaderSource:t=>{let n=Q(`x`,e.dataType,e.dims,c),r=[n],i=o?Z(`seq_lens`,o.dataType,o.dims):void 0;i&&r.push(i);let a=s?Z(`total_sequence_length_input`,s.dataType,s.dims):void 0;a&&r.push(a);let u=$m(e.dataType);return`
  var<workgroup> thread_max: array<f32, ${l}>;
  var<workgroup> thread_sum: array<f32, ${l}>;
  ${t.registerUniforms([{name:`batch_size`,type:`u32`},{name:`num_heads`,type:`u32`},{name:`past_sequence_length`,type:`u32`},{name:`sequence_length`,type:`u32`},{name:`total_sequence_length`,type:`u32`},{name:`elements_per_thread`,type:`u32`}]).declareVariables(...r)}
  ${t.mainStart([l,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${bg(i,a,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${l}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${o?`u32(past_sequence_length + workgroup_id.y + 1)`:`total_sequence_length`};
    var thread_max_vector = ${m}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${m}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(c){case 1:return`thread_max_vector`;case 2:return`max(thread_max_vector.x, thread_max_vector.y)`;case 4:return`max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))`;default:throw Error(`Unsupported components: ${c}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${l}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${m}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${m}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(c){case 1:return`sum_vector`;case 2:return`sum_vector.x + sum_vector.y`;case 4:return`sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w`;default:throw Error(`Unsupported components: ${c}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${l}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${n.type.value}(${u}(1.0) / ${u}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${m}(x[offset + i]);
        x[offset + i] = ${n.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${o?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${n.type.value}(${u}(0));
        }`:``};
  }`},getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:i,z:t*n},programUniforms:f})}},Sg=(e,t,n,r,i,a,o,s,c)=>{let l=o+a.kvSequenceLength,u=[a.batchSize,a.numHeads,a.sequenceLength,l],d=e>1&&r,f=a.kvNumHeads?a.kvNumHeads:a.numHeads,p=d?[a.batchSize,f,l,a.headSize]:void 0,m=a.nReps?a.nReps:1,h=a.scale===0?1/Math.sqrt(a.headSize):a.scale,g=eh(a.headSize),_=a.headSize/g,v={x:Math.ceil(l/12),y:Math.ceil(a.sequenceLength/12),z:a.batchSize*a.numHeads},y=[{type:12,data:a.sequenceLength},{type:12,data:_},{type:12,data:l},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:1,data:h},{type:12,data:o},{type:12,data:a.kvSequenceLength},{type:12,data:m}],b=d&&r&&q.size(r.dims)>0,x=[`type`,`type`];b&&x.push(`type`),i&&x.push(`type`),s&&x.push(`type`),c&&x.push(`type`);let S=[{dims:u,dataType:t.dataType,gpuDataType:0}];return d&&S.push({dims:p,dataType:t.dataType,gpuDataType:0}),{name:`AttentionProbs`,shaderCache:{hint:`${g};${i!==void 0};${r!==void 0};${e}`,inputDependencies:x},getRunData:()=>({outputs:S,dispatchGroup:v,programUniforms:y}),getShaderSource:e=>{let a=Z(`q`,t.dataType,t.dims,g),o=[a,Z(`key`,n.dataType,n.dims,g)];if(b){let e=Z(`past_key`,r.dataType,r.dims,g);o.push(e)}i&&o.push(Z(`attention_bias`,i.dataType,i.dims));let l=s?Z(`seq_lens`,s.dataType,s.dims):void 0;l&&o.push(l);let f=c?Z(`total_sequence_length_input`,c.dataType,c.dims):void 0;f&&o.push(f);let h=Q(`output`,t.dataType,u),_=[h];d&&_.push(Q(`present_key`,t.dataType,p,g));let v=$m(1,g);return`
  const TILE_SIZE = 12u;

  var<workgroup> tileQ: array<${a.type.storage}, 144>;
  var<workgroup> tileK: array<${a.type.storage}, 144>;
  ${e.registerUniforms([{name:`M`,type:`u32`},{name:`K`,type:`u32`},{name:`N`,type:`u32`},{name:`num_heads`,type:`u32`},{name:`head_size`,type:`u32`},{name:`alpha`,type:`f32`},{name:`past_sequence_length`,type:`u32`},{name:`kv_sequence_length`,type:`u32`},{name:`n_reps`,type:`u32`}]).declareVariables(...o,..._)}
  ${e.mainStart([12,12,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${m===1?`headIdx`:`headIdx / uniforms.n_reps`};
    let kv_num_heads = ${m===1?`uniforms.num_heads`:`uniforms.num_heads / uniforms.n_reps`};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${bg(l,f,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${b&&d?`let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;`:``};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${d?`let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;`:``}
    var value = ${v}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${b&&d?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${d?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:``}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${v}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(g){case 1:return`value`;case 2:return`value.x + value.y`;case 4:return`value.x + value.y + value.z + value.w`;default:throw Error(`Unsupported components: ${g}`)}})()};
        output[outputIdx] = ${h.type.value} (sum * uniforms.alpha) + ${i?`attention_bias[outputIdx]`:`0.0`};
    }
  }`}}},Cg=(e,t,n,r,i,a,o=void 0,s=void 0)=>{let c=a+i.kvSequenceLength,l=i.nReps?i.nReps:1,u=i.vHiddenSize*l,d=e>1&&r,f=i.kvNumHeads?i.kvNumHeads:i.numHeads,p=d?[i.batchSize,f,c,i.headSize]:void 0,m=[i.batchSize,i.sequenceLength,u],h={x:Math.ceil(i.vHeadSize/12),y:Math.ceil(i.sequenceLength/12),z:i.batchSize*i.numHeads},g=[{type:12,data:i.sequenceLength},{type:12,data:c},{type:12,data:i.vHeadSize},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:12,data:u},{type:12,data:a},{type:12,data:i.kvSequenceLength},{type:12,data:l}],_=d&&r&&q.size(r.dims)>0,v=[`type`,`type`];_&&v.push(`type`),o&&v.push(`type`),s&&v.push(`type`);let y=[{dims:m,dataType:t.dataType,gpuDataType:0}];return d&&y.push({dims:p,dataType:t.dataType,gpuDataType:0}),{name:`AttentionScore`,shaderCache:{hint:`${r!==void 0};${e}`,inputDependencies:v},getRunData:()=>({outputs:y,dispatchGroup:h,programUniforms:g}),getShaderSource:e=>{let i=Z(`probs`,t.dataType,t.dims),a=[i,Z(`v`,n.dataType,n.dims)];_&&a.push(Z(`past_value`,r.dataType,r.dims));let c=o?Z(`seq_lens`,o.dataType,o.dims):void 0;o&&a.push(c);let u=s?Z(`total_sequence_length_input`,s.dataType,s.dims):void 0;s&&a.push(u);let f=[Q(`output`,t.dataType,m)];return d&&f.push(Q(`present_value`,t.dataType,p)),`
  const TILE_SIZE = 12u;
  var<workgroup> tileQ: array<${i.type.value}, 144>;
  var<workgroup> tileV: array<${i.type.value}, 144>;
  ${e.registerUniforms([{name:`M`,type:`u32`},{name:`K`,type:`u32`},{name:`N`,type:`u32`},{name:`num_heads`,type:`u32`},{name:`head_size`,type:`u32`},{name:`v_hidden_size`,type:`u32`},{name:`past_sequence_length`,type:`u32`},{name:`kv_sequence_length`,type:`u32`},{name:`n_reps`,type:`u32`}]).declareVariables(...a,...f)}
  ${e.mainStart([12,12,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${l===1?`headIdx`:`headIdx / uniforms.n_reps`};
   let kv_num_heads = ${l===1?`uniforms.num_heads`:`uniforms.num_heads / uniforms.n_reps`};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${bg(c,u,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${_&&d?`let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;`:``};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${d?`let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;`:``}
   var value = ${i.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${_&&d?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${d?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:``}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`}}},wg=(e,t,n,r,i,a,o,s,c,l,u=void 0,d=void 0)=>{let f=Math.min(e.outputCount,1+ +!!o+ +!!s),p=f>1?o:void 0,m=f>1?s:void 0,h=f>1?l.pastSequenceLength:0,g=h+l.kvSequenceLength,_=c&&q.size(c.dims)>0?c:void 0,v=[t,n];p&&q.size(p.dims)>0&&v.push(p),_&&v.push(_),u&&v.push(u),d&&v.push(d);let y=e.compute(Sg(f,t,n,p,_,l,h,u,d),{inputs:v,outputs:f>1?[-1,1]:[-1]})[0];e.compute(xg(y,l.batchSize,l.numHeads,h,l.sequenceLength,g,u,d),{inputs:u&&d?[y,u,d]:[y],outputs:[]});let b=[y,r];m&&q.size(m.dims)>0&&b.push(m),u&&b.push(u),d&&b.push(d),e.compute(Cg(f,y,r,m,l,h,u,d),{inputs:b,outputs:f>1?[0,2]:[0]})},Tg=(e,t)=>{let n=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],r=t.sequenceLength,i=t.inputHiddenSize,a=t.headSize,o={x:Math.ceil(t.headSize/12),y:Math.ceil(t.sequenceLength/12),z:t.batchSize*t.numHeads},s=[e.inputs[0],e.inputs[1],e.inputs[2]],c=[{type:12,data:r},{type:12,data:i},{type:12,data:a},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}];return e.compute({name:`AttentionPrepare`,shaderCache:{inputDependencies:[`type`,`type`,`type`]},getRunData:()=>({outputs:[{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:c}),getShaderSource:e=>{let t=Q(`output_q`,s[0].dataType,n),r=Q(`output_k`,s[0].dataType,n),i=Q(`output_v`,s[0].dataType,n),a=Z(`input`,s[0].dataType,s[0].dims),o=Z(`weight`,s[1].dataType,s[1].dims),c=Z(`bias`,s[2].dataType,s[2].dims),l=a.type.storage;return`
  const TILE_SIZE = 12u;
  var<workgroup> tileInput: array<${l}, 144>;
  var<workgroup> tileWeightQ: array<${l}, 144>;
  var<workgroup> tileWeightK: array<${l}, 144>;
  var<workgroup> tileWeightV: array<${l}, 144>;
  ${e.registerUniforms([{name:`M`,type:`u32`},{name:`K`,type:`u32`},{name:`N`,type:`u32`},{name:`num_heads`,type:`u32`},{name:`head_size`,type:`u32`},{name:`hidden_size`,type:`u32`},{name:`ldb`,type:`u32`}]).declareVariables(a,o,c,t,r,i)}
  ${e.mainStart([12,12,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${l}(0);
    var valueK = ${l}(0);
    var valueV = ${l}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`}},{inputs:s,outputs:[-1,-1,-1]})},Eg=(e,t)=>{let n=yg(e.inputs,t),[r,i,a]=Tg(e,n);return wg(e,r,i,a,e.inputs[4],void 0,void 0,void 0,e.inputs[5],n)}}),Og,kg,Ag,jg,Mg=M(()=>{"use strict";jt(),K(),J(),Ym(),$(),Og=(e,t)=>{if(!e||e.length!==5)throw Error(`BatchNormalization requires 5 inputs`);let n=(e,t,n)=>{let r=t.length;if(r!==e.length)throw Error(`${n}: num dimensions != ${r}`);t.forEach((t,r)=>{if(t!==e[r])throw Error(`${n}: dim[${r}] do not match`)})};if(e[0].dims.length>1){let r=t.format===`NHWC`?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);n(e[1].dims,r,`Invalid input scale`),n(e[2].dims,r,`Invalid input B`),n(e[3].dims,r,`Invalid input mean`),n(e[4].dims,r,`Invalid input var`)}else n(e[1].dims,[1],`Invalid input scale`),n(e[2].dims,[1],`Invalid input B`),n(e[3].dims,[1],`Invalid input mean`),n(e[4].dims,[1],`Invalid input var`)},kg=(e,t)=>{let{epsilon:n,spatial:r,format:i}=t,a=e[0].dims,o=r?eh(a[a.length-1]):1,s=i===`NHWC`&&a.length>1?o:1,c=q.size(a)/o,l=r,u=l?a.length:a,d=Z(`x`,e[0].dataType,e[0].dims,o),f=Z(`scale`,e[1].dataType,e[1].dims,s),p=Z(`bias`,e[2].dataType,e[2].dims,s),m=Z(`inputMean`,e[3].dataType,e[3].dims,s),h=Z(`inputVar`,e[4].dataType,e[4].dims,s),g=Q(`y`,e[0].dataType,u,o),_=()=>{let e=``;if(r)e=`let cOffset = ${a.length===1?`0u`:i===`NHWC`?`outputIndices[${a.length-1}] / ${o}`:`outputIndices[1]`};`;else if(i===`NCHW`)e=`
            ${g.indicesSet(`outputIndices`,`0`,`0`)}
            let cOffset = ${g.indicesToOffset(`outputIndices`)};`;else{e=`var cIndices = ${f.type.indices}(0);
                       cIndices[0] = outputIndices[${a.length-1}];`;for(let t=1;t<f.rank;t++)e+=`cIndices[${t}] = outputIndices[${t}];`;e+=`let cOffset = ${f.indicesToOffset(`cIndices`)};`}return e};return{name:`BatchNormalization`,shaderCache:{hint:`${t.epsilon}_${t.format}_${r}_${o}`,inputDependencies:l?[`rank`,`type`,`type`,`type`,`type`]:void 0},getShaderSource:e=>`
  const epsilon = ${n};
  ${e.registerUniform(`outputSize`,`u32`).declareVariables(d,f,p,m,h,g)}
  ${e.mainStart()}
  ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
    var outputIndices = ${g.offsetToIndices(`global_idx * ${o}`)};
    ${_()}
    let scale = ${f.getByOffset(`cOffset`)};
    let bias = ${p.getByOffset(`cOffset`)};
    let inputMean = ${m.getByOffset(`cOffset`)};
    let inputVar = ${h.getByOffset(`cOffset`)};
    let x = ${d.getByOffset(`global_idx`)};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${g.setByOffset(`global_idx`,`value`)}
  }`,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:l?[{type:12,data:c},...Y(a)]:[{type:12,data:c}]})}},Ag=e=>Jm(e),jg=(e,t)=>{let{inputs:n,outputCount:r}=e,i=Ag({...t,outputCount:r});if(F.webgpu.validateInputContent&&Og(n,i),t.trainingMode)throw Error(`BatchNormalization trainingMode is not supported yet.`);e.compute(kg(n,i))}}),Ng,Pg,Fg,Ig=M(()=>{"use strict";J(),$(),Ng=e=>{if(e[0].dims.length!==3)throw Error(`input should have 3 dimensions`);if(![320,640,1280].includes(e[0].dims[2]))throw Error(`number of channels should be 320, 640 or 1280`);if(e[1].dims.length!==1)throw Error(`bias is expected to have 1 dimensions`);if(e[0].dims[2]!==e[1].dims[0])throw Error(`last dimension of input and bias are not the same`)},Pg=e=>{let t=e[0].dims,n=e[0].dims[2],r=q.size(t)/4,i=e[0].dataType,a=Z(`input`,i,t,4),o=Z(`bias`,i,[n],4),s=Z(`residual`,i,t,4),c=Q(`output`,i,t,4);return{name:`BiasAdd`,getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)}}),getShaderSource:e=>`
  const channels = ${n}u / 4;
  ${e.declareVariables(a,o,s,c)}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(r)}
    let value = ${a.getByOffset(`global_idx`)}
      + ${o.getByOffset(`global_idx % channels`)} + ${s.getByOffset(`global_idx`)};
    ${c.setByOffset(`global_idx`,`value`)}
  }`}},Fg=e=>{Ng(e.inputs),e.compute(Pg(e.inputs))}}),Lg,Rg,zg,Bg,Vg,Hg,Ug,Wg,Gg,Kg,qg,Jg,Yg,Xg,Zg,Qg,$g,e_,t_,n_,r_,i_,a_,o_,s_,c_,l_,u_,d_,f_,p_,m_,h_,g_,__,v_,y_,b_,x_,S_,C_,w_,T_,E_,D_,O_,k_=M(()=>{"use strict";K(),J(),Ym(),$(),Lg=(e,t,n,r,i,a,o)=>{let s=Math.ceil(t/4),c=``;c=typeof i==`string`?`${i}(a)`:i(`a`);let l=Z(`inputData`,n,[s],4),u=Q(`outputData`,r,[s],4),d=[{name:`vec_size`,type:`u32`}];return o&&d.push(...o),`
      ${e.registerUniforms(d).declareVariables(l,u)}

  ${a??``}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.vec_size`)}

    let a = ${l.getByOffset(`global_idx`)};
    ${u.setByOffset(`global_idx`,c)}
  }`},Rg=(e,t,n,r,i,a=e.dataType,o,s)=>{let c=[{type:12,data:Math.ceil(q.size(e.dims)/4)}];return o&&c.push(...o),{name:t,shaderCache:{hint:i,inputDependencies:[`type`]},getShaderSource:t=>Lg(t,q.size(e.dims),e.dataType,a,n,r,s),getRunData:t=>({outputs:[{dims:e.dims,dataType:a}],dispatchGroup:{x:Math.ceil(q.size(t[0].dims)/64/4)},programUniforms:c})}},zg=e=>{e.compute(Rg(e.inputs[0],`Abs`,`abs`))},Bg=e=>{e.compute(Rg(e.inputs[0],`Acos`,`acos`))},Vg=e=>{e.compute(Rg(e.inputs[0],`Acosh`,`acosh`))},Hg=e=>{e.compute(Rg(e.inputs[0],`Asin`,`asin`))},Ug=e=>{e.compute(Rg(e.inputs[0],`Asinh`,`asinh`))},Wg=e=>{e.compute(Rg(e.inputs[0],`Atan`,`atan`))},Gg=e=>{e.compute(Rg(e.inputs[0],`Atanh`,`atanh`))},Kg=e=>Jm(e),qg=(e,t)=>{let n;switch(t.to){case 10:n=`vec4<f16>`;break;case 1:n=`vec4<f32>`;break;case 12:n=`vec4<u32>`;break;case 6:n=`vec4<i32>`;break;case 9:n=`vec4<bool>`;break;default:throw RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(Rg(e.inputs[0],`Cast`,n,void 0,t.cacheKey,t.to))},Jg=e=>{let t,n,r=e.length>=2&&e[1].data!==0,i=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=r?e[1].getFloat32Array()[0]:-34028234663852886e22,n=i?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=r?e[1].getUint16Array()[0]:64511,n=i?e[2].getUint16Array()[0]:31743;break;default:throw Error(`Unsupport data type`)}return Jm({min:t,max:n})},Yg=(e,t)=>{let n=t||Jg(e.inputs),r=$m(e.inputs[0].dataType);e.compute(Rg(e.inputs[0],`Clip`,e=>`clamp(${e}, vec4<${r}>(uniforms.min), vec4<${r}>(uniforms.max))`,void 0,n.cacheKey,void 0,[{type:e.inputs[0].dataType,data:n.min},{type:e.inputs[0].dataType,data:n.max}],[{name:`min`,type:r},{name:`max`,type:r}]),{inputs:[0]})},Xg=e=>{e.compute(Rg(e.inputs[0],`Ceil`,`ceil`))},Zg=e=>{e.compute(Rg(e.inputs[0],`Cos`,`cos`))},Qg=e=>{e.compute(Rg(e.inputs[0],`Cosh`,`cosh`))},$g=e=>Jm(e),e_=(e,t)=>{let n=$m(e.inputs[0].dataType);e.compute(Rg(e.inputs[0],`Elu`,e=>`elu_vf32(${e})`,`
  const elu_alpha_ = ${n}(${t.alpha});

  fn elu_f32(a: ${n}) -> ${n} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${n}>) -> vec4<${n}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},t_=(e=`f32`)=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,n_=e=>{let t=$m(e.inputs[0].dataType);e.compute(Rg(e.inputs[0],`Erf`,e=>`erf_vf32(${e})`,t_(t)))},r_=e=>{e.compute(Rg(e.inputs[0],`Exp`,`exp`))},i_=e=>{e.compute(Rg(e.inputs[0],`Floor`,`floor`))},a_=e=>{let t=$m(e.inputs[0].dataType);e.compute(Rg(e.inputs[0],`Gelu`,e=>`0.5 * ${e} * (1.0 + erf_vf32(${e} * 0.7071067811865475))`,t_(t)))},o_=(e,t)=>{let n=$m(e.inputs[0].dataType);e.compute(Rg(e.inputs[0],`LeakyRelu`,e=>`select(leaky_relu_alpha_ * ${e}, ${e}, ${e} >= vec4<${n}>(0.0))`,`const leaky_relu_alpha_ = ${n}(${t.alpha});`,t.cacheKey))},s_=e=>{e.compute(Rg(e.inputs[0],`Not`,e=>`!${e}`))},c_=e=>{e.compute(Rg(e.inputs[0],`Neg`,e=>`-${e}`))},l_=e=>{e.compute(Rg(e.inputs[0],`Reciprocal`,e=>`1.0/${e}`))},u_=e=>{let t=$m(e.inputs[0].dataType);e.compute(Rg(e.inputs[0],`Relu`,e=>`select(vec4<${t}>(0.0), ${e}, ${e} > vec4<${t}>(0.0))`))},d_=e=>{e.compute(Rg(e.inputs[0],`Sigmoid`,e=>`(1.0 / (1.0 + exp(-${e})))`))},f_=e=>Jm(e),p_=(e,t)=>{let n=$m(e.inputs[0].dataType);e.compute(Rg(e.inputs[0],`HardSigmoid`,e=>`max(vec4<${n}>(0.0), min(vec4<${n}>(1.0), ${t.alpha} * ${e} + vec4<${n}>(${t.beta})))`,void 0,t.cacheKey))},m_=e=>{let t=$m(e.inputs[0].dataType);e.compute(Rg(e.inputs[0],`HardSwish`,e=>`${e} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${e} + vec4<${t}>(0.5)))`))},h_=e=>{e.compute(Rg(e.inputs[0],`Sin`,`sin`))},g_=e=>{e.compute(Rg(e.inputs[0],`Sinh`,`sinh`))},__=e=>{e.compute(Rg(e.inputs[0],`Sqrt`,`sqrt`))},v_=e=>{e.compute(Rg(e.inputs[0],`Tan`,`tan`))},y_=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,b_=e=>{e.compute(Rg(e.inputs[0],`Tanh`,y_))},x_=(e=`f32`)=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${y_(`v`)};
}
`,S_=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,C_=e=>{let t=$m(e.inputs[0].dataType);e.compute(Rg(e.inputs[0],`FastGelu`,S_,x_(t),void 0,e.inputs[0].dataType))},w_=(e,t)=>{let n=$m(e.inputs[0].dataType);return e.compute(Rg(e.inputs[0],`ThresholdedRelu`,e=>`select(vec4<${n}>(0.0), ${e}, ${e} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${n}>(${t.alpha});`,t.cacheKey)),0},T_=e=>{e.compute(Rg(e.inputs[0],`Log`,`log`))},E_=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,D_=e=>`quick_gelu_impl(${e})`,O_=(e,t)=>{let n=$m(e.inputs[0].dataType);e.compute(Rg(e.inputs[0],`QuickGelu`,D_,E_(n,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),A_,j_,M_,N_=M(()=>{"use strict";J(),$(),k_(),A_=e=>{if(e[0].dims.length!==3)throw Error(`input should have 3 dimensions`);if(![2560,5120,10240].includes(e[0].dims[2]))throw Error(`hidden state should be 2560, 5120 or 10240`);if(e[1].dims.length!==1)throw Error(`bias is expected to have 1 dimensions`);if(e[0].dims[2]!==e[1].dims[0])throw Error(`last dimension of input and bias are not the same`)},j_=e=>{let t=e[0].dims.slice();t[2]/=2;let n=Z(`input`,e[0].dataType,e[0].dims,4),r=Z(`bias`,e[0].dataType,[e[0].dims[2]],4),i=Q(`output`,e[0].dataType,t,4),a=q.size(t)/4,o=Qm(e[0].dataType);return{name:`BiasSplitGelu`,getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:t=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${t.declareVariables(n,r,i)}

  ${t_(o)}

  ${t.mainStart()}
    ${t.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${i.setByOffset(`global_idx`,`valueLeft * geluRight`)}
  }`}},M_=e=>{A_(e.inputs),e.compute(j_(e.inputs))}}),P_,F_,I_,L_,R_,z_,B_,V_,H_,U_,W_,G_,K_,q_=M(()=>{"use strict";K(),J(),$(),P_=(e,t,n,r,i,a,o,s,c,l,u,d)=>{let f,p;typeof s==`string`?f=p=(e,t)=>`${s}((${e}),(${t}))`:typeof s==`function`?f=p=s:(f=s.scalar,p=s.vector);let m=Q(`outputData`,u,r.length,4),h=Z(`aData`,c,t.length,4),g=Z(`bData`,l,n.length,4),_;if(i){if(a){let e=q.size(t)===1,r=q.size(n)===1,i=t.length>0&&t[t.length-1]%4==0,a=n.length>0&&n[n.length-1]%4==0;_=e||r?m.setByOffset(`global_idx`,p(e?`${h.type.value}(${h.getByOffset(`0`)}.x)`:h.getByOffset(`global_idx`),r?`${g.type.value}(${g.getByOffset(`0`)}.x)`:g.getByOffset(`global_idx`))):`
            let outputIndices = ${m.offsetToIndices(`global_idx * 4u`)};
            let offsetA = ${h.broadcastedIndicesToOffset(`outputIndices`,m)};
            let offsetB = ${g.broadcastedIndicesToOffset(`outputIndices`,m)};
            ${m.setByOffset(`global_idx`,p(o||i?h.getByOffset(`offsetA / 4u`):`${h.type.value}(${h.getByOffset(`offsetA / 4u`)}[offsetA % 4u])`,o||a?g.getByOffset(`offsetB / 4u`):`${g.type.value}(${g.getByOffset(`offsetB / 4u`)}[offsetB % 4u])`))}
          `}else _=m.setByOffset(`global_idx`,p(h.getByOffset(`global_idx`),g.getByOffset(`global_idx`)))}else{if(!a)throw Error(`no necessary to use scalar implementation for element-wise binary op implementation.`);let e=(e,t,n=``)=>{let r=`aData[indexA${t}][componentA${t}]`,i=`bData[indexB${t}][componentB${t}]`;return`
            let outputIndices${t} = ${m.offsetToIndices(`global_idx * 4u + ${t}u`)};
            let offsetA${t} = ${h.broadcastedIndicesToOffset(`outputIndices${t}`,m)};
            let offsetB${t} = ${g.broadcastedIndicesToOffset(`outputIndices${t}`,m)};
            let indexA${t} = offsetA${t} / 4u;
            let indexB${t} = offsetB${t} / 4u;
            let componentA${t} = offsetA${t} % 4u;
            let componentB${t} = offsetB${t} % 4u;
            ${e}[${t}] = ${n}(${f(r,i)});
          `};_=u===9?`
            var data = vec4<u32>(0);
            ${e(`data`,0,`u32`)}
            ${e(`data`,1,`u32`)}
            ${e(`data`,2,`u32`)}
            ${e(`data`,3,`u32`)}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:`
            ${e(`outputData[global_idx]`,0)}
            ${e(`outputData[global_idx]`,1)}
            ${e(`outputData[global_idx]`,2)}
            ${e(`outputData[global_idx]`,3)}
          `}return`
        ${e.registerUniform(`vec_size`,`u32`).declareVariables(h,g,m)}

        ${d??``}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.vec_size`)}
        ${_}
      }`},F_=(e,t,n,r,i,a,o=n.dataType)=>{let s=n.dims.map(Number),c=r.dims.map(Number),l=!q.areEqual(s,c),u=s,d=q.size(s),f=!1,p=!1,m=[l];if(l){let e=pm.calcShape(s,c,!1);if(!e)throw Error(`Can't perform binary op on the given tensors`);u=e.slice(),d=q.size(u);let t=q.size(s)===1,n=q.size(c)===1,r=s.length>0&&s[s.length-1]%4==0,i=c.length>0&&c[c.length-1]%4==0;m.push(t),m.push(n),m.push(r),m.push(i);let a=1;for(let e=1;e<u.length;e++){let t=s[s.length-e];if(t===c[c.length-e])a*=t;else break}a%4==0?(p=!0,f=!0):(t||n||r||i)&&(f=!0)}else f=!0;return m.push(f),{name:e,shaderCache:{hint:t+m.map(e=>e.toString()).join(`_`),inputDependencies:[`rank`,`rank`]},getShaderSource:e=>P_(e,s,c,u,f,l,p,i,n.dataType,r.dataType,o,a),getRunData:()=>({outputs:[{dims:u,dataType:o}],dispatchGroup:{x:Math.ceil(d/64/4)},programUniforms:[{type:12,data:Math.ceil(q.size(u)/4)},...Y(s,c,u)]})}},I_=(e,t,n,r,i,a)=>{e.compute(F_(t,i??``,e.inputs[0],e.inputs[1],n,r,a))},L_=e=>{I_(e,`Add`,(e,t)=>`${e}+${t}`)},R_=e=>{I_(e,`Div`,(e,t)=>`${e}/${t}`)},z_=e=>{I_(e,`Equal`,{scalar:(e,t)=>`u32(${e}==${t})`,vector:(e,t)=>`vec4<u32>(${e}==${t})`},void 0,void 0,9)},B_=e=>{I_(e,`Mul`,(e,t)=>`${e}*${t}`)},V_=e=>{let t=Z(`input`,e.inputs[0].dataType,e.inputs[0].dims).type.value;I_(e,`Pow`,{scalar:(e,t)=>`pow_custom(${e},${t})`,vector:(e,t)=>`pow_vector_custom(${e},${t})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t===`i32`?`round`:``}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},H_=e=>{I_(e,`Sub`,(e,t)=>`${e}-${t}`)},U_=e=>{I_(e,`Greater`,{scalar:(e,t)=>`u32(${e}>${t})`,vector:(e,t)=>`vec4<u32>(${e}>${t})`},void 0,void 0,9)},W_=e=>{I_(e,`Less`,{scalar:(e,t)=>`u32(${e}<${t})`,vector:(e,t)=>`vec4<u32>(${e}<${t})`},void 0,void 0,9)},G_=e=>{I_(e,`GreaterOrEqual`,{scalar:(e,t)=>`u32(${e}>=${t})`,vector:(e,t)=>`vec4<u32>(${e}>=${t})`},void 0,void 0,9)},K_=e=>{I_(e,`LessOrEqual`,{scalar:(e,t)=>`u32(${e}<=${t})`,vector:(e,t)=>`vec4<u32>(${e}<=${t})`},void 0,void 0,9)}}),J_,Y_,X_,Z_,Q_=M(()=>{"use strict";K(),J(),Ym(),$(),J_=(e,t)=>{if(!e||e.length<1)throw Error(`too few inputs`);let n=e[0],r=n.dataType,i=n.dims.length;e.forEach((e,a)=>{if(a!==0){if(e.dataType!==r)throw Error(`input tensors should be one type`);if(e.dims.length!==i)throw Error(`input tensors should have the same shape`);e.dims.forEach((e,r)=>{if(r!==t&&e!==n.dims[r])throw Error(`non concat dimensions must match`)})}})},Y_=(e,t,n,r,i=0)=>{let a=e.reduce((e,t)=>e+q.size(t.dims),0),o=Array(e.length),s=Array(e.length),c=Array(e.length),l=0,u=i,d=[],f=[],p=[{type:12,data:a}];for(let n=0;n<e.length;++n)o[n]=l,s[n]=u,l+=q.size(e[n].dims),u+=e[n].dims[t],f.push(e[n].dims.length),c[n]=Z(`input${n}`,r,f[n]),d.push(`rank`),p.push({type:12,data:o[n]}),p.push({type:12,data:s[n]});for(let t=0;t<e.length;++t)p.push(...Y(e[t].dims));p.push(...Y(n));let m=Q(`output`,r,n.length),h=c.map((n,r)=>{let i=`
        let inputOffset = ${`global_idx - uniforms.inputOffset${r}`};
        var outputIndices = ${n.offsetToIndices(`inputOffset`)};
        ${m.indicesGet(`outputIndices`,t)} += uniforms.outputAxisOffset${r};
        ${m.setByIndices(`outputIndices`,n.getByOffset(`inputOffset`))}`;return e.length===1?i:r===0?`if (inputIndex == 0u) {${i}}`:r===e.length-1?`else {${i}}`:`else if (inputIndex == ${r}u) {${i}}`}).join(`
`);return{name:`Concat`,shaderCache:{hint:`${t}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:n,dataType:r}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:p}),getShaderSource:t=>`

  ${(()=>{t.registerUniform(`outputSize`,`u32`);for(let n=0;n<e.length;n++)t.registerUniform(`inputOffset${n}`,`u32`),t.registerUniform(`outputAxisOffset${n}`,`u32`);return t.declareVariables(...c,m)})()}

  fn calculateInputIndex(global_idx: u32) -> u32 {
    ${c.slice(1).map((e,t)=>`if (global_idx < uniforms.inputOffset${t+1}) {
      return ${t}u;
    }`).join(`
`)}
    return ${e.length-1}u;
  }

  ${t.mainStart()}
    ${t.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}

    let inputIndex = calculateInputIndex(global_idx);
    ${h}
  }`}},X_=(e,t)=>{let n=e.inputs,r=n[0].dims,i=q.normalizeAxis(t.axis,r.length);J_(n,i);let a=r.slice();a[i]=n.reduce((e,t)=>e+(t.dims.length>i?t.dims[i]:0),0);let o=n.filter(e=>q.size(e.dims)>0);if(o.length===0){e.output(0,a);return}let s=e.deviceLimits.maxStorageBuffersPerShaderStage-1,c=0;for(let t=0;t<o.length;t+=s){let r=o.slice(t,t+s);e.compute(Y_(r,i,a,n[0].dataType,c),{inputs:r,outputs:[0]}),c+=r.reduce((e,t)=>e+t.dims[i],0)}},Z_=e=>Jm({axis:e.axis})}),$_,ev,tv,nv,rv=M(()=>{"use strict";K(),J(),$_=(e,t,n=`f32`)=>{switch(e.activation){case`Relu`:return`value = max(value, ${t}(0.0));`;case`Sigmoid`:return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case`Clip`:return`value = clamp(value, ${t}(${n}(uniforms.clip_min)), ${t}(${n}(uniforms.clip_max)));`;case`HardSigmoid`:return`value = max(${t}(0.0), min(${t}(1.0), ${n}(uniforms.alpha) * value + ${n}(uniforms.beta)));`;case`LeakyRelu`:return`value = select(${n}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case`Tanh`:return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case``:return``;default:throw Error(`Unsupported activation ${e.activation}`)}},ev=(e,t)=>{e.activation===`Clip`?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation===`HardSigmoid`?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation===`LeakyRelu`&&t.push({type:1,data:e.alpha})},tv=(e,t)=>{e.activation===`Clip`?t.push({name:`clip_max`,type:`f32`},{name:`clip_min`,type:`f32`}):e.activation===`HardSigmoid`?t.push({name:`alpha`,type:`f32`},{name:`beta`,type:`f32`}):e.activation===`LeakyRelu`&&t.push({name:`alpha`,type:`f32`})},nv=e=>{let t=e?.activation||``;if(t===`HardSigmoid`){let[n,r]=e?.activation_params||[.2,.5];return{activation:t,alpha:n,beta:r}}if(t===`Clip`){let[n,r]=e?.activation_params||[gm,_m];return{activation:t,clipMax:r,clipMin:n}}if(t===`LeakyRelu`){let[n]=e?.activation_params||[.01];return{activation:t,alpha:n}}return{activation:t}}}),iv,av,ov=M(()=>{"use strict";iv=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw Error(`${e}-component is not supported.`)}},av=e=>`
      ${e?`value = value + getBiasByOutputCoords(coords);`:``}
      `}),sv,cv=M(()=>{"use strict";sv=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),lv,uv,dv=M(()=>{"use strict";K(),J(),$(),rv(),lv=(e,t,n,r,i)=>{let a=r-n;return`
      ${Array.from({length:n}).map((n,o)=>`
      if (${X(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,X(i,o+a,r))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join(``)}
`},uv=(e,t,n,r,i=!1,a)=>{let o=e[0].dims,s=e[1].dims,c=o[o.length-2],l=s[s.length-1],u=o[o.length-1],d=eh(l),f=eh(u),p=eh(c),m=q.size(n)/d/p,h=e.length>2,g=r?r.slice(0,-2):n.slice(0,-2),_=[q.size(g),c,l],v=[{type:12,data:m},{type:12,data:c},{type:12,data:l},{type:12,data:u}];return ev(t,v),v.push(...Y(g,o,s)),h&&v.push(...Y(e[2].dims)),v.push(...Y(_)),{name:`MatMulNaive`,shaderCache:{hint:`${t.activation};${d};${f};${p};${i}`,inputDependencies:h?[`rank`,`rank`,`rank`]:[`rank`,`rank`]},getRunData:()=>({outputs:[{dims:a?a(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:v}),getShaderSource:r=>{let a=oh(`batch_dims`,e[0].dataType,g.length),c=Z(`a`,e[0].dataType,o.length,f),l=Z(`b`,e[1].dataType,s.length,d),u=Q(`output`,e[0].dataType,_.length,d),m=Qm(u.type.tensor),v=$_(t,u.type.value,m),y=[c,l],b=``;if(h){let t=i?d:1;y.push(Z(`bias`,e[2].dataType,e[2].dims.length,t)),b=`${i?`value += bias[col / ${t}];`:`value += ${u.type.value}(bias[row + i]);`}`}let x=[{name:`output_size`,type:`u32`},{name:`M`,type:`u32`},{name:`N`,type:`u32`},{name:`K`,type:`u32`}];tv(t,x);let S=()=>{let e=`var a_data: ${c.type.value};`;for(let t=0;t<f;t++)e+=`
              let b_data${t} = b[(b_offset + (k + ${t}) * uniforms.N + col) / ${d}];`;for(let t=0;t<p;t++){e+=`a_data = a[(a_offset + (row + ${t}) * uniforms.K + k) / ${f}];`;for(let n=0;n<f;n++)e+=`
            values[${t}] = fma(${l.type.value}(a_data${f===1?``:`[${n}]`}), b_data${n}, values[${t}]);
`}return e};return`
  ${r.registerUniforms(x).registerInternalVariables(a).declareVariables(...y,u)}
  ${r.mainStart()}
    ${r.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
    let col = (global_idx % (uniforms.N / ${d})) * ${d};
    var index1 = global_idx / (uniforms.N / ${d});
    let stride1 = uniforms.M / ${p};
    let row = (index1 % stride1) * ${p};
    let batch = index1 / stride1;

    ${n.length===2?``:`let batch_indices = ${a.offsetToIndices(`batch`)};`}

    var a_indices: ${c.type.indices};
    ${lv(`a_indices`,c,c.rank-2,a.rank,`batch_indices`)}
    ${c.indicesSet(`a_indices`,c.rank-2,0)}
    ${c.indicesSet(`a_indices`,c.rank-1,0)}
    let a_offset = ${c.indicesToOffset(`a_indices`)};

    var b_indices: ${l.type.indices};
    ${lv(`b_indices`,l,l.rank-2,a.rank,`batch_indices`)}
    ${l.indicesSet(`b_indices`,l.rank-2,0)}
    ${l.indicesSet(`b_indices`,l.rank-1,0)}
    let b_offset = ${l.indicesToOffset(`b_indices`)};
    var values: array<${u.type.value}, ${p}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${f}) {
      ${S()}
    }
    for (var i = 0u; i < ${p}u; i++) {
      var value = values[i];
      ${b}
      ${v}
      let cur_indices = ${u.type.indices}(batch, row + i, col);
      let offset = ${u.indicesToOffset(`cur_indices`)};
      ${u.setByOffset(`offset / ${d}`,`value`)};
    }
  }
  `}}}}),fv,pv,mv,hv,gv,_v,vv,yv,bv=M(()=>{"use strict";K(),J(),$(),rv(),dv(),ov(),fv=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?`, batchIndices`:``});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?`, batchIndices`:``});
        `,pv=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?``:`let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];`}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?``:`acc[i] = BCached3 * ACached3[i] + acc[i];`}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?``:`acc[i] = BCached3 * ACached.w + acc[i];`}
        }`,mv=(e,t,n=`f32`,r,i=!1,a=32,o=!1,s=32)=>{let c=t[1]*e[1],l=t[0]*e[0],u=i?c:a,d=i?a:c,f=u/t[0],p=a/t[1];if((!i||f!==4||e[1]!==4)&&(i||f!==3&&f!==4)||u%t[0]!==0||a%t[1]!==0||e[0]!==4)throw Error(`If transposeA ${i} is true, innerElementSize ${f} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${f} must be 3 or 4.
  tileAWidth ${u} must be divisible by workgroupSize[0]${t[0]}. tileInner ${a} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${f}<${n}>, ${u/f}>, ${d}>;
var<workgroup> mm_Bsub: array<array<vec4<${n}>, ${l/e[0]}>, ${a}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${f};
const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${o?`0`:`i32(globalId.z)`};
  ${r?`let batchIndices = ${r.offsetToIndices(`u32(batch)`)};`:``}
  let globalRowStart = i32(workgroupId.y) * ${c};

  let num_tiles = ${o?`${Math.ceil(s/a)}`:`(uniforms.dim_inner - 1) / tileInner + 1`};
  var kStart = ${o?`i32(globalId.z) * ${s}`:`0`};

  var acc: array<vec4<${n}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${p};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${fv(i,r)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${p}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${r?`, batchIndices`:``});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${f===3?``:`let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];`}

          ${pv(i,f)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},hv=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?`, batchIndices`:``});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?`, batchIndices`:``});
            `,gv=e=>e?`let ACached = mm_Asub[k][tileRow + innerRow];`:`let ACached = mm_Asub[tileRow + innerRow][k];`,_v=(e,t,n=`f32`,r,i=!1,a=32,o=!1,s=32,c=!1)=>{let l=e[1]*t[1],u=e[0]*t[0],d=i?l:a,f=i?a:l;if(f%t[1]!==0||d%t[0]!==0||a%t[1]!==0)throw Error(`tileAHight ${f} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${d} must be divisible by workgroupSize[0]${t[0]}, tileInner ${a} must be divisible by workgroupSize[1]${t[1]}`);let p=f/t[1],m=d/t[0],h=a/t[1],g=c?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${l};
    let globalColStart = i32(workgroupId.x) * ${u};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${f}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${d}; inputCol = inputCol + ${t[0]}) {
          ${hv(i,r)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${a}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${u}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${r?`, batchIndices`:``});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${n}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${i?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${l};

let tileRowA = i32(localId.y) * ${p};
let tileColA = i32(localId.x) * ${m};
let tileRowB = i32(localId.y) * ${h};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${p}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${m}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${hv(i,r)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${h}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${r?`, batchIndices`:``});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${n}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${gv(i)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${n}, ${d}>, ${f}>;
  var<workgroup> mm_Bsub : array<array<${n}, ${u}>, ${a}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${o?`0`:`i32(globalId.z)`};
    ${r?`let batchIndices = ${r.offsetToIndices(`u32(batch)`)};`:``}
    let num_tiles = ${o?`${Math.ceil(s/a)}`:`(uniforms.dim_inner - 1) / tileInner + 1`};
    var kStart = ${o?`i32(globalId.z) * ${s}`:`0`};

    var acc : array<array<${n}, colPerThread>, rowPerThread>;
    ${g}
  }
`},vv=(e,t,n,r,i=!1)=>{let[a,o,s,c]=r,l=Qm(r[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${iv(e,l)} {
      var value = ${iv(e,l)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${o.type.indices};
        ${lv(`aIndices`,o,o.rank-2,a.rank,`batchIndices`)}
        ${o.indicesSet(`aIndices`,o.rank-2,`u32(row)`)}
        ${o.indicesSet(`aIndices`,o.rank-1,`u32(colIn)`)}
        value = ${o.getByIndices(`aIndices`)};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${iv(e,l)} {
      var value = ${iv(e,l)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${s.type.indices};
        ${lv(`bIndices`,s,s.rank-2,a.rank,`batchIndices`)}
        ${s.indicesSet(`bIndices`,s.rank-2,`u32(row)`)}
        ${s.indicesSet(`bIndices`,s.rank-1,`u32(colIn)`)}
        value = ${s.getByIndices(`bIndices`)};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${iv(e,l)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${i?`bias[colIn]`:`${iv(e,l)}(bias[row])`};`:``}
        ${n}
        ${c.setByIndices(`vec3<u32>(coords)`,`value`)}
      }
    }
    `},yv=(e,t,n,r,i=!1,a)=>{let o=e[0].dims,s=e[1].dims,c=o.slice(0,-2),l=s.slice(0,-2),u=r?r.slice(0,-2):n.slice(0,-2),d=q.size(u),f=o[o.length-2],p=o[o.length-1],m=s[s.length-1],h=p%4==0&&m%4==0,g=f<=8?[4,1,1]:[4,4,1],_=[8,8,1],v=[Math.ceil(m/_[0]/g[0]),Math.ceil(f/_[1]/g[1]),Math.ceil(d/_[2]/g[2])],y=h?4:1,b=[...c,f,p/y],x=b.length,S=[...l,p,m/y],C=S.length,w=[d,f,m/y],T=[{type:6,data:f},{type:6,data:m},{type:6,data:p}];ev(t,T),T.push(...Y(u,b,S));let E=[`rank`,`rank`],D=e.length>2;return D&&(T.push(...Y(e[2].dims)),E.push(`rank`)),T.push(...Y(w)),{name:`MatMul`,shaderCache:{hint:`${g};${t.activation};${h};${i}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:a?a(n):n,dataType:e[0].dataType}],dispatchGroup:{x:v[0],y:v[1],z:v[2]},programUniforms:T}),getShaderSource:n=>{let r=u.length,a=oh(`batchDims`,e[0].dataType,r,1),o=Qm(e[0].dataType),s=Z(`a`,e[0].dataType,x,y),c=Z(`b`,e[1].dataType,C,y),l=Q(`result`,e[0].dataType,w.length,y),d=[s,c];if(D){let t=i?y:1;d.push(Z(`bias`,e[2].dataType,e[2].dims.length,t))}let f=[{name:`dim_a_outer`,type:`i32`},{name:`dim_b_outer`,type:`i32`},{name:`dim_inner`,type:`i32`}];tv(t,f);let p=Qm(l.type.tensor),m=$_(t,l.type.value,p),v=vv(y,D,m,[a,s,c,l],i);return`
  ${n.registerUniforms(f).registerInternalVariables(a).declareVariables(...d,l)}
  ${v}
  ${h?mv(g,_,o,a):_v(g,_,o,a)}
                   `}}}}),xv,Sv,Cv=M(()=>{"use strict";K(),dm(),$(),rv(),ov(),cv(),bv(),xv=(e,t,n,r,i=!1,a,o=4,s=4,c=4,l=`f32`)=>{let u=e=>{switch(e){case 1:return`resData = x[xIndex];`;case 3:return`resData = vec3<${l}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return`resData = x[xIndex / 4];`;default:throw Error(`innerElementSize ${e} is not supported.`)}},d=e=>{switch(e){case 1:return`return w[row * i32(uniforms.w_shape[3]) + colIn];`;case 4:return`return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];`;default:throw Error(`innerElementSize ${e} is not supported.`)}},f=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,p=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,m=e?`i32(uniforms.x_shape[1])`:`i32(uniforms.x_shape[2])`,h=e?`i32(uniforms.x_shape[2])`:`i32(uniforms.x_shape[3])`,g=e?`row`:`col`,_=e?`col`:`row`,v=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?`i32(uniforms.result_shape[2])`:`i32(uniforms.result_shape[3])`};
    let outRow = ${g} / outWidth;
    let outCol = ${g} % outWidth;

    let WRow = ${_} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${_} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${_} % inChannels;
    var resData = ${iv(o,l)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${m} && xCol >= 0 && xCol < ${h}) {
      ${f}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${u(o)}
    }
    return resData;`,y=e?t&&r?`
    let col = colIn * ${o};
    ${v}`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${v}
    }
    return ${iv(o,l)}(0.0);`:r&&n?`
    let col = colIn * ${o};
    ${v}`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${v}
    }
    return ${iv(o,l)}(0.0);`,b=e?r&&n?d(s):`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${d(s)}
    }
    return ${iv(s,l)}(0.0);`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${d(s)}
    }
    return ${iv(s,l)}(0.0);`,x=iv(c,l),S=iv(e?o:s,l),C=iv(e?s:o,l),w=$_(a,x,l);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${S} {
      ${e?y:b}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${C} {
      ${e?b:y}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${x}) {
      let col = colIn * ${c};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?`i32(uniforms.result_shape[2])`:`i32(uniforms.result_shape[3])`};
      ${p}
      ${av(i)}
      ${w}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Sv=(e,t,n,r,i,a,o,s,c)=>{let l=t.format===`NHWC`,u=l?e[0].dims[3]:e[0].dims[1],d=n[0],f=l?n[2]:n[3],p=l?n[1]:n[2],m=l?n[3]:n[1],h=l&&(u%4==0||u%3==0)&&m%4==0,g=l?m:f*p,_=l?f*p:m,v=[8,8,1],y=r<=8?[4,1,1]:[4,4,1],b=[Math.ceil(g/v[0]/y[0]),Math.ceil(_/v[1]/y[1]),Math.ceil(d/v[2]/y[2])];um(`verbose`,()=>`[conv2d_mm_webgpu] dispatch = ${b}`);let x=h?l&&u%4!=0?3:4:1,S=v[1]*y[1],C=v[0]*y[0],w=Math.max(v[0]*x,v[1]),T=r%S===0,E=i%C===0,D=a%w===0,ee=h?[x,4,4]:[1,1,1],te=[{type:6,data:r},{type:6,data:i},{type:6,data:a},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];ev(t,te),te.push(...Y(e[0].dims,e[1].dims));let O=[`rank`,`rank`];return o&&(te.push(...Y(e[2].dims)),O.push(`rank`)),te.push(...Y(n)),{name:`Conv2DMatMul`,shaderCache:{hint:`${t.cacheKey};${x};${h};${T};${E};${D};${S};${C};${w}`,inputDependencies:O},getRunData:()=>({outputs:[{dims:c?c(n):n,dataType:e[0].dataType}],dispatchGroup:{x:b[0],y:b[1],z:b[2]},programUniforms:te}),getShaderSource:r=>{let i=[{name:`dim_a_outer`,type:`i32`},{name:`dim_b_outer`,type:`i32`},{name:`dim_inner`,type:`i32`},{name:`pad`,type:`i32`,length:2},{name:`stride`,type:`i32`,length:2},{name:`dilation`,type:`i32`,length:2}];tv(t,i);let a=h?4:1,c=Qm(e[0].dataType),u=`
      fn setOutputAtIndex(flatIndex : i32, value : ${h?`vec4<${c}>`:c}) {
        result[flatIndex] = ${h?`vec4<${c}>`:c}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${h?`vec4<${c}>`:c}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${h?`/ 4`:``}, value);
      }`,d=[Z(`x`,e[0].dataType,e[0].dims.length,x===3?1:x),Z(`w`,e[1].dataType,e[1].dims.length,a)],f=Q(`result`,e[0].dataType,n.length,a);if(o){let t=Z(`bias`,e[2].dataType,e[2].dims.length,a);d.push(t),u+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${h?`vec4<${c}>`:c} {
          return bias[coords.${l?`w`:`y`}${h?`/ 4`:``}];
        }`}return`
        ${sv(`uniforms.result_strides`)}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${r.registerUniforms(i).declareVariables(...d,f)}
        ${u}
        ${xv(l,T,E,D,o,t,ee[0],ee[1],ee[2],c)}
        ${h?mv(y,v,c,void 0,!l,w):_v(y,v,c,void 0,!l,w,!1,void 0,s)}`}}}}),wv,Tv,Ev,Dv,Ov,kv,Av,jv,Mv=M(()=>{"use strict";K(),dm(),J(),$(),rv(),ov(),wv=e=>{let t=1;for(let n=0;n<e.length;n++)t*=e[n];return t},Tv=e=>typeof e==`number`?[e,e,e]:e,Ev=(e,t)=>t<=1?e:e+(e-1)*(t-1),Dv=(e,t,n,r=1)=>{let i=Ev(t,r);return Math.floor((e[0]*(n-1)-n+i)/2)},Ov=(e,t,n,r,i)=>{i??=Dv(e,t[0],r[0]);let a=[0,0,0,n];for(let n=0;n<3;n++)e[n]+2*i>=t[n]&&(a[n]=Math.trunc((e[n]-t[n]+2*i)/r[n]+1));return a},kv=(e,t,n,r,i,a,o,s,c,l)=>{let u,d,f,p;if(e===`VALID`&&(e=0),typeof e==`number`){u={top:e,bottom:e,left:e,right:e,front:e,back:e};let m=Ov([t,n,r,1],[s,c,l],1,[i,a,o],e);d=m[0],f=m[1],p=m[2]}else if(Array.isArray(e)){if(!e.every((e,t,n)=>e===n[0]))throw Error(`Unsupported padding parameter: ${e}`);u={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let m=Ov([t,n,r,1],[s,c,l],1,[i,a,o],e[0]);d=m[0],f=m[1],p=m[2]}else if(e===`SAME_UPPER`){d=Math.ceil(t/i),f=Math.ceil(n/a),p=Math.ceil(r/o);let e=(d-1)*i+s-t,m=(f-1)*a+c-n,h=(p-1)*o+l-r,g=Math.floor(e/2),_=e-g,v=Math.floor(m/2),y=m-v,b=Math.floor(h/2);u={top:v,bottom:y,left:b,right:h-b,front:g,back:_}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:u,outDepth:d,outHeight:f,outWidth:p}},Av=(e,t,n,r,i,a=!1,o=`channelsLast`)=>{let s,c,l,u,d;if(o===`channelsLast`)[s,c,l,u,d]=e;else if(o===`channelsFirst`)[s,d,c,l,u]=e;else throw Error(`Unknown dataFormat ${o}`);let[f,,p,m,h]=t,[g,_,v]=Tv(n),[y,b,x]=Tv(r),S=Ev(p,y),C=Ev(m,b),w=Ev(h,x),{padInfo:T,outDepth:E,outHeight:D,outWidth:ee}=kv(i,c,l,u,g,_,v,S,C,w),te=a?f*d:f,O=[0,0,0,0,0];return o===`channelsFirst`?O=[s,te,E,D,ee]:o===`channelsLast`&&(O=[s,E,D,ee,te]),{batchSize:s,dataFormat:o,inDepth:c,inHeight:l,inWidth:u,inChannels:d,outDepth:E,outHeight:D,outWidth:ee,outChannels:te,padInfo:T,strideDepth:g,strideHeight:_,strideWidth:v,filterDepth:p,filterHeight:m,filterWidth:h,effectiveFilterDepth:S,effectiveFilterHeight:C,effectiveFilterWidth:w,dilationDepth:y,dilationHeight:b,dilationWidth:x,inShape:e,outShape:O,filterShape:t}},jv=(e,t,n,r,i,a)=>{let o=a===`channelsLast`;o?e[0].dims[3]:e[0].dims[1];let s=[64,1,1],c={x:n.map((e,t)=>t)},l=[Math.ceil(wv(c.x.map(e=>n[e]))/s[0]),1,1];um(`verbose`,()=>`[conv3d_naive_webgpu] dispatch = ${l}`);let u=[{type:12,data:q.size(n)},{type:12,data:r},{type:12,data:i},{type:12,data:t.strides},{type:12,data:t.dilations}];ev(t,u),u.push(...Y(e[0].dims,e[1].dims));let d=[`rank`,`rank`],f=e.length===3;return f&&(u.push(...Y(e[2].dims)),d.push(`rank`)),u.push(...Y(n)),{name:`Conv3DNaive`,shaderCache:{hint:`${t.cacheKey};${o};1;${f}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:l[0],y:l[1],z:l[2]},programUniforms:u}),getShaderSource:a=>{let s=[{name:`output_size`,type:`u32`},{name:`filter_dims`,type:`u32`,length:r.length},{name:`pads`,type:`u32`,length:i.length},{name:`strides`,type:`u32`,length:t.strides.length},{name:`dilations`,type:`u32`,length:t.dilations.length}];tv(t,s);let c=Qm(e[0].dataType),l=Z(`x`,e[0].dataType,e[0].dims.length,1),u=Z(`W`,e[1].dataType,e[1].dims.length,1),d=[l,u],p=Q(`result`,e[0].dataType,n.length,1),m=``;if(f){let t=Z(`bias`,e[2].dataType,e[2].dims.length,1);d.push(t),m+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${c} {
          return bias[${o?X(`coords`,4,5):X(`coords`,1,5)}];
        }`}let h=iv(1,c),g=$_(t,h,c);return`
            ${m}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${c} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${l.getByIndices(`aIndices`)};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${c} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${u.getByIndices(`aIndices`)};
            }
          ${a.registerUniforms(s).declareVariables(...d,p)}
          ${a.mainStart()}
          ${a.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
              let coords = ${p.offsetToIndices(`global_idx`)};
              let batch = ${X(`coords`,0,l.rank)};
              let d2 = ${o?X(`coords`,l.rank-1,l.rank):X(`coords`,1,l.rank)};
              let xFRCCorner = vec3<u32>(${o?X(`coords`,1,l.rank):X(`coords`,2,l.rank)},
              ${o?X(`coords`,2,l.rank):X(`coords`,3,l.rank)},
              ${o?X(`coords`,3,l.rank):X(`coords`,4,l.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${o?X(`uniforms.x_shape`,1,l.rank):X(`uniforms.x_shape`,2,l.rank)};
              let xShapeZ = ${o?X(`uniforms.x_shape`,2,l.rank):X(`uniforms.x_shape`,3,l.rank)};
              let xShapeW = ${o?X(`uniforms.x_shape`,3,l.rank):X(`uniforms.x_shape`,4,l.rank)};
              let xShapeU = ${o?X(`uniforms.x_shape`,4,l.rank):X(`uniforms.x_shape`,1,l.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = ${c}(0);
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${o?`let xValues = vec4<${c}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${c}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${c}>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${o?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${o?`let xValues = vec2<${c}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${c}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${c}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${o?`let xValues = vec3<${c}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${c}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${c}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${f?`value = value + getBiasByOutputCoords(coords)`:``};
              ${g}
              result[global_idx] = ${c}(value);
          }`}}}}),Nv,Pv,Fv=M(()=>{"use strict";K(),J(),$(),rv(),Nv=(e,t,n,r)=>{let i=e.length>2,a=i?`value += b[output_channel];`:``,o=e[0].dims,s=e[1].dims,c=t.format===`NHWC`,l=c?n[3]:n[1],u=l/t.group,d=c&&u>=4?eh(l):1,f=q.size(n)/d,p=[{type:12,data:f},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:u}];ev(t,p),p.push(...Y(o,[s[0],s[1],s[2],s[3]/d]));let m=i?[`rank`,`rank`,`rank`]:[`rank`,`rank`];return p.push(...Y([n[0],n[1],n[2],n[3]/d])),{name:`GroupedConv`,shaderCache:{hint:`${t.cacheKey}_${d}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:p}),getShaderSource:r=>{let l=Q(`output`,e[0].dataType,n.length,d),u=Qm(l.type.tensor),f=$_(t,l.type.value,u),p=Z(`x`,e[0].dataType,o.length),m=Z(`w`,e[1].dataType,s.length,d),h=[p,m];i&&h.push(Z(`b`,e[2].dataType,e[2].dims,d));let g=[{name:`output_size`,type:`u32`},{name:`dilations`,type:`u32`,length:t.dilations.length},{name:`strides`,type:`u32`,length:2},{name:`pads`,type:`u32`,length:2},{name:`output_channels_per_group`,type:`u32`}];tv(t,g);let _=c?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${p.get(`batch`,`xHeight`,`xWidth`,`input_channel`)};
            let wVal = ${m.get(`wHeight`,`wWidth`,`wInChannel`,`output_channel`)};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${p.get(`batch`,`input_channel`,`xHeight`,`xWidth`)};
            let wVal = ${m.get(`output_channel`,`wInChannel`,`wHeight`,`wWidth`)};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${r.registerUniforms(g).declareVariables(...h,l)}

  ${r.mainStart()}
    ${r.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}

    let outputIndices = ${l.offsetToIndices(`global_idx`)};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${c?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${c?1:2}], outputIndices[${c?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${d} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${c?2:1}];

    var value: ${l.type.value} = ${l.type.value}(0);
    ${_}
    ${a}
    ${f}
    ${l.setByOffset(`global_idx`,`value`)}
  }`}}},Pv=(e,t,n,r)=>{let i=e.length>2,a=eh(n[3]),o=eh(n[2]),s=q.size(n)/a/o,c=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/a],l=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/a],u=[n[0],n[1],n[2],n[3]/a],d=[{type:12,data:s},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];ev(t,d),d.push(...Y(c,l,u));let f=(o-1)*t.strides[1]+l[1];return{name:`GroupedConv-Vectorize`,shaderCache:{hint:`${t.cacheKey};${a};${o};${f};${l[0]};${l[1]}`,inputDependencies:i?[`rank`,`rank`,`type`]:[`rank`,`rank`]},getRunData:()=>({outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:d}),getShaderSource:n=>{let r=Q(`output`,e[0].dataType,u.length,a),s=Qm(r.type.tensor),d=$_(t,r.type.value,s),p=Z(`x`,e[0].dataType,c.length,a),m=Z(`w`,e[1].dataType,l.length,a),h=[p,m];i&&h.push(Z(`b`,e[2].dataType,e[2].dims,a));let g=i?`value += b[output_channel];`:``,_=[{name:`output_size`,type:`u32`},{name:`strides`,type:`i32`,length:2},{name:`pads`,type:`i32`,length:2}];return tv(t,_),`
  ${n.registerUniforms(_).declareVariables(...h,r)}
  ${n.mainStart()}
    ${n.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${o}u;
    let col = (index1 % width1) * ${o}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${p.type.value}, ${f}>;
    var values: array<${r.type.value}, ${o}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${l[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${f}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${p.get(`batch`,`u32(x_height)`,`u32(x_width)`,`input_channel`)};
          } else {
            x_vals[i] = ${p.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${l[1]}; w_width++) {
          let w_val = ${m.get(`w_height`,`w_width`,`0`,`output_channel`)};
          for (var i = 0u; i < ${o}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${o}u; i++) {
      var value = values[i];
      ${g}
      ${d}
      ${r.set(`batch`,`row`,`col + i`,`output_channel`,`value`)};
    }
  }`}}}}),Iv,Lv,Rv,zv,Bv,Vv,Hv,Uv,Wv,Gv=M(()=>{"use strict";J(),Cv(),Mv(),bv(),Fv(),rv(),dv(),vh(),Iv=(e,t,n,r,i,a)=>{let o=e[0],s=e.slice(a?1:2,a?3:4),c=s.length,l=t[0],u=t.slice(2).map((e,t)=>e+(e-1)*(n[t]-1)),d=s.map((e,t)=>e+r[t]+r[t+c]).map((e,t)=>Math.floor((e-u[t]+i[t])/i[t]));return d.splice(0,0,o),d.splice(a?3:1,0,l),d},Lv=[2,3,1,0],Rv=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw Error(`Conv requires 2 or 3 inputs`);if(e[0].dims.length>5)throw Error(`greater than 5D is not supported`);if(e[0].dims.length!==e[1].dims.length)throw Error(`filter does not have same dimension as input`);if(e[0].dims[t.format===`NHWC`?e[0].dims.length-1:1]!==e[1].dims[1]*t.group)throw Error(`FILTER_IN_CHANNEL should be equal to DATA_CHANNEL`);if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw Error(`invalid bias`);let n=e[0].dims.length-2;if(t.dilations.length!==n)throw Error(`dilations should be ${n}D`);if(t.strides.length!==n)throw Error(`strides should be ${n}D`);if(t.pads.length!==n*2)throw Error(`pads should be ${n*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw Error(`invalid kernel shape`)},zv=(e,t)=>{let n=e.kernelShape.slice();n.length<t[1].dims.length-2&&n.push(...Array(t[1].dims.length-2-n.length).fill(0));for(let e=2;e<t[1].dims.length;++e)n[e-2]===0&&(n[e-2]=t[1].dims[e]);let r=e.pads.slice();mm.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,r,e.format===`NHWC`,e.autoPad);let i=Object.assign({},e);return Object.assign(i,{kernelShape:n,pads:r}),i},Bv=e=>{let t=nv(e),n=e.format;return{autoPad:[`NOTSET`,`VALID`,`SAME_UPPER`,`SAME_LOWER`][e.auto_pad],format:n,dilations:e.dilations,group:e.group,kernelShape:e.kernel_shape,pads:e.pads,strides:e.strides,wIsConst:e.w_is_const(),...t,cacheKey:`${e.format};${t.activation};`}},Vv=(e,t,n,r)=>{let i=n.format===`NHWC`,a=Iv(t[0].dims,t[1].dims,n.dilations,n.pads,n.strides,i);if(n.group!==1){let o=[t[0]];if(i){let r=e.kernelCustomData.wT??e.compute(hh(t[1],Lv),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=r),o.push(r)}else o.push(t[1]);t.length===3&&o.push(t[2]),!e.adapterInfo.isArchitecture(`ampere`)&&i&&t[1].dims[0]===n.group&&t[1].dims[1]===1&&n.dilations[0]===1&&n.dilations[1]===1?e.compute(Pv(o,n,a,r),{inputs:o}):e.compute(Nv(o,n,a,r),{inputs:o});return}let o=t.length===3,s=t[0].dims[i?1:2],c=t[0].dims[i?2:3],l=t[0].dims[i?3:1],u=t[1].dims[2],d=t[1].dims[3],f=a[i?1:2],p=a[i?2:3],m=a[i?3:1],h=i&&u===s&&d===c&&n.pads[0]===0&&n.pads[1]===0;if(h||u===1&&d===1&&n.dilations[0]===1&&n.dilations[1]===1&&n.strides[0]===1&&n.strides[1]===1&&n.pads[0]===0&&n.pads[1]===0){let u=a[0],d,g,_,v=[];if(i){let r=e.kernelCustomData.wT??e.compute(hh(t[1],Lv),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];if(n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=r),h){let e=s*c*l;d=t[0].reshape([1,u,e]),g=r.reshape([1,e,m]),_=[1,u,m]}else d=t[0].reshape([u,s*c,l]),g=r.reshape([1,l,m]),_=[u,f*p,m];v.push(d),v.push(g)}else d=t[0].reshape([u,l,s*c]),g=t[1].reshape([1,m,l]),_=[u,m,f*p],v.push(g),v.push(d);o&&v.push(t[2]);let y=_[2],b=v[0].dims[v[0].dims.length-1];y<8&&b<8?e.compute(uv(v,n,a,_,i,r),{inputs:v}):e.compute(yv(v,n,a,_,i,r),{inputs:v});return}let g=e.kernelCustomData.wT??e.compute(hh(t[1],Lv),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=g);let _=[t[0],g];o&&_.push(t[2]);let v=i?f*p:m,y=i?m:f*p,b=u*d*l;e.compute(Sv(_,n,a,v,y,b,o,!0,r),{inputs:_})},Hv=(e,t)=>{let n=t.format===`NHWC`,r=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&r.push(e.inputs[2]);let i=[0,t.pads[0],0,t.pads[1]],a=[1].concat(t.strides),o=[1].concat(t.dilations),s=[1].concat(t.kernelShape),c=zv({...t,pads:i,strides:a,dilations:o,kernelShape:s},r);Vv(e,r,c,e=>n?[e[0],e[2],e[3]]:[e[0],e[1],e[3]])},Uv=(e,t,n)=>{let r=n.format===`NHWC`?`channelsLast`:`channelsFirst`,i=zv(n,t),a=n.autoPad===`NOTSET`?n.pads:n.autoPad,o=Av(t[0].dims,t[1].dims,n.strides,n.dilations,a,!1,r);e.compute(jv(t,i,o.outShape,[o.filterDepth,o.filterHeight,o.filterWidth],[o.padInfo.front,o.padInfo.top,o.padInfo.left],r))},Wv=(e,t)=>{if(Rv(e.inputs,t),e.inputs[0].dims.length===3)Hv(e,t);else if(e.inputs[0].dims.length===5)Uv(e,e.inputs,t);else{let n=zv(t,e.inputs);Vv(e,e.inputs,n)}}}),Kv,qv=M(()=>{"use strict";K(),dm(),J(),$(),Kv=(e,t,n)=>{let r=e.length>2,i=t.outputShape,a=t.format===`NHWC`,o=t.group,s=e[1].dims,c=s[2]/o,l=s[3],u=a?eh(c):1,d=a&&l===1&&c>=4,f=d?Math.floor(c/4)*4:Math.floor(c/u)*u,p=c-f,m=a?eh(l):1,h=a?l===1?u:m:1,g=q.size(i)/m,_=[Math.ceil(g/64),1,1];um(`verbose`,()=>`[conv2d_backprop_webgpu] dispatch = ${_}`);let v=[`rank`,`rank`],y=[t.strides[0],t.strides[1]],b=[t.kernelShape[a?1:2],t.kernelShape[a?2:3]],x=[t.dilations[0],t.dilations[1]],S=[b[0]+(t.dilations[0]<=1?0:(t.kernelShape[a?1:2]-1)*(t.dilations[0]-1)),b[1]+(t.dilations[1]<=1?0:(t.kernelShape[a?2:3]-1)*(t.dilations[1]-1))],C=[S[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),S[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],w=[{type:12,data:g},{type:12,data:y},{type:12,data:b},{type:12,data:x},{type:12,data:S},{type:6,data:C},{type:12,data:f},{type:12,data:c},{type:12,data:l},...Y(e[0].dims,e[1].dims)];return r&&(w.push(...Y(e[2].dims)),v.push(`rank`)),w.push(...Y(i)),{name:`ConvTranspose2D`,shaderCache:{hint:`${t.cacheKey};${u}${h}${m}${d}${p}`,inputDependencies:v},getRunData:()=>({dispatchGroup:{x:_[0],y:_[1],z:_[2]},outputs:[{dims:n?n(i):i,dataType:e[0].dataType}],programUniforms:w}),getShaderSource:t=>{let n=[{name:`output_size`,type:`u32`},{name:`strides`,type:`u32`,length:y.length},{name:`filter_dims`,type:`u32`,length:b.length},{name:`dilations`,type:`u32`,length:b.length},{name:`effective_filter_dims`,type:`u32`,length:S.length},{name:`pads`,type:`i32`,length:C.length},{name:`input_channels_per_group_int`,type:`u32`},{name:`input_channels_per_group`,type:`u32`},{name:`output_channels_per_group`,type:`u32`}],o=Qm(e[0].dataType),s=a?1:2,c=a?2:3,l=a?3:1,f=Z(`W`,e[1].dataType,e[1].dims.length,h),g=Z(`Dy`,e[0].dataType,e[0].dims.length,u),_=[g,f];r&&_.push(Z(`bias`,e[2].dataType,[i[l]].length,m));let v=Q(`result`,e[0].dataType,i.length,m),x=`
            let outputIndices = ${v.offsetToIndices(`global_idx * ${m}`)};
            let batch = ${v.indicesGet(`outputIndices`,0)};
            let d1 = ${v.indicesGet(`outputIndices`,l)};
            let r = ${v.indicesGet(`outputIndices`,s)};
            let c = ${v.indicesGet(`outputIndices`,c)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${v.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${o}(dyRCorner) + ${o}(wR)) / ${o}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${o}(uniforms.Dy_shape[${s}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${o}(dyCCorner) + ${o}(wC)) / ${o}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${o}(uniforms.Dy_shape[${c}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${d?`
                var x_offset = ${g.indicesToOffset(`${g.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${u};
                var w_offset = ${f.indicesToOffset(`${f.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${h};
                  `:``}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${d?4:u}) {
                  ${(()=>{let e=``;if(d)u===4?e+=`
        let xValue = ${g.getByOffset(`x_offset`)};
        let wValue = ${f.getByOffset(`w_offset`)};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:u===2?e+=`
          dotProd = dotProd + dot(vec4<${o}>(${g.getByOffset(`x_offset`)}, ${g.getByOffset(`x_offset + 1u`)}), vec4<${o}>(${f.getByOffset(`w_offset`)}, ${f.getByOffset(`w_offset + 1u`)}));
          x_offset += 2u;
          w_offset += 2u;`:u===1&&(e+=`
          dotProd = dotProd + dot(vec4<${o}>(${g.getByOffset(`x_offset`)}, ${g.getByOffset(`x_offset + 1u`)}, ${g.getByOffset(`x_offset + 2u`)}, ${g.getByOffset(`x_offset + 3u`)}), vec4<${o}>(${f.getByOffset(`w_offset`)}, ${f.getByOffset(`w_offset + 1u`)}, ${f.getByOffset(`w_offset + 2u`)}, ${f.getByOffset(`w_offset + 3u`)}));
          x_offset += 4u;
          w_offset += 4u;`);else if(e+=`
                  let xValue = ${a?g.getByOffset(`${g.indicesToOffset(`${g.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${u}`):g.get(`batch`,`inputChannel`,`idyR`,`idyC`)};
        `,u===1)e+=`
          let w_offset = ${f.indicesToOffset(`${f.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${f.getByOffset(`w_offset / ${h}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let t=0;t<u;t++)e+=`
            let wValue${t} = ${f.getByOffset(`${f.indicesToOffset(`${f.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${t}, wOutChannel)`)} / ${h}`)};
            dotProd = dotProd + xValue[${t}] * wValue${t};`;return e})()}
                  inputChannel = inputChannel + ${d?4:u};
                }
                ${(()=>{if(p===0)return``;if(!d)throw Error(`packInputAs4 ${d} is not true.`);let e=``;if(u===1){e+=`dotProd = dotProd`;for(let t=0;t<p;t++)e+=`
            + ${g.getByOffset(`x_offset + ${t}`)} * ${f.getByOffset(`w_offset + ${t}`)}`;e+=`;`}else if(u===2){if(p!==2)throw Error(`Invalid inputChannelsRemainder ${p}.`);e+=`
          let xValue = ${g.getByOffset(`x_offset`)};
          let wValue = ${f.getByOffset(`w_offset`)};
          dotProd = dotProd + dot(xValue, wValue);`}return e})()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${r?` + bias[d1 / ${m}]`:``};
            ${v.setByOffset(`global_idx`,`value`)};
          `;return`
    ${t.registerUniforms(n).declareVariables(..._,v)}
      ${t.mainStart()}
      ${t.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)};
    ${x}}`}}}}),Jv,Yv,Xv,Zv,Qv,$v,ey,ty,ny,ry=M(()=>{"use strict";qv(),rv(),vh(),Jv=(e,t,n,r,i,a)=>(e-1)*t+n+(r-1)*i+1-a,Yv=(e,t,n,r,i)=>{let a=Math.floor(e/2);t===`SAME_UPPER`?(n[r]=a,n[i]=e-a):t===`SAME_LOWER`&&(n[r]=e-a,n[i]=a)},Xv=(e,t,n,r,i,a,o,s,c,l)=>{let u=e.length-2,d=l.length===0;c.length<u&&c.push(...Array(u-c.length).fill(0));let f=e[0],p=t[s?3:1]*i;for(let i=0,f=e.length-u-+!!s;i<u;++i,++f){let s=e[f],p=d?s*o[i]:l[i],m=Jv(s,o[i],a[i],t[f],n[i],p);Yv(m,r,a,i,i+u),d&&l.push(o[i]*(s-1)+c[i]+(t[f]-1)*n[i]+1-a[i]-a[i+u])}l.splice(0,0,f),l.splice(s?3:1,0,p)},Zv=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((e,t)=>e*t,1)===0){n.length=0;for(let e=2;e<t[1].dims.length;++e)n.push(t[1].dims[e])}let r=e.format===`NHWC`;n.splice(0,0,t[1].dims[0]),n.splice(r?3:1,0,t[1].dims[1]);let i=e.pads.slice(),a=e.outputShape.slice(),o=e.outputPadding.slice(),s=t[0].dims,c=e.dilations.slice();if(c.reduce((e,t)=>e+t,0)===0){let e=t[0].dims.length-2;c=Array(e).fill(1)}let l=e.strides.slice();if(l.reduce((e,t)=>e+t,0)===0){let e=t[0].dims.length-2;l=Array(e).fill(1)}Xv(s,n,c,e.autoPad,e.group,i,l,r,o,a);let u=Object.assign({},e);return Object.assign(u,{kernelShape:n,pads:i,outputPadding:o,outputShape:a,dilations:c,strides:l}),u},Qv=e=>{let t=nv(e),n=e.format,r=[`NOTSET`,`VALID`,`SAME_UPPER`,`SAME_LOWER`][typeof e.autoPad>`u`?0:e.autoPad],i=e.dilations,a=e.group??1,o=e.kernelShape,s=e.pads,c=e.strides,l=e.wIsConst();return{autoPad:r,format:n,dilations:i,group:a,kernelShape:o,outputPadding:e.outputPadding,outputShape:e.outputShape,pads:s,strides:c,wIsConst:l,...t,cacheKey:`${e.format};${t.activation};`}},$v=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw Error(`Conv requires 2 or 3 inputs`);if(e[0].dims.length!==4&&e[0].dims.length!==3)throw Error(`currently only support 2-dimensional conv`);if(e[0].dims.length!==e[1].dims.length)throw Error(`filter does not have same dimension as input`);if(e[0].dims[t.format===`NHWC`?e[0].dims.length-1:1]!==e[1].dims[0])throw Error(`FILTER_IN_CHANNEL should be equal to DATA_CHANNEL`);let n=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==n))throw Error(`invalid bias`);let r=e[0].dims.length-2;if(t.dilations.reduce((e,t)=>e+t,0)>0&&t.dilations.length!==r)throw Error(`dilations should be ${r}D`);if(t.strides.reduce((e,t)=>e+t,0)>0&&t.strides.length!==r)throw Error(`strides should be ${r}D`);if(t.pads.reduce((e,t)=>e+t,0)>0&&t.pads.length!==r*2)throw Error(`pads should be ${r*2}D`);if(t.outputPadding.length!==r&&t.outputPadding.length!==0)throw Error(`output_padding should be ${r}D`);if(t.kernelShape.reduce((e,t)=>e+t,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw Error(`invalid kernel shape`);if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw Error(`invalid output shape`)},ey=(e,t,n,r)=>{let i=e.kernelCustomData.wT??e.compute(hh(t[1],[2,3,0,1]),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=i);let a=[t[0],i];t.length===3&&a.push(t[2]),e.compute(Kv(a,n,r),{inputs:a})},ty=(e,t)=>{let n=t.format===`NHWC`,r=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&r.push(e.inputs[2]);let i=t.kernelShape;(i.length===0||i[0]===0)&&(i=[e.inputs[1].dims[2]]);let a=t.dilations;(a.length===0||a[0]===0)&&(a=[1]);let o=t.strides;(o.length===0||o[0]===0)&&(o=[1]);let s=t.pads;s.length===0&&(s=[0,0]),s=[0,s[0],0,s[1]],o=[1].concat(o),a=[1].concat(a),i=[1].concat(i);let c=t.outputPadding;c=[0].concat(c);let l=Zv({...t,pads:s,strides:o,dilations:a,kernelShape:i,outputPadding:c},r);ey(e,r,l,e=>n?[e[0],e[2],e[3]]:[e[0],e[1],e[3]])},ny=(e,t)=>{if($v(e.inputs,t),e.inputs[0].dims.length===3)ty(e,t);else{let n=Zv(t,e.inputs);ey(e,e.inputs,n)}}}),iy,ay,oy,sy=M(()=>{"use strict";K(),J(),Ym(),$(),iy=(e,t,n,r)=>{let i=q.size(t),a=t.length,o=Z(`input`,e,a),s=Q(`output`,e,a),c=n.dataType===6?n.getInt32Array()[0]:Number(n.getBigInt64Array()[0]),l=q.normalizeAxis(c,a);return{name:`CumSum`,shaderCache:{hint:r.cacheKey,inputDependencies:[`rank`]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},{type:12,data:l},...Y(t,t)]}),getShaderSource:e=>{let t=` i32(${o.indicesGet(`inputIndices`,`uniforms.axis`)}) `,n=X(`uniforms.input_shape`,`uniforms.axis`,a),i=r.reverse?t+(r.exclusive?` + 1`:``):`0`,c=r.reverse?n:t+(r.exclusive?``:` + 1`);return`
                ${e.registerUniform(`outputSize`,`u32`).registerUniform(`axis`,`u32`).declareVariables(o,s)}
                ${e.mainStart()}
                  ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
                  var inputIndices = ${s.offsetToIndices(`global_idx`)};
                  var sum = ${s.type.value}(0);
                  let first : i32 = ${i};
                  let last : i32 = ${c};
                  for (var i : i32 = first; i < last; i++) {
                    ${o.indicesSet(`inputIndices`,`uniforms.axis`,`u32(i)`)};
                    sum = sum + ${o.getByIndices(`inputIndices`)};
                  }
                  ${s.setByOffset(`global_idx`,`sum`)};
                }`}}},ay=(e,t)=>{let n=e.inputs[0].dims,r=e.inputs[0].dataType,i=e.inputs[1];e.compute(iy(r,n,i,t),{inputs:[0]})},oy=e=>{let t=e.exclusive===1,n=e.reverse===1;return Jm({exclusive:t,reverse:n})}}),cy,ly,uy,dy,fy,py=M(()=>{"use strict";K(),J(),Ym(),$(),cy=e=>{if(!e||e.length!==1)throw Error(`DepthToSpace requires 1 input.`);if(e[0].dims.length!==4)throw Error(`DepthToSpace requires 4D input.`)},ly=(e,t,n,r)=>{let i=[];i.push(`fn perm(i: ${r.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`);for(let r=0;r<t;++r)i.push(n.indicesSet(`a`,e[r],`i[${r}]`));return i.push(`return a;}`),i.join(`
`)},uy=(e,t)=>{let n,r,i,a,o,s,c=t.format===`NHWC`,l=t.blocksize,u=t.mode===`DCR`;c?([n,r,i,a]=e.dims,o=u?[n,r,i,l,l,a/l**2]:[n,r,i,a/l**2,l,l],s=u?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([n,r,i,a]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],o=u?[n,l,l,a/l**2,r,i]:[n,a/l**2,l,l,r,i],s=u?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let d=e.reshape(o),f=d.dims.length,p=e.dataType,m=Z(`a`,p,f),h=Q(`output`,p,f);return{name:`DepthToSpace`,shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:[`rank`]},getRunData:e=>{let t=c?[n,r*l,i*l,a/l**2]:[n,a/l**2,r*l,i*l],o=q.size(t),u=d.dims,f=q.sortBasedOnPerm(u,s);return{outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:[{type:12,data:o},...Y(u,f)]}},getShaderSource:e=>`
  ${e.registerUniform(`output_size`,`u32`).declareVariables(m,h)}

  ${ly(s,f,m,h)}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}

    let indices = ${h.offsetToIndices(`global_idx`)};
    let aIndices = perm(indices);

    ${h.setByOffset(`global_idx`,m.getByIndices(`aIndices`))}
  }`}},dy=(e,t)=>{cy(e.inputs),e.compute(uy(e.inputs[0],t))},fy=e=>Jm({blocksize:e.blocksize,mode:e.mode,format:e.format})}),my,hy,gy,_y,vy,yy,by,xy,Sy,Cy,wy,Ty,Ey,Dy,Oy,ky,Ay,jy=M(()=>{"use strict";K(),J(),Ym(),$(),my=256,hy=512,gy=2*Math.PI,_y=e=>{let t=[],n=e;for(let e of[4,2,3,5])for(;n%e===0;)t.push(e),n/=e;return n===1?t:void 0},vy=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},yy=(e,t,n,r,i)=>{let a=n/e,o=hy-r,s=e=>`smem[${o}u + base + ${e*t}u]`,c=`  for (var t = local_idx; t < ${a}u; t += ${my}u) {
`;c+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,c+=`    var leg: array<vec2<f32>, 5>;
`;for(let n=0;n<e;n++){let o=`${r}u + t + ${n*a}u`;if(n===0)c+=`    leg[0] = smem[${o}];
`;else{let r=i*gy*n/(e*t);c+=`    { let a = ${vy(r)} * angleUnit; leg[${n}] = cmul(smem[${o}], vec2<f32>(cos(a), sin(a))); }
`}}if(c+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)c+=`    ${s(0)} = leg[0] + leg[1];
    ${s(1)} = leg[0] - leg[1];
`;else if(e===4){let e=i<0?`vec2<f32>(oddDiff.y, -oddDiff.x)`:`vec2<f32>(-oddDiff.y, oddDiff.x)`;c+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,c+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,c+=`    let oddRot = ${e};
`,c+=`    ${s(0)} = evenSum + oddSum;
    ${s(1)} = evenDiff + oddRot;
`,c+=`    ${s(2)} = evenSum - oddSum;
    ${s(3)} = evenDiff - oddRot;
`}else for(let t=0;t<e;t++){let n=[`leg[0]`];for(let r=1;r<e;r++){let a=i*gy*(r*t)/e,o=vy(Math.cos(a)),s=vy(Math.sin(a));n.push(`vec2<f32>(leg[${r}].x*${o} - leg[${r}].y*${s}, leg[${r}].x*${s} + leg[${r}].y*${o})`)}c+=`    ${s(t)} = ${n.join(` + `)};
`}return`${c}  }
  workgroupBarrier();
`},by=(e,t,n)=>{let r=``,i=1,a=0;for(let o of e)r+=yy(o,i,t,a,n),i*=o,a=hy-a;return{code:r,resultOffset:a}},xy=(e,t,n,r,i)=>{let a=e.dims,o=a.length,s=a[o-1],c=a[t],l=n&&r?(c-1)*2:c;i!==void 0&&(l=i);let u=n&&r?1:2,d=r&&!n?Math.floor(l/2)+1:l,f=a.slice();f[t]=d,f[o-1]=u;let p=1;for(let e=t+1;e<o-1;e++)p*=a[e];let m=q.size(a)/s/c;return{dataType:e.dataType,outputDims:f,length:l,signalLength:c,inner:p,batch:m,inputComponents:s,outputComponents:u,outputLength:d,inverse:n,onesided:r}},Sy=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(`;`),Cy=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],wy=(e,t,n)=>e.registerUniform(`batch`,`u32`).registerUniform(`signalLength`,`u32`).registerUniform(`inner`,`u32`).registerUniform(`outputLength`,`u32`).declareVariables(t,n),Ty=e=>{let{dataType:t,length:n,inputComponents:r,outputComponents:i,inverse:a,onesided:o}=e,s=$m(t),c=a?1:-1,l=a?1/n:1,u=_y(n);return{name:`DFT`,shaderCache:{hint:Sy(e,`fft`),inputDependencies:[`type`]},getShaderSource:e=>{let d=Z(`x`,t,[1]),f=Q(`y`,t,[1]),p=e=>{let t=`inBase + (${e}) * uniforms.inner * ${r}u`;return`vec2<f32>(${`f32(${d.getByOffset(t)})`}, ${r===2?`f32(${d.getByOffset(`${t} + 1u`)})`:`0.0`})`},m;if(a&&o){let e=Math.floor(n/2)+1,t=n%2==0?`select(provided, provided - 1u, provided == ${e}u)`:`provided`;m=`
    let provided = min(uniforms.signalLength, ${e}u);
    for (var i = local_idx; i < ${n}u; i += ${my}u) {
      if (i < provided) { smem[i] = ${p(`i`)}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${t}; k += ${my}u) {
      let h = smem[k];
      smem[${n}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else m=`
    let loadCount = min(uniforms.signalLength, ${n}u);
    for (var i = local_idx; i < ${n}u; i += ${my}u) {
      if (i < loadCount) { smem[i] = ${p(`i`)}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:h,resultOffset:g}=by(u,n,c),_=l===1?`smem[${g}u + i]`:`smem[${g}u + i] * ${vy(l)}`,v=i===2?f.setByOffset(`off + 1u`,`${s}(v.y)`):``;return`
  ${wy(e,d,f)}
  var<workgroup> smem: array<vec2<f32>, ${2*hy}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${e.mainStart(my)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${r}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${i}u;
    ${m}
${h}    for (var i = local_idx; i < uniforms.outputLength; i += ${my}u) {
      let v = ${_};
      let off = outBase + i * uniforms.inner * ${i}u;
      ${f.setByOffset(`off`,`${s}(v.x)`)}
      ${v}
    }
  }`},getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:Cy(e),dispatchGroup:{x:e.batch}})}},Ey=e=>{let{dataType:t,length:n,inputComponents:r,outputComponents:i,inverse:a,onesided:o}=e,s=$m(t),c=a?1:-1,l=a?1/n:1;return{name:`DFT`,shaderCache:{hint:Sy(e,`direct`),inputDependencies:[`type`]},getShaderSource:e=>{let u=Z(`x`,t,[1]),d=Q(`y`,t,[1]),f=e=>{let t=`inBase + (${e}) * uniforms.inner * ${r}u`;return`vec2<f32>(${`f32(${u.getByOffset(t)})`}, ${r===2?`f32(${u.getByOffset(`${t} + 1u`)})`:`0.0`})`},p=a&&o?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(n/2)+1}u);
    if (k < provided) { return ${f(`k`)}; }
    let m = ${n}u - k;
    if (m < provided) {
      let h = ${f(`m`)};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${f(`n`)}; }
    return vec2<f32>(0.0, 0.0);
  }`,m=`
      let angle = ${vy(c*gy)} * f32(knMod) / ${vy(n)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${n}u) { knMod -= ${n}u; }`,h=i===2?d.setByOffset(`off + 1u`,`${s}(v.y)`):``,g=l===1?`acc`:`acc * ${vy(l)}`;return`
  ${wy(e,u,d)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${p}
  ${e.mainStart(my)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${r}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${i}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${my}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${n}u; n++) {${m}
      }
      let v = ${g};
      let off = outBase + k * uniforms.inner * ${i}u;
      ${d.setByOffset(`off`,`${s}(v.x)`)}
      ${h}
    }
  }`},getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:Cy(e),dispatchGroup:{x:e.batch}})}},Dy=e=>{if(!e||e.dataType===0)return;if(q.size(e.dims)!==1)throw Error(`DFT optional scalar inputs must have exactly 1 element.`);if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw Error(`DFT optional scalar inputs are out of JavaScript safe integer range.`);return t},Oy=e=>{if(!e||e.length<1)throw Error(`DFT requires at least 1 input.`);let t=e[0].dims;if(t.length<2)throw Error(`DFT input must have at least 2 dimensions.`);let n=t[t.length-1];if(n!==1&&n!==2)throw Error(`DFT input's innermost dimension must be 1 (real) or 2 (complex).`)},ky=(e,t)=>{Oy(e.inputs);let n=e.inputs[0],r=n.dims.length,i=t.inverse!==0,a=t.onesided!==0,o=Dy(e.inputs[1]);if(o!==void 0&&o<=0)throw Error(`dft_length must be greater than zero.`);let s=q.normalizeAxis(Dy(e.inputs[2])??t.axis,r);if(s===r-1)throw Error(`DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.`);if(i&&a&&n.dims[r-1]!==2)throw Error(`Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).`);let c=xy(n,s,i,a,o);if(c.length<=0)throw Error(`Invalid DFT length: ${c.length}`);let l=c.length<=hy&&_y(c.length)!==void 0?Ty(c):Ey(c);e.compute(l,{inputs:[0]})},Ay=e=>Jm({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),My,Ny,Py,Fy,Iy,Ly,Ry,zy,By,Vy,Hy,Uy=M(()=>{"use strict";K(),J(),Ym(),$(),My=`[a-zA-Z]|\\.\\.\\.`,Ny=`(`+My+`)+`,Py=`^`+Ny+`$`,Fy=`(`+Ny+`,)*`+Ny,Iy=`^`+Fy+`$`,Ly=class{constructor(e=-1){this.symbolToIndices=/* @__PURE__ */ new Map,this.inputIndex=e}addSymbol(e,t){let n=this.symbolToIndices.get(e);n===void 0?n=[t]:n.push(t),this.symbolToIndices.set(e,n)}},Ry=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=/* @__PURE__ */ new Map,this.lhs=[],this.outputDims=[];let[n,r]=t.includes(`->`)?t.split(`->`,2):[t,``];if(!n.match(RegExp(Iy)))throw Error(`Invalid LHS term`);if(n.split(`,`).forEach((t,n)=>{let r=e[n].dims.slice();if(!t.match(RegExp(Py)))throw Error(`Invalid LHS term`);let i=this.processTerm(t,!0,r,n);this.lhs.push(i)}),r===``)r+=[...this.symbolToInfo.entries()].filter(([e,t])=>t.count===1||e===`...`).map(([e])=>e).join(``);else if(!r.match(RegExp(Ny)))throw Error(`Invalid RHS`);r.match(RegExp(My,`g`))?.forEach(e=>{if(e===`...`)this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let t=this.symbolToInfo.get(e);if(t===void 0)throw Error(`Invalid RHS symbol`);this.outputDims.push(t.dimValue)}}),this.rhs=this.processTerm(r,!1,this.outputDims)}addSymbol(e,t,n){let r=this.symbolToInfo.get(e);if(r!==void 0){if(r.dimValue!==t&&r.count!==1)throw Error(`Dimension mismatch`);r.count++,r.inputIndices.push(n)}else r={count:1,dimValue:t,inputIndices:[n]};this.symbolToInfo.set(e,r)}processTerm(e,t,n,r=-1){let i=n.length,a=!1,o=[],s=0;if(!e.match(RegExp(Py))&&!t&&e!==``)throw Error(`Invalid LHS term`);let c=e.match(RegExp(My,`g`)),l=new Ly(r);return c?.forEach((e,u)=>{if(e===`...`){if(a)throw Error(`Only one ellipsis is allowed per input term`);a=!0;let e=i-c.length+1;if(e<0)throw Error(`Ellipsis out of bounds`);if(o=n.slice(s,s+e),this.hasEllipsis){if(this.ellipsisDims.length!==o.length||this.ellipsisDims.toString()!==o.toString())throw Error(`Ellipsis dimensions mismatch`)}else if(t)this.hasEllipsis=!0,this.ellipsisDims=o;else throw Error(`Ellipsis must be specified in the LHS`);for(let e=0;e<o.length;e++){let t=String.fromCharCode(48+e);l.addSymbol(t,u+e),this.addSymbol(t,n[s++],r)}}else l.addSymbol(e,u+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(e,n[s++],r)}),l}},zy=e=>e+`_max`,By=(e,t,n,r)=>{let i=e.map(e=>e.length).map((e,n)=>Z(`input${n}`,t,e)),a=q.size(r),o=Q(`output`,t,r.length),s=[...n.symbolToInfo.keys()].filter(e=>!n.rhs.symbolToIndices.has(e));return{name:`Einsum`,shaderCache:{hint:n.equation,inputDependencies:e.map(()=>`rank`)},getRunData:()=>{let i=s.filter(e=>n.symbolToInfo.has(e)).map(e=>({type:12,data:n.symbolToInfo.get(e)?.dimValue||0}));i.push({type:12,data:a});let o=e.map((e,t)=>[...Y(e)]).reduce((e,t)=>e.concat(t),i);return o.push(...Y(r)),{outputs:[{dims:r,dataType:t}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:o}},getShaderSource:e=>{let t=[],r=[],a=[],c=[],l=[],u=n.symbolToInfo.size===n.rhs.symbolToIndices.size;n.symbolToInfo.forEach((e,s)=>{if(n.rhs.symbolToIndices.has(s)){let r=n.rhs.symbolToIndices.get(s)?.[0];r!==void 0&&n.lhs.forEach((n,a)=>{if(e.inputIndices.includes(a)){let e=n.symbolToIndices.get(s);if(e===void 0)throw Error(`Invalid symbol error`);e.forEach(e=>{t.push(`${i[a].indicesSet(`input${a}Indices`,e,o.indicesGet(`outputIndices`,r))}`)})}})}else n.lhs.forEach((t,n)=>{if(e.inputIndices.includes(n)){let e=t.symbolToIndices.get(s);if(e===void 0)throw Error(`Invalid symbol error`);e.forEach(e=>{r.push(`${i[n].indicesSet(`input${n}Indices`,e,`${s}`)}`)}),l.push(`prod *= ${i[n].getByIndices(`input${n}Indices`)};`)}}),a.push(`for(var ${s}: u32 = 0; ${s} < uniforms.${zy(s)}; ${s}++) {`),c.push(`}`)});let d=u?[...t,`let sum = ${i.map((e,t)=>e.getByIndices(`input${t}Indices`)).join(` * `)};`]:[...t,`var sum = 0.0;`,...a,...r,`var prod = 1.0;`,...l,`sum += prod;`,...c];return`
            ${e.registerUniforms(s.map(e=>({name:`${zy(e)}`,type:`u32`}))).registerUniform(`outputSize`,`u32`).declareVariables(...i,o)}

            ${e.mainStart()}
            ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
            var outputIndices = ${o.offsetToIndices(`global_idx`)};
            ${i.map((e,t)=>`var input${t}Indices: ${i[t].type.indices};`).join(`
`)}
            ${d.join(`
`)};
            ${o.setByOffset(`global_idx`,`sum`)};
          }`}}},Vy=(e,t)=>{let n=new Ry(e.inputs,t.equation),r=n.outputDims,i=e.inputs.map((e,t)=>e.dims);e.compute(By(i,e.inputs[0].dataType,n,r))},Hy=e=>{let t=e.equation.replace(/\s+/g,``);return Jm({equation:t})}}),Wy,Gy,Ky,qy,Jy,Yy=M(()=>{"use strict";K(),J(),$(),Wy=e=>{if(!e||e.length!==2)throw Error(`Expand requires 2 input.`);let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),r=n.length<t.length?0:n.length-t.length,i=t.length<n.length?0:t.length-n.length;for(;r<n.length&&i<t.length;++r,++i)if(n[r]!==t[i]&&n[r]!==1&&t[i]!==1)throw Error(`Expand requires shape to be broadcastable to input`)},Gy=(e,t)=>{let n=e.length-t.length,r=[];for(let t=0;t<n;++t)r.push(e[t]);for(let i=0;i<t.length;++i)r.push(t[i]===1?e[i+n]:t[i]);return r},Ky=(e,t)=>e.length>t.length?Gy(e,t):Gy(t,e),qy=e=>{let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),r=Ky(t,n),i=e[0].dataType,a=i===9||q.size(t)===1,o=i===9||t.length>0&&t[t.length-1]%4==0?4:1,s=a||r.length>0&&r[r.length-1]%4==0?4:1,c=Math.ceil(q.size(r)/s),l=e=>{let n=Z(`input`,i,t.length,o),a=Q(`output`,i,r.length,s),c;if(i===9){let e=(e,t,r=``)=>`
          let outputIndices${t} = ${a.offsetToIndices(`outputOffset + ${t}u`)};
          let offset${t} = ${n.broadcastedIndicesToOffset(`outputIndices${t}`,a)};
          let index${t} = offset${t} / 4u;
          let component${t} = offset${t} % 4u;
          ${e}[${t}] = ${r}(${n.getByOffset(`index${t}`)}[component${t}]);
        `;c=`
        let outputOffset = global_idx * ${s};
        var data = vec4<u32>(0);
        ${e(`data`,0,`u32`)}
        ${e(`data`,1,`u32`)}
        ${e(`data`,2,`u32`)}
        ${e(`data`,3,`u32`)}
        ${a.setByOffset(`global_idx`,`data`)}
      }`}else c=`
        let outputIndices = ${a.offsetToIndices(`global_idx * ${s}`)};
        let inputOffset = ${n.broadcastedIndicesToOffset(`outputIndices`,a)};
        let data = ${a.type.value}(${n.getByOffset(`inputOffset / ${o}`)});
        ${a.setByOffset(`global_idx`,`data`)}
      }`;return`
    ${e.registerUniform(`vec_size`,`u32`).declareVariables(n,a)}
    ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.vec_size`)}
    ${c}`},u=[{type:12,data:c},...Y(t,r)];return{name:`Expand`,shaderCache:{hint:`${r.length};${o}${s}`,inputDependencies:[`rank`]},getShaderSource:l,getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:u})}},Jy=e=>{Wy(e.inputs),e.compute(qy(e.inputs),{inputs:[0]})}}),Xy,Zy,Qy=M(()=>{"use strict";K(),J(),$(),k_(),Xy=e=>{let t=e[0].dataType,n=q.size(e[0].dims),r=q.size(e[1].dims),i=r%4==0;return{name:`FastGeluWithBias`,shaderCache:{hint:`${i}`,inputDependencies:[`type`,`type`]},getShaderSource:e=>{let n=Z(`x`,t,[1],4),r=Z(`bias`,t,[1],4),a=Q(`y`,t,[1],4),o=[{name:`output_vec_size`,type:`u32`},{name:`bias_size`,type:`u32`}],s=e=>`
      let bias${e}_offset: u32 = (global_idx * 4 + ${e}) % uniforms.bias_size;
      let bias${e} = ${r.getByOffset(`bias${e}_offset / 4`)}[bias${e}_offset % 4];`,c=i?`
      let bias = ${r.getByOffset(`global_idx % (uniforms.bias_size / 4)`)};`:`${s(0)}${s(1)}${s(2)}${s(3)}
      let bias = ${n.type.value}(bias0, bias1, bias2, bias3);`;return`${e.registerUniforms(o).declareVariables(n,r,a)}

    ${x_($m(t))}

    ${e.mainStart(Xm)}
      ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_vec_size`)}

      let x = ${n.getByOffset(`global_idx`)};
      ${c}
      let x_in = x + bias;
      ${a.setByOffset(`global_idx`,S_(`x_in`))}
    }`},getRunData:e=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],programUniforms:[{type:12,data:Math.ceil(n/4)},{type:12,data:r}],dispatchGroup:{x:Math.ceil(n/Xm/4)}})}},Zy=e=>{e.inputs.length<2||q.size(e.inputs[1].dims)===0?C_(e):e.compute(Xy(e.inputs))}}),$y,eb,tb,nb,rb=M(()=>{"use strict";K(),J(),Ym(),$(),$y=e=>{if(!e||e.length!==2)throw Error(`Gather requires 2 inputs.`)},eb=(e,t)=>{let n=e[0].dims,r=e[1].dims,i=n.length,a=q.normalizeAxis(t.axis,i),o=n.slice(0);o.splice(a,1,...r);let s=n[a],c=e[0].dataType===9?4:1,l=Math.ceil(q.size(o)/c),u=[{type:12,data:l},{type:6,data:s},{type:12,data:a},...Y(e[0].dims,e[1].dims,o)];return{name:`Gather`,shaderCache:{hint:t.cacheKey,inputDependencies:[`rank`,`rank`]},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:u}),getShaderSource:t=>{let n=Z(`data`,e[0].dataType,e[0].dims.length,c),s=Z(`inputIndices`,e[1].dataType,e[1].dims.length),l=Q(`output`,e[0].dataType,o.length,c),u=e=>{let t=r.length,c=`var indicesIndices${e}  = ${s.type.indices}(0);`;for(let n=0;n<t;n++)c+=`${t>1?`indicesIndices${e}[${n}]`:`indicesIndices${e}`} = ${o.length>1?`outputIndices${e}[uniforms.axis + ${n}]`:`outputIndices${e}`};`;c+=`
          var idx${e} = ${s.getByIndices(`indicesIndices${e}`)};
          if (idx${e} < 0) {
            idx${e} = idx${e} + uniforms.axisDimLimit;
          }
          var dataIndices${e} : ${n.type.indices};
        `;for(let n=0,r=0;n<i;n++)n===a?(c+=`${i>1?`dataIndices${e}[${n}]`:`dataIndices${e}`} = u32(idx${e});`,r+=t):(c+=`${i>1?`dataIndices${e}[${n}]`:`dataIndices${e}`} = ${o.length>1?`outputIndices${e}[${r}]`:`outputIndices${e}`};`,r++);return c},d;if(e[0].dataType===9){let e=(e,t,r=``)=>`
          let outputIndices${t} = ${l.offsetToIndices(`outputOffset + ${t}u`)};
          ${u(t)};
          let offset${t} = ${n.indicesToOffset(`dataIndices${t}`)};
          let index${t} = offset${t} / 4u;
          let component${t} = offset${t} % 4u;
          ${e}[${t}] = ${r}(${n.getByOffset(`index${t}`)}[component${t}]);
        `;d=`
        let outputOffset = global_idx * ${c};
        var value = vec4<u32>(0);
        ${e(`value`,0,`u32`)}
        ${e(`value`,1,`u32`)}
        ${e(`value`,2,`u32`)}
        ${e(`value`,3,`u32`)}
        ${l.setByOffset(`global_idx`,`value`)}
      `}else d=`
      let outputIndices = ${l.offsetToIndices(`global_idx`)};
      ${u(``)};
      let value = ${n.getByIndices(`dataIndices`)};
      ${l.setByOffset(`global_idx`,`value`)};
      `;return`
      ${t.registerUniform(`outputSize`,`u32`).registerUniform(`axisDimLimit`,`i32`).registerUniform(`axis`,`u32`).declareVariables(n,s,l)}
      ${t.mainStart()}
        ${t.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
        ${d}
      }`}}},tb=e=>Jm({axis:e.axis}),nb=(e,t)=>{let n=e.inputs;$y(n),e.compute(eb(e.inputs,t))}}),ib,ab,ob,sb=M(()=>{"use strict";K(),J(),$(),ib=(e,t,n,r,i,a,o,s,c)=>{let l=[{type:12,data:a},{type:12,data:r},{type:12,data:i},{type:12,data:n},{type:12,data:o},{type:12,data:s},{type:12,data:c}],u=[a];return l.push(...Y(t.dims,u)),e.compute({name:`computeSliceOffsets`,shaderCache:{hint:`${i.length}_${n.length}`,inputDependencies:[`rank`]},getRunData:()=>({outputs:[{dims:u,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:l}),getShaderSource:e=>{let r=[Z(`indices_data`,t.dataType,t.dims.length),Q(`input_slice_offsets_data`,12,1,1)],a=[{name:`output_size`,type:`u32`},{name:`batch_dims`,type:`u32`},{name:`input_dims`,type:`u32`,length:i.length},{name:`sizes_from_slice_dims_data`,type:`u32`,length:n.length},{name:`num_slices_per_batch`,type:`u32`},{name:`input_batch_stride`,type:`u32`},{name:`num_slice_dims`,type:`u32`}];return`
  ${e.registerUniforms(a).declareVariables(...r)}
  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${i.length===1?`index += i32(uniforms.input_dims);`:`index += i32(uniforms.input_dims[input_dim_idx]);`}
      }
      ${n.length===1?`relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);`:`relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);`}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`}},{inputs:[t],outputs:[-1]})[0]},ab=(e,t)=>{let n=e.inputs,r=n[0].dims,i=n[0].dataType,a=n[1].dims,o=a[a.length-1],s=q.sizeToDimension(a,a.length-1),c=q.sizeFromDimension(r,t.batchDims+o),l=q.sizeToDimension(r,t.batchDims),u=q.sizeFromDimension(r,t.batchDims),d=s/l,f=Array(o),p=c;for(let e=0;e<o;++e)f[o-1-e]=p,p*=r[t.batchDims+o-1-e];let m=ib(e,n[1],f,t.batchDims,r,s,d,u,o),h=t.batchDims+o;if(h>r.length)throw Error(`last dimension of indices must not be larger than rank of input tensor`);let g=a.slice(0,-1).concat(r.slice(h)),_=q.size(g),v=[{type:12,data:_},{type:12,data:c},...Y(n[0].dims,m.dims,g)];e.compute({name:`GatherND`,shaderCache:{hint:t.cacheKey,inputDependencies:[`rank`,`rank`]},getRunData:()=>({outputs:[{dims:g,dataType:i}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:v}),getShaderSource:e=>{let t=Z(`data`,n[0].dataType,n[0].dims.length),r=Z(`slice_offsets`,12,m.dims.length),i=Q(`output`,n[0].dataType,g.length);return`
          ${e.registerUniform(`output_size`,`u32`).registerUniform(`slice_size`,`u32`).declareVariables(t,r,i)}
            ${e.mainStart()}
            ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`}},{inputs:[n[0],m]})},ob=e=>({batchDims:e.batch_dims,cacheKey:``})}),cb,lb,ub,db,fb=M(()=>{"use strict";K(),J(),Ym(),$(),cb=(e,t)=>{if(e.length<3||e.length>4)throw Error(`GatherBlockQuantized requires 3 or 4 inputs.`);let n=q.normalizeAxis(t.quantizeAxis,e[0].dims.length),r=t.blockSize,i=e[0],a=e[2],o=e.length===4?e[3]:void 0;if(a.dims.length!==i.dims.length||!i.dims.map((e,t)=>t===n?Math.ceil(e/r)===a.dims[t]:e===a.dims[t]).reduce((e,t)=>e&&t,!0))throw Error(`Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.`);if(o){if(o.dataType!==i.dataType)throw Error(`Zero point must have the same data type as the input tensor.`);if(o.dims.length!==a.dims.length||!o.dims.map((e,t)=>e===a.dims[t]).reduce((e,t)=>e&&t,!0))throw Error(`Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.`)}},lb=(e,t)=>{let n=e[0].dims,r=e[1].dims,i=n.length,a=q.normalizeAxis(t.gatherAxis,i),o=q.normalizeAxis(t.quantizeAxis,i),s=n.slice(0);s.splice(a,1,...r);let c=q.size(s),l=e[2].dataType,u=e[0].dataType===22,d=[{type:12,data:c},{type:12,data:o},{type:12,data:a},{type:12,data:t.blockSize},...Y(...e.map((e,t)=>e.dims),s)];return{name:`GatherBlockQuantized`,shaderCache:{hint:`${t.cacheKey};${e.filter((e,t)=>t!==1).map(e=>e.dims.join(`_`)).join(`;`)}`,inputDependencies:Array.from({length:e.length},(e,t)=>`rank`)},getRunData:()=>({outputs:[{dims:s,dataType:l}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:d}),getShaderSource:t=>{let i=Z(`data`,e[0].dataType,e[0].dims.length),o=Z(`inputIndices`,e[1].dataType,e[1].dims.length),c=Z(`scales`,e[2].dataType,e[2].dims.length),d=e.length>3?Z(`zeroPoint`,e[3].dataType,e[3].dims.length):void 0,f=Q(`output`,l,s.length),p=[i,o,c];return d&&p.push(d),`
        ${t.registerUniforms([{name:`output_size`,type:`u32`},{name:`quantize_axis`,type:`u32`},{name:`gather_axis`,type:`u32`},{name:`block_size`,type:`u32`}]).declareVariables(...p,f)}
        ${t.mainStart()}
        let output_indices = ${f.offsetToIndices(`global_idx`)};
        var indices_indices = ${o.type.indices}(0);
        ${r.length>1?`
          for (var i: u32 = 0; i < ${r.length}; i++) {
            let index = ${f.indicesGet(`output_indices`,`uniforms.gather_axis + i`)};
            ${o.indicesSet(`indices_indices`,`i`,`index`)};
          }`:`indices_indices = ${f.indicesGet(`output_indices`,`uniforms.gather_axis`)};`};
        var data_indices = ${i.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${f.indicesGet(`output_indices`,`i`)};
          ${i.indicesSet(`data_indices`,`i`,`index`)};
        }
        var index_from_indices = ${o.getByIndices(`indices_indices`)};
        if (index_from_indices < 0) {
          index_from_indices += ${n[a]};
        }
        ${i.indicesSet(`data_indices`,`uniforms.gather_axis`,`u32(index_from_indices)`)};
        for (var i = uniforms.gather_axis + 1; i < ${s.length}; i++) {
          let index = ${f.indicesGet(`output_indices`,`i + ${r.length} - 1`)};
          ${i.indicesSet(`data_indices`,`i`,`index`)};
        }
        let data_offset = ${i.indicesToOffset(`data_indices`)};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${i.getByOffset(`data_offset / 8`)};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${u?`unpack4xI8`:`unpack4xU8`}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${c.indicesGet(`data_indices`,`uniforms.quantize_axis`)} / uniforms.block_size;
        ${c.indicesSet(`scale_indices`,`uniforms.quantize_axis`,`quantize_axis_index`)};
        var scale = ${c.getByIndices(`scale_indices`)};
        ${d?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${d.indicesToOffset(`zero_point_indices`)};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${d.getByOffset(`zero_point_offset / 8`)};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${u?`unpack4xI8`:`unpack4xU8`}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:`var zero_point = 0`};
        let dequantized_data = ${$m(l)}(quantized_data - zero_point) * scale;
        ${f.setByOffset(`global_idx`,`dequantized_data`)};
    }`}}},ub=(e,t)=>{let n=e.inputs;cb(n,t),e.compute(lb(e.inputs,t))},db=e=>Jm({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),pb,mb,hb,gb,_b=M(()=>{"use strict";K(),J(),Ym(),$(),pb=e=>{if(!e||e.length!==2)throw Error(`GatherElements requires 2 inputs.`);if(e[0].dims.length<1)throw Error(`GatherElements requires that the data input be rank >= 1.`);if(e[0].dims.length!==e[1].dims.length)throw Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},mb=(e,t)=>{let n=e[0].dims,r=e[0].dataType,i=n.length,a=e[1].dims,o=e[1].dataType,s=q.normalizeAxis(t.axis,i),c=n[s],l=a.slice(0),u=q.size(l),d=Z(`input`,r,i),f=Z(`indicesInput`,o,a.length),p=Q(`output`,r,l.length),m=[{type:12,data:u},{type:6,data:c},{type:12,data:s}];return m.push(...Y(n,a,l)),{name:`GatherElements`,shaderCache:{inputDependencies:[`rank`,`rank`]},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:m}),getShaderSource:e=>`
      ${e.registerUniform(`outputSize`,`u32`).registerUniform(`axisDimLimit`,`i32`).registerUniform(`axis`,`u32`).declareVariables(d,f,p)}
      ${e.mainStart()}
      ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}

      let outputIndices = ${p.offsetToIndices(`global_idx`)};

      var idx = ${f.getByOffset(`global_idx`)};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${d.type.indices}(outputIndices);
      ${d.indicesSet(`inputIndices`,`uniforms.axis`,`u32(idx)`)};
      let value = ${d.getByIndices(`inputIndices`)};

      ${p.setByOffset(`global_idx`,`value`)};
  }`}},hb=e=>Jm({axis:e.axis}),gb=(e,t)=>{let n=e.inputs;pb(n),e.compute(mb(e.inputs,t))}}),vb,yb,bb,xb,Sb=M(()=>{"use strict";K(),J(),$(),vb=e=>{if(!e)throw Error(`Input is missing`);if(e.length<2||e.length>3)throw Error(`Invaid input number.`);if(e.length===3&&e[2].dims.length>2)throw Error(`Invalid input shape of C`);if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw Error(`Input types are mismatched`)},yb=(e,t)=>{let n=e[0].dims.slice(),r=e[1].dims.slice(),[i,a,o]=hm.getShapeOfGemmResult(n,t.transA,r,t.transB,e.length===3?e[2].dims:void 0),s=[i,a];if(!s)throw Error(`Can't use gemm on the given tensors`);let c=Math.ceil(a/16),l=Math.ceil(i/16);q.size(s);let u=[{type:12,data:c},{type:12,data:i},{type:12,data:a},{type:12,data:o},{type:1,data:t.alpha},{type:1,data:t.beta}],d=[`type`,`type`];return e.length===3&&(u.push(...Y(e[2].dims)),d.push(`rank`)),u.push(...Y(s)),{name:`GemmShared`,shaderCache:{hint:`${t.cacheKey}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:c*l},programUniforms:u}),getShaderSource:n=>{let r=Z(`a`,e[0].dataType,e[0].dims),i=Z(`b`,e[1].dataType,e[1].dims),a=null,o=[r,i];e.length===3&&(a=Z(`c`,e[2].dataType,e[2].dims.length),o.push(a));let c=Q(`output`,e[0].dataType,s.length);o.push(c);let l=[{name:`num_tile_n`,type:`u32`},{name:`M`,type:`u32`},{name:`N`,type:`u32`},{name:`K`,type:`u32`},{name:`alpha`,type:`f32`},{name:`beta`,type:`f32`}],u=``,d=``;t.transA&&t.transB?(d=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${r.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${i.type.value}(0);
      }
      `,u=`value += tile_a[k][local_id.y] * tile_b[local_id.x][k];`):t.transA&&!t.transB?(d=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${r.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${i.type.value}(0);
      }
      `,u=`value += tile_a[k][local_id.y] * tile_b[k][local_id.x];`):!t.transA&&t.transB?(d=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${r.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${i.type.value}(0);
      }
      `,u=`value += tile_a[local_id.y][k] * tile_b[local_id.x][k];`):!t.transA&&!t.transB&&(d=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${r.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${i.type.value}(0);
      }
      `,u=`value += tile_a[local_id.y][k] * tile_b[k][local_id.x];`);let f=t.alpha===1?``:`value *= uniforms.alpha;`;return`
  ${n.registerUniforms(l).declareVariables(...o)}
  var<workgroup> tile_a: array<array<${r.type.storage}, 16>, 16>;
  var<workgroup> tile_b: array<array<${i.type.storage}, 16>, 16>;
  ${n.mainStart([16,16,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * 16;
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * 16;
    let num_tiles = (uniforms.K - 1) / 16 + 1;
    var k_start = 0u;
    var value = ${c.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${d}
      k_start = k_start + 16;
      workgroupBarrier();

      for (var k: u32 = 0u; k < 16; k++) {
        ${u}
      }
      workgroupBarrier();
    }

    ${f}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${a==null?``:`let cOffset = ${a.broadcastedIndicesToOffset(`vec2(m, n)`,c)}; value += ${c.type.value}(uniforms.beta) * ${a.getByOffset(`cOffset`)};`}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`}}},bb=e=>({transA:e.transA,transB:e.transB,alpha:e.alpha,beta:e.beta,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}),xb=(e,t)=>{vb(e.inputs),e.compute(yb(e.inputs,t))}}),Cb,wb,Tb,Eb,Db,Ob,kb,Ab,jb,Mb,Nb,Pb,Fb,Ib,Lb=M(()=>{"use strict";K(),J(),Ym(),$(),[Cb,wb,Tb,Eb]=[0,1,2,3],Db=e=>{if(e[0].dims.length!==4)throw Error(`only 4-D tensor is supported.`);if(e[0].dims.length!==e[1].dims.length)throw Error(`input dimensions must be equal to grid dimensions`);if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw Error(`grid batch size must match input batch size`)},Ob=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,kb=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Ab=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,jb=e=>`
  ${e.paddingMode===`reflection`?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:``}
`,Mb=(e,t,n)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${Cb}] = batch;
     indices[${wb}] = channel;`+(()=>{switch(n.paddingMode){case`zeros`:return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Tb}] = u32(r);
            indices[${Eb}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case`border`:return`
          indices[${Tb}] = u32(clamp(r, 0, H - 1));
          indices[${Eb}] = u32(clamp(c, 0, W - 1));
        `;case`reflection`:return`
          indices[${Tb}] = gs_reflect(r, border[1], border[3]);
          indices[${Eb}] = gs_reflect(c, border[0], border[2]);
        `;default:throw Error(`padding mode ${n.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices(`indices`)};
  }
`,Nb=(e,t,n)=>(()=>{switch(n.mode){case`nearest`:return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${Cb}], indices[${wb}], border);
        `;case`bilinear`:return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${Cb}], indices[${wb}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${Cb}], indices[${wb}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${Cb}], indices[${wb}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${Cb}], indices[${wb}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case`bicubic`:return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${Cb}], indices[${wb}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw Error(`mode ${n.mode} is not supported`)}})()+`${e.setByOffset(`global_idx`,`result`)}`,Pb=(e,t)=>{let n=Z(`x`,e[0].dataType,e[0].dims.length),r=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],i=Z(`grid`,e[1].dataType,r.length,2),a=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format===`NHWC`&&(a=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[Cb,wb,Tb,Eb]=[0,3,1,2]);let o=Q(`output`,e[0].dataType,a.length),s=n.type.value,c=[{type:12,data:q.size(a)},...Y(e[0].dims,r,a)];return{name:`GridSample`,shaderCache:{hint:`${t.cacheKey}`,inputDependencies:[`type`,`type`]},getRunData:e=>{let t=q.size(a);return{outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(t/64)},programUniforms:c}},getShaderSource:e=>`
  ${e.registerUniform(`output_size`,`u32`).declareVariables(n,i,o)}
  ${Ob}
  ${kb(s)}
  ${Ab(t)}
  ${jb(t)}
  ${Mb(n,s,t)}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
      let H_in = i32(uniforms.x_shape[${Tb}]);
      let W_in = i32(uniforms.x_shape[${Eb}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${o.offsetToIndices(`global_idx`)};
      var grid_indices = vec3<u32>(indices[${Cb}], indices[${Tb}], indices[${Eb}]);
      let nxy = ${i.getByIndices(`grid_indices`)};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Nb(o,s,t)}
  }`}},Fb=(e,t)=>{Db(e.inputs),e.compute(Pb(e.inputs,t))},Ib=e=>Jm({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Rb,zb,Bb,Vb,Hb,Ub,Wb,Gb=M(()=>{"use strict";K(),J(),Ym(),Im(),Dg(),$(),vh(),Rb=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,zb=(e,t)=>{let n=e[0],r=Rb(e,1),i=Rb(e,2),a=Rb(e,3),o=Rb(e,4),s=Rb(e,5),c=Rb(e,6),l=Rb(e,7);if(n.dims.length!==3&&n.dims.length!==5)throw Error(`Input query is expected to have 3 or 5 dimensions`);let u=n.dims[0],d=n.dims[1],f=n.dims.length===3?n.dims[2]:t.numHeads*n.dims[4],p=d,m=0,h=0,g=Math.floor(f/t.numHeads);if(c&&l&&q.size(c.dims)&&q.size(l.dims)){if(c.dims.length!==4)throw Error(`Input "past_key" is expected to have 4 dimensions`);if(c.dims[0]!==u||c.dims[1]!==t.numHeads||c.dims[3]!==g)throw Error(`Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)`);if(l.dims[0]!==u||l.dims[1]!==t.numHeads||l.dims[3]!==g)throw Error(`Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)`);if(c.dims[2]!==l.dims[2])throw Error(`Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)`);if(l.dims.length!==4)throw Error(`Input "past_value" is expected to have 4 dimensions`);m=c.dims[2],h=c.dims[2]}else if(c&&q.size(c.dims)||l&&q.size(l.dims))throw Error(`Input "past_key" and "past_value" shall be both present or both absent`);let _;if(r&&q.size(r.dims)>0){if(n.dims.length!==3)throw Error(`Input "query" is expected to have 3 dimensions when key is given`);if(r.dims.length<3||r.dims.length>5)throw Error(`Input "key" is expected to have 3, 4, or 5 dimensions`);if(n.dims[0]!==r.dims[0])throw Error(`Input "query" and "key" shall have same dim 0 (batch size)`);if(r.dims.length===3){if(r.dims[2]!==n.dims[2])throw Error(`Input "query" and "key" shall have same dim 2 (hidden_size)`);_=2,p=r.dims[1]}else if(r.dims.length===5){if(r.dims[2]!==t.numHeads||r.dims[3]!==2||r.dims[4]!==g)throw Error(`Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv`);if(i)throw Error(`Expect "value" be none when "key" has packed kv format.`);_=5,p=r.dims[1]}else{if(r.dims[1]!==t.numHeads||r.dims[3]!==g)throw Error(`Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key`);_=0,p=r.dims[2]}}else{if(n.dims.length!==5)throw Error(`Input "query" is expected to have 5 dimensions when key is empty`);if(n.dims[2]!==t.numHeads||n.dims[3]!==3)throw Error(`Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv`);_=3}if(a&&q.size(a.dims)>0){if(a.dims.length!==1)throw Error(`Input "bias" is expected to have 1 dimension`);if(r&&r.dims.length===5&&r.dims[3]===2)throw Error(`bias is not allowed for packed kv.`)}let v=m+p,y=0;if(o&&q.size(o.dims)>0){y=8;let e=o.dims;throw e.length===1?e[0]===u?y=1:e[0]===3*u+2&&(y=3):e.length===2&&e[0]===u&&e[1]===v&&(y=5),Error(y===8?`Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)`:`Mask not supported`)}let b=!1,x=f;if(i&&q.size(i.dims)>0){if(i.dims.length!==3&&i.dims.length!==4)throw Error(`Input "value" is expected to have 3 or 4 dimensions`);if(n.dims[0]!==i.dims[0])throw Error(`Input "query" and "value" shall have same dim 0 (batch_size)`);if(i.dims.length===3){if(p!==i.dims[1])throw Error(`Input "key" and "value" shall have the same dim 1 (kv_sequence_length)`);x=i.dims[2]}else{if(p!==i.dims[2])throw Error(`Input "key" and "value" shall have the same dim 2 (kv_sequence_length)`);x=i.dims[1]*i.dims[3],b=!0}}if(o&&q.size(o.dims)>0)throw Error(`Key padding mask is not supported`);if(s&&q.size(s.dims)>0){if(s.dims.length!==4)throw Error(`Input "attention_bias" is expected to have 4 dimensions`);if(s.dims[0]!==u||s.dims[1]!==t.numHeads||s.dims[2]!==d||s.dims[3]!==v)throw Error(`Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)`)}return{batchSize:u,sequenceLength:d,pastSequenceLength:m,kvSequenceLength:p,totalSequenceLength:v,maxSequenceLength:h,inputHiddenSize:0,hiddenSize:f,vHiddenSize:x,headSize:g,vHeadSize:Math.floor(x/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:y,scale:t.scale,broadcastResPosBias:!1,passPastInKv:b,qkvFormat:_}},Bb=e=>Jm({...e}),Vb=Jm({perm:[0,2,1,3]}),Hb=(e,t,n,r,i,a,o)=>{let s=[r,i,a],c=q.size(s),l=[{type:12,data:c},{type:12,data:o},{type:12,data:a}];return e.compute({name:`MultiHeadAttentionAddBias`,shaderCache:{inputDependencies:[`type`,`type`]},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:l}),getShaderSource:e=>{let r=Q(`qkv_with_bias`,t.dataType,s),i=Z(`qkv`,t.dataType,s),a=Z(`bias`,n.dataType,s);return`
  ${e.registerUniforms([{name:`output_size`,type:`u32`},{name:`bias_offset`,type:`u32`},{name:`hidden_size`,type:`u32`}]).declareVariables(i,a,r)}
  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`}},{inputs:[t,n],outputs:[-1]})[0]},Ub=(e,t,n,r,i,a,o,s)=>{let c=a;if(o&&q.size(o.dims)>0){if(r===1)throw Error(`AddBiasReshape is not implemented. Please export your model with packed QKV or KV`);return c=Hb(e,a,o,t,r,n*i,s),c=c.reshape([t,r,n,i]),n===1||r===1?c:e.compute(hh(c,Vb.perm),{inputs:[c],outputs:[-1]})[0]}return a.dims.length===3&&(c=a.reshape([t,r,n,i])),n===1||r===1?c:e.compute(hh(c,Vb.perm),{inputs:[c],outputs:[-1]})[0]},Wb=(e,t)=>{let n=zb(e.inputs,t),r=e.inputs[0],i=Rb(e.inputs,1),a=Rb(e.inputs,2),o=Rb(e.inputs,3),s=Rb(e.inputs,4),c=Rb(e.inputs,5),l=Rb(e.inputs,6),u=Rb(e.inputs,7);if(r.dims.length===5)throw Error(`Packed QKV is not implemented`);if(i?.dims.length===5)throw Error(`Packed KV is not implemented`);let d=i&&a&&i.dims.length===4&&a.dims.length===4,f=Ub(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,r,o,0);if(d)return wg(e,f,i,a,s,void 0,l,u,c,n);if(!i||!a)throw Error(`key and value must be provided`);let p=Ub(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.headSize,i,o,n.hiddenSize),m=Ub(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.vHeadSize,a,o,2*n.hiddenSize);wg(e,f,p,m,s,void 0,l,u,c,n)}}),Kb,qb,Jb,Yb,Xb,Zb,Qb,$b=M(()=>{"use strict";K(),J(),Ym(),$(),Kb=e=>{if(!e||e.length<1)throw Error(`too few inputs`)},qb=(e,t)=>{let n=[],r=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(e=>n.push(Number(e))),r=n.length),Jm({numOutputs:r,axis:t.axis,splitSizes:n})},Jb=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${X(`uniforms.size_in_split_axis`,`i`,e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Yb=e=>{let t=e.length,n=[];for(let r=0;r<t;++r){let i=e[r].setByIndices(`indices`,`input[global_idx]`);t===1?n.push(i):r===0?n.push(`if (output_number == ${r}u) { ${i} }`):r===t-1?n.push(`else { ${i} }`):n.push(`else if (output_number == ${r}) { ${i} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${n.join(`
`)}
      }`},Xb=(e,t)=>{let n=e[0].dims,r=q.size(n),i=e[0].dataType,a=q.normalizeAxis(t.axis,n.length),o=Array(t.numOutputs),s=Z(`input`,i,n.length),c=Array(t.numOutputs),l=[],u=[],d=0,f=[{type:12,data:r}];for(let r=0;r<t.numOutputs;r++){d+=t.splitSizes[r],c[r]=d;let s=n.slice();s[a]=t.splitSizes[r],u.push(s),o[r]=Q(`output${r}`,i,s.length),l.push({dims:u[r],dataType:e[0].dataType})}return f.push({type:12,data:c},...Y(n,...u)),{name:`Split`,shaderCache:{hint:t.cacheKey,inputDependencies:[`rank`]},getShaderSource:e=>`
  ${e.registerUniform(`input_size`,`u32`).registerUniform(`size_in_split_axis`,`u32`,c.length).declareVariables(s,...o)}
  ${Jb(c.length)}
  ${Yb(o)}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.input_size`)}

    var indices = ${s.offsetToIndices(`global_idx`)};
    var index = ${s.indicesGet(`indices`,a)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${X(`uniforms.size_in_split_axis`,`output_number - 1u`,c.length)};
      ${s.indicesSet(`indices`,a,`index`)};
    }
    writeBufferData(output_number, indices, global_idx);
  }`,getRunData:()=>({outputs:l,dispatchGroup:{x:Math.ceil(r/64)},programUniforms:f})}},Zb=(e,t)=>{Kb(e.inputs);let n=e.inputs.length===1?t:qb(e.inputs,t);e.compute(Xb(e.inputs,n),{inputs:[0]})},Qb=e=>{let t=e.axis,n=e.splitSizes,r=e.numOutputs<0?n.length:e.numOutputs;if(r!==n.length)throw Error(`numOutputs and splitSizes length must be equal`);return Jm({axis:t,numOutputs:r,splitSizes:n})}}),ex,tx,nx,rx=M(()=>{"use strict";K(),J(),Ym(),$(),ex=(e,t)=>{let[n,r,i,a]=e,{numHeads:o,rotaryEmbeddingDim:s}=t;if(n.dims.length!==3&&n.dims.length!==4)throw Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${n.dims.length}`);if(!q.areEqual(r.dims,[])&&!q.areEqual(r.dims,[1])&&r.dims.length!==2)throw Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${r.dims.length}`);if(i.dims.length!==2)throw Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(!q.areEqual(i.dims,a.dims))throw Error(`Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape`);if(s>0&&o===0)throw Error(`num_heads must be provided if rotary_embedding_dim is specified`);let c=n.dims[0],l=n.dims[n.dims.length-2],u=i.dims[0],d=q.sizeFromDimension(n.dims,1)/l,f=s===0?i.dims[1]*2:d/o;if(s>f)throw Error(`rotary_embedding_dim must be less than or equal to head_size`);if(r.dims.length===2){if(c!==r.dims[0])throw Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${r.dims[0]}`);if(l!==r.dims[1])throw Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${r.dims[1]}`)}if(l>u)throw Error(`Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported`);if(f/2!==i.dims[1]&&s/2!==i.dims[1])throw Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${i.dims[1]}`)},tx=(e,t)=>{let{interleaved:n,numHeads:r,rotaryEmbeddingDim:i,scale:a}=t,o=e[0].dims[0],s=q.sizeFromDimension(e[0].dims,1),c=e[0].dims[e[0].dims.length-2],l=s/c,u=e[2].dims[1],d=i===0?u*2:l/r,f=[o,c,l/d,d-u],p=q.computeStrides(f),m=[{type:1,data:a},{type:12,data:f},{type:12,data:p},...e[0].dims.length===3?Array({type:12,data:[s,l,d,1]}):[],...e[0].dims.length===4?Array({type:12,data:[s,d,c*d,1]}):[],...Y(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)];return{name:`RotaryEmbedding`,shaderCache:{hint:Jm({interleaved:n}).cacheKey,inputDependencies:[`rank`,`rank`,`rank`,`rank`]},getShaderSource:t=>{let r=Z(`input`,e[0].dataType,e[0].dims.length),i=Z(`position_ids`,e[1].dataType,e[1].dims.length),a=Z(`cos_cache`,e[2].dataType,e[2].dims.length),o=Z(`sin_cache`,e[3].dataType,e[3].dims.length),s=Q(`output`,e[0].dataType,e[0].dims.length);return t.registerUniforms([{name:`scale`,type:`f32`},{name:`global_shape`,type:`u32`,length:f.length},{name:`global_strides`,type:`u32`,length:p.length},{name:`input_output_strides`,type:`u32`,length:p.length}]),`
        ${t.declareVariables(r,i,a,o,s)}

        ${t.mainStart(Xm)}
          let half_rotary_emb_dim = uniforms.${a.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${t.guardAgainstOutOfBoundsWorkgroupSizes(`size`)}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${i.broadcastedIndicesToOffset(`bsnh.xy`,Q(``,i.type.tensor,2))};
            let position_id =
                u32(${i.getByOffset(`position_ids_idx`)}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${n});
            let j = i + select(half_rotary_emb_dim, 1, ${n});
            let re = ${r.getByOffset(`i`)} * ${a.get(`position_id`,`bsnh[3]`)} -
                ${r.getByOffset(`j`)} * ${o.get(`position_id`,`bsnh[3]`)};
            ${s.setByOffset(`i`,`re`)}
            let im = ${r.getByOffset(`i`)} * ${o.get(`position_id`,`bsnh[3]`)} +
                ${r.getByOffset(`j`)} * ${a.get(`position_id`,`bsnh[3]`)};
            ${s.setByOffset(`j`,`im`)}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${s.setByOffset(`k`,r.getByOffset(`k`))}
          }
        }`},getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(q.size(f)/Xm)},programUniforms:m})}},nx=(e,t)=>{ex(e.inputs,t),e.compute(tx(e.inputs,t))}}),ix,ax,ox,sx,cx,lx=M(()=>{"use strict";Ym(),K(),Dg(),Gb(),$b(),vh(),rx(),$(),ix=(e,t)=>{if(t.doRotary&&e.length<=7)throw Error(`cos_cache and sin_cache inputs are required if do_rotary is specified`);let n=e[0],r=e[1],i=e[2],a=e[3],o=e[4];if(t.doRotary!==0&&e.length<=7)throw Error(`cos_cast and sin_cache are expected if do_rotary attribute is non-zero`);if(t.localWindowSize!==-1)throw Error(`Local attention is not supported`);if(t.softcap!==0)throw Error(`Softcap is not supported`);if(t.rotaryInterleaved!==0)throw Error(`Rotary interleaved is not supported`);if(t.smoothSoftmax)throw Error(`Smooth softmax is not supported`);if(n.dims.length!==3&&n.dims.length!==5)throw Error(`Input query is expected to have 3 or 5 dimensions`);let s=n.dims[0],c=n.dims[1],l=n.dims.length===3?n.dims[2]:t.numHeads*n.dims[4],u=c,d=0,f=!r||r.dims.length===0,p=Math.floor(f?l/(t.numHeads+2*t.kvNumHeads):l/t.numHeads);f&&(l=p*t.numHeads);let m=a&&a.dims.length!==0,h=o&&o.dims.length!==0;if(m&&a.dims.length===4&&a.dims[0]===s&&a.dims[1]!==t.kvNumHeads&&a.dims[2]===t.kvNumHeads&&a.dims[3]===p)throw Error(`BSNH pastKey/pastValue is not supported`);if(m&&h){if(a.dims.length!==4)throw Error(`Input "past_key" is expected to have 4 dimensions`);if(o.dims.length!==4)throw Error(`Input "past_value" is expected to have 4 dimensions`);d=a.dims[2]}else if(m||h)throw Error(`Input "past_key" and "past_value" shall be both present or both absent`);let g=1;if(r&&r.dims.length>0){if(n.dims.length!==3)throw Error(`Input "query" is expected to have 3 dimensions when key is given`);if(r.dims.length<3||r.dims.length>5)throw Error(`Input "key" is expected to have 3, 4, or 5 dimensions`);if(n.dims[0]!==r.dims[0])throw Error(`Input "query" and "key" shall have same dim 0 (batch size)`);if(r.dims.length===3){if(n.dims[2]%r.dims[2]!==0)throw Error(`Dimension 2 of "query" should be a multiple of "key"`);u=r.dims[1]}else if(r.dims.length===5){if(r.dims[2]!==t.numHeads||r.dims[3]!==2||r.dims[4]!==p)throw Error(`Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv`);if(i)throw Error(`Expect "value" be none when "key" has packed kv format.`);u=r.dims[1]}else{if(r.dims[1]!==t.numHeads||r.dims[3]!==p)throw Error(`Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key`);u=r.dims[2]}}else{if(n.dims.length!==3&&n.dims.length!==5)throw Error(`Input "query" is expected to have 3 or 5 dimensions when key is empty`);if(n.dims.length===5&&(n.dims[2]!==t.numHeads||n.dims[3]!==3))throw Error(`Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv`);g=3}let _=!1,v=t.kvNumHeads?p*t.kvNumHeads:l;if(i&&i.dims.length>0){if(i.dims.length!==3&&i.dims.length!==4)throw Error(`Input "value" is expected to have 3 or 4 dimensions`);if(n.dims[0]!==i.dims[0])throw Error(`Input "query" and "value" shall have same dim 0 (batch_size)`);if(i.dims.length===3){if(u!==i.dims[1])throw Error(`Input "key" and "value" shall have the same dim 1 (kv_sequence_length)`);v=i.dims[2]}else{if(u!==i.dims[2])throw Error(`Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)`);v=i.dims[1]*i.dims[3],_=!0}}let y=e.length>4?e[5]:void 0;if(y){if(y.dims.length===0)throw Error(`seqlens_k must be at least 1D, got scalar.`);let e=y.dims.reduce((e,t)=>e*t,1);if(e!==s)throw Error(`seqlens_k must have batch_size (${s}) elements, got ${e}.`);for(let e=0;e<y.dims.length;e++)if(y.dims[e]!==1&&y.dims[e]!==s)throw Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${s}), got dims[${e}] = ${y.dims[e]}.`)}return{batchSize:s,sequenceLength:c,pastSequenceLength:d,kvSequenceLength:u,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:l,vHiddenSize:v,headSize:p,vHeadSize:Math.floor(v/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:0,scale:t.scale,broadcastResPosBias:!1,passPastInKv:_,qkvFormat:g}},ax=Jm({perm:[0,2,1,3]}),ox=(e,t,n)=>{let r=t,i=n.kvNumHeads;return t.dims.length===3&&n.kvSequenceLength!==0&&(r=t.reshape([n.batchSize,n.kvSequenceLength,i,n.headSize]),r=e.compute(hh(r,ax.perm),{inputs:[r],outputs:[-1]})[0]),r},sx=(e,t,n,r)=>{let i=[`type`,`type`],a=[e*t],o=e*t,s=[{type:12,data:o},{type:12,data:t},{type:12,data:e}];return{name:`GeneratePositionIds`,shaderCache:{hint:`${e};${t}`,inputDependencies:i},getRunData:()=>({outputs:[{dims:a,dataType:7}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:s}),getShaderSource:e=>{let t=Z(`seq_lens`,n.dataType,n.dims),i=Z(`total_seq_lens`,r.dataType,r.dims),o=Q(`pos_ids`,7,a);return`
  ${e.registerUniforms([{name:`output_size`,type:`u32`},{name:`sequence_length`,type:`u32`},{name:`batch_size`,type:`u32`}]).declareVariables(t,i,o)}
  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
    let total_sequence_length = u32(${i.getByOffset(`0`)});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${t.getByOffset(`batch_idx`)};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${o.setByOffset(`global_idx`,`pos_id`)}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${o.setByOffset(`global_idx`,`pos_id`)}
    } else if (global_idx < uniforms.batch_size) {
      ${o.setByOffset(`global_idx`,`seqlen`)}
    };
  }
  `}}},cx=(e,t)=>{if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw Error(`GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.`);let n=ix(e.inputs,t);if(e.inputs[0].dims.length===5)throw Error(`Packed QKV is not implemented`);if(e.inputs[1]?.dims.length===5)throw Error(`Packed KV is not implemented`);let r=e.inputs[0],i=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,a=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,o=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,s=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,c=e.inputs.length>4?e.inputs[5]:void 0,l=e.inputs.length>5?e.inputs[6]:void 0,u=n.kvNumHeads?n.kvNumHeads:n.numHeads,d=Jm({axis:2,numOutputs:3,splitSizes:[n.numHeads*n.headSize,u*n.headSize,u*n.headSize]}),[f,p,m]=!i&&!a?e.compute(Xb([r],d),{inputs:[r],outputs:[-1,-1,-1]}):[r,i,a],h,g;if(t.doRotary){let r=e.compute(sx(n.batchSize,n.sequenceLength,c,l),{inputs:[c,l],outputs:[-1]})[0],i=e.inputs[7],a=e.inputs[8],o=Jm({interleaved:t.rotaryInterleaved!==0,numHeads:n.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),s=[f,r,i,a],u=[-1];h=e.compute(tx(s,o),{inputs:s,outputs:u})[0],s.splice(0,1,p);let d=Jm({interleaved:t.rotaryInterleaved!==0,numHeads:n.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});g=e.compute(tx(s,d),{inputs:s,outputs:u})[0]}let _=Ub(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,t.doRotary?h:f,void 0,0),v=ox(e,t.doRotary?g:p,n),y=ox(e,m,n);wg(e,_,v,y,void 0,void 0,o,s,void 0,n,c,l)}}),ux,dx,fx,px,mx=M(()=>{"use strict";K(),J(),vh(),$(),ux=(e,t,n,r,i,a,o,s)=>{let c=eh(a),l=c===1?`f32`:`vec${c}f`,u=c===1?`vec2f`:`mat2x${c}f`,d=i*o,f=64;d===1&&(f=256);let p=[i,o,a/c],m=[i,o,2],h=[`rank`,`type`,`type`],g=[];return g.push(...Y(p,m)),e.compute({name:`InstanceNormComputeChannelScaleShift`,shaderCache:{hint:`${c};${s};${f}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:m,dataType:1}],dispatchGroup:{x:d},programUniforms:g}),getShaderSource:e=>{let i=Z(`x`,t.dataType,3,c),a=[i,Z(`scale`,n.dataType,n.dims),Z(`bias`,r.dataType,r.dims),Q(`output`,1,3,2)];return`
  var<workgroup> workgroup_shared : array<${u}, ${f}>;
  const workgroup_size = ${f}u;
  ${e.declareVariables(...a)}
  ${e.mainStart(f)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${l}(0);
    var squared_sum = ${l}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${l}(${i.get(`batch`,`channel`,`h`)});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${u}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${rh(`workgroup_shared[0][0]`,c)} / f32(hight * ${c});
      let squared_sum_final = ${rh(`workgroup_shared[0][1]`,c)} / f32(hight * ${c});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${s}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`}},{inputs:[t,n,r],outputs:[-1]})[0]},dx=(e,t,n)=>{let r=t[0].dims,i=r,a=r[0],o=r[1],s=q.sizeFromDimension(r,2),c=eh(s),l=q.size(i)/c,u=ux(e,t[0],t[1],t[2],a,s,o,n.epsilon),d=[a,o,s/c],f=[a,o];e.compute({name:`InstanceNormalization`,shaderCache:{hint:`${c}`,inputDependencies:[`type`,`none`]},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:[{type:12,data:l},...Y(d,f,d)]}),getShaderSource:e=>{let n=Z(`x`,t[0].dataType,d.length,c),r=Z(`scale_shift`,1,f.length,2),i=Q(`output`,t[0].dataType,d.length,c),a=[n,r,i];return`
  ${e.registerUniform(`output_size`,`u32`).declareVariables(...a)}
  ${e.mainStart()}
  ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
      let outputIndices = ${i.offsetToIndices(`global_idx`)};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${r.getByIndices(`vec2<u32>(batch, channel)`)};
      let value = ${n.getByOffset(`global_idx`)} * ${i.type.value}(scale_shift.x) + ${i.type.value}(scale_shift.y);
      ${i.setByOffset(`global_idx`,`value`)};
  }`}},{inputs:[t[0],u]})},fx=(e,t,n)=>{let r=t[0].dims,i=r,a=r[0],o=r[r.length-1],s=q.sizeFromDimension(r,1)/o,c=eh(o),l=q.size(i)/c,u=[{type:12,data:s},{type:12,data:Math.floor(o/c)}],d=[`type`,`type`],f=!1,p=[0,r.length-1];for(let e=0;e<r.length-2;e++)f||=r[e+1]!==1,p.push(e+1);f&&=r[r.length-1]!==1;let m=f?e.compute(hh(e.inputs[0],p),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:r.length},(e,t)=>r[p[t]])),h=ux(e,m,t[1],t[2],a,s,o,n.epsilon);e.compute({name:`InstanceNormalizationNHWC`,shaderCache:{hint:`${c}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:u}),getShaderSource:e=>{let n=Qm(t[0].dataType),r=c===1?`vec2f`:`mat${c}x2f`,a=e=>{let t=e===0?`x`:`y`,r=c===1?`f32`:`vec${c}f`;switch(c){case 1:return`${n}(${r}(scale.${t}))`;case 2:return`vec2<${n}>(${r}(scale[0].${t}, scale[1].${t}))`;case 4:return`vec4<${n}>(${r}(scale[0].${t}, scale[1].${t}, scale[2].${t}, scale[3].${t}))`;default:throw Error(`Not supported compoents ${c}`)}},o=Z(`input`,t[0].dataType,t[0].dims,c),s=Q(`output`,t[0].dataType,i,c);return`
  @group(0) @binding(0) var<storage, read> input : array<${o.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${r}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${s.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${e.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${a(0)}, ${a(1)});
  }`}},{inputs:[t[0],h]})},px=(e,t)=>{t.format===`NHWC`?fx(e,e.inputs,t):dx(e,e.inputs,t)}}),hx,gx,_x,vx=M(()=>{"use strict";K(),J(),$(),hx=e=>{if(!e||e.length<2)throw Error(`layerNorm requires at least 2 inputs.`)},gx=(e,t,n)=>{let r=t.simplified,i=e[0].dims,a=e[1],o=!r&&e[2],s=i,c=q.normalizeAxis(t.axis,i.length),l=q.sizeToDimension(i,c),u=q.sizeFromDimension(i,c),d=q.size(a.dims),f=o?q.size(o.dims):0;if(d!==u||o&&f!==u)throw Error(`Size of X.shape()[axis:] == ${u}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${d} and bias size of ${f}`);let p=[];for(let e=0;e<i.length;++e)e<c?p.push(i[e]):p.push(1);let m=eh(u),h=[`type`,`type`],g=[{type:12,data:l},{type:1,data:u},{type:12,data:Math.floor(u/m)},{type:1,data:t.epsilon}];o&&h.push(`type`);let _=n>1,v=n>2,y=t=>{let n=Qm(e[0].dataType),i=[Z(`x`,e[0].dataType,e[0].dims,m),Z(`scale`,a.dataType,a.dims,m)];return o&&i.push(Z(`bias`,o.dataType,o.dims,m)),i.push(Q(`output`,e[0].dataType,s,m)),_&&i.push(Q(`mean_data_output`,1,p)),v&&i.push(Q(`inv_std_output`,1,p)),`
  ${t.registerUniforms([{name:`norm_count`,type:`u32`},{name:`norm_size`,type:`f32`},{name:`norm_size_vectorized`,type:`u32`},{name:`epsilon`,type:`f32`}]).declareVariables(...i)}
  ${t.mainStart()}
    ${t.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.norm_count`)}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${th(`f32`,m)};
    var mean_square_vector = ${th(`f32`,m)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${nh(n,m,`x[h + offset]`)};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${rh(`mean_vector`,m)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${rh(`mean_square_vector`,m)} / uniforms.norm_size ${r?``:`- mean * mean`} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${nh(n,m,`x[j + offset]`)};
      let f32scale = ${nh(n,m,`scale[j]`)};
      output[j + offset] = ${i[0].type.value}((f32input ${r?``:`- mean`}) * inv_std_dev * f32scale
        ${o?`+ ${nh(n,m,`bias[j]`)}`:``}
      );
    }

    ${_?`mean_data_output[global_idx] = mean`:``};
    ${v?`inv_std_output[global_idx] = inv_std_dev`:``};
  }`},b=[{dims:s,dataType:e[0].dataType}];return _&&b.push({dims:p,dataType:1}),v&&b.push({dims:p,dataType:1}),{name:`LayerNormalization`,shaderCache:{hint:`${m};${n};${r}`,inputDependencies:h},getRunData:()=>({outputs:b,dispatchGroup:{x:Math.ceil(l/64)},programUniforms:g}),getShaderSource:y}},_x=(e,t)=>{hx(e.inputs),e.compute(gx(e.inputs,t,e.outputCount))}}),yx,bx,xx=M(()=>{"use strict";J(),dv(),bv(),yx=e=>{if(!e||e.length!==2)throw Error(`MatMul requires 2 inputs.`);if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw Error(`shared dimension does not match.`)},bx=e=>{yx(e.inputs);let t=pm.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw Error(`Can't use matmul on the given tensors`);let n=t[t.length-1],r=e.inputs[0].dims[e.inputs[0].dims.length-1];if(n<8&&r<8)e.compute(uv(e.inputs,{activation:``},t));else{let i=t[t.length-2],a=q.size(e.inputs[0].dims.slice(0,-2)),o=q.size(e.inputs[1].dims.slice(0,-2));if(a!==1&&i===1&&o===1){let i=e.inputs[0].reshape([1,a,r]),o=e.inputs[1].reshape([1,r,n]),s=[1,a,n],c=[i,o];e.compute(yv(c,{activation:``},t,s),{inputs:c})}else e.compute(yv(e.inputs,{activation:``},t))}}}),Sx,Cx,wx,Tx,Ex,Dx=M(()=>{"use strict";K(),J(),Ym(),$(),Sx=(e,t)=>{if(e.length<3||e.length>4)throw Error(`MatMulNBits requires 3 or 4 inputs`);let n=e[0],r=n.dims.length;if(n.dims[r-1]!==t.k)throw Error(`The last dim of input shape does not match the k value`);let i=Math.floor((t.k+t.blockSize-1)/t.blockSize),a=t.blockSize/8*t.bits,o=e[1];if(!q.areEqual(o.dims,[t.n,i,a]))throw Error(`The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize`);let s=e[2].dims;if(q.size(s)!==t.n*i)throw Error(`scales input size error.`);if(e.length===4){let n=e[3].dims,r=t.n*(t.bits===8?i:Math.floor((i*t.bits+7)/8));if(q.size(n)!==r)throw Error(`zeroPoints input size error.`)}},Cx=(e,t)=>{let n=e[0].dims,r=n.length,i=n[r-2],a=t.k,o=t.n,s=n.slice(0,r-2),c=q.size(s),l=e[1].dims[2]/4,u=e[0].dataType,d=eh(t.k),f=eh(l),p=eh(o),m=s.concat([i,o]),h=i>1&&o/p%2==0?2:1,g=q.size(m)/p/h,_=[],v=[c,i,a/d],y=q.convertShape(e[1].dims).slice();y.splice(-1,1,l/f),_.push(...Y(v)),_.push(...Y(y)),_.push(...Y(e[2].dims)),e.length===4&&_.push(...Y(q.convertShape(e[3].dims)));let b=[c,i,o/p];return _.push(...Y(b)),{name:`MatMulNBits`,shaderCache:{hint:`${t.blockSize};${t.bits};${d};${f};${p};${h};64`,inputDependencies:Array(e.length).fill(`rank`)},getRunData:()=>({outputs:[{dims:m,dataType:u}],dispatchGroup:{x:g},programUniforms:_}),getShaderSource:n=>{let r=v.length,i=Z(`a`,e[0].dataType,r,d),a=Z(`b`,12,y.length,f),o=Z(`scales`,e[2].dataType,e[2].dims.length),s=[i,a,o],c=e.length===4?Z(`zero_points`,12,e[3].dims.length):void 0;c&&s.push(c);let u=b.length,m=Q(`output`,e[0].dataType,u,p),g=Qm(e[0].dataType),_=(()=>{switch(d){case 1:return`array<${g}, 8>`;case 2:return`mat4x2<${g}>`;case 4:return`mat2x4<${g}>`;default:throw Error(`${d}-component is not supported.`)}})(),x=Math.floor(32/t.bits),S=Math.floor(x/8),C=()=>{let e=``;for(let n=0;n<S;n++){let r=n*t.bits*4,a=r+t.bits;e+=`
          // reuse a data (pass ${n})
            var input_offset${n>0?n:``} = ${n===0?i.indicesToOffset(`${i.type.indices}(batch, row, word_offset)`):`input_offset`};
            var a_data${n>0?n:``}: ${_};
            for (var j${n>0?n:``}: u32 = 0; j${n>0?n:``} < ${8/d}; j${n>0?n:``}++) {
              a_data${n>0?n:``}[j${n>0?n:``}] = ${i.getByOffset(`input_offset${n>0?n:``}`)};
              input_offset${n>0?n:``}++;
            }
          `;for(let i=0;i<p*h;i++)e+=`
            b_value = ${f===1?`b${i}_data`:`b${i}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${n*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${r}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${a}u) & b_mask);`}
            b_quantized_values = ${_}(${Array.from({length:4},(e,t)=>`${g}(b_value_lower[${t}]), ${g}(b_value_upper[${t}])`).join(`, `)});
            b_dequantized_values = ${d===1?`${_}(${Array.from({length:8},(e,t)=>`(b_quantized_values[${t}] - ${c?`zero_point${i}`:`zero_point`}) * scale${i}`).join(`, `)});`:`(b_quantized_values - ${_}(${Array(8).fill(`${c?`zero_point${i}`:`zero_point`}`).join(`,`)})) * scale${i};`};
            workgroup_shared[local_id.x * ${h} + ${Math.floor(i/p)}]${p>1?`[${i%p}]`:``} += ${Array.from({length:8/d},(e,t)=>`${d===1?`a_data${n>0?n:``}[${t}] * b_dequantized_values[${t}]`:`dot(a_data${n>0?n:``}[${t}], b_dequantized_values[${t}])`}`).join(` + `)};
          `}return e},w=()=>{let e=`
            var col_index = col * ${p};
            ${c?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${2**(t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${g}(${(2**(t.bits-1)).toFixed(1)});`}
            `;for(let n=0;n<p*h;n++)e+=`
            let scale${n} = ${o.getByOffset(`col_index * nBlocksPerCol + block`)};
            ${c?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${c.getByOffset(`zero_point_word_index`)} >> zero_point_bits_offset;
            let zero_point${n} = ${g}((zero_point_word) & ${t.bits===2?`0x3u`:`0xFu`});`:``}
            col_index += 1;`;return e},T=()=>{let e=`col_index = col * ${p};`;for(let t=0;t<p*h;t++)e+=`
            let b${t}_data = ${a.getByIndices(`${a.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return e+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?`0x03030303u`:`0x0F0F0F0Fu`};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${_};
            var b_dequantized_values: ${_};`,e};return`
        var<workgroup> workgroup_shared: array<${m.type.value}, ${h*64}>;
        ${n.declareVariables(...s,m)}
        ${n.mainStart([64,1,1])}
          let output_indices = ${m.offsetToIndices(`(global_idx / 64) * ${h}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += 64) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/d};
            ${w()}
            for (var word: u32 = 0; word < ${l}; word += ${f}) {
              ${T()}
              for (var i: u32 = 0; i < ${f}; i++) {
                ${C()}
                word_offset += ${x/d};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${h}) {
            var output_value: ${m.type.value} = ${m.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < 64u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${h};
            }
            ${m.setByIndices(`${m.type.indices}(batch, row, col + local_id.x)`,`output_value`)};
          }
        }`}}},wx=(e,t)=>{let n=e[0].dims,r=n.length,i=n[r-2],a=t.k,o=t.n,s=n.slice(0,r-2),c=q.size(s),l=e[1].dims[2]/4,u=e[0].dataType,d=eh(t.k),f=eh(l),p=s.concat([i,o]),m=o%8==0?8:o%4==0?4:1,h=128/m,g=Math.floor(32/t.bits),_=h*f*g,v=_/d,y=_/t.blockSize,b=q.size(p)/m,x=[],S=[c,i,a/d],C=q.convertShape(e[1].dims).slice();C.splice(-1,1,l/f),x.push(...Y(S)),x.push(...Y(C)),x.push(...Y(e[2].dims)),e.length===4&&x.push(...Y(q.convertShape(e[3].dims)));let w=[c,i,o];return x.push(...Y(w)),{name:`BlockwiseMatMulNBits32`,shaderCache:{hint:`${t.blockSize};${d};${f};${h};${m}`,inputDependencies:Array(e.length).fill(`rank`)},getRunData:()=>({outputs:[{dims:p,dataType:u}],dispatchGroup:{x:b},programUniforms:x}),getShaderSource:n=>{let r=S.length,i=Z(`a`,e[0].dataType,r,d),a=Z(`b`,12,C.length,f),o=Z(`scales`,e[2].dataType,e[2].dims.length),s=[i,a,o],c=e.length===4?Z(`zero_points`,12,e[3].dims.length):void 0;c&&s.push(c);let l=w.length,u=Q(`output`,e[0].dataType,l),p=Qm(e[0].dataType),_=()=>{switch(d){case 1:return`
          let a_data0 = vec4<${p}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${p}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${p}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${p}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw Error(`${d}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${i.type.value}, ${v}>;
        var<workgroup> inter_results: array<array<${u.type.value}, ${h}>, ${m}>;
        ${n.declareVariables(...s,u)}
        ${n.mainStart([h,m,1])}
          let output_indices = ${u.offsetToIndices(`workgroup_index * ${m}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${y} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${v};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${v}; a_offset += 128)
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${i.getByIndices(`${i.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${i.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${y} + local_id.x;
            ${c?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${c.getByOffset(`zero_point_word_index`)} >> zero_point_bits_offset;
            let zero_point = ${p}((zero_point_word) & ${t.bits===2?`0x3u`:`0xFu`});`:`
            // The default zero point is ${2**(t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${p}(${(2**(t.bits-1)).toFixed(1)});`}
            let scale = ${o.getByOffset(`b_row * n_blocks_per_col + block`)};
            let b_data = ${a.getByIndices(`${a.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/d};
            for (var i: u32 = 0; i < ${f}; i++) {
              let b_value = ${f===1?`b_data`:`b_data[i]`};
              ${(()=>{let e=Math.floor(g/8),n=``;for(let r=0;r<e;r++){let e=r*t.bits*4,i=e+t.bits;n+=`
              ${_()}
              {${t.bits===2?`
                let half_word = b_value >> ${r*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${e}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${i}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${p}>(${Array.from({length:4},(e,t)=>`${p}(b_value_lower[${t}]), ${p}(b_value_upper[${t}])`).join(`, `)});
                let b_dequantized_values = (b_quantized_values - mat2x4<${p}>(${Array(8).fill(`zero_point`).join(`,`)})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(e,t)=>`${`dot(a_data${t}, b_dequantized_values[${t}])`}`).join(` + `)};
              }
              word_offset += ${8/d};`}return n})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${m}) {
            var output_value: ${u.type.value} = ${u.type.value}(0);
            for (var b = 0u; b < ${h}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${u.setByIndices(`${u.type.indices}(batch, row, col + local_idx)`,`output_value`)}
            }
          }
        }`}}},Tx=(e,t)=>{Sx(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor(`intel`)&&e.adapterInfo.isArchitecture(`gen-12lp`)?e.compute(wx(e.inputs,t)):e.compute(Cx(e.inputs,t))},Ex=e=>Jm(e)}),Ox,kx,Ax,jx,Mx,Nx,Px,Fx,Ix,Lx=M(()=>{"use strict";K(),J(),$(),Ox=e=>{if(!e||e.length<1)throw Error(`Too few inputs`);if(e[0].dataType!==1&&e[0].dataType!==10)throw Error(`Input type must be float or float16.`);if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw Error(`The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].`)}},kx=(e,t,n)=>{let r=``;for(let i=t-1;i>=0;--i)r+=`
            k = i32(${e.indicesGet(`indices`,i)}) - ${X(`uniforms.pads`,i,n)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${X(`uniforms.x_shape`,i,t)})) {
              break;
            }
            offset += k * i32(${X(`uniforms.x_strides`,i,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${r}
            value = x[offset];
          }
      `},Ax=(e,t,n)=>{let r=``;for(let i=t-1;i>=0;--i)r+=`
                k = i32(${e.indicesGet(`indices`,i)}) - ${X(`uniforms.pads`,i,n)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${X(`uniforms.x_shape`,i,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${X(`uniforms.x_shape`,i,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${X(`uniforms.x_strides`,i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},jx=(e,t,n)=>{let r=``;for(let i=t-1;i>=0;--i)r+=`
                k = i32(${e.indicesGet(`indices`,i)}) - ${X(`uniforms.pads`,i,n)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${X(`uniforms.x_shape`,i,t)})) {
                  k = i32(${X(`uniforms.x_shape`,i,t)}) - 1;
                }
                offset += k * i32(${X(`uniforms.x_strides`,i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},Mx=(e,t,n)=>{let r=``;for(let i=t-1;i>=0;--i)r+=`
                k = i32(${e.indicesGet(`indices`,i)}) - ${X(`uniforms.pads`,i,n)};
                if (k < 0)  {
                  k += i32(${X(`uniforms.x_shape`,i,t)}]);
                }
                if (k >= i32(${X(`uniforms.x_shape`,i,t)})) {
                  k -= i32(${X(`uniforms.x_shape`,i,t)});
                }
                offset += k * i32(${X(`uniforms.x_strides`,i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},Nx=(e,t,n)=>{switch(n.mode){case 0:return kx(e,t,n.pads.length);case 1:return Ax(e,t,n.pads.length);case 2:return jx(e,t,n.pads.length);case 3:return Mx(e,t,n.pads.length);default:throw Error(`Invalid mode`)}},Px=(e,t)=>{let n=q.padShape(e[0].dims.slice(),t.pads),r=e[0].dims,i=[{type:12,data:q.size(n)},{type:6,data:t.pads}],a=e.length>=3&&e[2].data;return t.mode===0&&i.push({type:a?e[2].dataType:1,data:t.value}),i.push(...Y(e[0].dims,n)),{name:`Pad`,shaderCache:{hint:`${t.mode}${a}`,inputDependencies:[`rank`]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(q.size(n)/64)},programUniforms:i}),getShaderSource:i=>{let o=Q(`output`,e[0].dataType,n.length),s=Z(`x`,e[0].dataType,r.length),c=s.type.value,l=Nx(o,r.length,t),u=[{name:`output_size`,type:`u32`},{name:`pads`,type:`i32`,length:t.pads.length}];return t.mode===0&&u.push({name:`constant_value`,type:a?c:`f32`}),`
            ${i.registerUniforms(u).declareVariables(s,o)}
            ${i.mainStart()}
            ${i.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}

            let indices = ${o.offsetToIndices(`global_idx`)};

            var value = ${c}(0);
            ${l}
            output[global_idx] = value;
        }`}}},Fx=(e,t)=>{if(e.length>1){let n=e[1].getBigInt64Array(),r=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,i=e[0].dims.length,a=new Int32Array(2*i).fill(0);if(e.length>=4){let t=e[3].getBigInt64Array();for(let e=0;e<t.length;e++)a[Number(t[e])]=Number(n[e]),a[Number(t[e])+i]=Number(n[e+t.length])}else n.forEach((e,t)=>a[Number(t)]=Number(e));let o=[];return a.forEach(e=>o.push(e)),{mode:t.mode,value:r,pads:o}}return t},Ix=(e,t)=>{Ox(e.inputs);let n=Fx(e.inputs,t);e.compute(Px(e.inputs,n),{inputs:[0]})}}),Rx,zx,Bx,Vx,Hx,Ux,Wx,Gx,Kx,qx,Jx,Yx,Xx,Zx,Qx,$x,eS,tS,nS,rS=M(()=>{"use strict";jt(),K(),J(),$(),Rx=e=>{if(F.webgpu.validateInputContent&&(!e||e.length!==1))throw Error(`Pool ops requires 1 input.`)},zx=(e,t,n)=>{let r=t.format===`NHWC`,i=e.dims.slice();r&&i.splice(1,0,i.pop());let a=Object.hasOwnProperty.call(t,`dilations`),o=t.kernelShape.slice(),s=t.strides.slice(),c=a?t.dilations.slice():[],l=t.pads.slice();mm.adjustPoolAttributes(n,i,o,s,c,l);let u=mm.computePoolOutputShape(n,i,s,c,o,l,t.autoPad,t.ceilMode),d=Object.assign({},t);a?Object.assign(d,{kernelShape:o,strides:s,pads:l,dilations:c,cacheKey:t.cacheKey}):Object.assign(d,{kernelShape:o,strides:s,pads:l,cacheKey:t.cacheKey});let f=u.slice();return f.push(f.splice(1,1)[0]),[d,r?f:u]},Bx=(e,t)=>{let n=t.format===`NHWC`,r=q.size(e),i=q.size(t.kernelShape),a=[{type:12,data:r},{type:12,data:i}],o=[{name:`outputSize`,type:`u32`},{name:`kernelSize`,type:`u32`}];if(t.kernelShape.length<=2){let e=t.kernelShape[t.kernelShape.length-1],n=t.strides[t.strides.length-1],r=t.pads[t.pads.length/2-1],i=t.pads[t.pads.length-1],s=!!(r+i);a.push({type:12,data:e},{type:12,data:n},{type:12,data:r},{type:12,data:i}),o.push({name:`kw`,type:`u32`},{name:`sw`,type:`u32`},{name:`pwStart`,type:`u32`},{name:`pwEnd`,type:`u32`});let c=!1;if(t.kernelShape.length===2){let e=t.kernelShape[t.kernelShape.length-2],n=t.strides[t.strides.length-2],r=t.pads[t.pads.length/2-2],i=t.pads[t.pads.length-2];c=!!(r+i),a.push({type:12,data:e},{type:12,data:n},{type:12,data:r},{type:12,data:i}),o.push({name:`kh`,type:`u32`},{name:`sh`,type:`u32`},{name:`phStart`,type:`u32`},{name:`phEnd`,type:`u32`})}return[a,o,!0,s,c]}{if(n)throw Error(`Pooling with kernelShape.length > 2 is not supported for NHWC format.`);let e=q.computeStrides(t.kernelShape);return a.push({type:12,data:e},{type:12,data:t.pads},{type:12,data:t.strides}),o.push({name:`kernelStrides`,type:`u32`,length:e.length},{name:`pads`,type:`u32`,length:t.pads.length},{name:`strides`,type:`u32`,length:t.strides.length}),[a,o,!!t.pads.reduce((e,t)=>e+t),!1,!1]}},Vx=(e,t,n,r,i,a,o,s,c,l,u,d)=>{let f=i.format===`NHWC`,p=t.type.value,m=Q(`output`,t.type.tensor,r);if(i.kernelShape.length<=2){let r=``,l=``,h=``,g=n-(f?2:1);if(r=u?`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${g}] = indices[${g}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${g}] < 0 || xIndices[${g}]
                      >= uniforms.x_shape[${g}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset(`xIndices`)}];
                  ${a}
                }`:`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${g}] = indices[${g}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset(`xIndices`)}];
                  ${a}
                }`,i.kernelShape.length===2){let e=n-(f?3:2);l=d?`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${e}] = indices[${e}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${e}] < 0 || xIndices[${e}] >= uniforms.x_shape[${e}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${e}] = indices[${e}] * uniforms.sh - uniforms.phStart + j;
                `,h=`
              }
            `}return`
            ${e.registerUniforms(c).declareVariables(t,m)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}

              let indices = ${m.offsetToIndices(`global_idx`)};
              var xIndices = ${m.offsetToIndices(`global_idx`)};

              var value = ${p}(${s});
              var pad = 0;
              ${l}
              ${r}
              ${h}
              ${o}

              output[global_idx] = value;
            }`}{if(f)throw Error(`Pooling with kernelShape.length > 2 is not supported for NHWC format.`);let r=i.kernelShape.length,u=i.pads.length,d=``;return d=l?`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset(`xIndices`)}];
                ${a}
              }`:`
              }
              let x_val = x[${t.indicesToOffset(`xIndices`)}];
              ${a}
            `,`
            ${e.registerUniforms(c).declareVariables(t,m)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
              let indices = ${m.offsetToIndices(`global_idx`)};
              var xIndices = ${m.offsetToIndices(`global_idx`)};

              var offsets: array<u32, ${r}>;

              var value = ${p}(${s});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${r-1}u; j++) {
                  offsets[j] = offset / ${X(`uniforms.kernelStrides`,`j`,r)};
                  offset -= offsets[j] * ${X(`uniforms.kernelStrides`,`j`,r)};
                }
                offsets[${r-1}] = offset;

                isPad = false;
                for (var j = ${n-r}u; j < ${n}u; j++) {
                  xIndices[j] = indices[j] * ${X(`uniforms.strides`,`j - ${n-r}u`,r)}
                    + offsets[j - ${n-r}u] - ${X(`uniforms.pads`,`j - 2u`,u)};
                  ${d}
              }
              ${o}

              output[global_idx] = value;
            }`}},Hx=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Ux=e=>`${Hx(e)};${e.countIncludePad}`,Wx=e=>`${Hx(e)};${e.storageOrder};${e.dilations}`,Gx=e=>({format:e.format,autoPad:[`NOTSET`,`VALID`,`SAME_UPPER`,`SAME_LOWER`][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Kx=(e,t,n,r)=>{let[i,a]=zx(t,r,n),o=Z(`x`,t.dataType,t.dims.length),s=o.type.value,c=``;i.countIncludePad?c+=`value /= ${s}(uniforms.kernelSize);`:c+=`value /= ${s}(i32(uniforms.kernelSize) - pad);`;let[l,u,d,f,p]=Bx(a,i);return l.push(...Y(t.dims,a)),{name:e,shaderCache:{hint:`${r.cacheKey};${d};${f};${p}`,inputDependencies:[`rank`]},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(q.size(a)/64)},programUniforms:l}),getShaderSource:e=>Vx(e,o,t.dims.length,a.length,i,`value += x_val;`,c,0,u,d,f,p)}},qx=e=>{let t=e.count_include_pad!==0,n=Gx(e);if(n.ceilMode!==0)throw Error(`ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel`);let r={countIncludePad:t,...n,cacheKey:``};return{...r,cacheKey:Ux(r)}},Jx=(e,t)=>{Rx(e.inputs),e.compute(Kx(`AveragePool`,e.inputs[0],!1,t))},Yx={autoPad:``,ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Xx=e=>{let t=e.format;return{format:t,...Yx,cacheKey:t}},Zx=(e,t)=>{Rx(e.inputs),e.compute(Kx(`GlobalAveragePool`,e.inputs[0],!0,t))},Qx=(e,t,n,r)=>{let[i,a]=zx(t,r,n),o=Z(`x`,t.dataType,t.dims.length),s=[`rank`],[c,l,u,d,f]=Bx(a,i);return c.push(...Y(t.dims,a)),{name:e,shaderCache:{hint:`${r.cacheKey};${u};${d};${f}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(q.size(a)/64)},programUniforms:c}),getShaderSource:e=>Vx(e,o,t.dims.length,a.length,i,`
      value = max(x_val, value);
    `,``,t.dataType===10?-65504:-1e5,l,u,d,f)}},$x=(e,t)=>{Rx(e.inputs),e.compute(Qx(`MaxPool`,e.inputs[0],!1,t))},eS=e=>{let t=e.storage_order,n=e.dilations,r=Gx(e);if(t!==0)throw Error(`column major storage order is not yet supported for MaxPool`);if(r.ceilMode!==0)throw Error(`ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel`);let i={storageOrder:t,dilations:n,...r,cacheKey:``};return{...i,cacheKey:Wx(i)}},tS=e=>{let t=e.format;return{format:t,...Yx,cacheKey:t}},nS=(e,t)=>{Rx(e.inputs),e.compute(Qx(`GlobalMaxPool`,e.inputs[0],!0,t))}}),iS,aS,oS,sS,cS=M(()=>{"use strict";K(),J(),Ym(),$(),iS=(e,t)=>{if(e.length<2||e.length>3)throw Error(`DequantizeLinear requires 2 or 3 inputs.`);if(e.length===3&&e[1].dims===e[2].dims)throw Error(`x-scale and x-zero-point must have the same shape.`);if(e.length===3&&e[0].dataType!==e[2].dataType)throw Error(`x and x-zero-point must have the same data type.`);if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw Error(`scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.`);if(e.length>2){if(e[0].dataType!==e[2].dataType)throw Error(`x and x-zero-point must have the same data type.`);if(e[1].dims.length!==e[2].dims.length)throw Error(`scale and zero-point inputs must have the same rank.`);if(!e[1].dims.map((t,n)=>t===e[2].dims[n]).reduce((e,t)=>e&&t,!0))throw Error(`scale and zero-point inputs must have the same shape.`)}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw Error(`blockSize must be set only for block quantization.`);if(!e[1].dims.map((n,r)=>r===t.axis||n===e[0].dims[r]).reduce((e,t)=>e&&t,!0))throw Error(`For block qunatization, scale input shape to match the input shape except for the axis`);if(e[1].dims.length!==e[0].dims.length)throw Error(`For block qunatization the scale input rank must be the same as the x rank.`);let n=e[0].dims[t.axis],r=e[1].dims[t.axis];if(t.blockSize<Math.ceil(n/r)||t.blockSize>Math.ceil(n/(r-1)-1))throw Error(`blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].`)}},aS=(e,t)=>{let n=q.normalizeAxis(t.axis,e[0].dims.length),r=e[0].dataType,i=r===3,a=e[0].dims,o=e[1].dataType,s=q.size(a),c=r===3||r===2,l=c?[Math.ceil(q.size(e[0].dims)/4)]:e[0].dims,u=e[1].dims,d=e.length>2?e[2]:void 0,f=d?c?[Math.ceil(q.size(d.dims)/4)]:d.dims:void 0,p=u.length===0||u.length===1&&u[0]===1,m=p===!1&&u.length===1,h=eh(s),g=p&&(!c||h===4),_=g?h:1,v=g&&!c?h:1,y=Z(`input`,c?12:r,l.length,v),b=Z(`scale`,o,u.length),x=d?Z(`zero_point`,c?12:r,f.length):void 0,S=Q(`output`,o,a.length,_),C=[y,b];x&&C.push(x);let w=[l,u];d&&w.push(f);let T=[{type:12,data:s/_},{type:12,data:n},{type:12,data:t.blockSize},...Y(...w,a)];return{name:`DequantizeLinear`,shaderCache:{hint:t.cacheKey,inputDependencies:x?[`rank`,`rank`,`rank`]:[`rank`,`rank`]},getShaderSource:e=>`
      ${e.registerUniforms([{name:`output_size`,type:`u32`},{name:`axis`,type:`u32`},{name:`block_size`,type:`u32`}]).declareVariables(...C,S)}
      ${e.mainStart()}
          ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
          let output_indices = ${S.offsetToIndices(`global_idx`)};

          // Set input x
          ${c?`
            let input = ${y.getByOffset(`global_idx / 4`)};
            let x_vec = ${i?`unpack4xI8(input)`:`unpack4xU8(input)`};
            let x_value = ${_===1?`x_vec[global_idx % 4]`:`x_vec`};`:`let x_value = ${y.getByOffset(`global_idx`)};`};

          // Set scale input
          ${p?`let scale_value= ${b.getByOffset(`0`)}`:m?`
            let scale_index = ${S.indicesGet(`output_indices`,`uniforms.axis`)};
            let scale_value= ${b.getByOffset(`scale_index`)};`:`
            var scale_indices: ${b.type.indices} = output_indices;
            let index = ${b.indicesGet(`scale_indices`,`uniforms.axis`)} / uniforms.block_size;
            ${b.indicesSet(`scale_indices`,`uniforms.axis`,`index`)};
            let scale_value= ${b.getByIndices(`scale_indices`)};`};

          // Set zero-point input
          ${x?p?c?`
                let zero_point_input = ${x.getByOffset(`0`)};
                let zero_point_vec =  ${i?`unpack4xI8(zero_point_input)`:`unpack4xU8(zero_point_input)`};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${x.getByOffset(`0`)}`:m?c?`
                let zero_point_index = ${S.indicesGet(`output_indices`,`uniforms.axis`)};
                let zero_point_input = ${x.getByOffset(`zero_point_index / 4`)};
                let zero_point_vec =  ${i?`unpack4xI8(zero_point_input)`:`unpack4xU8(zero_point_input)`};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${S.indicesGet(`output_indices`,`uniforms.axis`)};
                let zero_point_value = ${x.getByOffset(`zero_point_index`)};`:c?`
                let zero_point_offset = ${b.indicesToOffset(`scale_indices`)};
                let zero_point_input = ${x.getByOffset(`zero_point_offset / 4`)};
                let zero_point_vec = ${i?`unpack4xI8(zero_point_input)`:`unpack4xU8(zero_point_input)`};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${x.getByIndices(`scale_indices`)};`:`let zero_point_value = ${c?i?`i32`:`u32`:y.type.value}(0);`};
      // Compute and write output
      ${S.setByOffset(`global_idx`,`${S.type.value}(x_value - zero_point_value) * scale_value`)};
      }`,getRunData:()=>({outputs:[{dims:a,dataType:o}],dispatchGroup:{x:Math.ceil(s/_/64),y:1,z:1},programUniforms:T})}},oS=(e,t)=>{iS(e.inputs,t),e.compute(aS(e.inputs,t))},sS=e=>Jm({axis:e.axis,blockSize:e.blockSize})}),lS,uS,dS,fS=M(()=>{"use strict";jt(),K(),$(),lS=(e,t,n)=>{if(e===t||e<t&&n<0||e>t&&n>0)throw Error(`Range these inputs' contents are invalid.`)},uS=(e,t,n,r)=>{let i=Math.abs(Math.ceil((t-e)/n)),a=[i],o=i,s=[{type:12,data:o},{type:r,data:e},{type:r,data:n},...Y(a)];return{name:`Range`,shaderCache:{hint:`${r}`},getShaderSource:e=>{let t=Q(`output`,r,a.length),n=t.type.value,i=[{name:`outputSize`,type:`u32`},{name:`start`,type:n},{name:`delta`,type:n}];return`
        ${e.registerUniforms(i).declareVariables(t)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
        output[global_idx] = uniforms.start + ${n}(global_idx) * uniforms.delta;
      }`},getRunData:()=>({outputs:[{dims:a,dataType:r}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:s})}},dS=e=>{let t=0,n=0,r=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],n=e.inputs[1].getInt32Array()[0],r=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],n=e.inputs[1].getFloat32Array()[0],r=e.inputs[2].getFloat32Array()[0]),F.webgpu.validateInputContent&&lS(t,n,r),e.compute(uS(t,n,r,e.inputs[0].dataType),{inputs:[]})}}),pS,mS,hS,gS,_S=M(()=>{"use strict";K(),J(),Ym(),$(),pS=(e,t,n,r)=>{if(e!==`none`&&r!==`i32`&&r!==`u32`&&r!==`f32`)throw Error(`Input ${r} is not supported with reduction ${e}.`);let i=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,a=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case`none`:return`${t}=${n};`;case`add`:return r===`i32`||r===`u32`?`atomicAdd(&${t}, bitcast<${r}>(${n}));`:`
              ${i}bitcast<${r}>(oldValue) + (${n})${a}`;case`max`:return r===`i32`||r===`u32`?`atomicMax(&${t}, bitcast<${r}>(${n}));`:`
                ${i}max(bitcast<f32>(oldValue), (${n}))${a}`;case`min`:return r===`i32`||r===`u32`?`atomicMin(&${t}, bitcast<${r}>(${n}));`:`${i}min(bitcast<${r}>(oldValue), (${n}))${a}`;case`mul`:return`${i}(bitcast<${r}>(oldValue) * (${n}))${a}`;default:throw Error(`Reduction ${e} is not supported.`)}},mS=(e,t)=>{let n=e[0].dims,r=e[1].dims,i=n,a=Math.ceil(q.sizeToDimension(r,r.length-1)/1),o=r[r.length-1],s=q.sizeFromDimension(n,o),c=[{type:12,data:a},{type:12,data:o},{type:12,data:s},...Y(e[1].dims,e[2].dims,i)];return{name:`ScatterND`,shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:[`rank`,`rank`]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:c}),getShaderSource:n=>{let r=Z(`indices`,e[1].dataType,e[1].dims.length),a=Z(`updates`,e[2].dataType,e[2].dims.length,1),o=t.reduction!==`none`&&t.reduction!==``?ah(`output`,e[0].dataType,i.length):Q(`output`,e[0].dataType,i.length,1);return`
      ${n.registerUniform(`output_size`,`u32`).registerUniform(`last_index_dimension`,`u32`).registerUniform(`num_updates_elements`,`u32`).declareVariables(r,a,o)}
      ${n.mainStart()}
        ${n.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${pS(t.reduction,`output[data_offset + i]`,`value`,o.type.value)}
  }

      }`}}},hS=e=>Jm({reduction:e.reduction}),gS=(e,t)=>{e.compute(mS(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),vS,yS,bS,xS,SS,CS,wS,TS,ES,DS,OS,kS,AS,jS,MS,NS,PS,FS,IS,LS,RS=M(()=>{"use strict";K(),J(),Ym(),$(),vS=(e,t)=>{if(e.every(e=>e>0||(()=>{throw Error(`Resize requires scales input values to be positive`)})),e.length>0){if(t.mode===`linear`){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode===`cubic`&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw Error(`Resize requires scales input size to be 2 or 4 for cubic mode`)}},yS=(e,t,n)=>{t.every(e=>e>=0&&e<n||(()=>{throw Error(`Resize requires axes input values to be positive and less than rank`)}));let r=Array(n).fill(1);return t.forEach((t,n)=>r[t]=e[n]),r},bS=(e,t,n,r,i,a)=>{let[o,s,c]=n>10?[1,2,3]:[-1,e.length>1?1:-1,-1],l=e[0].dims.length;if(o>0&&e.length>o&&e[o].dims.length>0)e[o].getFloat32Array().forEach(e=>a.push(e));else if(t.coordinateTransformMode===`tf_crop_and_resize`)throw Error(`Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize`);if(s>0&&e.length>s&&e[s].dims.length===1&&e[s].dims[0]>0){if(e[s].getFloat32Array().forEach(e=>r.push(e)),r.length!==0&&r.length!==l&&n>=18&&r.length!==t.axes.length)throw Error(`Resize requires scales input size to be same as input rank or axes size for opset 18 and up`);vS(r,t),t.axes.length>0&&yS(r,t.axes,l).forEach((e,t)=>r[t]=e)}if(c>0&&e.length>c&&e[c].dims.length===1&&e[c].dims[0]>0&&(e[c].getBigInt64Array().forEach(e=>i.push(Number(e))),i.length!==0&&i.length!==l&&n>=18&&i.length!==t.axes.length))throw Error(`Resize requires sizes input size to be same as input rank or axes size for opset 18 and up`);if(t.axes.length>0){if(r.length!==0&&r.length!==t.axes.length)throw Error(`Resize requires "scales" input size to be of axes rank when axes attributes is specified`);if(i.length!==0&&i.length!==t.axes.length)throw Error(`Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified`)}if(typeof r<`u`&&typeof i<`u`&&r.length>0&&i.length>l)throw Error(`Resize requires only of scales or sizes to be specified`)},xS=(e,t,n,r)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${r}(big / (${n}));
  let fract = ${r}(big % (${n})) / ${r}(${n});
  return whole + fract;
`,SS=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case`asymmetric`:return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${xS(`xResized`,`lengthOriginal`,`lengthResized`,t)}
          }
        `;case`pytorch_half_pixel`:return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case`tf_half_pixel_for_nn`:return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case`align_corners`:return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${xS(`xResized`,`lengthOriginal - 1`,`lengthResized - 1`,t)}
                  }`;case`tf_crop_and_resize`:return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case`half_pixel_symmetric`:return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case`half_pixel`:return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw Error(`Coordinate transform mode ${e} is not supported`)}})()+`}`,CS=(e,t,n)=>`fn getNearestPixelFromOriginal(xOriginal: ${n}, isDownSample: bool) -> ${n} {`+(()=>{switch(e){case`round_prefer_ceil`:return`if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }`;case`floor`:return`return floor(xOriginal);`;case`ceil`:return`return ceil(xOriginal);`;case`round_prefer_floor`:return`if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }`;default:if(t<11)return`if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }`;throw Error(`Nearest mode ${e} is not supported`)}})()+`}`,wS=(e,t,n)=>{let r=Array(n).fill(0).concat(Array(n).fill(1)),i=e.length===0?r:e.slice();return t.length>0?(t.forEach((e,a)=>{r[e]=i[a],r[a+n]=i[t.length+a]}),r):i},TS=(e,t,n,r)=>{let i=[];if(n.length>0){if(r.length>0){if(e.forEach(e=>i.push(e)),Math.max(...r)>e.length)throw Error(`axes is out of bound`);r.forEach((e,t)=>i[e]=n[t])}else n.forEach(e=>i.push(e))}else{if(t.length===0)throw Error(`Resize requires either scales or sizes.`);i=e.map((e,n)=>Math.round(e*t[n]))}return i},ES=(e,t,n)=>{let r=(()=>{switch(n.keepAspectRatioPolicy){case`not_larger`:return n.axes.length>0?Math.min(...n.axes.map(e=>t[e]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case`not_smaller`:return n.axes.length>0?Math.max(...n.axes.map(e=>t[e]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw Error(`Keep aspect ratio policy ${n.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let i=e.slice();return n.axes.length>0?(n.axes.forEach(e=>t[e]=r),n.axes.forEach(n=>i[n]=Math.round(e[n]*t[n]))):(t.fill(r,0,t.length),i.forEach((e,n)=>i[n]=Math.round(e*t[n]))),i},DS=(e,t,n,r,i)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${n.length}> {
      var original_indices: array<${e.type.value}, ${n.length}>;
      for (var i:u32 = 0; i < ${n.length}; i++) {
        var output_index = ${e.indicesGet(`output_indices`,`i`)};
        var scale = ${X(`uniforms.scales`,`i`,r)};
        var roi_low = ${X(`uniforms.roi`,`i`,i)};
        var roi_hi = ${X(`uniforms.roi`,`i + ${t.length}`,i)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${X(`uniforms.input_shape`,`i`,t.length)};
          var output_shape_i = ${X(`uniforms.output_shape`,`i`,n.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,OS=(e,t,n,r,i,a,o)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${t.indicesGet(`output_indices`,`i`)};
        var input_index: u32;
        var scale = ${X(`uniforms.scales`,`i`,i)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${X(`uniforms.roi`,`i`,a)};
          var roi_hi = ${X(`uniforms.roi`,`i + ${n.length}`,a)};
          var input_shape_i = ${X(`uniforms.input_shape`,`i`,n.length)};
          var output_shape_i = ${X(`uniforms.output_shape`,`i`,r.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${o} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet(`input_indices`,`i`,`input_index`)}
      }
      return input_indices;
    }`,kS=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet(`input_indices`,`i`)};
        if (input_index < 0 || input_index >= ${X(`uniforms.input_shape`,`i`,t.length)}) {
          return false;
        }
      }
      return true;
    }`,AS=(e,t,n,r)=>e.rank>r?`
    ${e.indicesSet(`input_indices`,t,`channel`)};
    ${e.indicesSet(`input_indices`,n,`batch`)};
`:``,jS=(e,t,n,r,i)=>{let[a,o,s,c]=n.length===2?[-1,0,1,-1]:[0,2,3,1],l=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${l} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet(`input_indices`,o,`max(0, min(row, ${n[o]} - 1))`)};
      ${e.indicesSet(`input_indices`,s,`max(0, min(col, ${n[s]} - 1))`)};
      ${AS(e,c,a,2)}
      return ${e.getByIndices(`input_indices`)};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${l} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${l} = originalIndices[${o}];
      var col:${l} = originalIndices[${s}];
      ${r?`if (row < 0 || row > (${n[o]} - 1) || col < 0 || col > (${n[s]} - 1)) {
        return ${i};
      }`:``};
      row = max(0, min(row, ${n[o]} - 1));
      col = max(0, min(col, ${n[s]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${n.length>2?`u32(originalIndices[${c}])`:`0`};
      var batch: u32 =  ${n.length>2?`u32(originalIndices[${a}])`:`0`};
      var x11: ${l} = getInputValue(batch, channel, row1, col1);
      var x12: ${l} = getInputValue(batch, channel, row1, col2);
      var x21: ${l} = getInputValue(batch, channel, row2, col1);
      var x22: ${l} = getInputValue(batch, channel, row2, col2);
      var dx1: ${l} = abs(row - ${l}(row1));
      var dx2: ${l} = abs(${l}(row2) - row);
      var dy1: ${l} = abs(col - ${l}(col1));
      var dy2: ${l} = abs(${l}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},MS=(e,t,n,r,i,a,o,s,c,l)=>{let[u,d]=n.length===2?[0,1]:[2,3],f=e.type.value,p=o=>{let d=o===u?`row`:`col`;return`
      fn ${d}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${f} {
        var output_index = ${t.indicesGet(`output_indices`,o)};
        var originalIdx: ${f} = getOriginalCoordinateFromResizedCoordinate(output_index, ${i[o]},
        ${r[o]}, ${n[o]}, ${a[o]}, ${a[o]} + ${n.length});
        var fractOriginalIdx: ${f} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${s} && (originalIdx < 0 || originalIdx > (${n[o]} - 1))) {
          return ${c};
        }
        var data: array<${f}, 4> = array<${f}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${d}: ${f} = originalIdx + ${f}(i);
          if (${d} < 0 || ${d} >= ${n[o]}) {
            ${l?`coefs[i + 1] = 0.0;
                        continue;`:s?`return ${c};`:`${d} = max(0, min(${d}, ${n[o]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet(`input_indices_copy`,o,`u32(${d})`)};
          data[i + 1] = ${o===u?e.getByIndices(`input_indices_copy`):`rowCubicInterpolation(input_indices_copy, output_indices)`};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${p(u)};
    ${p(d)};
  fn getCubicInterpolationCoefs(s: ${f}) -> array<${f}, 4> {
    var absS = abs(s);
    var coeffs: array<${f}, 4> = array<${f}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${f} = 1.0 - absS;
    var twoMinusAbsS: ${f} = 2.0 - absS;
    var onePlusAbsS: ${f} = 1.0 + absS;
    coeffs[0] = ((${o} * onePlusAbsS - 5 * ${o}) * onePlusAbsS + 8 * ${o}) * onePlusAbsS - 4 * ${o};
    coeffs[1] = ((${o} + 2) * absS - (${o} + 3)) * absS * absS + 1;
    coeffs[2] = ((${o} + 2) * oneMinusAbsS - (${o} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${o} * twoMinusAbsS - 5 * ${o}) * twoMinusAbsS + 8 * ${o}) * twoMinusAbsS - 4 * ${o};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${f}, 4>, coefs: array<${f}, 4>) -> ${f} {
    var coefsSum: ${f} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${f} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},NS=(e,t,n,r,i)=>{let[a,o,s,c,l]=n.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],u=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${u} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet(`input_indices`,o,`max(0, min(depth, ${n[o]} - 1))`)};
      ${e.indicesSet(`input_indices`,s,`max(0, min(height, ${n[s]} - 1))`)};
      ${e.indicesSet(`input_indices`,c,`max(0, min(width, ${n[c]} - 1))`)};
      ${AS(e,l,a,3)}
      return ${e.getByIndices(`input_indices`)};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${u} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${u} = originalIndices[${o}];
      var height:${u} = originalIndices[${s}];
      var width:${u} = originalIndices[${c}];
      ${r?`if (depth < 0 || depth > (${n[o]} - 1) || height < 0 || height > (${n[s]} - 1) || width < 0 || (width > ${n[c]} - 1)) {
      return ${i};
        }`:``};

    depth = max(0, min(depth, ${n[o]} - 1));
      height = max(0, min(height, ${n[s]} - 1));
      width = max(0, min(width, ${n[c]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${n.length>3?`u32(originalIndices[${l}])`:`0`};
      var batch: u32 =  ${n.length>3?`u32(originalIndices[${a}])`:`0`};

      var x111: ${u} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${u} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${u} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${u} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${u} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${u} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${u} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${u} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${u} = abs(depth - ${u}(depth1));
      var dx2: ${u} = abs(${u}(depth2) - depth);
      var dy1: ${u} = abs(height - ${u}(height1));
      var dy2: ${u} = abs(${u}(height2) - height);
      var dz1: ${u} = abs(width - ${u}(width1));
      var dz2: ${u} = abs(${u}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},PS=(e,t,n,r,i,a)=>{let o=e.dims,s=wS(a,t.axes,o.length),c=TS(o,r,i,t.axes),l=r.slice();r.length===0&&(l=o.map((e,t)=>e===0?1:c[t]/e),t.keepAspectRatioPolicy!==`stretch`&&(c=ES(o,l,t)));let u=Q(`output`,e.dataType,c.length),d=Z(`input`,e.dataType,o.length),f=q.size(c),p=o.length===c.length&&o.every((e,t)=>e===c[t]),m=t.coordinateTransformMode===`tf_crop_and_resize`,h=t.extrapolationValue,g=d.type.value;return{name:`Resize`,shaderCache:{hint:`${t.cacheKey}|${n}|${l.length>0?t.mode===`cubic`?l:l.length:``}|${i.length>0?i:``}|${s.length>0?s:``}|${p}|${t.mode===`nearest`?o.length:o}`,inputDependencies:[`rank`]},getShaderSource:e=>`
      ${p?``:`
      ${SS(t.coordinateTransformMode,g)};
      ${(()=>{switch(t.mode){case`nearest`:return`
              ${kS(d,o)};
              ${CS(t.nearestMode,n,g)};
              ${OS(d,u,o,c,l.length,s.length,m)};
              `;case`linear`:return`
              ${DS(u,o,c,l.length,s.length)};
              ${(()=>{if(o.length===2||o.length===4)return`${jS(d,u,o,m,h)}`;if(o.length===3||o.length===5)return`${NS(d,u,o,m,h)}`;throw Error(`Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.`)})()};
            `;case`cubic`:return`
            ${(()=>{if(o.length===2||o.length===4)return`${MS(d,u,o,c,l,s,t.cubicCoeffA,m,t.extrapolationValue,t.excludeOutside)}`;throw Error(`Cubic mode only supports input dims 2 and 4 are supported in linear mode.`)})()};
            `;default:throw Error(`Invalid resize mode`)}})()};
      `}
      ${e.registerUniform(`output_size`,`u32`).registerUniform(`scales`,`f32`,l.length).registerUniform(`roi`,`f32`,s.length).declareVariables(d,u)}
      ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
        ${p?`output[global_idx] = input[global_idx];`:`
        let output_indices = ${u.offsetToIndices(`global_idx`)};
        var input_indices: ${d.type.indices};
        ${(()=>{switch(t.mode){case`nearest`:return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${d.getByIndices(`input_indices`)};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case`linear`:return`output[global_idx] = ${o.length===2||o.length===4?`bilinearInterpolation`:`trilinearInterpolation`}(output_indices);`;case`cubic`:return`output[global_idx] = bicubicInterpolation(output_indices);`;default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`,getRunData:()=>({outputs:[{dims:c,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},{type:1,data:l},{type:1,data:s},...Y(o,c)]})}},FS=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},IS=(e,t)=>{let n=[],r=[],i=[],a=FS(e);if(t.antialias!==0)throw Error(`Only default value (0) for Antialias attribute is supported`);bS(e.inputs,t,a,n,r,i),e.compute(PS(e.inputs[0],t,a,n,r,i),{inputs:[0]})},LS=e=>{let t=e.antialias,n=e.axes,r=e.coordinateTransformMode,i=e.cubicCoeffA,a=e.excludeOutside!==0,o=e.extrapolationValue,s=e.keepAspectRatioPolicy,c=e.mode,l=e.nearestMode===``?`simple`:e.nearestMode;return Jm({antialias:t,axes:n,coordinateTransformMode:r,cubicCoeffA:i,excludeOutside:a,extrapolationValue:o,keepAspectRatioPolicy:s,mode:c,nearestMode:l})}}),zS,BS,VS,HS=M(()=>{"use strict";K(),J(),$(),zS=e=>{if(!e||e.length<3)throw Error(`layerNorm requires at least 3 inputs.`);let t=e[0],n=e[1],r=e[2];if(t.dataType!==n.dataType||t.dataType!==r.dataType)throw Error(`All inputs must have the same data type`);if(t.dims.length!==3&&t.dims.length!==2)throw Error(`Input must be 2D or 3D`);if(n.dims.length!==3&&n.dims.length!==2)throw Error(`Skip must be 2D or 3D`);let i=t.dims[t.dims.length-1],a=t.dims[t.dims.length-2];if(n.dims[n.dims.length-1]!==i)throw Error(`Skip must have the same hidden size as input`);if(n.dims[n.dims.length-2]!==a)throw Error(`Skip must have the same sequence length as input`);if(r.dims.length!==1)throw Error(`Gamma must be 1D`);if(r.dims[r.dims.length-1]!==i)throw Error(`Gamma must have the same hidden size as input`);if(e.length>3){let t=e[3];if(t.dims.length!==1)throw Error(`Beta must be 1D`);if(t.dims[t.dims.length-1]!==i)throw Error(`Beta must have the same hidden size as input`)}if(e.length>4){let t=e[4];if(t.dims.length!==1)throw Error(`Bias must be 1D`);if(t.dims[t.dims.length-1]!==i)throw Error(`Bias must have the same hidden size as input`)}},BS=(e,t,n,r)=>{let i=t.simplified,a=e[0].dims,o=q.size(a),s=a,c=o,l=a.slice(-1)[0],u=r?a.slice(0,-1).concat(1):[],d=!i&&e.length>3,f=e.length>4,p=r&&n>1,m=r&&n>2,h=n>3,g=eh(l),_=[{type:12,data:c},{type:12,data:g},{type:12,data:l},{type:1,data:t.epsilon}],v=t=>{let n=[{name:`output_size`,type:`u32`},{name:`components`,type:`u32`},{name:`hidden_size`,type:`u32`},{name:`epsilon`,type:`f32`}],r=[Z(`x`,e[0].dataType,e[0].dims,g),Z(`skip`,e[1].dataType,e[1].dims,g),Z(`gamma`,e[2].dataType,e[2].dims,g)];d&&r.push(Z(`beta`,e[3].dataType,e[3].dims,g)),f&&r.push(Z(`bias`,e[4].dataType,e[4].dims,g)),r.push(Q(`output`,e[0].dataType,s,g)),p&&r.push(Q(`mean_output`,1,u)),m&&r.push(Q(`inv_std_output`,1,u)),h&&r.push(Q(`input_skip_bias_sum`,e[0].dataType,s,g));let a=Qm(e[0].dataType),o=Qm(1,g);return`

      ${t.registerUniforms(n).declareVariables(...r)}
      var<workgroup> sum_shared : array<${o}, 64>;
      var<workgroup> sum_squared_shared : array<${o}, 64>;

      ${t.mainStart([64,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / 64;

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / 64;
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == 63) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${f?`bias[offset1d + i]`:a+`(0.0)`};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${h?`input_skip_bias_sum[offset + i] = value;`:``}
          output[offset + i] = value;
          let f32_value = ${nh(a,g,`value`)};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = 64;
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${rh(`sum`,g)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${rh(`square_sum`,g)} / f32(uniforms.hidden_size) ${i?``:`- mean * mean`} + uniforms.epsilon);
        ${p?`mean_output[global_idx] = mean;`:``}
        ${m?`inv_std_output[global_idx] = inv_std_dev;`:``}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${i?``:`- ${a}(mean)`}) *
            ${a}(inv_std_dev) * gamma[offset1d + i]
            ${d?`+ beta[offset1d + i]`:``};
        }
      }`},y=[{dims:s,dataType:e[0].dataType}];return n>1&&y.push({dims:u,dataType:1}),n>2&&y.push({dims:u,dataType:1}),n>3&&y.push({dims:a,dataType:e[0].dataType}),{name:`SkipLayerNormalization`,shaderCache:{hint:`${g};${p};${m};${h}`,inputDependencies:e.map((e,t)=>`type`)},getShaderSource:v,getRunData:()=>({outputs:y,dispatchGroup:{x:Math.ceil(c/l)},programUniforms:_})}},VS=(e,t)=>{zS(e.inputs);let n=[0];e.outputCount>1&&n.push(-3),e.outputCount>2&&n.push(-3),e.outputCount>3&&n.push(3),e.compute(BS(e.inputs,t,e.outputCount,!1),{outputs:n})}}),US,WS,GS,KS,qS,JS,YS,XS,ZS=M(()=>{"use strict";K(),J(),Ym(),$(),US=(e,t)=>{if(!e||e.length<1)throw Error(`too few inputs`);if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw Error(`axes, starts and ends must have the same length`)}else if(t.starts.length!==t.ends.length)throw Error(`starts and ends must have the same length`);e.slice(1).forEach((t,n)=>{if(e[n+1].dataType!==6&&e[n+1].dataType!==7)throw Error(`Input ${n} must be an array of int32 or int64`)})},WS=(e,t)=>{let n=[];if(e.length>t){if(e[t].dataType===7)e[t].getBigInt64Array().forEach(e=>n.push(Number(e)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(e=>n.push(Number(e)));else throw Error(`Input ${t} must be an array of int32 or int64`)}return n},GS=(e,t)=>{if(e.length>1){let t=WS(e,1),n=WS(e,2),r=WS(e,3);return r.length===0&&(r=[...Array(e[0].dims.length).keys()]),Jm({starts:t,ends:n,axes:r})}return t},KS=(e,t,n,r,i)=>{let a=e;return e<0&&(a+=n[r[t]]),i[t]<0?Math.max(0,Math.min(a,n[r[t]]-1)):Math.max(0,Math.min(a,n[r[t]]))},qS=(e,t,n)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${n.length-1}; i >= 0; i--) {
            let input_shape_i = ${X(`uniforms.input_shape`,`i`,n.length)};
            let steps_i = ${X(`uniforms.steps`,`i`,n.length)};
            let signs_i = ${X(`uniforms.signs`,`i`,n.length)};
            let starts_i = ${X(`uniforms.starts`,`i`,n.length)};
            var output_index = ${t.indicesGet(`output_indices`,`i`)};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet(`input_indices`,`i`,`input_index`)};
          }
          return input_indices;
      }`,JS=(e,t)=>{let n=e[0].dims,r=q.size(n),i=t.axes.length>0?q.normalizeAxes(t.axes,n.length):[...Array(n.length).keys()],a=WS(e,4);a.forEach(e=>e!==0||(()=>{throw Error(`step cannot be 0`)})),a.length===0&&(a=Array(i.length).fill(1));let o=t.starts.map((e,t)=>KS(e,t,n,i,a)),s=t.ends.map((e,t)=>KS(e,t,n,i,a));if(i.length!==o.length||i.length!==s.length)throw Error(`start, ends and axes should have the same number of elements`);if(i.length!==n.length)for(let e=0;e<n.length;++e)i.includes(e)||(o.splice(e,0,0),s.splice(e,0,n[e]),a.splice(e,0,1));let c=a.map(e=>Math.sign(e));a.forEach((e,t,n)=>{if(e<0){let r=(s[t]-o[t])/e,i=o[t],c=i+r*a[t];o[t]=c,s[t]=i,n[t]=-e}});let l=n.slice(0);i.forEach((e,t)=>{l[e]=Math.ceil((s[e]-o[e])/a[e])});let u={dims:l,dataType:e[0].dataType},d=Q(`output`,e[0].dataType,l.length),f=Z(`input`,e[0].dataType,e[0].dims.length),p=q.size(l),m=[{name:`outputSize`,type:`u32`},{name:`starts`,type:`u32`,length:o.length},{name:`signs`,type:`i32`,length:c.length},{name:`steps`,type:`u32`,length:a.length}],h=[{type:12,data:p},{type:12,data:o},{type:6,data:c},{type:12,data:a},...Y(e[0].dims,l)];return{name:`Slice`,shaderCache:{hint:`${c.length}_${o.length}_${a.length}`,inputDependencies:[`rank`]},getShaderSource:e=>`
      ${e.registerUniforms(m).declareVariables(f,d)}
        ${qS(f,d,n)}
        ${e.mainStart()}
          ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
          let output_indices = ${d.offsetToIndices(`global_idx`)};
          let input_indices = calculateInputIndices(output_indices);
          ${d.setByOffset(`global_idx`,f.getByIndices(`input_indices`))}
      }`,getRunData:()=>({outputs:[u],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:h})}},YS=(e,t)=>{US(e.inputs,t);let n=GS(e.inputs,t);e.compute(JS(e.inputs,n),{inputs:[0]})},XS=e=>{let t=e.starts,n=e.ends,r=e.axes;return Jm({starts:t,ends:n,axes:r})}}),QS,$S,eC,tC,nC=M(()=>{"use strict";K(),J(),Ym(),vh(),$(),QS=e=>{if(!e||e.length!==1)throw Error(`Softmax op requires 1 input.`)},$S=(e,t)=>{let n=e.inputs[0],r=n.dims,i=q.size(r),a=r.length,o=q.normalizeAxis(t.axis,a),s=o<r.length-1,c,l=[];s?(l=Array.from({length:a},(e,t)=>t),l[o]=a-1,l[a-1]=o,c=e.compute(hh(n,l),{inputs:[n],outputs:[-1]})[0]):c=n;let u=c.dims,d=u[a-1],f=i/d,p=eh(d),m=d/p,h=64;f===1&&(h=256);let g=(e,t)=>t===4?`max(max(${e}.x, ${e}.y), max(${e}.z, ${e}.w))`:t===2?`max(${e}.x, ${e}.y)`:t===3?`max(max(${e}.x, ${e}.y), ${e}.z)`:e,_=Z(`x`,c.dataType,c.dims,p),v=Q(`result`,c.dataType,c.dims,p),y=_.type.value,b=Qm(c.dataType)===`f32`?`var threadMax = ${y}(-3.4028234663852886e+38f);`:`var threadMax = ${y}(-65504.0h);`,x=e.compute({name:`Softmax`,shaderCache:{hint:`${p};${h}`,inputDependencies:[`type`]},getRunData:()=>({outputs:[{dims:u,dataType:c.dataType}],dispatchGroup:{x:f},programUniforms:[{type:6,data:m}]}),getShaderSource:e=>`
      var<workgroup> rowMaxShared : ${y};
      var<workgroup> rowSumShared : ${y};
      var<workgroup> threadShared : array<${y}, ${h}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${y} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${y}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${e.registerUniform(`packedCols`,`i32`).declareVariables(_,v)}
      ${e.mainStart(h)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${h};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${b}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${y}(${g(`threadShared[0]`,p)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${y}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${y}(${rh(`threadShared[0]`,p)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${y}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`},{inputs:[c],outputs:[s?-1:0]})[0];s&&e.compute(hh(x,l),{inputs:[x]})},eC=(e,t)=>{QS(e.inputs),$S(e,t)},tC=e=>Jm({axis:e.axis})}),rC,iC,aC,oC,sC,cC=M(()=>{"use strict";K(),J(),$(),rC=e=>Array.from(e.getBigInt64Array(),Number),iC=e=>{if(!e||e.length!==2)throw Error(`Tile requires 2 inputs.`);if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw Error(`Tile only support float, float16, int32, and uint32 data types`);if(e[1].dataType!==7)throw Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw Error("Tile `repeats` input should be 1-D");if(rC(e[1]).length!==e[0].dims.length)throw Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},aC=(e,t)=>{let n=[];for(let r=0;r<e.length;++r)n.push(e[r]*t[r]);return n},oC=(e,t)=>{let n=e[0].dims,r=t??rC(e[1]),i=aC(n,r),a=q.size(i),o=e[0].dataType,s=Z(`input`,o,n.length),c=Q(`output`,o,i.length);return{name:`Tile`,shaderCache:{hint:`${r}`,inputDependencies:[`rank`]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...Y(e[0].dims,i)]}),getShaderSource:e=>`
      const inputShape = ${s.indices(...n)};
      ${e.registerUniform(`output_size`,`u32`).declareVariables(s,c)}
      ${e.mainStart()}
      ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
      let output_indices = ${c.offsetToIndices(`global_idx`)};
      var input_indices: ${s.type.indices};
      for (var i = 0; i < ${n.length}; i++) {
        let input_dim_i = ${s.indicesGet(`uniforms.input_shape`,`i`)};
        let input_dim_value = ${c.indicesGet(`output_indices`,`i`)}  % input_dim_i;

        ${s.indicesSet(`input_indices`,`i`,`input_dim_value`)}
      }
      ${c.setByOffset(`global_idx`,s.getByIndices(`input_indices`))}
    }`}},sC=e=>{iC(e.inputs),e.compute(oC(e.inputs),{inputs:[0]})}}),lC,uC,dC,fC=M(()=>{"use strict";K(),J(),$(),lC=(e,t,n,r,i)=>{let a=Q(`output_data`,i,n.length,4),o=Z(`a_data`,t[1].dataType,t[1].dims.length,4),s=Z(`b_data`,t[2].dataType,t[2].dims.length,4),c=Z(`c_data`,t[0].dataType,t[0].dims.length,4),l,u=(e,t,n)=>`select(${t}, ${e}, ${n})`;if(!r)l=a.setByOffset(`global_idx`,u(o.getByOffset(`global_idx`),s.getByOffset(`global_idx`),c.getByOffset(`global_idx`)));else{let e=(e,t,n=``)=>{let r=`a_data[index_a${t}][component_a${t}]`,i=`b_data[index_b${t}][component_b${t}]`,l=`bool(c_data[index_c${t}] & (0xffu << (component_c${t} * 8)))`;return`
            let output_indices${t} = ${a.offsetToIndices(`global_idx * 4u + ${t}u`)};
            let offset_a${t} = ${o.broadcastedIndicesToOffset(`output_indices${t}`,a)};
            let offset_b${t} = ${s.broadcastedIndicesToOffset(`output_indices${t}`,a)};
            let offset_c${t} = ${c.broadcastedIndicesToOffset(`output_indices${t}`,a)};
            let index_a${t} = offset_a${t} / 4u;
            let index_b${t} = offset_b${t} / 4u;
            let index_c${t} = offset_c${t} / 4u;
            let component_a${t} = offset_a${t} % 4u;
            let component_b${t} = offset_b${t} % 4u;
            let component_c${t} = offset_c${t} % 4u;
            ${e}[${t}] = ${n}(${u(r,i,l)});
          `};l=i===9?`
            var data = vec4<u32>(0);
            ${e(`data`,0,`u32`)}
            ${e(`data`,1,`u32`)}
            ${e(`data`,2,`u32`)}
            ${e(`data`,3,`u32`)}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:`
            ${e(`output_data[global_idx]`,0)}
            ${e(`output_data[global_idx]`,1)}
            ${e(`output_data[global_idx]`,2)}
            ${e(`output_data[global_idx]`,3)}
          `}return`
        ${e.registerUniform(`vec_size`,`u32`).declareVariables(c,o,s,a)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.vec_size`)}
        ${l}
      }`},uC=e=>{let t=e[1].dims,n=e[2].dims,r=e[0].dims,i=e[1].dataType,a=!(q.areEqual(t,n)&&q.areEqual(n,r)),o=t,s=q.size(t);if(a){let e=pm.calcShape(pm.calcShape(t,n,!1),r,!1);if(!e)throw Error(`Can't perform where op on the given tensors`);o=e,s=q.size(o)}let c=Math.ceil(s/4);return{name:`Where`,shaderCache:{inputDependencies:[`rank`,`rank`,`rank`]},getShaderSource:t=>lC(t,e,o,a,i),getRunData:()=>({outputs:[{dims:o,dataType:i}],dispatchGroup:{x:Math.ceil(s/64/4)},programUniforms:[{type:12,data:c},...Y(r,t,n,o)]})}},dC=e=>{e.compute(uC(e.inputs))}}),pC,mC=M(()=>{"use strict";vg(),Dg(),Mg(),Ig(),N_(),q_(),Q_(),Gv(),ry(),sy(),py(),jy(),Uy(),Yy(),Qy(),rb(),sb(),fb(),_b(),Sb(),Lb(),lx(),mx(),vx(),xx(),Dx(),Gb(),Lx(),rS(),cS(),fS(),_S(),pg(),RS(),rx(),HS(),ZS(),nC(),$b(),cC(),vh(),k_(),fC(),pC=/* @__PURE__ */ new Map([[`Abs`,[zg]],[`Acos`,[Bg]],[`Acosh`,[Vg]],[`Add`,[L_]],[`ArgMax`,[gg,_g]],[`ArgMin`,[hg,_g]],[`Asin`,[Hg]],[`Asinh`,[Ug]],[`Atan`,[Wg]],[`Atanh`,[Gg]],[`Attention`,[Eg]],[`AveragePool`,[Jx,qx]],[`BatchNormalization`,[jg]],[`BiasAdd`,[Fg]],[`BiasSplitGelu`,[M_]],[`Cast`,[qg,Kg]],[`Ceil`,[Xg]],[`Clip`,[Yg]],[`Concat`,[X_,Z_]],[`Conv`,[Wv,Bv]],[`ConvTranspose`,[ny,Qv]],[`Cos`,[Zg]],[`Cosh`,[Qg]],[`CumSum`,[ay,oy]],[`DepthToSpace`,[dy,fy]],[`DequantizeLinear`,[oS,sS]],[`DFT`,[ky,Ay]],[`Div`,[R_]],[`Einsum`,[Vy,Hy]],[`Elu`,[e_,$g]],[`Equal`,[z_]],[`Erf`,[n_]],[`Exp`,[r_]],[`Expand`,[Jy]],[`FastGelu`,[Zy]],[`Floor`,[i_]],[`FusedConv`,[Wv,Bv]],[`Gather`,[nb,tb]],[`GatherElements`,[gb,hb]],[`GatherBlockQuantized`,[ub,db]],[`GatherND`,[ab,ob]],[`Gelu`,[a_]],[`Gemm`,[xb,bb]],[`GlobalAveragePool`,[Zx,Xx]],[`GlobalMaxPool`,[nS,tS]],[`Greater`,[U_]],[`GreaterOrEqual`,[G_]],[`GridSample`,[Fb,Ib]],[`GroupQueryAttention`,[cx]],[`HardSigmoid`,[p_,f_]],[`HardSwish`,[m_]],[`InstanceNormalization`,[px]],[`LayerNormalization`,[_x]],[`LeakyRelu`,[o_,$g]],[`Less`,[W_]],[`LessOrEqual`,[K_]],[`Log`,[T_]],[`MatMul`,[bx]],[`MatMulNBits`,[Tx,Ex]],[`MaxPool`,[$x,eS]],[`Mul`,[B_]],[`MultiHeadAttention`,[Wb,Bb]],[`Neg`,[c_]],[`Not`,[s_]],[`Pad`,[Ix]],[`Pow`,[V_]],[`QuickGelu`,[O_,$g]],[`Range`,[dS]],[`Reciprocal`,[l_]],[`ReduceMin`,[cg]],[`ReduceMean`,[rg]],[`ReduceMax`,[sg]],[`ReduceSum`,[ug]],[`ReduceProd`,[lg]],[`ReduceL1`,[ig]],[`ReduceL2`,[ag]],[`ReduceLogSum`,[fg]],[`ReduceLogSumExp`,[og]],[`ReduceSumSquare`,[dg]],[`Relu`,[u_]],[`Resize`,[IS,LS]],[`RotaryEmbedding`,[nx]],[`ScatterND`,[gS,hS]],[`Sigmoid`,[d_]],[`Sin`,[h_]],[`Sinh`,[g_]],[`Slice`,[YS,XS]],[`SkipLayerNormalization`,[VS]],[`Split`,[Zb,Qb]],[`Sqrt`,[__]],[`Softmax`,[eC,tC]],[`Sub`,[H_]],[`Tan`,[v_]],[`Tanh`,[b_]],[`ThresholdedRelu`,[w_,$g]],[`Tile`,[sC]],[`Transpose`,[gh,_h]],[`Where`,[dC]]])}),hC,gC=M(()=>{"use strict";jt(),dm(),$(),hC=class{constructor(e){this.backend=e,this.repo=/* @__PURE__ */ new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n,r,i){Ke(e.programInfo.name);let a=this.backend.device,o=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let s=[];for(let e of t)s.push({binding:s.length,resource:{buffer:e.buffer}});for(let e of n)s.push({binding:s.length,resource:{buffer:e.buffer}});i&&s.push({binding:s.length,resource:i});let c=a.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:s,label:e.programInfo.name});if(this.backend.sessionStatus===`capturing`){let t={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:c,dispatchGroup:r};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(t)}o.setPipeline(e.computePipeline),o.setBindGroup(0,c),o.dispatchWorkgroups(...r),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType===`at-passes`)&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),qe(e.programInfo.name)}dispose(){}build(e,t){Ke(e.name);let n=this.backend.device,r=[];[{feature:`shader-f16`,extension:`f16`},{feature:`subgroups`,extension:`subgroups`}].forEach(e=>{n.features.has(e.feature)&&r.push(`enable ${e.extension};`)});let i=ch(t,this.backend.device.limits),a=e.getShaderSource(i),o=`${r.join(`
`)}
${i.additionalImplementations}
${a}`,s=n.createShaderModule({code:o,label:e.name});um(`verbose`,()=>`[WebGPU] ${e.name} shader code: ${o}`);let c=n.createComputePipeline({compute:{module:s,entryPoint:`main`},layout:`auto`,label:e.name});return qe(e.name),{programInfo:e,computePipeline:c,uniformVariablesInfo:i.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e==`number`?e:e.x,n=typeof e==`number`?1:e.y||1,r=typeof e==`number`?1:e.z||1,i=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=i&&n<=i&&r<=i)return[t,n,r];let a=t*n*r,o=Math.ceil(Math.sqrt(a));if(o>i){if(o=Math.ceil(Math.cbrt(a)),o>i)throw Error(`Total dispatch size exceeds WebGPU maximum.`);return[o,o,o]}return[o,o,1]}}}),_C={};Ee(_C,{WebGpuBackend:()=>xC});var vC,yC,bC,xC,SC=M(()=>{"use strict";jt(),K(),dm(),ym(),Km(),mC(),gC(),vC=(e,t)=>{if(t.length!==e.length)throw Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let n=[];for(let r=0;r<e.length;++r){let i=e[r].dataType;switch(t[r]){case`none`:n.push(``);break;case`type`:n.push(`${i}`);break;case`rank`:{let t=e[r].dims.length;n.push(`${i};${t}`);break}case`dims`:{let t=e[r].dims.join(`,`);n.push(`${i};${t}`);break}default:throw Error(`unsupported input dependency: ${t[r]}`)}}return n.join(`|`)},yC=(e,t,n)=>{let r=e.name;return e.shaderCache?.hint&&(r+=`[`+e.shaderCache.hint+`]`),r+=`:`+n+`:${vC(t,e.shaderCache?.inputDependencies??Array(t.length).fill(`dims`))}`,r},bC=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},xC=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=/* @__PURE__ */ new Map,this.sessionStatus=`default`,this.capturedCommandList=/* @__PURE__ */ new Map,this.capturedPendingKernels=/* @__PURE__ */ new Map,this.sessionExternalDataMapping=/* @__PURE__ */ new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw Error(`currentKernelCustomData(): currentKernelId is null. (should not happen)`);let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let n=[],r={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:n},i=e=>t.features.has(e)&&n.push(e)&&!0;i(`chromium-experimental-timestamp-query-inside-passes`)||i(`timestamp-query`),i(`shader-f16`),i(`subgroups`),this.device=await t.requestDevice(r);let a=t,o=t.info??(typeof a.requestAdapterInfo==`function`?await a.requestAdapterInfo():void 0);this.adapterInfo=new bC(o),this.gpuDataManager=Gm(this),this.programManager=new hC(this),this.kernels=/* @__PURE__ */ new Map,this.kernelPersistentData=/* @__PURE__ */ new Map,this.kernelCustomData=/* @__PURE__ */ new Map,cm(e.logLevel,!!e.debug),this.device.onuncapturederror=e=>{e.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${e.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<`u`&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||=this.device.createCommandEncoder(),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType===`at-passes`&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&=(this.computePassEncoder.end(),null)}flush(){if(!this.commandEncoder)return;Ke(),this.endComputePass();let e;this.queryType!==`none`&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!==`none`&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),n=this.pendingQueries.get(e);for(let e=0;e<t.length/2;e++){let r=n[e],i=r.kernelId,a=this.kernels.get(i),o=a.kernelType,s=a.kernelName,c=r.programName,l=r.inputTensorViews,u=r.outputTensorViews,d=t[e*2],f=t[e*2+1];typeof this.queryTimeBase>`u`&&(this.queryTimeBase=d);let p=Number(d-this.queryTimeBase),m=Number(f-this.queryTimeBase);if(!Number.isSafeInteger(p)||!Number.isSafeInteger(m))throw RangeError(`incorrect timestamp range`);if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:l.map(e=>({dims:e.dims,dataType:Yp(e.dataType)})),outputsMetadata:u.map(e=>({dims:e.dims,dataType:Yp(e.dataType)})),kernelId:i,kernelType:o,kernelName:s,programName:c,startTime:p,endTime:m});else{let e=``;l.forEach((t,n)=>{e+=`input[${n}]: [${t.dims}] | ${Yp(t.dataType)}, `});let t=``;u.forEach((e,n)=>{t+=`output[${n}]: [${e.dims}] | ${Yp(e.dataType)}, `}),console.log(`[profiling] kernel "${i}|${o}|${s}|${c}" ${e}${t}start time: ${p} ns, execution time: ${m-p} ns`)}We(`GPU`,`${c}::${d}::${f}`)}e.unmap(),this.pendingQueries.delete(e)}),qe()}run(e,t,n,r,i,a){Ke(e.name);let o=[];for(let e=0;e<t.length;++e){let n=t[e].data;if(n===0)continue;let r=this.gpuDataManager.get(n);if(!r)throw Error(`no GPU data for input: ${n}`);o.push(r)}let{outputs:s,dispatchGroup:c,programUniforms:l}=e.getRunData(t),u=n.length===0?s.map((e,t)=>t):n;if(u.length!==s.length)throw Error(`Output size ${u.length} must be equal to ${s.length}.`);let d=[],f=[];for(let e=0;e<s.length;++e){if(!Number.isInteger(u[e])||u[e]<-3||u[e]>=a)throw Error(`Invalid output index: ${u[e]}`);if(u[e]===-3)continue;let t=u[e]===-1,n=u[e]===-2,o=t||n?i(s[e].dataType,s[e].dims):r(u[e],s[e].dataType,s[e].dims);if(d.push(o),o.data===0)continue;let c=this.gpuDataManager.get(o.data);if(!c)throw Error(`no GPU data for output: ${o.data}`);if(t&&this.temporaryData.push(c),n){let e=this.kernelPersistentData.get(this.currentKernelId);e||(e=[],this.kernelPersistentData.set(this.currentKernelId,e)),e.push(c)}f.push(c)}if(o.length!==t.length||f.length!==d.length){if(f.length===0)return qe(e.name),d;throw Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let p;if(l){let e=0,t=[];l.forEach(n=>{let r=typeof n.data==`number`?[n.data]:n.data;if(r.length===0)return;let i=n.type===10?2:4,a,o;n.type===10?(o=r.length>4?16:r.length>2?8:r.length*i,a=r.length>4?16:i*r.length):(o=r.length<=2?r.length*i:16,a=16),e=Math.ceil(e/o)*o,t.push(e);let s=n.type===10?8:4;e+=r.length>4?Math.ceil(r.length/s)*a:r.length*i}),e=Math.ceil(e/16)*16;let n=new ArrayBuffer(e);l.forEach((e,r)=>{let i=t[r],a=typeof e.data==`number`?[e.data]:e.data;if(e.type===6)new Int32Array(n,i,a.length).set(a);else if(e.type===12)new Uint32Array(n,i,a.length).set(a);else if(e.type===10)new Uint16Array(n,i,a.length).set(a);else if(e.type===1)new Float32Array(n,i,a.length).set(a);else throw Error(`Unsupported uniform type: ${Yp(e.type)}`)});let r=this.gpuDataManager.create(e,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(r.buffer,0,n,0,e),this.gpuDataManager.release(r.id),p={offset:0,size:e,buffer:r.buffer}}let m=this.programManager.normalizeDispatchGroupSize(c),h=m[1]===1&&m[2]===1,g=yC(e,t,h),_=this.programManager.getArtifact(g);if(_||(_=this.programManager.build(e,m),this.programManager.setArtifact(g,_),um(`info`,()=>`[artifact] key: ${g}, programName: ${e.name}`)),l&&_.uniformVariablesInfo){if(l.length!==_.uniformVariablesInfo.length)throw Error(`Uniform variables count mismatch: expect ${_.uniformVariablesInfo.length}, got ${l.length} in program "${_.programInfo.name}".`);for(let e=0;e<l.length;e++){let t=l[e],n=t.type,r=typeof t.data==`number`?1:t.data.length,[i,a]=_.uniformVariablesInfo[e];if(n!==i||r!==a)throw Error(`Uniform variable ${e} mismatch: expect type ${i} with size ${a}, got type ${n} with size ${r} in program "${_.programInfo.name}".`)}}if(um(`info`,()=>`[ProgramManager] run "${e.name}" (key=${g}) with ${m[0]}x${m[1]}x${m[2]}`),this.queryType!==`none`||this.sessionStatus===`capturing`){let e={kernelId:this.currentKernelId,programName:_.programInfo.name,inputTensorViews:t,outputTensorViews:d};this.pendingKernels.push(e),this.sessionStatus===`capturing`&&this.capturedPendingKernels.get(this.currentSessionId).push(e)}return this.programManager.run(_,o,f,m,p),qe(e.name),d}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,n,r){let i=pC.get(e);if(!i)throw Error(`kernel not implemented: ${e}`);let a={kernelType:e,kernelName:r,kernelEntry:i[0],attributes:[i[1],n]};this.kernels.set(t,a)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let e of t)this.gpuDataManager.release(e.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,n){let r=this.kernels.get(e);if(!r)throw Error(`kernel not created: ${e}`);let i=r.kernelType,a=r.kernelName,o=r.kernelEntry,s=r.attributes;if(this.currentKernelId!==null)throw Error(`kernel "[${i}] ${a}" is not allowed to be called recursively`);this.currentKernelId=e,s[0]&&=(s[1]=s[0](s[1]),void 0),um(`info`,()=>`[WebGPU] Start to run kernel "[${i}] ${a}"...`);let c=this.env.debug;this.temporaryData=[];try{return c&&this.device.pushErrorScope(`validation`),o(t,s[1]),0}catch(e){return n.push(Promise.resolve(`[WebGPU] Kernel "[${i}] ${a}" failed. ${e}`)),1}finally{c&&n.push(this.device.popErrorScope().then(e=>e?`GPU validation error for kernel "[${i}] ${a}": ${e.message}`:null));for(let e of this.temporaryData)this.gpuDataManager.release(e.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,n,r){let i=this.sessionExternalDataMapping.get(e);i||(i=/* @__PURE__ */ new Map,this.sessionExternalDataMapping.set(e,i));let a=i.get(t),o=this.gpuDataManager.registerExternalBuffer(n,r,a);return i.set(t,[o,n]),o}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(e=>this.gpuDataManager.unregisterExternalBuffer(e[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,n){return async()=>{let r=await Um(this,e,t);return vm(r.buffer,n)}}writeTimestamp(e){this.queryType===`inside-passes`&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType=`none`,(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>`u`?this.env.wasm.trace:this.env.trace))&&(this.device.features.has(`chromium-experimental-timestamp-query-inside-passes`)?this.queryType=`inside-passes`:this.device.features.has(`timestamp-query`)&&(this.queryType=`at-passes`),this.queryType!==`none`&&typeof this.querySet>`u`&&(this.querySet=this.device.createQuerySet({type:`timestamp`,count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){um(`info`,`captureBegin`),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus=`capturing`}captureEnd(){um(`info`,`captureEnd`),this.flush(),this.sessionStatus=`default`}replay(){um(`info`,`replay`),this.sessionStatus=`replaying`;let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),n=e.length;this.pendingKernels=[];for(let r=0;r<n;r++){let n=this.getComputePassEncoder(),i=e[r];this.writeTimestamp(this.pendingDispatchNumber*2),n.setPipeline(i.computePipeline),n.setBindGroup(0,i.bindGroup),n.dispatchWorkgroups(...i.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!==`none`&&this.pendingKernels.push(t[r]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType===`at-passes`)&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus=`default`}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),CC={};Ee(CC,{init:()=>EC});var wC,TC,EC,DC=M(()=>{"use strict";K(),dm(),J(),Fm(),wC=class e{constructor(e,t,n,r){this.module=e,this.dataType=t,this.data=n,this.dims=r}getFloat32Array(){if(this.dataType!==1)throw Error(`Invalid data type`);let e=q.size(this.dims);return e===0?/* @__PURE__ */ new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,e)}getBigInt64Array(){if(this.dataType!==7)throw Error(`Invalid data type`);let e=q.size(this.dims);return e===0?/* @__PURE__ */ new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,e)}getInt32Array(){if(this.dataType!==6)throw Error(`Invalid data type`);let e=q.size(this.dims);return e===0?/* @__PURE__ */ new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,e)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw Error(`Invalid data type`);let e=q.size(this.dims);return e===0?/* @__PURE__ */ new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,e)}reshape(t){if(q.size(t)!==q.size(this.dims))throw Error(`Invalid new shape`);return new e(this.module,this.dataType,this.data,t)}},TC=class{constructor(e,t,n){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceLimits=t.device.limits;let r=e.PTR_SIZE,i=n/e.PTR_SIZE,a=r===4?`i32`:`i64`;this.opKernelContext=Number(e.getValue(r*i++,a));let o=Number(e.getValue(r*i++,a));this.outputCount=Number(e.getValue(r*i++,a)),this.customDataOffset=Number(e.getValue(r*i++,`*`)),this.customDataSize=Number(e.getValue(r*i++,a));let s=[];for(let t=0;t<o;t++){let t=Number(e.getValue(r*i++,a)),n=Number(e.getValue(r*i++,`*`)),o=Number(e.getValue(r*i++,a)),c=[];for(let t=0;t<o;t++)c.push(Number(e.getValue(r*i++,a)));s.push(new wC(e,t,n,c))}this.inputs=s}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let n=t?.inputs?.map(e=>typeof e==`number`?this.inputs[e]:e)??this.inputs,r=t?.outputs??[];return this.backend.run(e,n,r,(e,t,n)=>new wC(this.module,t,this.output(e,n),n),(e,t)=>{let n=Xp(e,t);if(!n)throw Error(`Unsupported data type: ${e}`);let r=n>0?this.backend.gpuDataManager.create(n).id:0;return new wC(this.module,e,r,t)},this.outputCount)}output(e,t){let n=this.module.stackSave();try{let n=this.module.PTR_SIZE,r=n===4?`i32`:`i64`,i=this.module.stackAlloc((1+t.length)*n);this.module.setValue(i,t.length,r);for(let e=0;e<t.length;e++)this.module.setValue(i+n*(e+1),t[e],r);return this.module._JsepOutput(this.opKernelContext,e,i)}catch(n){throw Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${n}`)}finally{this.module.stackRestore(n)}}},EC=async(e,t,n,r)=>{let i=t.jsepInit;if(!i)throw Error(`Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.`);if(e===`webgpu`){let e=(SC(),Oe(_C)).WebGpuBackend,a=new e;await a.initialize(n,r),i(`webgpu`,[a,e=>a.alloc(Number(e)),e=>a.free(e),(e,n,r,i=!1)=>{if(i)um(`verbose`,()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(e)}, dst=${Number(n)}, size=${Number(r)}`),a.memcpy(Number(e),Number(n));else{um(`verbose`,()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(e)}, gpuDataId=${Number(n)}, size=${Number(r)}`);let i=t.HEAPU8.subarray(Number(e>>>0),Number(e>>>0)+Number(r));a.upload(Number(n),i)}},async(e,n,r)=>{um(`verbose`,()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${e}, dataOffset=${n}, size=${r}`),await a.download(Number(e),()=>t.HEAPU8.subarray(Number(n)>>>0,Number(n+r)>>>0))},(e,n,r)=>a.createKernel(e,Number(n),r,t.UTF8ToString(t._JsepGetNodeName(Number(n)))),e=>a.releaseKernel(e),(e,n,r,i)=>{um(`verbose`,()=>`[WebGPU] jsepRun: sessionHandle=${r}, kernel=${e}, contextDataOffset=${n}`);let o=new TC(t,a,Number(n));return a.computeKernel(Number(e),o,i)},()=>a.captureBegin(),()=>a.captureEnd(),()=>a.replay()])}else{let e=new Pm(n);i(`webnn`,[e,()=>e.reserveTensorId(),t=>e.releaseTensorId(t),async(t,n,r,i,a)=>e.ensureTensor(t,n,r,i,a),(t,n)=>{e.uploadTensor(t,n)},async(t,n)=>e.downloadTensor(t,n),(t,n)=>e.registerMLContext(t,n),!!n.trace])}}}),OC,kC,AC,jC,MC,NC,PC,FC,IC,LC,RC,zC,BC,VC,HC,UC,WC,GC,KC=M(()=>{"use strict";jt(),Bp(),qp(),K(),Pp(),Rp(),rm(),OC=(e,t)=>{Np()._OrtInit(e,t)!==0&&Lp(`Can't initialize onnxruntime.`)},kC=async e=>{OC(e.wasm.numThreads,Qp(e.logLevel))},AC=async(e,t)=>{Np().asyncInit?.();let n=e.webgpu.adapter;if(t===`webgpu`){if(typeof navigator>`u`||!navigator.gpu)throw Error(`WebGPU is not supported in current environment`);if(n){if(typeof n.limits!=`object`||typeof n.features!=`object`||typeof n.requestDevice!=`function`)throw Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let t=e.webgpu.powerPreference;if(t!==void 0&&t!==`low-power`&&t!==`high-performance`)throw Error(`Invalid powerPreference setting: "${t}"`);let r=e.webgpu.forceFallbackAdapter;if(r!==void 0&&typeof r!=`boolean`)throw Error(`Invalid forceFallbackAdapter setting: "${r}"`);if(n=await navigator.gpu.requestAdapter({powerPreference:t,forceFallbackAdapter:r}),!n)throw Error(`Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.`)}}if(t===`webnn`&&(typeof navigator>`u`||!navigator.ml))throw Error(`WebNN is not supported in current environment`);{let r=(DC(),Oe(CC)).init;t===`webgpu`&&await r(`webgpu`,Np(),e,n),t===`webnn`&&await r(`webnn`,Np(),e)}},jC=/* @__PURE__ */ new Map,MC=e=>{let t=Np(),n=t.stackSave();try{let n=t.PTR_SIZE,r=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,r,r+n)!==0&&Lp(`Can't get session input/output count.`);let i=n===4?`i32`:`i64`;return[Number(t.getValue(r,i)),Number(t.getValue(r+n,i))]}finally{t.stackRestore(n)}},NC=(e,t)=>{let n=Np(),r=n.stackSave(),i=0;try{let r=n.PTR_SIZE,a=n.stackAlloc(2*r);n._OrtGetInputOutputMetadata(e,t,a,a+r)!==0&&Lp(`Can't get session input/output metadata.`);let o=Number(n.getValue(a,`*`));i=Number(n.getValue(a+r,`*`));let s=n.HEAP32[i/4];if(s===0)return[o,0];let c=n.HEAPU32[i/4+1],l=[];for(let e=0;e<c;e++){let t=Number(n.getValue(i+8+e*r,`*`));l.push(t===0?Number(n.getValue(i+8+(e+c)*r,`*`)):n.UTF8ToString(t))}return[o,s,l]}finally{n.stackRestore(r),i!==0&&n._OrtFree(i)}},PC=e=>{let t=Np(),n=t._malloc(e.byteLength);if(n===0)throw Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,n),[n,e.byteLength]},FC=async(e,t)=>{let n,r,i=Np();Array.isArray(e)?[n,r]=e:e.buffer===i.HEAPU8.buffer?[n,r]=[e.byteOffset,e.byteLength]:[n,r]=PC(e);let a=0,o=0,s=0,c=[],l=[],u=[];try{if([o,c]=await Kp(t),t?.externalData&&i.mountExternalData){let e=[];for(let n of t.externalData){let t=typeof n==`string`?n:n.path,r=typeof n==`string`?n:n.data;e.push(nm(r).then(e=>{i.mountExternalData(t,e)}))}await Promise.all(e)}for(let e of t?.executionProviders??[])if((typeof e==`string`?e:e.name)===`webnn`){if(i.shouldTransferToMLTensor=!1,typeof e!=`string`){let t=e,n=t?.context,r=t?.gpuDevice,a=t?.deviceType,o=t?.powerPreference;i.currentContext=n||(r?await i.webnnCreateMLContext(r):await i.webnnCreateMLContext({deviceType:a,powerPreference:o}))}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(n,r,o),i.webgpuOnCreateSession?.(a),a===0&&Lp(`Can't create a session.`),i.jsepOnCreateSession?.(),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[e,d]=MC(a),f=!!t?.enableGraphCapture,p=[],m=[],h=[],g=[],_=[];for(let t=0;t<e;t++){let[e,n,r]=NC(a,t);e===0&&Lp(`Can't get an input name.`),l.push(e);let o=i.UTF8ToString(e);p.push(o),h.push(n===0?{name:o,isTensor:!1}:{name:o,isTensor:!0,type:Yp(n),shape:r})}for(let n=0;n<d;n++){let[r,o,s]=NC(a,n+e);r===0&&Lp(`Can't get an output name.`),u.push(r);let c=i.UTF8ToString(r);m.push(c),g.push(o===0?{name:c,isTensor:!1}:{name:c,isTensor:!0,type:Yp(o),shape:s});{if(f&&t?.preferredOutputLocation===void 0){_.push(`gpu-buffer`);continue}let e=typeof t?.preferredOutputLocation==`string`?t.preferredOutputLocation:t?.preferredOutputLocation?.[c]??`cpu`,n=i.webnnIsGraphOutput;if(e===`cpu`&&n&&n(a,c)){_.push(`ml-tensor-cpu-output`);continue}if(e!==`cpu`&&e!==`cpu-pinned`&&e!==`gpu-buffer`&&e!==`ml-tensor`)throw Error(`Not supported preferred output location: ${e}.`);if(f&&e!==`gpu-buffer`)throw Error(`Not supported preferred output location: ${e}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);_.push(e)}}let v=null;return _.some(e=>e===`gpu-buffer`||e===`ml-tensor`||e===`ml-tensor-cpu-output`)&&(s=i._OrtCreateBinding(a),s===0&&Lp(`Can't create IO binding.`),v={handle:s,outputPreferredLocations:_,outputPreferredLocationsEncoded:_.map(e=>e===`ml-tensor-cpu-output`?`ml-tensor`:e).map(e=>tm(e))}),jC.set(a,[a,l,u,v,f,!1]),[a,p,m,h,g]}catch(e){throw l.forEach(e=>i._OrtFree(e)),u.forEach(e=>i._OrtFree(e)),s!==0&&i._OrtReleaseBinding(s)!==0&&Lp(`Can't release IO binding.`),a!==0&&i._OrtReleaseSession(a)!==0&&Lp(`Can't release session.`),e}finally{i._free(n),o!==0&&i._OrtReleaseSessionOptions(o)!==0&&Lp(`Can't release session options.`),c.forEach(e=>i._free(e)),i.unmountExternalData?.()}},IC=e=>{let t=Np(),n=jC.get(e);if(!n)throw Error(`cannot release session. invalid session id: ${e}`);let[r,i,a,o,s]=n;o&&(s&&t._OrtClearBoundOutputs(o.handle)!==0&&Lp(`Can't clear bound outputs.`),t._OrtReleaseBinding(o.handle)!==0&&Lp(`Can't release IO binding.`)),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),i.forEach(e=>t._OrtFree(e)),a.forEach(e=>t._OrtFree(e)),t._OrtReleaseSession(r)!==0&&Lp(`Can't release session.`),jC.delete(e)},LC=/* @__PURE__ */ new Map,RC=1,zC=/* @__PURE__ */ new Map,BC=e=>{let t=Np(),n=t._malloc(e.byteLength);if(n===0)throw Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,n);let r=t._OrtCreateLoraAdapter(n,e.byteLength);r===0&&Lp(`Can't create a LoRA adapter.`);let i=RC++;return LC.set(i,r),i}finally{t._free(n)}},VC=e=>{let t=Np(),n=LC.get(e);if(n===void 0)throw Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(zC.has(e))throw Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(n)!==0&&Lp(`Can't release LoRA adapter.`),LC.delete(e)},HC=async(e,t,n,r,i,a,o=!1)=>{if(!e){t.push(0);return}let s=Np(),c=s.PTR_SIZE,l=e[0],u=e[1],d=e[3],f=d,p,m;if(l===`string`&&(d===`gpu-buffer`||d===`ml-tensor`))throw Error(`String tensor is not supported on GPU.`);if(o&&d!==`gpu-buffer`)throw Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(d===`gpu-buffer`){let t=e[2].gpuBuffer;m=Xp(Jp(l),u);{let e=s.jsepRegisterBuffer;if(!e)throw Error(`Tensor location "gpu-buffer" is not supported without using WebGPU.`);p=e(r,a,t,m)}}else if(d===`ml-tensor`){let t=e[2].mlTensor;m=Xp(Jp(l),u);let n=s.webnnRegisterMLTensor;if(!n)throw Error(`Tensor location "ml-tensor" is not supported without using WebNN.`);p=n(r,t,Jp(l),u)}else{let t=e[2];if(Array.isArray(t)){m=c*t.length,p=s._malloc(m),n.push(p);for(let e=0;e<t.length;e++){if(typeof t[e]!=`string`)throw TypeError(`tensor data at index ${e} is not a string`);s.setValue(p+e*c,Fp(t[e],n),`*`)}}else{let e=s.webnnIsGraphInput,a=s.webnnIsGraphOutput;if(l!==`string`&&e&&a){let o=s.UTF8ToString(i);if(e(r,o)||a(r,o)){let e=Jp(l);m=Xp(e,u),f=`ml-tensor`;let n=s.webnnCreateTemporaryTensor,i=s.webnnUploadTensor;if(!n||!i)throw Error(`Tensor location "ml-tensor" is not supported without using WebNN.`);let a=await n(r,e,u);i(a,new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),p=a}else m=t.byteLength,p=s._malloc(m),n.push(p),s.HEAPU8.set(new Uint8Array(t.buffer,t.byteOffset,m),p)}else m=t.byteLength,p=s._malloc(m),n.push(p),s.HEAPU8.set(new Uint8Array(t.buffer,t.byteOffset,m),p)}}let h=s.stackSave(),g=s.stackAlloc(4*u.length);try{u.forEach((e,t)=>s.setValue(g+t*c,e,c===4?`i32`:`i64`));let e=s._OrtCreateTensor(Jp(l),p,m,g,u.length,tm(f));e===0&&Lp(`Can't create tensor for input/output. session=${r}, index=${a}.`),t.push(e)}finally{s.stackRestore(h)}},UC=async(e,t,n,r,i,a,o=[])=>{let s=Np(),c=s.PTR_SIZE,l=jC.get(e);if(!l)throw Error(`cannot run inference. invalid session id: ${e}`);let u=l[0],d=l[1],f=l[2],p=l[3],m=l[4],h=l[5],g=[];if(o.length>0){if(p)throw Error(`LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.`);for(let e of o){let t=LC.get(e);if(t===void 0)throw Error(`cannot run inference. invalid LoRA adapter id: ${e}`);g.push(t)}}let _=t.length,v=r.length,y=0,b=[],x=[],S=[],C=[],w=[],T=s.stackSave(),E=s.stackAlloc(_*c),D=s.stackAlloc(_*c),ee=s.stackAlloc(v*c),te=s.stackAlloc(v*c);try{for(let e of o)zC.set(e,(zC.get(e)??0)+1);[y,b]=zp(a,g),Je(`wasm prepareInputOutputTensor`);for(let r=0;r<_;r++)await HC(n[r],x,C,e,d[t[r]],t[r],m);for(let t=0;t<v;t++)await HC(i[t],S,C,e,f[r[t]],_+r[t],m);Ye(`wasm prepareInputOutputTensor`);for(let e=0;e<_;e++)s.setValue(E+e*c,x[e],`*`),s.setValue(D+e*c,d[t[e]],`*`);for(let e=0;e<v;e++)s.setValue(ee+e*c,S[e],`*`),s.setValue(te+e*c,f[r[e]],`*`);if(p&&!h){let{handle:n,outputPreferredLocations:a,outputPreferredLocationsEncoded:o}=p;if(d.length!==_)throw Error(`input count from feeds (${_}) is expected to be always equal to model's input count (${d.length}).`);Je(`wasm bindInputsOutputs`);for(let r=0;r<_;r++){let i=t[r];await s._OrtBindInput(n,d[i],x[r])!==0&&Lp(`Can't bind input[${r}] for session=${e}.`)}for(let t=0;t<v;t++){let c=r[t];i[t]?.[3]?(w.push(S[t]),s._OrtBindOutput(n,f[c],S[t],0)!==0&&Lp(`Can't bind pre-allocated output[${t}] for session=${e}.`)):s._OrtBindOutput(n,f[c],0,o[c])!==0&&Lp(`Can't bind output[${t}] to ${a[t]} for session=${e}.`)}Ye(`wasm bindInputsOutputs`),jC.set(e,[u,d,f,p,m,!0])}s.jsepOnRunStart?.(u),s.webnnOnRunStart?.(u);let l;l=p?await s._OrtRunWithBinding(u,p.handle,v,ee,y):await s._OrtRun(u,D,E,_,te,v,ee,y),l!==0&&Lp(`failed to call OrtRun().`);let T=[],O=[];Je(`wasm ProcessOutputTensor`);for(let t=0;t<v;t++){let n=Number(s.getValue(ee+t*c,`*`));if(n===S[t]||w.includes(S[t])){T.push(i[t]),n!==S[t]&&s._OrtReleaseTensor(n)!==0&&Lp(`Can't release tensor.`);continue}let a=s.stackSave(),o=s.stackAlloc(4*c),l=!1,u,d=0;try{s._OrtGetTensorData(n,o,o+c,o+2*c,o+3*c)!==0&&Lp(`Can't access output tensor data on index ${t}.`);let i=c===4?`i32`:`i64`,a=Number(s.getValue(o,i));d=s.getValue(o+c,`*`);let f=s.getValue(o+c*2,`*`),m=Number(s.getValue(o+c*3,i)),h=[];for(let e=0;e<m;e++)h.push(Number(s.getValue(f+e*c,i)));s._OrtFree(f)!==0&&Lp(`Can't free memory for tensor dims.`);let g=h.reduce((e,t)=>e*t,1);u=Yp(a);let _=p?.outputPreferredLocations[r[t]];if(u===`string`){if(_===`gpu-buffer`||_===`ml-tensor`)throw Error(`String tensor is not supported on GPU.`);let e=[];for(let t=0;t<g;t++){let n=s.getValue(d+t*c,`*`),r=s.getValue(d+(t+1)*c,`*`),i=t===g-1?void 0:r-n;e.push(s.UTF8ToString(n,i))}T.push([u,h,e,`cpu`])}else if(_===`gpu-buffer`&&g>0){let e=s.jsepGetBuffer;if(!e)throw Error(`preferredLocation "gpu-buffer" is not supported without using WebGPU.`);let t=e(d),r=Xp(a,g);if(r===void 0||!$p(u))throw Error(`Unsupported data type: ${u}`);l=!0,T.push([u,h,{gpuBuffer:t,download:s.jsepCreateDownloader(t,r,u),dispose:()=>{s._OrtReleaseTensor(n)!==0&&Lp(`Can't release tensor.`)}},`gpu-buffer`])}else if(_===`ml-tensor`&&g>0){let t=s.webnnEnsureTensor,r=s.webnnIsGraphInputOutputTypeSupported;if(!t||!r)throw Error(`preferredLocation "ml-tensor" is not supported without using WebNN.`);if(Xp(a,g)===void 0||!em(u))throw Error(`Unsupported data type: ${u}`);if(!r(e,u,!1))throw Error(`preferredLocation "ml-tensor" for ${u} output is not supported by current WebNN Context.`);let i=await t(e,d,a,h,!1);l=!0,T.push([u,h,{mlTensor:i,download:s.webnnCreateMLTensorDownloader(d,u),dispose:()=>{s.webnnReleaseTensorId(d),s._OrtReleaseTensor(n)}},`ml-tensor`])}else if(_===`ml-tensor-cpu-output`&&g>0){let e=s.webnnCreateMLTensorDownloader(d,u)(),t=T.length;l=!0,O.push((async()=>{let r=[t,await e];return s.webnnReleaseTensorId(d),s._OrtReleaseTensor(n),r})()),T.push([u,h,[],`cpu`])}else{let e=new(Zp(u))(g);new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(s.HEAPU8.subarray(d,d+e.byteLength)),T.push([u,h,e,`cpu`])}}finally{s.stackRestore(a),u===`string`&&d&&s._free(d),l||s._OrtReleaseTensor(n)}}p&&!m&&(s._OrtClearBoundOutputs(p.handle)!==0&&Lp(`Can't clear bound outputs.`),jC.set(e,[u,d,f,p,m,!1]));for(let[e,t]of await Promise.all(O))T[e][2]=t;return Ye(`wasm ProcessOutputTensor`),T}finally{s.webnnOnRunEnd?.(u),s.stackRestore(T),x.forEach(e=>s._OrtReleaseTensor(e)),S.forEach(e=>s._OrtReleaseTensor(e)),C.forEach(e=>s._free(e)),y!==0&&s._OrtReleaseRunOptions(y),b.forEach(e=>s._free(e));for(let e of o){let t=zC.get(e)-1;t===0?zC.delete(e):zC.set(e,t)}}},WC=e=>{let t=Np(),n=jC.get(e);if(!n)throw Error(`invalid session id`);let r=n[0],i=t._OrtEndProfiling(r);i===0&&Lp(`Can't get an profile file name.`),t._OrtFree(i)},GC=e=>{let t=[];for(let n of e){let e=n[2];!Array.isArray(e)&&`buffer`in e&&t.push(e.buffer)}return t}}),qC,JC,YC,XC,ZC,QC,$C,ew,tw,nw,rw,iw,aw,ow,sw,cw,lw,uw,dw,fw,pw=M(()=>{"use strict";jt(),KC(),Pp(),wp(),rm(),qC=()=>!!F.wasm.proxy&&typeof document<`u`,YC=!1,XC=!1,ZC=!1,ew=/* @__PURE__ */ new Map,tw=(e,t)=>{let n=ew.get(e);n?n.push(t):ew.set(e,[t])},nw=()=>{if(YC||!XC||ZC||!JC)throw Error(`worker not ready`)},rw=e=>{switch(e.data.type){case`init-wasm`:YC=!1,e.data.err?(ZC=!0,$C[1](e.data.err)):(XC=!0,$C[0]()),QC&&=(URL.revokeObjectURL(QC),void 0);break;case`init-ep`:case`copy-from`:case`create`:case`release`:case`run`:case`end-profiling`:{let t=ew.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},iw=async()=>{if(!XC){if(YC)throw Error(`multiple calls to 'initWasm()' detected.`);if(ZC)throw Error(`previous call to 'initWasm()' failed.`);if(YC=!0,qC())return new Promise((e,t)=>{JC?.terminate(),xp().then(([n,r])=>{try{JC=r,JC.onerror=e=>t(e),JC.onmessage=rw,$C=[e,t];let i={type:`init-wasm`,in:F};!i.in.wasm.wasmPaths&&(n||dp)&&(i.in.wasm.wasmPaths={wasm:new URL(new URL(`ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm`,self.location.href).href,``+self.location.href).href}),JC.postMessage(i),QC=n}catch(e){t(e)}},t)});try{await Mp(F.wasm),await kC(F),XC=!0}catch(e){throw ZC=!0,e}finally{YC=!1}}},aw=async e=>{if(qC())return nw(),new Promise((t,n)=>{tw(`init-ep`,[t,n]);let r={type:`init-ep`,in:{epName:e,env:F}};JC.postMessage(r)});await AC(F,e)},ow=async e=>qC()?(nw(),new Promise((t,n)=>{tw(`copy-from`,[t,n]);let r={type:`copy-from`,in:{buffer:e}};JC.postMessage(r,[e.buffer])})):PC(e),sw=async(e,t)=>{if(qC()){if(t?.preferredOutputLocation)throw Error(`session option "preferredOutputLocation" is not supported for proxy.`);return nw(),new Promise((n,r)=>{tw(`create`,[n,r]);let i={type:`create`,in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),JC.postMessage(i,a)})}return FC(e,t)},cw=async e=>{if(qC())return nw(),new Promise((t,n)=>{tw(`release`,[t,n]);let r={type:`release`,in:e};JC.postMessage(r)});IC(e)},lw=async e=>{if(qC())throw Error(`LoRA adapter is not supported for proxy.`);let t=typeof e==`string`?await nm(e):e;return BC(t)},uw=async e=>{if(qC())throw Error(`LoRA adapter is not supported for proxy.`);VC(e)},dw=async(e,t,n,r,i,a,o)=>{if(qC()){if(o.length>0)throw Error(`LoRA adapter is not supported for proxy.`);if(n.some(e=>e[3]!==`cpu`))throw Error(`input tensor on GPU is not supported for proxy.`);if(i.some(e=>e))throw Error(`pre-allocated output tensor is not supported for proxy.`);return nw(),new Promise((i,o)=>{tw(`run`,[i,o]);let s=n,c={type:`run`,in:{sessionId:e,inputIndices:t,inputs:s,outputIndices:r,options:a}};JC.postMessage(c,GC(s))})}return UC(e,t,n,r,i,a,o)},fw=async e=>{if(qC())return nw(),new Promise((t,n)=>{tw(`end-profiling`,[t,n]);let r={type:`end-profiling`,in:e};JC.postMessage(r)});WC(e)}}),mw,hw=M(()=>{"use strict";jt(),pw(),mw=class{async loadAdapter(e){Ke(),this.adapterId=await lw(e),qe()}async dispose(){return uw(this.adapterId)}}}),gw,_w,vw,yw=M(()=>{"use strict";jt(),hw(),pw(),K(),$f(),rm(),gw=(e,t)=>{switch(e.location){case`cpu`:return[e.type,e.dims,e.data,`cpu`];case`gpu-buffer`:return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},`gpu-buffer`];case`ml-tensor`:return[e.type,e.dims,{mlTensor:e.mlTensor},`ml-tensor`];default:throw Error(`invalid data location: ${e.location} for ${t()}`)}},_w=e=>{switch(e[3]){case`cpu`:return new yt(e[0],e[2],e[1]);case`gpu-buffer`:{let t=e[0];if(!$p(t))throw Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:n,download:r,dispose:i}=e[2];return yt.fromGpuBuffer(n,{dataType:t,dims:e[1],download:r,dispose:i})}case`ml-tensor`:{let t=e[0];if(!em(t))throw Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:n,download:r,dispose:i}=e[2];return yt.fromMLTensor(n,{dataType:t,dims:e[1],download:r,dispose:i})}default:throw Error(`invalid data location: ${e[3]}`)}},vw=class{async fetchModelAndCopyToWasmMemory(e){return ow(await nm(e))}async loadModel(e,t){Ke();let n;n=typeof e==`string`?await this.fetchModelAndCopyToWasmMemory(e):e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await sw(n,t),qe()}async dispose(){return cw(this.sessionId)}async run(e,t,n,r=[]){Ke();let i=r.map(e=>{if(!(e instanceof mw))throw Error(`LoRA adapter was not created by the WebAssembly backend.`);return e.adapterId}),a=[],o=[];Object.entries(e).forEach(e=>{let t=e[0],n=e[1],r=this.inputNames.indexOf(t);if(r===-1)throw Error(`invalid input '${t}'`);a.push(n),o.push(r)});let s=[],c=[];Object.entries(t).forEach(e=>{let t=e[0],n=e[1],r=this.outputNames.indexOf(t);if(r===-1)throw Error(`invalid output '${t}'`);s.push(n),c.push(r)});let l=a.map((e,t)=>gw(e,()=>`input "${this.inputNames[o[t]]}"`)),u=s.map((e,t)=>e?gw(e,()=>`output "${this.outputNames[c[t]]}"`):null),d=await dw(this.sessionId,o,l,c,u,n,i),f={};for(let e=0;e<d.length;e++)f[this.outputNames[c[e]]]=s[e]??_w(d[e]);return qe(),f}startProfiling(){}endProfiling(){fw(this.sessionId)}}}),bw={};Ee(bw,{OnnxruntimeWebAssemblyBackend:()=>Sw,initializeFlags:()=>xw,wasmBackend:()=>Cw});var xw,Sw,Cw,ww=M(()=>{"use strict";jt(),hw(),pw(),yw(),Jf(),xw=()=>{(typeof F.wasm.initTimeout!=`number`||F.wasm.initTimeout<0)&&(F.wasm.initTimeout=0);let e=F.wasm.simd;if(typeof e!=`boolean`&&e!==void 0&&e!==`fixed`&&e!==`relaxed`&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),F.wasm.simd=!1),typeof F.wasm.proxy!=`boolean`&&(F.wasm.proxy=!1),typeof F.wasm.trace!=`boolean`&&(F.wasm.trace=!1),typeof F.wasm.numThreads!=`number`||!Number.isInteger(F.wasm.numThreads)||F.wasm.numThreads<=0){if(typeof self<`u`&&!self.crossOriginIsolated)F.wasm.numThreads=1;else{let e=typeof navigator>`u`?Te(`node:os`).cpus().length:navigator.hardwareConcurrency;F.wasm.numThreads=Math.min(4,Math.ceil((e||1)/2))}}},Sw=class{async init(e){xw(),await iw(),await aw(e)}async createInferenceSessionHandler(e,t){qf(t);let n=new vw;return await n.loadModel(e,t),n}async createLoraAdapterHandler(e){let t=new mw;return await t.loadAdapter(e),t}},Cw=new Sw});jt(),jt(),jt();var Tw=`1.31.1`;{let e=(Qf(),Oe(Yf)).onnxjsBackend;Me(`webgl`,e,-10)}{let e=(ww(),Oe(bw)).wasmBackend;Me(`webgpu`,e,5),Me(`webnn`,e,5),Me(`cpu`,e,10),Me(`wasm`,e,10)}Object.defineProperty(F.versions,"web",{value:Tw,enumerable:!0});
/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
/**
* @license
* Copyright 2019 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
/*! Bundled license information:

long/index.js:
long/umd/index.js:
(**
* @license
* Copyright 2009 The Closure Library Authors
* Copyright 2020 Daniel Wirtz / The long.js Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*     http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*
* SPDX-License-Identifier: Apache-2.0
*)
*/
async function Ew(){let e=globalThis.navigator?.gpu;if(!e)return{webgpu:!1,shaderF16:!1};try{let t=await e.requestAdapter(),n=t?.info,r=n&&(n.description||[n.vendor,n.architecture].filter(Boolean).join(` `))||void 0;return{webgpu:!!t,shaderF16:!!t?.features.has(`shader-f16`),adapter:r}}catch{return{webgpu:!1,shaderF16:!1}}}function Dw(){let e=globalThis.crossOriginIsolated===!0,t=globalThis.navigator?.hardwareConcurrency??4;return F.wasm.numThreads=e?Math.min(8,t):1,F.logLevel=`error`,F.wasm.numThreads}function Ow(e,t){return e===`wasm`?`wasm`:t.webgpu?`webgpu`:`wasm`}function kw(e,t=`INTERNAL`){let n=le(e,t);return n.code===t&&/device (was )?lost|GPUDevice.*lost|DeviceLost/i.test(n.message)?new A(`GPU_LOST`,`WebGPU device lost`,n.message,!0):n}async function Aw(e,t,n){let r=e=>({executionProviders:[e],graphOptimizationLevel:`all`,...t?{externalData:[{path:`weights.bin`,data:t}]}:{}});try{return{session:await Ct.create(e,r(n)),backend:n}}catch(t){let i=kw(t,`BACKEND_INIT`);if(n===`wasm`||i.code===`OOM`)throw i;try{return{session:await Ct.create(e,r(`wasm`)),backend:`wasm`}}catch(e){throw kw(e,`BACKEND_INIT`)}}}async function jw(e,t){try{return await e.run(t)}catch(e){throw kw(e)}}async function Mw(e){try{await e?.release()}catch{}}let Nw=(e,t)=>new yt(`float32`,e,t);de();let Pw={HalfStorage:`float16`,FloatStorage:`float32`,BFloat16Storage:`bfloat16`,LongStorage:`int64`,IntStorage:`int32`,BoolStorage:`bool`,ByteStorage:`uint8`},Fw=/* @__PURE__ */ new Set([`collections OrderedDict`,`torch._utils _rebuild_tensor_v2`,`torch._utils _rebuild_parameter`,...Object.keys(Pw).map(e=>`torch `+e)]),Iw={float16:2,bfloat16:2,float32:4,int64:8,int32:4,bool:1,uint8:1},Lw=e=>new A(`PTH_CORRUPT`,e),Rw=async e=>new Uint8Array(await e.arrayBuffer());async function zw(e){let t=Math.min(e.size,65577),n=await Rw(e.slice(e.size-t)),r=new DataView(n.buffer),i=-1;for(let e=n.length-22;e>=0;e--)if(r.getUint32(e,!0)===101010256){i=e;break}if(i<0)throw(await Rw(e.slice(0,1)))[0]===128?new A(`PTH_NOT_ZIP`,`legacy (non-zip) torch.save checkpoint`):Lw(e.size>=4?`zip end record missing (truncated file or not a model)`:`empty file`);let a=r.getUint16(i+10,!0),o=r.getUint32(i+12,!0),s=r.getUint32(i+16,!0);if(a===65535||s===4294967295||o===4294967295){let t=i-20;if(t<0||r.getUint32(t,!0)!==117853008)throw Lw(`zip64 locator missing`);let n=Number(r.getBigUint64(t+8,!0)),c=new DataView((await Rw(e.slice(n,n+56))).buffer);a=Number(c.getBigUint64(32,!0)),o=Number(c.getBigUint64(40,!0)),s=Number(c.getBigUint64(48,!0))}if(s+o>e.size)throw Lw(`central directory out of range`);let c=await Rw(e.slice(s,s+o)),l=new DataView(c.buffer),u=new TextDecoder,d=/* @__PURE__ */ new Map,f=0;for(let e=0;e<a;e++){if(f+46>c.length||l.getUint32(f,!0)!==33639248)throw Lw(`bad central directory`);let e=l.getUint16(f+10,!0),t=l.getUint32(f+24,!0),n=l.getUint32(f+20,!0),r=l.getUint16(f+28,!0),i=l.getUint16(f+30,!0),a=l.getUint16(f+32,!0),o=l.getUint32(f+42,!0),s=u.decode(c.subarray(f+46,f+46+r));if(t===4294967295||o===4294967295||n===4294967295){let e=f+46+r,a=e+i;for(;e+4<=a;){let r=l.getUint16(e,!0),i=l.getUint16(e+2,!0);if(r===1){let r=e+4;t===4294967295&&(t=Number(l.getBigUint64(r,!0)),r+=8),n===4294967295&&(r+=8),o===4294967295&&(o=Number(l.getBigUint64(r,!0)))}e+=4+i}}d.set(s,{method:e,size:t,local:o}),f+=46+r+i+a}return{names:[...d.keys()],async entry(t){let n=d.get(t);if(!n)return null;if(n.method!==0)throw Lw(`compressed zip entry ${t}`);let r=new DataView((await Rw(e.slice(n.local,n.local+30))).buffer);if(r.byteLength<30||r.getUint32(0,!0)!==67324752)throw Lw(`bad local header`);let i=n.local+30+r.getUint16(26,!0)+r.getUint16(28,!0);if(i+n.size>e.size)throw Lw(`zip entry out of range`);return e.slice(i,i+n.size)}}}let Bw=Symbol(`mark`);function Vw(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=new TextDecoder,r=[],i=[],a=0,o=t=>{if(a+t>e.length)throw Lw(`truncated pickle`)},s=()=>{let e=r.lastIndexOf(Bw);if(e<0)throw Lw(`pickle MARK not found`);return r.splice(e).slice(1)},c=()=>r[r.length-1],l=(e,t)=>{let n=e+` `+t;if(!Fw.has(n))throw new A(`PTH_UNSAFE`,`refused pickle global `+n,n);return{global:n}},u=(e,t)=>{if(!(e instanceof Map))throw Lw(`SETITEM on non-dict`);for(let n=0;n<t.length;n+=2)e.set(t[n],t[n+1])},d=(e,t)=>{let n=e?.global,r=t;switch(n){case`collections OrderedDict`:return/* @__PURE__ */ new Map;case`torch._utils _rebuild_tensor_v2`:{let[e,t,n,i]=r,a=e=>Number.isSafeInteger(e)&&e>=0;if(!e?.key||!a(t)||!Array.isArray(n)||!Array.isArray(i)||!n.every(a)||!i.every(a))throw Lw(`bad tensor record`);let o=1;for(let e=n.length-1;e>=0;e--){if(n[e]!==1&&i[e]!==o)throw new A(`PTH_UNSAFE`,`non-contiguous tensor`);o*=n[e]}return{tensor:!0,dtype:e.storageType,storage:e.key,offset:t,shape:[...n]}}case`torch._utils _rebuild_parameter`:return r[0];default:throw new A(`PTH_UNSAFE`,`refused call of `+String(n))}};for(;;){o(1);let f=e[a++];switch(f){case 128:o(1),a++;break;case 149:o(8),a+=8;break;case 125:r.push(/* @__PURE__ */ new Map);break;case 93:case 41:r.push([]);break;case 40:r.push(Bw);break;case 113:o(1),i[e[a++]]=c();break;case 114:o(4),i[t.getUint32(a,!0)]=c(),a+=4;break;case 148:i.push(c());break;case 104:o(1),r.push(i[e[a++]]);break;case 106:o(4),r.push(i[t.getUint32(a,!0)]),a+=4;break;case 88:{o(4);let i=t.getUint32(a,!0);a+=4,o(i),r.push(n.decode(e.subarray(a,a+i))),a+=i;break}case 140:{o(1);let t=e[a++];o(t),r.push(n.decode(e.subarray(a,a+t))),a+=t;break}case 74:o(4),r.push(t.getInt32(a,!0)),a+=4;break;case 75:o(1),r.push(e[a++]);break;case 77:o(2),r.push(t.getUint16(a,!0)),a+=2;break;case 138:{o(1);let t=e[a++];o(t);let n=0n;for(let r=t-1;r>=0;r--)n=n<<8n|BigInt(e[a+r]);t&&e[a+t-1]&128&&(n-=1n<<BigInt(8*t)),a+=t,r.push(Number(n));break}case 71:o(8),r.push(t.getFloat64(a,!1)),a+=8;break;case 136:r.push(!0);break;case 137:r.push(!1);break;case 78:r.push(null);break;case 116:r.push(s());break;case 133:r.push([r.pop()]);break;case 134:{let e=r.pop(),t=r.pop();r.push([t,e]);break}case 135:{let e=r.pop(),t=r.pop(),n=r.pop();r.push([n,t,e]);break}case 99:{let t=e.indexOf(10,a);if(t<0)throw Lw(`bad GLOBAL`);let i=n.decode(e.subarray(a,t));if(a=t+1,t=e.indexOf(10,a),t<0)throw Lw(`bad GLOBAL`);let o=n.decode(e.subarray(a,t));a=t+1,r.push(l(i,o));break}case 147:{let e=r.pop(),t=r.pop();r.push(l(String(t),String(e)));break}case 82:{let e=r.pop(),t=r.pop();r.push(d(t,e));break}case 81:{let e=r.pop(),t=Array.isArray(e)&&e[0]===`storage`?Pw[(e[1]?.global??``).split(` `)[1]]:void 0;if(!t)throw Lw(`bad persistent id`);r.push({storageType:t,key:String(e[2])});break}case 115:{let e=r.pop(),t=r.pop();u(c(),[t,e]);break}case 117:{let e=s();u(c(),e);break}case 97:{let e=r.pop(),t=c();if(!Array.isArray(t))throw Lw(`APPEND on non-list`);t.push(e);break}case 101:{let e=s(),t=c();if(!Array.isArray(t))throw Lw(`APPENDS on non-list`);t.push(...e);break}case 46:return r.pop();default:throw new A(`PTH_UNSAFE`,`unsupported pickle opcode 0x${f.toString(16)} at ${a-1}`)}}}let Hw=e=>typeof e==`object`&&!!e&&e.tensor===!0,Uw=e=>e.reduce((e,t)=>e*t,1);async function Ww(e){let t=await zw(e),n=t.names.find(e=>e.endsWith(`/data.pkl`)&&e.split(`/`).length===2);if(!n)throw Lw(`data.pkl not found`);let r=n.slice(0,-8);return{root:Vw(await Rw(await t.entry(n))),async read(e){let n=await t.entry(r+`data/`+e.storage);if(!n)throw Lw(`missing storage `+e.storage);let i=Iw[e.dtype],a=e.offset*i,o=Uw(e.shape)*i;if(a+o>n.size)throw Lw(`storage too small for tensor`);return Rw(n.slice(a,a+o))}}}function Gw(e,t){let n=e.byteLength>>1,r=globalThis.Float16Array;if(r&&e.byteOffset%2==0)t.set(new r(e.buffer,e.byteOffset,n));else for(let r=0;r<n;r++){let n=e[2*r]|e[2*r+1]<<8,i=n&32768?-1:1,a=n>>10&31,o=n&1023;t[r]=a===0?i*o*2**-24:a===31?o?NaN:i*(1/0):i*(1+o/1024)*2**(a-15)}}function Kw(e,t,n){if(e===`float16`)return Gw(t,n);if(e===`float32`)n.set(new Float32Array(t.buffer,t.byteOffset,t.byteLength>>2));else if(e===`bfloat16`){let e=new Uint32Array(n.buffer,n.byteOffset,n.length);for(let r=0;r<n.length;r++)e[r]=(t[2*r]|t[2*r+1]<<8)<<16}else throw Lw(`tensor dtype ${e} is not a float type`)}var qw={manifestFormat:1,registryFormat:1,externalData:`weights.bin`,manifestKeys:[`format`,`id`,`externalData`,`bytes`,`tensors`,`inputs`,`outputs`,`meta`],registryKeys:[`format`,`revision`,`files`,`models`,`rvcTemplates`],public:{contentvec:{files:`contentvec/contentvec`,inputs:[{name:`source`,dtype:`float32`}],outputs:[{name:`feats768`,dtype:`float32`},{name:`feats256`,dtype:`float32`}],meta:{sr:`number`,hop:`number`}},rmvpe:{files:`rmvpe/rmvpe`,inputs:[{name:`audio`,dtype:`float32`}],outputs:[{name:`hidden`,dtype:`float32`}],meta:{sr:`number`,hop:`number`,threshold:`number`,centsOffset:`number`}},"uvr-hp-vocal":{files:`uvr/uvr-hp-vocal`,params:`uvr/4band_v2.json`,inputs:[{name:`x`,dtype:`float32`}],outputs:[{name:`mask`,dtype:`float32`}],meta:{window:`number`,offset:`number`,roi:`number`,bins:`number`,outputIs:[`instrumental`,`vocal`]}}},template:{files:`rvc/{id}`,inputs:{f0:[{name:`phone`,dtype:`float32`},{name:`phone_lengths`,dtype:`int64`},{name:`pitch`,dtype:`int64`},{name:`pitchf`,dtype:`float32`},{name:`g`,dtype:`float32`},{name:`rnd`,dtype:`float32`},{name:`noise`,dtype:`float32`},{name:`phase`,dtype:`float32`}],nof0:[{name:`phone`,dtype:`float32`},{name:`phone_lengths`,dtype:`int64`},{name:`g`,dtype:`float32`},{name:`rnd`,dtype:`float32`}]},outputs:[{name:`audio`,dtype:`float32`}],meta:{version:[`v1`,`v2`],f0:`boolean`,sr:[32e3,4e4,48e3],upp:`number`,signature:`string`}}};de();let Jw=qw.manifestFormat,Yw=qw.registryFormat,Xw=(e,t)=>Array.isArray(e)?e.includes(t):typeof t===e&&(e!==`number`||Number.isFinite(t)),Zw=e=>e===`template`?qw.template.meta:qw.public[e].meta;function Qw(e,t,n=`CACHE_INTEGRITY`){for(let[r,i]of Object.entries(Zw(e)))if(!Xw(i,t[r]))throw new A(n,`${e} manifest meta.${r} is ${JSON.stringify(t[r])}`);return t}function $w(e){let t=e=>{throw new A(`NET_DOWNLOAD`,`model registry does not match this app`,e,!1)},n=e;n&&typeof n==`object`||t(`not an object`);for(let e of qw.registryKeys)n[e]||t(e);n.format!==Yw&&t(`format ${String(n.format)}`),typeof n.revision!=`string`&&t(`revision`);let r=n,i=[];for(let e of Object.values(fe)){let n=r.models[e];n||t(`models.${e}`),i.push(n.graph,n.weights,n.manifest,...n.params?[n.params]:[])}for(let e of Object.values(r.rvcTemplates))i.push(e.graph,e.manifest);for(let e of i)r.files[e]||t(`no files entry for ${e}`);return r}de();function eT(e,t=`CACHE_INTEGRITY`){if(e.format!==Jw)throw new A(t,`manifest ${e.id}: format ${e.format}`);let n=0;for(let r of e.tensors){if(r.offset!==n)throw new A(t,`manifest ${e.id}: tensor ${r.key} offset ${r.offset}, expected ${n}`);n+=Uw(r.shape)*4}if(n!==e.bytes)throw new A(t,`manifest ${e.id}: bytes ${e.bytes}, tensors end at ${n}`)}async function tT(e,t,n){let{manifest:r,pth:i,tensors:a}=e;eT(r,n===`PTH_UNSUPPORTED_ARCH`?`CACHE_INTEGRITY`:n);let o;try{o=new Uint8Array(r.bytes)}catch(e){throw new A(`OOM`,`cannot allocate ${r.bytes} bytes for ${r.id} weights`,String(e),!0)}for(let e of r.tensors){let t=a.get(e.key);if(!t)throw new A(n,`tensor ${e.key} missing for ${r.id}`,e.key);if(t.shape.join()!==e.shape.join())throw new A(n,`tensor ${e.key} shape ${t.shape} != ${e.shape}`,e.key);Kw(t.dtype,await i.read(t),new Float32Array(o.buffer,e.offset,Uw(e.shape)))}return Aw(e.graph,o,t)}function nT(e,t){let n=t?e?.get?.(t):e;if(!(n instanceof Map))throw new A(`PTH_CORRUPT`,`state_dict is not a dict`);return n}var rT=/* @__PURE__ */ c({MemoryStore:()=>dT,OpfsStore:()=>fT,blobChunks:()=>iT,download:()=>cT,readVerified:()=>sT,sha256Hex:()=>oT});async function*iT(e){let t=e.stream().getReader();try{for(;;){let{done:e,value:n}=await t.read();if(e)return;yield n}}finally{t.releaseLock()}}function aT(e,t,n){let r=()=>{if(!t())throw new DOMException(`${n} changed after it was read`,`NotReadableError`)};return new Proxy(e,{get(e,i){if(i===`arrayBuffer`||i===`text`||i===`bytes`)return async()=>(r(),e[i]());if(i===`stream`)return()=>{let t=e.stream().getReader();return new ReadableStream({async pull(e){try{r()}catch(t){e.error(t);return}let n=await t.read();n.done?e.close():e.enqueue(n.value)}})};if(i===`slice`)return(...r)=>aT(e.slice(...r),t,n);let a=Reflect.get(e,i,e);return typeof a==`function`?a.bind(e):a}})}async function oT(e){let t=e instanceof ArrayBuffer?e:await e.arrayBuffer(),n=new Uint8Array(await crypto.subtle.digest(`SHA-256`,t));return Array.from(n,e=>e.toString(16).padStart(2,`0`)).join(``)}async function sT(e,t,n){let r=await e.read(t);if(await oT(r)!==n)throw await e.remove(t),new A(`CACHE_INTEGRITY`,`hash mismatch for ${t}`,t,!0);return r}async function cT(e,t,n,r,i={}){let a=i.fetch??fetch,o=await e.has(n)?await e.size(n):0;o>r.bytes&&(await e.remove(n),o=0);let s;for(let c=0;o<r.bytes&&c<=(i.retries??3);c++)try{i.throwIfCancelled?.();let r=await a(t,{headers:o?{Range:`bytes=${o}-`}:{},cache:`no-store`});if(!r.ok||!r.body)throw new A(`NET_DOWNLOAD`,`HTTP ${r.status} for ${t}`,t,!0);o&&r.status!==206&&(o=0);let s=r.body.getReader(),c=o,l={async*[Symbol.asyncIterator](){for(;;){i.throwIfCancelled?.();let{done:e,value:t}=await s.read();if(e)return;c+=t.length,i.onBytes?.(c),yield t}}};try{await e.write(n,l,o>0)}finally{o=await e.size(n),s.cancel().catch(()=>{})}}catch(t){if(t instanceof A&&(t.code===`CANCELLED`||t.code===`STORAGE_QUOTA`))throw t;if(uT(t))throw new A(`STORAGE_QUOTA`,`storage quota exceeded`,String(t),!0);s=t,o=await e.has(n)?await e.size(n):0}if(o!==r.bytes)throw o>r.bytes&&await e.remove(n),s instanceof A?s:new A(`NET_DOWNLOAD`,`download failed: ${t}`,String(s??`size ${o}/${r.bytes}`),!0);await sT(e,n,r.sha256)}var lT,uT,dT,fT,pT=o((()=>{de(),lT=e=>new A(`NOT_FOUND`,`no stored file ${e}`),uT=e=>e instanceof DOMException&&e.name===`QuotaExceededError`,dT=class{files=/* @__PURE__ */ new Map;gen=/* @__PURE__ */ new Map;touch(e){this.gen.set(e,(this.gen.get(e)??0)+1)}async has(e){return this.files.has(e)}async read(e){let t=this.files.get(e);if(!t)throw lT(e);let n=this.gen.get(e)??0;return aT(new Blob(t.map(e=>e.slice())),()=>(this.gen.get(e)??0)===n,e)}async write(e,t,n=!1){let r=n?this.files.get(e)??[]:[];this.files.set(e,r),this.touch(e);for await(let e of t)r.push(e.slice())}async size(e){return(this.files.get(e)??[]).reduce((e,t)=>e+t.length,0)}async remove(e){for(let t of[...this.files.keys()])(t===e||t.startsWith(e.replace(/\/?$/,`/`)))&&(this.files.delete(t),this.touch(t))}async list(e){return Promise.all([...this.files.keys()].filter(t=>t.startsWith(e)).map(async e=>({path:e,bytes:await this.size(e)})))}},fT=class{rootP;root(){return this.rootP??=navigator.storage.getDirectory()}async dir(e,t){let n=await this.root();for(let r of e)n=await n.getDirectoryHandle(r,{create:t});return n}async file(e,t=!1){let n=e.split(`/`).filter(Boolean),r=n.pop();try{return await(await this.dir(n,t)).getFileHandle(r,{create:t})}catch(t){throw t instanceof DOMException&&(t.name===`NotFoundError`||t.name===`TypeMismatchError`)?lT(e):t}}async has(e){return this.file(e).then(()=>!0,()=>!1)}async read(e){return(await this.file(e)).getFile()}async size(e){return(await this.read(e)).size}async write(e,t,n=!1){let r=await(await this.file(e,!0)).createSyncAccessHandle();try{n||r.truncate(0);let e=r.getSize();for await(let n of t)e+=r.write(n,{at:e});r.flush()}catch(e){throw uT(e)?new A(`STORAGE_QUOTA`,`storage quota exceeded`,String(e),!0):e}finally{r.close()}}async remove(e){let t=e.split(`/`).filter(Boolean),n=t.pop();try{await(await this.dir(t,!1)).removeEntry(n,{recursive:!0})}catch{}}async list(e){let t=[],n=async(r,i)=>{for await(let[a,o]of r.entries()){let r=i+a;o.kind===`directory`?await n(o,r+`/`):r.startsWith(e)&&t.push({path:r,bytes:(await o.getFile()).size})}},r=e.split(`/`).filter(Boolean),i=e.endsWith(`/`)?r:r.slice(0,-1);try{await n(await this.dir(i,!1),i.length?i.join(`/`)+`/`:``)}catch{}return t}}}));de(),pT();let mT={contentvec:`ContentVec (HuBERT)`,rmvpe:`RMVPE`,"uvr-hp-vocal":`UVR VR (vocal)`},hT=Object.values([])[0];async function gT(e,t=fetch){if(hT)return $w(hT);let n;try{let r=await t(new URL(`registry.json`,e).href);if(!r.ok)throw Error(`HTTP ${r.status}`);n=await r.json()}catch(e){throw new A(`NET_DOWNLOAD`,`cannot load model registry`,String(e),!0)}return $w(n)}var _T=class e{reg;store;baseUrl;f;constructor(e,t,n,r=fetch){this.reg=e,this.store=t,this.baseUrl=n,this.f=r}local=e=>`public/${this.reg.revision}/${e}`;static MARK=`.verified`;mark=t=>this.store.write(this.local(t)+e.MARK,[new TextEncoder().encode(this.meta(t).sha256)]);async marked(t){let n=this.local(t)+e.MARK;return await this.store.has(n)&&await(await this.store.read(n)).text()===this.meta(t).sha256}files(e){let t=this.reg.models[e];if(t)return[t.graph,t.manifest,t.weights,...t.params?[t.params]:[]];let n=Object.values(this.reg.rvcTemplates).find(t=>t.id===e);if(n)return[n.graph,n.manifest];throw new A(`INTERNAL`,`unknown model ${e}`)}label(e){return mT[e]??`RVC template ${e}`}ids(){return[...Object.keys(this.reg.models),...Object.values(this.reg.rvcTemplates).map(e=>e.id)]}async verify(t){let n=`verified`;for(let r of this.files(t))if(!await this.isCached(r))n===`verified`&&(n=`incomplete`);else try{await sT(this.store,this.local(r),this.meta(r).sha256),await this.mark(r)}catch{n=`corrupt`,await this.store.remove(this.local(r)+e.MARK)}return n}async importFile(e,t){let n=t.replace(/\\/g,`/`),r=Object.keys(this.reg.files).filter(e=>n===e||n.endsWith(`/`+e)||e.endsWith(`/`+n));if(r.length!==1)return{status:`unknown`};let i=r[0],a=this.meta(i);return e.size!==a.bytes||await oT(e)!==a.sha256?{path:i,status:`mismatch`}:(await this.store.write(this.local(i),iT(e)),await this.mark(i),{path:i,status:`imported`})}templateFor(e){return this.reg.rvcTemplates[e]}meta(e){let t=this.reg.files[e];if(!t)throw new A(`INTERNAL`,`registry has no entry for ${e}`);return t}async isCached(e){let t=this.store;return await t.has(this.local(e))&&await t.size(this.local(e))===this.meta(e).bytes}async plan(e){return Promise.all(e.map(async e=>{let t=this.files(e),n=(await Promise.all(t.map(e=>this.isCached(e)))).every(Boolean),r=t.reduce((e,t)=>e+this.meta(t).bytes,0);return{id:e,label:this.label(e),bytes:r,cached:n}}))}async download(t,n){await this.store.remove(this.local(t)+e.MARK),await cT(this.store,new URL(t,this.baseUrl).href,this.local(t),this.meta(t),{...n,fetch:this.f}),await this.mark(t)}async blob(e){if(!await this.isCached(e))throw new A(`MODELS_MISSING`,`${e} is not downloaded`,e,!0);if(await this.marked(e))return this.store.read(this.local(e));let t=await sT(this.store,this.local(e),this.meta(e).sha256);return await this.mark(e),t}async open(e){let t=this.reg.models[e],n=t?void 0:Object.values(this.reg.rvcTemplates).find(t=>t.id===e),r=t?.graph??n?.graph,i=t?.manifest??n?.manifest;if(!r||!i)throw new A(`INTERNAL`,`unknown model ${e}`);let a=new Uint8Array(await(await this.blob(r)).arrayBuffer()),o=JSON.parse(await(await this.blob(i)).text());return eT(o),{graph:a,manifest:o,pth:t?await Ww(await this.blob(t.weights)).catch(t=>{throw new A(`CACHE_INTEGRITY`,`bad weights for ${e}`,String(t),!0)}):void 0,params:t?.params?JSON.parse(await(await this.blob(t.params)).text()):void 0}}async pruneOldRevisions(){for(let e of await this.store.list(`public/`)){let t=e.path.split(`/`)[1];t!==this.reg.revision&&await this.store.remove(`public/${t}`)}}};let vT=e=>`public/${e}/`,yT=e=>/^[0-9a-f]{16}$/.test(e),bT=e=>`my-models/${e}`,xT=(e,t)=>`${bT(e)}/${t===`info`?`info.json`:`model.${t}`}`,ST=e=>e.startsWith(`my-models/`)?e.split(`/`)[1]:void 0,CT=`recent`,wT=e=>/^[0-9a-z]{6,12}-[0-9a-z]{4}$/.test(e),TT=e=>`${CT}/${e}`,ET=(e,t)=>`${TT(e)}/${t===`job`?`job.json`:`${t}.wav`}`;de(),pT();function DT(e){if(e.v===1)return e;if(e.v===void 0){let{savedAt:t,lastUsed:n,...r}=e;return{v:1,savedAt:t??0,lastUsed:n??t??0,info:r}}throw new A(`CACHE_INTEGRITY`,`my-model info.json version ${e.v} is newer than this app`)}let OT=e=>({...e.info,savedAt:e.savedAt,lastUsed:e.lastUsed,memo:e.memo??``}),kT=async e=>(await oT(e)).slice(0,16);var AT=class{store;constructor(e){this.store=e}check(e){if(!yT(e))throw new A(`NOT_FOUND`,`unknown my-model ${e}`)}async readFile(e){this.check(e);let t=xT(e,`info`);if(!await this.store().has(t))throw new A(`NOT_FOUND`,`unknown my-model ${e}`);try{return DT(JSON.parse(await(await this.store().read(t)).text()))}catch(t){throw t instanceof A?t:new A(`CACHE_INTEGRITY`,`broken info.json for my-model ${e}`,String(t),!0)}}writeFile(e){return this.store().write(xT(e.info.id,`info`),[new TextEncoder().encode(JSON.stringify(e))])}async put(e,t,n){let r=this.store();n&&await r.has(e)&&await r.size(e)===t.size||await r.write(e,iT(t))}async save(e,t){let n=e.info.id;this.check(n);let r=await this.readFile(n).catch(()=>void 0);await this.put(xT(n,e.info.source),e.file,!0),t?await this.put(xT(n,`index`),t.file,r?.info.index?.id===t.info.id):await this.store().remove(xT(n,`index`));let i=Date.now();await this.writeFile({v:1,savedAt:r?.savedAt??i,lastUsed:i,memo:r?.memo,info:{...e.info,indexId:t?.info.id,index:t?.info}})}async list(){let e=[];for(let t of await this.store().list(`my-models/`))if(t.path.endsWith(`/info.json`))try{e.push(OT(await this.readFile(ST(t.path))))}catch{}return e.sort((e,t)=>t.lastUsed-e.lastUsed)}async get(e){return OT(await this.readFile(e))}async files(e){let t=await this.readFile(e),n=this.store(),r=xT(e,t.info.source);if(!await n.has(r))throw new A(`CACHE_INTEGRITY`,`my-model ${e} has no model file`,r,!0);let i=xT(e,`index`);return{saved:OT(t),model:await n.read(r),index:await n.has(i)?await n.read(i):void 0}}async touch(e,t){let n=await this.readFile(e);await this.writeFile({...n,lastUsed:Date.now(),info:{...t,name:n.info.name}})}async rename(e,t){let n=await this.readFile(e),r=t.trim()||n.info.name;return await this.writeFile({...n,info:{...n.info,name:r}}),r}async setMemo(e,t){let n=await this.readFile(e),r=t.trim().slice(0,500);return await this.writeFile({...n,memo:r}),r}async remove(e){this.check(e),await this.store().remove(bT(e))}async verify(e){let t;try{t=await this.files(e)}catch{return`incomplete`}return await kT(t.model)===e?t.saved.indexId&&(!t.index||await kT(t.index)!==t.saved.indexId)?t.index?`corrupt`:`incomplete`:`verified`:`corrupt`}async sizes(){let e=/* @__PURE__ */ new Map;for(let t of await this.store().list(`my-models/`)){let n=ST(t.path);e.set(n,(e.get(n)??0)+t.bytes)}let t=[];for(let[n,r]of e){let e=await this.get(n).catch(()=>void 0),i=this.store(),a=!!e&&await i.has(xT(n,e.source))&&(!e.indexId||await i.has(xT(n,`index`)));t.push({id:n,name:e?.name??n,bytes:r,complete:a})}return t}};let jT=65536;function MT(e,t,n){let r=n*e*2,i=/* @__PURE__ */ new Uint8Array(44),a=new DataView(i.buffer),o=(e,t)=>{for(let n=0;n<t.length;n++)i[e+n]=t.charCodeAt(n)};return o(0,`RIFF`),a.setUint32(4,36+r,!0),o(8,`WAVE`),o(12,`fmt `),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,e,!0),a.setUint32(24,t,!0),a.setUint32(28,t*e*2,!0),a.setUint16(32,e*2,!0),a.setUint16(34,16,!0),o(36,`data`),a.setUint32(40,r,!0),i}function*NT(e,t,n=1){let r=e.length,i=e[0].length;yield MT(r,t,i);for(let t=0;t<i;t+=jT){let a=Math.min(jT,i-t),o=new Int16Array(a*r);for(let i=0;i<a;i++)for(let a=0;a<r;a++)o[i*r+a]=Math.max(-32768,Math.min(32767,Math.round(e[a][t+i]*n*32767)));yield new Uint8Array(o.buffer)}}let PT=(e,t)=>44+e*t*2;async function FT(e,t=1){let n=await e.arrayBuffer(),r=new DataView(n);if(n.byteLength<44||r.getUint32(0,!1)!==1380533830||r.getUint16(34,!0)!==16)throw Error(`not a 16-bit wav`);let i=r.getUint16(22,!0),a=r.getUint32(24,!0),o=Math.floor(Math.min(r.getUint32(40,!0),n.byteLength-44)/(2*i)),s=new Int16Array(n,44,o*i),c=1/(32767*t),l=Array.from({length:i},()=>new Float32Array(o));for(let e=0;e<o;e++)for(let t=0;t<i;t++)l[t][e]=s[e*i+t]*c;return{sr:a,channels:l}}de();let IT=e=>{let t=0;for(let n of e)for(let e=0;e<n.length;e++){let r=Math.abs(n[e]);r>t&&(t=r)}return t>1?.999/t:1};function LT(e){if(e.v===1)return e;throw new A(`CACHE_INTEGRITY`,`recent job version ${e.v} is newer than this app`)}var RT=class{store;estimate;saving=/* @__PURE__ */ new Set;constructor(e,t=async()=>navigator.storage?.estimate?.()){this.store=e,this.estimate=t}check(e){if(!wT(e))throw new A(`NOT_FOUND`,`unknown recent job ${e}`)}async read(e){this.check(e);let t=ET(e,`job`);if(!await this.store().has(t))throw new A(`NOT_FOUND`,`unknown recent job ${e}`);try{return LT(JSON.parse(await(await this.store().read(t)).text()))}catch(t){throw t instanceof A?t:new A(`CACHE_INTEGRITY`,`broken job.json for recent job ${e}`,String(t),!0)}}write(e){return this.store().write(ET(e.id,`job`),[new TextEncoder().encode(JSON.stringify(e))])}async jobs(){let e=new Set((await this.store().list(`recent/`)).map(e=>e.path.split(`/`)[1])),t=[];for(let n of e){if(this.saving.has(n))continue;let e=wT(n)?await this.read(n).catch(()=>void 0):void 0;e?t.push(e):await this.store().remove(TT(n))}return t.sort((e,t)=>t.createdAt-e.createdAt)}async save(e,t){let n=[[`converted`,[t.converted.data],t.converted.sr]];t.vocals&&n.push([`vocals`,[t.vocals.l,t.vocals.r],t.vocals.sr]),t.instrumental&&n.push([`inst`,[t.instrumental.l,t.instrumental.r],t.instrumental.sr]);let r=n.reduce((e,[,t])=>e+PT(t.length,t[0].length),0),i=async()=>{let e=await this.estimate().catch(()=>void 0);return e?.quota?e.quota-(e.usage??0):1/0};if(await i()<r*1.1){let e=(await this.jobs()).at(-1);if(e&&await this.remove(e.id),await i()<r*1.1)return{skipped:`quota`}}let a=Date.now(),o=`${a.toString(36)}-${Math.floor(Math.random()*36**4).toString(36).padStart(4,`0`)}`,s={...e,v:1,id:o,createdAt:a,files:{}};this.saving.add(o);try{for(let[e,t,r]of n){let n=IT(t);await this.store().write(ET(o,e),NT(t,r,n)),s.files[e]={file:`${e}.wav`,sr:r,channels:t.length,frames:t[0].length,scale:n,bytes:PT(t.length,t[0].length)}}await this.write(s)}catch(e){if(await this.store().remove(TT(o)).catch(()=>{}),e instanceof A&&e.code===`STORAGE_QUOTA`)return{skipped:`quota`};throw e}finally{this.saving.delete(o)}for(let e of(await this.jobs()).slice(3))await this.remove(e.id);return{id:o}}async list(){return(await this.jobs()).map(e=>({id:e.id,createdAt:e.createdAt,songName:e.song.name,modelName:e.model.name,mode:e.mode,f0UpKey:e.convert.f0UpKey,range:e.song.range,bytes:Object.values(e.files).reduce((e,t)=>e+(t?.bytes??0),0)}))}async open(e){let t=await this.read(e),n=async n=>{let r=t.files[n];if(r)try{return await FT(await this.store().read(ET(e,n)),r.scale)}catch(t){throw t instanceof A?t:new A(`CACHE_INTEGRITY`,`broken ${n}.wav in recent job ${e}`,String(t),!0)}},r=e=>e&&{sr:e.sr,l:e.channels[0],r:e.channels[1]},i=await n(`converted`);if(!i)throw new A(`CACHE_INTEGRITY`,`recent job ${e} has no converted vocal`,void 0,!0);return{job:t,converted:{sr:i.sr,data:i.channels[0]},vocals:r(await n(`vocals`)),instrumental:r(await n(`inst`))}}async updateMix(e,t){await this.write({...await this.read(e),mix:t})}async remove(e){this.check(e),await this.store().remove(TT(e))}async clear(){await this.store().remove(CT)}async bytes(){return(await this.store().list(`recent/`)).reduce((e,t)=>e+t.bytes,0)}};de();var zT=class{cancelled=!1;reset(){this.cancelled=!1}cancel(){this.cancelled=!0}check(){if(this.cancelled)throw new A(`CANCELLED`,`cancelled by user`)}};function BT(e,t=100){let n,r=-1/0,i,a,o=t=>{a&&=(clearTimeout(a),void 0),i=void 0,n=t,r=performance.now(),e(t)};return e=>{if(!n||e.stage!==n.stage||e.phase!==n.phase||e.file!==n.file||e.item!==n.item||e.done>=e.total||e.reused||performance.now()-r>=t)return o(e);i=e,a??=setTimeout(()=>{a=void 0,i&&o(i)},t-(performance.now()-r))}}let VT=()=>new Promise(e=>setTimeout(e,0));function HT(e){let t=e>>>0,n=()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return{next:n,gaussian(e){let t=new Float32Array(e);for(let r=0;r<e;r+=2){let i=Math.sqrt(-2*Math.log(1-n())),a=2*Math.PI*n();t[r]=i*Math.cos(a),r+1<e&&(t[r+1]=i*Math.sin(a))}return t}}}let UT=e=>e===`v1`?256:768;async function WT(e,t,n){let r=n===`v1`?`feats256`:`feats768`,i=(await jw(t,{[t.inputNames[0]]:Nw(e,[1,e.length])}))[r];return{data:i.data,frames:Number(i.dims[1]),dim:UT(n)}}let GT=[.9699606451838447,-4.849803225919223,9.699606451838447,-9.699606451838447,4.849803225919223,-.9699606451838447],KT=[1,-4.939001819168364,9.757863526739543,-9.639544849413458,4.761506797356209,-.9408236532054606];function qT(e,t){let n=Math.max(t.length,e.length)-1,r=Array.from({length:n},(e,t)=>Array.from({length:n},(e,n)=>+(t===n)));for(let e=0;e<n;e++)r[e][0]+=t[e+1];for(let e=0;e+1<n;e++)--r[e][e+1];let i=Array.from({length:n},(n,r)=>(e[r+1]??0)-t[r+1]*e[0]);for(let e=0;e<n;e++){let t=e;for(let i=e+1;i<n;i++)Math.abs(r[i][e])>Math.abs(r[t][e])&&(t=i);[r[e],r[t]]=[r[t],r[e]],[i[e],i[t]]=[i[t],i[e]];for(let t=e+1;t<n;t++){let a=r[t][e]/r[e][e];for(let i=e;i<n;i++)r[t][i]-=a*r[e][i];i[t]-=a*i[e]}}let a=new Float64Array(n);for(let e=n-1;e>=0;e--){let t=i[e];for(let i=e+1;i<n;i++)t-=r[e][i]*a[i];a[e]=t/r[e][e]}return a}function JT(e,t,n,r){let i=r.length;for(let a=0;a<n.length;a++){let o=n[a],s=e[0]*o+r[0];for(let n=0;n<i-1;n++)r[n]=e[n+1]*o+r[n+1]-t[n+1]*s;r[i-1]=e[i]*o-t[i]*s,n[a]=s}}function YT(e,t,n){let r=e.map(e=>e/t[0]),i=t.map(e=>e/t[0]),a=n.length,o=3*Math.max(i.length,r.length);if(a<=o)throw Error(`filtfilt: input length ${a} must exceed padlen ${o}`);let s=new Float64Array(a+2*o);for(let e=0;e<o;e++)s[e]=2*n[0]-n[o-e];for(let e=0;e<a;e++)s[o+e]=n[e];for(let e=0;e<o;e++)s[o+a+e]=2*n[a-1]-n[a-2-e];let c=qT(r,i);return JT(r,i,s,c.map(e=>e*s[0])),s.reverse(),JT(r,i,s,c.map(e=>e*s[0])),s.reverse(),s.slice(o,o+a)}function XT(e,t){if(t===1)return 0;let n=2*(t-1);return e=(e%n+n)%n,e<t?e:n-e}function ZT(e,t,n){return e>=0&&e<t?e:n===`constant`?-1:XT(e,t)}function QT(e,t,n,r=`reflect`){let i=Math.floor(t/2),a=e.length,o=Math.max(0,1+Math.floor((a+2*i-t)/n)),s=new Float64Array(o);for(let c=0;c<o;c++){let o=c*n-i,l=0;for(let n=o;n<o+t;n++){let t=ZT(n,a,r);t>=0&&(l+=e[t]*e[t])}s[c]=Math.sqrt(l/t)}return s}function $T(e,t){let n=new Float64Array(t),r=e.length,i=r/t;for(let a=0;a<t;a++){let t=Math.max(0,(a+.5)*i-.5),o=Math.min(Math.floor(t),r-1),s=Math.min(o+1,r-1),c=t-o;n[a]=e[o]*(1-c)+e[s]*c}return n}function eE(e,t,n,r,i,a=`reflect`){let o=Math.floor(t/2),s=Math.floor(r/2),c=$T(QT(e,o*2,o,a),n.length),l=$T(QT(n,s*2,s,a),n.length);for(let e=0;e<n.length;e++)n[e]*=c[e]**(1-i)*Math.max(l[e],1e-6)**(i-1);return n}let tE=16e3,nE=30*tE,rE=2*tE;function iE(e,t,n=.03,r=1997.379408437619){let i=new Float64Array(t);for(let a=0;a<t;a++){let t=a*360,o=0,s=-1/0;for(let n=0;n<360;n++)e[t+n]>s&&(s=e[t+n],o=n);let c=0,l=0;for(let n=o-4;n<=o+4;n++){if(n<0||n>=360)continue;let i=e[t+n];c+=i*(20*n+r),l+=i}if(s<=n){i[a]=0;continue}let u=10*2**(c/(l+1e-7)/1200);i[a]=u===10?0:u}return i}async function aE(e,t,n,r={}){let i=Math.floor(e.length/160)+1,a=new Float64Array(i),o=Math.max(1,Math.ceil(e.length/nE)),s=t.outputNames.includes(`hidden`)?`hidden`:t.outputNames[0];for(let c=0;c<o;c++){n.throwIfCancelled();let l=c*nE,u=Math.min(e.length,l+nE),d=Math.max(0,l-rE),f=Math.min(e.length,u+rE),p=e.slice(d,f),m=(await jw(t,{[t.inputNames[0]]:Nw(p,[1,p.length])}))[s].data,h=iE(m,Math.floor(p.length/160)+1,r.threshold,r.centsOffset),g=l/160,_=c===o-1?i:u/160;for(let e=g;e<_;e++)a[e]=h[e-d/160];n.progress(c+1,o)}return a}let oE=e=>{let t=Math.round(e);return Math.abs(e%1)===.5&&t%2!=0?t-1:t};function sE(e,t){let n=1127*Math.log(1+50/700),r=1127*Math.log(1+1100/700),i=2**(t/12),a=new BigInt64Array(e.length),o=new Float32Array(e.length);for(let t=0;t<e.length;t++){let s=e[t]*i;o[t]=s;let c=1127*Math.log(1+s/700);c>0&&(c=(c-n)*254/(r-n)+1),c<=1&&(c=1),c>255&&(c=255),a[t]=BigInt(oE(c))}return{pitch:a,pitchf:o}}de();function cE(e,t,n,r,i){let a=0;for(let o=0;o<i;o++){let i=e[t+o]-n[r+o];a+=i*i}return a}function lE(e,t,n,r,i,a,o,s){let{d:c,nlist:l,nprobe:u,centroids:d,lists:f}=e;if(l===1)i[0]=0;else{for(let e=0;e<l;e++)r[e]=cE(t,n,d,e*c,c);for(let e=0;e<u;e++){let t=0;for(let e=1;e<l;e++)r[e]<r[t]&&(t=e);i[e]=t,r[t]=1/0}}a.fill(1/0),o.fill(-1);for(let e=0;e<u;e++){let r=f[i[e]],l=r.length/c;for(let u=0;u<l;u++){let l=cE(t,n,r,u*c,c);if(l>=a[7])continue;let d=7;for(;d>0&&a[d-1]>l;)a[d]=a[d-1],o[d]=o[d-1],s[d]=s[d-1],d--;a[d]=l,o[d]=i[e],s[d]=u}}}function uE(e){return{cd:new Float64Array(e.nlist),probe:new Int32Array(e.nprobe),dist:/* @__PURE__ */ new Float64Array(8),list:/* @__PURE__ */ new Int32Array(8),row:/* @__PURE__ */ new Int32Array(8)}}function dE(e,t){if(t.d!==e.dim)throw new A(`INDEX_DIM_MISMATCH`,`index dimension ${t.d}, features ${e.dim}`,void 0,!0);let n=t.d,r=e.data,i=new Float32Array(r.length),{cd:a,probe:o,dist:s,list:c,row:l}=uE(t);for(let u=0;u<e.frames;u++){let e=u*n;lE(t,r,e,a,o,s,c,l);let d=0;for(let e=0;e<8;e++)c[e]>=0&&(d+=1/Math.max(s[e],1e-30)**2);if(!(d>0)||!Number.isFinite(d))i.set(r.subarray(e,e+n),e);else for(let r=0;r<8;r++){if(c[r]<0)continue;let a=1/Math.max(s[r],1e-30)**2/d,o=t.lists[c[r]],u=l[r]*n;for(let t=0;t<n;t++)i[e+t]+=o[u+t]*a}}return i}function fE(e,t,n){let r=new Float32Array(e.data.length);for(let i=0;i<r.length;i++)r[i]=t[i]*n+(1-n)*e.data[i];return{...e,data:r}}let pE=16e3,mE={normal:[1,6,38,41],low:[1,5,30,32]};function hE(e,t){let n=new Float32Array(e.length+2*t);for(let r=0;r<n.length;r++)n[r]=e[XT(r-t,e.length)];return n}function gE(e){let t=0;for(let n=0;n<e.length;n++)t=Math.max(t,Math.abs(e[n]));let n=(t/.95>1?.95/t:1)==1?e:e.map(e=>e/(t/.95));return YT(GT,KT,n)}function _E(e,t){let[,n,r,i]=mE[t],a=pE*n,o=pE*r,s=pE*i,c=e.length;if(c+160<=s)return[];let l=new Float64Array(c);for(let t=0;t<c;t++){let n=0;for(let r=0;r<160;r++)n+=Math.abs(e[XT(t+r-80,c)]);l[t]=n}let u=[];for(let e=o;e<c;e+=o){let t=e-a,n=Math.min(c,e+a),r=t;for(let e=t;e<n;e++)l[e]<l[r]&&(r=e);u.push(r)}return u}function vE(e,t,n){let r=2*pE*mE[n][0],i=[],a=0,o;for(let e of t)o=Math.floor(e/160)*160,i.push({start:a,end:o+r+160,f0Start:a/160,f0End:Math.floor((o+r)/160)}),a=o;let s=o??0;return i.push({start:s,end:e,f0Start:s/160,f0End:1/0}),i}function yE(e,t){let n=gE(e),r=hE(n,pE*mE[t][0]);return{profile:t,audio:n,padded:r,chunks:vE(r.length,_E(n,t),t),feats:{},retrieved:/* @__PURE__ */ new Map}}function bE(e,t,n){let r=new Float32Array(n*t);for(let i=0;i<n;i++)r.set(e.subarray((i>>1)*t,((i>>1)+1)*t),i*t);return r}async function xE(e,t,n,r,i,a,o){let s=t.dim,c=n&&a.indexRate!==0?fE(t,n,a.indexRate):t,l=Math.min(Math.floor(e/160),2*t.frames),u=bE(c.data,s,l),d,f;if(r&&i.info.f0&&(d=r.pitch.slice(0,l),f=r.pitchf.slice(0,l),a.protect<.5)){let e=bE(t.data,s,l);for(let t=0;t<l;t++){let n=f[t]<1?a.protect:1;if(n!==1)for(let r=t*s;r<(t+1)*s;r++)u[r]=u[r]*n+e[r]*(1-n)}}return i.run({phone:u,frames:l,pitch:d,pitchf:f,sid:a.sid},o)}async function SE(e,t,n,r,i){let a=t.info.version,o=e.feats[a];if(!o)throw Error(`features not extracted`);let s=t.info.sr,c=s*mE[e.profile][0],l=t.info.f0&&e.f0Hz?sE(e.f0Hz.subarray(0,Math.floor(e.padded.length/160)),n.f0UpKey):void 0,u;if(i&&n.indexRate!==0){let t=`${i.id}:${a}`;if(u=e.retrieved.get(t),!u){u=[];for(let e of o)r.throwIfCancelled(),u.push(dE(e,i.index)),await VT();e.retrieved.set(t,u)}}let d=[];for(let i=0;i<e.chunks.length;i++){r.throwIfCancelled();let a=e.chunks[i],s=l&&{pitch:l.pitch.subarray(a.f0Start,Math.min(a.f0End,l.pitch.length)),pitchf:l.pitchf.subarray(a.f0Start,Math.min(a.f0End,l.pitchf.length))},f=await xE(a.end-a.start,o[i],u?.[i],s,t,n,r.rng);d.push(f.slice(c,f.length-c)),r.progress(i+1,e.chunks.length)}let f=new Float32Array(d.reduce((e,t)=>e+t.length,0)),p=0;for(let e of d)f.set(e,p),p+=e.length;n.rmsMixRate!==1&&(f=eE(e.audio,pE,f,s,n.rmsMixRate));let m=0;for(let e=0;e<f.length;e++)m=Math.max(m,Math.abs(f[e]));if(m/.99>1)for(let e=0;e<f.length;e++)f[e]/=m/.99;return{sr:s,data:f}}de();var CE=class{stages;sep;conv;constructor(e){this.stages=e}clear(){this.sep=this.conv=void 0}get stems(){return this.sep&&{vocals:this.sep.vocals,instrumental:this.sep.instrumental}}async run({spec:e,audio:t,stems:n,model:r,index:i,profile:a},o,s){let c=UT(r.version);if(i&&i.index.d!==c)throw new A(`INDEX_DIM_MISMATCH`,`index dimension ${i.index.d}, ${r.version} model needs ${c}`,void 0,!0);let l=[],u={},d=HT(e.convert.seed),f=e=>t=>({backend:t,rng:d,throwIfCancelled:()=>s.check(),progress:(n,r)=>o({stage:e,done:n,total:r,phase:`run`,backend:t})}),p=e=>{l.push(e),o({stage:e,done:1,total:1,reused:!0})},m=async(e,t)=>{o({stage:e,done:0,total:1,phase:`load`});let n=performance.now();try{return await t()}finally{u[e]=performance.now()-n}},h=e.range?`${e.range.start}-${e.range.end}`:`all`,g=t,_=`voice`,v;if(e.mode===`stems`){if(!n)throw new A(`NOT_FOUND`,`input ${e.inputId} has no stems (use setStemsInput)`);_=`stems|${e.inputId}|${h}`,this.sep?.key!==_&&(this.sep={key:_,...n}),o({stage:`separate`,done:1,total:1,skipped:!0}),v=this.stems,g=v.vocals}else if(e.mode===`song`){if(_=`${e.inputId}|${h}|${e.separate.modelId}|${e.separate.aggressiveness}`,this.sep?.key===_)p(`separate`);else{this.sep=void 0;let n=await m(`separate`,()=>this.stages.separate(t,e.separate.aggressiveness,f(`separate`)));this.sep={key:_,...n}}v=this.stems,g=v.vocals}let y=`${e.inputId}|${h}|${_}|${a}`;if(this.conv?.key!==y){let e=new Float32Array(g.l.length);for(let t=0;t<e.length;t++)e[t]=(g.l[t]+g.r[t])/2;this.conv={key:y,cache:yE(j(e,g.sr,16e3),a)}}let b=this.conv.cache;r.f0&&(b.f0Hz?p(`f0`):b.f0Hz=await m(`f0`,()=>this.stages.f0(b.padded,f(`f0`))));let x=r.version;if(b.feats[x])p(`features`);else{let e=b.chunks.map(e=>b.padded.subarray(e.start,e.end));b.feats[x]=await m(`features`,()=>this.stages.features(e,x,f(`features`)))}let S=await m(`convert`,async()=>{let t=await this.stages.net(r);try{return await SE(b,t,e.convert,f(`convert`)(t.backend),i)}finally{await t.release()}});return{vocals:v?.vocals,instrumental:v?.instrumental,converted:S,reused:l,timings:u}}};de();let wE=e=>new A(`INDEX_UNSUPPORTED`,e),TE=e=>e.charCodeAt(0)|e.charCodeAt(1)<<8|e.charCodeAt(2)<<16|e.charCodeAt(3)<<24;var EE=class{blob;pos=0;constructor(e){this.blob=e}async take(e){if(e<0||this.pos+e>this.blob.size)throw new A(`INDEX_UNSUPPORTED`,`truncated index file`);let t=await this.blob.slice(this.pos,this.pos+e).arrayBuffer();return this.pos+=e,t}async u8(){return new Uint8Array(await this.take(1))[0]}async i32(){return new DataView(await this.take(4)).getInt32(0,!0)}async u64(){return Number(new DataView(await this.take(8)).getBigUint64(0,!0))}skip(e){this.pos+=e}};async function DE(e){let t=await e.i32(),n=await e.u64();e.skip(16),await e.u8();let r=await e.i32();if(r!==1)throw wE(`metric ${r} (only L2 is supported)`);if(t!==256&&t!==768)throw new A(`INDEX_DIM_MISMATCH`,`index dimension ${t}`);return{d:t,ntotal:n}}async function OE(e){let{d:t,ntotal:n}=await DE(e),r=await e.u64(),i=r===n*t?r:r/4;if(i!==n*t)throw wE(`flat index size mismatch`);return{d:t,ntotal:n,data:new Float32Array(await e.take(i*4))}}function kE(e,t){if(t<=e)return()=>!0;let n=2654435769,r=e/t;return()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0)/4294967296<r)}function AE(e,t,n,r){let i=e.length/n,a=new Uint8Array(i),o=0;for(let e=0;e<i;e++)(a[e]=+!!r())&&o++;let s=new Float32Array(o*n),c=new Int32Array(o);for(let r=0,o=0;r<i;r++)a[r]&&(s.set(e.subarray(r*n,r*n+n),o*n),c[o++]=t[r]);return[s,c]}let jE=e=>Int32Array.from({length:e},(e,t)=>t);async function ME(e,t=2e5){let n=new EE(e);if(e.size<4)throw wE(`not a faiss index`);let r=await n.i32();if(r===TE(`IxF2`)){let e=await OE(n);if(e.ntotal===0)throw new A(`INDEX_EMPTY`,`index has no vectors (trained_*.index?)`);let[r,i]=e.ntotal>t?AE(e.data,jE(e.ntotal),e.d,kE(t,e.ntotal)):[e.data,jE(e.ntotal)];return{d:e.d,nlist:1,nprobe:1,centroids:/* @__PURE__ */ new Float32Array,lists:[r],ids:[i],nVectors:i.length,ntotal:e.ntotal}}if(r!==TE(`IwFl`))throw wE(`unsupported faiss index type 0x`+(r>>>0).toString(16));let{d:i,ntotal:a}=await DE(n),o=await n.u64(),s=await n.u64();if(a===0)throw new A(`INDEX_EMPTY`,`index has no vectors (trained_*.index?)`);if(o<1||o>a)throw wE(`nlist ${o} for ${a} vectors`);if(await n.i32()!==TE(`IxF2`))throw wE(`IVF quantizer is not IndexFlatL2`);let c=await OE(n);if(c.ntotal!==o||c.d!==i)throw wE(`quantizer shape mismatch`);let l=await n.u8();if(n.skip(await n.u64()*8),l===2&&n.skip(await n.u64()*16),await n.i32()!==TE(`ilar`))throw wE(`inverted lists are not "ilar"`);let u=await n.u64(),d=await n.u64();if(u!==o||d!==i*4)throw wE(`inverted list shape mismatch`);let f=Array(o).fill(0),p=await n.i32(),m=await n.u64(),h=new BigUint64Array(await n.take(m*8));if(p===TE(`full`)){if(m!==o)throw wE(`bad list sizes`);h.forEach((e,t)=>f[t]=Number(e))}else if(p===TE(`sprs`))for(let e=0;e+1<h.length;e+=2){let t=Number(h[e]);if(t>=o)throw wE(`list number out of range`);f[t]=Number(h[e+1])}else throw wE(`unknown list size encoding`);if(f.reduce((e,t)=>e+t,0)!==a)throw wE(`list sizes do not add up to ntotal`);let g=kE(t,a),_=[],v=[],y=0;for(let e=0;e<o;e++){let r=f[e];if(r===0){_.push(/* @__PURE__ */ new Float32Array),v.push(/* @__PURE__ */ new Int32Array);continue}let o=new Float32Array(await n.take(r*d)),s=new BigInt64Array(await n.take(r*8)),c=Int32Array.from(s,Number),[l,u]=a>t?AE(o,c,i,g):[o,c];y+=u.length,_.push(l),v.push(u)}return{d:i,nlist:o,nprobe:Math.max(1,Math.min(s,o)),centroids:c.data,lists:_,ids:v,nVectors:y,ntotal:a}}var NE=Uint8Array,PE=Uint16Array,FE=Int32Array,IE=new NE([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),LE=new NE([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),RE=new NE([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),zE=function(e,t){for(var n=new PE(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new FE(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},BE=zE(IE,2),VE=BE.b,HE=BE.r;VE[28]=258,HE[258]=28;var UE=zE(LE,0),WE=UE.b;UE.r;for(var GE=new PE(32768),KE=0;KE<32768;++KE){var qE=(KE&43690)>>1|(KE&21845)<<1;qE=(qE&52428)>>2|(qE&13107)<<2,qE=(qE&61680)>>4|(qE&3855)<<4,GE[KE]=((qE&65280)>>8|(qE&255)<<8)>>1}for(var JE=(function(e,t,n){for(var r=e.length,i=0,a=new PE(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new PE(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new PE(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[GE[d]>>c]=l}else for(s=new PE(r),i=0;i<r;++i)e[i]&&(s[i]=GE[o[e[i]-1]++]>>15-e[i]);return s}),YE=new NE(288),KE=0;KE<144;++KE)YE[KE]=8;for(var KE=144;KE<256;++KE)YE[KE]=9;for(var KE=256;KE<280;++KE)YE[KE]=7;for(var KE=280;KE<288;++KE)YE[KE]=8;for(var XE=new NE(32),KE=0;KE<32;++KE)XE[KE]=5;var ZE=/*#__PURE__*/ JE(YE,9,1),QE=/*#__PURE__*/ JE(XE,5,1),$E=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},eD=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},tD=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},nD=function(e){return(e+7)/8|0},rD=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new NE(e.subarray(t,n))},iD=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],aD=function(e,t,n){var r=Error(t||iD[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,aD),!n)throw r;return r},oD=function(e,t,n,r){var i=e.length,a=r?r.length:0;if(!i||t.f&&!t.l)return n||new NE(0);var o=!n,s=o||t.i!=2,c=t.i;o&&(n=new NE(i*3));var l=function(e){var t=n.length;if(e>t){var r=new NE(Math.max(t*2,e));r.set(n),n=r}},u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n,_=i*8;do{if(!p){u=eD(e,d,1);var v=eD(e,d+1,3);if(d+=3,!v){var y=nD(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&aD(0);break}s&&l(f+b),n.set(e.subarray(y,x),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=ZE,m=QE,h=9,g=5;else if(v==2){var S=eD(e,d,31)+257,C=eD(e,d+10,15)+4,w=S+eD(e,d+5,31)+1;d+=14;for(var T=new NE(w),E=new NE(19),D=0;D<C;++D)E[RE[D]]=eD(e,d+D*3,7);d+=C*3;for(var ee=$E(E),te=(1<<ee)-1,O=JE(E,ee,1),D=0;D<w;){var k=O[eD(e,d,te)];d+=k&15;var y=k>>4;if(y<16)T[D++]=y;else{var ne=0,re=0;for(y==16?(re=3+eD(e,d,3),d+=2,ne=T[D-1]):y==17?(re=3+eD(e,d,7),d+=3):y==18&&(re=11+eD(e,d,127),d+=7);re--;)T[D++]=ne}}var ie=T.subarray(0,S),ae=T.subarray(S);h=$E(ie),g=$E(ae),p=JE(ie,h,1),m=JE(ae,g,1)}else aD(1);if(d>_){c&&aD(0);break}}s&&l(f+131072);for(var oe=(1<<h)-1,se=(1<<g)-1,ce=d;;ce=d){var ne=p[tD(e,d)&oe],le=ne>>4;if(d+=ne&15,d>_){c&&aD(0);break}if(ne||aD(2),le<256)n[f++]=le;else if(le==256){ce=d,p=null;break}else{var A=le-254;if(le>264){var D=le-257,ue=IE[D];A=eD(e,d,(1<<ue)-1)+VE[D],d+=ue}var de=m[tD(e,d)&se],fe=de>>4;de||aD(3),d+=de&15;var ae=WE[fe];if(fe>3){var ue=LE[fe];ae+=tD(e,d)&(1<<ue)-1,d+=ue}if(d>_){c&&aD(0);break}s&&l(f+131072);var pe=f+A;if(f<ae){var me=a-ae,he=Math.min(ae,pe);for(me+f<0&&aD(3);f<he;++f)n[f]=r[me+f]}for(;f<pe;++f)n[f]=n[f-ae]}}t.l=p,t.p=ce,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u);return f!=n.length&&o?rD(n,0,f):n.subarray(0,f)},sD=/*#__PURE__*/ new NE(0),cD=function(e,t){return e[t]|e[t+1]<<8},lD=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},uD=function(e,t){return lD(e,t)+lD(e,t+4)*4294967296};function dD(e,t){return oD(e,{i:2},t&&t.out,t&&t.dictionary)}var fD=typeof TextDecoder<`u`&&/*#__PURE__*/ new TextDecoder;try{fD.decode(sD,{stream:!0})}catch{}var pD=function(e){for(var t=``,n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:rD(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function mD(e,t){if(t){for(var n=``,r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}if(fD)return fD.decode(e);var i=pD(e),a=i.s,n=i.r;return n.length&&aD(8),a}var hD=function(e,t){return t+30+cD(e,t+26)+cD(e,t+28)},gD=function(e,t,n){var r=cD(e,t+28),i=cD(e,t+30),a=mD(e.subarray(t+46,t+46+r),!(cD(e,t+8)&2048)),o=t+46+r,s=_D(e,o,i,n,lD(e,t+20),lD(e,t+24),lD(e,t+42)),c=s[0],l=s[1],u=s[2];return[cD(e,t+10),c,l,a,o+i+cD(e,t+32),u]},_D=function(e,t,n,r,i,a,o){var s=i==4294967295,c=a==4294967295,l=o==4294967295,u=t+n,d=s+c+l;if(r&&d){for(;t+4<u;t+=4+cD(e,t+2))if(cD(e,t)==1)return[s?uD(e,t+4+8*c):i,c?uD(e,t+4):a,l?uD(e,t+4+8*(c+s)):o,1];r<2&&aD(13)}return[i,a,o,0]};function vD(e,t){for(var n={},r=e.length-22;lD(e,r)!=101010256;--r)(!r||e.length-r>65558)&&aD(13);var i=cD(e,r+8);if(!i)return{};var a=lD(e,r+16),o=lD(e,r-20)==117853008;if(o){var s=lD(e,r-12);o=lD(e,s)==101075792,o&&(i=lD(e,s+32),a=lD(e,s+48))}for(var c=t&&t.filter,l=0;l<i;++l){var u=gD(e,a,o),d=u[0],f=u[1],p=u[2],m=u[3],h=u[4],g=u[5],_=hD(e,g);a=h,(!c||c({name:m,size:f,originalSize:p,compression:d}))&&(d?d==8?n[m]=dD(e.subarray(_,_+f),{out:new NE(p)}):aD(14,`unknown compression type `+d):n[m]=rD(e,_,_+f))}return n}de();let yD=e=>e.split(`/`).pop()??e;function bD(e){let t=e.filter(e=>!e.name.startsWith(`__MACOSX/`)&&!yD(e.name).startsWith(`.`)),n=t.filter(e=>/\.(pth|onnx)$/i.test(e.name)&&!/^(G|D)_\d+\.pth$/i.test(yD(e.name))),r=t.filter(e=>/\.index$/i.test(e.name)),i=n.sort((e,t)=>t.size-e.size)[0],a=r.find(e=>/^added_/i.test(yD(e.name)))??r.find(e=>!/^trained_/i.test(yD(e.name)))??r[0];return{model:i?.name,index:a?.name}}async function xD(e){let t=new Uint8Array(await e.arrayBuffer()),n=[];try{vD(t,{filter:e=>(n.push({name:e.name,size:e.originalSize,packed:e.size}),!1)})}catch(e){throw new A(`ZIP_NO_MODEL`,`cannot read zip`,String(e))}let r=bD(n);if(!r.model)throw new A(`ZIP_NO_MODEL`,`zip contains no .pth or .onnx model`);let i=new Set([r.model,r.index].filter(Boolean));for(let e of n)if(i.has(e.name)&&(e.size>1073741824||e.size>Math.max(e.packed,1)*50))throw new A(`ZIP_NO_MODEL`,`zip entry ${e.name} is too large (${e.size} bytes)`,e.name);let a;try{a=vD(t,{filter:e=>i.has(e.name)})}catch(e){throw new A(`ZIP_NO_MODEL`,`cannot extract zip`,String(e))}let o=e=>new File([a[e]],yD(e));return{model:o(r.model),index:r.index?o(r.index):void 0}}function SD(e,t){let n=0,r=1;for(;;){if(t>=e.length)throw Error(`truncated varint`);let i=e[t++];if(n+=(i&127)*r,!(i&128))return[n,t];r*=128}}function*CD(e,t=0,n=e.length){let r=t;for(;r<n;){let t;[t,r]=SD(e,r);let n=Math.floor(t/8),i=t&7;if(i===0){let t;[t,r]=SD(e,r),yield{f:n,wt:i,v:t,s:0,e:0}}else if(i===1)r+=8;else if(i===5)r+=4;else if(i===2){let t;[t,r]=SD(e,r),yield{f:n,wt:i,v:0,s:r,e:r+t},r+=t}else throw Error(`unsupported wire type `+i)}}let wD=(e,t,n)=>[...CD(e,t.s,t.e)].filter(e=>e.f===n),TD=new TextDecoder,ED=(e,t)=>t?TD.decode(e.subarray(t.s,t.e)):``;function DD(e){let t={},n=[],r=[],i=t=>{let n=wD(e,t,2).flatMap(t=>wD(e,t,1))[0],r=n?wD(e,n,1)[0]:void 0,i=n?wD(e,n,2).flatMap(t=>wD(e,t,1)).map(t=>{let[n]=[...CD(e,t.s,t.e)];return n?.f===1?n.v:n?.f===2?ED(e,n):`?`}):[];return{name:ED(e,wD(e,t,1)[0]),elemType:r?.v??0,dims:i}};for(let a of CD(e))if(a.f===14&&a.wt===2&&(t[ED(e,wD(e,a,1)[0])]=ED(e,wD(e,a,2)[0])),a.f===7&&a.wt===2){let t=new Set(wD(e,a,5).map(t=>ED(e,wD(e,t,8)[0])));for(let r of wD(e,a,11)){let e=i(r);t.has(e.name)||n.push(e)}for(let t of wD(e,a,12))r.push(i(t))}return{metadata:t,inputs:n,outputs:r}}de();let OD=[32e3,4e4,48e3];function kD(e,t,n){let r=e=>typeof e==`number`?Math.trunc(e):e,i=e=>Array.isArray(e)?e.map(i):r(e),a=[e,t,n[2],n[3],n[4],n[5],n[6],n[7],String(n[9]),n[10],n[11],n[12],n[13],n[14],n[16],n[17]].map(i);return JSON.stringify(a)}let AD=e=>typeof e==`string`?e:void 0;async function jD(e){let t=await Ww(e),n=t.root;if(!(n instanceof Map))throw new A(`PTH_CORRUPT`,`checkpoint root is not a dict`);if(!n.has(`weight`))throw n.has(`model`)||n.has(`optimizer`)||n.has(`iteration`)?new A(`PTH_TRAINING_CKPT`,`training checkpoint (G_/D_*.pth), not an inference model`):new A(`PTH_UNSUPPORTED_ARCH`,`no "weight" dict: not an RVC inference model`);let r=AD(n.get(`vocoder`));if(r&&r!==`HiFi-GAN`)throw new A(`PTH_UNSUPPORTED_VOCODER`,`vocoder ${r}`,r);let i=AD(n.get(`embedder_model`));if(i&&![`contentvec`,`hubert_base`].includes(i))throw new A(`PTH_UNSUPPORTED_EMBEDDER`,`embedder ${i}`,i);let a=n.get(`weight`),o=n.get(`config`);if(!(a instanceof Map)||!Array.isArray(o)||o.length<18)throw new A(`PTH_CORRUPT`,`missing weight/config`);let s=/* @__PURE__ */ new Map;for(let[e,t]of a)Hw(t)&&s.set(String(e),t);let c=s.get(`emb_g.weight`);if(!c)throw new A(`PTH_UNSUPPORTED_ARCH`,`emb_g.weight missing`);if(c.shape.length!==2||c.shape[0]<1||c.shape[1]<1)throw new A(`PTH_CORRUPT`,`emb_g shape ${c.shape}`);let l=AD(n.get(`version`))??`v1`;if(l!==`v1`&&l!==`v2`)throw new A(`PTH_UNSUPPORTED_ARCH`,`version ${String(l)}`);let u=n.has(`f0`)?n.get(`f0`):1,d=+(u===!0||u===1),f=Number(o[o.length-1]);if(!OD.includes(f))throw new A(`PTH_UNSUPPORTED_ARCH`,`sample rate ${f}`);let p=Number.parseInt(String(n.get(`info`)??``).replace(/epoch$/,``),10);return{pth:t,weights:s,version:l,f0:d===1,sr:f,nSpk:c.shape[0],signature:kD(l,d,o),meta:{epoch:Number.isFinite(p)?p:typeof n.get(`epoch`)==`number`?n.get(`epoch`):void 0,vocoder:r,embedder:i,author:AD(n.get(`author`))}}}de();function MD(e,t,n){let r=new Float32Array(e.length*t),i=0;for(let a=0;a<e.length;a++){let o=e[a]/n%1;for(let e=0;e<t;e++)i=(i+o)%1,r[a*t+e]=i}return r}function ND(e,t){if(e<=t)return[{s:0,e,a:0,b:e}];let n=Math.ceil(e/(t-200)),r=Math.ceil(e/n),i=Math.floor((t-r)/2),a=[];for(let n=0;n<e;n+=r){let o=Math.min(e,n+r),s=Math.min(Math.max(0,n-i),e-t);a.push({s,e:s+t,a:n,b:o})}return a}async function PD(e,t,n,r){let i=ND(e,n);if(i.length===1)return r(0,e);let a=new Float32Array(e*t);for(let e of i)a.set((await r(e.s,e.e)).subarray((e.a-e.s)*t,(e.b-e.s)*t),e.a*t);return a}function FD(e,t,n,r,i){if(r===0&&i===n)return e;let a=i-r,o=new Float32Array(t*a);for(let s=0;s<t;s++)o.set(e.subarray(s*n+r,s*n+i),s*a);return o}async function ID(e,t,n,r,i){let a=t.weights.get(`emb_g.weight`),o=a.shape[1],s=n.manifest.inputs.find(e=>e.name===`g`);if(s&&typeof s.shape[1]==`number`&&s.shape[1]!==o)throw new A(`PTH_UNSUPPORTED_ARCH`,`speaker embedding ${o}, template expects ${s.shape[1]}`);let c=new Float32Array(Uw(a.shape));Kw(a.dtype,await t.pth.read(a),c);let{session:l,backend:u}=await tT({graph:n.graph,manifest:n.manifest,pth:t.pth,tensors:t.weights},r,`PTH_UNSUPPORTED_ARCH`),d=Qw(`template`,n.manifest.meta),f=d.upp,p=d.sr,m=n.manifest.inputs.some(e=>e.name===`phase`);return{info:e,backend:u,async run(t,n){let r=t.frames,a=UT(e.version);if(t.sid<0||t.sid>=e.nSpk)throw new A(`INTERNAL`,`speaker id ${t.sid} out of range`);let s=n.gaussian(192*r),d=e.f0?n.gaussian(r*f):void 0,h=e.f0&&m?MD(t.pitchf,f,p):void 0,g=new yt(`float32`,c.slice(t.sid*o,(t.sid+1)*o),[1,o,1]);return PD(r,f,i??(u===`webgpu`?3e3:1/0),async(n,i)=>{let o=i-n,c={phone:new yt(`float32`,t.phone.slice(n*a,i*a),[1,o,a]),phone_lengths:new yt(`int64`,BigInt64Array.of(BigInt(o)),[1]),g,rnd:new yt(`float32`,FD(s,192,r,n,i),[1,192,o])};return e.f0&&(c.pitch=new yt(`int64`,t.pitch.slice(n,i),[1,o]),c.pitchf=new yt(`float32`,t.pitchf.slice(n,i),[1,o]),c.noise=new yt(`float32`,d.slice(n*f,i*f),[1,o*f,1]),h&&(c.phase=new yt(`float32`,h.slice(n*f,i*f),[1,o*f,1]))),(await jw(l,c)).audio.data})},release:()=>Mw(l)}}function LD(e){let t=new Set(e.inputs.map(e=>e.name)),n=e.inputs.find(e=>e.name===`phone`),r=e.inputs.find(e=>e.name===`feats`),i,a=n;if(r&&t.has(`p_len`)&&t.has(`sid`))i=`vcclient`,a=r;else if(n&&t.has(`phone_lengths`))i=t.has(`ds`)&&t.has(`rnd`)?`webui`:t.has(`sid`)&&t.has(`rate`)?`applio`:void 0;else throw new A(`ONNX_UNRECOGNIZED`,`ONNX has no phone/phone_lengths or feats/p_len inputs`);if(!i||!a)throw new A(`ONNX_UNRECOGNIZED`,`unknown RVC ONNX input schema`,[...t].join(`,`));let o=i===`applio`?t.has(`pitch`)&&t.has(`nsff0`):t.has(`pitch`)&&t.has(`pitchf`);if(typeof a.dims[1]==`number`)throw new A(`ONNX_UNRECOGNIZED`,`fixed-length ONNX export (time axis is not dynamic)`,`${a.name} ${JSON.stringify(a.dims)}`);let s=a.dims[2],c={};for(let t of[`model_info`,`metadata`])if(e.metadata[t])try{c={...c,...JSON.parse(e.metadata[t])}}catch{}let l=s===256?`v1`:s===768?`v2`:c.embChannels===256||c.version===`v1`||c.version===`1`?`v1`:`v2`,u=Number(c.sr??c.sample_rate??c.samplingRate);return{schema:i,f0:o,version:l,sr:[32e3,4e4,48e3].includes(u)?u:void 0}}function RD(e){let t=new Uint16Array(e.length),n=/* @__PURE__ */ new Float32Array(1),r=new Uint32Array(n.buffer);for(let i=0;i<e.length;i++){n[0]=e[i];let a=r[0],o=a>>>16&32768,s=a>>>23&255,c=a&8388607;if(s===255){t[i]=o|31744|(c?512:0);continue}let l=s-127+15;if(l>=31){t[i]=o|31744;continue}if(l<=0){if(l<-10){t[i]=o;continue}let e=(c|8388608)>>>1-l+13;t[i]=o|e;continue}let u=o|l<<10|c>>>13,d=c&8191;(d>4096||d===4096&&u&1)&&u++,t[i]=u}return t}async function zD(e,t,n,r){let i=LD(n),{session:a,backend:o}=await Aw(t,void 0,r),s=new Set(n.inputs.filter(e=>e.elemType===10).map(e=>e.name)),c=(e,t,n)=>s.has(e)?new yt(`float16`,RD(t),n):new yt(`float32`,t,n),l=a.outputNames.includes(`audio`)?`audio`:a.outputNames[0];return{info:e,backend:o,async run(t,n){let r=t.frames,s=UT(e.version),u=i.schema===`webui`?n.gaussian(192*r):void 0;return PD(r,e.sr/100,o===`webgpu`?3e3:1/0,async(e,n)=>{let o=n-e,d=new yt(`int64`,BigInt64Array.of(BigInt(t.sid)),[1]),f=()=>new yt(`int64`,t.pitch.slice(e,n),[1,o]),p={};i.schema===`vcclient`?(p.feats=c(`feats`,t.phone.slice(e*s,n*s),[1,o,s]),p.p_len=new yt(`int64`,BigInt64Array.of(BigInt(o)),[1]),p.sid=d,i.f0&&(p.pitch=f(),p.pitchf=c(`pitchf`,t.pitchf.slice(e,n),[1,o]))):(p.phone=c(`phone`,t.phone.slice(e*s,n*s),[1,o,s]),p.phone_lengths=new yt(`int64`,BigInt64Array.of(BigInt(o)),[1]),i.schema===`webui`?(p.ds=d,p.rnd=c(`rnd`,FD(u,192,r,e,n),[1,192,o]),i.f0&&(p.pitch=f(),p.pitchf=c(`pitchf`,t.pitchf.slice(e,n),[1,o]))):(p.sid=d,p.rate=c(`rate`,Float32Array.of(1),[1]),i.f0&&(p.pitch=f(),p.nsff0=c(`nsff0`,t.pitchf.slice(e,n),[1,o]))));let m=(await jw(a,p))[l],h;if(m.type===`float16`){let e=m.data;h=new Float32Array(e.length),Kw(`float16`,new Uint8Array(e.buffer,e.byteOffset,e.byteLength),h)}else if(m.type===`int16`){let e=m.data;h=new Float32Array(e.length);for(let t=0;t<e.length;t++)h[t]=e[t]/32768;return h}else h=m.data;let g=0;for(let e=0;e<h.length;e++){let t=h[e];Number.isFinite(t)?Math.abs(t)>g&&(g=Math.abs(t)):h[e]=0}if(g>2.5){let e=new Float32Array(h.length);for(let t=0;t<h.length;t++)e[t]=Math.max(-1,Math.min(1,h[t]/32768));return e}return h})},release:()=>Mw(a)}}de();let BD=e=>e.replace(/\.[^.]+$/,``);var VD=class{templateFor;busy;models=/* @__PURE__ */ new Map;indexes=/* @__PURE__ */ new Map;constructor(e,t){this.templateFor=e,this.busy=t}model(e){let t=e?this.models.get(e):void 0;if(!t)throw new A(`NOT_FOUND`,`unknown model ${e}`);return t}index(e){let t=e?this.indexes.get(e):void 0;if(!t)throw new A(`NOT_FOUND`,`unknown index ${e}`);return t}loaded(e){return this.models.get(e)}loadedIndex(e){return this.indexes.get(e)}async loadIndex(e){let t=await ME(e),n=await kT(e),r={id:n,nVectors:t.nVectors,dim:t.d,nlist:t.nlist,nprobe:t.nprobe,downsampled:t.nVectors<t.ntotal?t.nVectors:void 0};return this.busy()||this.indexes.clear(),this.indexes.set(n,{info:r,index:t,file:e}),r}async loadModel(e,t,n={}){if(/\.zip$/i.test(t)){let t=await xD(e),n=await this.loadModel(t.model,t.model.name);return t.index&&await this.attach(n,t.index).catch(()=>{}),n}let r=await this.parse(e,t);return r.stored=n.stored,this.busy()||this.models.clear(),this.models.set(r.info.id,r),n.index&&await this.attach(r.info,n.index),r.info}async parse(e,t){let n=await kT(e);if(/\.onnx$/i.test(t)){let r=new Uint8Array(await e.arrayBuffer()),i;try{i=DD(r)}catch(e){throw new A(`ONNX_UNRECOGNIZED`,`not an ONNX model`,String(e))}let a=LD(i);return{kind:`onnx`,info:{id:n,name:BD(t),source:`onnx`,version:a.version,f0:a.f0,sr:a.sr??4e4,srUnknown:!a.sr,nSpk:1,bytes:e.size},bytes:r,onnx:i,file:e}}let r=await jD(e),i=this.templateFor(r.signature);if(!i)throw new A(`PTH_UNSUPPORTED_ARCH`,`no template for this model configuration`,r.signature);let a=r.pth.root;return{kind:`pth`,info:{id:n,name:typeof a.get(`model_name`)==`string`?a.get(`model_name`):BD(t),source:`pth`,version:r.version,f0:r.f0,sr:r.sr,nSpk:r.nSpk,templateId:i.id,bytes:e.size,meta:r.meta},ckpt:r,file:e}}async attach(e,t){let n=await this.loadIndex(t);n.dim===UT(e.version)?(e.index=n,e.indexId=n.id,this.model(e.id).indexFile=t):this.indexes.delete(n.id)}async detachStored(e){for(let t of this.models.values())if(t.stored===e){if(t.file=new Blob([await t.file.arrayBuffer()]),t.indexFile){let e=new Blob([await t.indexFile.arrayBuffer()]);for(let n of this.indexes.values())n.file===t.indexFile&&(n.file=e);t.indexFile=e}t.stored=void 0}}},HD=/* @__PURE__ */ u((/* @__PURE__ */ s(((e,t)=>{function n(e){if(this.size=e|0,this.size<=1||this.size&this.size-1)throw Error(`FFT size must be a power of two and bigger than 1`);this._csize=e<<1;for(var t=Array(this.size*2),n=0;n<t.length;n+=2){let e=Math.PI*n/this.size;t[n]=Math.cos(e),t[n+1]=-Math.sin(e)}this.table=t;for(var r=0,i=1;this.size>i;i<<=1)r++;this._width=r%2==0?r-1:r,this._bitrev=Array(1<<this._width);for(var a=0;a<this._bitrev.length;a++){this._bitrev[a]=0;for(var o=0;o<this._width;o+=2){var s=this._width-o-2;this._bitrev[a]|=(a>>>o&3)<<s}}this._out=null,this._data=null,this._inv=0}t.exports=n,n.prototype.fromComplexArray=function(e,t){for(var n=t||Array(e.length>>>1),r=0;r<e.length;r+=2)n[r>>>1]=e[r];return n},n.prototype.createComplexArray=function(){let e=Array(this._csize);for(var t=0;t<e.length;t++)e[t]=0;return e},n.prototype.toComplexArray=function(e,t){for(var n=t||this.createComplexArray(),r=0;r<n.length;r+=2)n[r]=e[r>>>1],n[r+1]=0;return n},n.prototype.completeSpectrum=function(e){for(var t=this._csize,n=t>>>1,r=2;r<n;r+=2)e[t-r]=e[r],e[t-r+1]=-e[r+1]},n.prototype.transform=function(e,t){if(e===t)throw Error(`Input and output buffers must be different`);this._out=e,this._data=t,this._inv=0,this._transform4(),this._out=null,this._data=null},n.prototype.realTransform=function(e,t){if(e===t)throw Error(`Input and output buffers must be different`);this._out=e,this._data=t,this._inv=0,this._realTransform4(),this._out=null,this._data=null},n.prototype.inverseTransform=function(e,t){if(e===t)throw Error(`Input and output buffers must be different`);this._out=e,this._data=t,this._inv=1,this._transform4();for(var n=0;n<e.length;n++)e[n]/=this.size;this._out=null,this._data=null},n.prototype._transform4=function(){var e=this._out,t=this._csize,n=1<<this._width,r=t/n<<1,i,a,o=this._bitrev;if(r===4)for(i=0,a=0;i<t;i+=r,a++){let e=o[a];this._singleTransform2(i,e,n)}else for(i=0,a=0;i<t;i+=r,a++){let e=o[a];this._singleTransform4(i,e,n)}var s=this._inv?-1:1,c=this.table;for(n>>=2;n>=2;n>>=2){r=t/n<<1;var l=r>>>2;for(i=0;i<t;i+=r)for(var u=i+l,d=i,f=0;d<u;d+=2,f+=n){let t=d,n=t+l,r=n+l,i=r+l,a=e[t],o=e[t+1],u=e[n],p=e[n+1],m=e[r],h=e[r+1],g=e[i],_=e[i+1],v=a,y=o,b=c[f],x=s*c[f+1],S=u*b-p*x,C=u*x+p*b,w=c[2*f],T=s*c[2*f+1],E=m*w-h*T,D=m*T+h*w,ee=c[3*f],te=s*c[3*f+1],O=g*ee-_*te,k=g*te+_*ee,ne=v+E,re=y+D,ie=v-E,ae=y-D,oe=S+O,se=C+k,ce=s*(S-O),le=s*(C-k),A=ne+oe,ue=re+se,de=ne-oe,fe=re-se,pe=ie+le,me=ae-ce,he=ie-le,ge=ae+ce;e[t]=A,e[t+1]=ue,e[n]=pe,e[n+1]=me,e[r]=de,e[r+1]=fe,e[i]=he,e[i+1]=ge}}},n.prototype._singleTransform2=function(e,t,n){let r=this._out,i=this._data,a=i[t],o=i[t+1],s=i[t+n],c=i[t+n+1],l=a+s,u=o+c,d=a-s,f=o-c;r[e]=l,r[e+1]=u,r[e+2]=d,r[e+3]=f},n.prototype._singleTransform4=function(e,t,n){let r=this._out,i=this._data,a=this._inv?-1:1,o=n*2,s=n*3,c=i[t],l=i[t+1],u=i[t+n],d=i[t+n+1],f=i[t+o],p=i[t+o+1],m=i[t+s],h=i[t+s+1],g=c+f,_=l+p,v=c-f,y=l-p,b=u+m,x=d+h,S=a*(u-m),C=a*(d-h),w=g+b,T=_+x,E=v+C,D=y-S,ee=g-b,te=_-x,O=v-C,k=y+S;r[e]=w,r[e+1]=T,r[e+2]=E,r[e+3]=D,r[e+4]=ee,r[e+5]=te,r[e+6]=O,r[e+7]=k},n.prototype._realTransform4=function(){var e=this._out,t=this._csize,n=1<<this._width,r=t/n<<1,i,a,o=this._bitrev;if(r===4)for(i=0,a=0;i<t;i+=r,a++){let e=o[a];this._singleRealTransform2(i,e>>>1,n>>>1)}else for(i=0,a=0;i<t;i+=r,a++){let e=o[a];this._singleRealTransform4(i,e>>>1,n>>>1)}var s=this._inv?-1:1,c=this.table;for(n>>=2;n>=2;n>>=2){r=t/n<<1;var l=r>>>1,u=l>>>1,d=u>>>1;for(i=0;i<t;i+=r)for(var f=0,p=0;f<=d;f+=2,p+=n){var m=i+f,h=m+u,g=h+u,_=g+u,v=e[m],y=e[m+1],b=e[h],x=e[h+1],S=e[g],C=e[g+1],w=e[_],T=e[_+1],E=v,D=y,ee=c[p],te=s*c[p+1],O=b*ee-x*te,k=b*te+x*ee,ne=c[2*p],re=s*c[2*p+1],ie=S*ne-C*re,ae=S*re+C*ne,oe=c[3*p],se=s*c[3*p+1],ce=w*oe-T*se,le=w*se+T*oe,A=E+ie,ue=D+ae,de=E-ie,fe=D-ae,pe=O+ce,me=k+le,he=s*(O-ce),ge=s*(k-le),_e=A+pe,ve=ue+me,j=de+ge,ye=fe-he;if(e[m]=_e,e[m+1]=ve,e[h]=j,e[h+1]=ye,f===0){var be=A-pe,xe=ue-me;e[g]=be,e[g+1]=xe}else if(f!==d){var Se=de,Ce=-fe,we=A,Te=-ue,M=-s*ge,N=-s*he,Ee=-s*me,De=-s*pe,P=Se+M,Oe=Ce+N,ke=we+De,Ae=Te-Ee,je=i+u-f,Me=i+l-f;e[je]=P,e[je+1]=Oe,e[Me]=ke,e[Me+1]=Ae}}}},n.prototype._singleRealTransform2=function(e,t,n){let r=this._out,i=this._data,a=i[t],o=i[t+n],s=a+o,c=a-o;r[e]=s,r[e+1]=0,r[e+2]=c,r[e+3]=0},n.prototype._singleRealTransform4=function(e,t,n){let r=this._out,i=this._data,a=this._inv?-1:1,o=n*2,s=n*3,c=i[t],l=i[t+n],u=i[t+o],d=i[t+s],f=c+u,p=c-u,m=l+d,h=a*(l-d),g=f+m,_=p,v=-h,y=f-m,b=p,x=h;r[e]=g,r[e+1]=0,r[e+2]=_,r[e+3]=v,r[e+4]=y,r[e+5]=0,r[e+6]=b,r[e+7]=x}})))(),1),UD=class{n;pow2=null;m=0;big;chirp;bHat;a=[];aHat=[];tmp=[];io=[];ioOut=[];constructor(e){if(this.n=e,!(e&e-1)&&e>1){this.pow2=new HD.default(e),this.io=this.pow2.createComplexArray(),this.ioOut=this.pow2.createComplexArray();return}let t=1;for(;t<2*e-1;)t<<=1;this.m=t,this.big=new HD.default(t),this.chirp=new Float64Array(2*e);for(let t=0;t<e;t++){let n=-Math.PI*(t*t%(2*e))/e;this.chirp[2*t]=Math.cos(n),this.chirp[2*t+1]=Math.sin(n)}let n=this.big.createComplexArray();n.fill(0);for(let r=0;r<e;r++){let e=this.chirp[2*r],i=-this.chirp[2*r+1];n[2*r]=e,n[2*r+1]=i,r&&(n[2*(t-r)]=e,n[2*(t-r)+1]=i)}this.bHat=this.big.createComplexArray(),this.big.transform(this.bHat,n),this.a=this.big.createComplexArray(),this.aHat=this.big.createComplexArray(),this.tmp=this.big.createComplexArray()}forward(e,t){let n=this.n;if(this.pow2){for(let t=0;t<2*n;t++)this.io[t]=e[t];this.pow2.transform(this.ioOut,this.io);for(let e=0;e<2*n;e++)t[e]=this.ioOut[e];return}let{a:r,chirp:i,m:a}=this;r.fill(0);for(let t=0;t<n;t++){let n=e[2*t],a=e[2*t+1],o=i[2*t],s=i[2*t+1];r[2*t]=n*o-a*s,r[2*t+1]=n*s+a*o}this.big.transform(this.aHat,r);let o=this.aHat,s=this.bHat;for(let e=0;e<a;e++){let t=o[2*e],n=o[2*e+1],r=s[2*e],i=s[2*e+1];o[2*e]=t*r-n*i,o[2*e+1]=t*i+n*r}this.big.inverseTransform(this.tmp,o);for(let e=0;e<n;e++){let n=this.tmp[2*e],r=this.tmp[2*e+1],a=i[2*e],o=i[2*e+1];t[2*e]=n*a-r*o,t[2*e+1]=n*o+r*a}}inverse(e,t){let n=this.n;for(let t=1;t<2*n;t+=2)e[t]=-e[t];this.forward(e,t);for(let e=0;e<2*n;e+=2)t[e]/=n,t[e+1]=-t[e+1]/n}};let WD=/* @__PURE__ */ new Map,GD=e=>{let t=WD.get(e);return t||WD.set(e,t=new UD(e)),t},KD=/* @__PURE__ */ new Map;function qD(e){let t=KD.get(e);if(!t){t=new Float64Array(e);for(let n=0;n<e;n++)t[n]=.5-.5*Math.cos(2*Math.PI*n/e);KD.set(e,t)}return t}function JD(e,t,n,r=`reflect`){let i=t>>1,a=1+Math.floor((e.length+2*i-t)/n),o=(t>>1)+1,s=new Float32Array(o*a),c=new Float32Array(o*a),l=qD(t),u=GD(t),d=new Float64Array(2*t),f=new Float64Array(2*t);for(let p=0;p<a;p++){let m=p*n-i;for(let n=0;n<t;n++){let t=ZT(m+n,e.length,r);d[2*n]=t>=0?e[t]*l[n]:0,d[2*n+1]=0}u.forward(d,f);for(let e=0;e<o;e++)s[e*a+p]=f[2*e],c[e*a+p]=f[2*e+1]}return{bins:o,frames:a,re:s,im:c}}function YD(e,t){let{bins:n,frames:r,re:i,im:a}=e,o=2*(n-1),s=o>>1,c=o+t*(r-1),l=new Float64Array(c),u=new Float64Array(c),d=qD(o),f=GD(o),p=new Float64Array(2*o),m=new Float64Array(2*o);for(let e=0;e<r;e++){for(let t=0;t<n;t++)p[2*t]=i[t*r+e],p[2*t+1]=a[t*r+e];p[1]=0,p[2*(n-1)+1]=0;for(let e=1;e<n-1;e++)p[2*(o-e)]=p[2*e],p[2*(o-e)+1]=-p[2*e+1];f.inverse(p,m);let s=e*t;for(let e=0;e<o;e++)l[s+e]+=m[2*e]*d[e],u[s+e]+=d[e]*d[e]}let h=t*(r-1),g=new Float32Array(h);for(let e=0;e<h;e++){let t=u[s+e];g[e]=t>11754944e-45?l[s+e]/t:l[s+e]}return g}de();function XD(e){if(!Object.keys(e.band??{}).length||e.sr!==44100||!e.bins)throw new A(`CACHE_INTEGRITY`,`invalid VR band params`)}let ZD=e=>e===`webgpu`?2:1;async function QD(e,t,n,r){let i=Object.keys(n.band).length,a={},o={};for(let s=i;s>=1;s--){let c=n.band[s];if(await r(),s===i)a[s]=c.sr===n.sr?[e,t]:[j(e,n.sr,c.sr),j(t,n.sr,c.sr)];else{let e=n.band[s+1].sr;a[s]=e===c.sr?a[s+1]:[j(a[s+1][0],e,c.sr),j(a[s+1][1],e,c.sr)]}await r();let l=JD(a[s][0],c.n_fft,c.hl);await r(),o[s]=[l,JD(a[s][1],c.n_fft,c.hl)]}let s=Math.min(...Object.values(o).map(e=>e[0].frames)),c=n.bins+1,l={rows:c,frames:s,re:[new Float32Array(c*s),new Float32Array(c*s)],im:[new Float32Array(c*s),new Float32Array(c*s)]},u=0;for(let e=1;e<=i;e++){let t=n.band[e];for(let n=0;n<2;n++){let r=o[e][n];for(let e=t.crop_start;e<t.crop_stop;e++){let i=(u+e-t.crop_start)*s,a=e*r.frames;l.re[n].set(r.re.subarray(a,a+s),i),l.im[n].set(r.im.subarray(a,a+s),i)}}u+=t.crop_stop-t.crop_start}if(u>n.bins)throw new A(`CACHE_INTEGRITY`,`VR params: too many bins`);if(n.pre_filter_start>0){let e=1;for(let t=n.pre_filter_start+1;t<n.pre_filter_stop;t++){let r=10**(-(t-n.pre_filter_start)*(3.5-e)/20);e=r;for(let e=0;e<2;e++)for(let n=0;n<s;n++)l.re[e][t*s+n]*=r,l.im[e][t*s+n]*=r}}let d=n.band[i],f=d.n_fft/2-d.crop_stop+(n.pre_filter_stop-n.pre_filter_start),p=d.n_fft/2-f,m={rows:f,frames:s,re:[],im:[]};for(let e=0;e<2;e++){let t=o[i][e],n=new Float32Array(f*s),r=new Float32Array(f*s);for(let e=0;e<f;e++)n.set(t.re.subarray((p+e)*t.frames,(p+e)*t.frames+s),e*s),r.set(t.im.subarray((p+e)*t.frames,(p+e)*t.frames+s),e*s);m.re.push(n),m.im.push(r)}return{X:l,highEnd:m,highEndH:f}}function $D(e){let t=0;for(let n=0;n<2;n++)for(let r=0;r<e.re[n].length;r++)t=Math.max(t,Math.hypot(e.re[n][r],e.im[n][r]));return t}async function eO(e,t,n,r,i,a){let{rows:o,frames:s}=e,{window:c,offset:l,roi:u}=r,d=Math.ceil(s/u),f=l,p=[new Float32Array(o*s),new Float32Array(o*s)],m=n.outputNames.includes(`mask`)?`mask`:n.outputNames[0],h=ZD(i.backend);for(let r=0;r<d;r+=h){i.throwIfCancelled();let l=Math.min(h,d-r),g=new Float32Array(h*2*o*c);for(let n=0;n<l;n++){let i=(r+n)*u-f;for(let r=0;r<2;r++)for(let a=0;a<o;a++){let l=((n*2+r)*o+a)*c,u=a*s;for(let n=Math.max(0,-i);n<c&&i+n<s;n++)g[l+n]=Math.hypot(e.re[r][u+i+n],e.im[r][u+i+n])/t}}let _=(await jw(n,{[n.inputNames[0]]:Nw(g,[h,2,o,c])}))[m].data;for(let e=0;e<l;e++){let t=(r+e)*u;for(let n=0;n<2;n++)for(let r=0;r<o;r++){let i=((e*2+n)*o+r)*u,a=r*s;for(let e=0;e<u&&t+e<s;e++)p[n][a+t+e]=_[i+e]}}for(let e=0;e<l;e++)a()}return p}function tO(e,t,n,r,i){let a=r/100;for(let r of e)for(let e=0;e<t;e++){let t=e<i?1+a/3:1+a;for(let i=e*n;i<(e+1)*n;i++)r[i]=r[i]**t}}function nO(e,t,n){let{frames:r}=e,i=t.rows,a=n.pre_filter_start-10-i,o={rows:i,frames:r,re:[],im:[]};for(let n=0;n<2;n++){let s=new Float32Array(i*r),c=new Float32Array(i*r);for(let o=0;o<i;o++){let l=a+(i-1-o);for(let i=0;i<r;i++){let a=o*r+i,u=l*r+i,d=Math.hypot(e.re[n][u],e.im[n][u]),f=t.re[n][a],p=t.im[n][a];if(Math.hypot(f,p)<=d)s[a]=f,c[a]=p;else{let e=Math.atan2(p,f);s[a]=d*Math.cos(e),c[a]=d*Math.sin(e)}}}o.re.push(s),o.im.push(c)}return o}function rO(e,t,n){let r=1;for(let i=t;i<n;i++)r-=1/(n-t),aO(e,i,r);for(let t=n;t<e.bins;t++)aO(e,t,0)}function iO(e,t,n){let r=1;for(let i=t;i>n;i--)r-=1/(t-n),aO(e,i,r);for(let t=0;t<=n;t++)aO(e,t,0)}function aO(e,t,n){for(let r=t*e.frames;r<(t+1)*e.frames;r++)e.re[r]*=n,e.im[r]*=n}function oO(e,t,n,r){let i=Object.keys(n.band).length,{frames:a}=e,o=0,s;for(let c=1;c<=i;c++){let l=n.band[c],u=l.n_fft/2+1,d={bins:u,frames:a,re:new Float32Array(u*a),im:new Float32Array(u*a)},f=l.crop_stop-l.crop_start;if(d.re.set(e.re[t].subarray(o*a,(o+f)*a),l.crop_start*a),d.im.set(e.im[t].subarray(o*a,(o+f)*a),l.crop_start*a),o+=f,c===i){let e=l.n_fft/2;d.re.set(r.re[t],(e-r.rows)*a),d.im.set(r.im[t],(e-r.rows)*a),l.hpf_start>0&&iO(d,l.hpf_start,l.hpf_stop-1);let n=YD(d,l.hl);if(!s)s=n;else for(let e=0;e<n.length;e++)s[e]+=n[e]}else{let e=n.band[c+1].sr;if(c===1)rO(d,l.lpf_start,l.lpf_stop),s=j(YD(d,l.hl),l.sr,e);else{iO(d,l.hpf_start,l.hpf_stop-1),rO(d,l.lpf_start,l.lpf_stop);let t=YD(d,l.hl);for(let e=0;e<t.length;e++)s[e]+=t[e];s=j(s,l.sr,e)}}}return s}function sO(e,t,n){let r=()=>({rows:e.rows,frames:e.frames,re:[new Float32Array(e.re[0].length),new Float32Array(e.re[0].length)],im:[new Float32Array(e.re[0].length),new Float32Array(e.re[0].length)]}),i=r(),a=r();for(let n=0;n<2;n++)for(let r=0;r<e.re[n].length;r++){let o=t[n][r];i.re[n][r]=o*e.re[n][r],i.im[n][r]=o*e.im[n][r],a.re[n][r]=e.re[n][r]-i.re[n][r],a.im[n][r]=e.im[n][r]-i.im[n][r]}return n===`instrumental`?{inst:i,voc:a}:{inst:a,voc:i}}function cO(e,t,n,r=60,i=4){let a=r*t,o=i*t;if(e<=a)return[[0,e]];let s=Math.max(n,Math.floor((a-o)/n)*n),c=[];for(let t=0;;t+=s){let n=Math.min(e,t+s+o);if(c.push([t,n]),n===e)break}return c}async function lO(e,t,n,r,i,a){if(e.sr!==n.sr)throw new A(`INTERNAL`,`VR expects ${n.sr} Hz input, got ${e.sr}`);let o=e.l.length,s=n.band[Object.keys(n.band).length],c=cO(o,e.sr,s.hl*r.roi),l=async()=>{await VT(),a.throwIfCancelled()},u=c.reduce((e,[t,n])=>e+Math.ceil((Math.floor((n-t)/s.hl)+1)/r.roi),0);a.progress(0,u);let d=0;for(let[t,r]of c)a.throwIfCancelled(),d=Math.max(d,$D((await QD(e.l.subarray(t,r),e.r.subarray(t,r),n,l)).X)),await VT();d===0&&(d=1);let f={vl:new Float32Array(o),vr:new Float32Array(o),il:new Float32Array(o),ir:new Float32Array(o)},p=4*e.sr,m=0;for(let o=0;o<c.length;o++){let[s,h]=c[o];a.throwIfCancelled();let g=await QD(e.l.subarray(s,h),e.r.subarray(s,h),n,l),_=await eO(g.X,d,t,r,a,()=>a.progress(++m,Math.max(m,u)));tO(_,g.X.rows,g.X.frames,i.aggressiveness,n.band[1].crop_stop);let{inst:v,voc:y}=sO(g.X,_,r.outputIs),b=async e=>(await VT(),a.throwIfCancelled(),e()),x=nO(v,g.highEnd,n),S=nO(y,g.highEnd,n),C=await b(()=>oO(v,0,n,x)),w=await b(()=>oO(v,1,n,x)),T=await b(()=>oO(y,0,n,S)),E=await b(()=>oO(y,1,n,S)),D=o>0?p:0,ee=o<c.length-1?p:0,te=h-s;for(let e=0;e<te;e++){let t=1;e<D&&(t=e/D),e>=te-ee&&(t=Math.min(t,(te-e)/ee));let n=t=>e<t.length?t[e]:0;f.il[s+e]+=t*n(C),f.ir[s+e]+=t*n(w),f.vl[s+e]+=t*n(T),f.vr[s+e]+=t*n(E)}await VT()}return{vocals:{sr:e.sr,l:f.vl,r:f.vr},instrumental:{sr:e.sr,l:f.il,r:f.ir}}}de(),pT();let uO=1200;function dO(e={}){let t=e.fetch??((...e)=>fetch(...e)),n=e.store??new dT,r,i=`wasm`,a,o=/* @__PURE__ */ new Map,s=new VD(e=>d().templateFor(e),()=>!!a),c=new AT(()=>n),l=new RT(()=>n,e.estimate),u,d=()=>{if(!r)throw new A(`INTERNAL`,`engine.init() not called`);return r};function f(e){let t=s.model(e.modelId),n=[fe.contentvec];return t.info.f0&&n.push(fe.rmvpe),e.mode===`song`&&n.push(fe.separator),t.info.templateId&&n.push(t.info.templateId),n}async function p(e){let t=await d().open(e),n=await tT({graph:t.graph,manifest:t.manifest,pth:t.pth,tensors:nT(t.pth.root)},i,`CACHE_INTEGRITY`);return{s:n.session,opened:t,backend:n.backend}}async function m(e){if(e.kind===`onnx`)return zD(e.info,e.bytes,e.onnx,i);let t=await d().open(e.info.templateId);return ID(e.info,e.ckpt,t,i)}function h(e,t){let n=t?Math.max(0,Math.floor(t.start*e.sr)):0,r=t?Math.min(e.l.length,Math.ceil(t.end*e.sr)):e.l.length;if(r-n<1*e.sr)throw new A(`AUDIO_TOO_SHORT`,`range shorter than 1 s`,void 0,!0);return t?{sr:e.sr,l:e.l.subarray(n,r),r:e.r.subarray(n,r)}:e}let g=new CE({async separate(e,t,n){let{s:r,opened:i,backend:a}=await p(fe.separator);try{let o=i.params;XD(o);let s=Qw(fe.separator,i.manifest.meta);return await lO(e.sr===o.sr?e:{sr:o.sr,l:j(e.l,e.sr,o.sr),r:j(e.r,e.sr,o.sr)},r,o,s,{aggressiveness:t},n(a))}finally{await Mw(r)}},async f0(e,t){let{s:n,opened:r,backend:i}=await p(fe.rmvpe);try{return await aE(e,n,t(i),Qw(fe.rmvpe,r.manifest.meta))}finally{await Mw(n)}},async features(e,t,n){let{s:r,backend:i}=await p(fe.contentvec),a=n(i);try{let n=[];for(let i=0;i<e.length;i++)a.throwIfCancelled(),n.push(await WT(e[i].slice(),r,t)),a.progress(i+1,e.length);return n}finally{await Mw(r)}},net:e=>m(s.model(e.id)),...e.stages});async function _(e){if(a)throw new A(`BUSY`,`a job or download is already running`);let t=a=new zT;try{return await e(t)}finally{a=void 0}}function v(e,t,n,r){let i=o.get(e.inputId);if(!i)throw new A(`NOT_FOUND`,`unknown input ${e.inputId}`);let a=s.model(e.modelId),c=e.indexId?s.index(e.indexId):void 0,l=h(i.audio,e.range),u=i.inst&&{vocals:l,instrumental:h(i.inst,e.range)};return g.run({spec:e,audio:l,stems:u,model:a.info,index:c&&{id:e.indexId,index:c.index},profile:t},n,r)}function y(e,t){if(e.audio.l.length/e.audio.sr>uO)throw new A(`AUDIO_TOO_LONG`,`input longer than ${uO} s`);return o.has(t)||(o.clear(),g.clear()),o.set(t,e),t}let b={async init({backend:a,modelBaseUrl:o}){if(!e.store&&typeof navigator<`u`&&navigator.storage&&`getDirectory`in navigator.storage){let{OpfsStore:e}=await Promise.resolve().then(()=>(pT(),rT));n=new e}let s=await Ew();i=Ow(a,s);let c=Dw(),l=new URL(o,globalThis.location?.href).href;r=new _T(e.registry?$w(e.registry):await gT(l,t),n,l,t),await r.pruneOldRevisions().catch(()=>{});let u=await navigator.storage?.estimate?.().catch(()=>void 0)??{},d=await navigator.storage?.persisted?.().catch(()=>!1)??!1;return{backend:i,webgpu:s.webgpu,shaderF16:s.shaderF16,gpuAdapter:s.adapter,modelRevision:r.reg.revision,crossOriginIsolated:globalThis.crossOriginIsolated===!0,wasmThreads:c,storage:{usage:u.usage??0,quota:u.quota??0,persisted:d}}},async setInput(e,t){return y({audio:e},`${t.name}|${t.size}|${t.lastModified}|${e.l.length}`)},async setStemsInput(e,t,n){if(e.sr!==t.sr)throw new A(`INTERNAL`,`stems at ${e.sr} and ${t.sr} Hz`);let r=Math.max(e.l.length,t.l.length),i=e=>{if(e.l.length===r)return e;let t=new Float32Array(r),n=new Float32Array(r);return t.set(e.l),n.set(e.r),{sr:e.sr,l:t,r:n}};return y({audio:i(e),inst:i(t)},`stems|${n.name}|${n.size}|${n.lastModified}|${r}`)},loadRvcModel:e=>s.loadModel(e,e.name),async setOnnxModelSr(e,t){let n=s.model(e);if(n.kind!==`onnx`)throw new A(`INTERNAL`,`sample rate is fixed for .pth models`);n.info.sr=t,n.info.srUnknown=!1},loadIndex:e=>s.loadIndex(e),async plan(e){return d().plan(f(e))},download:(e,t)=>_(async n=>{let r=BT(t),i=d(),a=/* @__PURE__ */ new Map;for(let t of e)for(let e of i.files(t))a.has(e)||a.set(e,t);let o=[];for(let e of a.keys())await i.isCached(e)||o.push(e);let s=e=>i.reg.files[e].bytes,c=o.reduce((e,t)=>e+s(t),0),l=/* @__PURE__ */ new Map,u=/* @__PURE__ */ new Map;for(let e of o)l.set(a.get(e),(l.get(a.get(e))??0)+s(e));if(!o.length)return;await navigator.storage?.persist?.().catch(()=>!1);let f=await navigator.storage?.estimate?.().catch(()=>void 0);if(f?.quota&&f.quota-(f.usage??0)<c)throw new A(`STORAGE_QUOTA`,`not enough storage`,`${c} bytes needed`,!0);let p=0;for(let e of o){let t=a.get(e),o=u.get(t)??0;await i.download(e,{onBytes:n=>r({stage:`download`,done:p+n,total:c,file:e,phase:n>=s(e)?`verify`:`run`,item:t,itemDone:o+n,itemTotal:l.get(t)}),throwIfCancelled:()=>n.check()}),p+=s(e),u.set(t,o+s(e))}r({stage:`download`,done:c,total:c})}),run:(e,t)=>_(async n=>{let r=BT(t);try{let t=(await d().plan(f(e))).filter(e=>!e.cached);if(t.length)throw new A(`MODELS_MISSING`,`public models not downloaded`,t.map(e=>e.id).join(`,`),!0);try{return(u={spec:e,model:s.model(e.modelId).info,result:await v(e,e.convert.chunkProfile,r,n)}).result}catch(t){let i=le(t);if(i.code===`OOM`&&e.convert.chunkProfile===`normal`)return(u={spec:e,model:s.model(e.modelId).info,result:await v(e,`low`,r,n)}).result;throw i}}catch(e){throw le(e)}}),async getStems(){return g.stems??null},cancel(){a?.cancel()},cache:{async list(){let e=d(),t=[],r=vT(e.reg.revision),i=new Map((await n.list(r)).map(e=>[e.path,e.bytes]));for(let n of e.ids()){let a=0,o=!0;for(let t of e.files(n)){let n=i.get(r+t)??0;a+=n,n!==e.reg.files[t].bytes&&(o=!1)}a&&t.push({id:n,name:e.label(n),bytes:a,kind:`public`,status:o?`verified`:`incomplete`})}for(let e of await c.sizes())t.push({id:e.id,name:e.name,bytes:e.bytes,kind:`my-model`,status:e.complete?`verified`:`incomplete`});let a=await l.bytes();return a&&t.push({id:`recent`,name:`recent jobs`,bytes:a,kind:`recent`,status:`verified`}),t},async verify(e){let t=d();return t.ids().includes(e)?t.verify(e):c.verify(e)},async importFiles(e){let t=d(),n=[];for(let r of e){let e=r.webkitRelativePath||r.name;n.push({name:r.name,...await t.importFile(r,e)})}return n},async remove(e){let t=d();if(t.ids().includes(e))for(let r of t.files(e))for(let e of[``,_T.MARK])await n.remove(vT(t.reg.revision)+r+e);else e===`recent`?await l.clear():await b.myModels.remove(e)},async clear(){await n.remove(`public`)}},recent:{async save({songName:e,songSeconds:t,appVersion:n,mix:r}){if(!u)throw new A(`NOT_FOUND`,`no finished run to save`);let{spec:i,model:a,result:o}=u;return l.save({appVersion:n,mode:i.mode,song:{name:e,durationSec:t,range:i.range},model:{id:a.id,name:a.name,version:a.version,sr:a.sr,f0:a.f0,indexId:i.indexId},convert:i.convert,separate:i.mode===`song`?i.separate:void 0,mix:r},o)},list:()=>l.list(),open:e=>l.open(e),updateMix:(e,t)=>l.updateMix(e,t),remove:e=>l.remove(e),clear:()=>l.clear()},myModels:{async save(e,t){let n=s.model(e),r=t?s.index(t):n.info.indexId?s.loadedIndex(n.info.indexId):void 0;if(r&&r.info.dim!==UT(n.info.version))throw new A(`INDEX_DIM_MISMATCH`,`index dimension ${r.info.dim}`,void 0,!0);await c.save({info:n.info,file:n.file},r&&{info:r.info,file:r.file})},list:()=>c.list(),setMemo:(e,t)=>c.setMemo(e,t),async rename(e,t){let n=await c.rename(e,t),r=s.loaded(e);r&&(r.info.name=n)},async open(e){let t=await c.files(e),n=await s.loadModel(t.model,`${t.saved.name}.${t.saved.source}`,{index:t.index,stored:e});return n.name=t.saved.name,t.saved.source===`onnx`&&!t.saved.srUnknown&&(n.sr=t.saved.sr,n.srUnknown=!1),await c.touch(e,n),n},async remove(e){await s.detachStored(e),await c.remove(e)}}};return b}de();function fO(){let e=_.get(`throw`);_.set(`throw`,{canHandle:e.canHandle,serialize(e){let t=le(e.value);return[{isError:!0,value:{appError:{code:t.code,message:t.message,detail:t.detail,recoverable:t.recoverable,stack:t.stack}}},[]]},deserialize(t){let n=t.value?.appError;if(n){let e=new A(n.code,n.message,n.detail,n.recoverable);throw e.stack=n.stack,e}return e.deserialize(t)}})}fO(),y(dO())})();