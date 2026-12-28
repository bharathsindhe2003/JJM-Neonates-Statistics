import{a as M,r as C,u as Bt,j as l,H as Zt,d as te,e as It,f as ee}from"./react--VcNmD6p.js";import{i as oe,g as re,a as ae,s as ne,q as Ft,r as bt,b as ht,o as se,e as ie}from"./firebase-BVPIn7zq.js";import{c as Q,B as L,T as at,F as Lt,a as le,I as Et,P as ce,b as fe,O as ue,d as de,V as me,e as pe,f as ye,C as ge,g as xt,A as be,S as he,h as Pt,i as xe,j as yt,k as ve,l as _e,G as kt,m as Te,n as we,o as Se,p as Ae,q as Ie,r as Ct,M as Le,s as Ee,t as Pe,u as ke,v as Ce,w as De,x as Ne,y as lt,z as ot,D as je,E as Me,H as Re,L as Be,J as Fe,K as Oe,N as $e,Q as ze,R as Ve}from"./mui-v1g0gyuk.js";import{u as He,g as Ot,i as We,a as Ue,b as Ge,c as qe,d as Ke,e as Ye,f as Xe,h as Qe,j as Je,k as Ze,l as to,m as eo,n as oo}from"./echarts-CvmrDgMW.js";import"./zrender-I8LPVbhm.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();const ro={apiKey:"AIzaSyDK9k74wLkqLoh9j6qaelnPSnfvdG5bmBQ",authDomain:"svasthya-jjm-neonates.firebaseapp.com",databaseURL:"https://svasthya-jjm-neonates-default-rtdb.firebaseio.com",projectId:"svasthya-jjm-neonates",storageBucket:"svasthya-jjm-neonates.firebasestorage.app",messagingSenderId:"512081970632",appId:"1:512081970632:web:3acddd7d4021f37a0facfd",measurementId:void 0},$t=oe(ro),vt=re($t),ao=ae($t),st=t=>typeof t=="number"&&!isNaN(t),Z=t=>typeof t=="string",Y=t=>typeof t=="function",no=t=>Z(t)||st(t),_t=t=>Z(t)||Y(t)?t:null,so=(t,e)=>t===!1||st(t)&&t>0?t:e,Tt=t=>C.isValidElement(t)||Z(t)||Y(t)||st(t);function io(t,e,n=300){let{scrollHeight:s,style:r}=t;requestAnimationFrame(()=>{r.minHeight="initial",r.height=s+"px",r.transition=`all ${n}ms`,requestAnimationFrame(()=>{r.height="0",r.padding="0",r.margin="0",setTimeout(e,n)})})}function lo({enter:t,exit:e,appendPosition:n=!1,collapse:s=!0,collapseDuration:r=300}){return function({children:o,position:a,preventExitTransition:i,done:d,nodeRef:m,isIn:b,playToast:T}){let A=n?`${t}--${a}`:t,E=n?`${e}--${a}`:e,P=C.useRef(0);return C.useLayoutEffect(()=>{let D=m.current,N=A.split(" "),h=c=>{c.target===m.current&&(T(),D.removeEventListener("animationend",h),D.removeEventListener("animationcancel",h),P.current===0&&c.type!=="animationcancel"&&D.classList.remove(...N))};D.classList.add(...N),D.addEventListener("animationend",h),D.addEventListener("animationcancel",h)},[]),C.useEffect(()=>{let D=m.current,N=()=>{D.removeEventListener("animationend",N),s?io(D,d,r):d()};b||(i?N():(P.current=1,D.className+=` ${E}`,D.addEventListener("animationend",N)))},[b]),M.createElement(M.Fragment,null,o)}}function Dt(t,e){return{content:zt(t.content,t.props),containerId:t.props.containerId,id:t.props.toastId,theme:t.props.theme,type:t.props.type,data:t.props.data||{},isLoading:t.props.isLoading,icon:t.props.icon,reason:t.removalReason,status:e}}function zt(t,e,n=!1){return C.isValidElement(t)&&!Z(t.type)?C.cloneElement(t,{closeToast:e.closeToast,toastProps:e,data:e.data,isPaused:n}):Y(t)?t({closeToast:e.closeToast,toastProps:e,data:e.data,isPaused:n}):t}function co({closeToast:t,theme:e,ariaLabel:n="close"}){return M.createElement("button",{className:`Toastify__close-button Toastify__close-button--${e}`,type:"button",onClick:s=>{s.stopPropagation(),t(!0)},"aria-label":n},M.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},M.createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}function fo({delay:t,isRunning:e,closeToast:n,type:s="default",hide:r,className:o,controlledProgress:a,progress:i,rtl:d,isIn:m,theme:b}){let T=r||a&&i===0,A={animationDuration:`${t}ms`,animationPlayState:e?"running":"paused"};a&&(A.transform=`scaleX(${i})`);let E=Q("Toastify__progress-bar",a?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${b}`,`Toastify__progress-bar--${s}`,{"Toastify__progress-bar--rtl":d}),P=Y(o)?o({rtl:d,type:s,defaultClassName:E}):Q(E,o),D={[a&&i>=1?"onTransitionEnd":"onAnimationEnd"]:a&&i<1?null:()=>{m&&n()}};return M.createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":T},M.createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${b} Toastify__progress-bar--${s}`}),M.createElement("div",{role:"progressbar","aria-hidden":T?"true":"false","aria-label":"notification timer","aria-valuenow":a?Math.round(i*100):void 0,"aria-valuemin":0,"aria-valuemax":100,className:P,style:A,...D}))}let uo=1;const Vt=()=>`${uo++}`;function mo(t,e,n){let s=1,r=0,o=[],a=[],i=e,d=new Map,m=new Set,b=c=>(m.add(c),()=>m.delete(c)),T=()=>{a=Array.from(d.values()),m.forEach(c=>c())},A=({containerId:c,toastId:f,updateId:p})=>{let S=c?c!==t:t!==1,w=d.has(f)&&p==null;return S||w},E=(c,f)=>{d.forEach(p=>{var S;f!=null&&f!==p.props.toastId||(S=p.toggle)==null||S.call(p,c)})},P=c=>{var f,p;c.isActive&&((f=c.props)==null||(p=f.onClose)==null||p.call(f,c.removalReason),c.isActive=!1,n(Dt(c,"removed")))},D=c=>{if(c==null)d.forEach(P);else{let f=d.get(c);f&&P(f)}T()},N=()=>{r-=o.length,o=[]},h=c=>{var f,p;let{toastId:S,updateId:w}=c.props,u=w==null;c.staleId&&d.delete(c.staleId),c.isActive=!0,d.set(S,c),T(),n(Dt(c,u?"added":"updated")),u&&((f=(p=c.props).onOpen)==null||f.call(p))};return{id:t,props:i,observe:b,toggle:E,removeToast:D,toasts:d,clearQueue:N,buildToast:(c,f)=>{if(A(f))return;let{toastId:p,updateId:S,data:w,staleId:u,delay:v}=f,I=S==null;I&&r++;let g={...i,style:i.toastStyle,key:s++,...Object.fromEntries(Object.entries(f).filter(([_,y])=>y!=null)),toastId:p,updateId:S,data:w,isIn:!1,className:_t(f.className||i.toastClassName),progressClassName:_t(f.progressClassName||i.progressClassName),autoClose:!f.isLoading&&so(f.autoClose,i.autoClose),closeToast(_){let y=d.get(p);y&&(y.removalReason=_,D(p))},deleteToast(){d.get(p)!=null&&(d.delete(p),r--,r<0&&(r=0),o.length>0?h(o.shift()):T())}};g.closeButton=i.closeButton,f.closeButton===!1||Tt(f.closeButton)?g.closeButton=f.closeButton:f.closeButton===!0&&(g.closeButton=!Tt(i.closeButton)||i.closeButton);let x={content:c,props:g,staleId:u};i.limit&&i.limit>0&&r>i.limit&&I?o.push(x):st(v)?setTimeout(()=>{h(x)},v):h(x)},setProps(c){i=c},setToggle:(c,f)=>{let p=d.get(c);p&&(p.toggle=f)},isToastActive:c=>{var f;return(f=d.get(c))==null?void 0:f.isActive},getSnapshot:()=>a}}const W=new Map;let nt=[];const wt=new Set,po=t=>wt.forEach(e=>e(t)),Ht=()=>W.size>0;function yo(){nt.forEach(t=>Ut(t.content,t.options)),nt=[]}const go=(t,{containerId:e})=>{var n;return(n=W.get(e||1))==null?void 0:n.toasts.get(t)};function Wt(t,e){var n;if(e)return!!((n=W.get(e))!=null&&n.isToastActive(t));let s=!1;return W.forEach(r=>{r.isToastActive(t)&&(s=!0)}),s}function bo(t){if(!Ht())nt=nt.filter(e=>t!=null&&e.options.toastId!==t);else if(t==null||no(t))W.forEach(e=>{e.removeToast(t)});else if(t&&("containerId"in t||"id"in t)){let e=W.get(t.containerId);e?e.removeToast(t.id):W.forEach(n=>{n.removeToast(t.id)})}}const ho=(t={})=>{W.forEach(e=>{e.props.limit&&(!t.containerId||e.id===t.containerId)&&e.clearQueue()})};function Ut(t,e){Tt(t)&&(Ht()||nt.push({content:t,options:e}),W.forEach(n=>{n.buildToast(t,e)}))}function xo(t){var e;(e=W.get(t.containerId||1))==null||e.setToggle(t.id,t.fn)}function Nt(t,e){W.forEach(n=>{e!=null&&e!=null&&e.containerId&&e?.containerId!==n.id||n.toggle(t,e?.id)})}function vo(t){let e=t.containerId||1;return{subscribe(n){let s=mo(e,t,po);W.set(e,s);let r=s.observe(n);return yo(),()=>{r(),W.delete(e)}},setProps(n){var s;(s=W.get(e))==null||s.setProps(n)},getSnapshot(){var n;return(n=W.get(e))==null?void 0:n.getSnapshot()}}}function _o(t){return wt.add(t),()=>{wt.delete(t)}}function To(t){return t&&(Z(t.toastId)||st(t.toastId))?t.toastId:Vt()}function it(t,e){return Ut(t,e),e.toastId}function dt(t,e){return{...e,type:e&&e.type||t,toastId:To(e)}}function ct(t){return(e,n)=>it(e,dt(t,n))}function j(t,e){return it(t,dt("default",e))}j.loading=(t,e)=>it(t,dt("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...e}));function wo(t,{pending:e,error:n,success:s},r){let o;e&&(o=Z(e)?j.loading(e,r):j.loading(e.render,{...r,...e}));let a={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},i=(m,b,T)=>{if(b==null){j.dismiss(o);return}let A={type:m,...a,...r,data:T},E=Z(b)?{render:b}:b;return o?j.update(o,{...A,...E}):j(E.render,{...A,...E}),T},d=Y(t)?t():t;return d.then(m=>i("success",s,m)).catch(m=>i("error",n,m)),d}j.promise=wo,j.success=ct("success"),j.info=ct("info"),j.error=ct("error"),j.warning=ct("warning"),j.warn=j.warning,j.dark=(t,e)=>it(t,dt("default",{theme:"dark",...e}));function So(t){bo(t)}j.dismiss=So,j.clearWaitingQueue=ho,j.isActive=Wt,j.update=(t,e={})=>{let n=go(t,e);if(n){let{props:s,content:r}=n,o={delay:100,...s,...e,toastId:e.toastId||t,updateId:Vt()};o.toastId!==t&&(o.staleId=t);let a=o.render||r;delete o.render,it(a,o)}},j.done=t=>{j.update(t,{progress:1})},j.onChange=_o,j.play=t=>Nt(!0,t),j.pause=t=>Nt(!1,t);function Ao(t){var e;let{subscribe:n,getSnapshot:s,setProps:r}=C.useRef(vo(t)).current;r(t);let o=(e=C.useSyncExternalStore(n,s,s))==null?void 0:e.slice();function a(i){if(!o)return[];let d=new Map;return t.newestOnTop&&o.reverse(),o.forEach(m=>{let{position:b}=m.props;d.has(b)||d.set(b,[]),d.get(b).push(m)}),Array.from(d,m=>i(m[0],m[1]))}return{getToastToRender:a,isToastActive:Wt,count:o?.length}}function Io(t){let[e,n]=C.useState(!1),[s,r]=C.useState(!1),o=C.useRef(null),a=C.useRef({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:i,pauseOnHover:d,closeToast:m,onClick:b,closeOnClick:T}=t;xo({id:t.toastId,containerId:t.containerId,fn:n}),C.useEffect(()=>{if(t.pauseOnFocusLoss)return A(),()=>{E()}},[t.pauseOnFocusLoss]);function A(){document.hasFocus()||h(),window.addEventListener("focus",N),window.addEventListener("blur",h)}function E(){window.removeEventListener("focus",N),window.removeEventListener("blur",h)}function P(u){if(t.draggable===!0||t.draggable===u.pointerType){c();let v=o.current;a.canCloseOnClick=!0,a.canDrag=!0,v.style.transition="none",t.draggableDirection==="x"?(a.start=u.clientX,a.removalDistance=v.offsetWidth*(t.draggablePercent/100)):(a.start=u.clientY,a.removalDistance=v.offsetHeight*(t.draggablePercent===80?t.draggablePercent*1.5:t.draggablePercent)/100)}}function D(u){let{top:v,bottom:I,left:g,right:x}=o.current.getBoundingClientRect();u.pointerType==="mouse"&&t.pauseOnHover&&u.clientX>=g&&u.clientX<=x&&u.clientY>=v&&u.clientY<=I?h():N()}function N(){n(!0)}function h(){n(!1)}function c(){a.didMove=!1,document.addEventListener("pointermove",p),document.addEventListener("pointerup",S)}function f(){document.removeEventListener("pointermove",p),document.removeEventListener("pointerup",S)}function p(u){let v=o.current;if(a.canDrag&&v){a.didMove=!0,e&&h(),t.draggableDirection==="x"?a.delta=u.clientX-a.start:a.delta=u.clientY-a.start,a.start!==u.clientX&&(a.canCloseOnClick=!1);let I=t.draggableDirection==="x"?`${a.delta}px, var(--y)`:`0, calc(${a.delta}px + var(--y))`;v.style.transform=`translate3d(${I},0)`,v.style.opacity=`${1-Math.abs(a.delta/a.removalDistance)}`}}function S(){f();let u=o.current;if(a.canDrag&&a.didMove&&u){if(a.canDrag=!1,Math.abs(a.delta)>a.removalDistance){r(!0),t.closeToast(!0),t.collapseAll();return}u.style.transition="transform 0.2s, opacity 0.2s",u.style.removeProperty("transform"),u.style.removeProperty("opacity")}}let w={onPointerDown:P,onPointerUp:D};return i&&d&&(w.onMouseEnter=h,t.stacked||(w.onMouseLeave=N)),T&&(w.onClick=u=>{b&&b(u),a.canCloseOnClick&&m(!0)}),{playToast:N,pauseToast:h,isRunning:e,preventExitTransition:s,toastRef:o,eventHandlers:w}}const Gt=typeof window<"u"?C.useLayoutEffect:C.useEffect,mt=({theme:t,type:e,isLoading:n,...s})=>M.createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:t==="colored"?"currentColor":`var(--toastify-icon-color-${e})`,...s});function Lo(t){return M.createElement(mt,t,M.createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))}function Eo(t){return M.createElement(mt,t,M.createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))}function Po(t){return M.createElement(mt,t,M.createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))}function ko(t){return M.createElement(mt,t,M.createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))}function Co(){return M.createElement("div",{className:"Toastify__spinner"})}const St={info:Eo,warning:Lo,success:Po,error:ko,spinner:Co},Do=t=>t in St;function No({theme:t,type:e,isLoading:n,icon:s}){let r=null,o={theme:t,type:e};return s===!1||(Y(s)?r=s({...o,isLoading:n}):C.isValidElement(s)?r=C.cloneElement(s,o):n?r=St.spinner():Do(e)&&(r=St[e](o))),r}const jo=(t,e=!1)=>({enter:`Toastify--animate Toastify__${t}-enter`,exit:`Toastify--animate Toastify__${t}-exit`,appendPosition:e}),Mo=({children:t,isIn:e,done:n,playToast:s})=>(C.useLayoutEffect(()=>{s()},[]),C.useEffect(()=>{e||n()},[e]),M.createElement(M.Fragment,null,t)),Ro=lo(jo("bounce",!0)),Bo=t=>{let{isRunning:e,preventExitTransition:n,toastRef:s,eventHandlers:r,playToast:o}=Io(t),{closeButton:a,children:i,autoClose:d,onClick:m,type:b,hideProgressBar:T,closeToast:A,transition:E,position:P,className:D,style:N,progressClassName:h,updateId:c,role:f,progress:p,rtl:S,toastId:w,deleteToast:u,isIn:v,isLoading:I,closeOnClick:g,theme:x,ariaLabel:_}=t,y=Q("Toastify__toast",`Toastify__toast-theme--${x}`,`Toastify__toast--${b}`,{"Toastify__toast--rtl":S},{"Toastify__toast--close-on-click":g}),k=Y(D)?D({rtl:S,position:P,type:b,defaultClassName:y}):Q(y,D),O=No(t),R=E||Mo,$=!!p||!d,V={closeToast:A,type:b,theme:x},F=null;return a===!1||(F=Y(a)?a(V):C.isValidElement(a)?C.cloneElement(a,V):co(V)),M.createElement(R,{isIn:v,done:u,position:P,preventExitTransition:n,nodeRef:s,playToast:o},M.createElement("div",{id:w,tabIndex:0,onClick:m,"data-in":v,className:k,...r,style:N,ref:s,...v&&{role:f,"aria-label":_}},O!=null&&M.createElement("div",{className:Q("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!I})},O),zt(i,t,!e),F,!t.customProgressBar&&M.createElement(fo,{...c&&!$?{key:`p-${c}`}:{},rtl:S,theme:x,delay:d,isRunning:e,isIn:v,closeToast:A,hide:T,type:b,className:h,controlledProgress:$,progress:p||0})))},Fo={position:"top-right",transition:Ro,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:t=>t.altKey&&t.code==="KeyT"};function Oo(t){let e={...Fo,...t},n=t.stacked,[s,r]=C.useState(!0),o=C.useRef(null),{getToastToRender:a,isToastActive:i,count:d}=Ao(e),{className:m,style:b,rtl:T,containerId:A,hotKeys:E}=e;function P(N){let h=Q("Toastify__toast-container",`Toastify__toast-container--${N}`,{"Toastify__toast-container--rtl":T});return Y(m)?m({position:N,rtl:T,defaultClassName:h}):Q(h,_t(m))}function D(){n&&(r(!0),j.play())}return Gt(()=>{if(n){var N;let h=o.current.querySelectorAll('[data-in="true"]'),c=(N=e.position)==null?void 0:N.includes("top"),f=0,p=0;Array.from(h).reverse().forEach((S,w)=>{let u=S;u.classList.add("Toastify__toast--stacked"),w>0&&(u.dataset.collapsed=`${s}`),u.dataset.pos||(u.dataset.pos=c?"top":"bot");let v=f*(s?.2:1)+(s?0:12*w),I=Math.max(.5,1-(s?p:0));u.style.setProperty("--y",`${c?v:v*-1}px`),u.style.setProperty("--g","12"),u.style.setProperty("--s",`${I}`),f+=u.offsetHeight,p+=.025})}},[s,d,n]),C.useEffect(()=>{function N(h){let c=o.current;if(E(h)){var f;c==null||(f=c.querySelector('[tabIndex="0"]'))==null||f.focus(),r(!1),j.pause()}h.key==="Escape"&&(document.activeElement===c||c!=null&&c.contains(document.activeElement))&&(r(!0),j.play())}return document.addEventListener("keydown",N),()=>{document.removeEventListener("keydown",N)}},[E]),M.createElement("section",{ref:o,className:"Toastify",id:A,onMouseEnter:()=>{n&&(r(!1),j.pause())},onMouseLeave:D,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":e["aria-label"]},a((N,h)=>{let c=h.length?{...b}:{...b,pointerEvents:"none"};return M.createElement("div",{tabIndex:-1,className:P(N),"data-stacked":n,style:c,key:`c-${N}`},h.map(({content:f,props:p})=>M.createElement(Bo,{...p,stacked:n,collapseAll:D,isIn:i(p.toastId,p.containerId),key:`t-${p.key}`},f)))}))}var $o=`:root {
  --toastify-color-light: #fff;
  --toastify-color-dark: #121212;
  --toastify-color-info: #3498db;
  --toastify-color-success: #07bc0c;
  --toastify-color-warning: #f1c40f;
  --toastify-color-error: hsl(6, 78%, 57%);
  --toastify-color-transparent: rgba(255, 255, 255, 0.7);

  --toastify-icon-color-info: var(--toastify-color-info);
  --toastify-icon-color-success: var(--toastify-color-success);
  --toastify-icon-color-warning: var(--toastify-color-warning);
  --toastify-icon-color-error: var(--toastify-color-error);

  --toastify-container-width: fit-content;
  --toastify-toast-width: 320px;
  --toastify-toast-offset: 16px;
  --toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));
  --toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));
  --toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));
  --toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));
  --toastify-toast-background: #fff;
  --toastify-toast-padding: 14px;
  --toastify-toast-min-height: 64px;
  --toastify-toast-max-height: 800px;
  --toastify-toast-bd-radius: 6px;
  --toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  --toastify-font-family: sans-serif;
  --toastify-z-index: 9999;
  --toastify-text-color-light: #757575;
  --toastify-text-color-dark: #fff;

  /* Used only for colored theme */
  --toastify-text-color-info: #fff;
  --toastify-text-color-success: #fff;
  --toastify-text-color-warning: #fff;
  --toastify-text-color-error: #fff;

  --toastify-spinner-color: #616161;
  --toastify-spinner-color-empty-area: #e0e0e0;
  --toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);
  --toastify-color-progress-dark: #bb86fc;
  --toastify-color-progress-info: var(--toastify-color-info);
  --toastify-color-progress-success: var(--toastify-color-success);
  --toastify-color-progress-warning: var(--toastify-color-warning);
  --toastify-color-progress-error: var(--toastify-color-error);
  /* used to control the opacity of the progress trail */
  --toastify-color-progress-bgo: 0.2;
}

