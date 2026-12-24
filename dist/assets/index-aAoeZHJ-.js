import{a as R,r as N,u as Ct,j as i,H as Kt,d as Yt,e as Tt,f as Xt}from"./react--VcNmD6p.js";import{i as Qt,g as Jt,a as Zt,s as te,q as Dt,r as pt,b as yt,o as ee,e as oe}from"./firebase-BVPIn7zq.js";import{c as X,B as L,T as rt,F as wt,a as re,I as St,P as ae,b as ne,O as se,d as ie,V as le,e as ce,f as fe,C as ue,g as gt,A as de,S as me,h as At,i as pe,j as It,k as ye,l as ge,G as be,m as he,n as xe,o as ve,p as _e,q as Te,r as Lt,M as we,s as Se,t as Ae,u as Ie,v as Le,w as Ee,x as Pe,y as it,z as tt,D as ke,E as Ne,H as Ce,L as De,J as Me,K as je,N as Re,Q as Fe,R as Oe}from"./mui-v1g0gyuk.js";import{u as Be,g as Mt,i as $e,a as ze,b as He,c as Ve,d as We,e as Ue,f as Ge,h as qe,j as Ke,k as Ye,l as Xe,m as Qe,n as Je}from"./echarts-CvmrDgMW.js";import"./zrender-I8LPVbhm.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&r(n)}).observe(document,{childList:!0,subtree:!0});function a(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(s){if(s.ep)return;s.ep=!0;const o=a(s);fetch(s.href,o)}})();const Ze={apiKey:"AIzaSyCGISwf0hk9UbvKVxeGyb5YH3d90CugWH0",authDomain:"demoapp-220e0.firebaseapp.com",databaseURL:"https://demoapp-220e0-default-rtdb.firebaseio.com",projectId:"demoapp-220e0",storageBucket:"demoapp-220e0.firebasestorage.app",messagingSenderId:"951299710394",appId:"1:951299710394:web:ef61759ece6e8cd9ab5183",measurementId:"G-N4DEMTT3L3"},jt=Qt(Ze),bt=Jt(jt),to=Zt(jt),nt=t=>typeof t=="number"&&!isNaN(t),Q=t=>typeof t=="string",K=t=>typeof t=="function",eo=t=>Q(t)||nt(t),ht=t=>Q(t)||K(t)?t:null,oo=(t,e)=>t===!1||nt(t)&&t>0?t:e,xt=t=>N.isValidElement(t)||Q(t)||K(t)||nt(t);function ro(t,e,a=300){let{scrollHeight:r,style:s}=t;requestAnimationFrame(()=>{s.minHeight="initial",s.height=r+"px",s.transition=`all ${a}ms`,requestAnimationFrame(()=>{s.height="0",s.padding="0",s.margin="0",setTimeout(e,a)})})}function ao({enter:t,exit:e,appendPosition:a=!1,collapse:r=!0,collapseDuration:s=300}){return function({children:o,position:n,preventExitTransition:l,done:d,nodeRef:g,isIn:w,playToast:T}){let A=a?`${t}--${n}`:t,E=a?`${e}--${n}`:e,I=N.useRef(0);return N.useLayoutEffect(()=>{let k=g.current,C=A.split(" "),f=c=>{c.target===g.current&&(T(),k.removeEventListener("animationend",f),k.removeEventListener("animationcancel",f),I.current===0&&c.type!=="animationcancel"&&k.classList.remove(...C))};k.classList.add(...C),k.addEventListener("animationend",f),k.addEventListener("animationcancel",f)},[]),N.useEffect(()=>{let k=g.current,C=()=>{k.removeEventListener("animationend",C),r?ro(k,d,s):d()};w||(l?C():(I.current=1,k.className+=` ${E}`,k.addEventListener("animationend",C)))},[w]),R.createElement(R.Fragment,null,o)}}function Et(t,e){return{content:Rt(t.content,t.props),containerId:t.props.containerId,id:t.props.toastId,theme:t.props.theme,type:t.props.type,data:t.props.data||{},isLoading:t.props.isLoading,icon:t.props.icon,reason:t.removalReason,status:e}}function Rt(t,e,a=!1){return N.isValidElement(t)&&!Q(t.type)?N.cloneElement(t,{closeToast:e.closeToast,toastProps:e,data:e.data,isPaused:a}):K(t)?t({closeToast:e.closeToast,toastProps:e,data:e.data,isPaused:a}):t}function no({closeToast:t,theme:e,ariaLabel:a="close"}){return R.createElement("button",{className:`Toastify__close-button Toastify__close-button--${e}`,type:"button",onClick:r=>{r.stopPropagation(),t(!0)},"aria-label":a},R.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},R.createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}function so({delay:t,isRunning:e,closeToast:a,type:r="default",hide:s,className:o,controlledProgress:n,progress:l,rtl:d,isIn:g,theme:w}){let T=s||n&&l===0,A={animationDuration:`${t}ms`,animationPlayState:e?"running":"paused"};n&&(A.transform=`scaleX(${l})`);let E=X("Toastify__progress-bar",n?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${w}`,`Toastify__progress-bar--${r}`,{"Toastify__progress-bar--rtl":d}),I=K(o)?o({rtl:d,type:r,defaultClassName:E}):X(E,o),k={[n&&l>=1?"onTransitionEnd":"onAnimationEnd"]:n&&l<1?null:()=>{g&&a()}};return R.createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":T},R.createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${w} Toastify__progress-bar--${r}`}),R.createElement("div",{role:"progressbar","aria-hidden":T?"true":"false","aria-label":"notification timer","aria-valuenow":n?Math.round(l*100):void 0,"aria-valuemin":0,"aria-valuemax":100,className:I,style:A,...k}))}let io=1;const Ft=()=>`${io++}`;function lo(t,e,a){let r=1,s=0,o=[],n=[],l=e,d=new Map,g=new Set,w=c=>(g.add(c),()=>g.delete(c)),T=()=>{n=Array.from(d.values()),g.forEach(c=>c())},A=({containerId:c,toastId:p,updateId:v})=>{let m=c?c!==t:t!==1,b=d.has(p)&&v==null;return m||b},E=(c,p)=>{d.forEach(v=>{var m;p!=null&&p!==v.props.toastId||(m=v.toggle)==null||m.call(v,c)})},I=c=>{var p,v;c.isActive&&((p=c.props)==null||(v=p.onClose)==null||v.call(p,c.removalReason),c.isActive=!1,a(Et(c,"removed")))},k=c=>{if(c==null)d.forEach(I);else{let p=d.get(c);p&&I(p)}T()},C=()=>{s-=o.length,o=[]},f=c=>{var p,v;let{toastId:m,updateId:b}=c.props,u=b==null;c.staleId&&d.delete(c.staleId),c.isActive=!0,d.set(m,c),T(),a(Et(c,u?"added":"updated")),u&&((p=(v=c.props).onOpen)==null||p.call(v))};return{id:t,props:l,observe:w,toggle:E,removeToast:k,toasts:d,clearQueue:C,buildToast:(c,p)=>{if(A(p))return;let{toastId:v,updateId:m,data:b,staleId:u,delay:S}=p,y=m==null;y&&s++;let x={...l,style:l.toastStyle,key:r++,...Object.fromEntries(Object.entries(p).filter(([_,P])=>P!=null)),toastId:v,updateId:m,data:b,isIn:!1,className:ht(p.className||l.toastClassName),progressClassName:ht(p.progressClassName||l.progressClassName),autoClose:!p.isLoading&&oo(p.autoClose,l.autoClose),closeToast(_){let P=d.get(v);P&&(P.removalReason=_,k(v))},deleteToast(){d.get(v)!=null&&(d.delete(v),s--,s<0&&(s=0),o.length>0?f(o.shift()):T())}};x.closeButton=l.closeButton,p.closeButton===!1||xt(p.closeButton)?x.closeButton=p.closeButton:p.closeButton===!0&&(x.closeButton=!xt(l.closeButton)||l.closeButton);let h={content:c,props:x,staleId:u};l.limit&&l.limit>0&&s>l.limit&&y?o.push(h):nt(S)?setTimeout(()=>{f(h)},S):f(h)},setProps(c){l=c},setToggle:(c,p)=>{let v=d.get(c);v&&(v.toggle=p)},isToastActive:c=>{var p;return(p=d.get(c))==null?void 0:p.isActive},getSnapshot:()=>n}}const V=new Map;let at=[];const vt=new Set,co=t=>vt.forEach(e=>e(t)),Ot=()=>V.size>0;function fo(){at.forEach(t=>$t(t.content,t.options)),at=[]}const uo=(t,{containerId:e})=>{var a;return(a=V.get(e||1))==null?void 0:a.toasts.get(t)};function Bt(t,e){var a;if(e)return!!((a=V.get(e))!=null&&a.isToastActive(t));let r=!1;return V.forEach(s=>{s.isToastActive(t)&&(r=!0)}),r}function mo(t){if(!Ot())at=at.filter(e=>t!=null&&e.options.toastId!==t);else if(t==null||eo(t))V.forEach(e=>{e.removeToast(t)});else if(t&&("containerId"in t||"id"in t)){let e=V.get(t.containerId);e?e.removeToast(t.id):V.forEach(a=>{a.removeToast(t.id)})}}const po=(t={})=>{V.forEach(e=>{e.props.limit&&(!t.containerId||e.id===t.containerId)&&e.clearQueue()})};function $t(t,e){xt(t)&&(Ot()||at.push({content:t,options:e}),V.forEach(a=>{a.buildToast(t,e)}))}function yo(t){var e;(e=V.get(t.containerId||1))==null||e.setToggle(t.id,t.fn)}function Pt(t,e){V.forEach(a=>{e!=null&&e!=null&&e.containerId&&e?.containerId!==a.id||a.toggle(t,e?.id)})}function go(t){let e=t.containerId||1;return{subscribe(a){let r=lo(e,t,co);V.set(e,r);let s=r.observe(a);return fo(),()=>{s(),V.delete(e)}},setProps(a){var r;(r=V.get(e))==null||r.setProps(a)},getSnapshot(){var a;return(a=V.get(e))==null?void 0:a.getSnapshot()}}}function bo(t){return vt.add(t),()=>{vt.delete(t)}}function ho(t){return t&&(Q(t.toastId)||nt(t.toastId))?t.toastId:Ft()}function st(t,e){return $t(t,e),e.toastId}function ut(t,e){return{...e,type:e&&e.type||t,toastId:ho(e)}}function lt(t){return(e,a)=>st(e,ut(t,a))}function D(t,e){return st(t,ut("default",e))}D.loading=(t,e)=>st(t,ut("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...e}));function xo(t,{pending:e,error:a,success:r},s){let o;e&&(o=Q(e)?D.loading(e,s):D.loading(e.render,{...s,...e}));let n={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},l=(g,w,T)=>{if(w==null){D.dismiss(o);return}let A={type:g,...n,...s,data:T},E=Q(w)?{render:w}:w;return o?D.update(o,{...A,...E}):D(E.render,{...A,...E}),T},d=K(t)?t():t;return d.then(g=>l("success",r,g)).catch(g=>l("error",a,g)),d}D.promise=xo,D.success=lt("success"),D.info=lt("info"),D.error=lt("error"),D.warning=lt("warning"),D.warn=D.warning,D.dark=(t,e)=>st(t,ut("default",{theme:"dark",...e}));function vo(t){mo(t)}D.dismiss=vo,D.clearWaitingQueue=po,D.isActive=Bt,D.update=(t,e={})=>{let a=uo(t,e);if(a){let{props:r,content:s}=a,o={delay:100,...r,...e,toastId:e.toastId||t,updateId:Ft()};o.toastId!==t&&(o.staleId=t);let n=o.render||s;delete o.render,st(n,o)}},D.done=t=>{D.update(t,{progress:1})},D.onChange=bo,D.play=t=>Pt(!0,t),D.pause=t=>Pt(!1,t);function _o(t){var e;let{subscribe:a,getSnapshot:r,setProps:s}=N.useRef(go(t)).current;s(t);let o=(e=N.useSyncExternalStore(a,r,r))==null?void 0:e.slice();function n(l){if(!o)return[];let d=new Map;return t.newestOnTop&&o.reverse(),o.forEach(g=>{let{position:w}=g.props;d.has(w)||d.set(w,[]),d.get(w).push(g)}),Array.from(d,g=>l(g[0],g[1]))}return{getToastToRender:n,isToastActive:Bt,count:o?.length}}function To(t){let[e,a]=N.useState(!1),[r,s]=N.useState(!1),o=N.useRef(null),n=N.useRef({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:l,pauseOnHover:d,closeToast:g,onClick:w,closeOnClick:T}=t;yo({id:t.toastId,containerId:t.containerId,fn:a}),N.useEffect(()=>{if(t.pauseOnFocusLoss)return A(),()=>{E()}},[t.pauseOnFocusLoss]);function A(){document.hasFocus()||f(),window.addEventListener("focus",C),window.addEventListener("blur",f)}function E(){window.removeEventListener("focus",C),window.removeEventListener("blur",f)}function I(u){if(t.draggable===!0||t.draggable===u.pointerType){c();let S=o.current;n.canCloseOnClick=!0,n.canDrag=!0,S.style.transition="none",t.draggableDirection==="x"?(n.start=u.clientX,n.removalDistance=S.offsetWidth*(t.draggablePercent/100)):(n.start=u.clientY,n.removalDistance=S.offsetHeight*(t.draggablePercent===80?t.draggablePercent*1.5:t.draggablePercent)/100)}}function k(u){let{top:S,bottom:y,left:x,right:h}=o.current.getBoundingClientRect();u.pointerType==="mouse"&&t.pauseOnHover&&u.clientX>=x&&u.clientX<=h&&u.clientY>=S&&u.clientY<=y?f():C()}function C(){a(!0)}function f(){a(!1)}function c(){n.didMove=!1,document.addEventListener("pointermove",v),document.addEventListener("pointerup",m)}function p(){document.removeEventListener("pointermove",v),document.removeEventListener("pointerup",m)}function v(u){let S=o.current;if(n.canDrag&&S){n.didMove=!0,e&&f(),t.draggableDirection==="x"?n.delta=u.clientX-n.start:n.delta=u.clientY-n.start,n.start!==u.clientX&&(n.canCloseOnClick=!1);let y=t.draggableDirection==="x"?`${n.delta}px, var(--y)`:`0, calc(${n.delta}px + var(--y))`;S.style.transform=`translate3d(${y},0)`,S.style.opacity=`${1-Math.abs(n.delta/n.removalDistance)}`}}function m(){p();let u=o.current;if(n.canDrag&&n.didMove&&u){if(n.canDrag=!1,Math.abs(n.delta)>n.removalDistance){s(!0),t.closeToast(!0),t.collapseAll();return}u.style.transition="transform 0.2s, opacity 0.2s",u.style.removeProperty("transform"),u.style.removeProperty("opacity")}}let b={onPointerDown:I,onPointerUp:k};return l&&d&&(b.onMouseEnter=f,t.stacked||(b.onMouseLeave=C)),T&&(b.onClick=u=>{w&&w(u),n.canCloseOnClick&&g(!0)}),{playToast:C,pauseToast:f,isRunning:e,preventExitTransition:r,toastRef:o,eventHandlers:b}}const zt=typeof window<"u"?N.useLayoutEffect:N.useEffect,dt=({theme:t,type:e,isLoading:a,...r})=>R.createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:t==="colored"?"currentColor":`var(--toastify-icon-color-${e})`,...r});function wo(t){return R.createElement(dt,t,R.createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))}function So(t){return R.createElement(dt,t,R.createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))}function Ao(t){return R.createElement(dt,t,R.createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))}function Io(t){return R.createElement(dt,t,R.createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))}function Lo(){return R.createElement("div",{className:"Toastify__spinner"})}const _t={info:So,warning:wo,success:Ao,error:Io,spinner:Lo},Eo=t=>t in _t;function Po({theme:t,type:e,isLoading:a,icon:r}){let s=null,o={theme:t,type:e};return r===!1||(K(r)?s=r({...o,isLoading:a}):N.isValidElement(r)?s=N.cloneElement(r,o):a?s=_t.spinner():Eo(e)&&(s=_t[e](o))),s}const ko=(t,e=!1)=>({enter:`Toastify--animate Toastify__${t}-enter`,exit:`Toastify--animate Toastify__${t}-exit`,appendPosition:e}),No=({children:t,isIn:e,done:a,playToast:r})=>(N.useLayoutEffect(()=>{r()},[]),N.useEffect(()=>{e||a()},[e]),R.createElement(R.Fragment,null,t)),Co=ao(ko("bounce",!0)),Do=t=>{let{isRunning:e,preventExitTransition:a,toastRef:r,eventHandlers:s,playToast:o}=To(t),{closeButton:n,children:l,autoClose:d,onClick:g,type:w,hideProgressBar:T,closeToast:A,transition:E,position:I,className:k,style:C,progressClassName:f,updateId:c,role:p,progress:v,rtl:m,toastId:b,deleteToast:u,isIn:S,isLoading:y,closeOnClick:x,theme:h,ariaLabel:_}=t,P=X("Toastify__toast",`Toastify__toast-theme--${h}`,`Toastify__toast--${w}`,{"Toastify__toast--rtl":m},{"Toastify__toast--close-on-click":x}),$=K(k)?k({rtl:m,position:I,type:w,defaultClassName:P}):X(P,k),j=Po(t),O=E||No,z=!!v||!d,F={closeToast:A,type:w,theme:h},M=null;return n===!1||(M=K(n)?n(F):N.isValidElement(n)?N.cloneElement(n,F):no(F)),R.createElement(O,{isIn:S,done:u,position:I,preventExitTransition:a,nodeRef:r,playToast:o},R.createElement("div",{id:b,tabIndex:0,onClick:g,"data-in":S,className:$,...s,style:C,ref:r,...S&&{role:p,"aria-label":_}},j!=null&&R.createElement("div",{className:X("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!y})},j),Rt(l,t,!e),M,!t.customProgressBar&&R.createElement(so,{...c&&!z?{key:`p-${c}`}:{},rtl:m,theme:h,delay:d,isRunning:e,isIn:S,closeToast:A,hide:T,type:w,className:f,controlledProgress:z,progress:v||0})))},Mo={position:"top-right",transition:Co,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:t=>t.altKey&&t.code==="KeyT"};function jo(t){let e={...Mo,...t},a=t.stacked,[r,s]=N.useState(!0),o=N.useRef(null),{getToastToRender:n,isToastActive:l,count:d}=_o(e),{className:g,style:w,rtl:T,containerId:A,hotKeys:E}=e;function I(C){let f=X("Toastify__toast-container",`Toastify__toast-container--${C}`,{"Toastify__toast-container--rtl":T});return K(g)?g({position:C,rtl:T,defaultClassName:f}):X(f,ht(g))}function k(){a&&(s(!0),D.play())}return zt(()=>{if(a){var C;let f=o.current.querySelectorAll('[data-in="true"]'),c=(C=e.position)==null?void 0:C.includes("top"),p=0,v=0;Array.from(f).reverse().forEach((m,b)=>{let u=m;u.classList.add("Toastify__toast--stacked"),b>0&&(u.dataset.collapsed=`${r}`),u.dataset.pos||(u.dataset.pos=c?"top":"bot");let S=p*(r?.2:1)+(r?0:12*b),y=Math.max(.5,1-(r?v:0));u.style.setProperty("--y",`${c?S:S*-1}px`),u.style.setProperty("--g","12"),u.style.setProperty("--s",`${y}`),p+=u.offsetHeight,v+=.025})}},[r,d,a]),N.useEffect(()=>{function C(f){let c=o.current;if(E(f)){var p;c==null||(p=c.querySelector('[tabIndex="0"]'))==null||p.focus(),s(!1),D.pause()}f.key==="Escape"&&(document.activeElement===c||c!=null&&c.contains(document.activeElement))&&(s(!0),D.play())}return document.addEventListener("keydown",C),()=>{document.removeEventListener("keydown",C)}},[E]),R.createElement("section",{ref:o,className:"Toastify",id:A,onMouseEnter:()=>{a&&(s(!1),D.pause())},onMouseLeave:k,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":e["aria-label"]},n((C,f)=>{let c=f.length?{...w}:{...w,pointerEvents:"none"};return R.createElement("div",{tabIndex:-1,className:I(C),"data-stacked":a,style:c,key:`c-${C}`},f.map(({content:p,props:v})=>R.createElement(Do,{...v,stacked:a,collapseAll:k,isIn:l(v.toastId,v.containerId),key:`t-${v.key}`},p)))}))}var Ro=`:root {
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
`;const kt=new Map,Fo=(t,e,a=!1)=>{zt(()=>{if(typeof document>"u")return;let r=document,s=kt.get(r);if(s){e&&s.setAttribute("nonce",e);return}let o=r.createElement("style");o.textContent=t,e&&o.setAttribute("nonce",e),a?r.head.appendChild(o):r.head.prepend(o),kt.set(r,o)},[e])};function Oo(t){return Fo(Ro,t.nonce,t.appendStyleSheet),R.createElement(jo,t)}async function Bo(t,e,a,r){try{if(!t||!e){D.error("Username and Password are required");return}a?(localStorage.setItem("username",t),localStorage.setItem("password",e),localStorage.setItem("rememberMe","true")):(localStorage.removeItem("username"),localStorage.removeItem("password"),localStorage.setItem("rememberMe","false"));const s=await te(to,t,e);if(s.user){D.success("Login successful"),console.log("User",s.user);const o=s.user.uid,n=`/doctors/${o}/registerId`,l=Dt(pt(bt,n)),g=(await yt(l)).val();o&&g&&(localStorage.setItem("doc_uid",o),localStorage.setItem("doc_registerId",g),r("/dashboard"))}}catch(s){console.error("Error during login:",s),s.code==="auth/invalid-credential"?D.error("Invalid Credentials"):D.error(s.code)}}const Ht="/JJM-Neonates-Statistics/assets/logo2-BjFJz2HJ.png";function $o(){const[t,e]=N.useState(""),[a,r]=N.useState(""),[s,o]=N.useState(!1),[n,l]=N.useState(!1);N.useEffect(()=>{function T(){if(localStorage.getItem("rememberMe")==="true"){const E=localStorage.getItem("username")||"",I=localStorage.getItem("password")||"";e(E),r(I),o(!0)}}T()},[]);const d=Ct(),g=()=>l(T=>!T),w=T=>{T.preventDefault(),Bo(t,a,s,d)};return i.jsxs(L,{sx:{bgcolor:"#25b2f394",display:"flex",flexDirection:{xs:"column",md:"row"},minHeight:"100vh",p:{xs:2,md:8},gap:4},children:[i.jsxs(L,{sx:{display:"flex",flexDirection:"column",alignItems:"center",width:{xs:"100%",md:"60%"}},children:[i.jsx(L,{sx:{textAlign:"center",display:"flex",flexDirection:"row",flexWrap:"wrap",alignItems:"center",justifyContent:"center",color:"white",mb:4,gap:2},children:i.jsx("img",{src:Ht,alt:"logo",style:{width:"100%",maxWidth:400}})}),i.jsxs(rt,{sx:{color:"white",fontSize:"1rem",textAlign:"justify"},children:["Sri Shankara National Centre for Cancer Prevention and Research is a leading centre for oncology research in India and is committed to advancing the strategies for cancer prevention, cancer detection and cancer treatment to alleviate the burden of cancer across the globe. Under Sri Shankara Cancer Foundation, Sri Shankara National Centre for Cancer Prevention & Research is recognised as a Scientific & Industrial Research Organisation by DSIR, Government of India.",i.jsx("br",{}),i.jsx("br",{}),'"Svasthya" is a Bio-informatics platform for remote health discovery and delivery. Svasthya enables automation of complex clinical workflows along with the time coordinated bio vitals measurement. Svasthya enables remote review of the users vitals, context & other details enabling effective triaging & screening.']})]}),i.jsxs(L,{component:"form",onSubmit:w,sx:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",width:{xs:"100%",md:"40%"},gap:3,p:4},children:[i.jsx(wt,{fullWidth:!0,variant:"outlined",children:i.jsx(re,{label:"Email",variant:"outlined",value:t,onChange:T=>e(T.target.value),InputProps:{endAdornment:i.jsx(St,{position:"end",children:i.jsx(ae,{sx:{color:"white"}})}),style:{backgroundColor:"white"}},sx:{"& .MuiInputBase-root":{backgroundColor:"white",borderRadius:"10px",overflow:"hidden"},"& .MuiInputLabel-root":{color:"black"},"& .MuiOutlinedInput-notchedOutline":{borderColor:"black"},"& .MuiSvgIcon-root":{color:"black"}}})}),i.jsxs(wt,{fullWidth:!0,variant:"outlined",children:[i.jsx(ne,{sx:{color:"black"},htmlFor:"outlined-adornment-password",children:"Password"}),i.jsx(se,{type:n?"text":"password",value:a,onChange:T=>r(T.target.value),endAdornment:i.jsx(St,{position:"end",children:i.jsx(ie,{onClick:g,edge:"end",children:n?i.jsx(le,{sx:{color:"black"}}):i.jsx(ce,{sx:{color:"black"}})})}),label:"Password",sx:{bgcolor:"white",borderRadius:"10px",overflow:"hidden","& .MuiOutlinedInput-notchedOutline":{borderColor:"black"}}})]}),i.jsx(fe,{control:i.jsx(ue,{onClick:()=>o(T=>!T),checked:s,sx:{color:"white","&.Mui-checked":{color:"white"}}}),label:"Remember Me",sx:{alignSelf:"flex-start",color:"white"}}),i.jsx(gt,{type:"submit",variant:"contained",sx:{bgcolor:"white",color:"black"},children:"Login"})]})]})}Be([ze,He,Ve,We,Ue,Ge,qe,Ke,Ye,Xe,Qe,Je]);function U(t){return Mt(t)||$e(t,null,{renderer:"canvas"})}function zo(t){return Mt(t)}function W(t){if(Array.isArray(t))return t.some(W);if(t&&typeof t=="object")return Object.values(t).some(W);if(t==null||t==="")return!1;const e=Number(t);return Number.isFinite(e)&&e!==0}function B(t){t.clear(),t.setOption({graphic:{elements:[{type:"text",left:"center",top:"middle",silent:!0,style:{text:"No Data",fill:"#999",fontSize:16,fontWeight:"normal"}}]}},!0)}function Ho(t,e,a){try{if(!t)return;const r=U(t);if(e==0&&a==0){B(r);return}const s=e+a,o={title:{text:`Total: ${Number(s)||0}`,left:"center",top:"center",textStyle:{fontSize:14}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",padding:[8,8,8,8],itemWidth:12,itemHeight:12,textStyle:{fontSize:11},data:["Male","Female"]},series:[{name:"Patients",type:"pie",radius:["58%","82%"],center:["52%","48%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:Number(e)||0,name:"Male",itemStyle:{color:"#03A3FF"}},{value:Number(a)||0,name:"Female",itemStyle:{color:"#EC49A7"}}]}]};r.setOption(o,!0)}catch(r){console.error("Error in plotPCDNOP:",r)}}function Vo(t,e){try{if(!t)return;const a=Object.keys(e),r=a.map(l=>Number(e[l]?.m)||0),s=a.map(l=>Number(e[l]?.f)||0),o=U(t);if(!W([r,s])){B(o);return}const n={tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},legend:{top:10,data:["Male","Female"]},grid:{top:"18%",left:"2%",right:"2%",bottom:"20%",containLabel:!0},xAxis:{type:"category",data:a,name:"Age Group (Weeks)",nameLocation:"middle",nameGap:32,axisTick:{alignWithLabel:!0},axisLabel:{interval:0,fontSize:10}},yAxis:{type:"value",name:"Patient Count",min:0,minInterval:1,axisLabel:{formatter:l=>Number.isInteger(l)?String(l):""}},series:[{name:"Male",type:"bar",data:r,itemStyle:{color:"#03A3FF"},barGap:0},{name:"Female",type:"bar",data:s,itemStyle:{color:"#EC49A7"}}]};o.setOption(n,!0)}catch(a){console.error("Error in plotPCDADMF:",a)}}const Wo=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ct=t=>{const e=new Date(Number(t)*1e3);return`${String(e.getDate()).padStart(2,"0")}/${Wo[e.getMonth()]}`};function Uo(t){if(typeof t!="string")return"";const[e,a]=t.split(" - ").map(r=>r.trim());return e&&a?`${ct(e)} - ${ct(a)}`:e?ct(e):""}function Go(t){if(typeof t!="string")return"";const[e,a]=t.split(" - ").map(r=>r.trim());return e?ct(e):""}function qo(t,e,a,r){try{if(!t)return;const s=U(t),o=a?U(a):null;s.off("click");const n=e?.week_dist;if(!n||typeof n!="object"){B(s);return}const l=Object.keys(n).sort((T,A)=>parseInt(T.slice(1))-parseInt(A.slice(1))),d=l.map(T=>Number(n[T]?.cnt)||0);if(!W(d)){B(s);return}const g=l.map((T,A)=>`Week ${A+1}`),w={tooltip:{trigger:"axis",axisPointer:{type:"shadow"},formatter:T=>{const A=Array.isArray(T)?T[0]:T,E=n[l[A.dataIndex]],I=Uo(E?.ts);return`${A.axisValue}${I?`<br/>${I}`:""}<br/>${A.marker}${A.seriesName}: ${A.value}`}},grid:{top:"10%",left:"1%",right:"3%",bottom:"5%",containLabel:!0},xAxis:{type:"category",name:"Weeks",data:g,axisTick:{alignWithLabel:!0},axisLabel:{fontSize:8,hideOverlap:!0}},yAxis:{type:"value",name:"Data Points",min:0,axisLabel:{fontSize:8}},series:[{name:"Data Points",type:"bar",data:d,cursor:"pointer",itemStyle:{color:"#1e88e5"}}]};s.setOption(w,!0),s.on("click",T=>{if(T.componentType!=="series"||T.seriesType!=="bar"||!o)return;const A=l[T.dataIndex],E=n[A];E&&(Ko(o,E,`Week ${T.dataIndex+1}`),o.resize())})}catch(s){console.error("Error in plotVDPVC:",s)}}function Ko(t,e,a){const r=e?.day;if(!r||typeof r!="object"){B(t);return}const s=Object.keys(r).sort((n,l)=>parseInt(n.slice(1))-parseInt(l.slice(1))),o=s.map(n=>Number(r[n]?.cnt)||0);if(!W(o)){B(t);return}t.setOption({title:{text:`${a} - Daily Data Points`,left:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"axis",axisPointer:{type:"shadow"},formatter:n=>{const l=Array.isArray(n)?n[0]:n,d=r[s[l.dataIndex]],g=Go(d?.ts);return`${l.axisValue}${g?`<br/>${g}`:""}<br/>${l.marker}${l.seriesName}: ${l.value}`}},grid:{top:"20%",left:"1%",right:"3%",bottom:"5%",containLabel:!0},xAxis:{type:"category",name:"Days",data:s.map((n,l)=>`Day ${l+1}`),axisTick:{alignWithLabel:!0},axisLabel:{fontSize:8,hideOverlap:!0}},yAxis:{type:"value",name:"Data Points",min:0,axisLabel:{fontSize:8}},series:[{name:"Data Points",type:"bar",data:o,itemStyle:{color:"#1e88e5"}}]},!0)}function Yo(t,e){try{if(!t)return;const a=U(t);if(!W([e?.Normal,e?.Bradycardia,e?.Tachycardia])){B(a);return}const r=Number(e.Normal)||0,s=Number(e.Bradycardia)||0,o=Number(e.Tachycardia)||0,l={title:{text:`Total: ${Number(e.Total)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:["Tachycardia (>160)","Normal (100-160)","Bradycardia (<100)"]},series:[{name:"Heart Rate",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:s,name:"Bradycardia (<100)",itemStyle:{color:"#90caf9"}},{value:r,name:"Normal (100-160)",itemStyle:{color:"#26a69a"}},{value:o,name:"Tachycardia (>160)",itemStyle:{color:"#ef5350"}}]}]};a.setOption(l,!0)}catch(a){console.error("Error in plotVDPHR:",a)}}function Xo(t,e){try{if(!t)return;const a=U(t);if(!W([e?.Normal,e?.Low])){B(a);return}const r=Number(e.Normal)||0,s=Number(e.Low)||0,n={title:{text:`Total: ${Number(e.Total)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:["Low (<95%)","Normal (≥95%)"]},series:[{name:"SpO₂",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:s,name:"Low (<95%)",itemStyle:{color:"#90caf9"}},{value:r,name:"Normal (≥95%)",itemStyle:{color:"#26a69a"}}]}]};a.setOption(n,!0)}catch(a){console.error("Error in plotVDPSPO2:",a)}}function Qo(t,e){try{if(!t)return;const a=U(t);if(!W([e?.Eupnea,e?.Bradypnea,e?.Tachypnea])){B(a);return}const r=Number(e.Eupnea)||0,s=Number(e.Bradypnea)||0,o=Number(e.Tachypnea)||0,l={title:{text:`Total: ${Number(e.Total)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:["Tachypnea (>20)","Eupnea (12-20)","Bradypnea (<12)"]},series:[{name:"Respiration Rate",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:r,name:"Eupnea (12-20)",itemStyle:{color:"#26a69a"}},{value:s,name:"Bradypnea (<12)",itemStyle:{color:"#90caf9"}},{value:o,name:"Tachypnea (>20)",itemStyle:{color:"#ef5350"}}]}]};a.setOption(l,!0)}catch(a){console.error("Error in plotVDPRR:",a)}}function Jo(t,e){if(!t)return;const a=U(t);if(!W([e?.["Lower than normal"],e?.Normal,e?.Elevated,e?.["High (1)"],e?.["High (2)"]])){B(a);return}const r=[{value:Number(e["High (2)"])||0,name:"High (2)",itemStyle:{color:"#c62828"}},{value:Number(e["High (1)"])||0,name:"High (1)",itemStyle:{color:"#ef5350"}},{value:Number(e.Elevated)||0,name:"Elevated",itemStyle:{color:"#ffb74d"}},{value:Number(e.Normal)||0,name:"Normal",itemStyle:{color:"#26a69a"}},{value:Number(e["Lower than normal"])||0,name:"Lower than normal",itemStyle:{color:"#90caf9"}}],o={title:{text:`Total: ${Number(e.Total)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:r.map(n=>n.name)},series:[{name:"Blood Pressure",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:r}]};a.setOption(o,!0)}function Zo(t,e){if(!t)return;const a=U(t);if(!W([e?.["Lower than normal"],e?.Normal,e?.["Higher than normal"]])){B(a);return}const r=[{value:Number(e["Higher than normal"])||0,name:"Higher than normal",itemStyle:{color:"#c62828"}},{value:Number(e.Normal)||0,name:"Normal",itemStyle:{color:"#26a69a"}},{value:Number(e["Lower than normal"])||0,name:"Lower than normal",itemStyle:{color:"#90caf9"}}],o={title:{text:`Total: ${Number(e.Total)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:r.map(n=>n.name)},series:[{name:"Blood Pressure",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:r}]};a.setOption(o,!0)}function tr(t,e,a,r,s){try{if(!t)return;const o=U(t);if(!e||!Array.isArray(e.pts)||!a||!e.clf){B(o);return}const n=e.pts.filter(I=>I!=null&&I.x!=null&&I.y!=null).flatMap(I=>{const k=Number(I.x);return Number.isFinite(k)?String(I.y).split(",").map(f=>Number(f.trim())).filter(Number.isFinite).map(f=>[k,f]):[]});if(!W(n)){B(o);return}const l=n.map(([I])=>I),d=a.Mean,g=e.clf.lloa,w=e.clf.uloa,T=Math.min(...l),A=Math.max(...l),E={tooltip:{trigger:"axis",axisPointer:{type:"cross"},formatter(I){if(!I||!I.length)return"";const k=[],C=I.filter(f=>f&&f.seriesType==="scatter"&&f.value);if(C.length){const f=C[0].value[0],c=C.map(p=>p.value[1]).join(", ");k.push(`Average: ${f},<br/>Difference: ${c}`)}return I.filter(f=>f&&f.seriesType==="line"&&f.value!=null).forEach(f=>{const c=Array.isArray(f.value)?f.value[1]:f.value;k.push(`<b>${f.seriesName}</b>: ${c}`)}),k.join("<br/>")}},grid:{top:"5%",left:"5%",right:"5%",bottom:"20%",containLabel:!0},dataZoom:[{type:"inside",xAxisIndex:0},{type:"slider",xAxisIndex:0},{type:"inside",yAxisIndex:0},{type:"slider",yAxisIndex:0}],xAxis:{type:"value",name:r,nameLocation:"middle",nameGap:30,min:T,max:A,axisLine:{onZero:!1},axisLabel:{formatter:function(I){return r==="Reference Temperature"?Number(I).toFixed(2):I}}},yAxis:{type:"value",name:s,nameLocation:"middle",nameGap:40},series:[{name:"Data",type:"scatter",symbolSize:6,data:n,itemStyle:{color:"#1e88e5"}},{name:"Mean Difference",type:"line",data:[[T,d],[A,d]],showSymbol:!1,lineStyle:{type:"solid",color:"#26a69a"}},{name:"+1.96 SD",type:"line",data:[[T,w],[A,w]],showSymbol:!1,lineStyle:{type:"dashed",color:"#ef5350"}},{name:"-1.96 SD",type:"line",data:[[T,g],[A,g]],showSymbol:!1,lineStyle:{type:"dashed",color:"#ef5350"}}]};o.setOption(E,!0)}catch(o){console.error("Error in plotVDA1:",o)}}function er(t,e,a,r){try{if(!t)return;const s=U(t);if(!e||!Array.isArray(e.pts)){B(s);return}const o=e.pts.filter(w=>w!=null&&w.x!=null&&w.y!=null).flatMap(w=>{const T=Number(w.x);return Number.isFinite(T)?String(w.y).split(",").map(E=>Number(E.trim())).filter(Number.isFinite).map(E=>[T,E]):[]});if(!W(o)){B(s);return}const n=o.flat(),l=Math.min(...n),d=Math.max(...n),g={tooltip:{trigger:"axis",axisPointer:{type:"cross"},formatter(w){if(!w||!w.length)return"";const T=[],A=w.filter(E=>E&&E.seriesType==="scatter"&&E.value);if(A.length){const E=A[0].value[0],I=A.map(k=>k.value[1]).join(", ");T.push(`Measure: ${E},<br/>Reference: ${I}`)}return T.join("<br/>")}},grid:{top:"5%",left:"5%",right:"5%",bottom:"20%",containLabel:!0},dataZoom:[{type:"inside",xAxisIndex:0},{type:"slider",xAxisIndex:0},{type:"inside",yAxisIndex:0},{type:"slider",yAxisIndex:0}],xAxis:{type:"value",name:a,nameLocation:"middle",nameGap:30,min:l,max:d},yAxis:{type:"value",name:r,nameLocation:"middle",nameGap:40,min:l,max:d},series:[{name:"Data",type:"scatter",symbolSize:6,data:o,itemStyle:{color:"#1e88e5"}},{name:"Identity Line",type:"line",data:[[l,l],[d,d]],showSymbol:!1,lineStyle:{type:"dashed",color:"#91CC75"}}]};s.setOption(g,!0)}catch(s){console.error("Error in plotVDA2:",s)}}function or(t,e,a,r){try{if(!t)return;const s=U(t);if(!e||!Array.isArray(e.bins)||!Array.isArray(e.vals)){B(s);return}const o=e.vals.map(d=>typeof d=="object"&&d!==null?Number(d.me)||0:Number(d)||0),n=e.vals.map(d=>typeof d=="object"&&d!==null&&Number(d.sd)||0);if(e.bins.length===0||!W([o,n])){B(s);return}const l={tooltip:{trigger:"axis",textAlign:"left",extraCssText:"text-align:left;",axisPointer:{type:"shadow"},formatter:function(d){const g=d[0].dataIndex,w=e.bins[g],T=e.vals[g];let A=T.me?T.me:"-",E=T.sd?T.sd:"-",I=`Category ${w}`;return I+=`<br/><span style='color:#1976d2'>Mean</span>: ${A}`,I+=`<br/><span style='color:#ff9800'>Standard Deviation</span>: ${E}`,I}},legend:{data:["Mean","Standard Deviation"],top:10,right:10,orient:"horizontal"},grid:{top:"5%",right:"5%",left:"5%",bottom:"10%",containLabel:!0},xAxis:{type:"value",name:r,position:"bottom",nameLocation:"middle",nameGap:28,splitLine:{lineStyle:{type:"dashed"}}},yAxis:{type:"category",name:"",axisLine:{show:!0},axisLabel:{show:!0},axisTick:{show:!0},splitLine:{show:!1},data:e.bins},series:[{name:"Mean",type:"bar",data:o,itemStyle:{color:"#1976d2"}},{name:"Standard Deviation",type:"bar",data:n,itemStyle:{color:"#ff9800"}}]};s.setOption(l,!0)}catch(s){console.error("Error in plotVDA3:",s)}}function rr(t,e,a,r){try{if(!t)return;const s=U(t);if(!e||!Array.isArray(e.bins)||!Array.isArray(e.vals)){B(s);return}const o=e.vals.map(l=>Number(l)||0);if(e.bins.length===0||!W(o)){B(s);return}const n={tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{top:"5%",left:"5%",right:"5%",bottom:"18%",containLabel:!0},xAxis:{type:"category",name:a,nameLocation:"middle",nameGap:35,data:e.bins,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",name:r,nameLocation:"middle",nameGap:40,min:0},series:[{name:r,type:"bar",data:o,itemStyle:{color:"#ef5350"}}]};s.setOption(n,!0)}catch(s){console.error("Error in plotVDA4:",s)}}function ar(t,e,a){try{if(!t)return;const r=U(t);if(!Array.isArray(e)||e.length<5||!W(e)){B(r);return}const s={tooltip:{trigger:"item",axisPointer:{type:"shadow"},formatter(o){if(!o||!o.data||!Array.isArray(o.data))return"";const[,n,l,d,g,w]=o.data;return[`<b>${o.seriesName}</b>`,`Minimum: ${n}`,`First quartile (Q1): ${l}`,`Median: ${d}`,`Third quartile (Q3): ${g}`,`Maximum: ${w}`].join("<br/>")}},grid:{top:"5%",left:"5%",right:"5%",bottom:"10%",containLabel:!0},xAxis:{type:"value",min:e[0]-5,max:e[4]+5,name:a,nameLocation:"middle",nameGap:30,axisLabel:{formatter:function(o){return Number.isInteger(o)?o:Number(o).toFixed(2)}}},yAxis:{type:"category",data:[""],axisLine:{show:!1},axisTick:{show:!1},axisLabel:{show:!1},splitLine:{show:!1}},series:[{name:"Box",type:"boxplot",data:[e],itemStyle:{color:"#42a5f5",borderColor:"#1e88e5"},boxWidth:[40,60]}]};r.setOption(s,!0)}catch(r){console.error("Error in plotVDA5:",r)}}function nr(t){function e(o){const n=String(o).trim().toLowerCase();return n==="f"||n==="female"?"f":n==="m"||n==="male"?"m":null}function a(o,n,l){let d;l<28?d="< 28 weeks":l<=31?d="28 to 31 weeks":l<=33?d="32 to 33 weeks":l<=36?d="34 to 36 weeks":l<=38?d="37 to 38 weeks":l<=40?d="39 to 40 weeks":d=">= 41 weeks",o[`${n}_count`]++,o.age_dist[d][n]++}const r={age_dist:{"< 28 weeks":{m:0,f:0},"28 to 31 weeks":{m:0,f:0},"32 to 33 weeks":{m:0,f:0},"34 to 36 weeks":{m:0,f:0},"37 to 38 weeks":{m:0,f:0},"39 to 40 weeks":{m:0,f:0},">= 41 weeks":{m:0,f:0}},f_count:0,m_count:0},s=new Set;try{if(!Array.isArray(t))return r;for(const o of t){const n=o?.uid,l=o?.age,d=o?.gender,g=e(d);if(l==null||!g)continue;const w=Number(l);if(Number.isFinite(w)){if(n!=null){if(s.has(n))continue;s.add(n)}a(r,g,w)}}return r}catch(o){return console.error("An exception occurred while processing cohort data:",o),r}}function sr(t){function r(f){if(typeof f!="string")return[null,null];const c=f.split("/");if(c.length!==2||c.some(m=>m.trim()===""))return[null,null];const[p,v]=c.map(Number);return Number.isFinite(p)&&Number.isFinite(v)?[p,v]:[null,null]}function s(f){try{if(!Array.isArray(f)||f.length===0)return{};const c={};for(const b of f)try{let u;const S=Number(b.ts);if(b.ts!==null&&b.ts!==""&&Number.isFinite(S))u=new Date(S*1e3);else{const h=String(b.ts).trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4}) (\d{2}):(\d{2}):(\d{2})$/);if(!h)throw new Error("Invalid datetime format");const[,_,P,$,j,O,z]=h,F=new Date(Number($),Number(P),Number(_),Number(j),Number(O),Number(z)),M=new Date(Number($),Number(_),Number(P),Number(j),Number(O),Number(z)),q=(H,G,Y)=>H.getFullYear()===Number($)&&H.getMonth()===Y-1&&H.getDate()===G&&H.getHours()===Number(j)&&H.getMinutes()===Number(O)&&H.getSeconds()===Number(z);if(q(F,Number(_),Number(P)))u=F;else if(q(M,Number(P),Number(_)))u=M;else throw new Error("Invalid date")}if(Number.isNaN(u.getTime()))throw new Error("Invalid datetime");const y=new Date(u.getFullYear(),u.getMonth(),u.getDate()),x=Math.floor(y.getTime()/1e3);c[x]=(c[x]||0)+1}catch(u){console.warn(`Skipping invalid datetime string: ${b}`,u)}if(Object.keys(c).length===0)return{};const p={};for(const[b,u]of Object.entries(c)){const S=new Date(Number(b)*1e3),y=(S.getDay()+6)%7,x=new Date(S.getFullYear(),S.getMonth(),S.getDate()-y),h=Math.floor(x.getTime()/1e3);p[h]||(p[h]={}),p[h][y]={cnt:u}}const v={week:{}};return Object.keys(p).map(Number).sort((b,u)=>b-u).forEach((b,u)=>{const S=new Date(b*1e3),y=new Date(S.getFullYear(),S.getMonth(),S.getDate()+6),x=Math.floor(S.getTime()/1e3),h=Math.floor(new Date(y.getFullYear(),y.getMonth(),y.getDate()+1).getTime()/1e3)-1,_=Object.values(p[b]).reduce((j,O)=>j+O.cnt,0),P=`w${u+1}`,$={ts:`${x} - ${h}`,cnt:_,day:{}};for(let j=0;j<7;j++){const O=new Date(S.getFullYear(),S.getMonth(),S.getDate()+j),z=new Date(O.getFullYear(),O.getMonth(),O.getDate()+1),F=Math.floor(O.getTime()/1e3),M=Math.floor(z.getTime()/1e3)-1,q=p[b][j]||{};$.day[`d${j+1}`]={ts:`${F} - ${M}`,cnt:q.cnt||0}}v.week[P]=$}),v}catch(c){return console.error("Error grouping datetime strings:",c),{}}}function o(f,c){function p(y,x){return!y.length||x===void 0?0:y.filter(_=>Math.abs(_)<=x).length/y.length*100}function v(y,x){if(x<=0)return NaN;const h=x/(x+y*y),_=m(h,x/2,.5);return y>=0?1-.5*_:.5*_}function m(y,x,h){if(y<=0)return 0;if(y>=1)return 1;const _=Math.exp(u(x+h)-u(x)-u(h)+x*Math.log(y)+h*Math.log1p(-y));return y<(x+1)/(x+h+2)?_*b(y,x,h)/x:1-_*b(1-y,h,x)/h}function b(y,x,h){const j=x+h,O=x+1,z=x-1;let F=1,M=1-j*y/O;Math.abs(M)<1e-300&&(M=1e-300),M=1/M;let q=M;for(let H=1;H<=200;H++){const G=2*H;let Y=H*(h-H)*y/((z+G)*(x+G));M=1+Y*M,Math.abs(M)<1e-300&&(M=1e-300),F=1+Y/F,Math.abs(F)<1e-300&&(F=1e-300),M=1/M,q*=M*F,Y=-(x+H)*(j+H)*y/((x+G)*(O+G)),M=1+Y*M,Math.abs(M)<1e-300&&(M=1e-300),F=1+Y/F,Math.abs(F)<1e-300&&(F=1e-300),M=1/M;const mt=M*F;if(q*=mt,Math.abs(mt-1)<3e-14)break}return q}function u(y){const x=[676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,15056327351493116e-23];if(y<.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*y))-u(1-y);y-=1;let h=.9999999999998099;for(let P=0;P<x.length;P++)h+=x[P]/(y+P+1);const _=y+x.length-.5;return .5*Math.log(2*Math.PI)+(y+.5)*Math.log(_)-_+Math.log(h)}function S(y,x,h){const _=y.length;if(_===0)return[{me:"0.0",sd:"0.0",ci:"0.0",pv:"1.0",prop:h},{clf:{lloa:0,uloa:0},pts:x}];const P=y.reduce((J,Z)=>J+Z,0)/_;let $=0,j=0;_>1&&($=y.reduce((J,Z)=>J+(Z-P)**2,0)/(_-1),j=Math.sqrt($));let O=0,z=0,F=1,M=0;if(_>1&&j>0){const Z=1.959963984540054*(j/Math.sqrt(_));z=P+Z,O=P-Z;const Vt=_-1,Wt=Math.sqrt($/_),Ut=Math.abs(P/Wt);F=2*v(-Ut,Vt),M=Math.sqrt(y.reduce((Gt,qt)=>Gt+qt**2,0)/_)}const q=P-1.96*j,H=P+1.96*j,G=J=>Number(J.toFixed(2));return[{me:String(G(P)),sd:String(G(j)),ci:`${G(O)} to ${G(z)} @ CL 95%`,pv:F<.01?"< 0.01":String(Number(F.toFixed(4))),rms:String(G(M)),prop:`${h.toFixed(2)}%`},{clf:{lloa:q,uloa:H},pts:x}]}try{const y=[],x=[];for(const $ of f)try{const j=Number($.value),O=Number($.ref_value);if(!Number.isFinite(j)||!Number.isFinite(O))continue;const z=j-O,F=(j+O)/2;y.push({x:F,y:z}),x.push(z)}catch{continue}const _={HR:4,SPO2:4,RR:2,SBP:8,DBP:8,TEMP:.5}[c?.toUpperCase()],P=p(x,_);return S(x,y,P)}catch(y){return console.error("Error calculating Bland-Altman statistics:",y),[{},{clf:{lloa:0,uloa:0},pts:[]}]}}function n(f){const c=[];for(const p of f)try{const v=Number(p.value),m=Number(p.ref_value);if(!Number.isFinite(v)||!Number.isFinite(m))continue;c.push({x:v,y:m})}catch{continue}return{pts:c}}function l(f,c){function p(h){const _=Number(h);return h==null||h===""||!Number.isFinite(_)?null:_}function v(h,_){h<100?_.brady++:h<=160?_.norm++:_.tachy++}function m(h,_){h<95?_.low++:_.norm++}function b(h,_){h<40?_.brady++:h<=60?_.eup++:_.tachy++}function u(h,_,P){h<90||_<60?P.low++:h>=90&&h<=120&&_>=60&&_<=80?P.norm++:h>=120&&h<130&&_<80?P.elv++:h>=130&&h<=139||_>=80&&_<=89?P.h1++:(h>=140||_>=90)&&P.h2++}function S(h,_){h<36.5?_.low++:h<=37.5?_.norm++:_.high++}const x={hr:{counts:{brady:0,norm:0,tachy:0,tot:0},categorize:v},spo2:{counts:{low:0,norm:0,tot:0},categorize:m},rr:{counts:{brady:0,eup:0,tachy:0,tot:0},categorize:b},temp:{counts:{low:0,norm:0,high:0,tot:0},categorize:S},sbp:{counts:{elv:0,h1:0,h2:0,low:0,norm:0,tot:0}},dbp:{counts:{elv:0,h1:0,h2:0,low:0,norm:0,tot:0}}}[c.toLowerCase()];try{if(!x)return{};for(const h of f)if(c==="sbp"||c==="dbp"){const[_,P]=r(h.bp);_!==null&&P!==null&&(x.counts.tot++,u(_,P,x.counts))}else{const _=p(h.value);_!==null&&(x.counts.tot++,x.categorize(_,x.counts))}return x.counts}catch(h){return console.error(`Error processing ${c} categories:`,h),x.counts}}function d(f){const c=[];for(const m of f){const b=Number(m.value),u=Number(m.ref_value);!Number.isFinite(b)||!Number.isFinite(u)||c.push(b-u)}function p(m,b){if(!m.length)return null;const u=(m.length-1)*b,S=Math.floor(u),y=u-S;return S+1<m.length?m[S]+y*(m[S+1]-m[S]):m[S]}function v(m){if(!m.length)return[null,null,null,null,null];const b=[...m].sort((_,P)=>_-P),u=b[0],S=b[b.length-1],y=p(b,.25),x=p(b,.5),h=p(b,.75);return[u,y,x,h,S]}return v(c)}const g={HR:[["> 160","> 160",160,!1,null,!1],["100 - 160","100 - 160",100,!0,160,!0],["< 100","< 100",null,!1,100,!1]],SPO2:[[">= 95",">= 95",95,!0,null,!1],["< 95","< 95",null,!1,95,!1]],RR:[["> 60","> 60",60,!1,null,!1],["40 - 60","40 - 60",40,!0,60,!0],["< 40","< 40",null,!1,40,!1]],SBP:[[">= 140",">= 140",140,!0,null,!1],["130 - 139","130 - 139",130,!0,139,!0],["120 - 129","120 - 129",120,!0,129,!0],["90 - 119","90 - 119",90,!0,119,!0],["< 90","< 90",null,!1,90,!1]],DBP:[[">= 90",">= 90",90,!0,null,!1],["80 - 89","80 - 89",80,!0,89,!0],["60 - 79","60 - 79",60,!0,79,!0],["< 60","< 60",null,!1,60,!1]],TEMP:[["> 37.5","> 37.5",37.5,!1,null,!1],["36.5 - 37.5","36.5 - 37.5",36.5,!0,37.5,!0],["< 36.5","< 36.5",null,!1,36.5,!1]]};function w(f){const c=String(f).toUpperCase();return g[c]||[]}function T(f,c,p,v,m){const b=c===null||f>c||p&&f===c,u=v===null||f<v||m&&f===v;return b&&u}function A(f,c){for(const[,p,v,m,b,u]of c)if(T(f,v,m,b,u))return p;return null}function E(f){try{const c=f.value!==null&&f.value!==void 0?Number(f.value):null,p=f.ref_value!==null&&f.ref_value!==void 0?Number(f.ref_value):null;return!Number.isFinite(c)||!Number.isFinite(p)?[null,null]:[c,p]}catch{return[null,null]}}function I(f){const c=f.length;let p=0,v=0;if(c>0){p=f.reduce((b,u)=>b+u,0)/c;const m=c>1?f.reduce((b,u)=>b+(u-p)**2,0)/(c-1):0;v=Math.sqrt(m)}return{cnt:c,me:String(Number(p.toFixed(2))),sd:String(Number(v.toFixed(2)))}}function k(f,c){const p=w(c),v=p.map(m=>m[0]);try{const m=Object.fromEntries(v.map(u=>[u,[]]));for(const u of f){const[S,y]=E(u);if(S===null||y===null)continue;const x=A(y,p);x!==null&&m[x]&&m[x].push(S-y)}const b=v.map(u=>I(m[u]||[]));return{bins:v,vals:b}}catch(m){return console.error("An exception occurred while processing plot3:",m),{bins:v,vals:{}}}}function C(f){const c=[];for(const y of f){const x=Number(y.value),h=Number(y.ref_value);!Number.isFinite(x)||!Number.isFinite(h)||c.push(x-h)}if(!c.length)return{bins:[],vals:[]};const p=Math.min(...c),v=Math.max(...c);if(Math.abs(p-v)<1e-9){const y=Math.round(p);return{bins:[String(y)],vals:[c.length]}}const m=Math.floor(p),b=Math.ceil(v),u=[],S=[];for(let y=m;y<=b;y++)u.push(String(y)),S.push(0);for(const y of c){let x=Math.round(y);x=Math.max(m,Math.min(b,x)),S[x-m]++}return{bins:u,vals:S}}try{const f={hr:{},sbp:{},dbp:{},temp:{},rr:{},spo2:{}},c={hr:[],sbp:[],dbp:[],temp:[],rr:[],spo2:[]},p={hr:[],sbp:[],dbp:[],temp:[],rr:[],spo2:[]},v=m=>m!==""&&m!=null&&Number.isFinite(Number(m));for(const m of t)for(const b of Object.keys(c)){let u,S,y=["hr","spo2"].includes(b)?Number(m.ts):null;if(b==="sbp"||b==="dbp"){const h=b==="sbp"?0:1;u=r(m.bp)[h],S=r(m.ref_bp)[h]}else u=m[b],S=m[`ref_${b}`];const x=!["hr","spo2"].includes(b)||b==="hr"&&y!==null&&y>=1796841e3||b==="spo2"&&y!==null&&y>=1797273e3;v(u)&&v(S)&&x&&c[b].push({ts:m.ts,value:u,ref_value:S}),v(u)&&p[b].push({ts:m.ts,value:u})}for(const m in f){const b=c[m],u=p[m];console.log(m,b.length),f[m].weekDist=s(u);const[S,y]=o(b,m);f[m].table=S,f[m].plot2=y,f[m].plot1=l(u,m),f[m].plot3=d(b),f[m].plot4=k(b,m),console.log("result[vital][plot4]",f[m].plot4),f[m].plot5=C(b),f[m].plot6=n(b)}return f}catch(f){return console.error("Error processing vitals accuracy section:",f),null}}function ir(t,e){function a(o){if(!o)return"";const n=String(o).trim().toLowerCase();return["m","male"].includes(n)?"M":["f","female"].includes(n)?"F":"O"}function r(o){if(o==null||o==="")return"";if(typeof o=="string"){if(o=o.trim(),!o)return"";const l=o.match(/^([-+]?(?:\d+(?:\.\d*)?|\.\d+))\s*[A-Za-z%°]*$/);l&&(o=l[1])}if(["0","00","0/0","00/00","--°C"].includes(o)||o===0)return"";const n=Number(o);return Number.isFinite(n)?n:o}const s=[];try{return!t||typeof t!="object"||!e||typeof e!="object"?(console.log("Vital data or patient data is missing or invalid."),s):(Object.entries(e).forEach(([o,n])=>{if(!t[o]){console.log(`No vital data found for patient UUID: ${o}`);return}if(!n||typeof n!="object"){console.log(`Invalid patient information for patient UUID: ${o}`);return}if(!("age"in n)){console.log(`Age information missing for patient UUID: ${o}`);return}if(!("gender"in n)){console.log(`Gender information missing for patient UUID: ${o}`);return}if(!("docId"in n)){console.log(`docId information missing for patient UUID: ${o}`);return}const l=t[o];if(!l||typeof l!="object"){console.log(`Invalid vital data for patient UUID: ${o}`);return}Object.entries(l).forEach(([d,g])=>{if(!g||typeof g!="object")return;const w={ts:d,uid:o,age:n.age,gender:a(n.gender),docId:n.docId,hr:r(g.hr??""),ref_hr:r(g.ref_hr??""),spo2:r(g.spo2??""),ref_spo2:r(g.ref_spo2??""),bp:r(g.bp??""),ref_bp:r(g.ref_bp??""),rr:r(g.rr??""),ref_rr:r(g.ref_rr??""),temp:r(g.temp??""),ref_temp:r(g.ref_temp??"")};["hr","ref_hr","spo2","ref_spo2","bp","ref_bp","rr","ref_rr","temp","ref_temp"].every(A=>w[A]===""||w[A]===null)||s.push(w)})}),s)}catch(o){return console.error("An exception occurred while preprocessing data:",o),s}}const lr={HR:{idPrefix:"VDAHR",xAxisLabel1:"heart Rate in bpm",yAxisLabel1:"Error",xAxisLabel2:"Measured Heart Rate",yAxisLabel2:"Reference Heart Rate",xAxisLabel3:"",yAxisLabel3:"Heart Rate in bpm",xAxisLabel4:"Error in bpm",yAxisLabel4:"Samples",xAxisLabel5:"Error in bpm",yAxisLabel5:"Samples"},SPO2:{idPrefix:"VDASPO2",xAxisLabel1:"SPO2 in %",yAxisLabel1:"Error",xAxisLabel2:"Measured SPO2",yAxisLabel2:"Reference SPO2",xAxisLabel3:"",yAxisLabel3:"SPO2 in %",xAxisLabel4:"Error in %",yAxisLabel4:"Samples",xAxisLabel5:"Error in %",yAxisLabel5:"Samples"},RR:{idPrefix:"VDARR",xAxisLabel1:"Respiratory Rate in BrPM",yAxisLabel1:"Error",xAxisLabel2:"Measured Respiratory Rate",yAxisLabel2:"Reference Respiratory Rate",xAxisLabel3:"",yAxisLabel3:"Respiratory Rate in BrPM",xAxisLabel4:"Error in BrPM",yAxisLabel4:"Samples",xAxisLabel5:"Error in BrPM",yAxisLabel5:"Samples"},SBP:{idPrefix:"VDASBP",xAxisLabel1:"Refrence SBP",yAxisLabel1:"Error in mmHg",xAxisLabel2:"Measured SBP",yAxisLabel2:"Reference SBP",xAxisLabel3:"",yAxisLabel3:"SBP in mmHg",xAxisLabel4:"Error in mmHg",yAxisLabel4:"Samples",xAxisLabel5:"Error in mmHg",yAxisLabel5:"Samples"},DBP:{idPrefix:"VDADBP",xAxisLabel1:"Reference DBP",yAxisLabel1:"Error in mmHg",xAxisLabel2:"Measured DBP",yAxisLabel2:"Reference DBP",xAxisLabel3:"",yAxisLabel3:"DBP in mmHg",xAxisLabel4:"Error in mmHg",yAxisLabel4:"Samples",xAxisLabel5:"Error in mmHg",yAxisLabel5:"Samples"},TEMP:{idPrefix:"VDATEMP",xAxisLabel1:"Reference Temperature",yAxisLabel1:"Error in °C",xAxisLabel2:"Measured Temperature",yAxisLabel2:"Reference Temperature",xAxisLabel3:"",yAxisLabel3:"Temperature in °C",xAxisLabel4:"Error in °C",yAxisLabel4:"Samples",xAxisLabel5:"Error in °C",yAxisLabel5:"Samples"}};async function cr(t){try{const e=localStorage.getItem("doc_registerId"),r=Dt(pt(bt,"/patients"),ee("docId"),oe(e)),s=await yt(r),o={},n={},l="/icu_svasthya_ref";if(s.exists()){const d=[];s.forEach(w=>{const T=w.val(),A=w.key;o[A]={age:T.age,gender:T.gender,docId:T.docId};const E=pt(bt,`${l}/${A}`),I=yt(E).then(k=>{k.exists()?n[A]=k.val():console.log(`No vital data found for patient UUID: ${A}`)});d.push(I)}),await Promise.all(d);const g=ir(n,o);Promise.all([dr(g),ur(g,t)])}else console.log("No patients found.");fr();return}catch(e){console.error("Error fetching data from Firebase:",e);return}}function fr(){if(window.__echartsResizeListenerAttached)return;window.__echartsResizeListenerAttached=!0;const t=()=>{document.querySelectorAll(".echart-container").forEach(a=>{const r=zo(a);r&&r.resize()})};window.addEventListener("resize",t),t()}function ur(t,e){try{const a=sr(t);console.log("vitalsAccuracySection",a);const r=(s,o)=>{const n=a?.[s];return s=="rr"||s=="sbp"||s=="dbp"?{table:{Mean:"--","Standard deviation σ":"--","Confidence Interval (for mean error)":"--","P value":"--","RMS Error":"--",[o]:"--"}}:{weekDist:n?.weekDist,plot1:n?.plot1,plot2:n?.plot2,plot3:n?.plot3,plot4:n?.plot4,plot5:n?.plot5,plot6:n?.plot6,table:{Mean:n?.table?.me??"--","Standard deviation σ":n?.table?.sd??"--","Confidence Interval (for mean error)":n?.table?.ci??"--","P value":n?.table?.pv??"--","RMS Error":n?.table?.rms??"--",[o]:n?.table?.prop??"--"}}};e({HR:r("hr","Proportion of samples within ±4 BPM"),SPO2:r("spo2","Proportion of samples within ±4 %"),RR:r("rr","Proportion of samples within ±2 BrPM "),SBP:r("sbp","Proportion of samples within ±8 mmHg"),DBP:r("dbp","Proportion of samples within ±8 mmHg"),TEMP:r("temp","Proportion of samples within ±0.5 °C")})}catch(a){console.error("Error in computeSectionVitalsAccuracySection",a)}}function dr(t){try{const e=nr(t);Promise.all([Ho(document.getElementById("PCDNOP"),e.m_count,e.f_count),Vo(document.getElementById("PCDADMF"),e.age_dist)])}catch(e){console.error("Error in computeSectionTrialCohortData:",e)}}function mr(t,e){const a=lr[t];if(!a)return;const r=e?.[t];qo(document.getElementById(`${a.idPrefix}0`),{week_dist:r?.weekDist?.week});const s=document.getElementById(`${a.idPrefix}1`),o=r?.plot1;t==="HR"?Yo(s,{Normal:o?.norm,Bradycardia:o?.brady,Tachycardia:o?.tachy,Total:o?.tot}):t==="SPO2"?Xo(s,{Normal:o?.norm,Low:o?.low,Total:o?.tot}):t==="RR"?Qo(s,{Eupnea:o?.eup,Bradypnea:o?.brady,Tachypnea:o?.tachy,Total:o?.tot}):t==="SBP"||t==="DBP"?Jo(s,{"Lower than normal":o?.low,Normal:o?.norm,Elevated:o?.elv,"High (1)":o?.h1,"High (2)":o?.h2,Total:o?.tot}):t==="TEMP"&&Zo(s,{"Lower than normal":o?.low,Normal:o?.norm,"Higher than normal":o?.high,Total:o?.tot}),tr(document.getElementById(`${a.idPrefix}2`),r?.plot2,r?.table,a.xAxisLabel1,a.yAxisLabel1),ar(document.getElementById(`${a.idPrefix}3`),r?.plot3,a.xAxisLabel4),or(document.getElementById(`${a.idPrefix}4`),r?.plot4,a.xAxisLabel4,a.yAxisLabel4),rr(document.getElementById(`${a.idPrefix}5`),r?.plot5,a.xAxisLabel5,a.yAxisLabel5),er(document.getElementById(`${a.idPrefix}6`),r?.plot6,a.xAxisLabel2,a.yAxisLabel2)}const pr={"clinical trial progress":Ae,"trial completion status":Se,"trial progression":At,"vitals distribution":It,"heart rate":we,spo2:Lt,"respiratory rate":Lt,"blood pressure":Te,temperature:_e,"trial cohort":ve,"cohort size":xe,"cohort age distribution":he,"vitals accuracy":be,"medical regulatory standard":ge,"clinical trials accuracy":ye,"bland-altman plot":It,"box and whisker plot":pe,"error distribution":At,"error histogram":me,"correlation plot":de};function ft(t){return pr[String(t).trim().toLowerCase()]}function ot({text:t,size:e,type:a="normal"}){const r=ft(t),s={main:{fontWeight:700,color:"rgb(0, 69, 139)",textTransform:"uppercase",letterSpacing:"1px",lineHeight:1.2,fontSize:{xs:"0.9rem",sm:e==="h5"?"1.25rem":"1rem"}},normal:{fontWeight:650,color:"#355267",letterSpacing:"0.1px",fontSize:{xs:"0.78rem",sm:"1rem"}}};return i.jsxs(rt,{variant:e,component:"div",gutterBottom:!0,sx:{display:"flex",alignItems:"center",justifyContent:"center",gap:.75,whiteSpace:"nowrap",...s[a]},children:[r&&i.jsx(r,{"aria-hidden":"true",sx:{fontSize:"1em",flexShrink:0,color:"primary.main"}}),t]})}function yr(){return i.jsxs(L,{id:"TrialCohortSection",sx:{position:"relative",display:"flex",flexDirection:"column",gap:2,p:{xs:1.5,sm:2},pt:4,mb:2,scrollMarginTop:{xs:190,sm:110},background:"linear-gradient(145deg, #FFFFFF 0%, #F6F9FC 70%, #EDF4FA 100%)",border:"1px solid #C8D8EA",borderRadius:3,boxShadow:"0 10px 34px rgba(0,69,139,0.08)"},children:[i.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:i.jsx(ot,{text:"Trial Cohort",size:"h5",type:"main"})}),i.jsx(L,{sx:{mb:.5}}),i.jsxs(L,{sx:{display:"flex",flexDirection:{xs:"column",md:"row"},gap:2},children:[i.jsx(L,{sx:{flexBasis:{xs:"100%",md:"20%"},flexGrow:0},children:i.jsxs(L,{sx:{position:"relative",border:1,borderColor:"#C8D8EA",borderRadius:2,pt:2,display:"flex",justifyContent:"center",alignItems:"center"},children:[i.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:i.jsx(ot,{text:"Cohort size",size:"subtitle1",type:"normal"})}),i.jsx(L,{id:"PCDNOP",className:"echart-container",sx:{width:"100%",minHeight:{xs:200,sm:240},p:{xs:.5,sm:1}}})]})}),i.jsx(L,{sx:{flexBasis:{xs:"100%",md:"80%"},flexGrow:0,minWidth:0},children:i.jsxs(L,{sx:{position:"relative",border:1,borderColor:"#C8D8EA",borderRadius:2,pt:2,display:"flex",justifyContent:"center",alignItems:"center"},children:[i.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:i.jsx(ot,{text:"Cohort age distribution",size:"subtitle1",type:"normal"})}),i.jsx(L,{id:"PCDADMF",className:"echart-container",sx:{width:"100%",minHeight:{xs:200,sm:240},p:{xs:.5,sm:1}}})]})})]})]})}function Nt({data:t,header:e}){const a=e?ft(e):null,r=t?Object.entries(t):[];let s=e,o=r,n=null;if(!e&&r.length>0){const[l,d]=r[0];n=[l,d],o=r.slice(1)}return i.jsx(Ie,{component:Le,sx:{p:{xs:.25,sm:.5}},children:i.jsxs(Ee,{sx:{width:"100%"},size:"small","aria-label":"vitals accuracy table",children:[i.jsx(Pe,{children:s?i.jsx(it,{children:i.jsxs(tt,{colSpan:2,align:"center",sx:{backgroundColor:"#222",color:"white",fontWeight:"bold",fontSize:16},children:[a&&N.createElement(a,{"aria-hidden":"true",sx:{mr:.75,verticalAlign:"middle",fontSize:"1em"}}),s]})}):n?i.jsxs(it,{sx:{backgroundColor:"#222"},children:[i.jsxs(tt,{sx:{color:"white",fontWeight:"bold"},children:[(()=>{const l=ft(n[0]);return l?i.jsx(l,{"aria-hidden":"true",sx:{mr:.75,verticalAlign:"middle",fontSize:"1em"}}):null})(),n[0]]}),i.jsx(tt,{align:"right",sx:{color:"white",fontWeight:"bold"},children:n[1]})]}):null}),i.jsx(ke,{children:o.length===0?i.jsx(it,{children:i.jsx(tt,{colSpan:2,align:"center",children:"No data available"})}):o.map(([l,d])=>i.jsxs(it,{children:[i.jsxs(tt,{component:"th",scope:"row",children:[(()=>{const g=ft(l);return g?i.jsx(g,{"aria-hidden":"true",sx:{mr:.75,verticalAlign:"middle",fontSize:"1em"}}):null})(),l]}),i.jsx(tt,{align:"right",children:d})]},l))})]})})}function et({id:t,table_data:e,data:a,isVisible:r=!0}){const s=[{name:"Clinical Trial Progress",idNumber:0},{name:"Vital Distribution",idNumber:1},{name:"Bland-Altman Plot",idNumber:2},{name:"Box and Whisker Plot",idNumber:3},{name:"Error Distribution",idNumber:4},{name:"Error Histogram",idNumber:5},{name:"Correlation Plot",idNumber:6}];if(!r)return null;const o=s.slice(1),n=s[0];return i.jsxs(L,{id:t,sx:{display:"block"},children:[i.jsxs(L,{sx:{position:"relative",mt:2,minWidth:0,minHeight:{xs:300,sm:400},border:1,borderRadius:2,borderColor:"#C8D8EA",backgroundColor:"#FFFFFF",boxShadow:"0 6px 20px rgba(0,69,139,0.05)"},children:[i.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:i.jsx(ot,{text:n.name,size:"subtitle1",type:"normal"})}),i.jsx(L,{id:t+n.idNumber,className:"echart-container",sx:{width:"100%",height:{xs:300,sm:400},p:{xs:.5,sm:1},display:"flex",justifyContent:"center",alignItems:"center"}})]}),i.jsxs(L,{sx:{width:"100%",display:"grid",gridTemplateColumns:{xs:"1fr",sm:"repeat(2, minmax(0, 1fr))"},marginLeft:"auto",marginRight:"auto",gap:2,mt:2},children:[i.jsx(Nt,{data:e}),i.jsx(Nt,{data:a,header:"Clinical Trials Accuracy"})]}),i.jsx(L,{sx:{display:"grid",gridTemplateColumns:{xs:"1fr",sm:"repeat(2, minmax(0, 1fr))"},gap:2,mt:2},children:o.map((l,d)=>{const g=o.length%2===1,w=d===o.length-1;return i.jsxs(L,{sx:{position:"relative",mt:2,minWidth:0,minHeight:{xs:300,sm:400},border:1,borderRadius:2,borderColor:"#C8D8EA",backgroundColor:"#FFFFFF",boxShadow:"0 6px 20px rgba(0,69,139,0.05)",...g&&w&&{gridColumn:{xs:"auto",sm:"1 / span 2"},justifySelf:"center",width:{xs:"100%",sm:"50%"}}},children:[i.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:i.jsx(ot,{text:l.name,size:"subtitle1",type:"normal"})}),i.jsx(L,{id:t+l.idNumber,className:"echart-container",sx:{width:"100%",height:{xs:300,sm:400},p:{xs:.5,sm:1},display:"flex",justifyContent:"center",alignItems:"center"}})]},l.idNumber)})})]})}function gr({selectedVital:t,onVitalChange:e,vdaMetrics:a}){const r=["HR","SPO2","RR","SBP","DBP","TEMP"],s=Math.max(0,r.indexOf(t)),o={HR:{"Medical Regulatory Standard":"ISO 80601-2-61:2017","RMS Error":"< 4%"},SPO2:{"Medical Regulatory Standard":"ISO 80601-2-61:2017","RMS Error":"< 4%"},RR:{"Medical Regulatory Standard":"IEC 60601-2-27","RMS Error":"< 2BrPM"},SBP:{"Medical Regulatory Standard":"NIBP: ISO 81060-3:2022","Mean Error":"< +/- 5mmHg",SD:"< 8 mmHg"},DBP:{"Medical Regulatory Standard":"NIBP: ISO 81060-3:2022","Mean Error":"< +/- 5mmHg",SD:"< 8 mmHg"},TEMP:{"Medical Regulatory Standard":"ISO 80601-2-61:2017","RMS Error":"< 0.1°C"}};return N.useEffect(()=>{mr(t,a)},[t,a]),i.jsxs(L,{id:"section3",sx:{position:"relative",display:"flex",flexDirection:"column",gap:2,p:{xs:1.5,sm:2},pt:4,mb:2,scrollMarginTop:{xs:190,sm:110},border:"1px solid #C8D8EA",background:"linear-gradient(145deg, #FFFFFF 0%, #F6F9FC 70%, #EDF4FA 100%)",boxShadow:"0 10px 34px rgba(0,69,139,0.08)",borderRadius:3},children:[i.jsx(L,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:i.jsx(ot,{text:"Vitals accuracy",size:"h5",type:"main"})}),i.jsx(L,{sx:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",border:"1px solid #C8D8EA",borderRadius:3,p:{xs:1,sm:2}},children:i.jsxs(L,{sx:{width:"100%",textAlign:"center",alignItems:"center",position:"relative"},children:[i.jsx(L,{sx:{mb:2,display:"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center",gap:2},children:i.jsx(L,{sx:{flex:1}})}),i.jsx(L,{sx:{position:{xs:"relative",sm:"absolute"},top:{xs:"auto",sm:0},left:{xs:"auto",sm:"50%"},transform:{xs:"none",sm:"translate(-50%, -50%)"},width:{xs:"100%",sm:"auto"},maxWidth:"calc(100% - 16px)",mx:{xs:"auto",sm:0},mb:{xs:1,sm:0},bgcolor:"background.paper",px:1,borderRadius:2,zIndex:3,boxShadow:0},children:i.jsx(Ne,{value:s,onChange:(n,l)=>{e({target:{value:r[l]??r[0]}})},variant:"scrollable",scrollButtons:"auto","aria-label":"Vitals Tabs",sx:{"& .MuiTab-root":{textTransform:"none",fontWeight:700,color:"#60777D",minWidth:{xs:58,sm:72}},"& .Mui-selected":{color:"rgb(0, 69, 139)"},"& .MuiTabs-indicator":{backgroundColor:"rgb(0, 69, 139)",height:3,borderRadius:3}},children:r.map(n=>i.jsx(Ce,{label:n},n))})}),i.jsx(L,{id:"VDA",sx:{width:"100%",overflow:"hidden",mt:{xs:0,sm:"2rem"}},children:i.jsxs(L,{sx:{width:"100%"},children:[i.jsx(L,{sx:{flex:`0 0 ${100/r.length}%`,minWidth:0},children:i.jsx(et,{id:"VDAHR",table_data:o.HR,data:a?.HR?.table,isVisible:t==="HR"})}),i.jsx(L,{sx:{flex:`0 0 ${100/r.length}%`,minWidth:0},children:i.jsx(et,{id:"VDASPO2",table_data:o.SPO2,data:a?.SPO2?.table,isVisible:t==="SPO2"})}),i.jsx(L,{sx:{flex:`0 0 ${100/r.length}%`,minWidth:0},children:i.jsx(et,{id:"VDARR",table_data:o.RR,data:a?.RR?.table,isVisible:t==="RR"})}),i.jsx(L,{sx:{flex:`0 0 ${100/r.length}%`,minWidth:0},children:i.jsx(et,{id:"VDASBP",table_data:o.SBP,data:a?.SBP?.table,isVisible:t==="SBP"})}),i.jsx(L,{sx:{flex:`0 0 ${100/r.length}%`,minWidth:0},children:i.jsx(et,{id:"VDADBP",table_data:o.DBP,data:a?.DBP?.table,isVisible:t==="DBP"})}),i.jsx(L,{sx:{flex:`0 0 ${100/r.length}%`,minWidth:0},children:i.jsx(et,{id:"VDATEMP",table_data:o.TEMP,data:a?.TEMP?.table,isVisible:t==="TEMP"})})]})})]})})]})}function br(t){localStorage.removeItem("doc_uid"),localStorage.removeItem("doc_registerId"),t("/")}function hr(){const t=Ct(),[e,a]=N.useState("section1"),r=o=>{const n=document.getElementById(o);if(n){const l=window.innerWidth<600?180:96,d=n.getBoundingClientRect().top+window.pageYOffset-l;window.scrollTo({top:d,behavior:"smooth"})}};N.useEffect(()=>{const o=Array.from(document.querySelectorAll("#section1, #section2, #section3"));if(!o.length)return;const n=()=>{const l=window.innerHeight*.35,d=o.map(g=>({id:g.id,top:g.getBoundingClientRect().top})).filter(g=>g.top<=l);a(d.length?d.reduce((g,w)=>w.top>g.top?w:g).id:o[0].id)};return n(),window.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n),()=>{window.removeEventListener("scroll",n),window.removeEventListener("resize",n)}},[]);const s=[{id:"section1",label:"Overview"},{id:"section3",label:"Accuracy"},{id:"section2",label:"Cohort"}];return i.jsxs(L,{sx:{position:"sticky",top:{xs:8,sm:16},zIndex:1100,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:{xs:.5,sm:0},mb:3,px:{xs:1.25,sm:2},py:1,borderRadius:3,border:"1px solid rgba(255,255,255,0.16)",backgroundColor:"rgb(0, 69, 139)",color:"#ffffff",boxShadow:"0 10px 30px rgba(18,61,73,0.18)"},children:[i.jsxs(L,{sx:{display:"flex",alignItems:"center",gap:1.5},children:[i.jsx(L,{component:"img",src:Ht,alt:"SVASTHYa logo",sx:{height:{xs:34,sm:40},width:{xs:34,sm:40},borderRadius:1,objectFit:"contain"}}),i.jsxs(rt,{variant:"h6",sx:{fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",fontSize:{xs:"0.95rem",sm:"1.25rem"}},children:["SVASTHYA",i.jsx("sup",{style:{fontSize:"0.55em",marginLeft:"0.15rem"},children:"TM"})]})]}),i.jsx(L,{component:"nav","aria-label":"Dashboard sections",sx:{display:"flex",width:{xs:"100%",sm:"auto"},overflowX:"auto",gap:.5,pt:.5,pb:.25,order:{xs:3,sm:0}},children:s.map(o=>i.jsx(gt,{color:"inherit","aria-current":e===o.id?"location":void 0,onClick:()=>{a(o.id),r(o.id)},sx:{flex:"1 0 auto",minWidth:82,textTransform:"none",fontWeight:700,borderRadius:3,borderColor:"rgba(255,255,255,0.78)","&:hover":{borderColor:"#ffffff",backgroundColor:"rgba(255,255,255,0.12)"},...e===o.id&&{backgroundColor:"#ffffff",color:"rgb(0, 69, 139)",borderColor:"#ffffff","&:hover":{backgroundColor:"#EAF3FB",borderColor:"#EAF3FB"}}},children:o.label},o.id))}),i.jsx(gt,{variant:"outlined",color:"inherit",onClick:()=>{br(t)},sx:{borderColor:"rgba(255,255,255,0.78)",color:"#ffffff",textTransform:"none",fontWeight:500,px:{xs:1,sm:2.5},"&:hover":{borderColor:"#BBDEFB",backgroundColor:"rgba(187,222,251,0.15)"}},children:i.jsx(De,{sx:{mr:1}})})]})}function xr(){return i.jsxs(L,{component:"footer",sx:{display:"flex",flexDirection:{xs:"column",sm:"row"},justifyContent:"space-between",alignItems:{xs:"flex-start",sm:"center"},gap:{xs:.5,sm:0},mt:3,px:{xs:1,sm:2},py:1.5,borderTop:"1px solid #DDE8E6",color:"text.secondary"},children:[i.jsx(rt,{variant:"body2",color:"text.secondary",children:"© Copyright Samasti Health Technologies Ltd. All Rights Reserved"}),i.jsx(rt,{variant:"body2",color:"text.secondary",children:"Version 0.1.0"})]})}function vr(){const[t,e]=N.useState(null),[a,r]=N.useState("HR"),[s,o]=N.useState(!0);N.useEffect(()=>{async function l(){o(!0),await cr(e),o(!1)}l()},[]);const n=l=>{r(l.target.value)};return i.jsxs(L,{sx:{px:{xs:1.25,sm:2,lg:3},py:{xs:1.25,sm:2},minHeight:"100vh",background:"radial-gradient(circle at 8% 2%, rgba(0,69,139,0.12), transparent 22rem), radial-gradient(circle at 92% 18%, rgba(77,130,184,0.10), transparent 18rem), linear-gradient(135deg, #EEF4FA 0%, #F7F9FC 52%, #EAF1F8 100%)"},children:[i.jsx(Me,{sx:{color:"#fff",zIndex:l=>l.zIndex.drawer+1},open:s,children:i.jsx(je,{color:"inherit"})}),i.jsx(hr,{}),i.jsx(gr,{selectedVital:a,onVitalChange:n,vdaMetrics:t}),i.jsx(yr,{}),i.jsx(xr,{})]})}function _r(){return i.jsxs(i.Fragment,{children:[i.jsx(Oo,{position:"top-center"}),i.jsx(Kt,{children:i.jsxs(Yt,{children:[i.jsx(Tt,{path:"/",element:i.jsx($o,{})}),i.jsx(Tt,{path:"/dashboard",element:i.jsx(vr,{})})]})})]})}const Tr=Re({palette:{primary:{main:"rgb(0, 69, 139)",dark:"#003B78",light:"#4D82B8"},secondary:{main:"#4D82B8"},background:{default:"#EEF4FA",paper:"#FFFFFF"},text:{primary:"#18324A",secondary:"#60758A"}},typography:{fontFamily:'"Segoe UI", Inter, Arial, sans-serif'},shape:{borderRadius:12}});Xt.createRoot(document.getElementById("root")).render(i.jsx(N.StrictMode,{children:i.jsxs(Fe,{theme:Tr,children:[i.jsx(Oe,{}),i.jsx(_r,{})]})}));
