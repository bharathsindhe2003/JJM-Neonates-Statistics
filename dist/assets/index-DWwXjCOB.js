import{a as R,r as C,u as Rt,j as l,H as Zt,d as te,e as At,f as ee}from"./react--VcNmD6p.js";import{i as oe,g as re,a as ae,s as ne,q as Mt,r as bt,b as ht,o as se,e as ie}from"./firebase-BVPIn7zq.js";import{c as Q,B as E,T as at,F as It,a as le,I as Et,P as ce,b as fe,O as ue,d as Ft,V as de,e as me,f as pe,C as ye,g as xt,A as ge,S as be,h as Lt,i as he,j as yt,k as xe,l as ve,G as Pt,m as _e,n as Te,o as we,p as Se,q as Ae,r as kt,M as Ie,s as Ee,t as Le,u as Pe,v as ke,w as Ce,x as De,y as lt,z as et,D as Ne,R as je,E as Re,H as Me,L as Fe,J as Be,K as Oe,N as $e,Q as ze,U as Ve}from"./mui-jFfEMtlZ.js";import{u as He,g as Bt,i as We,a as Ue,b as qe,c as Ge,d as Ke,e as Ye,f as Xe,h as Qe,j as Je,k as Ze,l as to,m as eo,n as oo}from"./echarts-CvmrDgMW.js";import"./zrender-I8LPVbhm.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function s(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(r){if(r.ep)return;r.ep=!0;const o=s(r);fetch(r.href,o)}})();const ro={apiKey:"AIzaSyDK9k74wLkqLoh9j6qaelnPSnfvdG5bmBQ",authDomain:"svasthya-jjm-neonates.firebaseapp.com",databaseURL:"https://svasthya-jjm-neonates-default-rtdb.firebaseio.com",projectId:"svasthya-jjm-neonates",storageBucket:"svasthya-jjm-neonates.firebasestorage.app",messagingSenderId:"512081970632",appId:"1:512081970632:web:3acddd7d4021f37a0facfd",measurementId:void 0},Ot=oe(ro),vt=re(Ot),ao=ae(Ot),st=t=>typeof t=="number"&&!isNaN(t),J=t=>typeof t=="string",Y=t=>typeof t=="function",no=t=>J(t)||st(t),_t=t=>J(t)||Y(t)?t:null,so=(t,e)=>t===!1||st(t)&&t>0?t:e,Tt=t=>C.isValidElement(t)||J(t)||Y(t)||st(t);function io(t,e,s=300){let{scrollHeight:n,style:r}=t;requestAnimationFrame(()=>{r.minHeight="initial",r.height=n+"px",r.transition=`all ${s}ms`,requestAnimationFrame(()=>{r.height="0",r.padding="0",r.margin="0",setTimeout(e,s)})})}function lo({enter:t,exit:e,appendPosition:s=!1,collapse:n=!0,collapseDuration:r=300}){return function({children:o,position:a,preventExitTransition:i,done:u,nodeRef:d,isIn:_,playToast:x}){let w=s?`${t}--${a}`:t,L=s?`${e}--${a}`:e,P=C.useRef(0);return C.useLayoutEffect(()=>{let D=d.current,N=w.split(" "),I=c=>{c.target===d.current&&(x(),D.removeEventListener("animationend",I),D.removeEventListener("animationcancel",I),P.current===0&&c.type!=="animationcancel"&&D.classList.remove(...N))};D.classList.add(...N),D.addEventListener("animationend",I),D.addEventListener("animationcancel",I)},[]),C.useEffect(()=>{let D=d.current,N=()=>{D.removeEventListener("animationend",N),n?io(D,u,r):u()};_||(i?N():(P.current=1,D.className+=` ${L}`,D.addEventListener("animationend",N)))},[_]),R.createElement(R.Fragment,null,o)}}function Ct(t,e){return{content:$t(t.content,t.props),containerId:t.props.containerId,id:t.props.toastId,theme:t.props.theme,type:t.props.type,data:t.props.data||{},isLoading:t.props.isLoading,icon:t.props.icon,reason:t.removalReason,status:e}}function $t(t,e,s=!1){return C.isValidElement(t)&&!J(t.type)?C.cloneElement(t,{closeToast:e.closeToast,toastProps:e,data:e.data,isPaused:s}):Y(t)?t({closeToast:e.closeToast,toastProps:e,data:e.data,isPaused:s}):t}function co({closeToast:t,theme:e,ariaLabel:s="close"}){return R.createElement("button",{className:`Toastify__close-button Toastify__close-button--${e}`,type:"button",onClick:n=>{n.stopPropagation(),t(!0)},"aria-label":s},R.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},R.createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}function fo({delay:t,isRunning:e,closeToast:s,type:n="default",hide:r,className:o,controlledProgress:a,progress:i,rtl:u,isIn:d,theme:_}){let x=r||a&&i===0,w={animationDuration:`${t}ms`,animationPlayState:e?"running":"paused"};a&&(w.transform=`scaleX(${i})`);let L=Q("Toastify__progress-bar",a?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${_}`,`Toastify__progress-bar--${n}`,{"Toastify__progress-bar--rtl":u}),P=Y(o)?o({rtl:u,type:n,defaultClassName:L}):Q(L,o),D={[a&&i>=1?"onTransitionEnd":"onAnimationEnd"]:a&&i<1?null:()=>{d&&s()}};return R.createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":x},R.createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${_} Toastify__progress-bar--${n}`}),R.createElement("div",{role:"progressbar","aria-hidden":x?"true":"false","aria-label":"notification timer","aria-valuenow":a?Math.round(i*100):void 0,"aria-valuemin":0,"aria-valuemax":100,className:P,style:w,...D}))}let uo=1;const zt=()=>`${uo++}`;function mo(t,e,s){let n=1,r=0,o=[],a=[],i=e,u=new Map,d=new Set,_=c=>(d.add(c),()=>d.delete(c)),x=()=>{a=Array.from(u.values()),d.forEach(c=>c())},w=({containerId:c,toastId:m,updateId:g})=>{let S=c?c!==t:t!==1,T=u.has(m)&&g==null;return S||T},L=(c,m)=>{u.forEach(g=>{var S;m!=null&&m!==g.props.toastId||(S=g.toggle)==null||S.call(g,c)})},P=c=>{var m,g;c.isActive&&((m=c.props)==null||(g=m.onClose)==null||g.call(m,c.removalReason),c.isActive=!1,s(Ct(c,"removed")))},D=c=>{if(c==null)u.forEach(P);else{let m=u.get(c);m&&P(m)}x()},N=()=>{r-=o.length,o=[]},I=c=>{var m,g;let{toastId:S,updateId:T}=c.props,f=T==null;c.staleId&&u.delete(c.staleId),c.isActive=!0,u.set(S,c),x(),s(Ct(c,f?"added":"updated")),f&&((m=(g=c.props).onOpen)==null||m.call(g))};return{id:t,props:i,observe:_,toggle:L,removeToast:D,toasts:u,clearQueue:N,buildToast:(c,m)=>{if(w(m))return;let{toastId:g,updateId:S,data:T,staleId:f,delay:h}=m,A=S==null;A&&r++;let y={...i,style:i.toastStyle,key:n++,...Object.fromEntries(Object.entries(m).filter(([v,p])=>p!=null)),toastId:g,updateId:S,data:T,isIn:!1,className:_t(m.className||i.toastClassName),progressClassName:_t(m.progressClassName||i.progressClassName),autoClose:!m.isLoading&&so(m.autoClose,i.autoClose),closeToast(v){let p=u.get(g);p&&(p.removalReason=v,D(g))},deleteToast(){u.get(g)!=null&&(u.delete(g),r--,r<0&&(r=0),o.length>0?I(o.shift()):x())}};y.closeButton=i.closeButton,m.closeButton===!1||Tt(m.closeButton)?y.closeButton=m.closeButton:m.closeButton===!0&&(y.closeButton=!Tt(i.closeButton)||i.closeButton);let b={content:c,props:y,staleId:f};i.limit&&i.limit>0&&r>i.limit&&A?o.push(b):st(h)?setTimeout(()=>{I(b)},h):I(b)},setProps(c){i=c},setToggle:(c,m)=>{let g=u.get(c);g&&(g.toggle=m)},isToastActive:c=>{var m;return(m=u.get(c))==null?void 0:m.isActive},getSnapshot:()=>a}}const W=new Map;let nt=[];const wt=new Set,po=t=>wt.forEach(e=>e(t)),Vt=()=>W.size>0;function yo(){nt.forEach(t=>Wt(t.content,t.options)),nt=[]}const go=(t,{containerId:e})=>{var s;return(s=W.get(e||1))==null?void 0:s.toasts.get(t)};function Ht(t,e){var s;if(e)return!!((s=W.get(e))!=null&&s.isToastActive(t));let n=!1;return W.forEach(r=>{r.isToastActive(t)&&(n=!0)}),n}function bo(t){if(!Vt())nt=nt.filter(e=>t!=null&&e.options.toastId!==t);else if(t==null||no(t))W.forEach(e=>{e.removeToast(t)});else if(t&&("containerId"in t||"id"in t)){let e=W.get(t.containerId);e?e.removeToast(t.id):W.forEach(s=>{s.removeToast(t.id)})}}const ho=(t={})=>{W.forEach(e=>{e.props.limit&&(!t.containerId||e.id===t.containerId)&&e.clearQueue()})};function Wt(t,e){Tt(t)&&(Vt()||nt.push({content:t,options:e}),W.forEach(s=>{s.buildToast(t,e)}))}function xo(t){var e;(e=W.get(t.containerId||1))==null||e.setToggle(t.id,t.fn)}function Dt(t,e){W.forEach(s=>{e!=null&&e!=null&&e.containerId&&e?.containerId!==s.id||s.toggle(t,e?.id)})}function vo(t){let e=t.containerId||1;return{subscribe(s){let n=mo(e,t,po);W.set(e,n);let r=n.observe(s);return yo(),()=>{r(),W.delete(e)}},setProps(s){var n;(n=W.get(e))==null||n.setProps(s)},getSnapshot(){var s;return(s=W.get(e))==null?void 0:s.getSnapshot()}}}function _o(t){return wt.add(t),()=>{wt.delete(t)}}function To(t){return t&&(J(t.toastId)||st(t.toastId))?t.toastId:zt()}function it(t,e){return Wt(t,e),e.toastId}function dt(t,e){return{...e,type:e&&e.type||t,toastId:To(e)}}function ct(t){return(e,s)=>it(e,dt(t,s))}function j(t,e){return it(t,dt("default",e))}j.loading=(t,e)=>it(t,dt("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...e}));function wo(t,{pending:e,error:s,success:n},r){let o;e&&(o=J(e)?j.loading(e,r):j.loading(e.render,{...r,...e}));let a={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},i=(d,_,x)=>{if(_==null){j.dismiss(o);return}let w={type:d,...a,...r,data:x},L=J(_)?{render:_}:_;return o?j.update(o,{...w,...L}):j(L.render,{...w,...L}),x},u=Y(t)?t():t;return u.then(d=>i("success",n,d)).catch(d=>i("error",s,d)),u}j.promise=wo,j.success=ct("success"),j.info=ct("info"),j.error=ct("error"),j.warning=ct("warning"),j.warn=j.warning,j.dark=(t,e)=>it(t,dt("default",{theme:"dark",...e}));function So(t){bo(t)}j.dismiss=So,j.clearWaitingQueue=ho,j.isActive=Ht,j.update=(t,e={})=>{let s=go(t,e);if(s){let{props:n,content:r}=s,o={delay:100,...n,...e,toastId:e.toastId||t,updateId:zt()};o.toastId!==t&&(o.staleId=t);let a=o.render||r;delete o.render,it(a,o)}},j.done=t=>{j.update(t,{progress:1})},j.onChange=_o,j.play=t=>Dt(!0,t),j.pause=t=>Dt(!1,t);function Ao(t){var e;let{subscribe:s,getSnapshot:n,setProps:r}=C.useRef(vo(t)).current;r(t);let o=(e=C.useSyncExternalStore(s,n,n))==null?void 0:e.slice();function a(i){if(!o)return[];let u=new Map;return t.newestOnTop&&o.reverse(),o.forEach(d=>{let{position:_}=d.props;u.has(_)||u.set(_,[]),u.get(_).push(d)}),Array.from(u,d=>i(d[0],d[1]))}return{getToastToRender:a,isToastActive:Ht,count:o?.length}}function Io(t){let[e,s]=C.useState(!1),[n,r]=C.useState(!1),o=C.useRef(null),a=C.useRef({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:i,pauseOnHover:u,closeToast:d,onClick:_,closeOnClick:x}=t;xo({id:t.toastId,containerId:t.containerId,fn:s}),C.useEffect(()=>{if(t.pauseOnFocusLoss)return w(),()=>{L()}},[t.pauseOnFocusLoss]);function w(){document.hasFocus()||I(),window.addEventListener("focus",N),window.addEventListener("blur",I)}function L(){window.removeEventListener("focus",N),window.removeEventListener("blur",I)}function P(f){if(t.draggable===!0||t.draggable===f.pointerType){c();let h=o.current;a.canCloseOnClick=!0,a.canDrag=!0,h.style.transition="none",t.draggableDirection==="x"?(a.start=f.clientX,a.removalDistance=h.offsetWidth*(t.draggablePercent/100)):(a.start=f.clientY,a.removalDistance=h.offsetHeight*(t.draggablePercent===80?t.draggablePercent*1.5:t.draggablePercent)/100)}}function D(f){let{top:h,bottom:A,left:y,right:b}=o.current.getBoundingClientRect();f.pointerType==="mouse"&&t.pauseOnHover&&f.clientX>=y&&f.clientX<=b&&f.clientY>=h&&f.clientY<=A?I():N()}function N(){s(!0)}function I(){s(!1)}function c(){a.didMove=!1,document.addEventListener("pointermove",g),document.addEventListener("pointerup",S)}function m(){document.removeEventListener("pointermove",g),document.removeEventListener("pointerup",S)}function g(f){let h=o.current;if(a.canDrag&&h){a.didMove=!0,e&&I(),t.draggableDirection==="x"?a.delta=f.clientX-a.start:a.delta=f.clientY-a.start,a.start!==f.clientX&&(a.canCloseOnClick=!1);let A=t.draggableDirection==="x"?`${a.delta}px, var(--y)`:`0, calc(${a.delta}px + var(--y))`;h.style.transform=`translate3d(${A},0)`,h.style.opacity=`${1-Math.abs(a.delta/a.removalDistance)}`}}function S(){m();let f=o.current;if(a.canDrag&&a.didMove&&f){if(a.canDrag=!1,Math.abs(a.delta)>a.removalDistance){r(!0),t.closeToast(!0),t.collapseAll();return}f.style.transition="transform 0.2s, opacity 0.2s",f.style.removeProperty("transform"),f.style.removeProperty("opacity")}}let T={onPointerDown:P,onPointerUp:D};return i&&u&&(T.onMouseEnter=I,t.stacked||(T.onMouseLeave=N)),x&&(T.onClick=f=>{_&&_(f),a.canCloseOnClick&&d(!0)}),{playToast:N,pauseToast:I,isRunning:e,preventExitTransition:n,toastRef:o,eventHandlers:T}}const Ut=typeof window<"u"?C.useLayoutEffect:C.useEffect,mt=({theme:t,type:e,isLoading:s,...n})=>R.createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:t==="colored"?"currentColor":`var(--toastify-icon-color-${e})`,...n});function Eo(t){return R.createElement(mt,t,R.createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))}function Lo(t){return R.createElement(mt,t,R.createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))}function Po(t){return R.createElement(mt,t,R.createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))}function ko(t){return R.createElement(mt,t,R.createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))}function Co(){return R.createElement("div",{className:"Toastify__spinner"})}const St={info:Lo,warning:Eo,success:Po,error:ko,spinner:Co},Do=t=>t in St;function No({theme:t,type:e,isLoading:s,icon:n}){let r=null,o={theme:t,type:e};return n===!1||(Y(n)?r=n({...o,isLoading:s}):C.isValidElement(n)?r=C.cloneElement(n,o):s?r=St.spinner():Do(e)&&(r=St[e](o))),r}const jo=(t,e=!1)=>({enter:`Toastify--animate Toastify__${t}-enter`,exit:`Toastify--animate Toastify__${t}-exit`,appendPosition:e}),Ro=({children:t,isIn:e,done:s,playToast:n})=>(C.useLayoutEffect(()=>{n()},[]),C.useEffect(()=>{e||s()},[e]),R.createElement(R.Fragment,null,t)),Mo=lo(jo("bounce",!0)),Fo=t=>{let{isRunning:e,preventExitTransition:s,toastRef:n,eventHandlers:r,playToast:o}=Io(t),{closeButton:a,children:i,autoClose:u,onClick:d,type:_,hideProgressBar:x,closeToast:w,transition:L,position:P,className:D,style:N,progressClassName:I,updateId:c,role:m,progress:g,rtl:S,toastId:T,deleteToast:f,isIn:h,isLoading:A,closeOnClick:y,theme:b,ariaLabel:v}=t,p=Q("Toastify__toast",`Toastify__toast-theme--${b}`,`Toastify__toast--${_}`,{"Toastify__toast--rtl":S},{"Toastify__toast--close-on-click":y}),k=Y(D)?D({rtl:S,position:P,type:_,defaultClassName:p}):Q(p,D),O=No(t),M=L||Ro,$=!!g||!u,V={closeToast:w,type:_,theme:b},B=null;return a===!1||(B=Y(a)?a(V):C.isValidElement(a)?C.cloneElement(a,V):co(V)),R.createElement(M,{isIn:h,done:f,position:P,preventExitTransition:s,nodeRef:n,playToast:o},R.createElement("div",{id:T,tabIndex:0,onClick:d,"data-in":h,className:k,...r,style:N,ref:n,...h&&{role:m,"aria-label":v}},O!=null&&R.createElement("div",{className:Q("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!A})},O),$t(i,t,!e),B,!t.customProgressBar&&R.createElement(fo,{...c&&!$?{key:`p-${c}`}:{},rtl:S,theme:b,delay:u,isRunning:e,isIn:h,closeToast:w,hide:x,type:_,className:I,controlledProgress:$,progress:g||0})))},Bo={position:"top-right",transition:Mo,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:t=>t.altKey&&t.code==="KeyT"};function Oo(t){let e={...Bo,...t},s=t.stacked,[n,r]=C.useState(!0),o=C.useRef(null),{getToastToRender:a,isToastActive:i,count:u}=Ao(e),{className:d,style:_,rtl:x,containerId:w,hotKeys:L}=e;function P(N){let I=Q("Toastify__toast-container",`Toastify__toast-container--${N}`,{"Toastify__toast-container--rtl":x});return Y(d)?d({position:N,rtl:x,defaultClassName:I}):Q(I,_t(d))}function D(){s&&(r(!0),j.play())}return Ut(()=>{if(s){var N;let I=o.current.querySelectorAll('[data-in="true"]'),c=(N=e.position)==null?void 0:N.includes("top"),m=0,g=0;Array.from(I).reverse().forEach((S,T)=>{let f=S;f.classList.add("Toastify__toast--stacked"),T>0&&(f.dataset.collapsed=`${n}`),f.dataset.pos||(f.dataset.pos=c?"top":"bot");let h=m*(n?.2:1)+(n?0:12*T),A=Math.max(.5,1-(n?g:0));f.style.setProperty("--y",`${c?h:h*-1}px`),f.style.setProperty("--g","12"),f.style.setProperty("--s",`${A}`),m+=f.offsetHeight,g+=.025})}},[n,u,s]),C.useEffect(()=>{function N(I){let c=o.current;if(L(I)){var m;c==null||(m=c.querySelector('[tabIndex="0"]'))==null||m.focus(),r(!1),j.pause()}I.key==="Escape"&&(document.activeElement===c||c!=null&&c.contains(document.activeElement))&&(r(!0),j.play())}return document.addEventListener("keydown",N),()=>{document.removeEventListener("keydown",N)}},[L]),R.createElement("section",{ref:o,className:"Toastify",id:w,onMouseEnter:()=>{s&&(r(!1),j.pause())},onMouseLeave:D,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":e["aria-label"]},a((N,I)=>{let c=I.length?{..._}:{..._,pointerEvents:"none"};return R.createElement("div",{tabIndex:-1,className:P(N),"data-stacked":s,style:c,key:`c-${N}`},I.map(({content:m,props:g})=>R.createElement(Fo,{...g,stacked:s,collapseAll:D,isIn:i(g.toastId,g.containerId),key:`t-${g.key}`},m)))}))}var $o=`:root {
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
`;const Nt=new Map,zo=(t,e,s=!1)=>{Ut(()=>{if(typeof document>"u")return;let n=document,r=Nt.get(n);if(r){e&&r.setAttribute("nonce",e);return}let o=n.createElement("style");o.textContent=t,e&&o.setAttribute("nonce",e),s?n.head.appendChild(o):n.head.prepend(o),Nt.set(n,o)},[e])};function Vo(t){return zo($o,t.nonce,t.appendStyleSheet),R.createElement(Oo,t)}async function Ho(t,e,s,n){try{if(!t||!e){j.error("Username and Password are required");return}s?(localStorage.setItem("username",t),localStorage.setItem("password",e),localStorage.setItem("rememberMe","true")):(localStorage.removeItem("username"),localStorage.removeItem("password"),localStorage.setItem("rememberMe","false"));const r=await ne(ao,t,e);if(r.user){j.success("Login successful"),console.log("User",r.user);const o=r.user.uid,a=`/doctors/${o}/registerId`,i=Mt(bt(vt,a)),d=(await ht(i)).val();o&&d&&(localStorage.setItem("doc_uid",o),localStorage.setItem("doc_registerId",d),n("/dashboard"))}}catch(r){console.error("Error during login:",r),r.code==="auth/invalid-credential"?j.error("Invalid Credentials"):j.error(r.code)}}const qt="/JJM-Neonates-Statistics/assets/logo2-BjFJz2HJ.png";function Wo(){const[t,e]=C.useState(""),[s,n]=C.useState(""),[r,o]=C.useState(!1),[a,i]=C.useState(!1);C.useEffect(()=>{function x(){if(localStorage.getItem("rememberMe")==="true"){const L=localStorage.getItem("username")||"",P=localStorage.getItem("password")||"";e(L),n(P),o(!0)}}x()},[]);const u=Rt(),d=()=>i(x=>!x),_=x=>{x.preventDefault(),Ho(t,s,r,u)};return l.jsxs(E,{sx:{bgcolor:"#25b2f394",display:"flex",flexDirection:{xs:"column",md:"row"},minHeight:"100vh",p:{xs:2,md:8},gap:4},children:[l.jsxs(E,{sx:{display:"flex",flexDirection:"column",alignItems:"center",width:{xs:"100%",md:"60%"}},children:[l.jsx(E,{sx:{textAlign:"center",display:"flex",flexDirection:"row",flexWrap:"wrap",alignItems:"center",justifyContent:"center",color:"white",mb:4,gap:2},children:l.jsx("img",{src:qt,alt:"logo",style:{width:"100%",maxWidth:400}})}),l.jsxs(at,{sx:{color:"white",fontSize:"1rem",textAlign:"justify"},children:["Sri Shankara National Centre for Cancer Prevention and Research is a leading centre for oncology research in India and is committed to advancing the strategies for cancer prevention, cancer detection and cancer treatment to alleviate the burden of cancer across the globe. Under Sri Shankara Cancer Foundation, Sri Shankara National Centre for Cancer Prevention & Research is recognised as a Scientific & Industrial Research Organisation by DSIR, Government of India.",l.jsx("br",{}),l.jsx("br",{}),'"Svasthya" is a Bio-informatics platform for remote health discovery and delivery. Svasthya enables automation of complex clinical workflows along with the time coordinated bio vitals measurement. Svasthya enables remote review of the users vitals, context & other details enabling effective triaging & screening.']})]}),l.jsxs(E,{component:"form",onSubmit:_,sx:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",width:{xs:"100%",md:"40%"},gap:3,p:4},children:[l.jsx(It,{fullWidth:!0,variant:"outlined",children:l.jsx(le,{label:"Email",variant:"outlined",value:t,onChange:x=>e(x.target.value),InputProps:{endAdornment:l.jsx(Et,{position:"end",children:l.jsx(ce,{sx:{color:"white"}})}),style:{backgroundColor:"white"}},sx:{"& .MuiInputBase-root":{backgroundColor:"white",borderRadius:"10px",overflow:"hidden"},"& .MuiInputLabel-root":{color:"black"},"& .MuiOutlinedInput-notchedOutline":{borderColor:"black"},"& .MuiSvgIcon-root":{color:"black"}}})}),l.jsxs(It,{fullWidth:!0,variant:"outlined",children:[l.jsx(fe,{sx:{color:"black"},htmlFor:"outlined-adornment-password",children:"Password"}),l.jsx(ue,{type:a?"text":"password",value:s,onChange:x=>n(x.target.value),endAdornment:l.jsx(Et,{position:"end",children:l.jsx(Ft,{onClick:d,edge:"end",children:a?l.jsx(de,{sx:{color:"black"}}):l.jsx(me,{sx:{color:"black"}})})}),label:"Password",sx:{bgcolor:"white",borderRadius:"10px",overflow:"hidden","& .MuiOutlinedInput-notchedOutline":{borderColor:"black"}}})]}),l.jsx(pe,{control:l.jsx(ye,{onClick:()=>o(x=>!x),checked:r,sx:{color:"white","&.Mui-checked":{color:"white"}}}),label:"Remember Me",sx:{alignSelf:"flex-start",color:"white"}}),l.jsx(xt,{type:"submit",variant:"contained",sx:{bgcolor:"white",color:"black"},children:"Login"})]})]})}He([Ue,qe,Ge,Ke,Ye,Xe,Qe,Je,Ze,to,eo,oo]);function q(t){return Bt(t)||We(t,null,{renderer:"canvas"})}function Gt(t){return Bt(t)}function U(t){if(Array.isArray(t))return t.some(U);if(t&&typeof t=="object")return Object.values(t).some(U);if(t==null||t==="")return!1;const e=Number(t);return Number.isFinite(e)&&e!==0}function z(t){t.clear(),t.setOption({graphic:{elements:[{type:"text",left:"center",top:"middle",silent:!0,style:{text:"No Data",fill:"#999",fontSize:16,fontWeight:"normal"}}]}},!0)}function Uo(t,e,s){try{if(!t)return;const n=q(t);if(e==0&&s==0){z(n);return}const r=e+s,o={title:{text:`Total: ${Number(r)||0}`,left:"center",top:"center",textStyle:{fontSize:14}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",padding:[8,8,8,8],itemWidth:12,itemHeight:12,textStyle:{fontSize:11},data:["Male","Female"]},series:[{name:"Patients",type:"pie",radius:["58%","82%"],center:["52%","48%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:Number(e)||0,name:"Male",itemStyle:{color:"#03A3FF"}},{value:Number(s)||0,name:"Female",itemStyle:{color:"#EC49A7"}}]}]};n.setOption(o,!0)}catch(n){console.error("Error in plotPCDNOP:",n)}}function qo(t,e){try{if(!t)return;const s=Object.keys(e),n=s.map(i=>Number(e[i]?.m)||0),r=s.map(i=>Number(e[i]?.f)||0),o=q(t);if(!U([n,r])){z(o);return}const a={tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},legend:{top:10,data:["Male","Female"]},grid:{top:"18%",left:"2%",right:"2%",bottom:"20%",containLabel:!0},xAxis:{type:"category",data:s,name:"Age Group (Weeks)",nameLocation:"middle",nameGap:32,axisTick:{alignWithLabel:!0},axisLabel:{interval:0,fontSize:10}},yAxis:{type:"value",name:"Patient Count",min:0,minInterval:1,axisLabel:{formatter:i=>Number.isInteger(i)?String(i):""}},series:[{name:"Male",type:"bar",data:n,itemStyle:{color:"#03A3FF"},barGap:0},{name:"Female",type:"bar",data:r,itemStyle:{color:"#EC49A7"}}]};o.setOption(a,!0)}catch(s){console.error("Error in plotPCDADMF:",s)}}const Go=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ft=t=>{const e=new Date(Number(t)*1e3);return`${String(e.getDate()).padStart(2,"0")}/${Go[e.getMonth()]}`};function Ko(t){if(typeof t!="string")return"";const[e,s]=t.split(" - ").map(n=>n.trim());return e&&s?`${ft(e)} - ${ft(s)}`:e?ft(e):""}function Yo(t){if(typeof t!="string")return"";const[e,s]=t.split(" - ").map(n=>n.trim());return e?ft(e):""}function Xo(t,e,s,n){try{if(!t)return;const r=q(t),o=s?q(s):null;n?.(!1),o&&o.clear(),r.off("click");const a=e?.week_dist;if(!a||typeof a!="object"){z(r);return}const i=Object.keys(a).sort((x,w)=>parseInt(x.slice(1))-parseInt(w.slice(1))),u=i.map(x=>Number(a[x]?.cnt)||0);if(!U(u)){z(r);return}const d=i.map((x,w)=>`Week ${w+1}`),_={tooltip:{trigger:"axis",axisPointer:{type:"shadow"},formatter:x=>{const w=Array.isArray(x)?x[0]:x,L=a[i[w.dataIndex]],P=Ko(L?.ts);return`${w.axisValue}${P?`<br/>${P}`:""}<br/>${w.marker}${w.seriesName}: ${w.value}`}},grid:{top:"10%",left:"1%",right:"3%",bottom:"5%",containLabel:!0},xAxis:{type:"category",name:"Weeks",data:d,axisTick:{alignWithLabel:!0},axisLabel:{fontSize:8,hideOverlap:!0}},yAxis:{type:"value",name:"Data Points",min:0,axisLabel:{fontSize:8}},series:[{name:"Data Points",type:"bar",data:u,cursor:"pointer",itemStyle:{color:"#1e88e5"}}]};r.setOption(_,!0),r.on("click",x=>{if(x.componentType!=="series"||x.seriesType!=="bar"||!o)return;const w=i[x.dataIndex],L=a[w];L&&(n?.(!0),Qo(o,L,`Week ${x.dataIndex+1}`),requestAnimationFrame(()=>o.resize()))})}catch(r){console.error("Error in plotVDPVC:",r)}}function Qo(t,e,s){const n=e?.day;if(!n||typeof n!="object"){z(t);return}const r=Object.keys(n).sort((a,i)=>parseInt(a.slice(1))-parseInt(i.slice(1))),o=r.map(a=>Number(n[a]?.cnt)||0);if(!U(o)){z(t);return}t.setOption({title:{text:`${s} - Daily Data Points`,left:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"axis",axisPointer:{type:"shadow"},formatter:a=>{const i=Array.isArray(a)?a[0]:a,u=n[r[i.dataIndex]],d=Yo(u?.ts);return`${i.axisValue}${d?`<br/>${d}`:""}<br/>${i.marker}${i.seriesName}: ${i.value}`}},grid:{top:"20%",left:"1%",right:"3%",bottom:"5%",containLabel:!0},xAxis:{type:"category",name:"Days",data:r.map((a,i)=>`Day ${i+1}`),axisTick:{alignWithLabel:!0},axisLabel:{fontSize:8,hideOverlap:!0}},yAxis:{type:"value",name:"Data Points",min:0,axisLabel:{fontSize:8}},series:[{name:"Data Points",type:"bar",data:o,itemStyle:{color:"#1e88e5"}}]},!0)}function Jo(t,e){try{if(!t)return;const s=q(t);if(!U([e?.norm,e?.brady,e?.tachy])){z(s);return}const n={title:{text:`Total: ${Number(e?.tot)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:["Tachycardia (>160)","Normal (100-160)","Bradycardia (<100)"]},series:[{name:"Heart Rate",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:Number(e?.brady)||0,name:"Bradycardia (<100)",itemStyle:{color:"#90caf9"}},{value:Number(e?.norm)||0,name:"Normal (100-160)",itemStyle:{color:"#26a69a"}},{value:Number(e?.tachy)||0,name:"Tachycardia (>160)",itemStyle:{color:"#ef5350"}}]}]};s.setOption(n,!0)}catch(s){console.error("Error in plotVDPHR:",s)}}function Zo(t,e){try{if(!t)return;const s=q(t);if(!U([e?.norm,e?.low])){z(s);return}const n={title:{text:`Total: ${Number(e?.tot)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:["Low (<95%)","Normal (≥95%)"]},series:[{name:"SpO₂",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:Number(e?.low)||0,name:"Low (<95%)",itemStyle:{color:"#90caf9"}},{value:Number(e?.norm)||0,name:"Normal (≥95%)",itemStyle:{color:"#26a69a"}}]}]};s.setOption(n,!0)}catch(s){console.error("Error in plotVDPSPO2:",s)}}function tr(t,e){try{if(!t)return;const s=q(t);if(!U([e?.eup,e?.brady,e?.tachy])){z(s);return}const n={title:{text:`Total: ${Number(e?.tot)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:["Tachypnea (>60)","Eupnea (30 - 60)","Bradypnea (<30)"]},series:[{name:"Respiration Rate",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:Number(e?.eup)||0,name:"Eupnea (30 - 60)",itemStyle:{color:"#26a69a"}},{value:Number(e?.brady)||0,name:"Bradypnea (<30)",itemStyle:{color:"#90caf9"}},{value:Number(e?.tachy)||0,name:"Tachypnea (>60)",itemStyle:{color:"#ef5350"}}]}]};s.setOption(n,!0)}catch(s){console.error("Error in plotVDPRR:",s)}}function er(t,e){if(!t)return;const s=q(t);if(!U([e?.low,e?.norm,e?.elv,e?.h1,e?.h2])){z(s);return}const n=[{value:Number(e?.h2)||0,name:"High (2)",itemStyle:{color:"#c62828"}},{value:Number(e?.h1)||0,name:"High (1)",itemStyle:{color:"#ef5350"}},{value:Number(e?.elv)||0,name:"Elevated",itemStyle:{color:"#ffb74d"}},{value:Number(e?.norm)||0,name:"Normal",itemStyle:{color:"#26a69a"}},{value:Number(e?.low)||0,name:"Lower than normal",itemStyle:{color:"#90caf9"}}],r={title:{text:`Total: ${Number(e?.tot)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:n.map(o=>o.name)},series:[{name:"Blood Pressure",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:n}]};s.setOption(r,!0)}function or(t,e){if(!t)return;const s=q(t);if(!U([e?.low,e?.norm,e?.high])){z(s);return}const n=[{value:Number(e?.high)||0,name:"Higher than normal",itemStyle:{color:"#c62828"}},{value:Number(e?.norm)||0,name:"Normal",itemStyle:{color:"#26a69a"}},{value:Number(e?.low)||0,name:"Lower than normal",itemStyle:{color:"#90caf9"}}],r={title:{text:`Total: ${Number(e?.tot)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:n.map(o=>o.name)},series:[{name:"Blood Pressure",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:n}]};s.setOption(r,!0)}function rr(t,e,s,n,r){try{if(!t)return;const o=q(t);if(!e||!Array.isArray(e.pts)||!s||!e.clf){z(o);return}const a=e.pts.filter(P=>P!=null&&P.x!=null&&P.y!=null).flatMap(P=>{const D=Number(P.x);return Number.isFinite(D)?String(P.y).split(",").map(I=>Number(I.trim())).filter(Number.isFinite).map(I=>[D,I]):[]});if(!U(a)){z(o);return}const i=a.map(([P])=>P),u=s.Mean,d=e.clf.lloa,_=e.clf.uloa,x=Math.min(...i),w=Math.max(...i),L={tooltip:{trigger:"axis",axisPointer:{type:"cross"},formatter(P){if(!P||!P.length)return"";const D=[],N=P.filter(I=>I&&I.seriesType==="scatter"&&I.value);if(N.length){const I=N[0].value[0],c=N.map(m=>m.value[1]).join(", ");D.push(`Average: ${I},<br/>Difference: ${c}`)}return P.filter(I=>I&&I.seriesType==="line"&&I.value!=null).forEach(I=>{const c=Array.isArray(I.value)?I.value[1]:I.value;D.push(`<b>${I.seriesName}</b>: ${c}`)}),D.join("<br/>")}},grid:{top:"5%",left:"5%",right:"5%",bottom:"20%",containLabel:!0},dataZoom:[{type:"inside",xAxisIndex:0},{type:"slider",xAxisIndex:0},{type:"inside",yAxisIndex:0},{type:"slider",yAxisIndex:0}],xAxis:{type:"value",name:n,nameLocation:"middle",nameGap:30,min:x,max:w,axisLine:{onZero:!1},axisLabel:{formatter:function(P){return n==="Reference Temperature"?Number(P).toFixed(2):P}}},yAxis:{type:"value",name:r,nameLocation:"middle",nameGap:40},series:[{name:"Data",type:"scatter",symbolSize:6,data:a,itemStyle:{color:"#1e88e5"}},{name:"Mean Difference",type:"line",data:[[x,u],[w,u]],showSymbol:!1,lineStyle:{type:"solid",color:"#26a69a"}},{name:"+1.96 SD",type:"line",data:[[x,_],[w,_]],showSymbol:!1,lineStyle:{type:"dashed",color:"#ef5350"}},{name:"-1.96 SD",type:"line",data:[[x,d],[w,d]],showSymbol:!1,lineStyle:{type:"dashed",color:"#ef5350"}}]};o.setOption(L,!0)}catch(o){console.error("Error in plotVDA1:",o)}}function ar(t,e,s,n){try{if(!t)return;const r=q(t);if(!e||!Array.isArray(e.pts)){z(r);return}const o=e.pts.filter(_=>_!=null&&_.x!=null&&_.y!=null).flatMap(_=>{const x=Number(_.x);return Number.isFinite(x)?String(_.y).split(",").map(L=>Number(L.trim())).filter(Number.isFinite).map(L=>[x,L]):[]});if(!U(o)){z(r);return}const a=o.flat(),i=Math.min(...a),u=Math.max(...a),d={tooltip:{trigger:"axis",axisPointer:{type:"cross"},formatter(_){if(!_||!_.length)return"";const x=[],w=_.filter(L=>L&&L.seriesType==="scatter"&&L.value);if(w.length){const L=w[0].value[0],P=w.map(D=>D.value[1]).join(", ");x.push(`Measure: ${L},<br/>Reference: ${P}`)}return x.join("<br/>")}},grid:{top:"5%",left:"5%",right:"5%",bottom:"20%",containLabel:!0},dataZoom:[{type:"inside",xAxisIndex:0},{type:"slider",xAxisIndex:0},{type:"inside",yAxisIndex:0},{type:"slider",yAxisIndex:0}],xAxis:{type:"value",name:s,nameLocation:"middle",nameGap:30,min:i,max:u},yAxis:{type:"value",name:n,nameLocation:"middle",nameGap:40,min:i,max:u},series:[{name:"Data",type:"scatter",symbolSize:6,data:o,itemStyle:{color:"#1e88e5"}},{name:"Identity Line",type:"line",data:[[i,i],[u,u]],showSymbol:!1,lineStyle:{type:"dashed",color:"#91CC75"}}]};r.setOption(d,!0)}catch(r){console.error("Error in plotVDA2:",r)}}function nr(t,e,s,n){try{if(!t)return;const r=q(t);if(!e||!Array.isArray(e.bins)||!Array.isArray(e.vals)){z(r);return}const o=e.vals.map(u=>typeof u=="object"&&u!==null?Number(u.me)||0:Number(u)||0),a=e.vals.map(u=>typeof u=="object"&&u!==null&&Number(u.sd)||0);if(e.bins.length===0||!U([o,a])){z(r);return}const i={tooltip:{trigger:"axis",textAlign:"left",extraCssText:"text-align:left;",axisPointer:{type:"shadow"},formatter:function(u){const d=u[0].dataIndex,_=e.bins[d],x=e.vals[d];let w=x.me?x.me:"-",L=x.sd?x.sd:"-",P=`Category ${_}`;return P+=`<br/><span style='color:#1976d2'>Mean</span>: ${w}`,P+=`<br/><span style='color:#ff9800'>Standard Deviation</span>: ${L}`,P}},legend:{data:["Mean","Standard Deviation"],top:10,right:10,orient:"horizontal"},grid:{top:"5%",right:"5%",left:"5%",bottom:"10%",containLabel:!0},xAxis:{type:"value",name:n,position:"bottom",nameLocation:"middle",nameGap:28,splitLine:{lineStyle:{type:"dashed"}}},yAxis:{type:"category",name:"",axisLine:{show:!0},axisLabel:{show:!0},axisTick:{show:!0},splitLine:{show:!1},data:e.bins},series:[{name:"Mean",type:"bar",data:o,itemStyle:{color:"#1976d2"}},{name:"Standard Deviation",type:"bar",data:a,itemStyle:{color:"#ff9800"}}]};r.setOption(i,!0)}catch(r){console.error("Error in plotVDA3:",r)}}function sr(t,e,s,n){try{if(!t)return;const r=q(t);if(!e||!Array.isArray(e.bins)||!Array.isArray(e.vals)){z(r);return}const o=e.vals.map(i=>Number(i)||0);if(e.bins.length===0||!U(o)){z(r);return}const a={tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{top:"5%",left:"5%",right:"5%",bottom:"18%",containLabel:!0},xAxis:{type:"category",name:s,nameLocation:"middle",nameGap:35,data:e.bins,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",name:n,nameLocation:"middle",nameGap:40,min:0},series:[{name:n,type:"bar",data:o,itemStyle:{color:"#ef5350"}}]};r.setOption(a,!0)}catch(r){console.error("Error in plotVDA4:",r)}}function ir(t,e,s){try{if(!t)return;const n=q(t);if(!Array.isArray(e)||e.length<5||!U(e)){z(n);return}const r={tooltip:{trigger:"item",axisPointer:{type:"shadow"},formatter(o){if(!o||!o.data||!Array.isArray(o.data))return"";const[,a,i,u,d,_]=o.data;return[`<b>${o.seriesName}</b>`,`Minimum: ${a}`,`First quartile (Q1): ${i}`,`Median: ${u}`,`Third quartile (Q3): ${d}`,`Maximum: ${_}`].join("<br/>")}},grid:{top:"5%",left:"5%",right:"5%",bottom:"10%",containLabel:!0},xAxis:{type:"value",min:e[0]-5,max:e[4]+5,name:s,nameLocation:"middle",nameGap:30,axisLabel:{formatter:function(o){return Number.isInteger(o)?o:Number(o).toFixed(2)}}},yAxis:{type:"category",data:[""],axisLine:{show:!1},axisTick:{show:!1},axisLabel:{show:!1},splitLine:{show:!1}},series:[{name:"Box",type:"boxplot",data:[e],itemStyle:{color:"#42a5f5",borderColor:"#1e88e5"},boxWidth:[40,60]}]};n.setOption(r,!0)}catch(n){console.error("Error in plotVDA5:",n)}}function lr(t){function e(o){const a=String(o).trim().toLowerCase();return a==="f"||a==="female"?"f":a==="m"||a==="male"?"m":null}function s(o,a,i){let u;i<28?u="< 28 weeks":i<=31?u="28 to 31 weeks":i<=33?u="32 to 33 weeks":i<=36?u="34 to 36 weeks":i<=38?u="37 to 38 weeks":i<=40?u="39 to 40 weeks":u=">= 41 weeks",o[`${a}_count`]++,o.age_dist[u][a]++}const n={age_dist:{"< 28 weeks":{m:0,f:0},"28 to 31 weeks":{m:0,f:0},"32 to 33 weeks":{m:0,f:0},"34 to 36 weeks":{m:0,f:0},"37 to 38 weeks":{m:0,f:0},"39 to 40 weeks":{m:0,f:0},">= 41 weeks":{m:0,f:0}},f_count:0,m_count:0},r=new Set;try{if(!Array.isArray(t))return n;for(const o of t){const a=o?.uid,i=o?.age,u=o?.gender,d=e(u);if(i==null||!d)continue;const _=Number(i);if(Number.isFinite(_)){if(a!=null){if(r.has(a))continue;r.add(a)}s(n,d,_)}}return n}catch(o){return console.error("An exception occurred while processing cohort data:",o),n}}function cr(t){function r(c){if(typeof c!="string")return[null,null];const m=c.split("/");if(m.length!==2||m.some(T=>T.trim()===""))return[null,null];const[g,S]=m.map(Number);return Number.isFinite(g)&&Number.isFinite(S)?[g,S]:[null,null]}function o(c){try{if(!Array.isArray(c)||c.length===0)return{};const m={};for(const f of c)try{let h;const A=Number(f.ts);if(f.ts!==null&&f.ts!==""&&Number.isFinite(A))h=new Date(A*1e3);else{const v=String(f.ts).trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4}) (\d{2}):(\d{2}):(\d{2})$/);if(!v)throw new Error("Invalid datetime format");const[,p,k,O,M,$,V]=v,B=new Date(Number(O),Number(k),Number(p),Number(M),Number($),Number(V)),F=new Date(Number(O),Number(p),Number(k),Number(M),Number($),Number(V)),K=(H,G,X)=>H.getFullYear()===Number(O)&&H.getMonth()===X-1&&H.getDate()===G&&H.getHours()===Number(M)&&H.getMinutes()===Number($)&&H.getSeconds()===Number(V);if(K(B,Number(p),Number(k)))h=B;else if(K(F,Number(k),Number(p)))h=F;else throw new Error("Invalid date")}if(Number.isNaN(h.getTime()))throw new Error("Invalid datetime");const y=new Date(h.getFullYear(),h.getMonth(),h.getDate()),b=Math.floor(y.getTime()/1e3);m[b]=(m[b]||0)+1}catch(h){console.warn(`Skipping invalid datetime string: ${f}`,h)}if(Object.keys(m).length===0)return{};const g={};for(const[f,h]of Object.entries(m)){const A=new Date(Number(f)*1e3),y=(A.getDay()+6)%7,b=new Date(A.getFullYear(),A.getMonth(),A.getDate()-y),v=Math.floor(b.getTime()/1e3);g[v]||(g[v]={}),g[v][y]={cnt:h}}const S={week:{}};return Object.keys(g).map(Number).sort((f,h)=>f-h).forEach((f,h)=>{const A=new Date(f*1e3),y=new Date(A.getFullYear(),A.getMonth(),A.getDate()+6),b=Math.floor(A.getTime()/1e3),v=Math.floor(new Date(y.getFullYear(),y.getMonth(),y.getDate()+1).getTime()/1e3)-1,p=Object.values(g[f]).reduce((M,$)=>M+$.cnt,0),k=`w${h+1}`,O={ts:`${b} - ${v}`,cnt:p,day:{}};for(let M=0;M<7;M++){const $=new Date(A.getFullYear(),A.getMonth(),A.getDate()+M),V=new Date($.getFullYear(),$.getMonth(),$.getDate()+1),B=Math.floor($.getTime()/1e3),F=Math.floor(V.getTime()/1e3)-1,K=g[f][M]||{};O.day[`d${M+1}`]={ts:`${B} - ${F}`,cnt:K.cnt||0}}S.week[k]=O}),S}catch(m){return console.error("Error grouping datetime strings:",m),{}}}function a(c,m){function g(y,b){return!y.length||b===void 0?0:y.filter(p=>Math.abs(p)<=b).length/y.length*100}function S(y,b){if(b<=0)return NaN;const v=b/(b+y*y),p=T(v,b/2,.5);return y>=0?1-.5*p:.5*p}function T(y,b,v){if(y<=0)return 0;if(y>=1)return 1;const p=Math.exp(h(b+v)-h(b)-h(v)+b*Math.log(y)+v*Math.log1p(-y));return y<(b+1)/(b+v+2)?p*f(y,b,v)/b:1-p*f(1-y,v,b)/v}function f(y,b,v){const M=b+v,$=b+1,V=b-1;let B=1,F=1-M*y/$;Math.abs(F)<1e-300&&(F=1e-300),F=1/F;let K=F;for(let H=1;H<=200;H++){const G=2*H;let X=H*(v-H)*y/((V+G)*(b+G));F=1+X*F,Math.abs(F)<1e-300&&(F=1e-300),B=1+X/B,Math.abs(B)<1e-300&&(B=1e-300),F=1/F,K*=F*B,X=-(b+H)*(M+H)*y/((b+G)*($+G)),F=1+X*F,Math.abs(F)<1e-300&&(F=1e-300),B=1+X/B,Math.abs(B)<1e-300&&(B=1e-300),F=1/F;const pt=F*B;if(K*=pt,Math.abs(pt-1)<3e-14)break}return K}function h(y){const b=[676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,15056327351493116e-23];if(y<.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*y))-h(1-y);y-=1;let v=.9999999999998099;for(let k=0;k<b.length;k++)v+=b[k]/(y+k+1);const p=y+b.length-.5;return .5*Math.log(2*Math.PI)+(y+.5)*Math.log(p)-p+Math.log(v)}function A(y,b,v){const p=y.length;if(p===0)return[{me:"0.0",sd:"0.0",ci:"0.0",pv:"1.0",prop:v},{clf:{lloa:0,uloa:0},pts:b}];const k=y.reduce((Z,tt)=>Z+tt,0)/p;let O=0,M=0;p>1&&(O=y.reduce((Z,tt)=>Z+(tt-k)**2,0)/(p-1),M=Math.sqrt(O));let $=0,V=0,B=1,F=0;if(p>1&&M>0){const tt=1.959963984540054*(M/Math.sqrt(p));V=k+tt,$=k-tt;const Kt=p-1,Yt=Math.sqrt(O/p),Xt=Math.abs(k/Yt);B=2*S(-Xt,Kt),F=Math.sqrt(y.reduce((Qt,Jt)=>Qt+Jt**2,0)/p)}const K=k-1.96*M,H=k+1.96*M,G=Z=>Number(Z.toFixed(2));return[{me:String(G(k)),sd:String(G(M)),ci:`${G($)} to ${G(V)} @ CL 95%`,pv:B<.01?"< 0.01":String(Number(B.toFixed(4))),rms:String(G(F)),prop:`${v.toFixed(2)}%`},{clf:{lloa:K,uloa:H},pts:b}]}try{const y=[],b=[];for(const O of c)try{const M=Number(O.value),$=Number(O.ref_value);if(!Number.isFinite(M)||!Number.isFinite($))continue;const V=M-$,B=(M+$)/2;y.push({x:B,y:V}),b.push(V)}catch{continue}const p={HR:4,SPO2:4,RR:2,SBP:8,DBP:8,TEMP:.5}[m?.toUpperCase()],k=g(b,p);return A(b,y,k)}catch(y){return console.error("Error calculating Bland-Altman statistics:",y),[{},{clf:{lloa:0,uloa:0},pts:[]}]}}function i(c){const m=[];for(const g of c)try{const S=Number(g.value),T=Number(g.ref_value);if(!Number.isFinite(S)||!Number.isFinite(T))continue;m.push({x:S,y:T})}catch{continue}return{pts:m}}function u(c,m){function g(v){const p=Number(v);return v==null||v===""||!Number.isFinite(p)?null:p}function S(v,p){v<100?p.brady++:v<=160?p.norm++:p.tachy++}function T(v,p){v<95?p.low++:p.norm++}function f(v,p){v<30?p.brady++:v<=60?p.eup++:p.tachy++}function h(v,p,k){v<90||p<60?k.low++:v>=90&&v<=120&&p>=60&&p<=80?k.norm++:v>=120&&v<130&&p<80?k.elv++:v>=130&&v<=139||p>=80&&p<=89?k.h1++:(v>=140||p>=90)&&k.h2++}function A(v,p){v<36.5?p.low++:v<=37.5?p.norm++:p.high++}const b={hr:{counts:{brady:0,norm:0,tachy:0,tot:0},categorize:S},spo2:{counts:{low:0,norm:0,tot:0},categorize:T},rr:{counts:{brady:0,eup:0,tachy:0,tot:0},categorize:f},temp:{counts:{low:0,norm:0,high:0,tot:0},categorize:A},sbp:{counts:{elv:0,h1:0,h2:0,low:0,norm:0,tot:0}},dbp:{counts:{elv:0,h1:0,h2:0,low:0,norm:0,tot:0}}}[m.toLowerCase()];try{if(!b)return{};for(const v of c)if(m==="sbp"||m==="dbp"){const[p,k]=r(v.bp);p!==null&&k!==null&&(b.counts.tot++,h(p,k,b.counts))}else{const p=g(v.value);p!==null&&(b.counts.tot++,b.categorize(p,b.counts))}return b.counts}catch(v){return console.error(`Error processing ${m} categories:`,v),b.counts}}function d(c){const m=[];for(const T of c){const f=Number(T.value),h=Number(T.ref_value);!Number.isFinite(f)||!Number.isFinite(h)||m.push(f-h)}function g(T,f){if(!T.length)return null;const h=(T.length-1)*f,A=Math.floor(h),y=h-A;return A+1<T.length?T[A]+y*(T[A+1]-T[A]):T[A]}function S(T){if(!T.length)return[null,null,null,null,null];const f=[...T].sort((p,k)=>p-k),h=f[0],A=f[f.length-1],y=g(f,.25),b=g(f,.5),v=g(f,.75);return[h,y,b,v,A]}return S(m)}const _={HR:[["> 160","> 160",160,!1,null,!1],["100 - 160","100 - 160",100,!0,160,!0],["< 100","< 100",null,!1,100,!1]],SPO2:[[">= 95",">= 95",95,!0,null,!1],["< 95","< 95",null,!1,95,!1]],RR:[["> 60","> 60",60,!1,null,!1],["30 - 60","30 - 60",30,!0,60,!0],["< 30","< 30",null,!1,30,!1]],SBP:[[">= 140",">= 140",140,!0,null,!1],["130 - 139","130 - 139",130,!0,139,!0],["120 - 129","120 - 129",120,!0,129,!0],["90 - 119","90 - 119",90,!0,119,!0],["< 90","< 90",null,!1,90,!1]],DBP:[[">= 90",">= 90",90,!0,null,!1],["80 - 89","80 - 89",80,!0,89,!0],["60 - 79","60 - 79",60,!0,79,!0],["< 60","< 60",null,!1,60,!1]],TEMP:[["> 37.5","> 37.5",37.5,!1,null,!1],["36.5 - 37.5","36.5 - 37.5",36.5,!0,37.5,!0],["< 36.5","< 36.5",null,!1,36.5,!1]]};function x(c){const m=String(c).toUpperCase();return _[m]||[]}function w(c,m,g,S,T){const f=m===null||c>m||g&&c===m,h=S===null||c<S||T&&c===S;return f&&h}function L(c,m){for(const[,g,S,T,f,h]of m)if(w(c,S,T,f,h))return g;return null}function P(c){try{const m=c.value!==null&&c.value!==void 0?Number(c.value):null,g=c.ref_value!==null&&c.ref_value!==void 0?Number(c.ref_value):null;return!Number.isFinite(m)||!Number.isFinite(g)?[null,null]:[m,g]}catch{return[null,null]}}function D(c){const m=c.length;let g=0,S=0;if(m>0){g=c.reduce((f,h)=>f+h,0)/m;const T=m>1?c.reduce((f,h)=>f+(h-g)**2,0)/(m-1):0;S=Math.sqrt(T)}return{cnt:m,me:String(Number(g.toFixed(2))),sd:String(Number(S.toFixed(2)))}}function N(c,m){const g=x(m),S=g.map(T=>T[0]);try{const T=Object.fromEntries(S.map(h=>[h,[]]));for(const h of c){const[A,y]=P(h);if(A===null||y===null)continue;const b=L(y,g);b!==null&&T[b]&&T[b].push(A-y)}const f=S.map(h=>D(T[h]||[]));return{bins:S,vals:f}}catch(T){return console.error("An exception occurred while processing plot3:",T),{bins:S,vals:{}}}}function I(c,m){const g=m==="temp"?.5:1,S=p=>String(Number((p*g).toFixed(10))),T=[];for(const p of c){const k=Number(p.value),O=Number(p.ref_value);!Number.isFinite(k)||!Number.isFinite(O)||T.push(k-O)}if(!T.length)return{bins:[],vals:[]};const f=Math.min(...T),h=Math.max(...T);if(Math.abs(f-h)<1e-9){const p=Math.round(f/g);return{bins:[S(p)],vals:[T.length]}}const A=Math.floor(f/g),y=Math.ceil(h/g),b=[],v=[];for(let p=A;p<=y;p++)b.push(S(p)),v.push(0);for(const p of T){let k=Math.round(p/g);k=Math.max(A,Math.min(y,k)),v[k-A]++}return{bins:b,vals:v}}try{const c={hr:{},sbp:{},dbp:{},temp:{},rr:{},spo2:{}},m={hr:[],sbp:[],dbp:[],temp:[],rr:[],spo2:[]},g={hr:[],sbp:[],dbp:[],temp:[],rr:[],spo2:[]},S=Object.keys(m),T=f=>f!==""&&f!=null&&Number.isFinite(Number(f));for(const f of t){const h=r(f.bp),A=r(f.ref_bp);for(const y of S){let b,v,p=["hr","rr","spo2"].includes(y)?Number(f.ts):null;if(y==="sbp"||y==="dbp"){const O=y==="sbp"?0:1;b=h[O],v=A[O]}else b=f[y],v=f[`ref_${y}`];const k=!["hr","spo2","rr"].includes(y)||y==="rr"&&p!==null&&p>=1798050600||y==="hr"&&p!==null&&p>=1796841e3||y==="spo2"&&p!==null&&p>=1797273e3;T(b)&&T(v)&&k&&m[y].push({ts:f.ts,value:b,ref_value:v}),T(b)&&g[y].push({ts:f.ts,value:b})}}for(const f in c){const h=m[f],A=g[f];c[f].weekDist=o(A);const[y,b]=a(h,f);c[f].table=y,c[f].plot2=b,c[f].plot1=u(A,f),c[f].plot3=d(h),c[f].plot4=N(h,f),c[f].plot5=I(h,f),c[f].plot6=i(h)}return c}catch(c){return console.error("Error processing vitals accuracy section:",c),null}}const fr=["hr","ref_hr","spo2","ref_spo2","bp","ref_bp","rr","ref_rr","temp","ref_temp"];function ur(t,e){function s(o){if(!o)return"";const a=String(o).trim().toLowerCase();return["m","male"].includes(a)?"M":["f","female"].includes(a)?"F":"O"}function n(o){if(o==null||o==="")return"";if(typeof o=="string"){if(o=o.trim(),!o)return"";const i=o.match(/^([-+]?(?:\d+(?:\.\d*)?|\.\d+))\s*[A-Za-z%°]*$/);i&&(o=i[1])}if(["0","00","0/0","00/00","--°C"].includes(o)||o===0)return"";const a=Number(o);return Number.isFinite(a)?a:o}const r=[];try{return!t||typeof t!="object"||!e||typeof e!="object"?(console.log("Vital data or patient data is missing or invalid."),r):(Object.entries(e).forEach(([o,a])=>{if(!t[o]){console.log(`No vital data found for patient UUID: ${o}`);return}if(!a||typeof a!="object"){console.log(`Invalid patient information for patient UUID: ${o}`);return}if(!("age"in a)){console.log(`Age information missing for patient UUID: ${o}`);return}if(!("gender"in a)){console.log(`Gender information missing for patient UUID: ${o}`);return}if(!("docId"in a)){console.log(`docId information missing for patient UUID: ${o}`);return}const i=t[o];if(!i||typeof i!="object"){console.log(`Invalid vital data for patient UUID: ${o}`);return}Object.entries(i).forEach(([u,d])=>{if(!d||typeof d!="object")return;const _={ts:u,uid:o,age:a.age,gender:s(a.gender),docId:a.docId,hr:n(d.hr??""),ref_hr:n(d.ref_hr??""),spo2:n(d.spo2??""),ref_spo2:n(d.ref_spo2??""),bp:n(d.bp??""),ref_bp:n(d.ref_bp??""),rr:n(d.rr??""),ref_rr:n(d.ref_rr??""),temp:n(d.temp??""),ref_temp:n(d.ref_temp??"")};fr.every(x=>_[x]===""||_[x]===null)||r.push(_)})}),r)}catch(o){return console.error("An exception occurred while preprocessing data:",o),r}}const dr={HR:{idPrefix:"VDAHR",xAxisLabel1:"heart Rate in bpm",yAxisLabel1:"Error",xAxisLabel2:"Measured Heart Rate",yAxisLabel2:"Reference Heart Rate",xAxisLabel3:"",yAxisLabel3:"Heart Rate in bpm",xAxisLabel4:"Error in bpm",yAxisLabel4:"Samples",xAxisLabel5:"Error in bpm",yAxisLabel5:"Samples"},SPO2:{idPrefix:"VDASPO2",xAxisLabel1:"SPO2 in %",yAxisLabel1:"Error",xAxisLabel2:"Measured SPO2",yAxisLabel2:"Reference SPO2",xAxisLabel3:"",yAxisLabel3:"SPO2 in %",xAxisLabel4:"Error in %",yAxisLabel4:"Samples",xAxisLabel5:"Error in %",yAxisLabel5:"Samples"},RR:{idPrefix:"VDARR",xAxisLabel1:"Respiratory Rate in BrPM",yAxisLabel1:"Error",xAxisLabel2:"Measured Respiratory Rate",yAxisLabel2:"Reference Respiratory Rate",xAxisLabel3:"",yAxisLabel3:"Respiratory Rate in BrPM",xAxisLabel4:"Error in BrPM",yAxisLabel4:"Samples",xAxisLabel5:"Error in BrPM",yAxisLabel5:"Samples"},SBP:{idPrefix:"VDASBP",xAxisLabel1:"Refrence SBP",yAxisLabel1:"Error in mmHg",xAxisLabel2:"Measured SBP",yAxisLabel2:"Reference SBP",xAxisLabel3:"",yAxisLabel3:"SBP in mmHg",xAxisLabel4:"Error in mmHg",yAxisLabel4:"Samples",xAxisLabel5:"Error in mmHg",yAxisLabel5:"Samples"},DBP:{idPrefix:"VDADBP",xAxisLabel1:"Reference DBP",yAxisLabel1:"Error in mmHg",xAxisLabel2:"Measured DBP",yAxisLabel2:"Reference DBP",xAxisLabel3:"",yAxisLabel3:"DBP in mmHg",xAxisLabel4:"Error in mmHg",yAxisLabel4:"Samples",xAxisLabel5:"Error in mmHg",yAxisLabel5:"Samples"},TEMP:{idPrefix:"VDATEMP",xAxisLabel1:"Reference Temperature",yAxisLabel1:"Error in °C",xAxisLabel2:"Measured Temperature",yAxisLabel2:"Reference Temperature",xAxisLabel3:"",yAxisLabel3:"Temperature in °C",xAxisLabel4:"Error in °C",yAxisLabel4:"Samples",xAxisLabel5:"Error in °C",yAxisLabel5:"Samples"}};async function mr(t){try{const e=localStorage.getItem("doc_registerId"),n=Mt(bt(vt,"/patients"),se("docId"),ie(e)),r=await ht(n),o={},a={};let i=[];const u="/icu_svasthya_ref";if(r.exists()){const d=[];r.forEach(_=>{const x=_.val(),w=_.key;o[w]={age:x.age,gender:x.gender,docId:x.docId};const L=bt(vt,`${u}/${w}`),P=ht(L).then(D=>{D.exists()?a[w]=D.val():console.log(`No vital data found for patient UUID: ${w}`)});d.push(P)}),await Promise.all(d),i=ur(a,o),Promise.all([gr(i),yr(i,t)])}else console.log("No patients found.");return pr(),i}catch(e){console.error("Error fetching data from Firebase:",e);return}}function pr(){if(window.__echartsResizeListenerAttached)return;window.__echartsResizeListenerAttached=!0;const t=()=>{document.querySelectorAll(".echart-container").forEach(s=>{const n=Gt(s);n&&n.resize()})};window.addEventListener("resize",t),t()}function yr(t,e){try{const s=cr(t);console.log("vitalsAccuracySection",s);const n=(r,o)=>{const a=s?.[r];return r=="sbp"||r=="dbp"?{table:{Mean:"--","Standard deviation σ":"--","Confidence Interval (for mean error)":"--","P value":"--","RMS Error":"--",[o]:"--"}}:{weekDist:a?.weekDist,plot1:a?.plot1,plot2:a?.plot2,plot3:a?.plot3,plot4:a?.plot4,plot5:a?.plot5,plot6:a?.plot6,table:{Mean:a?.table?.me??"--","Standard deviation σ":a?.table?.sd??"--","Confidence Interval (for mean error)":a?.table?.ci??"--","P value":a?.table?.pv??"--","RMS Error":a?.table?.rms??"--",[o]:a?.table?.prop??"--"}}};e({HR:n("hr","Proportion of samples within ±4 BPM"),SPO2:n("spo2","Proportion of samples within ±4 %"),RR:n("rr","Proportion of samples within ±2 BrPM "),SBP:n("sbp","Proportion of samples within ±8 mmHg"),DBP:n("dbp","Proportion of samples within ±8 mmHg"),TEMP:n("temp","Proportion of samples within ±0.5 °C")})}catch(s){console.error("Error in computeSectionVitalsAccuracySection",s)}}function gr(t){try{const e=lr(t);Promise.all([Uo(document.getElementById("PCDNOP"),e.m_count,e.f_count),qo(document.getElementById("PCDADMF"),e.age_dist)])}catch(e){console.error("Error in computeSectionTrialCohortData:",e)}}function br(t){return new Promise(e=>{if(t?.aborted){e(!1);return}const s=requestAnimationFrame(()=>{t?.removeEventListener("abort",n),e(!0)}),n=()=>{cancelAnimationFrame(s),e(!1)};t?.addEventListener("abort",n,{once:!0})})}async function hr(t,e,s,n){const r=dr[t];if(!r)return;const o=e?.[t],a=document.getElementById(`${r.idPrefix}1`),i=()=>{t==="HR"?Jo(a,o?.plot1):t==="SPO2"?Zo(a,o?.plot1):t==="RR"?tr(a,o?.plot1):t==="SBP"||t==="DBP"?er(a,o?.plot1):t==="TEMP"&&or(a,o?.plot1)},u=async(...d)=>await br(n)?(d.forEach(_=>_()),!0):!1;await u(()=>Xo(document.getElementById(`${r.idPrefix}0`),{week_dist:o?.weekDist?.week},document.getElementById(`${r.idPrefix}day`),s),i)&&await u(()=>rr(document.getElementById(`${r.idPrefix}2`),o?.plot2,o?.table,r.xAxisLabel1,r.yAxisLabel1),()=>ir(document.getElementById(`${r.idPrefix}3`),o?.plot3,r.xAxisLabel4))&&await u(()=>nr(document.getElementById(`${r.idPrefix}4`),o?.plot4,r.xAxisLabel4,r.yAxisLabel4),()=>sr(document.getElementById(`${r.idPrefix}5`),o?.plot5,r.xAxisLabel5,r.yAxisLabel5),()=>ar(document.getElementById(`${r.idPrefix}6`),o?.plot6,r.xAxisLabel2,r.yAxisLabel2))}const xr={"clinical trial progress":Le,"trial completion status":Ee,"trial progression":Lt,"vitals distribution":yt,"vital distribution":yt,"heart rate":Ie,spo2:kt,"respiratory rate":kt,"blood pressure":Ae,temperature:Se,"trial cohort":we,"cohort size":Te,"cohort age distribution":_e,"vitals accuracy":Pt,"vitals accuracy & clinical trial progress":Pt,"medical regulatory standard":ve,"clinical trials accuracy":xe,"bland-altman plot":yt,"box and whisker plot":he,"error distribution":Lt,"error histogram":be,"correlation plot":ge};function ut(t){return xr[String(t).trim().toLowerCase()]}function rt({text:t,size:e,type:s="normal"}){const n=ut(t),r={main:{fontWeight:700,color:"rgb(0, 69, 139)",textTransform:"uppercase",letterSpacing:"1px",lineHeight:1.2,fontSize:{xs:"0.9rem",sm:e==="h5"?"1.25rem":"1rem"}},normal:{fontWeight:650,color:"#355267",letterSpacing:"0.1px",fontSize:{xs:"0.78rem",sm:"1rem"}}};return l.jsxs(at,{variant:e,component:"div",gutterBottom:!0,sx:{display:"flex",alignItems:"center",justifyContent:"center",gap:.75,whiteSpace:"nowrap",...r[s]},children:[n&&l.jsx(n,{"aria-hidden":"true",sx:{fontSize:"1em",flexShrink:0,color:"primary.main"}}),t]})}function vr(){return l.jsxs(E,{id:"TrialCohortSection",sx:{position:"relative",display:"flex",flexDirection:"column",gap:2,p:{xs:1.5,sm:2},pt:4,mb:2,scrollMarginTop:{xs:190,sm:110},background:"linear-gradient(145deg, #FFFFFF 0%, #F6F9FC 70%, #EDF4FA 100%)",border:"1px solid #C8D8EA",borderRadius:3,boxShadow:"0 10px 34px rgba(0,69,139,0.08)"},children:[l.jsx(E,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(rt,{text:"Trial Cohort",size:"h5",type:"main"})}),l.jsx(E,{sx:{mb:.5}}),l.jsxs(E,{sx:{display:"flex",flexDirection:{xs:"column",md:"row"},gap:2},children:[l.jsx(E,{sx:{flexBasis:{xs:"100%",md:"20%"},flexGrow:0},children:l.jsxs(E,{sx:{position:"relative",border:1,borderColor:"#C8D8EA",borderRadius:2,pt:2,display:"flex",justifyContent:"center",alignItems:"center"},children:[l.jsx(E,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(rt,{text:"Cohort size",size:"subtitle1",type:"normal"})}),l.jsx(E,{id:"PCDNOP",className:"echart-container",sx:{width:"100%",minHeight:{xs:200,sm:240},p:{xs:.5,sm:1}}})]})}),l.jsx(E,{sx:{flexBasis:{xs:"100%",md:"80%"},flexGrow:0,minWidth:0},children:l.jsxs(E,{sx:{position:"relative",border:1,borderColor:"#C8D8EA",borderRadius:2,pt:2,display:"flex",justifyContent:"center",alignItems:"center"},children:[l.jsx(E,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(rt,{text:"Cohort age distribution",size:"subtitle1",type:"normal"})}),l.jsx(E,{id:"PCDADMF",className:"echart-container",sx:{width:"100%",minHeight:{xs:200,sm:240},p:{xs:.5,sm:1}}})]})})]})]})}function jt({data:t,header:e}){const s=e?ut(e):null,n=t?Object.entries(t):[];let r=e,o=n,a=null;if(!e&&n.length>0){const[i,u]=n[0];a=[i,u],o=n.slice(1)}return l.jsx(Pe,{component:ke,sx:{p:{xs:.25,sm:.5}},children:l.jsxs(Ce,{sx:{width:"100%"},size:"small","aria-label":"vitals accuracy table",children:[l.jsx(De,{children:r?l.jsx(lt,{children:l.jsxs(et,{colSpan:2,align:"center",sx:{backgroundColor:"#222",color:"white",fontWeight:"bold",fontSize:16},children:[s&&C.createElement(s,{"aria-hidden":"true",sx:{mr:.75,verticalAlign:"middle",fontSize:"1em"}}),r]})}):a?l.jsxs(lt,{sx:{backgroundColor:"#222"},children:[l.jsxs(et,{sx:{color:"white",fontWeight:"bold"},children:[(()=>{const i=ut(a[0]);return i?l.jsx(i,{"aria-hidden":"true",sx:{mr:.75,verticalAlign:"middle",fontSize:"1em"}}):null})(),a[0]]}),l.jsx(et,{align:"right",sx:{color:"white",fontWeight:"bold"},children:a[1]})]}):null}),l.jsx(Ne,{children:o.length===0?l.jsx(lt,{children:l.jsx(et,{colSpan:2,align:"center",children:"No data available"})}):o.map(([i,u])=>l.jsxs(lt,{children:[l.jsxs(et,{component:"th",scope:"row",children:[(()=>{const d=ut(i);return d?l.jsx(d,{"aria-hidden":"true",sx:{mr:.75,verticalAlign:"middle",fontSize:"1em"}}):null})(),i]}),l.jsx(et,{align:"right",children:u})]},i))})]})})}function ot({id:t,table_data:e,data:s,isVisible:n=!0,isDailyChartVisible:r=!1,onDailyChartReset:o}){const a=[{name:"Clinical Trial Progress",idNumber:0},{name:"Vital Distribution",idNumber:1},{name:"Bland-Altman Plot",idNumber:2},{name:"Box and Whisker Plot",idNumber:3},{name:"Error Distribution",idNumber:4},{name:"Error Histogram",idNumber:5},{name:"Correlation Plot",idNumber:6}];if(!n)return null;const i=a.slice(1),u=a[0],d=()=>{Gt(document.getElementById(t+"day"))?.clear(),o?.()};return l.jsxs(E,{id:t,sx:{display:"block"},children:[l.jsxs(E,{sx:{position:"relative",mt:2,minWidth:0,minHeight:{xs:300,sm:400},border:1,borderRadius:2,borderColor:"#C8D8EA",backgroundColor:"#FFFFFF",boxShadow:"0 6px 20px rgba(0,69,139,0.05)"},children:[l.jsx(E,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(rt,{text:u.name,size:"subtitle1",type:"normal"})}),r&&l.jsx(Ft,{"aria-label":"Reset daily chart",title:"Reset daily chart",onClick:d,sx:{position:"absolute",top:8,right:8,zIndex:1,color:"primary.main"},children:l.jsx(je,{})}),l.jsx(E,{id:t+u.idNumber,className:"echart-container",sx:{width:"100%",height:{xs:300,sm:400},p:{xs:.5,sm:1},display:"flex",justifyContent:"center",alignItems:"center"}}),l.jsx(E,{id:t+"day-container",sx:{display:r?"block":"none",width:"100%",height:{xs:300,sm:400}},children:l.jsx(E,{id:t+"day",className:"echart-container",sx:{width:"100%",height:"100%",p:{xs:.5,sm:1}}})})]}),l.jsxs(E,{sx:{width:"100%",display:"grid",gridTemplateColumns:{xs:"1fr",sm:"repeat(2, minmax(0, 1fr))"},marginLeft:"auto",marginRight:"auto",gap:2,mt:2},children:[l.jsx(jt,{data:e}),l.jsx(jt,{data:s,header:"Clinical Trials Accuracy"})]}),l.jsx(E,{sx:{display:"grid",gridTemplateColumns:{xs:"1fr",sm:"repeat(2, minmax(0, 1fr))"},gap:2,mt:2},children:i.map((_,x)=>{const w=i.length%2===1,L=x===i.length-1;return l.jsxs(E,{sx:{position:"relative",mt:2,minWidth:0,minHeight:{xs:300,sm:400},border:1,borderRadius:2,borderColor:"#C8D8EA",backgroundColor:"#FFFFFF",boxShadow:"0 6px 20px rgba(0,69,139,0.05)",...w&&L&&{gridColumn:{xs:"auto",sm:"1 / span 2"},justifySelf:"center",width:{xs:"100%",sm:"50%"}}},children:[l.jsx(E,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(rt,{text:_.name,size:"subtitle1",type:"normal"})}),l.jsx(E,{id:t+_.idNumber,className:"echart-container",sx:{width:"100%",height:{xs:300,sm:400},p:{xs:.5,sm:1},display:"flex",justifyContent:"center",alignItems:"center"}})]},_.idNumber)})})]})}function _r({selectedVital:t,onVitalChange:e,vdaMetrics:s}){const[n,r]=C.useState(!1),o=["HR","SPO2","RR","SBP","DBP","TEMP"],a=Math.max(0,o.indexOf(t)),i={HR:{"Medical Regulatory Standard":"ISO 80601-2-61:2017","RMS Error":"< 4%"},SPO2:{"Medical Regulatory Standard":"ISO 80601-2-61:2017","RMS Error":"< 4%"},RR:{"Medical Regulatory Standard":"IEC 60601-2-27","RMS Error":"< 2BrPM"},SBP:{"Medical Regulatory Standard":"NIBP: ISO 81060-3:2022","Mean Error":"< +/- 5mmHg",SD:"< 8 mmHg"},DBP:{"Medical Regulatory Standard":"NIBP: ISO 81060-3:2022","Mean Error":"< +/- 5mmHg",SD:"< 8 mmHg"},TEMP:{"Medical Regulatory Standard":"ISO 80601-2-61:2017","RMS Error":"< 0.1°C"}};return C.useEffect(()=>{const u=new AbortController;return hr(t,s,r,u.signal).catch(d=>{console.error("Error rendering vitals accuracy charts:",d)}),()=>u.abort()},[t,s]),l.jsxs(E,{id:"section3",sx:{position:"relative",display:"flex",flexDirection:"column",gap:2,p:{xs:1.5,sm:2},pt:4,mb:2,scrollMarginTop:{xs:190,sm:110},border:"1px solid #C8D8EA",background:"linear-gradient(145deg, #FFFFFF 0%, #F6F9FC 70%, #EDF4FA 100%)",boxShadow:"0 10px 34px rgba(0,69,139,0.08)",borderRadius:3},children:[l.jsx(E,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:l.jsx(rt,{text:"Vitals accuracy & Clinical Trial Progress",size:"h5",type:"main"})}),l.jsx(E,{sx:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",border:"1px solid #C8D8EA",borderRadius:3,p:{xs:1,sm:2}},children:l.jsxs(E,{sx:{width:"100%",textAlign:"center",alignItems:"center",position:"relative"},children:[l.jsx(E,{sx:{mb:2,display:"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center",gap:2},children:l.jsx(E,{sx:{flex:1}})}),l.jsx(E,{sx:{position:{xs:"relative",sm:"absolute"},top:{xs:"auto",sm:0},left:{xs:"auto",sm:"50%"},transform:{xs:"none",sm:"translate(-50%, -50%)"},width:{xs:"100%",sm:"auto"},maxWidth:"calc(100% - 16px)",mx:{xs:"auto",sm:0},mb:{xs:1,sm:0},bgcolor:"background.paper",px:1,borderRadius:2,zIndex:3,boxShadow:0},children:l.jsx(Re,{value:a,onChange:(u,d)=>{e({target:{value:o[d]??o[0]}})},variant:"scrollable",scrollButtons:"auto","aria-label":"Vitals Tabs",sx:{"& .MuiTab-root":{textTransform:"none",fontWeight:700,color:"#60777D",minWidth:{xs:58,sm:72}},"& .Mui-selected":{color:"rgb(0, 69, 139)"},"& .MuiTabs-indicator":{backgroundColor:"rgb(0, 69, 139)",height:3,borderRadius:3}},children:o.map(u=>l.jsx(Me,{label:u},u))})}),l.jsx(E,{id:"VDA",sx:{width:"100%",overflow:"hidden",mt:{xs:0,sm:"2rem"}},children:l.jsxs(E,{sx:{width:"100%"},children:[l.jsx(E,{sx:{flex:`0 0 ${100/o.length}%`,minWidth:0},children:l.jsx(ot,{id:"VDAHR",table_data:i.HR,data:s?.HR?.table,isVisible:t==="HR",isDailyChartVisible:n,onDailyChartReset:()=>r(!1)})}),l.jsx(E,{sx:{flex:`0 0 ${100/o.length}%`,minWidth:0},children:l.jsx(ot,{id:"VDASPO2",table_data:i.SPO2,data:s?.SPO2?.table,isVisible:t==="SPO2",isDailyChartVisible:n,onDailyChartReset:()=>r(!1)})}),l.jsx(E,{sx:{flex:`0 0 ${100/o.length}%`,minWidth:0},children:l.jsx(ot,{id:"VDARR",table_data:i.RR,data:s?.RR?.table,isVisible:t==="RR",isDailyChartVisible:n,onDailyChartReset:()=>r(!1)})}),l.jsx(E,{sx:{flex:`0 0 ${100/o.length}%`,minWidth:0},children:l.jsx(ot,{id:"VDASBP",table_data:i.SBP,data:s?.SBP?.table,isVisible:t==="SBP",isDailyChartVisible:n,onDailyChartReset:()=>r(!1)})}),l.jsx(E,{sx:{flex:`0 0 ${100/o.length}%`,minWidth:0},children:l.jsx(ot,{id:"VDADBP",table_data:i.DBP,data:s?.DBP?.table,isVisible:t==="DBP",isDailyChartVisible:n,onDailyChartReset:()=>r(!1)})}),l.jsx(E,{sx:{flex:`0 0 ${100/o.length}%`,minWidth:0},children:l.jsx(ot,{id:"VDATEMP",table_data:i.TEMP,data:s?.TEMP?.table,isVisible:t==="TEMP",isDailyChartVisible:n,onDailyChartReset:()=>r(!1)})})]})})]})})]})}function Tr(t){localStorage.removeItem("doc_uid"),localStorage.removeItem("doc_registerId"),t("/")}const gt=[{id:"section3",label:"Accuracy"},{id:"TrialCohortSection",label:"Cohort"}];function wr({dashboardData:t}){const e=Rt(),[s,n]=C.useState(gt[0].id),r=C.useRef(null),o=a=>{const i=document.getElementById(a);if(i){r.current=a;const u=window.innerWidth<600?180:96,d=i.getBoundingClientRect().top+window.pageYOffset-u;window.scrollTo({top:d,behavior:"smooth"})}};return C.useEffect(()=>{const a=gt.map(({id:d})=>document.getElementById(d)).filter(Boolean);if(!a.length)return;const i=()=>{const d=window.innerHeight*.35,_=a.find(w=>w.id===r.current);if(_&&_.getBoundingClientRect().top>d)return;r.current=null;const x=a.map(w=>({id:w.id,top:w.getBoundingClientRect().top})).filter(w=>w.top<=d);n(x.length?x.reduce((w,L)=>L.top>w.top?L:w).id:a[0].id)};i();const u=()=>{r.current=null,i()};return window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("resize",i),window.addEventListener("scrollend",u),()=>{window.removeEventListener("scroll",i),window.removeEventListener("resize",i),window.removeEventListener("scrollend",u)}},[]),l.jsxs(E,{sx:{position:"sticky",top:{xs:8,sm:16},zIndex:1100,display:"grid",gridTemplateColumns:{xs:"1fr auto",sm:"minmax(0, 1fr) auto minmax(0, 1fr)"},alignItems:"center",columnGap:{xs:1,sm:2},rowGap:{xs:1,sm:0},mb:3,px:{xs:1.25,sm:2},py:1,borderRadius:3,border:"1px solid rgba(255,255,255,0.16)",backgroundColor:"rgb(0, 69, 139)",color:"#ffffff",boxShadow:"0 10px 30px rgba(18,61,73,0.18)"},children:[l.jsxs(E,{sx:{display:"flex",alignItems:"center",gap:1.5,gridColumn:"1 / 2",gridRow:"1 / 2"},children:[l.jsx(E,{component:"img",src:qt,alt:"SVASTHYa logo",sx:{height:{xs:34,sm:40},width:{xs:34,sm:40},borderRadius:1,objectFit:"contain"}}),l.jsxs(at,{variant:"h6",sx:{fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",fontSize:{xs:"0.95rem",sm:"1.25rem"}},children:["SVASTHYA",l.jsx("sup",{style:{fontSize:"0.55em",marginLeft:"0.15rem"},children:"TM"})]})]}),l.jsx(E,{component:"nav","aria-label":"Dashboard sections",sx:{display:"flex",width:{xs:"100%",sm:"auto"},gap:.5,gridColumn:{xs:"1 / -1",sm:"2 / 3"},gridRow:{xs:"2 / 3",sm:"1 / 2"},justifySelf:"center",justifyContent:"center"},children:gt.map(a=>l.jsx(xt,{color:"inherit","aria-current":s===a.id?"location":void 0,onClick:()=>{n(a.id),o(a.id)},sx:{flex:"1 0 auto",minWidth:82,textTransform:"none",fontWeight:700,borderRadius:3,borderColor:"rgba(255,255,255,0.78)","&:hover":{borderColor:"#ffffff",backgroundColor:"rgba(255,255,255,0.12)"},...s===a.id&&{backgroundColor:"#ffffff",color:"rgb(0, 69, 139)",borderColor:"#ffffff","&:hover":{backgroundColor:"#EAF3FB",borderColor:"#EAF3FB"}}},children:a.label},a.id))}),l.jsx(E,{sx:{display:"flex",alignItems:"center",justifySelf:"end",gridColumn:{xs:"2 / 3",sm:"3 / 4"},gridRow:"1 / 2",gap:{xs:.5,sm:1}},children:l.jsx(xt,{variant:"outlined",color:"inherit","aria-label":"Log out",title:"Log out",onClick:()=>{Tr(e)},sx:{borderColor:"rgba(255,255,255,0.78)",color:"#ffffff",textTransform:"none",fontWeight:500,minWidth:40,px:{xs:1,sm:1.5},"&:hover":{borderColor:"#BBDEFB",backgroundColor:"rgba(187,222,251,0.15)"}},children:l.jsx(Fe,{})})})]})}function Sr(){return l.jsxs(E,{component:"footer",sx:{display:"flex",flexDirection:{xs:"column",sm:"row"},justifyContent:"space-between",alignItems:{xs:"flex-start",sm:"center"},gap:{xs:.5,sm:0},mt:3,px:{xs:1,sm:2},py:1.5,borderTop:"1px solid #DDE8E6",color:"text.secondary"},children:[l.jsx(at,{variant:"body2",color:"text.secondary",children:"© Copyright Samasti Health Technologies Ltd. All Rights Reserved"}),l.jsx(at,{variant:"body2",color:"text.secondary",children:"Version 0.1.0"})]})}function Ar(){const[t,e]=C.useState(null),[s,n]=C.useState([]),[r,o]=C.useState("HR"),[a,i]=C.useState(!0);C.useEffect(()=>{async function d(){i(!0);const _=await mr(e);n(_),i(!1)}d()},[]);const u=d=>{o(d.target.value)};return l.jsxs(E,{sx:{px:{xs:1.25,sm:2,lg:3},py:{xs:1.25,sm:2},minHeight:"100vh",background:"radial-gradient(circle at 8% 2%, rgba(0,69,139,0.12), transparent 22rem), radial-gradient(circle at 92% 18%, rgba(77,130,184,0.10), transparent 18rem), linear-gradient(135deg, #EEF4FA 0%, #F7F9FC 52%, #EAF1F8 100%)"},children:[l.jsx(Be,{sx:{color:"#fff",zIndex:d=>d.zIndex.drawer+1},open:a,children:l.jsx(Oe,{color:"inherit"})}),l.jsx(wr,{dashboardData:s}),l.jsx(_r,{selectedVital:r,onVitalChange:u,vdaMetrics:t}),l.jsx(vr,{}),l.jsx(Sr,{})]})}function Ir(){return l.jsxs(l.Fragment,{children:[l.jsx(Vo,{position:"top-center"}),l.jsx(Zt,{children:l.jsxs(te,{children:[l.jsx(At,{path:"/",element:l.jsx(Wo,{})}),l.jsx(At,{path:"/dashboard",element:l.jsx(Ar,{})})]})})]})}const Er=$e({palette:{primary:{main:"rgb(0, 69, 139)",dark:"#003B78",light:"#4D82B8"},secondary:{main:"#4D82B8"},background:{default:"#EEF4FA",paper:"#FFFFFF"},text:{primary:"#18324A",secondary:"#60758A"}},typography:{fontFamily:'"Segoe UI", Inter, Arial, sans-serif'},shape:{borderRadius:12}});ee.createRoot(document.getElementById("root")).render(l.jsx(C.StrictMode,{children:l.jsxs(ze,{theme:Er,children:[l.jsx(Ve,{}),l.jsx(Ir,{})]})}));