.Toastify__toast-container {
  z-index: var(--toastify-z-index);
  -webkit-transform: translate3d(0, 0, var(--toastify-z-index));
  position: fixed;
  width: var(--toastify-container-width);
  box-sizing: border-box;
  color: #fff;
  display: flex;
  flex-direction: column;
}

.Toastify__toast-container--top-left {
  top: var(--toastify-toast-top);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--top-center {
  top: var(--toastify-toast-top);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--top-right {
  top: var(--toastify-toast-top);
  right: var(--toastify-toast-right);
  align-items: end;
}
.Toastify__toast-container--bottom-left {
  bottom: var(--toastify-toast-bottom);
  left: var(--toastify-toast-left);
}
.Toastify__toast-container--bottom-center {
  bottom: var(--toastify-toast-bottom);
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
}
.Toastify__toast-container--bottom-right {
  bottom: var(--toastify-toast-bottom);
  right: var(--toastify-toast-right);
  align-items: end;
}

.Toastify__toast {
  --y: 0px;
  position: relative;
  touch-action: none;
  width: var(--toastify-toast-width);
  min-height: var(--toastify-toast-min-height);
  box-sizing: border-box;
  margin-bottom: 1rem;
  padding: var(--toastify-toast-padding);
  border-radius: var(--toastify-toast-bd-radius);
  box-shadow: var(--toastify-toast-shadow);
  max-height: var(--toastify-toast-max-height);
  font-family: var(--toastify-font-family);
  /* webkit only issue #791 */
  z-index: 0;
  /* inner swag */
  display: flex;
  flex: 1 auto;
  align-items: center;
  word-break: break-word;
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container {
    width: 100vw;
    left: env(safe-area-inset-left);
    margin: 0;
  }
  .Toastify__toast-container--top-left,
  .Toastify__toast-container--top-center,
  .Toastify__toast-container--top-right {
    top: env(safe-area-inset-top);
    transform: translateX(0);
  }
  .Toastify__toast-container--bottom-left,
  .Toastify__toast-container--bottom-center,
  .Toastify__toast-container--bottom-right {
    bottom: env(safe-area-inset-bottom);
    transform: translateX(0);
  }
  .Toastify__toast-container--rtl {
    right: env(safe-area-inset-right);
    left: initial;
  }
  .Toastify__toast {
    --toastify-toast-width: 100%;
    margin-bottom: 0;
    border-radius: 0;
  }
}

.Toastify__toast-container[data-stacked='true'] {
  width: var(--toastify-toast-width);
}

@media only screen and (max-width: 480px) {
  .Toastify__toast-container[data-stacked='true'] {
    width: 100vw;
  }
}

.Toastify__toast--stacked {
  position: absolute;
  width: 100%;
  transform: translate3d(0, var(--y), 0) scale(var(--s));
  transition: transform 0.3s;
}

.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,
.Toastify__toast--stacked[data-collapsed] .Toastify__close-button {
  transition: opacity 0.1s;
}

.Toastify__toast--stacked[data-collapsed='false'] {
  overflow: visible;
}

.Toastify__toast--stacked[data-collapsed='true']:not(:last-child) > * {
  opacity: 0;
}

.Toastify__toast--stacked:after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: calc(var(--g) * 1px);
  bottom: 100%;
}

.Toastify__toast--stacked[data-pos='top'] {
  top: 0;
}

.Toastify__toast--stacked[data-pos='bot'] {
  bottom: 0;
}

.Toastify__toast--stacked[data-pos='bot'].Toastify__toast--stacked:before {
  transform-origin: top;
}

.Toastify__toast--stacked[data-pos='top'].Toastify__toast--stacked:before {
  transform-origin: bottom;
}

.Toastify__toast--stacked:before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 100%;
  transform: scaleY(3);
  z-index: -1;
}

.Toastify__toast--rtl {
  direction: rtl;
}

.Toastify__toast--close-on-click {
  cursor: pointer;
}

.Toastify__toast-icon {
  margin-inline-end: 10px;
  width: 22px;
  flex-shrink: 0;
  display: flex;
}

.Toastify--animate {
  animation-fill-mode: both;
  animation-duration: 0.5s;
}

