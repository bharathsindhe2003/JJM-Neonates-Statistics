import{a as L,r as v,u as _t,j as a,H as Nt,d as Bt,e as ft,f as Mt}from"./react--VcNmD6p.js";import{c as z,B as p,T as W,F as mt,a as Ot,I as ut,P as Ft,b as zt,O as $t,d as Tt,V as Ht,e as Vt,f as Wt,C as Ut,g as ot,A as Gt,S as Xt,h as pt,i as Kt,j as yt,k as qt,l as Yt,G as Jt,m as Qt,n as Zt,o as te,p as ee,q as oe,r as xt,M as re,s as ae,t as se,u as ie,R as ne,v as le,w as ce,x as de,y as fe,z as q,D as H,E as me,H as ue,J as pe,L as ye,K as xe,N as be,Q as ge,U as he,W as ve}from"./mui-DPG3QLzR.js";import{i as _e,g as Te,a as we,s as Se,q as Ae,r as Le,o as Ee,l as Ie,b as ke}from"./firebase-DdN6tpBP.js";import{u as Pe,g as wt,i as Ce,a as je,b as De,c as Re,d as Ne,e as Be,f as Me,h as Oe,j as Fe,k as ze,l as $e,m as He,n as Ve}from"./echarts-CvmrDgMW.js";import"./zrender-I8LPVbhm.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function r(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=r(o);fetch(o.href,s)}})();const G=t=>typeof t=="number"&&!isNaN(t),$=t=>typeof t=="string",B=t=>typeof t=="function",We=t=>$(t)||G(t),rt=t=>$(t)||B(t)?t:null,Ue=(t,e)=>t===!1||G(t)&&t>0?t:e,at=t=>v.isValidElement(t)||$(t)||B(t)||G(t);function Ge(t,e,r=300){let{scrollHeight:i,style:o}=t;requestAnimationFrame(()=>{o.minHeight="initial",o.height=i+"px",o.transition=`all ${r}ms`,requestAnimationFrame(()=>{o.height="0",o.padding="0",o.margin="0",setTimeout(e,r)})})}function Xe({enter:t,exit:e,appendPosition:r=!1,collapse:i=!0,collapseDuration:o=300}){return function({children:s,position:n,preventExitTransition:l,done:c,nodeRef:d,isIn:m,playToast:f}){let g=r?`${t}--${n}`:t,h=r?`${e}--${n}`:e,b=v.useRef(0);return v.useLayoutEffect(()=>{let _=d.current,w=g.split(" "),y=u=>{u.target===d.current&&(f(),_.removeEventListener("animationend",y),_.removeEventListener("animationcancel",y),b.current===0&&u.type!=="animationcancel"&&_.classList.remove(...w))};_.classList.add(...w),_.addEventListener("animationend",y),_.addEventListener("animationcancel",y)},[]),v.useEffect(()=>{let _=d.current,w=()=>{_.removeEventListener("animationend",w),i?Ge(_,c,o):c()};m||(l?w():(b.current=1,_.className+=` ${h}`,_.addEventListener("animationend",w)))},[m]),L.createElement(L.Fragment,null,s)}}function bt(t,e){return{content:St(t.content,t.props),containerId:t.props.containerId,id:t.props.toastId,theme:t.props.theme,type:t.props.type,data:t.props.data||{},isLoading:t.props.isLoading,icon:t.props.icon,reason:t.removalReason,status:e}}function St(t,e,r=!1){return v.isValidElement(t)&&!$(t.type)?v.cloneElement(t,{closeToast:e.closeToast,toastProps:e,data:e.data,isPaused:r}):B(t)?t({closeToast:e.closeToast,toastProps:e,data:e.data,isPaused:r}):t}function Ke({closeToast:t,theme:e,ariaLabel:r="close"}){return L.createElement("button",{className:`Toastify__close-button Toastify__close-button--${e}`,type:"button",onClick:i=>{i.stopPropagation(),t(!0)},"aria-label":r},L.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},L.createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}function qe({delay:t,isRunning:e,closeToast:r,type:i="default",hide:o,className:s,controlledProgress:n,progress:l,rtl:c,isIn:d,theme:m}){let f=o||n&&l===0,g={animationDuration:`${t}ms`,animationPlayState:e?"running":"paused"};n&&(g.transform=`scaleX(${l})`);let h=z("Toastify__progress-bar",n?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${m}`,`Toastify__progress-bar--${i}`,{"Toastify__progress-bar--rtl":c}),b=B(s)?s({rtl:c,type:i,defaultClassName:h}):z(h,s),_={[n&&l>=1?"onTransitionEnd":"onAnimationEnd"]:n&&l<1?null:()=>{d&&r()}};return L.createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":f},L.createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${m} Toastify__progress-bar--${i}`}),L.createElement("div",{role:"progressbar","aria-hidden":f?"true":"false","aria-label":"notification timer","aria-valuenow":n?Math.round(l*100):void 0,"aria-valuemin":0,"aria-valuemax":100,className:b,style:g,..._}))}let Ye=1;const At=()=>`${Ye++}`;function Je(t,e,r){let i=1,o=0,s=[],n=[],l=e,c=new Map,d=new Set,m=u=>(d.add(u),()=>d.delete(u)),f=()=>{n=Array.from(c.values()),d.forEach(u=>u())},g=({containerId:u,toastId:x,updateId:S})=>{let k=u?u!==t:t!==1,C=c.has(x)&&S==null;return k||C},h=(u,x)=>{c.forEach(S=>{var k;x!=null&&x!==S.props.toastId||(k=S.toggle)==null||k.call(S,u)})},b=u=>{var x,S;u.isActive&&((x=u.props)==null||(S=x.onClose)==null||S.call(x,u.removalReason),u.isActive=!1,r(bt(u,"removed")))},_=u=>{if(u==null)c.forEach(b);else{let x=c.get(u);x&&b(x)}f()},w=()=>{o-=s.length,s=[]},y=u=>{var x,S;let{toastId:k,updateId:C}=u.props,T=C==null;u.staleId&&c.delete(u.staleId),u.isActive=!0,c.set(k,u),f(),r(bt(u,T?"added":"updated")),T&&((x=(S=u.props).onOpen)==null||x.call(S))};return{id:t,props:l,observe:m,toggle:h,removeToast:_,toasts:c,clearQueue:w,buildToast:(u,x)=>{if(g(x))return;let{toastId:S,updateId:k,data:C,staleId:T,delay:E}=x,R=k==null;R&&o++;let M={...l,style:l.toastStyle,key:i++,...Object.fromEntries(Object.entries(x).filter(([K,F])=>F!=null)),toastId:S,updateId:k,data:C,isIn:!1,className:rt(x.className||l.toastClassName),progressClassName:rt(x.progressClassName||l.progressClassName),autoClose:!x.isLoading&&Ue(x.autoClose,l.autoClose),closeToast(K){let F=c.get(S);F&&(F.removalReason=K,_(S))},deleteToast(){c.get(S)!=null&&(c.delete(S),o--,o<0&&(o=0),s.length>0?y(s.shift()):f())}};M.closeButton=l.closeButton,x.closeButton===!1||at(x.closeButton)?M.closeButton=x.closeButton:x.closeButton===!0&&(M.closeButton=!at(l.closeButton)||l.closeButton);let N={content:u,props:M,staleId:T};l.limit&&l.limit>0&&o>l.limit&&R?s.push(N):G(E)?setTimeout(()=>{y(N)},E):y(N)},setProps(u){l=u},setToggle:(u,x)=>{let S=c.get(u);S&&(S.toggle=x)},isToastActive:u=>{var x;return(x=c.get(u))==null?void 0:x.isActive},getSnapshot:()=>n}}const j=new Map;let U=[];const st=new Set,Qe=t=>st.forEach(e=>e(t)),Lt=()=>j.size>0;function Ze(){U.forEach(t=>It(t.content,t.options)),U=[]}const to=(t,{containerId:e})=>{var r;return(r=j.get(e||1))==null?void 0:r.toasts.get(t)};function Et(t,e){var r;if(e)return!!((r=j.get(e))!=null&&r.isToastActive(t));let i=!1;return j.forEach(o=>{o.isToastActive(t)&&(i=!0)}),i}function eo(t){if(!Lt())U=U.filter(e=>t!=null&&e.options.toastId!==t);else if(t==null||We(t))j.forEach(e=>{e.removeToast(t)});else if(t&&("containerId"in t||"id"in t)){let e=j.get(t.containerId);e?e.removeToast(t.id):j.forEach(r=>{r.removeToast(t.id)})}}const oo=(t={})=>{j.forEach(e=>{e.props.limit&&(!t.containerId||e.id===t.containerId)&&e.clearQueue()})};function It(t,e){at(t)&&(Lt()||U.push({content:t,options:e}),j.forEach(r=>{r.buildToast(t,e)}))}function ro(t){var e;(e=j.get(t.containerId||1))==null||e.setToggle(t.id,t.fn)}function gt(t,e){j.forEach(r=>{e!=null&&e!=null&&e.containerId&&e?.containerId!==r.id||r.toggle(t,e?.id)})}function ao(t){let e=t.containerId||1;return{subscribe(r){let i=Je(e,t,Qe);j.set(e,i);let o=i.observe(r);return Ze(),()=>{o(),j.delete(e)}},setProps(r){var i;(i=j.get(e))==null||i.setProps(r)},getSnapshot(){var r;return(r=j.get(e))==null?void 0:r.getSnapshot()}}}function so(t){return st.add(t),()=>{st.delete(t)}}function io(t){return t&&($(t.toastId)||G(t.toastId))?t.toastId:At()}function X(t,e){return It(t,e),e.toastId}function Z(t,e){return{...e,type:e&&e.type||t,toastId:io(e)}}function Y(t){return(e,r)=>X(e,Z(t,r))}function A(t,e){return X(t,Z("default",e))}A.loading=(t,e)=>X(t,Z("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...e}));function no(t,{pending:e,error:r,success:i},o){let s;e&&(s=$(e)?A.loading(e,o):A.loading(e.render,{...o,...e}));let n={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},l=(d,m,f)=>{if(m==null){A.dismiss(s);return}let g={type:d,...n,...o,data:f},h=$(m)?{render:m}:m;return s?A.update(s,{...g,...h}):A(h.render,{...g,...h}),f},c=B(t)?t():t;return c.then(d=>l("success",i,d)).catch(d=>l("error",r,d)),c}A.promise=no,A.success=Y("success"),A.info=Y("info"),A.error=Y("error"),A.warning=Y("warning"),A.warn=A.warning,A.dark=(t,e)=>X(t,Z("default",{theme:"dark",...e}));function lo(t){eo(t)}A.dismiss=lo,A.clearWaitingQueue=oo,A.isActive=Et,A.update=(t,e={})=>{let r=to(t,e);if(r){let{props:i,content:o}=r,s={delay:100,...i,...e,toastId:e.toastId||t,updateId:At()};s.toastId!==t&&(s.staleId=t);let n=s.render||o;delete s.render,X(n,s)}},A.done=t=>{A.update(t,{progress:1})},A.onChange=so,A.play=t=>gt(!0,t),A.pause=t=>gt(!1,t);function co(t){var e;let{subscribe:r,getSnapshot:i,setProps:o}=v.useRef(ao(t)).current;o(t);let s=(e=v.useSyncExternalStore(r,i,i))==null?void 0:e.slice();function n(l){if(!s)return[];let c=new Map;return t.newestOnTop&&s.reverse(),s.forEach(d=>{let{position:m}=d.props;c.has(m)||c.set(m,[]),c.get(m).push(d)}),Array.from(c,d=>l(d[0],d[1]))}return{getToastToRender:n,isToastActive:Et,count:s?.length}}function fo(t){let[e,r]=v.useState(!1),[i,o]=v.useState(!1),s=v.useRef(null),n=v.useRef({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:l,pauseOnHover:c,closeToast:d,onClick:m,closeOnClick:f}=t;ro({id:t.toastId,containerId:t.containerId,fn:r}),v.useEffect(()=>{if(t.pauseOnFocusLoss)return g(),()=>{h()}},[t.pauseOnFocusLoss]);function g(){document.hasFocus()||y(),window.addEventListener("focus",w),window.addEventListener("blur",y)}function h(){window.removeEventListener("focus",w),window.removeEventListener("blur",y)}function b(T){if(t.draggable===!0||t.draggable===T.pointerType){u();let E=s.current;n.canCloseOnClick=!0,n.canDrag=!0,E.style.transition="none",t.draggableDirection==="x"?(n.start=T.clientX,n.removalDistance=E.offsetWidth*(t.draggablePercent/100)):(n.start=T.clientY,n.removalDistance=E.offsetHeight*(t.draggablePercent===80?t.draggablePercent*1.5:t.draggablePercent)/100)}}function _(T){let{top:E,bottom:R,left:M,right:N}=s.current.getBoundingClientRect();T.pointerType==="mouse"&&t.pauseOnHover&&T.clientX>=M&&T.clientX<=N&&T.clientY>=E&&T.clientY<=R?y():w()}function w(){r(!0)}function y(){r(!1)}function u(){n.didMove=!1,document.addEventListener("pointermove",S),document.addEventListener("pointerup",k)}function x(){document.removeEventListener("pointermove",S),document.removeEventListener("pointerup",k)}function S(T){let E=s.current;if(n.canDrag&&E){n.didMove=!0,e&&y(),t.draggableDirection==="x"?n.delta=T.clientX-n.start:n.delta=T.clientY-n.start,n.start!==T.clientX&&(n.canCloseOnClick=!1);let R=t.draggableDirection==="x"?`${n.delta}px, var(--y)`:`0, calc(${n.delta}px + var(--y))`;E.style.transform=`translate3d(${R},0)`,E.style.opacity=`${1-Math.abs(n.delta/n.removalDistance)}`}}function k(){x();let T=s.current;if(n.canDrag&&n.didMove&&T){if(n.canDrag=!1,Math.abs(n.delta)>n.removalDistance){o(!0),t.closeToast(!0),t.collapseAll();return}T.style.transition="transform 0.2s, opacity 0.2s",T.style.removeProperty("transform"),T.style.removeProperty("opacity")}}let C={onPointerDown:b,onPointerUp:_};return l&&c&&(C.onMouseEnter=y,t.stacked||(C.onMouseLeave=w)),f&&(C.onClick=T=>{m&&m(T),n.canCloseOnClick&&d(!0)}),{playToast:w,pauseToast:y,isRunning:e,preventExitTransition:i,toastRef:s,eventHandlers:C}}const kt=typeof window<"u"?v.useLayoutEffect:v.useEffect,tt=({theme:t,type:e,isLoading:r,...i})=>L.createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:t==="colored"?"currentColor":`var(--toastify-icon-color-${e})`,...i});function mo(t){return L.createElement(tt,t,L.createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))}function uo(t){return L.createElement(tt,t,L.createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))}function po(t){return L.createElement(tt,t,L.createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))}function yo(t){return L.createElement(tt,t,L.createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))}function xo(){return L.createElement("div",{className:"Toastify__spinner"})}const it={info:uo,warning:mo,success:po,error:yo,spinner:xo},bo=t=>t in it;function go({theme:t,type:e,isLoading:r,icon:i}){let o=null,s={theme:t,type:e};return i===!1||(B(i)?o=i({...s,isLoading:r}):v.isValidElement(i)?o=v.cloneElement(i,s):r?o=it.spinner():bo(e)&&(o=it[e](s))),o}const ho=(t,e=!1)=>({enter:`Toastify--animate Toastify__${t}-enter`,exit:`Toastify--animate Toastify__${t}-exit`,appendPosition:e}),vo=({children:t,isIn:e,done:r,playToast:i})=>(v.useLayoutEffect(()=>{i()},[]),v.useEffect(()=>{e||r()},[e]),L.createElement(L.Fragment,null,t)),_o=Xe(ho("bounce",!0)),To=t=>{let{isRunning:e,preventExitTransition:r,toastRef:i,eventHandlers:o,playToast:s}=fo(t),{closeButton:n,children:l,autoClose:c,onClick:d,type:m,hideProgressBar:f,closeToast:g,transition:h,position:b,className:_,style:w,progressClassName:y,updateId:u,role:x,progress:S,rtl:k,toastId:C,deleteToast:T,isIn:E,isLoading:R,closeOnClick:M,theme:N,ariaLabel:K}=t,F=z("Toastify__toast",`Toastify__toast-theme--${N}`,`Toastify__toast--${m}`,{"Toastify__toast--rtl":k},{"Toastify__toast--close-on-click":M}),Dt=B(_)?_({rtl:k,position:b,type:m,defaultClassName:F}):z(F,_),lt=go(t),Rt=h||vo,ct=!!S||!c,et={closeToast:g,type:m,theme:N},dt=null;return n===!1||(dt=B(n)?n(et):v.isValidElement(n)?v.cloneElement(n,et):Ke(et)),L.createElement(Rt,{isIn:E,done:T,position:b,preventExitTransition:r,nodeRef:i,playToast:s},L.createElement("div",{id:C,tabIndex:0,onClick:d,"data-in":E,className:Dt,...o,style:w,ref:i,...E&&{role:x,"aria-label":K}},lt!=null&&L.createElement("div",{className:z("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!R})},lt),St(l,t,!e),dt,!t.customProgressBar&&L.createElement(qe,{...u&&!ct?{key:`p-${u}`}:{},rtl:k,theme:N,delay:c,isRunning:e,isIn:E,closeToast:g,hide:f,type:m,className:y,controlledProgress:ct,progress:S||0})))},wo={position:"top-right",transition:_o,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:t=>t.altKey&&t.code==="KeyT"};function So(t){let e={...wo,...t},r=t.stacked,[i,o]=v.useState(!0),s=v.useRef(null),{getToastToRender:n,isToastActive:l,count:c}=co(e),{className:d,style:m,rtl:f,containerId:g,hotKeys:h}=e;function b(w){let y=z("Toastify__toast-container",`Toastify__toast-container--${w}`,{"Toastify__toast-container--rtl":f});return B(d)?d({position:w,rtl:f,defaultClassName:y}):z(y,rt(d))}function _(){r&&(o(!0),A.play())}return kt(()=>{if(r){var w;let y=s.current.querySelectorAll('[data-in="true"]'),u=(w=e.position)==null?void 0:w.includes("top"),x=0,S=0;Array.from(y).reverse().forEach((k,C)=>{let T=k;T.classList.add("Toastify__toast--stacked"),C>0&&(T.dataset.collapsed=`${i}`),T.dataset.pos||(T.dataset.pos=u?"top":"bot");let E=x*(i?.2:1)+(i?0:12*C),R=Math.max(.5,1-(i?S:0));T.style.setProperty("--y",`${u?E:E*-1}px`),T.style.setProperty("--g","12"),T.style.setProperty("--s",`${R}`),x+=T.offsetHeight,S+=.025})}},[i,c,r]),v.useEffect(()=>{function w(y){let u=s.current;if(h(y)){var x;u==null||(x=u.querySelector('[tabIndex="0"]'))==null||x.focus(),o(!1),A.pause()}y.key==="Escape"&&(document.activeElement===u||u!=null&&u.contains(document.activeElement))&&(o(!0),A.play())}return document.addEventListener("keydown",w),()=>{document.removeEventListener("keydown",w)}},[h]),L.createElement("section",{ref:s,className:"Toastify",id:g,onMouseEnter:()=>{r&&(o(!1),A.pause())},onMouseLeave:_,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":e["aria-label"]},n((w,y)=>{let u=y.length?{...m}:{...m,pointerEvents:"none"};return L.createElement("div",{tabIndex:-1,className:b(w),"data-stacked":r,style:u,key:`c-${w}`},y.map(({content:x,props:S})=>L.createElement(To,{...S,stacked:r,collapseAll:_,isIn:l(S.toastId,S.containerId),key:`t-${S.key}`},x)))}))}var Ao=`:root {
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
`;const ht=new Map,Lo=(t,e,r=!1)=>{kt(()=>{if(typeof document>"u")return;let i=document,o=ht.get(i);if(o){e&&o.setAttribute("nonce",e);return}let s=i.createElement("style");s.textContent=t,e&&s.setAttribute("nonce",e),r?i.head.appendChild(s):i.head.prepend(s),ht.set(i,s)},[e])};function Eo(t){return Lo(Ao,t.nonce,t.appendStyleSheet),L.createElement(So,t)}const Io={apiKey:"AIzaSyCVkYRru5iL6tOtLuEPt7bAV5Y4uUv-Z2Y",authDomain:"clinical-trials-dashboar-9b161.firebaseapp.com",databaseURL:"https://clinical-trials-dashboar-9b161-default-rtdb.firebaseio.com",projectId:"clinical-trials-dashboar-9b161",storageBucket:"clinical-trials-dashboar-9b161.firebasestorage.app",messagingSenderId:"602798360553",appId:"1:602798360553:web:7a4be6a582c704cdc02d78",measurementId:"G-9J8RBKL2M3"},Pt=_e(Io),ko=Te(Pt),Po=we(Pt);async function Co(t,e,r,i){try{if(!t||!e){A.error("Username and Password are required");return}r?(localStorage.setItem("username",t),localStorage.setItem("password",e),localStorage.setItem("rememberMe","true")):(localStorage.removeItem("username"),localStorage.removeItem("password"),localStorage.setItem("rememberMe","false")),(await Se(Po,t,e)).user&&(A.success("Login successful"),i("/dashboard"))}catch(o){console.error("Error during login:",o),o.code==="auth/invalid-credential"?A.error("Invalid Credentials"):A.error(o.code)}}const Ct="/JJM-Neonates-Statistics/assets/logo2-BjFJz2HJ.png";function jo(){const[t,e]=v.useState(""),[r,i]=v.useState(""),[o,s]=v.useState(!1),[n,l]=v.useState(!1);v.useEffect(()=>{function f(){if(localStorage.getItem("rememberMe")==="true"){const h=localStorage.getItem("username")||"",b=localStorage.getItem("password")||"";e(h),i(b),s(!0)}}f()},[]);const c=_t(),d=()=>l(f=>!f),m=f=>{f.preventDefault(),Co(t,r,o,c)};return a.jsxs(p,{sx:{bgcolor:"#25b2f394",display:"flex",flexDirection:{xs:"column",md:"row"},minHeight:"100vh",p:{xs:2,md:8},gap:4},children:[a.jsxs(p,{sx:{display:"flex",flexDirection:"column",alignItems:"center",width:{xs:"100%",md:"60%"}},children:[a.jsx(p,{sx:{textAlign:"center",display:"flex",flexDirection:"row",flexWrap:"wrap",alignItems:"center",justifyContent:"center",color:"white",mb:4,gap:2},children:a.jsx("img",{src:Ct,alt:"logo",style:{width:"100%",maxWidth:400}})}),a.jsxs(W,{sx:{color:"white",fontSize:"1rem",textAlign:"justify"},children:["Sri Shankara National Centre for Cancer Prevention and Research is a leading centre for oncology research in India and is committed to advancing the strategies for cancer prevention, cancer detection and cancer treatment to alleviate the burden of cancer across the globe. Under Sri Shankara Cancer Foundation, Sri Shankara National Centre for Cancer Prevention & Research is recognised as a Scientific & Industrial Research Organisation by DSIR, Government of India.",a.jsx("br",{}),a.jsx("br",{}),'"Svasthya" is a Bio-informatics platform for remote health discovery and delivery. Svasthya enables automation of complex clinical workflows along with the time coordinated bio vitals measurement. Svasthya enables remote review of the users vitals, context & other details enabling effective triaging & screening.']})]}),a.jsxs(p,{component:"form",onSubmit:m,sx:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",width:{xs:"100%",md:"40%"},gap:3,p:4},children:[a.jsx(mt,{fullWidth:!0,variant:"outlined",children:a.jsx(Ot,{label:"Email",variant:"outlined",value:t,onChange:f=>e(f.target.value),InputProps:{endAdornment:a.jsx(ut,{position:"end",children:a.jsx(Ft,{sx:{color:"white"}})}),style:{backgroundColor:"white"}},sx:{"& .MuiInputBase-root":{backgroundColor:"white",borderRadius:"10px",overflow:"hidden"},"& .MuiInputLabel-root":{color:"black"},"& .MuiOutlinedInput-notchedOutline":{borderColor:"black"},"& .MuiSvgIcon-root":{color:"black"}}})}),a.jsxs(mt,{fullWidth:!0,variant:"outlined",children:[a.jsx(zt,{sx:{color:"black"},htmlFor:"outlined-adornment-password",children:"Password"}),a.jsx($t,{type:n?"text":"password",value:r,onChange:f=>i(f.target.value),endAdornment:a.jsx(ut,{position:"end",children:a.jsx(Tt,{onClick:d,edge:"end",children:n?a.jsx(Ht,{sx:{color:"black"}}):a.jsx(Vt,{sx:{color:"black"}})})}),label:"Password",sx:{bgcolor:"white",borderRadius:"10px",overflow:"hidden","& .MuiOutlinedInput-notchedOutline":{borderColor:"black"}}})]}),a.jsx(Wt,{control:a.jsx(Ut,{onClick:()=>s(f=>!f),checked:o,sx:{color:"white","&.Mui-checked":{color:"white"}}}),label:"Remember Me",sx:{alignSelf:"flex-start",color:"white"}}),a.jsx(ot,{type:"submit",variant:"contained",sx:{bgcolor:"white",color:"black"},children:"Login"})]})]})}Pe([je,De,Re,Ne,Be,Me,Oe,Fe,ze,$e,He,Ve]);function D(t){return wt(t)||Ce(t,null,{renderer:"canvas"})}function jt(t){return wt(t)}function P(t){if(Array.isArray(t))return t.some(P);if(t&&typeof t=="object")return Object.values(t).some(P);if(t==null||t==="")return!1;const e=Number(t);return Number.isFinite(e)&&e!==0}function I(t){t.clear(),t.setOption({graphic:{elements:[{type:"text",left:"center",top:"middle",silent:!0,style:{text:"No Data",fill:"#999",fontSize:16,fontWeight:"normal"}}]}},!0)}const Do=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],J=t=>{const e=new Date(Number(t)*1e3);return`${String(e.getDate()).padStart(2,"0")}/${Do[e.getMonth()]}`};function Ro(t){if(typeof t!="string")return"";const[e,r]=t.split(" - ").map(i=>i.trim());return e&&r?`${J(e)} - ${J(r)}`:e?J(e):""}function No(t){if(typeof t!="string")return"";const[e,r]=t.split(" - ").map(i=>i.trim());return e?J(e):""}function Bo(t,e,r,i){try{if(!t)return;const o=D(t),s=r?D(r):null;i&&(i.style.display="none"),s&&s.clear(),o.off("click");const n=e?.week_dist;if(!n||typeof n!="object"){I(o);return}const l=Object.keys(n).sort((f,g)=>parseInt(f.slice(1))-parseInt(g.slice(1))),c=l.map(f=>Number(n[f]?.cnt)||0);if(!P(c)){I(o);return}const d=l.map((f,g)=>`Week ${g+1}`),m={tooltip:{trigger:"axis",axisPointer:{type:"shadow"},formatter:f=>{const g=Array.isArray(f)?f[0]:f,h=n[l[g.dataIndex]],b=Ro(h?.ts);return`${g.axisValue}${b?`<br/>${b}`:""}<br/>${g.marker}${g.seriesName}: ${g.value}`}},grid:{top:"10%",left:"1%",right:"3%",bottom:"5%",containLabel:!0},xAxis:{type:"category",name:"Weeks",data:d,axisTick:{alignWithLabel:!0},axisLabel:{fontSize:8,hideOverlap:!0}},yAxis:{type:"value",name:"Data Points",min:0,axisLabel:{fontSize:8}},series:[{name:"Data Points",type:"bar",data:c,cursor:"pointer",itemStyle:{color:"#1e88e5"}}]};o.setOption(m,!0),o.on("click",f=>{if(f.componentType!=="series"||f.seriesType!=="bar"||!s)return;const g=l[f.dataIndex],h=n[g];h&&(i&&(i.style.display="block"),Mo(s,h,`Week ${f.dataIndex+1}`),s.resize())})}catch(o){console.error("Error in plotVDPVC:",o)}}function Mo(t,e,r){const i=e?.day;if(!i||typeof i!="object"){I(t);return}const o=Object.keys(i).sort((n,l)=>parseInt(n.slice(1))-parseInt(l.slice(1))),s=o.map(n=>Number(i[n]?.cnt)||0);if(!P(s)){I(t);return}t.setOption({title:{text:`${r} - Daily Data Points`,left:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"axis",axisPointer:{type:"shadow"},formatter:n=>{const l=Array.isArray(n)?n[0]:n,c=i[o[l.dataIndex]],d=No(c?.ts);return`${l.axisValue}${d?`<br/>${d}`:""}<br/>${l.marker}${l.seriesName}: ${l.value}`}},grid:{top:"20%",left:"1%",right:"3%",bottom:"5%",containLabel:!0},xAxis:{type:"category",name:"Days",data:o.map((n,l)=>`Day ${l+1}`),axisTick:{alignWithLabel:!0},axisLabel:{fontSize:8,hideOverlap:!0}},yAxis:{type:"value",name:"Data Points",min:0,axisLabel:{fontSize:8}},series:[{name:"Data Points",type:"bar",data:s,itemStyle:{color:"#1e88e5"}}]},!0)}function Oo(t,e){try{if(!t)return;const r=D(t);if(!P([e?.Male,e?.Female])){I(r);return}const i={title:{text:`Total: ${Number(e.Total)||0}`,left:"center",top:"center",textStyle:{fontSize:14}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",padding:[8,8,8,8],itemWidth:12,itemHeight:12,textStyle:{fontSize:11},data:["Male","Female"]},series:[{name:"Patients",type:"pie",radius:["58%","82%"],center:["52%","48%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:Number(e.Male)||0,name:"Male",itemStyle:{color:"#03A3FF"}},{value:Number(e.Female)||0,name:"Female",itemStyle:{color:"#EC49A7"}}]}]};r.setOption(i,!0)}catch(r){console.error("Error in plotPCDNOP:",r)}}function Fo(t,e,r){try{if(!t)return;const i=["Less than 28 weeks","28 to 31 weeks","32 to 33 weeks","34 to 36 weeks","37 to 38 weeks","39 to 40 weeks","41 weeks and above"],o=i.map(c=>Number(e?.[c])||0),s=i.map(c=>Number(r?.[c])||0),n=D(t);if(!P([o,s])){I(n);return}const l={tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},legend:{top:10,data:["Male","Female"]},grid:{top:"18%",left:"2%",right:"2%",bottom:"20%",containLabel:!0},xAxis:{type:"category",data:i,name:"Age Group (Weeks)",nameLocation:"middle",nameGap:32,axisTick:{alignWithLabel:!0},axisLabel:{interval:0,fontSize:10}},yAxis:{type:"value",name:"Patient Count",min:0,minInterval:1,axisLabel:{formatter:c=>Number.isInteger(c)?String(c):""}},series:[{name:"Male",type:"bar",data:o,itemStyle:{color:"#03A3FF"},barGap:0},{name:"Female",type:"bar",data:s,itemStyle:{color:"#EC49A7"}}]};n.setOption(l,!0)}catch(i){console.error("Error in plotPCDADMF:",i)}}function zo(t,e){try{if(!t)return;const r=D(t);if(!P([e?.Normal,e?.Bradycardia,e?.Tachycardia])){I(r);return}const i=Number(e.Normal)||0,o=Number(e.Bradycardia)||0,s=Number(e.Tachycardia)||0,l={title:{text:`Total: ${Number(e.Total)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:["Tachycardia (>160)","Normal (100-160)","Bradycardia (<100)"]},series:[{name:"Heart Rate",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:o,name:"Bradycardia (<100)",itemStyle:{color:"#90caf9"}},{value:i,name:"Normal (100-160)",itemStyle:{color:"#26a69a"}},{value:s,name:"Tachycardia (>160)",itemStyle:{color:"#ef5350"}}]}]};r.setOption(l,!0)}catch(r){console.error("Error in plotVDPHR:",r)}}function $o(t,e){try{if(!t)return;const r=D(t);if(!P([e?.Normal,e?.Low])){I(r);return}const i=Number(e.Normal)||0,o=Number(e.Low)||0,n={title:{text:`Total: ${Number(e.Total)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:["Low (<95%)","Normal (≥95%)"]},series:[{name:"SpO₂",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:o,name:"Low (<95%)",itemStyle:{color:"#90caf9"}},{value:i,name:"Normal (≥95%)",itemStyle:{color:"#26a69a"}}]}]};r.setOption(n,!0)}catch(r){console.error("Error in plotVDPSPO2:",r)}}function Ho(t,e){try{if(!t)return;const r=D(t);if(!P([e?.Eupnea,e?.Bradypnea,e?.Tachypnea])){I(r);return}const i=Number(e.Eupnea)||0,o=Number(e.Bradypnea)||0,s=Number(e.Tachypnea)||0,l={title:{text:`Total: ${Number(e.Total)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:["Tachypnea (>20)","Eupnea (12-20)","Bradypnea (<12)"]},series:[{name:"Respiration Rate",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:[{value:i,name:"Eupnea (12-20)",itemStyle:{color:"#26a69a"}},{value:o,name:"Bradypnea (<12)",itemStyle:{color:"#90caf9"}},{value:s,name:"Tachypnea (>20)",itemStyle:{color:"#ef5350"}}]}]};r.setOption(l,!0)}catch(r){console.error("Error in plotVDPRR:",r)}}function Vo(t,e){if(!t)return;const r=D(t);if(!P([e?.["Lower than normal"],e?.Normal,e?.Elevated,e?.["High (1)"],e?.["High (2)"]])){I(r);return}const i=[{value:Number(e["High (2)"])||0,name:"High (2)",itemStyle:{color:"#c62828"}},{value:Number(e["High (1)"])||0,name:"High (1)",itemStyle:{color:"#ef5350"}},{value:Number(e.Elevated)||0,name:"Elevated",itemStyle:{color:"#ffb74d"}},{value:Number(e.Normal)||0,name:"Normal",itemStyle:{color:"#26a69a"}},{value:Number(e["Lower than normal"])||0,name:"Lower than normal",itemStyle:{color:"#90caf9"}}],s={title:{text:`Total: ${Number(e.Total)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:i.map(n=>n.name)},series:[{name:"Blood Pressure",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:i}]};r.setOption(s,!0)}function Wo(t,e){if(!t)return;const r=D(t);if(!P([e?.["Lower than normal"],e?.Normal,e?.["Higher than normal"]])){I(r);return}const i=[{value:Number(e["Higher than normal"])||0,name:"Higher than normal",itemStyle:{color:"#c62828"}},{value:Number(e.Normal)||0,name:"Normal",itemStyle:{color:"#26a69a"}},{value:Number(e["Lower than normal"])||0,name:"Lower than normal",itemStyle:{color:"#90caf9"}}],s={title:{text:`Total: ${Number(e.Total)||0}`,left:"center",top:"center",textStyle:{fontSize:14,fontWeight:"normal"}},tooltip:{trigger:"item",formatter:"{b}: {c} ({d}%)"},legend:{orient:"vertical",left:"left",top:"bottom",itemWidth:10,itemHeight:10,textStyle:{fontSize:10},data:i.map(n=>n.name)},series:[{name:"Blood Pressure",type:"pie",radius:["60%","85%"],center:["50%","50%"],avoidLabelOverlap:!1,label:{show:!1,position:"center"},labelLine:{show:!1},data:i}]};r.setOption(s,!0)}function Uo(t,e,r,i,o){try{if(!t)return;const s=D(t);if(!e||!Array.isArray(e.pts)||!r||!e.clf){I(s);return}const n=e.pts.filter(b=>b!=null&&b.x!=null&&b.y!=null).flatMap(b=>{const _=Number(b.x);return Number.isFinite(_)?String(b.y).split(",").map(y=>Number(y.trim())).filter(Number.isFinite).map(y=>[_,y]):[]});if(!P(n)){I(s);return}const l=n.map(([b])=>b),c=r.Mean,d=e.clf.lloa,m=e.clf.uloa,f=Math.min(...l),g=Math.max(...l),h={tooltip:{trigger:"axis",axisPointer:{type:"cross"},formatter(b){if(!b||!b.length)return"";const _=[],w=b.filter(y=>y&&y.seriesType==="scatter"&&y.value);if(w.length){const y=w[0].value[0],u=w.map(x=>x.value[1]).join(", ");_.push(`Average: ${y},<br/>Difference: ${u}`)}return b.filter(y=>y&&y.seriesType==="line"&&y.value!=null).forEach(y=>{const u=Array.isArray(y.value)?y.value[1]:y.value;_.push(`<b>${y.seriesName}</b>: ${u}`)}),_.join("<br/>")}},grid:{top:"5%",left:"5%",right:"5%",bottom:"20%",containLabel:!0},dataZoom:[{type:"inside",xAxisIndex:0},{type:"slider",xAxisIndex:0},{type:"inside",yAxisIndex:0},{type:"slider",yAxisIndex:0}],xAxis:{type:"value",name:i,nameLocation:"middle",nameGap:30,min:f,max:g,axisLine:{onZero:!1},axisLabel:{formatter:function(b){return i==="Reference Temperature"?Number(b).toFixed(2):b}}},yAxis:{type:"value",name:o,nameLocation:"middle",nameGap:40},series:[{name:"Data",type:"scatter",symbolSize:6,data:n,itemStyle:{color:"#1e88e5"}},{name:"Mean Difference",type:"line",data:[[f,c],[g,c]],showSymbol:!1,lineStyle:{type:"solid",color:"#26a69a"}},{name:"+1.96 SD",type:"line",data:[[f,m],[g,m]],showSymbol:!1,lineStyle:{type:"dashed",color:"#ef5350"}},{name:"-1.96 SD",type:"line",data:[[f,d],[g,d]],showSymbol:!1,lineStyle:{type:"dashed",color:"#ef5350"}}]};s.setOption(h,!0)}catch(s){console.error("Error in plotVDA1:",s)}}function Go(t,e,r,i){try{if(!t)return;const o=D(t);if(!e||!Array.isArray(e.pts)){I(o);return}const s=e.pts.filter(m=>m!=null&&m.x!=null&&m.y!=null).flatMap(m=>{const f=Number(m.x);return Number.isFinite(f)?String(m.y).split(",").map(h=>Number(h.trim())).filter(Number.isFinite).map(h=>[f,h]):[]});if(!P(s)){I(o);return}const n=s.flat(),l=Math.min(...n),c=Math.max(...n),d={tooltip:{trigger:"axis",axisPointer:{type:"cross"},formatter(m){if(!m||!m.length)return"";const f=[],g=m.filter(h=>h&&h.seriesType==="scatter"&&h.value);if(g.length){const h=g[0].value[0],b=g.map(_=>_.value[1]).join(", ");f.push(`Measure: ${h},<br/>Reference: ${b}`)}return f.join("<br/>")}},grid:{top:"5%",left:"5%",right:"5%",bottom:"20%",containLabel:!0},dataZoom:[{type:"inside",xAxisIndex:0},{type:"slider",xAxisIndex:0},{type:"inside",yAxisIndex:0},{type:"slider",yAxisIndex:0}],xAxis:{type:"value",name:r,nameLocation:"middle",nameGap:30,min:l,max:c},yAxis:{type:"value",name:i,nameLocation:"middle",nameGap:40,min:l,max:c},series:[{name:"Data",type:"scatter",symbolSize:6,data:s,itemStyle:{color:"#1e88e5"}},{name:"Identity Line",type:"line",data:[[l,l],[c,c]],showSymbol:!1,lineStyle:{type:"dashed",color:"#91CC75"}}]};o.setOption(d,!0)}catch(o){console.error("Error in plotVDA2:",o)}}function Xo(t,e,r,i){try{if(!t)return;const o=D(t);if(!e||!Array.isArray(e.bins)||!Array.isArray(e.vals)){I(o);return}const s=e.vals.map(c=>typeof c=="object"&&c!==null?Number(c.me)||0:Number(c)||0),n=e.vals.map(c=>typeof c=="object"&&c!==null&&Number(c.sd)||0);if(e.bins.length===0||!P([s,n])){I(o);return}const l={tooltip:{trigger:"axis",textAlign:"left",extraCssText:"text-align:left;",axisPointer:{type:"shadow"},formatter:function(c){const d=c[0].dataIndex,m=e.bins[d],f=e.vals[d];let g=f.me?f.me:"-",h=f.sd?f.sd:"-",b=`Category ${m}`;return b+=`<br/><span style='color:#1976d2'>Mean</span>: ${g}`,b+=`<br/><span style='color:#ff9800'>Standard Deviation</span>: ${h}`,b}},legend:{data:["Mean","Standard Deviation"],top:10,right:10,orient:"horizontal"},grid:{top:"5%",right:"5%",left:"5%",bottom:"10%",containLabel:!0},xAxis:{type:"value",name:i,position:"bottom",nameLocation:"middle",nameGap:28,splitLine:{lineStyle:{type:"dashed"}}},yAxis:{type:"category",name:"",axisLine:{show:!0},axisLabel:{show:!0},axisTick:{show:!0},splitLine:{show:!1},data:e.bins},series:[{name:"Mean",type:"bar",data:s,itemStyle:{color:"#1976d2"}},{name:"Standard Deviation",type:"bar",data:n,itemStyle:{color:"#ff9800"}}]};o.setOption(l,!0)}catch(o){console.error("Error in plotVDA3:",o)}}function Ko(t,e,r,i){try{if(!t)return;const o=D(t);if(!e||!Array.isArray(e.bins)||!Array.isArray(e.vals)){I(o);return}const s=e.vals.map(l=>Number(l)||0);if(e.bins.length===0||!P(s)){I(o);return}const n={tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},grid:{top:"5%",left:"5%",right:"5%",bottom:"18%",containLabel:!0},xAxis:{type:"category",name:r,nameLocation:"middle",nameGap:35,data:e.bins,axisLabel:{hideOverlap:!0}},yAxis:{type:"value",name:i,nameLocation:"middle",nameGap:40,min:0},series:[{name:i,type:"bar",data:s,itemStyle:{color:"#ef5350"}}]};o.setOption(n,!0)}catch(o){console.error("Error in plotVDA4:",o)}}function qo(t,e,r){try{if(!t)return;const i=D(t);if(!Array.isArray(e)||e.length<5||!P(e)){I(i);return}const o={tooltip:{trigger:"item",axisPointer:{type:"shadow"},formatter(s){if(!s||!s.data||!Array.isArray(s.data))return"";const[,n,l,c,d,m]=s.data;return[`<b>${s.seriesName}</b>`,`Minimum: ${n}`,`First quartile (Q1): ${l}`,`Median: ${c}`,`Third quartile (Q3): ${d}`,`Maximum: ${m}`].join("<br/>")}},grid:{top:"5%",left:"5%",right:"5%",bottom:"10%",containLabel:!0},xAxis:{type:"value",min:e[0]-5,max:e[4]+5,name:r,nameLocation:"middle",nameGap:30,axisLabel:{formatter:function(s){return Number.isInteger(s)?s:Number(s).toFixed(2)}}},yAxis:{type:"category",data:[""],axisLine:{show:!1},axisTick:{show:!1},axisLabel:{show:!1},splitLine:{show:!1}},series:[{name:"Box",type:"boxplot",data:[e],itemStyle:{color:"#42a5f5",borderColor:"#1e88e5"},boxWidth:[40,60]}]};i.setOption(o,!0)}catch(i){console.error("Error in plotVDA5:",i)}}const Yo={HR:{idPrefix:"VDAHR",xAxisLabel1:"heart Rate in bpm",yAxisLabel1:"Error",xAxisLabel2:"Measured Heart Rate",yAxisLabel2:"Reference Heart Rate",xAxisLabel3:"",yAxisLabel3:"Heart Rate in bpm",xAxisLabel4:"Error in bpm",yAxisLabel4:"Samples",xAxisLabel5:"Error in bpm",yAxisLabel5:"Samples"},SPO2:{idPrefix:"VDASPO2",xAxisLabel1:"SPO2 in %",yAxisLabel1:"Error",xAxisLabel2:"Measured SPO2",yAxisLabel2:"Reference SPO2",xAxisLabel3:"",yAxisLabel3:"SPO2 in %",xAxisLabel4:"Error in %",yAxisLabel4:"Samples",xAxisLabel5:"Error in %",yAxisLabel5:"Samples"},RR:{idPrefix:"VDARR",xAxisLabel1:"Respiratory Rate in BrPM",yAxisLabel1:"Error",xAxisLabel2:"Measured Respiratory Rate",yAxisLabel2:"Reference Respiratory Rate",xAxisLabel3:"",yAxisLabel3:"Respiratory Rate in BrPM",xAxisLabel4:"Error in BrPM",yAxisLabel4:"Samples",xAxisLabel5:"Error in BrPM",yAxisLabel5:"Samples"},SBP:{idPrefix:"VDASBP",xAxisLabel1:"Refrence SBP",yAxisLabel1:"Error in mmHg",xAxisLabel2:"Measured SBP",yAxisLabel2:"Reference SBP",xAxisLabel3:"",yAxisLabel3:"SBP in mmHg",xAxisLabel4:"Error in mmHg",yAxisLabel4:"Samples",xAxisLabel5:"Error in mmHg",yAxisLabel5:"Samples"},DBP:{idPrefix:"VDADBP",xAxisLabel1:"Reference DBP",yAxisLabel1:"Error in mmHg",xAxisLabel2:"Measured DBP",yAxisLabel2:"Reference DBP",xAxisLabel3:"",yAxisLabel3:"DBP in mmHg",xAxisLabel4:"Error in mmHg",yAxisLabel4:"Samples",xAxisLabel5:"Error in mmHg",yAxisLabel5:"Samples"},TEMP:{idPrefix:"VDATEMP",xAxisLabel1:"Reference Temperature",yAxisLabel1:"Error in °C",xAxisLabel2:"Measured Temperature",yAxisLabel2:"Reference Temperature",xAxisLabel3:"",yAxisLabel3:"Temperature in °C",xAxisLabel4:"Error in °C",yAxisLabel4:"Samples",xAxisLabel5:"Error in °C",yAxisLabel5:"Samples"}};async function Jo(t,e){try{const i=Ae(Le(ko,"/jjm_dash_stats"),Ee(),Ie(1)),o=await ke(i),[s,n]=Object.entries(o.val()||{})[0],l=Number(s);let c=String(s);if(!Number.isNaN(l)){const d=new Date(l*1e3),m=w=>String(w).padStart(2,"0"),f=m(d.getDate()),g=m(d.getMonth()+1),h=String(d.getFullYear()).slice(-2),b=m(d.getHours()),_=m(d.getMinutes());c=`${f}-${g}-${h} ${b}:${_}`}return await Promise.all([e(c),Zo(n),tr(n),or(n,t)]),Qo(),n}catch(r){console.error("Error fetching data from Firebase:",r);return}}function Qo(){if(window.__echartsResizeListenerAttached)return;window.__echartsResizeListenerAttached=!0;const t=()=>{document.querySelectorAll(".echart-container").forEach(r=>{const i=jt(r);i&&i.resize()})};window.addEventListener("resize",t),t()}function Zo(t){try{const e=t?.ovr?.week;Bo(document.getElementById("VDPVC"),{week_dist:e},document.getElementById("VDPVC-days"),document.getElementById("VDPVC-day-section"))}catch(e){console.error("Error in computeSection1Data:",e)}}function tr(t){try{Oo(document.getElementById("PCDNOP"),{Male:t?.cohort?.m_count,Female:t?.cohort?.f_count,Total:t?.cohort?.m_count+t?.cohort?.f_count});const e={"< 28 weeks":t?.cohort?.age_dist?.m?.g1,"28 to 31 weeks":t?.cohort?.age_dist?.m?.g2,"32 to 33 weeks":t?.cohort?.age_dist?.m?.g3,"34 to 36 weeks":t?.cohort?.age_dist?.m?.g4,"37 to 38 weeks":t?.cohort?.age_dist?.m?.g5,"39 to 40 weeks":t?.cohort?.age_dist?.m?.g6,">= 41 weeks":t?.cohort?.age_dist?.m?.g7},r={"< 28 weeks":t?.cohort?.age_dist?.f?.g1,"28 to 31 weeks":t?.cohort?.age_dist?.f?.g2,"32 to 33 weeks":t?.cohort?.age_dist?.f?.g3,"34 to 36 weeks":t?.cohort?.age_dist?.f?.g4,"37 to 38 weeks":t?.cohort?.age_dist?.f?.g5,"39 to 40 weeks":t?.cohort?.age_dist?.f?.g6,">= 41 weeks":t?.cohort?.age_dist?.f?.g7};Fo(document.getElementById("PCDADMF"),e,r)}catch(e){console.error("Error in computeSection2Data:",e)}}function er(t,e){const r=Yo[t];if(!r)return;const i=e?.[t],o=i?.v_cats;if(t==="HR")zo(document.getElementById("VDAHR0"),{Normal:o?.norm,Bradycardia:o?.brady,Tachycardia:o?.tachy,Total:o?.tot});else if(t==="SPO2")$o(document.getElementById("VDASPO20"),{Normal:o?.norm,Low:o?.low,Total:o?.tot});else if(t==="RR")Ho(document.getElementById("VDARR0"),{Eupnea:o?.eup,Bradypnea:o?.brady,Tachypnea:o?.tachy,Total:o?.tot});else if(t==="SBP"||t==="DBP"){const s=t==="SBP"?"VDASBP0":"VDADBP0";Vo(document.getElementById(s),{"Lower than normal":o?.low,Normal:o?.norm,Elevated:o?.elv,"High (1)":o?.h1,"High (2)":o?.h2,Total:o?.tot})}else t==="TEMP"&&Wo(document.getElementById("VDATEMP0"),{"Lower than normal":o?.low,Normal:o?.norm,"Higher than normal":o?.high,Total:o?.tot});Uo(document.getElementById(`${r.idPrefix}1`),i?.plots?.ba,i?.table,r.xAxisLabel1,r.yAxisLabel1),Go(document.getElementById(`${r.idPrefix}2`),i?.plots?.corr,r.xAxisLabel2,r.yAxisLabel2),Xo(document.getElementById(`${r.idPrefix}3`),i?.plots?.ed,r.xAxisLabel3,r.yAxisLabel3),Ko(document.getElementById(`${r.idPrefix}4`),i?.plots?.eh,r.xAxisLabel4,r.yAxisLabel4),qo(document.getElementById(`${r.idPrefix}5`),i?.plots?.bwp,r.xAxisLabel5)}async function or(t,e){try{e({HR:{table:{Mean:t?.acc_metrics?.hr?.table?.me||"--","Standard deviation σ":t?.acc_metrics?.hr?.table?.sd||"--","Confidence Interval (for mean error)":t?.acc_metrics?.hr?.table?.ci||"--","P value":t?.acc_metrics?.hr?.table?.pv||"--","RMS Error":t?.acc_metrics?.hr?.table?.rms||"--","Proportion of samples within ±4 BPM":t?.acc_metrics?.hr?.table?.prop||"--"},plots:t?.acc_metrics?.hr?.plots,v_cats:t?.acc_metrics?.hr?.v_cats},SPO2:{table:{Mean:t?.acc_metrics?.spo2?.table?.me||"--","Standard deviation σ":t?.acc_metrics?.spo2?.table?.sd||"--","Confidence Interval (for mean error)":t?.acc_metrics?.spo2?.table?.ci||"--","P value":t?.acc_metrics?.spo2?.table?.pv||"--","RMS Error":t?.acc_metrics?.spo2?.table?.rms||"--","Proportion of samples within ±4 %":t?.acc_metrics?.spo2?.table?.prop||"--"},plots:t?.acc_metrics?.spo2?.plots,v_cats:t?.acc_metrics?.spo2?.v_cats},RR:{table:{Mean:t?.acc_metrics?.rr?.table?.me||"--","Standard deviation σ":t?.acc_metrics?.rr?.table?.sd||"--","Confidence Interval (for mean error)":t?.acc_metrics?.rr?.table?.ci||"--","P value":t?.acc_metrics?.rr?.table?.pv||"--","RMS Error":t?.acc_metrics?.rr?.table?.rms||"--","Proportion of samples within ±2 BrPM ":t?.acc_metrics?.rr?.table?.prop||"--"},plots:t?.acc_metrics?.rr?.plots,v_cats:t?.acc_metrics?.rr?.v_cats},SBP:{table:{Mean:t?.acc_metrics?.sbp?.table?.me||"--","Standard deviation σ":t?.acc_metrics?.sbp?.table?.sd||"--","Confidence Interval (for mean error)":t?.acc_metrics?.sbp?.table?.ci||"--","P value":t?.acc_metrics?.sbp?.table?.pv||"--","RMS Error":t?.acc_metrics?.sbp?.table?.rms||"--","Proportion of samples within ±8 mmHg":t?.acc_metrics?.sbp?.table?.prop||"--"},plots:t?.acc_metrics?.sbp?.plots,v_cats:t?.acc_metrics?.sbp?.v_cats},DBP:{table:{Mean:t?.acc_metrics?.dbp?.table?.me||"--","Standard deviation σ":t?.acc_metrics?.dbp?.table?.sd||"--","Confidence Interval (for mean error)":t?.acc_metrics?.dbp?.table?.ci||"--","P value":t?.acc_metrics?.dbp?.table?.pv||"--","RMS Error":t?.acc_metrics?.dbp?.table?.rms||"--","Proportion of samples within ±8 mmHg":t?.acc_metrics?.dbp?.table?.prop||"--"},plots:t?.acc_metrics?.dbp?.plots,v_cats:t?.acc_metrics?.dbp?.v_cats},TEMP:{table:{Mean:t?.acc_metrics?.temp?.table?.me||"--","Standard deviation σ":t?.acc_metrics?.temp?.table?.sd||"--","Confidence Interval (for mean error)":t?.acc_metrics?.temp?.table?.ci||"--","P value":t?.acc_metrics?.temp?.table?.pv||"--","RMS Error":t?.acc_metrics?.temp?.table?.rms||"--","Proportion of samples within ±0.5 °C":t?.acc_metrics?.temp?.table?.prop||"--"},plots:t?.acc_metrics?.temp?.plots,v_cats:t?.acc_metrics?.temp?.v_cats}})}catch(r){console.error("Error in computeSection3Data:",r)}}const rr={"clinical trial progress":se,"trial completion status":ae,"trial progression":pt,"vitals distribution":yt,"heart rate":re,spo2:xt,"respiratory rate":xt,"blood pressure":oe,temperature:ee,"trial cohort":te,"cohort size":Zt,"cohort age distribution":Qt,"vitals accuracy":Jt,"medical regulatory standard":Yt,"clinical trials accuracy":qt,"bland-altman plot":yt,"box and whisker plot":Kt,"error distribution":pt,"error histogram":Xt,"correlation plot":Gt};function Q(t){return rr[String(t).trim().toLowerCase()]}function O({text:t,size:e,type:r="normal"}){const i=Q(t),o={main:{fontWeight:700,color:"rgb(0, 69, 139)",textTransform:"uppercase",letterSpacing:"1px",lineHeight:1.2,fontSize:{xs:"0.9rem",sm:e==="h5"?"1.25rem":"1rem"}},normal:{fontWeight:650,color:"#355267",letterSpacing:"0.1px",fontSize:{xs:"0.78rem",sm:"1rem"}}};return a.jsxs(W,{variant:e,component:"div",gutterBottom:!0,sx:{display:"flex",alignItems:"center",justifyContent:"center",gap:.75,whiteSpace:"nowrap",...o[r]},children:[i&&a.jsx(i,{"aria-hidden":"true",sx:{fontSize:"1em",flexShrink:0,color:"primary.main"}}),t]})}function nt({lastUpdated:t}){return a.jsx(p,{sx:{textAlign:"right",px:.5},children:a.jsxs(W,{variant:"caption",sx:{color:"#6C8185",letterSpacing:"0.2px"},children:["Last Updated: ",t]})})}function ar(){const t=document.getElementById("VDPVC-day-section"),e=document.getElementById("VDPVC-days");t&&(t.style.display="none"),e&&jt(e)?.clear()}function sr({lastUpdated:t}){return a.jsxs(p,{id:"section1",sx:{position:"relative",display:"flex",flexDirection:"column",gap:2,p:{xs:1.5,sm:2},pt:4,mb:4,scrollMarginTop:{xs:190,sm:110},border:"1px solid #C8D8EA",boxShadow:"0 10px 34px rgba(0,69,139,0.08)",borderRadius:3,background:"linear-gradient(145deg, #FFFFFF 0%, #F6F9FC 70%, #EDF4FA 100%)"},children:[a.jsx(p,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:a.jsx(O,{text:"Clinical Trial Progress",size:"h5",type:"main"})}),a.jsx(p,{sx:{mb:.5}}),a.jsx(p,{sx:{display:"flex",flexDirection:{xs:"column",md:"row"}},children:a.jsx(p,{sx:{width:"100%",flexBasis:"100%",flexGrow:1,minWidth:0},children:a.jsxs(p,{sx:{position:"relative",border:1,borderColor:"#C8D8EA",borderRadius:2,pt:2,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"stretch"},children:[a.jsx(p,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:a.jsx(O,{text:"Trial Progression",size:"subtitle1",type:"normal"})}),a.jsx(ie,{title:"Clear daily chart",children:a.jsx(Tt,{"aria-label":"Clear daily chart",onClick:ar,size:"small",sx:{position:"absolute",top:6,right:8,zIndex:1,bgcolor:"background.paper",color:"primary.main","&:hover":{bgcolor:"action.hover"}},children:a.jsx(ne,{fontSize:"small"})})}),a.jsx(p,{id:"VDPVC",className:"echart-container",sx:{minHeight:{xs:200,sm:240},width:"100%",p:{xs:.5,sm:1}}}),a.jsxs(p,{id:"VDPVC-day-section",sx:{display:"none",width:"100%"},children:[a.jsx(p,{sx:{textAlign:"center",mt:2},children:a.jsx(O,{text:"Daily Trial Progression",size:"subtitle1",type:"normal"})}),a.jsx(p,{id:"VDPVC-days",className:"echart-container",sx:{minHeight:{xs:200,sm:240},width:"100%",p:{xs:.5,sm:1}}})]})]})})}),a.jsx(p,{sx:{mb:.5}}),a.jsx(nt,{lastUpdated:t})]})}function ir({lastUpdated:t}){return a.jsxs(p,{id:"section2",sx:{position:"relative",display:"flex",flexDirection:"column",gap:2,p:{xs:1.5,sm:2},pt:4,mb:2,scrollMarginTop:{xs:190,sm:110},background:"linear-gradient(145deg, #FFFFFF 0%, #F6F9FC 70%, #EDF4FA 100%)",border:"1px solid #C8D8EA",borderRadius:3,boxShadow:"0 10px 34px rgba(0,69,139,0.08)"},children:[a.jsx(p,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:a.jsx(O,{text:"Trial Cohort",size:"h5",type:"main"})}),a.jsx(p,{sx:{mb:.5}}),a.jsxs(p,{sx:{display:"flex",flexDirection:{xs:"column",md:"row"},gap:2},children:[a.jsx(p,{sx:{flexBasis:{xs:"100%",md:"20%"},flexGrow:0},children:a.jsxs(p,{sx:{position:"relative",border:1,borderColor:"#C8D8EA",borderRadius:2,pt:2,display:"flex",justifyContent:"center",alignItems:"center"},children:[a.jsx(p,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:a.jsx(O,{text:"Cohort size",size:"subtitle1",type:"normal"})}),a.jsx(p,{id:"PCDNOP",className:"echart-container",sx:{width:"100%",minHeight:{xs:200,sm:240},p:{xs:.5,sm:1}}})]})}),a.jsx(p,{sx:{flexBasis:{xs:"100%",md:"80%"},flexGrow:0,minWidth:0},children:a.jsxs(p,{sx:{position:"relative",border:1,borderColor:"#C8D8EA",borderRadius:2,pt:2,display:"flex",justifyContent:"center",alignItems:"center"},children:[a.jsx(p,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:a.jsx(O,{text:"Cohort age distribution",size:"subtitle1",type:"normal"})}),a.jsx(p,{id:"PCDADMF",className:"echart-container",sx:{width:"100%",minHeight:{xs:200,sm:240},p:{xs:.5,sm:1}}})]})})]}),a.jsx(nt,{lastUpdated:t})]})}function vt({data:t,header:e}){const r=e?Q(e):null,i=t?Object.entries(t):[];let o=e,s=i,n=null;if(!e&&i.length>0){const[l,c]=i[0];n=[l,c],s=i.slice(1)}return a.jsx(le,{component:ce,sx:{p:{xs:.25,sm:.5}},children:a.jsxs(de,{sx:{width:"100%"},size:"small","aria-label":"vitals accuracy table",children:[a.jsx(fe,{children:o?a.jsx(q,{children:a.jsxs(H,{colSpan:2,align:"center",sx:{backgroundColor:"#222",color:"white",fontWeight:"bold",fontSize:16},children:[r&&v.createElement(r,{"aria-hidden":"true",sx:{mr:.75,verticalAlign:"middle",fontSize:"1em"}}),o]})}):n?a.jsxs(q,{sx:{backgroundColor:"#222"},children:[a.jsxs(H,{sx:{color:"white",fontWeight:"bold"},children:[(()=>{const l=Q(n[0]);return l?a.jsx(l,{"aria-hidden":"true",sx:{mr:.75,verticalAlign:"middle",fontSize:"1em"}}):null})(),n[0]]}),a.jsx(H,{align:"right",sx:{color:"white",fontWeight:"bold"},children:n[1]})]}):null}),a.jsx(me,{children:s.length===0?a.jsx(q,{children:a.jsx(H,{colSpan:2,align:"center",children:"No data available"})}):s.map(([l,c])=>a.jsxs(q,{children:[a.jsxs(H,{component:"th",scope:"row",children:[(()=>{const d=Q(l);return d?a.jsx(d,{"aria-hidden":"true",sx:{mr:.75,verticalAlign:"middle",fontSize:"1em"}}):null})(),l]}),a.jsx(H,{align:"right",children:c})]},l))})]})})}function V({id:t,table_data:e,data:r,isVisible:i=!0}){const o=[{name:"Vital Distribution",idNumber:0},{name:"Bland-Altman Plot",idNumber:1},{name:"Box and Whisker Plot",idNumber:5},{name:"Error Distribution",idNumber:3},{name:"Error Histogram",idNumber:4},{name:"Correlation Plot",idNumber:2}];return i?a.jsxs(p,{id:t,sx:{display:"block"},children:[a.jsxs(p,{sx:{width:"100%",display:"grid",gridTemplateColumns:{xs:"1fr",sm:"repeat(2, minmax(0, 1fr))"},marginLeft:"auto",marginRight:"auto",gap:2,mt:2},children:[a.jsx(vt,{data:e}),a.jsx(vt,{data:r,header:"Clinical Trials Accuracy"})]}),a.jsx(p,{sx:{display:"grid",gridTemplateColumns:{xs:"1fr",sm:"repeat(2, minmax(0, 1fr))"},gap:2,mt:2},children:o.map((s,n)=>{const l=o.length%2===1,c=n===o.length-1;return a.jsxs(p,{sx:{position:"relative",mt:2,minWidth:0,minHeight:{xs:300,sm:400},border:1,borderRadius:2,borderColor:"#C8D8EA",backgroundColor:"#FFFFFF",boxShadow:"0 6px 20px rgba(0,69,139,0.05)",...l&&c&&{gridColumn:{xs:"auto",sm:"1 / span 2"},justifySelf:"center",width:{xs:"100%",sm:"50%"}}},children:[a.jsx(p,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:a.jsx(O,{text:s.name,size:"subtitle1",type:"normal"})}),a.jsx(p,{id:t+s.idNumber,className:"echart-container",sx:{width:"100%",height:{xs:300,sm:400},p:{xs:.5,sm:1},display:"flex",justifyContent:"center",alignItems:"center"}})]},s.idNumber)})})]}):null}function nr({selectedVital:t,onVitalChange:e,vdaMetrics:r,lastUpdated:i}){const o=["HR","SPO2","RR","SBP","DBP","TEMP"],s=Math.max(0,o.indexOf(t)),n={HR:{"Medical Regulatory Standard":"ISO 80601-2-61:2017","RMS Error":"< 4%"},SPO2:{"Medical Regulatory Standard":"ISO 80601-2-61:2017","RMS Error":"< 4%"},RR:{"Medical Regulatory Standard":"IEC 60601-2-27","RMS Error":"< 2BrPM"},SBP:{"Medical Regulatory Standard":"NIBP: ISO 81060-3:2022","Mean Error":"< +/- 5mmHg",SD:"< 8 mmHg"},DBP:{"Medical Regulatory Standard":"NIBP: ISO 81060-3:2022","Mean Error":"< +/- 5mmHg",SD:"< 8 mmHg"},TEMP:{"Medical Regulatory Standard":"ISO 80601-2-61:2017","RMS Error":"< 0.1°C"}};return v.useEffect(()=>{er(t,r)},[t,r]),a.jsxs(p,{id:"section3",sx:{position:"relative",display:"flex",flexDirection:"column",gap:2,p:{xs:1.5,sm:2},pt:4,mb:2,scrollMarginTop:{xs:190,sm:110},border:"1px solid #C8D8EA",background:"linear-gradient(145deg, #FFFFFF 0%, #F6F9FC 70%, #EDF4FA 100%)",boxShadow:"0 10px 34px rgba(0,69,139,0.08)",borderRadius:3},children:[a.jsx(p,{sx:{position:"absolute",top:0,left:"50%",transform:"translate(-50%, -50%)",px:1.5,bgcolor:"background.paper",borderRadius:2},children:a.jsx(O,{text:"Vitals accuracy",size:"h5",type:"main"})}),a.jsx(p,{sx:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",border:"1px solid #C8D8EA",borderRadius:3,p:{xs:1,sm:2}},children:a.jsxs(p,{sx:{width:"100%",textAlign:"center",alignItems:"center",position:"relative"},children:[a.jsx(p,{sx:{mb:2,display:"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center",gap:2},children:a.jsx(p,{sx:{flex:1}})}),a.jsx(p,{sx:{position:{xs:"relative",sm:"absolute"},top:{xs:"auto",sm:0},left:{xs:"auto",sm:"50%"},transform:{xs:"none",sm:"translate(-50%, -50%)"},width:{xs:"100%",sm:"auto"},maxWidth:"calc(100% - 16px)",mx:{xs:"auto",sm:0},mb:{xs:1,sm:0},bgcolor:"background.paper",px:1,borderRadius:2,zIndex:3,boxShadow:0},children:a.jsx(ue,{value:s,onChange:(l,c)=>{e({target:{value:o[c]??o[0]}})},variant:"scrollable",scrollButtons:"auto","aria-label":"Vitals Tabs",sx:{"& .MuiTab-root":{textTransform:"none",fontWeight:700,color:"#60777D",minWidth:{xs:58,sm:72}},"& .Mui-selected":{color:"rgb(0, 69, 139)"},"& .MuiTabs-indicator":{backgroundColor:"rgb(0, 69, 139)",height:3,borderRadius:3}},children:o.map(l=>a.jsx(pe,{label:l},l))})}),a.jsx(p,{id:"VDA",sx:{width:"100%",overflow:"hidden",mt:{xs:0,sm:"2rem"}},children:a.jsxs(p,{sx:{width:"100%"},children:[a.jsx(p,{sx:{flex:`0 0 ${100/o.length}%`,minWidth:0},children:a.jsx(V,{id:"VDAHR",table_data:n.HR,data:r?.HR?.table,isVisible:t==="HR"})}),a.jsx(p,{sx:{flex:`0 0 ${100/o.length}%`,minWidth:0},children:a.jsx(V,{id:"VDASPO2",table_data:n.SPO2,data:r?.SPO2?.table,isVisible:t==="SPO2"})}),a.jsx(p,{sx:{flex:`0 0 ${100/o.length}%`,minWidth:0},children:a.jsx(V,{id:"VDARR",table_data:n.RR,data:r?.RR?.table,isVisible:t==="RR"})}),a.jsx(p,{sx:{flex:`0 0 ${100/o.length}%`,minWidth:0},children:a.jsx(V,{id:"VDASBP",table_data:n.SBP,data:r?.SBP?.table,isVisible:t==="SBP"})}),a.jsx(p,{sx:{flex:`0 0 ${100/o.length}%`,minWidth:0},children:a.jsx(V,{id:"VDADBP",table_data:n.DBP,data:r?.DBP?.table,isVisible:t==="DBP"})}),a.jsx(p,{sx:{flex:`0 0 ${100/o.length}%`,minWidth:0},children:a.jsx(V,{id:"VDATEMP",table_data:n.TEMP,data:r?.TEMP?.table,isVisible:t==="TEMP"})})]})})]})}),a.jsx(nt,{lastUpdated:i})]})}function lr(t){t("/")}function cr(){const t=_t(),[e,r]=v.useState("section1"),i=s=>{const n=document.getElementById(s);if(n){const l=window.innerWidth<600?180:96,c=n.getBoundingClientRect().top+window.pageYOffset-l;window.scrollTo({top:c,behavior:"smooth"})}};v.useEffect(()=>{const s=Array.from(document.querySelectorAll("#section1, #section2, #section3"));if(!s.length)return;const n=()=>{const l=window.innerHeight*.35,c=s.map(d=>({id:d.id,top:d.getBoundingClientRect().top})).filter(d=>d.top<=l);r(c.length?c.reduce((d,m)=>m.top>d.top?m:d).id:s[0].id)};return n(),window.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n),()=>{window.removeEventListener("scroll",n),window.removeEventListener("resize",n)}},[]);const o=[{id:"section1",label:"Overview"},{id:"section3",label:"Accuracy"},{id:"section2",label:"Cohort"}];return a.jsxs(p,{sx:{position:"sticky",top:{xs:8,sm:16},zIndex:1100,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:{xs:.5,sm:0},mb:3,px:{xs:1.25,sm:2},py:1,borderRadius:3,border:"1px solid rgba(255,255,255,0.16)",backgroundColor:"rgb(0, 69, 139)",color:"#ffffff",boxShadow:"0 10px 30px rgba(18,61,73,0.18)"},children:[a.jsxs(p,{sx:{display:"flex",alignItems:"center",gap:1.5},children:[a.jsx(p,{component:"img",src:Ct,alt:"SVASTHYa logo",sx:{height:{xs:34,sm:40},width:{xs:34,sm:40},borderRadius:1,objectFit:"contain"}}),a.jsxs(W,{variant:"h6",sx:{fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",fontSize:{xs:"0.95rem",sm:"1.25rem"}},children:["SVASTHYA",a.jsx("sup",{style:{fontSize:"0.55em",marginLeft:"0.15rem"},children:"TM"})]})]}),a.jsx(p,{component:"nav","aria-label":"Dashboard sections",sx:{display:"flex",width:{xs:"100%",sm:"auto"},overflowX:"auto",gap:.5,pt:.5,pb:.25,order:{xs:3,sm:0}},children:o.map(s=>a.jsx(ot,{color:"inherit","aria-current":e===s.id?"location":void 0,onClick:()=>{r(s.id),i(s.id)},sx:{flex:"1 0 auto",minWidth:82,textTransform:"none",fontWeight:700,borderRadius:3,borderColor:"rgba(255,255,255,0.78)","&:hover":{borderColor:"#ffffff",backgroundColor:"rgba(255,255,255,0.12)"},...e===s.id&&{backgroundColor:"#ffffff",color:"rgb(0, 69, 139)",borderColor:"#ffffff","&:hover":{backgroundColor:"#EAF3FB",borderColor:"#EAF3FB"}}},children:s.label},s.id))}),a.jsx(ot,{variant:"outlined",color:"inherit",onClick:()=>{lr(t)},sx:{borderColor:"rgba(255,255,255,0.78)",color:"#ffffff",textTransform:"none",fontWeight:500,px:{xs:1,sm:2.5},"&:hover":{borderColor:"#BBDEFB",backgroundColor:"rgba(187,222,251,0.15)"}},children:a.jsx(ye,{sx:{mr:1}})})]})}function dr(){return a.jsxs(p,{component:"footer",sx:{display:"flex",flexDirection:{xs:"column",sm:"row"},justifyContent:"space-between",alignItems:{xs:"flex-start",sm:"center"},gap:{xs:.5,sm:0},mt:3,px:{xs:1,sm:2},py:1.5,borderTop:"1px solid #DDE8E6",color:"text.secondary"},children:[a.jsx(W,{variant:"body2",color:"text.secondary",children:"© Copyright Samasti Health Technologies Ltd. All Rights Reserved"}),a.jsx(W,{variant:"body2",color:"text.secondary",children:"Version 0.1.0"})]})}function fr(){const[t,e]=v.useState(null),[r,i]=v.useState("HR"),[o,s]=v.useState(null),[n,l]=v.useState(!0);v.useEffect(()=>{async function d(){l(!0),await Jo(e,s),l(!1)}d()},[]);const c=d=>{i(d.target.value)};return a.jsxs(p,{sx:{px:{xs:1.25,sm:2,lg:3},py:{xs:1.25,sm:2},minHeight:"100vh",background:"radial-gradient(circle at 8% 2%, rgba(0,69,139,0.12), transparent 22rem), radial-gradient(circle at 92% 18%, rgba(77,130,184,0.10), transparent 18rem), linear-gradient(135deg, #EEF4FA 0%, #F7F9FC 52%, #EAF1F8 100%)"},children:[a.jsx(xe,{sx:{color:"#fff",zIndex:d=>d.zIndex.drawer+1},open:n,children:a.jsx(be,{color:"inherit"})}),a.jsx(cr,{}),a.jsx(sr,{lastUpdated:o}),a.jsx(nr,{selectedVital:r,onVitalChange:c,vdaMetrics:t,lastUpdated:o}),a.jsx(ir,{lastUpdated:o}),a.jsx(dr,{})]})}function mr(){return a.jsxs(a.Fragment,{children:[a.jsx(Eo,{position:"top-center"}),a.jsx(Nt,{children:a.jsxs(Bt,{children:[a.jsx(ft,{path:"/",element:a.jsx(jo,{})}),a.jsx(ft,{path:"/dashboard",element:a.jsx(fr,{})})]})})]})}const ur=ge({palette:{primary:{main:"rgb(0, 69, 139)",dark:"#003B78",light:"#4D82B8"},secondary:{main:"#4D82B8"},background:{default:"#EEF4FA",paper:"#FFFFFF"},text:{primary:"#18324A",secondary:"#60758A"}},typography:{fontFamily:'"Segoe UI", Inter, Arial, sans-serif'},shape:{borderRadius:12}});Mt.createRoot(document.getElementById("root")).render(a.jsx(v.StrictMode,{children:a.jsxs(he,{theme:ur,children:[a.jsx(ve,{}),a.jsx(mr,{})]})}));