.Toastify--animate-icon {
  animation-fill-mode: both;
  animation-duration: 0.3s;
}

.Toastify__toast-theme--dark {
  background: var(--toastify-color-dark);
  color: var(--toastify-text-color-dark);
}

.Toastify__toast-theme--light {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--auto {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--default {
  background: var(--toastify-color-light);
  color: var(--toastify-text-color-light);
}

.Toastify__toast-theme--colored.Toastify__toast--info {
  color: var(--toastify-text-color-info);
  background: var(--toastify-color-info);
}

.Toastify__toast-theme--colored.Toastify__toast--success {
  color: var(--toastify-text-color-success);
  background: var(--toastify-color-success);
}

.Toastify__toast-theme--colored.Toastify__toast--warning {
  color: var(--toastify-text-color-warning);
  background: var(--toastify-color-warning);
}

.Toastify__toast-theme--colored.Toastify__toast--error {
  color: var(--toastify-text-color-error);
  background: var(--toastify-color-error);
}

.Toastify__progress-bar-theme--light {
  background: var(--toastify-color-progress-light);
}

.Toastify__progress-bar-theme--dark {
  background: var(--toastify-color-progress-dark);
}

.Toastify__progress-bar-theme--auto {
  background: var(--toastify-color-progress-light);
}

.Toastify__progress-bar--info {
  background: var(--toastify-color-progress-info);
}

.Toastify__progress-bar--success {
  background: var(--toastify-color-progress-success);
}

.Toastify__progress-bar--warning {
  background: var(--toastify-color-progress-warning);
}

.Toastify__progress-bar--error {
  background: var(--toastify-color-progress-error);
}

.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,
.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error {
  background: var(--toastify-color-transparent);
}

.Toastify__close-button {
  color: #fff;
  position: absolute;
  top: 6px;
  right: 6px;
  background: transparent;
  outline: none;
  border: none;
  padding: 0;
  cursor: pointer;
  opacity: 0.7;
  transition: 0.3s ease;
  z-index: 1;
}

.Toastify__toast--rtl .Toastify__close-button {
  left: 6px;
  right: unset;
}

.Toastify__close-button--light {
  color: #000;
  opacity: 0.3;
}

.Toastify__close-button--auto {
  color: #000;
  opacity: 0.3;
}

@media (prefers-color-scheme: dark) {
  .Toastify__toast-theme--auto {
    background: var(--toastify-color-dark);
    color: var(--toastify-text-color-dark);
  }

  .Toastify__progress-bar-theme--auto {
    background: var(--toastify-color-progress-dark);
  }

  .Toastify__close-button--auto {
    color: #fff;
    opacity: 0.7;
  }
}

.Toastify__close-button > svg {
  fill: currentColor;
  height: 16px;
  width: 14px;
}

.Toastify__close-button:hover,
.Toastify__close-button:focus {
  opacity: 1;
}

@keyframes Toastify__trackProgress {
  0% {
    transform: scaleX(1);
  }
  100% {
    transform: scaleX(0);
  }
}

.Toastify__progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  opacity: 0.7;
  transform-origin: left;
}

.Toastify__progress-bar--animated {
  animation: Toastify__trackProgress linear 1 forwards;
}

.Toastify__progress-bar--controlled {
  transition: transform 0.2s;
}

.Toastify__progress-bar--rtl {
  right: 0;
  left: initial;
  transform-origin: right;
  border-bottom-left-radius: initial;
}

.Toastify__progress-bar--wrp {
  position: absolute;
  overflow: hidden;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 5px;
  border-bottom-left-radius: var(--toastify-toast-bd-radius);
  border-bottom-right-radius: var(--toastify-toast-bd-radius);
}

.Toastify__progress-bar--wrp[data-hidden='true'] {
  opacity: 0;
}

.Toastify__progress-bar--bg {
  opacity: var(--toastify-color-progress-bgo);
  width: 100%;
  height: 100%;
}

.Toastify__spinner {
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: var(--toastify-spinner-color-empty-area);
  border-right-color: var(--toastify-spinner-color);
  animation: Toastify__spin 0.65s linear infinite;
}

@keyframes Toastify__bounceInRight {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(-25px, 0, 0);
  }
  75% {
    transform: translate3d(10px, 0, 0);
  }
  90% {
    transform: translate3d(-5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutRight {
  20% {
    opacity: 1;
    transform: translate3d(-20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInLeft {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(-3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(25px, 0, 0);
  }
  75% {
    transform: translate3d(-10px, 0, 0);
  }
  90% {
    transform: translate3d(5px, 0, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutLeft {
  20% {
    opacity: 1;
    transform: translate3d(20px, var(--y), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(-2000px, var(--y), 0);
  }
}

@keyframes Toastify__bounceInUp {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  from {
    opacity: 0;
    transform: translate3d(0, 3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, -20px, 0);
  }
  75% {
    transform: translate3d(0, 10px, 0);
  }
  90% {
    transform: translate3d(0, -5px, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

@keyframes Toastify__bounceOutUp {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }
}

@keyframes Toastify__bounceInDown {
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }
  0% {
    opacity: 0;
    transform: translate3d(0, -3000px, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, 25px, 0);
  }
  75% {
    transform: translate3d(0, -10px, 0);
  }
  90% {
    transform: translate3d(0, 5px, 0);
  }
  to {
    transform: none;
  }
}

@keyframes Toastify__bounceOutDown {
  20% {
    transform: translate3d(0, calc(var(--y) - 10px), 0);
  }
  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, calc(var(--y) + 20px), 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }
}

.Toastify__bounce-enter--top-left,
.Toastify__bounce-enter--bottom-left {
  animation-name: Toastify__bounceInLeft;
}

.Toastify__bounce-enter--top-right,
.Toastify__bounce-enter--bottom-right {
  animation-name: Toastify__bounceInRight;
}

.Toastify__bounce-enter--top-center {
  animation-name: Toastify__bounceInDown;
}

.Toastify__bounce-enter--bottom-center {
  animation-name: Toastify__bounceInUp;
}

.Toastify__bounce-exit--top-left,
.Toastify__bounce-exit--bottom-left {
  animation-name: Toastify__bounceOutLeft;
}

.Toastify__bounce-exit--top-right,
.Toastify__bounce-exit--bottom-right {
  animation-name: Toastify__bounceOutRight;
}

.Toastify__bounce-exit--top-center {
  animation-name: Toastify__bounceOutUp;
}

.Toastify__bounce-exit--bottom-center {
  animation-name: Toastify__bounceOutDown;
}

@keyframes Toastify__zoomIn {
  from {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }
  50% {
    opacity: 1;
  }
}

@keyframes Toastify__zoomOut {
  from {
    opacity: 1;
  }
  50% {
    opacity: 0;
    transform: translate3d(0, var(--y), 0) scale3d(0.3, 0.3, 0.3);
  }
  to {
    opacity: 0;
  }
}

.Toastify__zoom-enter {
  animation-name: Toastify__zoomIn;
}

.Toastify__zoom-exit {
  animation-name: Toastify__zoomOut;
}

@keyframes Toastify__flipIn {
  from {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }
  40% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    animation-timing-function: ease-in;
  }
  60% {
    transform: perspective(400px) rotate3d(1, 0, 0, 10deg);
    opacity: 1;
  }
  80% {
    transform: perspective(400px) rotate3d(1, 0, 0, -5deg);
  }
  to {
    transform: perspective(400px);
  }
}

@keyframes Toastify__flipOut {
  from {
    transform: translate3d(0, var(--y), 0) perspective(400px);
  }
  30% {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, -20deg);
    opacity: 1;
  }
  to {
    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, 90deg);
    opacity: 0;
  }
}

.Toastify__flip-enter {
  animation-name: Toastify__flipIn;
}

.Toastify__flip-exit {
  animation-name: Toastify__flipOut;
}

@keyframes Toastify__slideInRight {
  from {
    transform: translate3d(110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInLeft {
  from {
    transform: translate3d(-110%, 0, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInUp {
  from {
    transform: translate3d(0, 110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideInDown {
  from {
    transform: translate3d(0, -110%, 0);
    visibility: visible;
  }
  to {
    transform: translate3d(0, var(--y), 0);
  }
}

@keyframes Toastify__slideOutRight {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutLeft {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(-110%, var(--y), 0);
  }
}

@keyframes Toastify__slideOutDown {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, 500px, 0);
  }
}

@keyframes Toastify__slideOutUp {
  from {
    transform: translate3d(0, var(--y), 0);
  }
  to {
    visibility: hidden;
    transform: translate3d(0, -500px, 0);
  }
}

.Toastify__slide-enter--top-left,
.Toastify__slide-enter--bottom-left {
  animation-name: Toastify__slideInLeft;
}

.Toastify__slide-enter--top-right,
.Toastify__slide-enter--bottom-right {
  animation-name: Toastify__slideInRight;
}

.Toastify__slide-enter--top-center {
  animation-name: Toastify__slideInDown;
}

.Toastify__slide-enter--bottom-center {
  animation-name: Toastify__slideInUp;
}

.Toastify__slide-exit--top-left,
.Toastify__slide-exit--bottom-left {
  animation-name: Toastify__slideOutLeft;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-right,
.Toastify__slide-exit--bottom-right {
  animation-name: Toastify__slideOutRight;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--top-center {
  animation-name: Toastify__slideOutUp;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

.Toastify__slide-exit--bottom-center {
  animation-name: Toastify__slideOutDown;
  animation-timing-function: ease-in;
  animation-duration: 0.3s;
}

@keyframes Toastify__spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
`;const jt=new Map,zo=(t,e,n=!1)=>{Gt(()=>{if(typeof document>"u")return;let s=document,r=jt.get(s);if(r){e&&r.setAttribute("nonce",e);return}let o=s.createElement("style");o.textContent=t,e&&o.setAttribute("nonce",e),n?s.head.appendChild(o):s.head.prepend(o),jt.set(s,o)},[e])};function Vo(t){return zo($o,t.nonce,t.appendStyleSheet),M.createElement(Oo,t)}async function Ho(t,e,n,s){try{if(!t||!e){j.error("Username and Password are required");return}n?(localStorage.setItem("username",t),localStorage.setItem("password",e),localStorage.setItem("rememberMe","true")):(localStorage.removeItem("username"),localStorage.removeItem("password"),localStorage.setItem("rememberMe","false"));const r=await ne(ao,t,e);if(r.user){j.success("Login successful");const o=r.user.uid,a=`/doctors/${o}/registerId`,i=Ft(bt(vt,a)),m=(await ht(i)).val();o&&m&&(localStorage.setItem("doc_uid",o),localStorage.setItem("doc_registerId",m),s("/dashboard"))}}catch(r){console.error("Error during login:",r),r.code==="auth/invalid-credential"?j.error("Invalid Credentials"):j.error(r.code)}}const qt="/JJM-Neonates-Statistics/assets/logo2-BjFJz2HJ.png";function Wo(){const[t,e]=C.useState(""),[n,s]=C.useState(""),[r,o]=C.useState(!1),[a,i]=C.useState(!1);C.useEffect(()=>{function T(){if(localStorage.getItem("rememberMe")==="true"){const E=localStorage.getItem("username")||"",P=localStorage.getItem("password")||"";e(E),s(P),o(!0)}}T()},[]);const d=Bt(),m=()=>i(T=>!T),b=T=>{T.preventDefault(),Ho(t,n,r,d)};return l.jsxs(L,{sx:{bgcolor:"#25b2f394",display:"flex",flexDirection:{xs:"column",md:"row"},minHeight:"100vh",p:{xs:2,md:8},gap:4},children:[l.jsxs(L,{sx:{display:"flex",flexDirection:"column",alignItems:"center",width:{xs:"100%",md:"60%"}},children:[l.jsx(L,{sx:{textAlign:"center",display:"flex",flexDirection:"row",flexWrap:"wrap",alignItems:"center",justifyContent:"center",color:"white",mb:4,gap:2},children:l.jsx("img",{src:qt,alt:"logo",style:{width:"100%",maxWidth:400}})}),l.jsxs(at,{sx:{color:"white",fontSize:"1rem",textAlign:"justify"},children:["Sri Shankara National Centre for Cancer Prevention and Research is a leading centre for oncology research in India and is committed to advancing the strategies for cancer prevention, cancer detection and cancer treatment to alleviate the burden of cancer across the globe. Under Sri Shankara Cancer Foundation, Sri Shankara National Centre for Cancer Prevention & Research is recognised as a Scientific & Industrial Research Organisation by DSIR, Government of India.",l.jsx("br",{}),l.jsx("br",{}),'"Svasthya" is a Bio-informatics platform for remote health discovery and delivery. Svasthya enables automation of complex clinical workflows along with the time coordinated bio vitals measurement. Svasthya enables remote review of the users vitals, context & other details enabling effective triaging & screening.']})]}),l.jsxs(L,{component:"form",onSubmit:b,sx:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",width:{xs:"100%",md:"40%"},gap:3,p:4},children:[l.jsx(Lt,{fullWidth:!0,variant:"outlined",children:l.jsx(le,{label:"Email",variant:"outlined",value:t,onChange:T=>e(T.target.value),InputProps:{endAdornment:l.jsx(Et,{position:"end",children:l.jsx(ce,{sx:{color:"white"}})}),style:{backgroundColor:"white"}},sx:{"& .MuiInputBase-root":{backgroundColor:"white",borderRadius:"10px",overflow:"hidden"},"& .MuiInputLabel-root":{color:"black"},"& .MuiOutlinedInput-notchedOutline":{borderColor:"black"},"& .MuiSvgIcon-root":{color:"black"}}})}),l.jsxs(Lt,{fullWidth:!0,variant:"outlined",children:[l.jsx(fe,{sx:{color:"black"},htmlFor:"outlined-adornment-password",children:"Password"}),l.jsx(ue,{type:a?"text":"password",value:n,onChange:T=>s(T.target.value),endAdornment:l.jsx(Et,{position:"end",children:l.jsx(de,{onClick:m,edge:"end",children:a?l.jsx(me,{sx:{color:"black"}}):l.jsx(pe,{sx:{color:"black"}})})}),label:"Password",sx:{bgcolor:"white",borderRadius:"10px",overflow:"hidden","& .MuiOutlinedInput-notchedOutline":{borderColor:"black"}}})]}),l.jsx(ye,{control:l.jsx(ge,{onClick:()=>o(T=>!T),checked:r,sx:{color:"white","&.Mui-checked":{color:"white"}}}),label:"Remember Me",sx:{alignSelf:"flex-start",color:"white"}}),l.jsx(xt,{type:"submit",variant:"contained",sx:{bgcolor:"white",color:"black"},children:"Login"})]})]})}He([Ue,Ge,qe,Ke,Ye,Xe,Qe,Je,Ze,to,eo,oo]);function G(t){return Ot(t)||We(t,null,{renderer:"canvas"})}function At(t){return t?Ot(t):null}function U(t){if(Array.isArray(t))return t.some(U);if(t&&typeof t=="object")return Object.values(t).some(U);if(t==null||t==="")return!1;const e=Number(t);return Number.isFinite(e)&&e!==0}function z(t){t.clear(),t.setOption({graphic:{elements:[{type:"text",left:"center",top:"middle",silent:!0,style:{text:"No Data",fill:"#999",fontSize:16,fontWeight:"normal"}}]}},!0)}function Uo(t,e,n){try{if(!t)return;const s=G(t);if(e==0&&n==0){z(s);return}const r=e+n,o={title:{text:`Total: ${Number(r)||0}`,left:"center",top:"center",textStyle:{fontSize:14}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",padding:[8,8,8,8],itemWidth:12,itemHeight:12,textStyle:{fontSize:11},data:["Male","Female"]},series:[{name:"Patients",type:"pie",radius:["58%","82%"],center:["52%","48%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:Number(e)||0,name:"Male",itemStyle:{color:"#03A3FF"}},{value:Number(n)||0,name:"Female",itemStyle:{color:"#EC49A7"}}]}]};s.setOption(o,!0)}catch(s){console.error("Error in plotPCDNOP:",s)}}function Go(t,e){try{if(!t)return;const n=Object.keys(e),s=n.map(i=>Number(e[i]?.m)||0),r=n.map(i=>Number(e[i]?.f)||0),o=G(t);if(!U([s,r])){z(o);return}const a={tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},legend:{top:10,data:["Male","Female"]},grid:{top:"18%",left:"2%",right:"2%",bottom:"20%",outerBoundsMode:"same",outerBoundsContain:"axisLabel"},xAxis:{type:"category",data:n,name:"Age Group (Weeks)",nameLocation:"middle",nameGap:32,axisTick:{alignWithLabel:!0},axisLabel:{interval:0,fontSize:10}},yAxis:{type:"value",name:"Patient Count",min:0,minInterval:1,axisLabel:{formatter:i=>Number.isInteger(i)?String(i):""}},series:[{name:"Male",type:"bar",data:s,itemStyle:{color:"#03A3FF"},barGap:0},{name:"Female",type:"bar",data:r,itemStyle:{color:"#EC49A7"}}]};o.setOption(a,!0)}catch(n){console.error("Error in plotPCDADMF:",n)}}const Mt=new WeakMap,qo=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ft=t=>{const e=new Date(Number(t)*1e3);return`${String(e.getDate()).padStart(2,"0")}/${qo[e.getMonth()]}`};function Ko(t){if(typeof t!="string")return"";const[e,n]=t.split(" - ").map(s=>s.trim());return e&&n?`${ft(e)} - ${ft(n)}`:e?ft(e):""}function Yo(t){if(typeof t!="string")return"";const[e,n]=t.split(" - ").map(s=>s.trim());return e?ft(e):""}function Xo(t,e,n,s){try{if(!t)return;const r=G(t),o=n?At(n):null;s?.(!1),o?.clear(),r.off("click");const a=e?.week_dist;if(!a||typeof a!="object"){z(r);return}const i=Object.keys(a).sort((h,c)=>parseInt(h.slice(1))-parseInt(c.slice(1))),d=i.map(h=>Number(a[h]?.cnt)||0);if(!U(d)){z(r);return}const m=i.map((h,c)=>`Week ${c+1}`),b=i.length-1,T=h=>d.map((c,f)=>({value:c,itemStyle:{color:f===h?"#e65100":"#1e88e5"}})),A={tooltip:{trigger:"axis",axisPointer:{type:"shadow"},formatter:h=>{const c=Array.isArray(h)?h[0]:h,f=a[i[c.dataIndex]],p=Ko(f?.ts);return`${c.axisValue}${p?`<br/>${p}`:""}<br/>${c.marker}${c.seriesName}: ${c.value}`}},grid:{top:"5%",left:"5%",right:"5%",bottom:"5%",outerBoundsMode:"same",outerBoundsContain:"axisLabel"},xAxis:{type:"category",name:"Weeks",nameLocation:"middle",nameGap:24,nameTextStyle:{fontSize:10},data:m,axisTick:{alignWithLabel:!0},axisLabel:{fontSize:8,hideOverlap:!0}},yAxis:{type:"value",name:"Data Points",nameLocation:"middle",nameGap:40,nameTextStyle:{fontSize:10},min:0,axisLabel:{fontSize:8}},series:[{name:"Data Points",type:"bar",data:T(b),cursor:"pointer"}]};r.setOption(A,!0);const E=a[i[b]],P=h=>{n&&requestAnimationFrame(()=>{if(!n.isConnected||!n.clientWidth||!n.clientHeight)return;const c=G(n);Qo(c,h),c.resize()})};if(n&&E){const h=`Week ${b+1}`;s?.(!0,h),P(E)}const D=h=>{if(!n||!Number.isInteger(h)||h<0||h>=i.length)return;const c=i[h],f=a[c];if(!f)return;r.setOption({series:[{data:T(h)}]});const p=`Week ${h+1}`;s?.(!0,p),P(f)};let N=Mt.get(r);if(N)N.selectWeek=D;else{N={selectWeek:D};const h=r.getDom(),c=f=>{const p=h.getBoundingClientRect();return[f.clientX-p.left,f.clientY-p.top]};h.addEventListener("click",f=>{const p=c(f);if(!p.every(Number.isFinite)||!r.containPixel({gridIndex:0},p))return;const S=r.convertFromPixel({xAxisIndex:0},p[0]);N.selectWeek(Math.round(Number(S)))}),h.addEventListener("mousemove",f=>{const p=c(f),S=p.every(Number.isFinite)&&r.containPixel({gridIndex:0},p);h.style.cursor=S?"pointer":""}),h.addEventListener("mouseleave",()=>{h.style.cursor=""}),Mt.set(r,N)}}catch(r){console.error("Error in plotVDPVC:",r)}}function Qo(t,e){const n=e?.day;if(!n||typeof n!="object"){z(t);return}const s=Object.keys(n).sort((o,a)=>parseInt(o.slice(1))-parseInt(a.slice(1))),r=s.map(o=>Number(n[o]?.cnt)||0);if(!U(r)){z(t);return}t.setOption({tooltip:{trigger:"axis",axisPointer:{type:"shadow"},formatter:o=>{const a=Array.isArray(o)?o[0]:o,i=n[s[a.dataIndex]],d=Yo(i?.ts);return`${a.axisValue}${d?`<br/>${d}`:""}<br/>${a.marker}${a.seriesName}: ${a.value}`}},grid:{top:"5%",left:"5%",right:"5%",bottom:"5%",outerBoundsMode:"same",outerBoundsContain:"axisLabel"},xAxis:{type:"category",name:"Days",nameLocation:"middle",nameGap:24,nameTextStyle:{fontSize:10},data:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],axisTick:{alignWithLabel:!0},axisLabel:{fontSize:8,hideOverlap:!0}},yAxis:{type:"value",name:"Data Points",nameLocation:"middle",nameGap:40,nameTextStyle:{fontSize:10},min:0,axisLabel:{fontSize:8}},series:[{name:"Data Points",type:"bar",data:r,itemStyle:{color:"#1e88e5"}}]},!0)}function Jo(t,e){try{if(!t)return;const n=G(t);if(!U([e?.norm,e?.brady,e?.tachy])){z(n);return}const s={title:{text:`Total: ${Number(e?.tot)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:["Tachycardia (>160)","Normal (100-160)","Bradycardia (<100)"]},series:[{name:"Heart Rate",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:Number(e?.brady)||0,name:"Bradycardia (<100)",itemStyle:{color:"#90caf9"}},{value:Number(e?.norm)||0,name:"Normal (100-160)",itemStyle:{color:"#26a69a"}},{value:Number(e?.tachy)||0,name:"Tachycardia (>160)",itemStyle:{color:"#ef5350"}}]}]};n.setOption(s,!0)}catch(n){console.error("Error in plotVDPHR:",n)}}function Zo(t,e){try{if(!t)return;const n=G(t);if(!U([e?.norm,e?.low])){z(n);return}const s={title:{text:`Total: ${Number(e?.tot)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:["Low (<95%)","Normal (≥95%)"]},series:[{name:"SpO₂",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:Number(e?.low)||0,name:"Low (<95%)",itemStyle:{color:"#90caf9"}},{value:Number(e?.norm)||0,name:"Normal (≥95%)",itemStyle:{color:"#26a69a"}}]}]};n.setOption(s,!0)}catch(n){console.error("Error in plotVDPSPO2:",n)}}function tr(t,e){try{if(!t)return;const n=G(t);if(!U([e?.eup,e?.brady,e?.tachy])){z(n);return}const s={title:{text:`Total: ${Number(e?.tot)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:["Tachypnea (>60)","Eupnea (30 - 60)","Bradypnea (<30)"]},series:[{name:"Respiration Rate",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:Number(e?.eup)||0,name:"Eupnea (30 - 60)",itemStyle:{color:"#26a69a"}},{value:Number(e?.brady)||0,name:"Bradypnea (<30)",itemStyle:{color:"#90caf9"}},{value:Number(e?.tachy)||0,name:"Tachypnea (>60)",itemStyle:{color:"#ef5350"}}]}]};n.setOption(s,!0)}catch(n){console.error("Error in plotVDPRR:",n)}}function er(t,e){if(!t)return;const n=G(t);if(!U([e?.low,e?.norm,e?.elv,e?.h1,e?.h2])){z(n);return}const s=[{value:Number(e?.h2)||0,name:"High (2)",itemStyle:{color:"#c62828"}},{value:Number(e?.h1)||0,name:"High (1)",itemStyle:{color:"#ef5350"}},{value:Number(e?.elv)||0,name:"Elevated",itemStyle:{color:"#ffb74d"}},{value:Number(e?.norm)||0,name:"Normal",itemStyle:{color:"#26a69a"}},{value:Number(e?.low)||0,name:"Lower than normal",itemStyle:{color:"#90caf9"}}],r={title:{text:`Total: ${Number(e?.tot)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:s.map(o=>o.name)},series:[{name:"Blood Pressure",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:s}]};n.setOption(r,!0)}function or(t,e){if(!t)return;const n=G(t);if(!U([e?.low,e?.norm,e?.high])){z(n);return}const s=[{value:Number(e?.high)||0,name:"Higher than normal",itemStyle:{color:"#c62828"}},{value:Number(e?.norm)||0,name:"Normal",itemStyle:{color:"#26a69a"}},{value:Number(e?.low)||0,name:"Lower than normal",itemStyle:{color:"#90caf9"}}],r={title:{text:`Total: ${Number(e?.tot)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:s.map(o=>o.name)},series:[{name:"Blood Pressure",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:s}]};n.setOption(r,!0)}function rr(t,e,n,s,r){try{if(!t)return;const o=G(t);if(!e||!Array.isArray(e.pts)||!n||!e.clf){z(o);return}const a=e.pts.filter(P=>P!=null&&P.x!=null&&P.y!=null).flatMap(P=>{const D=Number(P.x);return Number.isFinite(D)?String(P.y).split(",").map(h=>Number(h.trim())).filter(Number.isFinite).map(h=>[D,h]):[]});if(!U(a)){z(o);return}const i=a.map(([P])=>P),d=n.Mean,m=e.clf.lloa,b=e.clf.uloa,T=Math.min(...i),A=Math.max(...i),E={tooltip:{trigger:"axis",axisPointer:{type:"cross"},formatter(P){if(!P||!P.length)return"";const D=[],N=P.filter(h=>h&&h.seriesType==="scatter"&&h.value);if(N.length){const h=N[0].value[0],c=N.map(f=>f.value[1]).join(", ");D.push(`Average: ${h},<br/>Difference: ${c}`)}return P.filter(h=>h&&h.seriesType==="line"&&h.value!=null).forEach(h=>{const c=Array.isArray(h.value)?h.value[1]:h.value;D.push(`<b>${h.seriesName}</b>: ${c}`)}),D.join("<br/>")}},grid:{top:"5%",left:"5%",right:"5%",bottom:"20%",outerBoundsMode:"same",outerBoundsContain:"axisLabel"},dataZoom:[{type:"inside",xAxisIndex:0},{type:"slider",xAxisIndex:0},{type:"inside",yAxisIndex:0},{type:"slider",yAxisIndex:0}],xAxis:{type:"value",name:s,nameLocation:"middle",nameGap:30,min:T,max:A,axisLine:{onZero:!1},axisLabel:{formatter:function(P){return s==="Reference Temperature"?Number(P).toFixed(2):P}}},yAxis:{type:"value",name:r,nameLocation:"middle",nameGap:40},series:[{name:"Data",type:"scatter",symbolSize:6,data:a,itemStyle:{color:"#1e88e5"}},{name:"Mean Difference",type:"line",data:[[T,d],[A,d]],showSymbol:!1,lineStyle:{type:"solid",color:"#26a69a"}},{name:"+1.96 SD",type:"line",data:[[T,b],[A,b]],showSymbol:!1,lineStyle:{type:"dashed",color:"#ef5350"}},{name:"-1.96 SD",type:"line",data:[[T,m],[A,m]],showSymbol:!1,lineStyle:{type:"dashed",color:"#ef5350"}}]};o.setOption(E,!0)}catch(o){console.error("Error in plotVDA1:",o)}}function ar(t,e,n,s){try{if(!t)return;const r=G(t);if(!e||!Array.isArray(e.pts)){z(r);return}const o=e.pts.filter(b=>b!=null&&b.x!=null&&b.y!=null).flatMap(b=>{const T=Number(b.x);return Number.isFinite(T)?String(b.y).split(",").map(E=>Number(E.trim())).filter(Number.isFinite).map(E=>[T,E]):[]});if(!U(o)){z(r);return}const a=o.flat(),i=Math.min(...a),d=Math.max(...a),m={tooltip:{trigger:"axis",axisPointer:{type:"cross"},formatter(b){if(!b||!b.length)return"";const T=[],A=b.filter(E=>E&&E.seriesType==="scatter"&&E.value);if(A.length){const E=A[0].value[0],P=A.map(D=>D.value[1]).join(", ");T.push(`Measure: ${E},<br/>Reference: ${P}`)}return T.join("<br/>")}},grid:{top:"5%",left:"5%",right:"5%",bottom:"20%",outerBoundsMode:"same",outerBoundsContain:"axisLabel"},dataZoom:[{type:"inside",xAxisIndex:0},{type:"slider",xAxisIndex:0},{type:"inside",yAxisIndex:0},{type:"slider",yAxisIndex:0}],xAxis:{type:"value",name:n,nameLocation:"middle",nameGap:30,min:i,max:d},yAxis:{type:"value",name:s,nameLocation:"middle",nameGap:40,min:i,max:d},series:[{name:"Data",type:"scatter",symbolSize:6,data:o,itemStyle:{color:"#1e88e5"}},{name:"Identity Line",type:"line",data:[[i,i],[d,d]],showSymbol:!1,lineStyle:{type:"dashed",color:"#91CC75"}}]};r.setOption(m,!0)}catch(r){console.error("Error in plotVDA2:",r)}}function nr(t,e,n,s){try{if(!t)return;const r=G(t);if(!e||!Array.isArray(e.bins)||!Array.isArray(e.vals)){z(r);return}const o=e.vals.map(d=>typeof d=="object"&&d!==null?Number(d.me)||0:Number(d)||0),a=e.vals.map(d=>typeof d=="object"&&d!==null&&Number(d.sd)||0);if(e.bins.length===0||!U([o,a])){z(r);return}const i={tooltip:{trigger:"axis",textAlign:"left",extraCssText:"text-align:left;",axisPointer:{type:"shadow"},formatter:function(d){const m=d[0].dataIndex,b=e.bins[m],T=e.vals[m];let A=T.me?T.me:"-",E=T.sd?T.sd:"-",P=`Category ${b}`;return P+=`<br/><span style='color:#1976d2'>Mean</span>: ${A}`,P+=`<br/><span style='color:#ff9800'>Standard Deviation</span>: ${E}`,P}},legend:{data:["Mean","Standard Deviation"],top:10,right:10,orient:"horizontal"},grid:{top:"5%",right:"5%",left:"5%",bottom:"10%",outerBoundsMode:"same",outerBoundsContain:"axisLabel"},xAxis:{type:"value",name:s,position:"bottom",nameLocation:"middle",nameGap:28,splitLine:{lineStyle:{type:"dashed"}}},yAxis:{type:"category",name:"",axisLine:{show:!0},axisLabel:{show:!0},axisTick:{show:!0},splitLine:{show:!1},data:e.bins},series:[{name:"Mean",type:"bar",data:o,itemStyle:{color:"#1976d2"}},{name:"Standard Deviation",type:"bar",data:a,itemStyle:{color:"#ff9800"}}]};r.setOption(i,!0)}catch(r){console.error("Error in plotVDA3:",r)}}function sr(t,e,n,s){try{if(!t)return;const r=G(t);if(!e||!Array.isArray(e.bins)||!Array.isArray(e.vals)){z(r);return}const o=e.vals.map(i=>Number(i)||0);if(e.bins.length===0||!U(o)){z(r);return}const a={tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{top:"5%",left:"5%",right:"5%",bottom:"18%",outerBoundsMode:"same",outerBoundsContain:"axisLabel"},xAxis:{type:"category",name:n,nameLocation:"middle",nameGap:35,data:e.bins,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",name:s,nameLocation:"middle",nameGap:40,min:0},series:[{name:s,type:"bar",data:o,itemStyle:{color:"#ef5350"}}]};r.setOption(a,!0)}catch(r){console.error("Error in plotVDA4:",r)}}function ir(t,e,n){try{if(!t)return;const s=G(t);if(!Array.isArray(e)||e.length<5||!U(e)){z(s);return}const r={tooltip:{trigger:"item",axisPointer:{type:"shadow"},formatter(o){if(!o||!o.data||!Array.isArray(o.data))return"";const[,a,i,d,m,b]=o.data;return[`<b>${o.seriesName}</b>`,`Minimum: ${a}`,`First quartile (Q1): ${i}`,`Median: ${d}`,`Third quartile (Q3): ${m}`,`Maximum: ${b}`].join("<br/>")}},grid:{top:"5%",left:"5%",right:"5%",bottom:"10%",outerBoundsMode:"same",outerBoundsContain:"axisLabel"},xAxis:{type:"value",min:e[0]-5,max:e[4]+5,name:n,nameLocation:"middle",nameGap:30,axisLabel:{formatter:function(o){return Number.isInteger(o)?o:Number(o).toFixed(2)}}},yAxis:{type:"category",data:[""],axisLine:{show:!1},axisTick:{show:!1},axisLabel:{show:!1},splitLine:{show:!1}},series:[{name:"Box",type:"boxplot",data:[e],itemStyle:{color:"#42a5f5",borderColor:"#1e88e5"},boxWidth:[40,60]}]};s.setOption(r,!0)}catch(s){console.error("Error in plotVDA5:",s)}}function lr(t){function e(o){const a=String(o).trim().toLowerCase();return a==="f"||a==="female"?"f":a==="m"||a==="male"?"m":null}function n(o,a,i){let d;i<28?d="< 28 weeks":i<=31?d="28 to 31 weeks":i<=33?d="32 to 33 weeks":i<=36?d="34 to 36 weeks":i<=38?d="37 to 38 weeks":i<=40?d="39 to 40 weeks":d=">= 41 weeks",o[`${a}_count`]++,o.age_dist[d][a]++}const s={age_dist:{"< 28 weeks":{m:0,f:0},"28 to 31 weeks":{m:0,f:0},"32 to 33 weeks":{m:0,f:0},"34 to 36 weeks":{m:0,f:0},"37 to 38 weeks":{m:0,f:0},"39 to 40 weeks":{m:0,f:0},">= 41 weeks":{m:0,f:0}},f_count:0,m_count:0},r=new Set;try{if(!Array.isArray(t))return s;for(const o of t){const a=o?.uid,i=o?.age,d=o?.gender,m=e(d);if(i==null||!m)continue;const b=Number(i);if(Number.isFinite(b)){if(a!=null){if(r.has(a))continue;r.add(a)}n(s,m,b)}}return s}catch(o){return console.error("An exception occurred while processing cohort data:",o),s}}function cr(t){function r(c){if(typeof c!="string")return[null,null];const f=c.split("/");if(f.length!==2||f.some(w=>w.trim()===""))return[null,null];const[p,S]=f.map(Number);return Number.isFinite(p)&&Number.isFinite(S)?[p,S]:[null,null]}function o(c){try{if(!Array.isArray(c)||c.length===0)return{};const f={};for(const u of c)try{let v;const I=Number(u.ts);if(u.ts!==null&&u.ts!==""&&Number.isFinite(I))v=new Date(I*1e3);else{const _=String(u.ts).trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4}) (\d{2}):(\d{2}):(\d{2})$/);if(!_)throw new Error("Invalid datetime format");const[,y,k,O,R,$,V]=_,F=new Date(Number(O),Number(k),Number(y),Number(R),Number($),Number(V)),B=new Date(Number(O),Number(y),Number(k),Number(R),Number($),Number(V)),K=(H,q,X)=>H.getFullYear()===Number(O)&&H.getMonth()===X-1&&H.getDate()===q&&H.getHours()===Number(R)&&H.getMinutes()===Number($)&&H.getSeconds()===Number(V);if(K(F,Number(y),Number(k)))v=F;else if(K(B,Number(k),Number(y)))v=B;else throw new Error("Invalid date")}if(Number.isNaN(v.getTime()))throw new Error("Invalid datetime");const g=new Date(v.getFullYear(),v.getMonth(),v.getDate()),x=Math.floor(g.getTime()/1e3);f[x]=(f[x]||0)+1}catch(v){console.warn(`Skipping invalid datetime string: ${u}`,v)}if(Object.keys(f).length===0)return{};const p={};for(const[u,v]of Object.entries(f)){const I=new Date(Number(u)*1e3),g=(I.getDay()+6)%7,x=new Date(I.getFullYear(),I.getMonth(),I.getDate()-g),_=Math.floor(x.getTime()/1e3);p[_]||(p[_]={}),p[_][g]={cnt:v}}const S={week:{}};return Object.keys(p).map(Number).sort((u,v)=>u-v).forEach((u,v)=>{const I=new Date(u*1e3),g=new Date(I.getFullYear(),I.getMonth(),I.getDate()+6),x=Math.floor(I.getTime()/1e3),_=Math.floor(new Date(g.getFullYear(),g.getMonth(),g.getDate()+1).getTime()/1e3)-1,y=Object.values(p[u]).reduce((R,$)=>R+$.cnt,0),k=`w${v+1}`,O={ts:`${x} - ${_}`,cnt:y,day:{}};for(let R=0;R<7;R++){const $=new Date(I.getFullYear(),I.getMonth(),I.getDate()+R),V=new Date($.getFullYear(),$.getMonth(),$.getDate()+1),F=Math.floor($.getTime()/1e3),B=Math.floor(V.getTime()/1e3)-1,K=p[u][R]||{};O.day[`d${R+1}`]={ts:`${F} - ${B}`,cnt:K.cnt||0}}S.week[k]=O}),S}catch(f){return console.error("Error grouping datetime strings:",f),{}}}function a(c,f){function p(g,x){return!g.length||x===void 0?0:g.filter(y=>Math.abs(y)<=x).length/g.length*100}function S(g,x){if(x<=0)return NaN;const _=x/(x+g*g),y=w(_,x/2,.5);return g>=0?1-.5*y:.5*y}function w(g,x,_){if(g<=0)return 0;if(g>=1)return 1;const y=Math.exp(v(x+_)-v(x)-v(_)+x*Math.log(g)+_*Math.log1p(-g));return g<(x+1)/(x+_+2)?y*u(g,x,_)/x:1-y*u(1-g,_,x)/_}function u(g,x,_){const R=x+_,$=x+1,V=x-1;let F=1,B=1-R*g/$;Math.abs(B)<1e-300&&(B=1e-300),B=1/B;let K=B;for(let H=1;H<=200;H++){const q=2*H;let X=H*(_-H)*g/((V+q)*(x+q));B=1+X*B,Math.abs(B)<1e-300&&(B=1e-300),F=1+X/F,Math.abs(F)<1e-300&&(F=1e-300),B=1/B,K*=B*F,X=-(x+H)*(R+H)*g/((x+q)*($+q)),B=1+X*B,Math.abs(B)<1e-300&&(B=1e-300),F=1+X/F,Math.abs(F)<1e-300&&(F=1e-300),B=1/B;const pt=B*F;if(K*=pt,Math.abs(pt-1)<3e-14)break}return K}function v(g){const x=[676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,15056327351493116e-23];if(g<.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*g))-v(1-g);g-=1;let _=.9999999999998099;for(let k=0;k<x.length;k++)_+=x[k]/(g+k+1);const y=g+x.length-.5;return .5*Math.log(2*Math.PI)+(g+.5)*Math.log(y)-y+Math.log(_)}function I(g,x,_){const y=g.length;if(y===0)return[{me:"0.0",sd:"0.0",ci:"0.0",pv:"1.0",prop:_},{clf:{lloa:0,uloa:0},pts:x}];const k=g.reduce((tt,et)=>tt+et,0)/y;let O=0,R=0;y>1&&(O=g.reduce((tt,et)=>tt+(et-k)**2,0)/(y-1),R=Math.sqrt(O));let $=0,V=0,F=1,B=0;if(y>1&&R>0){const et=1.959963984540054*(R/Math.sqrt(y));V=k+et,$=k-et;const Kt=y-1,Yt=Math.sqrt(O/y),Xt=Math.abs(k/Yt);F=2*S(-Xt,Kt),B=Math.sqrt(g.reduce((Qt,Jt)=>Qt+Jt**2,0)/y)}const K=k-1.96*R,H=k+1.96*R,q=tt=>Number(tt.toFixed(2));return[{me:String(q(k)),sd:String(q(R)),ci:`${q($)} to ${q(V)} @ CL 95%`,pv:F<.01?"< 0.01":String(Number(F.toFixed(4))),rms:String(q(B)),prop:`${_.toFixed(2)}%`},{clf:{lloa:K,uloa:H},pts:x}]}try{const g=[],x=[];for(const O of c)try{const R=Number(O.value),$=Number(O.ref_value);if(!Number.isFinite(R)||!Number.isFinite($))continue;const V=R-$,F=(R+$)/2;g.push({x:F,y:V}),x.push(V)}catch{continue}const y={HR:4,SPO2:4,RR:2,SBP:8,DBP:8,TEMP:.5}[f?.toUpperCase()],k=p(x,y);return I(x,g,k)}catch(g){return console.error("Error calculating Bland-Altman statistics:",g),[{},{clf:{lloa:0,uloa:0},pts:[]}]}}function i(c){const f=[];for(const p of c)try{const S=Number(p.value),w=Number(p.ref_value);if(!Number.isFinite(S)||!Number.isFinite(w))continue;f.push({x:S,y:w})}catch{continue}return{pts:f}}function d(c,f){function p(_){const y=Number(_);return _==null||_===""||!Number.isFinite(y)?null:y}function S(_,y){_<100?y.brady++:_<=160?y.norm++:y.tachy++}function w(_,y){_<95?y.low++:y.norm++}function u(_,y){_<30?y.brady++:_<=60?y.eup++:y.tachy++}function v(_,y,k){_<90||y<60?k.low++:_>=90&&_<=120&&y>=60&&y<=80?k.norm++:_>=120&&_<130&&y<80?k.elv++:_>=130&&_<=139||y>=80&&y<=89?k.h1++:(_>=140||y>=90)&&k.h2++}function I(_,y){_<36.5?y.low++:_<=37.5?y.norm++:y.high++}const x={hr:{counts:{brady:0,norm:0,tachy:0,tot:0},categorize:S},spo2:{counts:{low:0,norm:0,tot:0},categorize:w},rr:{counts:{brady:0,eup:0,tachy:0,tot:0},categorize:u},temp:{counts:{low:0,norm:0,high:0,tot:0},categorize:I},sbp:{counts:{elv:0,h1:0,h2:0,low:0,norm:0,tot:0}},dbp:{counts:{elv:0,h1:0,h2:0,low:0,norm:0,tot:0}}}[f.toLowerCase()];try{if(!x)return{};for(const _ of c)if(f==="sbp"||f==="dbp"){const[y,k]=r(_.bp);y!==null&&k!==null&&(x.counts.tot++,v(y,k,x.counts))}else{const y=p(_.value);y!==null&&(x.counts.tot++,x.categorize(y,x.counts))}return x.counts}catch(_){return console.error(`Error processing ${f} categories:`,_),x.counts}}function m(c){const f=[];for(const w of c){const u=Number(w.value),v=Number(w.ref_value);!Number.isFinite(u)||!Number.isFinite(v)||f.push(u-v)}function p(w,u){if(!w.length)return null;const v=(w.length-1)*u,I=Math.floor(v),g=v-I;return I+1<w.length?w[I]+g*(w[I+1]-w[I]):w[I]}function S(w){if(!w.length)return[null,null,null,null,null];const u=[...w].sort((y,k)=>y-k),v=u[0],I=u[u.length-1],g=p(u,.25),x=p(u,.5),_=p(u,.75);return[v,g,x,_,I]}return S(f)}const b={HR:[["> 160","> 160",160,!1,null,!1],["100 - 160","100 - 160",100,!0,160,!0],["< 100","< 100",null,!1,100,!1]],SPO2:[[">= 95",">= 95",95,!0,null,!1],["< 95","< 95",null,!1,95,!1]],RR:[["> 60","> 60",60,!1,null,!1],["30 - 60","30 - 60",30,!0,60,!0],["< 30","< 30",null,!1,30,!1]],SBP:[[">= 140",">= 140",140,!0,null,!1],["130 - 139","130 - 139",130,!0,139,!0],["120 - 129","120 - 129",120,!0,129,!0],["90 - 119","90 - 119",90,!0,119,!0],["< 90","< 90",null,!1,90,!1]],DBP:[[">= 90",">= 90",90,!0,null,!1],["80 - 89","80 - 89",80,!0,89,!0],["60 - 79","60 - 79",60,!0,79,!0],["< 60","< 60",null,!1,60,!1]],TEMP:[["> 37.5","> 37.5",37.5,!1,null,!1],["36.5 - 37.5","36.5 - 37.5",36.5,!0,37.5,!0],["< 36.5","< 36.5",null,!1,36.5,!1]]};function T(c){const f=String(c).toUpperCase();return b[f]||[]}function A(c,f,p,S,w){const u=f===null||c>f||p&&c===f,v=S===null||c<S||w&&c===S;return u&&v}function E(c,f){for(const[,p,S,w,u,v]of f)if(A(c,S,w,u,v))return p;return null}function P(c){try{const f=c.value!==null&&c.value!==void 0?Number(c.value):null,p=c.ref_value!==null&&c.ref_value!==void 0?Number(c.ref_value):null;return!Number.isFinite(f)||!Number.isFinite(p)?[null,null]:[f,p]}catch{return[null,null]}}function D(c){const f=c.length;let p=0,S=0;if(f>0){p=c.reduce((u,v)=>u+v,0)/f;const w=f>1?c.reduce((u,v)=>u+(v-p)**2,0)/(f-1):0;S=Math.sqrt(w)}return{cnt:f,me:String(Number(p.toFixed(2))),sd:String(Number(S.toFixed(2)))}}function N(c,f){const p=T(f),S=p.map(w=>w[0]);try{const w=Object.fromEntries(S.map(v=>[v,[]]));for(const v of c){const[I,g]=P(v);if(I===null||g===null)continue;const x=E(g,p);x!==null&&w[x]&&w[x].push(I-g)}const u=S.map(v=>D(w[v]||[]));return{bins:S,vals:u}}catch(w){return console.error("An exception occurred while processing plot3:",w),{bins:S,vals:{}}}}function h(c,f){const p=f==="temp"?.5:1,S=y=>String(Number((y*p).toFixed(10))),w=[];for(const y of c){const k=Number(y.value),O=Number(y.ref_value);!Number.isFinite(k)||!Number.isFinite(O)||w.push(k-O)}if(!w.length)return{bins:[],vals:[]};const u=Math.min(...w),v=Math.max(...w);if(Math.abs(u-v)<1e-9){const y=Math.round(u/p);return{bins:[S(y)],vals:[w.length]}}const I=Math.floor(u/p),g=Math.ceil(v/p),x=[],_=[];for(let y=I;y<=g;y++)x.push(S(y)),_.push(0);for(const y of w){let k=Math.round(y/p);k=Math.max(I,Math.min(g,k)),_[k-I]++}return{bins:x,vals:_}}try{const c={hr:{},sbp:{},dbp:{},temp:{},rr:{},spo2:{}},f={hr:[],sbp:[],dbp:[],temp:[],rr:[],spo2:[]},p={hr:[],sbp:[],dbp:[],temp:[],rr:[],spo2:[]},S=Object.keys(f),w=u=>u!==""&&u!=null&&Number.isFinite(Number(u));for(const u of t){const v=r(u.bp),I=r(u.ref_bp);for(const g of S){let x,_,y=["hr","rr","spo2"].includes(g)?Number(u.ts):null;if(g==="sbp"||g==="dbp"){const O=g==="sbp"?0:1;x=v[O],_=I[O]}else x=u[g],_=u[`ref_${g}`];const k=!["hr","spo2","rr"].includes(g)||g==="rr"&&y!==null&&y>=1798050600||g==="hr"&&y!==null&&y>=1796841e3||g==="spo2"&&y!==null&&y>=1797273e3;w(x)&&w(_)&&k&&f[g].push({ts:u.ts,value:x,ref_value:_}),w(x)&&p[g].push({ts:u.ts,value:x})}}for(const u in c){const v=f[u],I=p[u];c[u].weekDist=o(I);const[g,x]=a(v,u);c[u].table=g,c[u].plot2=x,c[u].plot1=d(I,u),c[u].plot3=m(v),c[u].plot4=N(v,u),c[u].plot5=h(v,u),c[u].plot6=i(v)}return c}catch(c){return console.error("Error processing vitals accuracy section:",c),null}}const fr=["hr","ref_hr","spo2","ref_spo2","bp","ref_bp","rr","ref_rr","temp","ref_temp"];function ur(t,e){function n(o){if(!o)return"";const a=String(o).trim().toLowerCase();return["m","male"].includes(a)?"M":["f","female"].includes(a)?"F":"O"}function s(o){if(o==null||o==="")return"";if(typeof o=="string"){if(o=o.trim(),!o)return"";const i=o.match(/^([-+]?(?:\d+(?:\.\d*)?|\.\d+))\s*[A-Za-z%°]*$/);i&&(o=i[1])}if(["0","00","0/0","00/00","--°C"].includes(o)||o===0)return"";const a=Number(o);return Number.isFinite(a)?a:o}const r=[];try{return!t||typeof t!="object"||!e||typeof e!="object"?(console.log("Vital data or patient data is missing or invalid."),r):(Object.entries(e).forEach(([o,a])=>{if(!t[o]){console.log(`No vital data found for patient UUID: ${o}`);return}if(!a||typeof a!="object"){console.log(`Invalid patient information for patient UUID: ${o}`);return}if(!("age"in a)){console.log(`Age information missing for patient UUID: ${o}`);return}if(!("gender"in a)){console.log(`Gender information missing for patient UUID: ${o}`);return}if(!("docId"in a)){console.log(`docId information missing for patient UUID: ${o}`);return}const i=t[o];if(!i||typeof i!="object"){console.log(`Invalid vital data for patient UUID: ${o}`);return}Object.entries(i).forEach(([d,m])=>{if(!m||typeof m!="object")return;const b={ts:d,uid:o,age:a.age,gender:n(a.gender),docId:a.docId,hr:s(m.hr??""),ref_hr:s(m.ref_hr??""),spo2:s(m.spo2??""),ref_spo2:s(m.ref_spo2??""),bp:s(m.bp??""),ref_bp:s(m.ref_bp??""),rr:s(m.rr??""),ref_rr:s(m.ref_rr??""),temp:s(m.temp??""),ref_temp:s(m.ref_temp??"")};fr.every(T=>b[T]===""||b[T]===null)||r.push(b)})}),r)}catch(o){return console.error("An exception occurred while preprocessing data:",o),r}}const dr={HR:{idPrefix:"VDAHR",xAxisLabel1:"heart Rate in bpm",yAxisLabel1:"Error",xAxisLabel2:"Measured Heart Rate",yAxisLabel2:"Reference Heart Rate",xAxisLabel3:"",yAxisLabel3:"Heart Rate in bpm",xAxisLabel4:"Error in bpm",yAxisLabel4:"Samples",xAxisLabel5:"Error in bpm",yAxisLabel5:"Samples"},SPO2:{idPrefix:"VDASPO2",xAxisLabel1:"SPO2 in %",yAxisLabel1:"Error",xAxisLabel2:"Measured SPO2",yAxisLabel2:"Reference SPO2",xAxisLabel3:"",yAxisLabel3:"SPO2 in %",xAxisLabel4:"Error in %",yAxisLabel4:"Samples",xAxisLabel5:"Error in %",yAxisLabel5:"Samples"},RR:{idPrefix:"VDARR",xAxisLabel1:"Respiratory Rate in BrPM",yAxisLabel1:"Error",xAxisLabel2:"Measured Respiratory Rate",yAxisLabel2:"Reference Respiratory Rate",xAxisLabel3:"",yAxisLabel3:"Respiratory Rate in BrPM",xAxisLabel4:"Error in BrPM",yAxisLabel4:"Samples",xAxisLabel5:"Error in BrPM",yAxisLabel5:"Samples"},SBP:{idPrefix:"VDASBP",xAxisLabel1:"Refrence SBP",yAxisLabel1:"Error in mmHg",xAxisLabel2:"Measured SBP",yAxisLabel2:"Reference SBP",xAxisLabel3:"",yAxisLabel3:"SBP in mmHg",xAxisLabel4:"Error in mmHg",yAxisLabel4:"Samples",xAxisLabel5:"Error in mmHg",yAxisLabel5:"Samples"},DBP:{idPrefix:"VDADBP",xAxisLabel1:"Reference DBP",yAxisLabel1:"Error in mmHg",xAxisLabel2:"Measured DBP",yAxisLabel2:"Reference DBP",xAxisLabel3:"",yAxisLabel3:"DBP in mmHg",xAxisLabel4:"Error in mmHg",yAxisLabel4:"Samples",xAxisLabel5:"Error in mmHg",yAxisLabel5:"Samples"},TEMP:{idPrefix:"VDATEMP",xAxisLabel1:"Reference Temperature",yAxisLabel1:"Error in °C",xAxisLabel2:"Measured Temperature",yAxisLabel2:"Reference Temperature",xAxisLabel3:"",yAxisLabel3:"Temperature in °C",xAxisLabel4:"Error in °C",yAxisLabel4:"Samples",xAxisLabel5:"Error in °C",yAxisLabel5:"Samples"}};async function mr(t){try{const e=localStorage.getItem("doc_registerId"),s=Ft(bt(vt,"/patients"),se("docId"),ie(e)),r=await ht(s),o={},a={};let i=[];const d="/icu_svasthya_ref";if(r.exists()){const m=[];r.forEach(b=>{const T=b.val(),A=b.key;o[A]={age:T.age,gender:T.gender,docId:T.docId};const E=bt(vt,`${d}/${A}`),P=ht(E).then(D=>{D.exists()?a[A]=D.val():console.log(`No vital data found for patient UUID: ${A}`)});m.push(P)}),await Promise.all(m),i=ur(a,o),Promise.all([gr(i),yr(i,t)])}else console.log("No patients found.");return pr(),i}catch(e){console.error("Error fetching data from Firebase:",e);return}}function pr(){if(window.__echartsResizeListenerAttached)return;window.__echartsResizeListenerAttached=!0;const t=()=>{document.querySelectorAll(".echart-container").forEach(n=>{if(!n.clientWidth||!n.clientHeight)return;const s=At(n);s&&s.resize()})};window.addEventListener("resize",t),t()}function yr(t,e){try{const n=cr(t),s=(r,o)=>{const a=n?.[r];return r=="sbp"||r=="dbp"?{table:{Mean:"--","Standard deviation σ":"--","Confidence Interval (for mean error)":"--","P value":"--","RMS Error":"--",[o]:"--"}}:{weekDist:a?.weekDist,plot1:a?.plot1,plot2:a?.plot2,plot3:a?.plot3,plot4:a?.plot4,plot5:a?.plot5,plot6:a?.plot6,table:{Mean:a?.table?.me??"--","Standard deviation σ":a?.table?.sd??"--","Confidence Interval (for mean error)":a?.table?.ci??"--","P value":a?.table?.pv??"--","RMS Error":a?.table?.rms??"--",[o]:a?.table?.prop??"--"}}};e({HR:s("hr","Proportion of samples within ±4 BPM"),SPO2:s("spo2","Proportion of samples within ±4 %"),RR:s("rr","Proportion of samples within ±2 BrPM "),SBP:s("sbp","Proportion of samples within ±8 mmHg"),DBP:s("dbp","Proportion of samples within ±8 mmHg"),TEMP:s("temp","Proportion of samples within ±0.5 °C")})}catch(n){console.error("Error in computeSectionVitalsAccuracySection",n)}}function gr(t){try{const e=lr(t);Promise.all([Uo(document.getElementById("PCDNOP"),e.m_count,e.f_count),Go(document.getElementById("PCDADMF"),e.age_dist)])}catch(e){console.error("Error in computeSectionTrialCohortData:",e)}}function br(t){return new Promise(e=>{if(t?.aborted){e(!1);return}const n=requestAnimationFrame(()=>{t?.removeEventListener("abort",s),e(!0)}),s=()=>{cancelAnimationFrame(n),e(!1)};t?.addEventListener("abort",s,{once:!0})})}async function hr(t,e,n,s){const r=dr[t];if(!r)return;const o=e?.[t],a=document.getElementById(`${r.idPrefix}1`),i=()=>{t==="HR"?Jo(a,o?.plot1):t==="SPO2"?Zo(a,o?.plot1):t==="RR"?tr(a,o?.plot1):t==="SBP"||t==="DBP"?er(a,o?.plot1):t==="TEMP"&&or(a,o?.plot1)},d=async(...m)=>await br(s)?(m.forEach(b=>b()),!0):!1;await d(()=>Xo(document.getElementById(`${r.idPrefix}0`),{week_dist:o?.weekDist?.week},document.getElementById(`${r.idPrefix}day`),n),i)&&await d(()=>rr(document.getElementById(`${r.idPrefix}2`),o?.plot2,o?.table,r.xAxisLabel1,r.yAxisLabel1),()=>ir(document.getElementById(`${r.idPrefix}3`),o?.plot3,r.xAxisLabel4))&&await d(()=>nr(document.getElementById(`${r.idPrefix}4`),o?.plot4,r.xAxisLabel4,r.yAxisLabel4),()=>sr(document.getElementById(`${r.idPrefix}5`),o?.plot5,r.xAxisLabel5,r.yAxisLabel5),()=>ar(document.getElementById(`${r.idPrefix}6`),o?.plot6,r.xAxisLabel2,r.yAxisLabel2))}const xr={"clinical trial progress":Pe,"trial completion status":Ee,"trial progression":Pt,"vitals distribution":yt,"vital distribution":yt,"heart rate":Le,spo2:Ct,"respiratory rate":Ct,"blood pressure":Ie,temperature:Ae,"trial cohort":Se,"cohort size":we,"cohort age distribution":Te,"vitals accuracy":kt,"vitals accuracy & clinical trial progress":kt,"medical regulatory standard":_e,"clinical trials accuracy":ve,"bland-altman plot":yt,"box and whisker plot":xe,"error distribution":Pt,"error histogram":he,"correlation plot":be};function ut(t){return xr[String(t).trim().toLowerCase()]}function J({text:t,size:e,type:n="normal"}){const s=ut(t),r={main:{fontWeight:700,color:"rgb(0, 69, 139)",textTransform:"uppercase",letterSpacing:"1px",lineHeight:1.2,fontSize:{xs:"0.9rem",sm:e==="h5"?"1.25rem":"1rem"}},normal:{fontWeight:650,color:"#355267",letterSpacing:"0.1px",fontSize:{xs:"0.78rem",sm:"1rem"}}};return l.jsxs(at,{variant:e,component:"div",gutterBottom:!0,sx:{display:"flex",alignItems:"center",justifyContent:"center",gap:.75,whiteSpace:"nowrap",...r[n]},children:[s&&l.jsx(s,{"aria-hidden":"true",sx:{fontSize:"1em",flexShrink:0,color:"primary.main"}}),t]})}function vr(){return l.jsxs(L,{id:"TrialCohortSection",sx:{position:"relative",display:"flex",flexDirection:"column",gap:2,p:{xs:1.5,sm:2},pt:4,mb:2,scrollMarginTop:{xs:190,sm:110},background:"linear-gradient(145deg, #FFFFFF 0%, #F6F9FC 70%, #EDF4FA 100%)",border:"1px solid #C8D8EA",borderRadius:3,boxShadow:"0 10px 34px rgba(0,69,139,0.08)"},children:[l.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(J,{text:"Trial Cohort",size:"h5",type:"main"})}),l.jsx(L,{sx:{mb:.5}}),l.jsxs(L,{sx:{display:"flex",flexDirection:{xs:"column",md:"row"},gap:2},children:[l.jsx(L,{sx:{flexBasis:{xs:"100%",md:"20%"},flexGrow:0},children:l.jsxs(L,{sx:{position:"relative",border:1,borderColor:"#C8D8EA",borderRadius:2,pt:2,display:"flex",justifyContent:"center",alignItems:"center"},children:[l.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(J,{text:"Cohort size",size:"subtitle1",type:"normal"})}),l.jsx(L,{id:"PCDNOP",className:"echart-container",sx:{width:"100%",minHeight:{xs:200,sm:240},p:{xs:.5,sm:1}}})]})}),l.jsx(L,{sx:{flexBasis:{xs:"100%",md:"80%"},flexGrow:0,minWidth:0},children:l.jsxs(L,{sx:{position:"relative",border:1,borderColor:"#C8D8EA",borderRadius:2,pt:2,display:"flex",justifyContent:"center",alignItems:"center"},children:[l.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(J,{text:"Cohort age distribution",size:"subtitle1",type:"normal"})}),l.jsx(L,{id:"PCDADMF",className:"echart-container",sx:{width:"100%",minHeight:{xs:200,sm:240},p:{xs:.5,sm:1}}})]})})]})]})}function Rt({data:t,header:e}){const n=e?ut(e):null,s=t?Object.entries(t):[];let r=e,o=s,a=null;if(!e&&s.length>0){const[i,d]=s[0];a=[i,d],o=s.slice(1)}return l.jsx(ke,{component:Ce,sx:{p:{xs:.25,sm:.5}},children:l.jsxs(De,{sx:{width:"100%"},size:"small","aria-label":"vitals accuracy table",children:[l.jsx(Ne,{children:r?l.jsx(lt,{children:l.jsxs(ot,{colSpan:2,align:"center",sx:{backgroundColor:"#222",color:"white",fontWeight:"bold",fontSize:16},children:[n&&C.createElement(n,{"aria-hidden":"true",sx:{mr:.75,verticalAlign:"middle",fontSize:"1em"}}),r]})}):a?l.jsxs(lt,{sx:{backgroundColor:"#222"},children:[l.jsxs(ot,{sx:{color:"white",fontWeight:"bold"},children:[(()=>{const i=ut(a[0]);return i?l.jsx(i,{"aria-hidden":"true",sx:{mr:.75,verticalAlign:"middle",fontSize:"1em"}}):null})(),a[0]]}),l.jsx(ot,{align:"right",sx:{color:"white",fontWeight:"bold"},children:a[1]})]}):null}),l.jsx(je,{children:o.length===0?l.jsx(lt,{children:l.jsx(ot,{colSpan:2,align:"center",children:"No data available"})}):o.map(([i,d])=>l.jsxs(lt,{children:[l.jsxs(ot,{component:"th",scope:"row",children:[(()=>{const m=ut(i);return m?l.jsx(m,{"aria-hidden":"true",sx:{mr:.75,verticalAlign:"middle",fontSize:"1em"}}):null})(),i]}),l.jsx(ot,{align:"right",children:d})]},i))})]})})}function rt({id:t,table_data:e,data:n,isVisible:s=!0,isDailyChartVisible:r=!1,dailyWeekLabel:o=""}){const a=[{name:"Weekly Data Points",idNumber:0},{name:"Vital Distribution",idNumber:1},{name:"Bland-Altman Plot",idNumber:2},{name:"Box and Whisker Plot",idNumber:3},{name:"Error Distribution",idNumber:4},{name:"Error Histogram",idNumber:5},{name:"Correlation Plot",idNumber:6}];if(C.useEffect(()=>{const T=requestAnimationFrame(()=>{[t+"0",t+"day"].forEach(A=>{const E=document.getElementById(A);E?.clientWidth&&E.clientHeight&&At(E)?.resize()})});return()=>cancelAnimationFrame(T)},[t,r,s]),!s)return null;const i=a.slice(1),d=a[0],m={position:"relative",mt:2,minWidth:0,minHeight:{xs:300,sm:400},border:1,borderRadius:2,borderColor:"#C8D8EA",backgroundColor:"#FFFFFF",boxShadow:"0 6px 20px rgba(0,69,139,0.05)"},b=o?`${o} - Daily Data Points`:"Daily Data Points";return l.jsxs(L,{id:t,sx:{display:"block"},children:[l.jsxs(L,{sx:{display:"grid",gridTemplateColumns:r?{xs:"1fr",sm:"repeat(2, minmax(0, 1fr))"}:"1fr",gap:2},children:[l.jsxs(L,{sx:m,children:[l.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(J,{text:d.name,size:"subtitle1",type:"normal"})}),l.jsx(L,{id:t+d.idNumber,className:"echart-container",sx:{width:"100%",height:{xs:300,sm:400},p:{xs:.5,sm:1},display:"flex",justifyContent:"center",alignItems:"center"}})]}),l.jsxs(L,{sx:{...m,display:r?"block":"none"},children:[l.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(J,{text:b,size:"subtitle1",type:"normal"})}),l.jsx(L,{id:t+"day",className:"echart-container",sx:{width:"100%",height:{xs:300,sm:400},p:{xs:.5,sm:1},display:"flex",justifyContent:"center",alignItems:"center"}})]})]}),l.jsxs(L,{sx:{width:"100%",display:"grid",gridTemplateColumns:{xs:"1fr",sm:"repeat(2, minmax(0, 1fr))"},marginLeft:"auto",marginRight:"auto",gap:2,mt:2},children:[l.jsx(Rt,{data:e}),l.jsx(Rt,{data:n,header:"Clinical Trials Accuracy"})]}),l.jsx(L,{sx:{display:"grid",gridTemplateColumns:{xs:"1fr",sm:"repeat(2, minmax(0, 1fr))"},gap:2,mt:2},children:i.map((T,A)=>{const E=i.length%2===1,P=A===i.length-1;return l.jsxs(L,{sx:{position:"relative",mt:2,minWidth:0,minHeight:{xs:300,sm:400},border:1,borderRadius:2,borderColor:"#C8D8EA",backgroundColor:"#FFFFFF",boxShadow:"0 6px 20px rgba(0,69,139,0.05)",...E&&P&&{gridColumn:{xs:"auto",sm:"1 / span 2"},justifySelf:"center",width:{xs:"100%",sm:"50%"}}},children:[l.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(J,{text:T.name,size:"subtitle1",type:"normal"})}),l.jsx(L,{id:t+T.idNumber,className:"echart-container",sx:{width:"100%",height:{xs:300,sm:400},p:{xs:.5,sm:1},display:"flex",justifyContent:"center",alignItems:"center"}})]},T.idNumber)})})]})}function _r({selectedVital:t,onVitalChange:e,vdaMetrics:n}){const[s,r]=C.useState(!1),[o,a]=C.useState(""),i=["HR","SPO2","RR","SBP","DBP","TEMP"],d=Math.max(0,i.indexOf(t)),m={HR:{"Medical Regulatory Standard":"ISO 80601-2-61:2017","RMS Error":"< 4%"},SPO2:{"Medical Regulatory Standard":"ISO 80601-2-61:2017","RMS Error":"< 4%"},RR:{"Medical Regulatory Standard":"IEC 60601-2-27","RMS Error":"< 2BrPM"},SBP:{"Medical Regulatory Standard":"NIBP: ISO 81060-3:2022","Mean Error":"< +/- 5mmHg",SD:"< 8 mmHg"},DBP:{"Medical Regulatory Standard":"NIBP: ISO 81060-3:2022","Mean Error":"< +/- 5mmHg",SD:"< 8 mmHg"},TEMP:{"Medical Regulatory Standard":"ISO 80601-2-61:2017","RMS Error":"< 0.1°C"}};return C.useEffect(()=>{const b=new AbortController;return hr(t,n,(T,A)=>{r(T),A&&a(A)},b.signal).catch(T=>{console.error("Error rendering vitals accuracy charts:",T)}),()=>b.abort()},[t,n]),l.jsxs(L,{id:"section3",sx:{position:"relative",display:"flex",flexDirection:"column",gap:2,p:{xs:1.5,sm:2},pt:4,mb:2,scrollMarginTop:{xs:190,sm:110},border:"1px solid #C8D8EA",background:"linear-gradient(145deg, #FFFFFF 0%, #F6F9FC 70%, #EDF4FA 100%)",boxShadow:"0 10px 34px rgba(0,69,139,0.08)",borderRadius:3},children:[l.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(J,{text:"Vitals accuracy & Clinical Trial Progress",size:"h5",type:"main"})}),l.jsx(L,{sx:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",border:"1px solid #C8D8EA",borderRadius:3,p:{xs:1,sm:2}},children:l.jsxs(L,{sx:{width:"100%",textAlign:"center",alignItems:"center",position:"relative"},children:[l.jsx(L,{sx:{mb:2,display:"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center",gap:2},children:l.jsx(L,{sx:{flex:1}})}),l.jsx(L,{sx:{position:{xs:"relative",sm:"absolute"},top:{xs:"auto",sm:0},left:{xs:"auto",sm:"50%"},transform:{xs:"none",sm:"translate(-50%, -50%)"},width:{xs:"100%",sm:"auto"},maxWidth:"calc(100% - 16px)",mx:{xs:"auto",sm:0},mb:{xs:1,sm:0},bgcolor:"background.paper",px:1,borderRadius:2,zIndex:3,boxShadow:0},children:l.jsx(Me,{value:d,onChange:(b,T)=>{e({target:{value:i[T]??i[0]}})},variant:"scrollable",scrollButtons:"auto","aria-label":"Vitals Tabs",sx:{"& .MuiTab-root":{textTransform:"none",fontWeight:700,color:"#60777D",minWidth:{xs:58,sm:72}},"& .Mui-selected":{color:"rgb(0, 69, 139)"},"& .MuiTabs-indicator":{backgroundColor:"rgb(0, 69, 139)",height:3,borderRadius:3}},children:i.map(b=>l.jsx(Re,{label:b},b))})}),l.jsx(L,{id:"VDA",sx:{width:"100%",overflow:"hidden",mt:{xs:0,sm:"2rem"}},children:l.jsxs(L,{sx:{width:"100%"},children:[l.jsx(L,{sx:{flex:`0 0 ${100/i.length}%`,minWidth:0},children:l.jsx(rt,{id:"VDAHR",table_data:m.HR,data:n?.HR?.table,isVisible:t==="HR",isDailyChartVisible:s,dailyWeekLabel:o})}),l.jsx(L,{sx:{flex:`0 0 ${100/i.length}%`,minWidth:0},children:l.jsx(rt,{id:"VDASPO2",table_data:m.SPO2,data:n?.SPO2?.table,isVisible:t==="SPO2",isDailyChartVisible:s,dailyWeekLabel:o})}),l.jsx(L,{sx:{flex:`0 0 ${100/i.length}%`,minWidth:0},children:l.jsx(rt,{id:"VDARR",table_data:m.RR,data:n?.RR?.table,isVisible:t==="RR",isDailyChartVisible:s,dailyWeekLabel:o})}),l.jsx(L,{sx:{flex:`0 0 ${100/i.length}%`,minWidth:0},children:l.jsx(rt,{id:"VDASBP",table_data:m.SBP,data:n?.SBP?.table,isVisible:t==="SBP",isDailyChartVisible:s,dailyWeekLabel:o})}),l.jsx(L,{sx:{flex:`0 0 ${100/i.length}%`,minWidth:0},children:l.jsx(rt,{id:"VDADBP",table_data:m.DBP,data:n?.DBP?.table,isVisible:t==="DBP",isDailyChartVisible:s,dailyWeekLabel:o})}),l.jsx(L,{sx:{flex:`0 0 ${100/i.length}%`,minWidth:0},children:l.jsx(rt,{id:"VDATEMP",table_data:m.TEMP,data:n?.TEMP?.table,isVisible:t==="TEMP",isDailyChartVisible:s,dailyWeekLabel:o})})]})})]})})]})}function Tr(t){localStorage.removeItem("doc_uid"),localStorage.removeItem("doc_registerId"),t("/")}const gt=[{id:"section3",label:"Accuracy"},{id:"TrialCohortSection",label:"Cohort"}];function wr({dashboardData:t}){const e=Bt(),[n,s]=C.useState(gt[0].id),r=C.useRef(null),o=a=>{const i=document.getElementById(a);if(i){r.current=a;const d=window.innerWidth<600?180:96,m=i.getBoundingClientRect().top+window.pageYOffset-d;window.scrollTo({top:m,behavior:"smooth"})}};return C.useEffect(()=>{const a=gt.map(({id:m})=>document.getElementById(m)).filter(Boolean);if(!a.length)return;const i=()=>{const m=window.innerHeight*.35,b=a.find(A=>A.id===r.current);if(b&&b.getBoundingClientRect().top>m)return;r.current=null;const T=a.map(A=>({id:A.id,top:A.getBoundingClientRect().top})).filter(A=>A.top<=m);s(T.length?T.reduce((A,E)=>E.top>A.top?E:A).id:a[0].id)};i();const d=()=>{r.current=null,i()};return window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("resize",i),window.addEventListener("scrollend",d),()=>{window.removeEventListener("scroll",i),window.removeEventListener("resize",i),window.removeEventListener("scrollend",d)}},[]),l.jsxs(L,{sx:{position:"sticky",top:{xs:8,sm:16},zIndex:1100,display:"grid",gridTemplateColumns:{xs:"1fr auto",sm:"minmax(0, 1fr) auto minmax(0, 1fr)"},alignItems:"center",columnGap:{xs:1,sm:2},rowGap:{xs:1,sm:0},mb:3,px:{xs:1.25,sm:2},py:1,borderRadius:3,border:"1px solid rgba(255,255,255,0.16)",backgroundColor:"rgb(0, 69, 139)",color:"#ffffff",boxShadow:"0 10px 30px rgba(18,61,73,0.18)"},children:[l.jsxs(L,{sx:{display:"flex",alignItems:"center",gap:1.5,gridColumn:"1 / 2",gridRow:"1 / 2"},children:[l.jsx(L,{component:"img",src:qt,alt:"SVASTHYa logo",sx:{height:{xs:34,sm:40},width:{xs:34,sm:40},borderRadius:1,objectFit:"contain"}}),l.jsxs(at,{variant:"h6",sx:{fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",fontSize:{xs:"0.95rem",sm:"1.25rem"}},children:["SVASTHYA",l.jsx("sup",{style:{fontSize:"0.55em",marginLeft:"0.15rem"},children:"TM"})]})]}),l.jsx(L,{component:"nav","aria-label":"Dashboard sections",sx:{display:"flex",width:{xs:"100%",sm:"auto"},gap:.5,gridColumn:{xs:"1 / -1",sm:"2 / 3"},gridRow:{xs:"2 / 3",sm:"1 / 2"},justifySelf:"center",justifyContent:"center"},children:gt.map(a=>l.jsx(xt,{color:"inherit","aria-current":n===a.id?"location":void 0,onClick:()=>{s(a.id),o(a.id)},sx:{flex:"1 0 auto",minWidth:82,textTransform:"none",fontWeight:700,borderRadius:3,borderColor:"rgba(255,255,255,0.78)","&:hover":{borderColor:"#ffffff",backgroundColor:"rgba(255,255,255,0.12)"},...n===a.id&&{backgroundColor:"#ffffff",color:"rgb(0, 69, 139)",borderColor:"#ffffff","&:hover":{backgroundColor:"#EAF3FB",borderColor:"#EAF3FB"}}},children:a.label},a.id))}),l.jsx(L,{sx:{display:"flex",alignItems:"center",justifySelf:"end",gridColumn:{xs:"2 / 3",sm:"3 / 4"},gridRow:"1 / 2",gap:{xs:.5,sm:1}},children:l.jsx(xt,{variant:"outlined",color:"inherit","aria-label":"Log out",title:"Log out",onClick:()=>{Tr(e)},sx:{borderColor:"rgba(255,255,255,0.78)",color:"#ffffff",textTransform:"none",fontWeight:500,minWidth:40,px:{xs:1,sm:1.5},"&:hover":{borderColor:"#BBDEFB",backgroundColor:"rgba(187,222,251,0.15)"}},children:l.jsx(Be,{})})})]})}function Sr(){return l.jsxs(L,{component:"footer",sx:{display:"flex",flexDirection:{xs:"column",sm:"row"},justifyContent:"space-between",alignItems:{xs:"flex-start",sm:"center"},gap:{xs:.5,sm:0},mt:3,px:{xs:1,sm:2},py:1.5,borderTop:"1px solid #DDE8E6",color:"text.secondary"},children:[l.jsx(at,{variant:"body2",color:"text.secondary",children:"© Copyright Samasti Health Technologies Ltd. All Rights Reserved"}),l.jsx(at,{variant:"body2",color:"text.secondary",children:"Version 0.1.2"})]})}function Ar(){const[t,e]=C.useState(null),[n,s]=C.useState([]),[r,o]=C.useState("HR"),[a,i]=C.useState(!0);C.useEffect(()=>{async function m(){i(!0);const b=await mr(e);s(b),i(!1)}m()},[]);const d=m=>{o(m.target.value)};return l.jsxs(L,{sx:{px:{xs:1.25,sm:2,lg:3},py:{xs:1.25,sm:2},minHeight:"100vh",background:"radial-gradient(circle at 8% 2%, rgba(0,69,139,0.12), transparent 22rem), radial-gradient(circle at 92% 18%, rgba(77,130,184,0.10), transparent 18rem), linear-gradient(135deg, #EEF4FA 0%, #F7F9FC 52%, #EAF1F8 100%)"},children:[l.jsx(Fe,{sx:{color:"#fff",zIndex:m=>m.zIndex.drawer+1},open:a,children:l.jsx(Oe,{color:"inherit"})}),l.jsx(wr,{dashboardData:n}),l.jsx(_r,{selectedVital:r,onVitalChange:d,vdaMetrics:t}),l.jsx(vr,{}),l.jsx(Sr,{})]})}function Ir(){return l.jsxs(l.Fragment,{children:[l.jsx(Vo,{position:"top-center"}),l.jsx(Zt,{children:l.jsxs(te,{children:[l.jsx(It,{path:"/",element:l.jsx(Wo,{})}),l.jsx(It,{path:"/dashboard",element:l.jsx(Ar,{})})]})})]})}const Lr=$e({palette:{primary:{main:"rgb(0, 69, 139)",dark:"#003B78",light:"#4D82B8"},secondary:{main:"#4D82B8"},background:{default:"#EEF4FA",paper:"#FFFFFF"},text:{primary:"#18324A",secondary:"#60758A"}},typography:{fontFamily:'"Segoe UI", Inter, Arial, sans-serif'},shape:{borderRadius:12}});ee.createRoot(document.getElementById("root")).render(l.jsx(C.StrictMode,{children:l.jsxs(ze,{theme:Lr,children:[l.jsx(Ve,{}),l.jsx(Ir,{})]})}));
