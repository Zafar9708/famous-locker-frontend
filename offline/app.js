/* React 18.2.0, React DOM 18.2.0 and Scheduler production modules, MIT. See THIRD-PARTY-LICENSES.txt. */
(function(){const mods={"7463":(e,n)=>{function t(e,n){var t=e.length;e.push(n);e:for(;0<t;){var r=t-1>>>1,l=e[r];if(0<a(l,n))e[r]=n,e[t]=l,t=r;else break e}}function r(e){return 0===e.length?null:e[0]}function l(e){if(0===e.length)return null;var n=e[0],t=e.pop();if(t!==n){e[0]=t;e:for(var r=0,l=e.length,u=l>>>1;r<u;){var i=2*(r+1)-1,o=e[i],s=i+1,c=e[s];if(0>a(o,t))s<l&&0>a(c,o)?(e[r]=c,e[s]=t,r=s):(e[r]=o,e[i]=t,r=i);else if(s<l&&0>a(c,t))e[r]=c,e[s]=t,r=s;else break e}}return n}function a(e,n){var t=e.sortIndex-n.sortIndex;return 0!==t?t:e.id-n.id}if("object"===typeof performance&&"function"===typeof performance.now){var u=performance;n.unstable_now=function(){return u.now()}}else{var i=Date,o=i.now();n.unstable_now=function(){return i.now()-o}}var s=[],c=[],f=1,d=null,p=3,m=!1,h=!1,g=!1,v="function"===typeof setTimeout?setTimeout:null,y="function"===typeof clearTimeout?clearTimeout:null,b="undefined"!==typeof setImmediate?setImmediate:null;"undefined"!==typeof navigator&&void 0!==navigator.scheduling&&void 0!==navigator.scheduling.isInputPending&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function k(e){for(var n=r(c);null!==n;){if(null===n.callback)l(c);else if(n.startTime<=e)l(c),n.sortIndex=n.expirationTime,t(s,n);else break;n=r(c)}}function w(e){g=!1;k(e);if(!h)if(null!==r(s))h=!0,F(S);else{var n=r(c);null!==n&&D(w,n.startTime-e)}}function S(e,t){h=!1;g&&(g=!1,y(C),C=-1);m=!0;var a=p;try{k(t);for(d=r(s);null!==d&&(!(d.expirationTime>t)||e&&!z());){var u=d.callback;if("function"===typeof u){d.callback=null;p=d.priorityLevel;var i=u(d.expirationTime<=t);t=n.unstable_now();"function"===typeof i?d.callback=i:d===r(s)&&l(s);k(t)}else l(s);d=r(s)}if(null!==d)var o=!0;else{var f=r(c);null!==f&&D(w,f.startTime-t);o=!1}return o}finally{d=null,p=a,m=!1}}var x=!1,E=null,C=-1,_=5,N=-1;function z(){return n.unstable_now()-N<_?!1:!0}function P(){if(null!==E){var e=n.unstable_now();N=e;var t=!0;try{t=E(!0,e)}finally{t?T():(x=!1,E=null)}}else x=!1}var T;if("function"===typeof b)T=function(){b(P)};else if("undefined"!==typeof MessageChannel){var L=new MessageChannel,M=L.port2;L.port1.onmessage=P;T=function(){M.postMessage(null)}}else T=function(){v(P,0)};function F(e){E=e;x||(x=!0,T())}function D(e,t){C=v((function(){e(n.unstable_now())}),t)}n.unstable_IdlePriority=5;n.unstable_ImmediatePriority=1;n.unstable_LowPriority=4;n.unstable_NormalPriority=3;n.unstable_Profiling=null;n.unstable_UserBlockingPriority=2;n.unstable_cancelCallback=function(e){e.callback=null};n.unstable_continueExecution=function(){h||m||(h=!0,F(S))};n.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_=0<e?Math.floor(1e3/e):5};n.unstable_getCurrentPriorityLevel=function(){return p};n.unstable_getFirstCallbackNode=function(){return r(s)};n.unstable_next=function(e){switch(p){case 1:case 2:case 3:var n=3;break;default:n=p}var t=p;p=n;try{return e()}finally{p=t}};n.unstable_pauseExecution=function(){};n.unstable_requestPaint=function(){};n.unstable_runWithPriority=function(e,n){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=p;p=e;try{return n()}finally{p=t}};n.unstable_scheduleCallback=function(e,l,a){var u=n.unstable_now();"object"===typeof a&&null!==a?(a=a.delay,a="number"===typeof a&&0<a?u+a:u):a=u;switch(e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}i=a+i;e={id:f++,callback:l,priorityLevel:e,startTime:a,expirationTime:i,sortIndex:-1};a>u?(e.sortIndex=a,t(c,e),null===r(s)&&e===r(c)&&(g?(y(C),C=-1):g=!0,D(w,a-u))):(e.sortIndex=i,t(s,e),h||m||(h=!0,F(S)));return e};n.unstable_shouldYield=z;n.unstable_wrapCallback=function(e){var n=p;return function(){var t=p;p=n;try{return e.apply(this,arguments)}finally{p=t}}}},
"15287":(e,t)=>{var r=Symbol.for("react.element"),n=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),i=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),l=Symbol.for("react.suspense"),s=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),y=Symbol.iterator;function d(e){if(null===e||"object"!==typeof e)return null;e=y&&e[y]||e["@@iterator"];return"function"===typeof e?e:null}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},h=Object.assign,b={};function m(e,t,r){this.props=e;this.context=t;this.refs=b;this.updater=r||_}m.prototype.isReactComponent={};m.prototype.setState=function(e,t){if("object"!==typeof e&&"function"!==typeof e&&null!=e)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};m.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function v(){}v.prototype=m.prototype;function S(e,t,r){this.props=e;this.context=t;this.refs=b;this.updater=r||_}var k=S.prototype=new v;k.constructor=S;h(k,m.prototype);k.isPureReactComponent=!0;var w=Array.isArray,E=Object.prototype.hasOwnProperty,$={current:null},R={key:!0,ref:!0,__self:!0,__source:!0};function C(e,t,n){var o,u={},a=null,c=null;if(null!=t)for(o in void 0!==t.ref&&(c=t.ref),void 0!==t.key&&(a=""+t.key),t)E.call(t,o)&&!R.hasOwnProperty(o)&&(u[o]=t[o]);var i=arguments.length-2;if(1===i)u.children=n;else if(1<i){for(var f=Array(i),l=0;l<i;l++)f[l]=arguments[l+2];u.children=f}if(e&&e.defaultProps)for(o in i=e.defaultProps,i)void 0===u[o]&&(u[o]=i[o]);return{$$typeof:r,type:e,key:a,ref:c,props:u,_owner:$.current}}function j(e,t){return{$$typeof:r,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function g(e){return"object"===typeof e&&null!==e&&e.$$typeof===r}function O(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,(function(e){return t[e]}))}var x=/\/+/g;function P(e,t){return"object"===typeof e&&null!==e&&null!=e.key?O(""+e.key):t.toString(36)}function I(e,t,o,u,a){var c=typeof e;if("undefined"===c||"boolean"===c)e=null;var i=!1;if(null===e)i=!0;else switch(c){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case r:case n:i=!0}}if(i)return i=e,a=a(i),e=""===u?"."+P(i,0):u,w(a)?(o="",null!=e&&(o=e.replace(x,"$&/")+"/"),I(a,t,o,"",(function(e){return e}))):null!=a&&(g(a)&&(a=j(a,o+(!a.key||i&&i.key===a.key?"":(""+a.key).replace(x,"$&/")+"/")+e)),t.push(a)),1;i=0;u=""===u?".":u+":";if(w(e))for(var f=0;f<e.length;f++){c=e[f];var l=u+P(c,f);i+=I(c,t,o,l,a)}else if(l=d(e),"function"===typeof l)for(e=l.call(e),f=0;!(c=e.next()).done;)c=c.value,l=u+P(c,f++),i+=I(c,t,o,l,a);else if("object"===c)throw t=String(e),Error("Objects are not valid as a React child (found: "+("[object Object]"===t?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function T(e,t,r){if(null==e)return e;var n=[],o=0;I(e,n,"","",(function(e){return t.call(r,e,o++)}));return n}function V(e){if(-1===e._status){var t=e._result;t=t();t.then((function(t){if(0===e._status||-1===e._status)e._status=1,e._result=t}),(function(t){if(0===e._status||-1===e._status)e._status=2,e._result=t}));-1===e._status&&(e._status=0,e._result=t)}if(1===e._status)return e._result.default;throw e._result}var A={current:null},D={transition:null},U={ReactCurrentDispatcher:A,ReactCurrentBatchConfig:D,ReactCurrentOwner:$};t.Children={map:T,forEach:function(e,t,r){T(e,(function(){t.apply(this,arguments)}),r)},count:function(e){var t=0;T(e,(function(){t++}));return t},toArray:function(e){return T(e,(function(e){return e}))||[]},only:function(e){if(!g(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};t.Component=m;t.Fragment=o;t.Profiler=a;t.PureComponent=S;t.StrictMode=u;t.Suspense=l;t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=U;t.cloneElement=function(e,t,n){if(null===e||void 0===e)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var o=h({},e.props),u=e.key,a=e.ref,c=e._owner;if(null!=t){void 0!==t.ref&&(a=t.ref,c=$.current);void 0!==t.key&&(u=""+t.key);if(e.type&&e.type.defaultProps)var i=e.type.defaultProps;for(f in t)E.call(t,f)&&!R.hasOwnProperty(f)&&(o[f]=void 0===t[f]&&void 0!==i?i[f]:t[f])}var f=arguments.length-2;if(1===f)o.children=n;else if(1<f){i=Array(f);for(var l=0;l<f;l++)i[l]=arguments[l+2];o.children=i}return{$$typeof:r,type:e.type,key:u,ref:a,props:o,_owner:c}};t.createContext=function(e){e={$$typeof:i,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null};e.Provider={$$typeof:c,_context:e};return e.Consumer=e};t.createElement=C;t.createFactory=function(e){var t=C.bind(null,e);t.type=e;return t};t.createRef=function(){return{current:null}};t.forwardRef=function(e){return{$$typeof:f,render:e}};t.isValidElement=g;t.lazy=function(e){return{$$typeof:p,_payload:{_status:-1,_result:e},_init:V}};t.memo=function(e,t){return{$$typeof:s,type:e,compare:void 0===t?null:t}};t.startTransition=function(e){var t=D.transition;D.transition={};try{e()}finally{D.transition=t}};t.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};t.useCallback=function(e,t){return A.current.useCallback(e,t)};t.useContext=function(e){return A.current.useContext(e)};t.useDebugValue=function(){};t.useDeferredValue=function(e){return A.current.useDeferredValue(e)};t.useEffect=function(e,t){return A.current.useEffect(e,t)};t.useId=function(){return A.current.useId()};t.useImperativeHandle=function(e,t,r){return A.current.useImperativeHandle(e,t,r)};t.useInsertionEffect=function(e,t){return A.current.useInsertionEffect(e,t)};t.useLayoutEffect=function(e,t){return A.current.useLayoutEffect(e,t)};t.useMemo=function(e,t){return A.current.useMemo(e,t)};t.useReducer=function(e,t,r){return A.current.useReducer(e,t,r)};t.useRef=function(e){return A.current.useRef(e)};t.useState=function(e){return A.current.useState(e)};t.useSyncExternalStore=function(e,t,r){return A.current.useSyncExternalStore(e,t,r)};t.useTransition=function(){return A.current.useTransition()};t.version="18.2.0"},
"22551":(e,n,t)=>{var r=t(44914),l=t(69982);function a(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var u=new Set,i={};function o(e,n){s(e,n);s(e+"Capture",n)}function s(e,n){i[e]=n;for(e=0;e<n.length;e++)u.add(n[e])}var c=!("undefined"===typeof window||"undefined"===typeof window.document||"undefined"===typeof window.document.createElement),f=Object.prototype.hasOwnProperty,d=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},m={};function h(e){if(f.call(m,e))return!0;if(f.call(p,e))return!1;if(d.test(e))return m[e]=!0;p[e]=!0;return!1}function g(e,n,t,r){if(null!==t&&0===t.type)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":if(r)return!1;if(null!==t)return!t.acceptsBooleans;e=e.toLowerCase().slice(0,5);return"data-"!==e&&"aria-"!==e;default:return!1}}function v(e,n,t,r){if(null===n||"undefined"===typeof n||g(e,n,t,r))return!0;if(r)return!1;if(null!==t)switch(t.type){case 3:return!n;case 4:return!1===n;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function y(e,n,t,r,l,a,u){this.acceptsBooleans=2===n||3===n||4===n;this.attributeName=r;this.attributeNamespace=l;this.mustUseProperty=t;this.propertyName=e;this.type=n;this.sanitizeURL=a;this.removeEmptyString=u}var b={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach((function(e){b[e]=new y(e,0,!1,e,null,!1,!1)}));[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach((function(e){var n=e[0];b[n]=new y(n,1,!1,e[1],null,!1,!1)}));["contentEditable","draggable","spellCheck","value"].forEach((function(e){b[e]=new y(e,2,!1,e.toLowerCase(),null,!1,!1)}));["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach((function(e){b[e]=new y(e,2,!1,e,null,!1,!1)}));"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach((function(e){b[e]=new y(e,3,!1,e.toLowerCase(),null,!1,!1)}));["checked","multiple","muted","selected"].forEach((function(e){b[e]=new y(e,3,!0,e,null,!1,!1)}));["capture","download"].forEach((function(e){b[e]=new y(e,4,!1,e,null,!1,!1)}));["cols","rows","size","span"].forEach((function(e){b[e]=new y(e,6,!1,e,null,!1,!1)}));["rowSpan","start"].forEach((function(e){b[e]=new y(e,5,!1,e.toLowerCase(),null,!1,!1)}));var k=/[\-:]([a-z])/g;function w(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach((function(e){var n=e.replace(k,w);b[n]=new y(n,1,!1,e,null,!1,!1)}));"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach((function(e){var n=e.replace(k,w);b[n]=new y(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}));["xml:base","xml:lang","xml:space"].forEach((function(e){var n=e.replace(k,w);b[n]=new y(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}));["tabIndex","crossOrigin"].forEach((function(e){b[e]=new y(e,1,!1,e.toLowerCase(),null,!1,!1)}));b.xlinkHref=new y("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach((function(e){b[e]=new y(e,1,!1,e.toLowerCase(),null,!0,!0)}));function S(e,n,t,r){var l=b.hasOwnProperty(n)?b[n]:null;if(null!==l?0!==l.type:r||!(2<n.length)||"o"!==n[0]&&"O"!==n[0]||"n"!==n[1]&&"N"!==n[1])v(n,t,l,r)&&(t=null),r||null===l?h(n)&&(null===t?e.removeAttribute(n):e.setAttribute(n,""+t)):l.mustUseProperty?e[l.propertyName]=null===t?3===l.type?!1:"":t:(n=l.attributeName,r=l.attributeNamespace,null===t?e.removeAttribute(n):(l=l.type,t=3===l||4===l&&!0===t?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t)))}var x=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,E=Symbol.for("react.element"),C=Symbol.for("react.portal"),_=Symbol.for("react.fragment"),N=Symbol.for("react.strict_mode"),z=Symbol.for("react.profiler"),P=Symbol.for("react.provider"),T=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),M=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),D=Symbol.for("react.memo"),R=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var O=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var I=Symbol.iterator;function U(e){if(null===e||"object"!==typeof e)return null;e=I&&e[I]||e["@@iterator"];return"function"===typeof e?e:null}var V=Object.assign,A;function B(e){if(void 0===A)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);A=n&&n[1]||""}return"\n"+A+e}var H=!1;function W(e,n){if(!e||H)return"";H=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),"object"===typeof Reflect&&Reflect.construct){try{Reflect.construct(n,[])}catch(s){var r=s}Reflect.construct(e,[],n)}else{try{n.call()}catch(s){r=s}e.call(n.prototype)}else{try{throw Error()}catch(s){r=s}e()}}catch(s){if(s&&r&&"string"===typeof s.stack){for(var l=s.stack.split("\n"),a=r.stack.split("\n"),u=l.length-1,i=a.length-1;1<=u&&0<=i&&l[u]!==a[i];)i--;for(;1<=u&&0<=i;u--,i--)if(l[u]!==a[i]){if(1!==u||1!==i){do{if(u--,i--,0>i||l[u]!==a[i]){var o="\n"+l[u].replace(" at new "," at ");e.displayName&&o.includes("<anonymous>")&&(o=o.replace("<anonymous>",e.displayName));return o}}while(1<=u&&0<=i)}break}}}finally{H=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?B(e):""}function Q(e){switch(e.tag){case 5:return B(e.type);case 16:return B("Lazy");case 13:return B("Suspense");case 19:return B("SuspenseList");case 0:case 2:case 15:return e=W(e.type,!1),e;case 11:return e=W(e.type.render,!1),e;case 1:return e=W(e.type,!0),e;default:return""}}function j(e){if(null==e)return null;if("function"===typeof e)return e.displayName||e.name||null;if("string"===typeof e)return e;switch(e){case _:return"Fragment";case C:return"Portal";case z:return"Profiler";case N:return"StrictMode";case M:return"Suspense";case F:return"SuspenseList"}if("object"===typeof e)switch(e.$$typeof){case T:return(e.displayName||"Context")+".Consumer";case P:return(e._context.displayName||"Context")+".Provider";case L:var n=e.render;e=e.displayName;e||(e=n.displayName||n.name||"",e=""!==e?"ForwardRef("+e+")":"ForwardRef");return e;case D:return n=e.displayName||null,null!==n?n:j(e.type)||"Memo";case R:n=e._payload;e=e._init;try{return j(e(n))}catch(t){}}return null}function $(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(""!==e?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return j(n);case 8:return n===N?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if("function"===typeof n)return n.displayName||n.name||null;if("string"===typeof n)return n}return null}function K(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function q(e){var n=e.type;return(e=e.nodeName)&&"input"===e.toLowerCase()&&("checkbox"===n||"radio"===n)}function Y(e){var n=q(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&"undefined"!==typeof t&&"function"===typeof t.get&&"function"===typeof t.set){var l=t.get,a=t.set;Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(e){r=""+e;a.call(this,e)}});Object.defineProperty(e,n,{enumerable:t.enumerable});return{getValue:function(){return r},setValue:function(e){r=""+e},stopTracking:function(){e._valueTracker=null;delete e[n]}}}}function X(e){e._valueTracker||(e._valueTracker=Y(e))}function G(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue();var r="";e&&(r=q(e)?e.checked?"true":"false":e.value);e=r;return e!==t?(n.setValue(e),!0):!1}function Z(e){e=e||("undefined"!==typeof document?document:void 0);if("undefined"===typeof e)return null;try{return e.activeElement||e.body}catch(n){return e.body}}function J(e,n){var t=n.checked;return V({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:null!=t?t:e._wrapperState.initialChecked})}function ee(e,n){var t=null==n.defaultValue?"":n.defaultValue,r=null!=n.checked?n.checked:n.defaultChecked;t=K(null!=n.value?n.value:t);e._wrapperState={initialChecked:r,initialValue:t,controlled:"checkbox"===n.type||"radio"===n.type?null!=n.checked:null!=n.value}}function ne(e,n){n=n.checked;null!=n&&S(e,"checked",n,!1)}function te(e,n){ne(e,n);var t=K(n.value),r=n.type;if(null!=t)if("number"===r){if(0===t&&""===e.value||e.value!=t)e.value=""+t}else e.value!==""+t&&(e.value=""+t);else if("submit"===r||"reset"===r){e.removeAttribute("value");return}n.hasOwnProperty("value")?le(e,n.type,t):n.hasOwnProperty("defaultValue")&&le(e,n.type,K(n.defaultValue));null==n.checked&&null!=n.defaultChecked&&(e.defaultChecked=!!n.defaultChecked)}function re(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!("submit"!==r&&"reset"!==r||void 0!==n.value&&null!==n.value))return;n=""+e._wrapperState.initialValue;t||n===e.value||(e.value=n);e.defaultValue=n}t=e.name;""!==t&&(e.name="");e.defaultChecked=!!e._wrapperState.initialChecked;""!==t&&(e.name=t)}function le(e,n,t){if("number"!==n||Z(e.ownerDocument)!==e)null==t?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t)}var ae=Array.isArray;function ue(e,n,t,r){e=e.options;if(n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&r&&(e[t].defaultSelected=!0)}else{t=""+K(t);n=null;for(l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0;r&&(e[l].defaultSelected=!0);return}null!==n||e[l].disabled||(n=e[l])}null!==n&&(n.selected=!0)}}function ie(e,n){if(null!=n.dangerouslySetInnerHTML)throw Error(a(91));return V({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function oe(e,n){var t=n.value;if(null==t){t=n.children;n=n.defaultValue;if(null!=t){if(null!=n)throw Error(a(92));if(ae(t)){if(1<t.length)throw Error(a(93));t=t[0]}n=t}null==n&&(n="");t=n}e._wrapperState={initialValue:K(t)}}function se(e,n){var t=K(n.value),r=K(n.defaultValue);null!=t&&(t=""+t,t!==e.value&&(e.value=t),null==n.defaultValue&&e.defaultValue!==t&&(e.defaultValue=t));null!=r&&(e.defaultValue=""+r)}function ce(e){var n=e.textContent;n===e._wrapperState.initialValue&&""!==n&&null!==n&&(e.value=n)}function fe(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function de(e,n){return null==e||"http://www.w3.org/1999/xhtml"===e?fe(n):"http://www.w3.org/2000/svg"===e&&"foreignObject"===n?"http://www.w3.org/1999/xhtml":e}var pe,me=function(e){return"undefined"!==typeof MSApp&&MSApp.execUnsafeLocalFunction?function(n,t,r,l){MSApp.execUnsafeLocalFunction((function(){return e(n,t,r,l)}))}:e}((function(e,n){if("http://www.w3.org/2000/svg"!==e.namespaceURI||"innerHTML"in e)e.innerHTML=n;else{pe=pe||document.createElement("div");pe.innerHTML="<svg>"+n.valueOf().toString()+"</svg>";for(n=pe.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}}));function he(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&3===t.nodeType){t.nodeValue=n;return}}e.textContent=n}var ge={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ve=["Webkit","ms","Moz","O"];Object.keys(ge).forEach((function(e){ve.forEach((function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1);ge[n]=ge[e]}))}));function ye(e,n,t){return null==n||"boolean"===typeof n||""===n?"":t||"number"!==typeof n||0===n||ge.hasOwnProperty(e)&&ge[e]?(""+n).trim():n+"px"}function be(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=0===t.indexOf("--"),l=ye(t,n[t],r);"float"===t&&(t="cssFloat");r?e.setProperty(t,l):e[t]=l}}var ke=V({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function we(e,n){if(n){if(ke[e]&&(null!=n.children||null!=n.dangerouslySetInnerHTML))throw Error(a(137,e));if(null!=n.dangerouslySetInnerHTML){if(null!=n.children)throw Error(a(60));if("object"!==typeof n.dangerouslySetInnerHTML||!("__html"in n.dangerouslySetInnerHTML))throw Error(a(61))}if(null!=n.style&&"object"!==typeof n.style)throw Error(a(62))}}function Se(e,n){if(-1===e.indexOf("-"))return"string"===typeof n.is;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xe=null;function Ee(e){e=e.target||e.srcElement||window;e.correspondingUseElement&&(e=e.correspondingUseElement);return 3===e.nodeType?e.parentNode:e}var Ce=null,_e=null,Ne=null;function ze(e){if(e=Bl(e)){if("function"!==typeof Ce)throw Error(a(280));var n=e.stateNode;n&&(n=Wl(n),Ce(e.stateNode,e.type,n))}}function Pe(e){_e?Ne?Ne.push(e):Ne=[e]:_e=e}function Te(){if(_e){var e=_e,n=Ne;Ne=_e=null;ze(e);if(n)for(e=0;e<n.length;e++)ze(n[e])}}function Le(e,n){return e(n)}function Me(){}var Fe=!1;function De(e,n,t){if(Fe)return e(n,t);Fe=!0;try{return Le(e,n,t)}finally{if(Fe=!1,null!==_e||null!==Ne)Me(),Te()}}function Re(e,n){var t=e.stateNode;if(null===t)return null;var r=Wl(t);if(null===r)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!("button"===e||"input"===e||"select"===e||"textarea"===e));e=!r;break e;default:e=!1}if(e)return null;if(t&&"function"!==typeof t)throw Error(a(231,n,typeof t));return t}var Oe=!1;if(c)try{var Ie={};Object.defineProperty(Ie,"passive",{get:function(){Oe=!0}});window.addEventListener("test",Ie,Ie);window.removeEventListener("test",Ie,Ie)}catch(Ic){Oe=!1}function Ue(e,n,t,r,l,a,u,i,o){var s=Array.prototype.slice.call(arguments,3);try{n.apply(t,s)}catch(c){this.onError(c)}}var Ve=!1,Ae=null,Be=!1,He=null,We={onError:function(e){Ve=!0;Ae=e}};function Qe(e,n,t,r,l,a,u,i,o){Ve=!1;Ae=null;Ue.apply(We,arguments)}function je(e,n,t,r,l,u,i,o,s){Qe.apply(this,arguments);if(Ve){if(Ve){var c=Ae;Ve=!1;Ae=null}else throw Error(a(198));Be||(Be=!0,He=c)}}function $e(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do{n=e,0!==(n.flags&4098)&&(t=n.return),e=n.return}while(e)}return 3===n.tag?t:null}function Ke(e){if(13===e.tag){var n=e.memoizedState;null===n&&(e=e.alternate,null!==e&&(n=e.memoizedState));if(null!==n)return n.dehydrated}return null}function qe(e){if($e(e)!==e)throw Error(a(188))}function Ye(e){var n=e.alternate;if(!n){n=$e(e);if(null===n)throw Error(a(188));return n!==e?null:e}for(var t=e,r=n;;){var l=t.return;if(null===l)break;var u=l.alternate;if(null===u){r=l.return;if(null!==r){t=r;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===t)return qe(l),e;if(u===r)return qe(l),n;u=u.sibling}throw Error(a(188))}if(t.return!==r.return)t=l,r=u;else{for(var i=!1,o=l.child;o;){if(o===t){i=!0;t=l;r=u;break}if(o===r){i=!0;r=l;t=u;break}o=o.sibling}if(!i){for(o=u.child;o;){if(o===t){i=!0;t=u;r=l;break}if(o===r){i=!0;r=u;t=l;break}o=o.sibling}if(!i)throw Error(a(189))}}if(t.alternate!==r)throw Error(a(190))}if(3!==t.tag)throw Error(a(188));return t.stateNode.current===t?e:n}function Xe(e){e=Ye(e);return null!==e?Ge(e):null}function Ge(e){if(5===e.tag||6===e.tag)return e;for(e=e.child;null!==e;){var n=Ge(e);if(null!==n)return n;e=e.sibling}return null}var Ze=l.unstable_scheduleCallback,Je=l.unstable_cancelCallback,en=l.unstable_shouldYield,nn=l.unstable_requestPaint,tn=l.unstable_now,rn=l.unstable_getCurrentPriorityLevel,ln=l.unstable_ImmediatePriority,an=l.unstable_UserBlockingPriority,un=l.unstable_NormalPriority,on=l.unstable_LowPriority,sn=l.unstable_IdlePriority,cn=null,fn=null;function dn(e){if(fn&&"function"===typeof fn.onCommitFiberRoot)try{fn.onCommitFiberRoot(cn,e,void 0,128===(e.current.flags&128))}catch(n){}}var pn=Math.clz32?Math.clz32:gn,mn=Math.log,hn=Math.LN2;function gn(e){e>>>=0;return 0===e?32:31-(mn(e)/hn|0)|0}var vn=64,yn=4194304;function bn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function kn(e,n){var t=e.pendingLanes;if(0===t)return 0;var r=0,l=e.suspendedLanes,a=e.pingedLanes,u=t&268435455;if(0!==u){var i=u&~l;0!==i?r=bn(i):(a&=u,0!==a&&(r=bn(a)))}else u=t&~l,0!==u?r=bn(u):0!==a&&(r=bn(a));if(0===r)return 0;if(0!==n&&n!==r&&0===(n&l)&&(l=r&-r,a=n&-n,l>=a||16===l&&0!==(a&4194240)))return n;0!==(r&4)&&(r|=t&16);n=e.entangledLanes;if(0!==n)for(e=e.entanglements,n&=r;0<n;)t=31-pn(n),l=1<<t,r|=e[t],n&=~l;return r}function wn(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sn(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,a=e.pendingLanes;0<a;){var u=31-pn(a),i=1<<u,o=l[u];if(-1===o){if(0===(i&t)||0!==(i&r))l[u]=wn(i,n)}else o<=n&&(e.expiredLanes|=i);a&=~i}}function xn(e){e=e.pendingLanes&-1073741825;return 0!==e?e:e&1073741824?1073741824:0}function En(){var e=vn;vn<<=1;0===(vn&4194240)&&(vn=64);return e}function Cn(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function _n(e,n,t){e.pendingLanes|=n;536870912!==n&&(e.suspendedLanes=0,e.pingedLanes=0);e=e.eventTimes;n=31-pn(n);e[n]=t}function Nn(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n;e.suspendedLanes=0;e.pingedLanes=0;e.expiredLanes&=n;e.mutableReadLanes&=n;e.entangledLanes&=n;n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var l=31-pn(t),a=1<<l;n[l]=0;r[l]=-1;e[l]=-1;t&=~a}}function zn(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-pn(t),l=1<<r;l&n|e[r]&n&&(e[r]|=n);t&=~l}}var Pn=0;function Tn(e){e&=-e;return 1<e?4<e?0!==(e&268435455)?16:536870912:4:1}var Ln,Mn,Fn,Dn,Rn,On=!1,In=[],Un=null,Vn=null,An=null,Bn=new Map,Hn=new Map,Wn=[],Qn="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function jn(e,n){switch(e){case"focusin":case"focusout":Un=null;break;case"dragenter":case"dragleave":Vn=null;break;case"mouseover":case"mouseout":An=null;break;case"pointerover":case"pointerout":Bn.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hn.delete(n.pointerId)}}function $n(e,n,t,r,l,a){if(null===e||e.nativeEvent!==a)return e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:a,targetContainers:[l]},null!==n&&(n=Bl(n),null!==n&&Mn(n)),e;e.eventSystemFlags|=r;n=e.targetContainers;null!==l&&-1===n.indexOf(l)&&n.push(l);return e}function Kn(e,n,t,r,l){switch(n){case"focusin":return Un=$n(Un,e,n,t,r,l),!0;case"dragenter":return Vn=$n(Vn,e,n,t,r,l),!0;case"mouseover":return An=$n(An,e,n,t,r,l),!0;case"pointerover":var a=l.pointerId;Bn.set(a,$n(Bn.get(a)||null,e,n,t,r,l));return!0;case"gotpointercapture":return a=l.pointerId,Hn.set(a,$n(Hn.get(a)||null,e,n,t,r,l)),!0}return!1}function qn(e){var n=Al(e.target);if(null!==n){var t=$e(n);if(null!==t)if(n=t.tag,13===n){if(n=Ke(t),null!==n){e.blockedOn=n;Rn(e.priority,(function(){Fn(t)}));return}}else if(3===n&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=3===t.tag?t.stateNode.containerInfo:null;return}}e.blockedOn=null}function Yn(e){if(null!==e.blockedOn)return!1;for(var n=e.targetContainers;0<n.length;){var t=ut(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(null===t){t=e.nativeEvent;var r=new t.constructor(t.type,t);xe=r;t.target.dispatchEvent(r);xe=null}else return n=Bl(t),null!==n&&Mn(n),e.blockedOn=t,!1;n.shift()}return!0}function Xn(e,n,t){Yn(e)&&t.delete(n)}function Gn(){On=!1;null!==Un&&Yn(Un)&&(Un=null);null!==Vn&&Yn(Vn)&&(Vn=null);null!==An&&Yn(An)&&(An=null);Bn.forEach(Xn);Hn.forEach(Xn)}function Zn(e,n){e.blockedOn===n&&(e.blockedOn=null,On||(On=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,Gn)))}function Jn(e){function n(n){return Zn(n,e)}if(0<In.length){Zn(In[0],e);for(var t=1;t<In.length;t++){var r=In[t];r.blockedOn===e&&(r.blockedOn=null)}}null!==Un&&Zn(Un,e);null!==Vn&&Zn(Vn,e);null!==An&&Zn(An,e);Bn.forEach(n);Hn.forEach(n);for(t=0;t<Wn.length;t++)r=Wn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<Wn.length&&(t=Wn[0],null===t.blockedOn);)qn(t),null===t.blockedOn&&Wn.shift()}var et=x.ReactCurrentBatchConfig,nt=!0;function tt(e,n,t,r){var l=Pn,a=et.transition;et.transition=null;try{Pn=1,lt(e,n,t,r)}finally{Pn=l,et.transition=a}}function rt(e,n,t,r){var l=Pn,a=et.transition;et.transition=null;try{Pn=4,lt(e,n,t,r)}finally{Pn=l,et.transition=a}}function lt(e,n,t,r){if(nt){var l=ut(e,n,t,r);if(null===l)dl(e,n,r,at,t),jn(e,r);else if(Kn(l,e,n,t,r))r.stopPropagation();else if(jn(e,r),n&4&&-1<Qn.indexOf(e)){for(;null!==l;){var a=Bl(l);null!==a&&Ln(a);a=ut(e,n,t,r);null===a&&dl(e,n,r,at,t);if(a===l)break;l=a}null!==l&&r.stopPropagation()}else dl(e,n,r,null,t)}}var at=null;function ut(e,n,t,r){at=null;e=Ee(r);e=Al(e);if(null!==e)if(n=$e(e),null===n)e=null;else if(t=n.tag,13===t){e=Ke(n);if(null!==e)return e;e=null}else if(3===t){if(n.stateNode.current.memoizedState.isDehydrated)return 3===n.tag?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);at=e;return null}function it(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(rn()){case ln:return 1;case an:return 4;case un:case on:return 16;case sn:return 536870912;default:return 16}default:return 16}}var ot=null,st=null,ct=null;function ft(){if(ct)return ct;var e,n=st,t=n.length,r,l="value"in ot?ot.value:ot.textContent,a=l.length;for(e=0;e<t&&n[e]===l[e];e++);var u=t-e;for(r=1;r<=u&&n[t-r]===l[a-r];r++);return ct=l.slice(e,1<r?1-r:void 0)}function dt(e){var n=e.keyCode;"charCode"in e?(e=e.charCode,0===e&&13===n&&(e=13)):e=n;10===e&&(e=13);return 32<=e||13===e?e:0}function pt(){return!0}function mt(){return!1}function ht(e){function n(n,t,r,l,a){this._reactName=n;this._targetInst=r;this.type=t;this.nativeEvent=l;this.target=a;this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(n=e[u],this[u]=n?n(l):l[u]);this.isDefaultPrevented=(null!=l.defaultPrevented?l.defaultPrevented:!1===l.returnValue)?pt:mt;this.isPropagationStopped=mt;return this}V(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():"unknown"!==typeof e.returnValue&&(e.returnValue=!1),this.isDefaultPrevented=pt)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():"unknown"!==typeof e.cancelBubble&&(e.cancelBubble=!0),this.isPropagationStopped=pt)},persist:function(){},isPersistent:pt});return n}var gt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vt=ht(gt),yt=V({},gt,{view:0,detail:0}),bt=ht(yt),kt,wt,St,xt=V({},yt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vt,button:0,buttons:0,relatedTarget:function(e){return void 0===e.relatedTarget?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){if("movementX"in e)return e.movementX;e!==St&&(St&&"mousemove"===e.type?(kt=e.screenX-St.screenX,wt=e.screenY-St.screenY):wt=kt=0,St=e);return kt},movementY:function(e){return"movementY"in e?e.movementY:wt}}),Et=ht(xt),Ct=V({},xt,{dataTransfer:0}),_t=ht(Ct),Nt=V({},yt,{relatedTarget:0}),zt=ht(Nt),Pt=V({},gt,{animationName:0,elapsedTime:0,pseudoElement:0}),Tt=ht(Pt),Lt=V({},gt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Mt=ht(Lt),Ft=V({},gt,{data:0}),Dt=ht(Ft),Rt={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ot={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},It={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ut(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=It[e])?!!n[e]:!1}function Vt(){return Ut}var At=V({},yt,{key:function(e){if(e.key){var n=Rt[e.key]||e.key;if("Unidentified"!==n)return n}return"keypress"===e.type?(e=dt(e),13===e?"Enter":String.fromCharCode(e)):"keydown"===e.type||"keyup"===e.type?Ot[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vt,charCode:function(e){return"keypress"===e.type?dt(e):0},keyCode:function(e){return"keydown"===e.type||"keyup"===e.type?e.keyCode:0},which:function(e){return"keypress"===e.type?dt(e):"keydown"===e.type||"keyup"===e.type?e.keyCode:0}}),Bt=ht(At),Ht=V({},xt,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wt=ht(Ht),Qt=V({},yt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vt}),jt=ht(Qt),$t=V({},gt,{propertyName:0,elapsedTime:0,pseudoElement:0}),Kt=ht($t),qt=V({},xt,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Yt=ht(qt),Xt=[9,13,27,32],Gt=c&&"CompositionEvent"in window,Zt=null;c&&"documentMode"in document&&(Zt=document.documentMode);var Jt=c&&"TextEvent"in window&&!Zt,er=c&&(!Gt||Zt&&8<Zt&&11>=Zt),nr=String.fromCharCode(32),tr=!1;function rr(e,n){switch(e){case"keyup":return-1!==Xt.indexOf(n.keyCode);case"keydown":return 229!==n.keyCode;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lr(e){e=e.detail;return"object"===typeof e&&"data"in e?e.data:null}var ar=!1;function ur(e,n){switch(e){case"compositionend":return lr(n);case"keypress":if(32!==n.which)return null;tr=!0;return nr;case"textInput":return e=n.data,e===nr&&tr?null:e;default:return null}}function ir(e,n){if(ar)return"compositionend"===e||!Gt&&rr(e,n)?(e=ft(),ct=st=ot=null,ar=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return er&&"ko"!==n.locale?null:n.data;default:return null}}var or={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sr(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return"input"===n?!!or[e.type]:"textarea"===n?!0:!1}function cr(e,n,t,r){Pe(r);n=ml(n,"onChange");0<n.length&&(t=new vt("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var fr=null,dr=null;function pr(e){ul(e,0)}function mr(e){var n=Hl(e);if(G(n))return e}function hr(e,n){if("change"===e)return n}var gr=!1;if(c){var vr;if(c){var yr="oninput"in document;if(!yr){var br=document.createElement("div");br.setAttribute("oninput","return;");yr="function"===typeof br.oninput}vr=yr}else vr=!1;gr=vr&&(!document.documentMode||9<document.documentMode)}function kr(){fr&&(fr.detachEvent("onpropertychange",wr),dr=fr=null)}function wr(e){if("value"===e.propertyName&&mr(dr)){var n=[];cr(n,dr,e,Ee(e));De(pr,n)}}function Sr(e,n,t){"focusin"===e?(kr(),fr=n,dr=t,fr.attachEvent("onpropertychange",wr)):"focusout"===e&&kr()}function xr(e){if("selectionchange"===e||"keyup"===e||"keydown"===e)return mr(dr)}function Er(e,n){if("click"===e)return mr(n)}function Cr(e,n){if("input"===e||"change"===e)return mr(n)}function _r(e,n){return e===n&&(0!==e||1/e===1/n)||e!==e&&n!==n}var Nr="function"===typeof Object.is?Object.is:_r;function zr(e,n){if(Nr(e,n))return!0;if("object"!==typeof e||null===e||"object"!==typeof n||null===n)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var l=t[r];if(!f.call(n,l)||!Nr(e[l],n[l]))return!1}return!0}function Pr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Tr(e,n){var t=Pr(e);e=0;for(var r;t;){if(3===t.nodeType){r=e+t.textContent.length;if(e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Pr(t)}}function Lr(e,n){return e&&n?e===n?!0:e&&3===e.nodeType?!1:n&&3===n.nodeType?Lr(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Mr(){for(var e=window,n=Z();n instanceof e.HTMLIFrameElement;){try{var t="string"===typeof n.contentWindow.location.href}catch(r){t=!1}if(t)e=n.contentWindow;else break;n=Z(e.document)}return n}function Fr(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&("input"===n&&("text"===e.type||"search"===e.type||"tel"===e.type||"url"===e.type||"password"===e.type)||"textarea"===n||"true"===e.contentEditable)}function Dr(e){var n=Mr(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Lr(t.ownerDocument.documentElement,t)){if(null!==r&&Fr(t))if(n=r.start,e=r.end,void 0===e&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=t.textContent.length,a=Math.min(r.start,l);r=void 0===r.end?a:Math.min(r.end,l);!e.extend&&a>r&&(l=r,r=a,a=l);l=Tr(t,a);var u=Tr(t,r);l&&u&&(1!==e.rangeCount||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==u.node||e.focusOffset!==u.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),a>r?(e.addRange(n),e.extend(u.node,u.offset)):(n.setEnd(u.node,u.offset),e.addRange(n)))}n=[];for(e=t;e=e.parentNode;)1===e.nodeType&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});"function"===typeof t.focus&&t.focus();for(t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Rr=c&&"documentMode"in document&&11>=document.documentMode,Or=null,Ir=null,Ur=null,Vr=!1;function Ar(e,n,t){var r=t.window===t?t.document:9===t.nodeType?t:t.ownerDocument;Vr||null==Or||Or!==Z(r)||(r=Or,"selectionStart"in r&&Fr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ur&&zr(Ur,r)||(Ur=r,r=ml(Ir,"onSelect"),0<r.length&&(n=new vt("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Or)))}function Br(e,n){var t={};t[e.toLowerCase()]=n.toLowerCase();t["Webkit"+e]="webkit"+n;t["Moz"+e]="moz"+n;return t}var Hr={animationend:Br("Animation","AnimationEnd"),animationiteration:Br("Animation","AnimationIteration"),animationstart:Br("Animation","AnimationStart"),transitionend:Br("Transition","TransitionEnd")},Wr={},Qr={};c&&(Qr=document.createElement("div").style,"AnimationEvent"in window||(delete Hr.animationend.animation,delete Hr.animationiteration.animation,delete Hr.animationstart.animation),"TransitionEvent"in window||delete Hr.transitionend.transition);function jr(e){if(Wr[e])return Wr[e];if(!Hr[e])return e;var n=Hr[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Qr)return Wr[e]=n[t];return e}var $r=jr("animationend"),Kr=jr("animationiteration"),qr=jr("animationstart"),Yr=jr("transitionend"),Xr=new Map,Gr="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zr(e,n){Xr.set(e,n);o(n,[e])}for(var Jr=0;Jr<Gr.length;Jr++){var el=Gr[Jr],nl=el.toLowerCase(),tl=el[0].toUpperCase()+el.slice(1);Zr(nl,"on"+tl)}Zr($r,"onAnimationEnd");Zr(Kr,"onAnimationIteration");Zr(qr,"onAnimationStart");Zr("dblclick","onDoubleClick");Zr("focusin","onFocus");Zr("focusout","onBlur");Zr(Yr,"onTransitionEnd");s("onMouseEnter",["mouseout","mouseover"]);s("onMouseLeave",["mouseout","mouseover"]);s("onPointerEnter",["pointerout","pointerover"]);s("onPointerLeave",["pointerout","pointerover"]);o("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));o("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));o("onBeforeInput",["compositionend","keypress","textInput","paste"]);o("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));o("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));o("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ll=new Set("cancel close invalid load scroll toggle".split(" ").concat(rl));function al(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t;je(r,n,void 0,e);e.currentTarget=null}function ul(e,n){n=0!==(n&4);for(var t=0;t<e.length;t++){var r=e[t],l=r.event;r=r.listeners;e:{var a=void 0;if(n)for(var u=r.length-1;0<=u;u--){var i=r[u],o=i.instance,s=i.currentTarget;i=i.listener;if(o!==a&&l.isPropagationStopped())break e;al(l,i,s);a=o}else for(u=0;u<r.length;u++){i=r[u];o=i.instance;s=i.currentTarget;i=i.listener;if(o!==a&&l.isPropagationStopped())break e;al(l,i,s);a=o}}}if(Be)throw e=He,Be=!1,He=null,e}function il(e,n){var t=n[Il];void 0===t&&(t=n[Il]=new Set);var r=e+"__bubble";t.has(r)||(fl(n,e,2,!1),t.add(r))}function ol(e,n,t){var r=0;n&&(r|=4);fl(t,e,r,n)}var sl="_reactListening"+Math.random().toString(36).slice(2);function cl(e){if(!e[sl]){e[sl]=!0;u.forEach((function(n){"selectionchange"!==n&&(ll.has(n)||ol(n,!1,e),ol(n,!0,e))}));var n=9===e.nodeType?e:e.ownerDocument;null===n||n[sl]||(n[sl]=!0,ol("selectionchange",!1,n))}}function fl(e,n,t,r){switch(it(n)){case 1:var l=tt;break;case 4:l=rt;break;default:l=lt}t=l.bind(null,n,t,e);l=void 0;!Oe||"touchstart"!==n&&"touchmove"!==n&&"wheel"!==n||(l=!0);r?void 0!==l?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):void 0!==l?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function dl(e,n,t,r,l){var a=r;if(0===(n&1)&&0===(n&2)&&null!==r)e:for(;;){if(null===r)return;var u=r.tag;if(3===u||4===u){var i=r.stateNode.containerInfo;if(i===l||8===i.nodeType&&i.parentNode===l)break;if(4===u)for(u=r.return;null!==u;){var o=u.tag;if(3===o||4===o)if(o=u.stateNode.containerInfo,o===l||8===o.nodeType&&o.parentNode===l)return;u=u.return}for(;null!==i;){u=Al(i);if(null===u)return;o=u.tag;if(5===o||6===o){r=a=u;continue e}i=i.parentNode}}r=r.return}De((function(){var r=a,l=Ee(t),u=[];e:{var i=Xr.get(e);if(void 0!==i){var o=vt,s=e;switch(e){case"keypress":if(0===dt(t))break e;case"keydown":case"keyup":o=Bt;break;case"focusin":s="focus";o=zt;break;case"focusout":s="blur";o=zt;break;case"beforeblur":case"afterblur":o=zt;break;case"click":if(2===t.button)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":o=Et;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":o=_t;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":o=jt;break;case $r:case Kr:case qr:o=Tt;break;case Yr:o=Kt;break;case"scroll":o=bt;break;case"wheel":o=Yt;break;case"copy":case"cut":case"paste":o=Mt;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":o=Wt}var c=0!==(n&4),f=!c&&"scroll"===e,d=c?null!==i?i+"Capture":null:i;c=[];for(var p=r,m;null!==p;){m=p;var h=m.stateNode;5===m.tag&&null!==h&&(m=h,null!==d&&(h=Re(p,d),null!=h&&c.push(pl(p,h,m))));if(f)break;p=p.return}0<c.length&&(i=new o(i,s,null,t,l),u.push({event:i,listeners:c}))}}if(0===(n&7)){e:{i="mouseover"===e||"pointerover"===e;o="mouseout"===e||"pointerout"===e;if(i&&t!==xe&&(s=t.relatedTarget||t.fromElement)&&(Al(s)||s[Ol]))break e;if(o||i){i=l.window===l?l:(i=l.ownerDocument)?i.defaultView||i.parentWindow:window;if(o){if(s=t.relatedTarget||t.toElement,o=r,s=s?Al(s):null,null!==s&&(f=$e(s),s!==f||5!==s.tag&&6!==s.tag))s=null}else o=null,s=r;if(o!==s){c=Et;h="onMouseLeave";d="onMouseEnter";p="mouse";if("pointerout"===e||"pointerover"===e)c=Wt,h="onPointerLeave",d="onPointerEnter",p="pointer";f=null==o?i:Hl(o);m=null==s?i:Hl(s);i=new c(h,p+"leave",o,t,l);i.target=f;i.relatedTarget=m;h=null;Al(l)===r&&(c=new c(d,p+"enter",s,t,l),c.target=m,c.relatedTarget=f,h=c);f=h;if(o&&s)n:{c=o;d=s;p=0;for(m=c;m;m=hl(m))p++;m=0;for(h=d;h;h=hl(h))m++;for(;0<p-m;)c=hl(c),p--;for(;0<m-p;)d=hl(d),m--;for(;p--;){if(c===d||null!==d&&c===d.alternate)break n;c=hl(c);d=hl(d)}c=null}else c=null;null!==o&&gl(u,i,o,c,!1);null!==s&&null!==f&&gl(u,f,s,c,!0)}}}e:{i=r?Hl(r):window;o=i.nodeName&&i.nodeName.toLowerCase();if("select"===o||"input"===o&&"file"===i.type)var g=hr;else if(sr(i))if(gr)g=Cr;else{g=xr;var v=Sr}else(o=i.nodeName)&&"input"===o.toLowerCase()&&("checkbox"===i.type||"radio"===i.type)&&(g=Er);if(g&&(g=g(e,r))){cr(u,g,t,l);break e}v&&v(e,i,r);"focusout"===e&&(v=i._wrapperState)&&v.controlled&&"number"===i.type&&le(i,"number",i.value)}v=r?Hl(r):window;switch(e){case"focusin":if(sr(v)||"true"===v.contentEditable)Or=v,Ir=r,Ur=null;break;case"focusout":Ur=Ir=Or=null;break;case"mousedown":Vr=!0;break;case"contextmenu":case"mouseup":case"dragend":Vr=!1;Ar(u,t,l);break;case"selectionchange":if(Rr)break;case"keydown":case"keyup":Ar(u,t,l)}var y;if(Gt)e:{switch(e){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else ar?rr(e,t)&&(b="onCompositionEnd"):"keydown"===e&&229===t.keyCode&&(b="onCompositionStart");b&&(er&&"ko"!==t.locale&&(ar||"onCompositionStart"!==b?"onCompositionEnd"===b&&ar&&(y=ft()):(ot=l,st="value"in ot?ot.value:ot.textContent,ar=!0)),v=ml(r,b),0<v.length&&(b=new Dt(b,e,null,t,l),u.push({event:b,listeners:v}),y?b.data=y:(y=lr(t),null!==y&&(b.data=y))));if(y=Jt?ur(e,t):ir(e,t))r=ml(r,"onBeforeInput"),0<r.length&&(l=new Dt("onBeforeInput","beforeinput",null,t,l),u.push({event:l,listeners:r}),l.data=y)}ul(u,n)}))}function pl(e,n,t){return{instance:e,listener:n,currentTarget:t}}function ml(e,n){for(var t=n+"Capture",r=[];null!==e;){var l=e,a=l.stateNode;5===l.tag&&null!==a&&(l=a,a=Re(e,t),null!=a&&r.unshift(pl(e,a,l)),a=Re(e,n),null!=a&&r.push(pl(e,a,l)));e=e.return}return r}function hl(e){if(null===e)return null;do{e=e.return}while(e&&5!==e.tag);return e?e:null}function gl(e,n,t,r,l){for(var a=n._reactName,u=[];null!==t&&t!==r;){var i=t,o=i.alternate,s=i.stateNode;if(null!==o&&o===r)break;5===i.tag&&null!==s&&(i=s,l?(o=Re(t,a),null!=o&&u.unshift(pl(t,o,i))):l||(o=Re(t,a),null!=o&&u.push(pl(t,o,i))));t=t.return}0!==u.length&&e.push({event:n,listeners:u})}var vl=/\r\n?/g,yl=/\u0000|\uFFFD/g;function bl(e){return("string"===typeof e?e:""+e).replace(vl,"\n").replace(yl,"")}function kl(e,n,t){n=bl(n);if(bl(e)!==n&&t)throw Error(a(425))}function wl(){}var Sl=null,xl=null;function El(e,n){return"textarea"===e||"noscript"===e||"string"===typeof n.children||"number"===typeof n.children||"object"===typeof n.dangerouslySetInnerHTML&&null!==n.dangerouslySetInnerHTML&&null!=n.dangerouslySetInnerHTML.__html}var Cl="function"===typeof setTimeout?setTimeout:void 0,_l="function"===typeof clearTimeout?clearTimeout:void 0,Nl="function"===typeof Promise?Promise:void 0,zl="function"===typeof queueMicrotask?queueMicrotask:"undefined"!==typeof Nl?function(e){return Nl.resolve(null).then(e).catch(Pl)}:Cl;function Pl(e){setTimeout((function(){throw e}))}function Tl(e,n){var t=n,r=0;do{var l=t.nextSibling;e.removeChild(t);if(l&&8===l.nodeType)if(t=l.data,"/$"===t){if(0===r){e.removeChild(l);Jn(n);return}r--}else"$"!==t&&"$?"!==t&&"$!"!==t||r++;t=l}while(t);Jn(n)}function Ll(e){for(;null!=e;e=e.nextSibling){var n=e.nodeType;if(1===n||3===n)break;if(8===n){n=e.data;if("$"===n||"$!"===n||"$?"===n)break;if("/$"===n)return null}}return e}function Ml(e){e=e.previousSibling;for(var n=0;e;){if(8===e.nodeType){var t=e.data;if("$"===t||"$!"===t||"$?"===t){if(0===n)return e;n--}else"/$"===t&&n++}e=e.previousSibling}return null}var Fl=Math.random().toString(36).slice(2),Dl="__reactFiber$"+Fl,Rl="__reactProps$"+Fl,Ol="__reactContainer$"+Fl,Il="__reactEvents$"+Fl,Ul="__reactListeners$"+Fl,Vl="__reactHandles$"+Fl;function Al(e){var n=e[Dl];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Ol]||t[Dl]){t=n.alternate;if(null!==n.child||null!==t&&null!==t.child)for(e=Ml(e);null!==e;){if(t=e[Dl])return t;e=Ml(e)}return n}e=t;t=e.parentNode}return null}function Bl(e){e=e[Dl]||e[Ol];return!e||5!==e.tag&&6!==e.tag&&13!==e.tag&&3!==e.tag?null:e}function Hl(e){if(5===e.tag||6===e.tag)return e.stateNode;throw Error(a(33))}function Wl(e){return e[Rl]||null}var Ql=[],jl=-1;function $l(e){return{current:e}}function Kl(e){0>jl||(e.current=Ql[jl],Ql[jl]=null,jl--)}function ql(e,n){jl++;Ql[jl]=e.current;e.current=n}var Yl={},Xl=$l(Yl),Gl=$l(!1),Zl=Yl;function Jl(e,n){var t=e.type.contextTypes;if(!t)return Yl;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var l={},a;for(a in t)l[a]=n[a];r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=l);return l}function ea(e){e=e.childContextTypes;return null!==e&&void 0!==e}function na(){Kl(Gl);Kl(Xl)}function ta(e,n,t){if(Xl.current!==Yl)throw Error(a(168));ql(Xl,n);ql(Gl,t)}function ra(e,n,t){var r=e.stateNode;n=n.childContextTypes;if("function"!==typeof r.getChildContext)return t;r=r.getChildContext();for(var l in r)if(!(l in n))throw Error(a(108,$(e)||"Unknown",l));return V({},t,r)}function la(e){e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Yl;Zl=Xl.current;ql(Xl,e);ql(Gl,Gl.current);return!0}function aa(e,n,t){var r=e.stateNode;if(!r)throw Error(a(169));t?(e=ra(e,n,Zl),r.__reactInternalMemoizedMergedChildContext=e,Kl(Gl),Kl(Xl),ql(Xl,e)):Kl(Gl);ql(Gl,t)}var ua=null,ia=!1,oa=!1;function sa(e){null===ua?ua=[e]:ua.push(e)}function ca(e){ia=!0;sa(e)}function fa(){if(!oa&&null!==ua){oa=!0;var e=0,n=Pn;try{var t=ua;for(Pn=1;e<t.length;e++){var r=t[e];do{r=r(!0)}while(null!==r)}ua=null;ia=!1}catch(l){throw null!==ua&&(ua=ua.slice(e+1)),Ze(ln,fa),l}finally{Pn=n,oa=!1}}return null}var da=[],pa=0,ma=null,ha=0,ga=[],va=0,ya=null,ba=1,ka="";function wa(e,n){da[pa++]=ha;da[pa++]=ma;ma=e;ha=n}function Sa(e,n,t){ga[va++]=ba;ga[va++]=ka;ga[va++]=ya;ya=e;var r=ba;e=ka;var l=32-pn(r)-1;r&=~(1<<l);t+=1;var a=32-pn(n)+l;if(30<a){var u=l-l%5;a=(r&(1<<u)-1).toString(32);r>>=u;l-=u;ba=1<<32-pn(n)+l|t<<l|r;ka=a+e}else ba=1<<a|t<<l|r,ka=e}function xa(e){null!==e.return&&(wa(e,1),Sa(e,1,0))}function Ea(e){for(;e===ma;)ma=da[--pa],da[pa]=null,ha=da[--pa],da[pa]=null;for(;e===ya;)ya=ga[--va],ga[va]=null,ka=ga[--va],ga[va]=null,ba=ga[--va],ga[va]=null}var Ca=null,_a=null,Na=!1,za=null;function Pa(e,n){var t=uc(5,null,null,0);t.elementType="DELETED";t.stateNode=n;t.return=e;n=e.deletions;null===n?(e.deletions=[t],e.flags|=16):n.push(t)}function Ta(e,n){switch(e.tag){case 5:var t=e.type;n=1!==n.nodeType||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n;return null!==n?(e.stateNode=n,Ca=e,_a=Ll(n.firstChild),!0):!1;case 6:return n=""===e.pendingProps||3!==n.nodeType?null:n,null!==n?(e.stateNode=n,Ca=e,_a=null,!0):!1;case 13:return n=8!==n.nodeType?null:n,null!==n?(t=null!==ya?{id:ba,overflow:ka}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=uc(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,Ca=e,_a=null,!0):!1;default:return!1}}function La(e){return 0!==(e.mode&1)&&0===(e.flags&128)}function Ma(e){if(Na){var n=_a;if(n){var t=n;if(!Ta(e,n)){if(La(e))throw Error(a(418));n=Ll(t.nextSibling);var r=Ca;n&&Ta(e,n)?Pa(r,t):(e.flags=e.flags&-4097|2,Na=!1,Ca=e)}}else{if(La(e))throw Error(a(418));e.flags=e.flags&-4097|2;Na=!1;Ca=e}}}function Fa(e){for(e=e.return;null!==e&&5!==e.tag&&3!==e.tag&&13!==e.tag;)e=e.return;Ca=e}function Da(e){if(e!==Ca)return!1;if(!Na)return Fa(e),Na=!0,!1;var n;(n=3!==e.tag)&&!(n=5!==e.tag)&&(n=e.type,n="head"!==n&&"body"!==n&&!El(e.type,e.memoizedProps));if(n&&(n=_a)){if(La(e))throw Ra(),Error(a(418));for(;n;)Pa(e,n),n=Ll(n.nextSibling)}Fa(e);if(13===e.tag){e=e.memoizedState;e=null!==e?e.dehydrated:null;if(!e)throw Error(a(317));e:{e=e.nextSibling;for(n=0;e;){if(8===e.nodeType){var t=e.data;if("/$"===t){if(0===n){_a=Ll(e.nextSibling);break e}n--}else"$"!==t&&"$!"!==t&&"$?"!==t||n++}e=e.nextSibling}_a=null}}else _a=Ca?Ll(e.stateNode.nextSibling):null;return!0}function Ra(){for(var e=_a;e;)e=Ll(e.nextSibling)}function Oa(){_a=Ca=null;Na=!1}function Ia(e){null===za?za=[e]:za.push(e)}var Ua=x.ReactCurrentBatchConfig;function Va(e,n){if(e&&e.defaultProps){n=V({},n);e=e.defaultProps;for(var t in e)void 0===n[t]&&(n[t]=e[t]);return n}return n}var Aa=$l(null),Ba=null,Ha=null,Wa=null;function Qa(){Wa=Ha=Ba=null}function ja(e){var n=Aa.current;Kl(Aa);e._currentValue=n}function $a(e,n,t){for(;null!==e;){var r=e.alternate;(e.childLanes&n)!==n?(e.childLanes|=n,null!==r&&(r.childLanes|=n)):null!==r&&(r.childLanes&n)!==n&&(r.childLanes|=n);if(e===t)break;e=e.return}}function Ka(e,n){Ba=e;Wa=Ha=null;e=e.dependencies;null!==e&&null!==e.firstContext&&(0!==(e.lanes&n)&&(Hi=!0),e.firstContext=null)}function qa(e){var n=e._currentValue;if(Wa!==e)if(e={context:e,memoizedValue:n,next:null},null===Ha){if(null===Ba)throw Error(a(308));Ha=e;Ba.dependencies={lanes:0,firstContext:e}}else Ha=Ha.next=e;return n}var Ya=null;function Xa(e){null===Ya?Ya=[e]:Ya.push(e)}function Ga(e,n,t,r){var l=n.interleaved;null===l?(t.next=t,Xa(n)):(t.next=l.next,l.next=t);n.interleaved=t;return Za(e,r)}function Za(e,n){e.lanes|=n;var t=e.alternate;null!==t&&(t.lanes|=n);t=e;for(e=e.return;null!==e;)e.childLanes|=n,t=e.alternate,null!==t&&(t.childLanes|=n),t=e,e=e.return;return 3===t.tag?t.stateNode:null}var Ja=!1;function eu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function nu(e,n){e=e.updateQueue;n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function tu(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function ru(e,n,t){var r=e.updateQueue;if(null===r)return null;r=r.shared;if(0!==(es&2)){var l=r.pending;null===l?n.next=n:(n.next=l.next,l.next=n);r.pending=n;return Za(e,t)}l=r.interleaved;null===l?(n.next=n,Xa(r)):(n.next=l.next,l.next=n);r.interleaved=n;return Za(e,t)}function lu(e,n,t){n=n.updateQueue;if(null!==n&&(n=n.shared,0!==(t&4194240))){var r=n.lanes;r&=e.pendingLanes;t|=r;n.lanes=t;zn(e,t)}}function au(e,n){var t=e.updateQueue,r=e.alternate;if(null!==r&&(r=r.updateQueue,t===r)){var l=null,a=null;t=t.firstBaseUpdate;if(null!==t){do{var u={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};null===a?l=a=u:a=a.next=u;t=t.next}while(null!==t);null===a?l=a=n:a=a.next=n}else l=a=n;t={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:a,shared:r.shared,effects:r.effects};e.updateQueue=t;return}e=t.lastBaseUpdate;null===e?t.firstBaseUpdate=n:e.next=n;t.lastBaseUpdate=n}function uu(e,n,t,r){var l=e.updateQueue;Ja=!1;var a=l.firstBaseUpdate,u=l.lastBaseUpdate,i=l.shared.pending;if(null!==i){l.shared.pending=null;var o=i,s=o.next;o.next=null;null===u?a=s:u.next=s;u=o;var c=e.alternate;null!==c&&(c=c.updateQueue,i=c.lastBaseUpdate,i!==u&&(null===i?c.firstBaseUpdate=s:i.next=s,c.lastBaseUpdate=o))}if(null!==a){var f=l.baseState;u=0;c=s=o=null;i=a;do{var d=i.lane,p=i.eventTime;if((r&d)===d){null!==c&&(c=c.next={eventTime:p,lane:0,tag:i.tag,payload:i.payload,callback:i.callback,next:null});e:{var m=e,h=i;d=n;p=t;switch(h.tag){case 1:m=h.payload;if("function"===typeof m){f=m.call(p,f,d);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:m=h.payload;d="function"===typeof m?m.call(p,f,d):m;if(null===d||void 0===d)break e;f=V({},f,d);break e;case 2:Ja=!0}}null!==i.callback&&0!==i.lane&&(e.flags|=64,d=l.effects,null===d?l.effects=[i]:d.push(i))}else p={eventTime:p,lane:d,tag:i.tag,payload:i.payload,callback:i.callback,next:null},null===c?(s=c=p,o=f):c=c.next=p,u|=d;i=i.next;if(null===i)if(i=l.shared.pending,null===i)break;else d=i,i=d.next,d.next=null,l.lastBaseUpdate=d,l.shared.pending=null}while(1);null===c&&(o=f);l.baseState=o;l.firstBaseUpdate=s;l.lastBaseUpdate=c;n=l.shared.interleaved;if(null!==n){l=n;do{u|=l.lane,l=l.next}while(l!==n)}else null===a&&(l.shared.lanes=0);os|=u;e.lanes=u;e.memoizedState=f}}function iu(e,n,t){e=n.effects;n.effects=null;if(null!==e)for(n=0;n<e.length;n++){var r=e[n],l=r.callback;if(null!==l){r.callback=null;r=t;if("function"!==typeof l)throw Error(a(191,l));l.call(r)}}}var ou=(new r.Component).refs;function su(e,n,t,r){n=e.memoizedState;t=t(r,n);t=null===t||void 0===t?n:V({},n,t);e.memoizedState=t;0===e.lanes&&(e.updateQueue.baseState=t)}var cu={isMounted:function(e){return(e=e._reactInternals)?$e(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=_s(),l=Ns(e),a=tu(r,l);a.payload=n;void 0!==t&&null!==t&&(a.callback=t);n=ru(e,a,l);null!==n&&(zs(n,e,l,r),lu(n,e,l))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=_s(),l=Ns(e),a=tu(r,l);a.tag=1;a.payload=n;void 0!==t&&null!==t&&(a.callback=t);n=ru(e,a,l);null!==n&&(zs(n,e,l,r),lu(n,e,l))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=_s(),r=Ns(e),l=tu(t,r);l.tag=2;void 0!==n&&null!==n&&(l.callback=n);n=ru(e,l,r);null!==n&&(zs(n,e,r,t),lu(n,e,r))}};function fu(e,n,t,r,l,a,u){e=e.stateNode;return"function"===typeof e.shouldComponentUpdate?e.shouldComponentUpdate(r,a,u):n.prototype&&n.prototype.isPureReactComponent?!zr(t,r)||!zr(l,a):!0}function du(e,n,t){var r=!1,l=Yl;var a=n.contextType;"object"===typeof a&&null!==a?a=qa(a):(l=ea(n)?Zl:Xl.current,r=n.contextTypes,a=(r=null!==r&&void 0!==r)?Jl(e,l):Yl);n=new n(t,a);e.memoizedState=null!==n.state&&void 0!==n.state?n.state:null;n.updater=cu;e.stateNode=n;n._reactInternals=e;r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=a);return n}function pu(e,n,t,r){e=n.state;"function"===typeof n.componentWillReceiveProps&&n.componentWillReceiveProps(t,r);"function"===typeof n.UNSAFE_componentWillReceiveProps&&n.UNSAFE_componentWillReceiveProps(t,r);n.state!==e&&cu.enqueueReplaceState(n,n.state,null)}function mu(e,n,t,r){var l=e.stateNode;l.props=t;l.state=e.memoizedState;l.refs=ou;eu(e);var a=n.contextType;"object"===typeof a&&null!==a?l.context=qa(a):(a=ea(n)?Zl:Xl.current,l.context=Jl(e,a));l.state=e.memoizedState;a=n.getDerivedStateFromProps;"function"===typeof a&&(su(e,n,a,t),l.state=e.memoizedState);"function"===typeof n.getDerivedStateFromProps||"function"===typeof l.getSnapshotBeforeUpdate||"function"!==typeof l.UNSAFE_componentWillMount&&"function"!==typeof l.componentWillMount||(n=l.state,"function"===typeof l.componentWillMount&&l.componentWillMount(),"function"===typeof l.UNSAFE_componentWillMount&&l.UNSAFE_componentWillMount(),n!==l.state&&cu.enqueueReplaceState(l,l.state,null),uu(e,t,l,r),l.state=e.memoizedState);"function"===typeof l.componentDidMount&&(e.flags|=4194308)}function hu(e,n,t){e=t.ref;if(null!==e&&"function"!==typeof e&&"object"!==typeof e){if(t._owner){t=t._owner;if(t){if(1!==t.tag)throw Error(a(309));var r=t.stateNode}if(!r)throw Error(a(147,e));var l=r,u=""+e;if(null!==n&&null!==n.ref&&"function"===typeof n.ref&&n.ref._stringRef===u)return n.ref;n=function(e){var n=l.refs;n===ou&&(n=l.refs={});null===e?delete n[u]:n[u]=e};n._stringRef=u;return n}if("string"!==typeof e)throw Error(a(284));if(!t._owner)throw Error(a(290,e))}return e}function gu(e,n){e=Object.prototype.toString.call(n);throw Error(a(31,"[object Object]"===e?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function vu(e){var n=e._init;return n(e._payload)}function yu(e){function n(n,t){if(e){var r=n.deletions;null===r?(n.deletions=[t],n.flags|=16):r.push(t)}}function t(t,r){if(!e)return null;for(;null!==r;)n(t,r),r=r.sibling;return null}function r(e,n){for(e=new Map;null!==n;)null!==n.key?e.set(n.key,n):e.set(n.index,n),n=n.sibling;return e}function l(e,n){e=sc(e,n);e.index=0;e.sibling=null;return e}function u(n,t,r){n.index=r;if(!e)return n.flags|=1048576,t;r=n.alternate;if(null!==r)return r=r.index,r<t?(n.flags|=2,t):r;n.flags|=2;return t}function i(n){e&&null===n.alternate&&(n.flags|=2);return n}function o(e,n,t,r){if(null===n||6!==n.tag)return n=pc(t,e.mode,r),n.return=e,n;n=l(n,t);n.return=e;return n}function s(e,n,t,r){var a=t.type;if(a===_)return f(e,n,t.props.children,r,t.key);if(null!==n&&(n.elementType===a||"object"===typeof a&&null!==a&&a.$$typeof===R&&vu(a)===n.type))return r=l(n,t.props),r.ref=hu(e,n,t),r.return=e,r;r=cc(t.type,t.key,t.props,null,e.mode,r);r.ref=hu(e,n,t);r.return=e;return r}function c(e,n,t,r){if(null===n||4!==n.tag||n.stateNode.containerInfo!==t.containerInfo||n.stateNode.implementation!==t.implementation)return n=mc(t,e.mode,r),n.return=e,n;n=l(n,t.children||[]);n.return=e;return n}function f(e,n,t,r,a){if(null===n||7!==n.tag)return n=fc(t,e.mode,r,a),n.return=e,n;n=l(n,t);n.return=e;return n}function d(e,n,t){if("string"===typeof n&&""!==n||"number"===typeof n)return n=pc(""+n,e.mode,t),n.return=e,n;if("object"===typeof n&&null!==n){switch(n.$$typeof){case E:return t=cc(n.type,n.key,n.props,null,e.mode,t),t.ref=hu(e,null,n),t.return=e,t;case C:return n=mc(n,e.mode,t),n.return=e,n;case R:var r=n._init;return d(e,r(n._payload),t)}if(ae(n)||U(n))return n=fc(n,e.mode,t,null),n.return=e,n;gu(e,n)}return null}function p(e,n,t,r){var l=null!==n?n.key:null;if("string"===typeof t&&""!==t||"number"===typeof t)return null!==l?null:o(e,n,""+t,r);if("object"===typeof t&&null!==t){switch(t.$$typeof){case E:return t.key===l?s(e,n,t,r):null;case C:return t.key===l?c(e,n,t,r):null;case R:return l=t._init,p(e,n,l(t._payload),r)}if(ae(t)||U(t))return null!==l?null:f(e,n,t,r,null);gu(e,t)}return null}function m(e,n,t,r,l){if("string"===typeof r&&""!==r||"number"===typeof r)return e=e.get(t)||null,o(n,e,""+r,l);if("object"===typeof r&&null!==r){switch(r.$$typeof){case E:return e=e.get(null===r.key?t:r.key)||null,s(n,e,r,l);case C:return e=e.get(null===r.key?t:r.key)||null,c(n,e,r,l);case R:var a=r._init;return m(e,n,t,a(r._payload),l)}if(ae(r)||U(r))return e=e.get(t)||null,f(n,e,r,l,null);gu(n,r)}return null}function h(l,a,i,o){for(var s=null,c=null,f=a,h=a=0,g=null;null!==f&&h<i.length;h++){f.index>h?(g=f,f=null):g=f.sibling;var v=p(l,f,i[h],o);if(null===v){null===f&&(f=g);break}e&&f&&null===v.alternate&&n(l,f);a=u(v,a,h);null===c?s=v:c.sibling=v;c=v;f=g}if(h===i.length)return t(l,f),Na&&wa(l,h),s;if(null===f){for(;h<i.length;h++)f=d(l,i[h],o),null!==f&&(a=u(f,a,h),null===c?s=f:c.sibling=f,c=f);Na&&wa(l,h);return s}for(f=r(l,f);h<i.length;h++)g=m(f,l,h,i[h],o),null!==g&&(e&&null!==g.alternate&&f.delete(null===g.key?h:g.key),a=u(g,a,h),null===c?s=g:c.sibling=g,c=g);e&&f.forEach((function(e){return n(l,e)}));Na&&wa(l,h);return s}function g(l,i,o,s){var c=U(o);if("function"!==typeof c)throw Error(a(150));o=c.call(o);if(null==o)throw Error(a(151));for(var f=c=null,h=i,g=i=0,v=null,y=o.next();null!==h&&!y.done;g++,y=o.next()){h.index>g?(v=h,h=null):v=h.sibling;var b=p(l,h,y.value,s);if(null===b){null===h&&(h=v);break}e&&h&&null===b.alternate&&n(l,h);i=u(b,i,g);null===f?c=b:f.sibling=b;f=b;h=v}if(y.done)return t(l,h),Na&&wa(l,g),c;if(null===h){for(;!y.done;g++,y=o.next())y=d(l,y.value,s),null!==y&&(i=u(y,i,g),null===f?c=y:f.sibling=y,f=y);Na&&wa(l,g);return c}for(h=r(l,h);!y.done;g++,y=o.next())y=m(h,l,g,y.value,s),null!==y&&(e&&null!==y.alternate&&h.delete(null===y.key?g:y.key),i=u(y,i,g),null===f?c=y:f.sibling=y,f=y);e&&h.forEach((function(e){return n(l,e)}));Na&&wa(l,g);return c}function v(e,r,a,u){"object"===typeof a&&null!==a&&a.type===_&&null===a.key&&(a=a.props.children);if("object"===typeof a&&null!==a){switch(a.$$typeof){case E:e:{for(var o=a.key,s=r;null!==s;){if(s.key===o){o=a.type;if(o===_){if(7===s.tag){t(e,s.sibling);r=l(s,a.props.children);r.return=e;e=r;break e}}else if(s.elementType===o||"object"===typeof o&&null!==o&&o.$$typeof===R&&vu(o)===s.type){t(e,s.sibling);r=l(s,a.props);r.ref=hu(e,s,a);r.return=e;e=r;break e}t(e,s);break}else n(e,s);s=s.sibling}a.type===_?(r=fc(a.props.children,e.mode,u,a.key),r.return=e,e=r):(u=cc(a.type,a.key,a.props,null,e.mode,u),u.ref=hu(e,r,a),u.return=e,e=u)}return i(e);case C:e:{for(s=a.key;null!==r;){if(r.key===s)if(4===r.tag&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){t(e,r.sibling);r=l(r,a.children||[]);r.return=e;e=r;break e}else{t(e,r);break}else n(e,r);r=r.sibling}r=mc(a,e.mode,u);r.return=e;e=r}return i(e);case R:return s=a._init,v(e,r,s(a._payload),u)}if(ae(a))return h(e,r,a,u);if(U(a))return g(e,r,a,u);gu(e,a)}return"string"===typeof a&&""!==a||"number"===typeof a?(a=""+a,null!==r&&6===r.tag?(t(e,r.sibling),r=l(r,a),r.return=e,e=r):(t(e,r),r=pc(a,e.mode,u),r.return=e,e=r),i(e)):t(e,r)}return v}var bu=yu(!0),ku=yu(!1),wu={},Su=$l(wu),xu=$l(wu),Eu=$l(wu);function Cu(e){if(e===wu)throw Error(a(174));return e}function _u(e,n){ql(Eu,n);ql(xu,e);ql(Su,wu);e=n.nodeType;switch(e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:de(null,"");break;default:e=8===e?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=de(n,e)}Kl(Su);ql(Su,n)}function Nu(){Kl(Su);Kl(xu);Kl(Eu)}function zu(e){Cu(Eu.current);var n=Cu(Su.current);var t=de(n,e.type);n!==t&&(ql(xu,e),ql(Su,t))}function Pu(e){xu.current===e&&(Kl(Su),Kl(xu))}var Tu=$l(0);function Lu(e){for(var n=e;null!==n;){if(13===n.tag){var t=n.memoizedState;if(null!==t&&(t=t.dehydrated,null===t||"$?"===t.data||"$!"===t.data))return n}else if(19===n.tag&&void 0!==n.memoizedProps.revealOrder){if(0!==(n.flags&128))return n}else if(null!==n.child){n.child.return=n;n=n.child;continue}if(n===e)break;for(;null===n.sibling;){if(null===n.return||n.return===e)return null;n=n.return}n.sibling.return=n.return;n=n.sibling}return null}var Mu=[];function Fu(){for(var e=0;e<Mu.length;e++)Mu[e]._workInProgressVersionPrimary=null;Mu.length=0}var Du=x.ReactCurrentDispatcher,Ru=x.ReactCurrentBatchConfig,Ou=0,Iu=null,Uu=null,Vu=null,Au=!1,Bu=!1,Hu=0,Wu=0;function Qu(){throw Error(a(321))}function ju(e,n){if(null===n)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Nr(e[t],n[t]))return!1;return!0}function $u(e,n,t,r,l,u){Ou=u;Iu=n;n.memoizedState=null;n.updateQueue=null;n.lanes=0;Du.current=null===e||null===e.memoizedState?Pi:Ti;e=t(r,l);if(Bu){u=0;do{Bu=!1;Hu=0;if(25<=u)throw Error(a(301));u+=1;Vu=Uu=null;n.updateQueue=null;Du.current=Li;e=t(r,l)}while(Bu)}Du.current=zi;n=null!==Uu&&null!==Uu.next;Ou=0;Vu=Uu=Iu=null;Au=!1;if(n)throw Error(a(300));return e}function Ku(){var e=0!==Hu;Hu=0;return e}function qu(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};null===Vu?Iu.memoizedState=Vu=e:Vu=Vu.next=e;return Vu}function Yu(){if(null===Uu){var e=Iu.alternate;e=null!==e?e.memoizedState:null}else e=Uu.next;var n=null===Vu?Iu.memoizedState:Vu.next;if(null!==n)Vu=n,Uu=e;else{if(null===e)throw Error(a(310));Uu=e;e={memoizedState:Uu.memoizedState,baseState:Uu.baseState,baseQueue:Uu.baseQueue,queue:Uu.queue,next:null};null===Vu?Iu.memoizedState=Vu=e:Vu=Vu.next=e}return Vu}function Xu(e,n){return"function"===typeof n?n(e):n}function Gu(e){var n=Yu(),t=n.queue;if(null===t)throw Error(a(311));t.lastRenderedReducer=e;var r=Uu,l=r.baseQueue,u=t.pending;if(null!==u){if(null!==l){var i=l.next;l.next=u.next;u.next=i}r.baseQueue=l=u;t.pending=null}if(null!==l){u=l.next;r=r.baseState;var o=i=null,s=null,c=u;do{var f=c.lane;if((Ou&f)===f)null!==s&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var d={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};null===s?(o=s=d,i=r):s=s.next=d;Iu.lanes|=f;os|=f}c=c.next}while(null!==c&&c!==u);null===s?i=r:s.next=o;Nr(r,n.memoizedState)||(Hi=!0);n.memoizedState=r;n.baseState=i;n.baseQueue=s;t.lastRenderedState=r}e=t.interleaved;if(null!==e){l=e;do{u=l.lane,Iu.lanes|=u,os|=u,l=l.next}while(l!==e)}else null===l&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Zu(e){var n=Yu(),t=n.queue;if(null===t)throw Error(a(311));t.lastRenderedReducer=e;var r=t.dispatch,l=t.pending,u=n.memoizedState;if(null!==l){t.pending=null;var i=l=l.next;do{u=e(u,i.action),i=i.next}while(i!==l);Nr(u,n.memoizedState)||(Hi=!0);n.memoizedState=u;null===n.baseQueue&&(n.baseState=u);t.lastRenderedState=u}return[u,r]}function Ju(){}function ei(e,n){var t=Iu,r=Yu(),l=n(),u=!Nr(r.memoizedState,l);u&&(r.memoizedState=l,Hi=!0);r=r.queue;di(ri.bind(null,t,r,e),[e]);if(r.getSnapshot!==n||u||null!==Vu&&Vu.memoizedState.tag&1){t.flags|=2048;ii(9,ti.bind(null,t,r,l,n),void 0,null);if(null===ns)throw Error(a(349));0!==(Ou&30)||ni(t,n,l)}return l}function ni(e,n,t){e.flags|=16384;e={getSnapshot:n,value:t};n=Iu.updateQueue;null===n?(n={lastEffect:null,stores:null},Iu.updateQueue=n,n.stores=[e]):(t=n.stores,null===t?n.stores=[e]:t.push(e))}function ti(e,n,t,r){n.value=t;n.getSnapshot=r;li(n)&&ai(e)}function ri(e,n,t){return t((function(){li(n)&&ai(e)}))}function li(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Nr(e,t)}catch(r){return!0}}function ai(e){var n=Za(e,1);null!==n&&zs(n,e,1,-1)}function ui(e){var n=qu();"function"===typeof e&&(e=e());n.memoizedState=n.baseState=e;e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xu,lastRenderedState:e};n.queue=e;e=e.dispatch=Ei.bind(null,Iu,e);return[n.memoizedState,e]}function ii(e,n,t,r){e={tag:e,create:n,destroy:t,deps:r,next:null};n=Iu.updateQueue;null===n?(n={lastEffect:null,stores:null},Iu.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,null===t?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e));return e}function oi(){return Yu().memoizedState}function si(e,n,t,r){var l=qu();Iu.flags|=e;l.memoizedState=ii(1|n,t,void 0,void 0===r?null:r)}function ci(e,n,t,r){var l=Yu();r=void 0===r?null:r;var a=void 0;if(null!==Uu){var u=Uu.memoizedState;a=u.destroy;if(null!==r&&ju(r,u.deps)){l.memoizedState=ii(n,t,a,r);return}}Iu.flags|=e;l.memoizedState=ii(1|n,t,a,r)}function fi(e,n){return si(8390656,8,e,n)}function di(e,n){return ci(2048,8,e,n)}function pi(e,n){return ci(4,2,e,n)}function mi(e,n){return ci(4,4,e,n)}function hi(e,n){if("function"===typeof n)return e=e(),n(e),function(){n(null)};if(null!==n&&void 0!==n)return e=e(),n.current=e,function(){n.current=null}}function gi(e,n,t){t=null!==t&&void 0!==t?t.concat([e]):null;return ci(4,4,hi.bind(null,n,e),t)}function vi(){}function yi(e,n){var t=Yu();n=void 0===n?null:n;var r=t.memoizedState;if(null!==r&&null!==n&&ju(n,r[1]))return r[0];t.memoizedState=[e,n];return e}function bi(e,n){var t=Yu();n=void 0===n?null:n;var r=t.memoizedState;if(null!==r&&null!==n&&ju(n,r[1]))return r[0];e=e();t.memoizedState=[e,n];return e}function ki(e,n,t){if(0===(Ou&21))return e.baseState&&(e.baseState=!1,Hi=!0),e.memoizedState=t;Nr(t,n)||(t=En(),Iu.lanes|=t,os|=t,e.baseState=!0);return n}function wi(e,n){var t=Pn;Pn=0!==t&&4>t?t:4;e(!0);var r=Ru.transition;Ru.transition={};try{e(!1),n()}finally{Pn=t,Ru.transition=r}}function Si(){return Yu().memoizedState}function xi(e,n,t){var r=Ns(e);t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ci(e))_i(n,t);else if(t=Ga(e,n,t,r),null!==t){var l=_s();zs(t,e,r,l);Ni(t,n,r)}}function Ei(e,n,t){var r=Ns(e),l={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ci(e))_i(n,l);else{var a=e.alternate;if(0===e.lanes&&(null===a||0===a.lanes)&&(a=n.lastRenderedReducer,null!==a))try{var u=n.lastRenderedState,i=a(u,t);l.hasEagerState=!0;l.eagerState=i;if(Nr(i,u)){var o=n.interleaved;null===o?(l.next=l,Xa(n)):(l.next=o.next,o.next=l);n.interleaved=l;return}}catch(s){}finally{}t=Ga(e,n,l,r);null!==t&&(l=_s(),zs(t,e,r,l),Ni(t,n,r))}}function Ci(e){var n=e.alternate;return e===Iu||null!==n&&n===Iu}function _i(e,n){Bu=Au=!0;var t=e.pending;null===t?n.next=n:(n.next=t.next,t.next=n);e.pending=n}function Ni(e,n,t){if(0!==(t&4194240)){var r=n.lanes;r&=e.pendingLanes;t|=r;n.lanes=t;zn(e,t)}}var zi={readContext:qa,useCallback:Qu,useContext:Qu,useEffect:Qu,useImperativeHandle:Qu,useInsertionEffect:Qu,useLayoutEffect:Qu,useMemo:Qu,useReducer:Qu,useRef:Qu,useState:Qu,useDebugValue:Qu,useDeferredValue:Qu,useTransition:Qu,useMutableSource:Qu,useSyncExternalStore:Qu,useId:Qu,unstable_isNewReconciler:!1},Pi={readContext:qa,useCallback:function(e,n){qu().memoizedState=[e,void 0===n?null:n];return e},useContext:qa,useEffect:fi,useImperativeHandle:function(e,n,t){t=null!==t&&void 0!==t?t.concat([e]):null;return si(4194308,4,hi.bind(null,n,e),t)},useLayoutEffect:function(e,n){return si(4194308,4,e,n)},useInsertionEffect:function(e,n){return si(4,2,e,n)},useMemo:function(e,n){var t=qu();n=void 0===n?null:n;e=e();t.memoizedState=[e,n];return e},useReducer:function(e,n,t){var r=qu();n=void 0!==t?t(n):n;r.memoizedState=r.baseState=n;e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n};r.queue=e;e=e.dispatch=xi.bind(null,Iu,e);return[r.memoizedState,e]},useRef:function(e){var n=qu();e={current:e};return n.memoizedState=e},useState:ui,useDebugValue:vi,useDeferredValue:function(e){return qu().memoizedState=e},useTransition:function(){var e=ui(!1),n=e[0];e=wi.bind(null,e[1]);qu().memoizedState=e;return[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=Iu,l=qu();if(Na){if(void 0===t)throw Error(a(407));t=t()}else{t=n();if(null===ns)throw Error(a(349));0!==(Ou&30)||ni(r,n,t)}l.memoizedState=t;var u={value:t,getSnapshot:n};l.queue=u;fi(ri.bind(null,r,u,e),[e]);r.flags|=2048;ii(9,ti.bind(null,r,u,t,n),void 0,null);return t},useId:function(){var e=qu(),n=ns.identifierPrefix;if(Na){var t=ka;var r=ba;t=(r&~(1<<32-pn(r)-1)).toString(32)+t;n=":"+n+"R"+t;t=Hu++;0<t&&(n+="H"+t.toString(32));n+=":"}else t=Wu++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Ti={readContext:qa,useCallback:yi,useContext:qa,useEffect:di,useImperativeHandle:gi,useInsertionEffect:pi,useLayoutEffect:mi,useMemo:bi,useReducer:Gu,useRef:oi,useState:function(){return Gu(Xu)},useDebugValue:vi,useDeferredValue:function(e){var n=Yu();return ki(n,Uu.memoizedState,e)},useTransition:function(){var e=Gu(Xu)[0],n=Yu().memoizedState;return[e,n]},useMutableSource:Ju,useSyncExternalStore:ei,useId:Si,unstable_isNewReconciler:!1},Li={readContext:qa,useCallback:yi,useContext:qa,useEffect:di,useImperativeHandle:gi,useInsertionEffect:pi,useLayoutEffect:mi,useMemo:bi,useReducer:Zu,useRef:oi,useState:function(){return Zu(Xu)},useDebugValue:vi,useDeferredValue:function(e){var n=Yu();return null===Uu?n.memoizedState=e:ki(n,Uu.memoizedState,e)},useTransition:function(){var e=Zu(Xu)[0],n=Yu().memoizedState;return[e,n]},useMutableSource:Ju,useSyncExternalStore:ei,useId:Si,unstable_isNewReconciler:!1};function Mi(e,n){try{var t="",r=n;do{t+=Q(r),r=r.return}while(r);var l=t}catch(a){l="\nError generating stack: "+a.message+"\n"+a.stack}return{value:e,source:n,stack:l,digest:null}}function Fi(e,n,t){return{value:e,source:null,stack:null!=t?t:null,digest:null!=n?n:null}}function Di(e,n){try{console.error(n.value)}catch(t){setTimeout((function(){throw t}))}}var Ri="function"===typeof WeakMap?WeakMap:Map;function Oi(e,n,t){t=tu(-1,t);t.tag=3;t.payload={element:null};var r=n.value;t.callback=function(){gs||(gs=!0,vs=r);Di(e,n)};return t}function Ii(e,n,t){t=tu(-1,t);t.tag=3;var r=e.type.getDerivedStateFromError;if("function"===typeof r){var l=n.value;t.payload=function(){return r(l)};t.callback=function(){Di(e,n)}}var a=e.stateNode;null!==a&&"function"===typeof a.componentDidCatch&&(t.callback=function(){Di(e,n);"function"!==typeof r&&(null===ys?ys=new Set([this]):ys.add(this));var t=n.stack;this.componentDidCatch(n.value,{componentStack:null!==t?t:""})});return t}function Ui(e,n,t){var r=e.pingCache;if(null===r){r=e.pingCache=new Ri;var l=new Set;r.set(n,l)}else l=r.get(n),void 0===l&&(l=new Set,r.set(n,l));l.has(t)||(l.add(t),e=Js.bind(null,e,n,t),n.then(e,e))}function Vi(e){do{var n;if(n=13===e.tag)n=e.memoizedState,n=null!==n?null!==n.dehydrated?!0:!1:!0;if(n)return e;e=e.return}while(null!==e);return null}function Ai(e,n,t,r,l){if(0===(e.mode&1))return e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,1===t.tag&&(null===t.alternate?t.tag=17:(n=tu(-1,1),n.tag=2,ru(t,n,1))),t.lanes|=1),e;e.flags|=65536;e.lanes=l;return e}var Bi=x.ReactCurrentOwner,Hi=!1;function Wi(e,n,t,r){n.child=null===e?ku(n,null,t,r):bu(n,e.child,t,r)}function Qi(e,n,t,r,l){t=t.render;var a=n.ref;Ka(n,l);r=$u(e,n,t,r,a,l);t=Ku();if(null!==e&&!Hi)return n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,co(e,n,l);Na&&t&&xa(n);n.flags|=1;Wi(e,n,r,l);return n.child}function ji(e,n,t,r,l){if(null===e){var a=t.type;if("function"===typeof a&&!ic(a)&&void 0===a.defaultProps&&null===t.compare&&void 0===t.defaultProps)return n.tag=15,n.type=a,$i(e,n,a,r,l);e=cc(t.type,null,r,n,n.mode,l);e.ref=n.ref;e.return=n;return n.child=e}a=e.child;if(0===(e.lanes&l)){var u=a.memoizedProps;t=t.compare;t=null!==t?t:zr;if(t(u,r)&&e.ref===n.ref)return co(e,n,l)}n.flags|=1;e=sc(a,r);e.ref=n.ref;e.return=n;return n.child=e}function $i(e,n,t,r,l){if(null!==e){var a=e.memoizedProps;if(zr(a,r)&&e.ref===n.ref)if(Hi=!1,n.pendingProps=r=a,0!==(e.lanes&l))0!==(e.flags&131072)&&(Hi=!0);else return n.lanes=e.lanes,co(e,n,l)}return Yi(e,n,t,r,l)}function Ki(e,n,t){var r=n.pendingProps,l=r.children,a=null!==e?e.memoizedState:null;if("hidden"===r.mode)if(0===(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},ql(as,ls),ls|=t;else{if(0===(t&1073741824))return e=null!==a?a.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,ql(as,ls),ls|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null};r=null!==a?a.baseLanes:t;ql(as,ls);ls|=r}else null!==a?(r=a.baseLanes|t,n.memoizedState=null):r=t,ql(as,ls),ls|=r;Wi(e,n,l,t);return n.child}function qi(e,n){var t=n.ref;if(null===e&&null!==t||null!==e&&e.ref!==t)n.flags|=512,n.flags|=2097152}function Yi(e,n,t,r,l){var a=ea(t)?Zl:Xl.current;a=Jl(n,a);Ka(n,l);t=$u(e,n,t,r,a,l);r=Ku();if(null!==e&&!Hi)return n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,co(e,n,l);Na&&r&&xa(n);n.flags|=1;Wi(e,n,t,l);return n.child}function Xi(e,n,t,r,l){if(ea(t)){var a=!0;la(n)}else a=!1;Ka(n,l);if(null===n.stateNode)so(e,n),du(n,t,r),mu(n,t,r,l),r=!0;else if(null===e){var u=n.stateNode,i=n.memoizedProps;u.props=i;var o=u.context,s=t.contextType;"object"===typeof s&&null!==s?s=qa(s):(s=ea(t)?Zl:Xl.current,s=Jl(n,s));var c=t.getDerivedStateFromProps,f="function"===typeof c||"function"===typeof u.getSnapshotBeforeUpdate;f||"function"!==typeof u.UNSAFE_componentWillReceiveProps&&"function"!==typeof u.componentWillReceiveProps||(i!==r||o!==s)&&pu(n,u,r,s);Ja=!1;var d=n.memoizedState;u.state=d;uu(n,r,u,l);o=n.memoizedState;i!==r||d!==o||Gl.current||Ja?("function"===typeof c&&(su(n,t,c,r),o=n.memoizedState),(i=Ja||fu(n,t,i,r,d,o,s))?(f||"function"!==typeof u.UNSAFE_componentWillMount&&"function"!==typeof u.componentWillMount||("function"===typeof u.componentWillMount&&u.componentWillMount(),"function"===typeof u.UNSAFE_componentWillMount&&u.UNSAFE_componentWillMount()),"function"===typeof u.componentDidMount&&(n.flags|=4194308)):("function"===typeof u.componentDidMount&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=o),u.props=r,u.state=o,u.context=s,r=i):("function"===typeof u.componentDidMount&&(n.flags|=4194308),r=!1)}else{u=n.stateNode;nu(e,n);i=n.memoizedProps;s=n.type===n.elementType?i:Va(n.type,i);u.props=s;f=n.pendingProps;d=u.context;o=t.contextType;"object"===typeof o&&null!==o?o=qa(o):(o=ea(t)?Zl:Xl.current,o=Jl(n,o));var p=t.getDerivedStateFromProps;(c="function"===typeof p||"function"===typeof u.getSnapshotBeforeUpdate)||"function"!==typeof u.UNSAFE_componentWillReceiveProps&&"function"!==typeof u.componentWillReceiveProps||(i!==f||d!==o)&&pu(n,u,r,o);Ja=!1;d=n.memoizedState;u.state=d;uu(n,r,u,l);var m=n.memoizedState;i!==f||d!==m||Gl.current||Ja?("function"===typeof p&&(su(n,t,p,r),m=n.memoizedState),(s=Ja||fu(n,t,s,r,d,m,o)||!1)?(c||"function"!==typeof u.UNSAFE_componentWillUpdate&&"function"!==typeof u.componentWillUpdate||("function"===typeof u.componentWillUpdate&&u.componentWillUpdate(r,m,o),"function"===typeof u.UNSAFE_componentWillUpdate&&u.UNSAFE_componentWillUpdate(r,m,o)),"function"===typeof u.componentDidUpdate&&(n.flags|=4),"function"===typeof u.getSnapshotBeforeUpdate&&(n.flags|=1024)):("function"!==typeof u.componentDidUpdate||i===e.memoizedProps&&d===e.memoizedState||(n.flags|=4),"function"!==typeof u.getSnapshotBeforeUpdate||i===e.memoizedProps&&d===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=m),u.props=r,u.state=m,u.context=o,r=s):("function"!==typeof u.componentDidUpdate||i===e.memoizedProps&&d===e.memoizedState||(n.flags|=4),"function"!==typeof u.getSnapshotBeforeUpdate||i===e.memoizedProps&&d===e.memoizedState||(n.flags|=1024),r=!1)}return Gi(e,n,t,r,a,l)}function Gi(e,n,t,r,l,a){qi(e,n);var u=0!==(n.flags&128);if(!r&&!u)return l&&aa(n,t,!1),co(e,n,a);r=n.stateNode;Bi.current=n;var i=u&&"function"!==typeof t.getDerivedStateFromError?null:r.render();n.flags|=1;null!==e&&u?(n.child=bu(n,e.child,null,a),n.child=bu(n,null,i,a)):Wi(e,n,i,a);n.memoizedState=r.state;l&&aa(n,t,!0);return n.child}function Zi(e){var n=e.stateNode;n.pendingContext?ta(e,n.pendingContext,n.pendingContext!==n.context):n.context&&ta(e,n.context,!1);_u(e,n.containerInfo)}function Ji(e,n,t,r,l){Oa();Ia(l);n.flags|=256;Wi(e,n,t,r);return n.child}var eo={dehydrated:null,treeContext:null,retryLane:0};function no(e){return{baseLanes:e,cachePool:null,transitions:null}}function to(e,n,t){var r=n.pendingProps,l=Tu.current,a=!1,u=0!==(n.flags&128),i;(i=u)||(i=null!==e&&null===e.memoizedState?!1:0!==(l&2));if(i)a=!0,n.flags&=-129;else if(null===e||null!==e.memoizedState)l|=1;ql(Tu,l&1);if(null===e){Ma(n);e=n.memoizedState;if(null!==e&&(e=e.dehydrated,null!==e))return 0===(n.mode&1)?n.lanes=1:"$!"===e.data?n.lanes=8:n.lanes=1073741824,null;u=r.children;e=r.fallback;return a?(r=n.mode,a=n.child,u={mode:"hidden",children:u},0===(r&1)&&null!==a?(a.childLanes=0,a.pendingProps=u):a=dc(u,r,0,null),e=fc(e,r,t,null),a.return=n,e.return=n,a.sibling=e,n.child=a,n.child.memoizedState=no(t),n.memoizedState=eo,e):ro(n,u)}l=e.memoizedState;if(null!==l&&(i=l.dehydrated,null!==i))return ao(e,n,u,r,i,l,t);if(a){a=r.fallback;u=n.mode;l=e.child;i=l.sibling;var o={mode:"hidden",children:r.children};0===(u&1)&&n.child!==l?(r=n.child,r.childLanes=0,r.pendingProps=o,n.deletions=null):(r=sc(l,o),r.subtreeFlags=l.subtreeFlags&14680064);null!==i?a=sc(i,a):(a=fc(a,u,t,null),a.flags|=2);a.return=n;r.return=n;r.sibling=a;n.child=r;r=a;a=n.child;u=e.child.memoizedState;u=null===u?no(t):{baseLanes:u.baseLanes|t,cachePool:null,transitions:u.transitions};a.memoizedState=u;a.childLanes=e.childLanes&~t;n.memoizedState=eo;return r}a=e.child;e=a.sibling;r=sc(a,{mode:"visible",children:r.children});0===(n.mode&1)&&(r.lanes=t);r.return=n;r.sibling=null;null!==e&&(t=n.deletions,null===t?(n.deletions=[e],n.flags|=16):t.push(e));n.child=r;n.memoizedState=null;return r}function ro(e,n){n=dc({mode:"visible",children:n},e.mode,0,null);n.return=e;return e.child=n}function lo(e,n,t,r){null!==r&&Ia(r);bu(n,e.child,null,t);e=ro(n,n.pendingProps.children);e.flags|=2;n.memoizedState=null;return e}function ao(e,n,t,r,l,u,i){if(t){if(n.flags&256)return n.flags&=-257,r=Fi(Error(a(422))),lo(e,n,i,r);if(null!==n.memoizedState)return n.child=e.child,n.flags|=128,null;u=r.fallback;l=n.mode;r=dc({mode:"visible",children:r.children},l,0,null);u=fc(u,l,i,null);u.flags|=2;r.return=n;u.return=n;r.sibling=u;n.child=r;0!==(n.mode&1)&&bu(n,e.child,null,i);n.child.memoizedState=no(i);n.memoizedState=eo;return u}if(0===(n.mode&1))return lo(e,n,i,null);if("$!"===l.data){r=l.nextSibling&&l.nextSibling.dataset;if(r)var o=r.dgst;r=o;u=Error(a(419));r=Fi(u,r,void 0);return lo(e,n,i,r)}o=0!==(i&e.childLanes);if(Hi||o){r=ns;if(null!==r){switch(i&-i){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=0!==(l&(r.suspendedLanes|i))?0:l;0!==l&&l!==u.retryLane&&(u.retryLane=l,Za(e,l),zs(r,e,l,-1))}Hs();r=Fi(Error(a(421)));return lo(e,n,i,r)}if("$?"===l.data)return n.flags|=128,n.child=e.child,n=nc.bind(null,e),l._reactRetry=n,null;e=u.treeContext;_a=Ll(l.nextSibling);Ca=n;Na=!0;za=null;null!==e&&(ga[va++]=ba,ga[va++]=ka,ga[va++]=ya,ba=e.id,ka=e.overflow,ya=n);n=ro(n,r.children);n.flags|=4096;return n}function uo(e,n,t){e.lanes|=n;var r=e.alternate;null!==r&&(r.lanes|=n);$a(e.return,n,t)}function io(e,n,t,r,l){var a=e.memoizedState;null===a?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:l}:(a.isBackwards=n,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=t,a.tailMode=l)}function oo(e,n,t){var r=n.pendingProps,l=r.revealOrder,a=r.tail;Wi(e,n,r.children,t);r=Tu.current;if(0!==(r&2))r=r&1|2,n.flags|=128;else{if(null!==e&&0!==(e.flags&128))e:for(e=n.child;null!==e;){if(13===e.tag)null!==e.memoizedState&&uo(e,t,n);else if(19===e.tag)uo(e,t,n);else if(null!==e.child){e.child.return=e;e=e.child;continue}if(e===n)break e;for(;null===e.sibling;){if(null===e.return||e.return===n)break e;e=e.return}e.sibling.return=e.return;e=e.sibling}r&=1}ql(Tu,r);if(0===(n.mode&1))n.memoizedState=null;else switch(l){case"forwards":t=n.child;for(l=null;null!==t;)e=t.alternate,null!==e&&null===Lu(e)&&(l=t),t=t.sibling;t=l;null===t?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null);io(n,!1,l,t,a);break;case"backwards":t=null;l=n.child;for(n.child=null;null!==l;){e=l.alternate;if(null!==e&&null===Lu(e)){n.child=l;break}e=l.sibling;l.sibling=t;t=l;l=e}io(n,!0,t,null,a);break;case"together":io(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function so(e,n){0===(n.mode&1)&&null!==e&&(e.alternate=null,n.alternate=null,n.flags|=2)}function co(e,n,t){null!==e&&(n.dependencies=e.dependencies);os|=n.lanes;if(0===(t&n.childLanes))return null;if(null!==e&&n.child!==e.child)throw Error(a(153));if(null!==n.child){e=n.child;t=sc(e,e.pendingProps);n.child=t;for(t.return=n;null!==e.sibling;)e=e.sibling,t=t.sibling=sc(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function fo(e,n,t){switch(n.tag){case 3:Zi(n);Oa();break;case 5:zu(n);break;case 1:ea(n.type)&&la(n);break;case 4:_u(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,l=n.memoizedProps.value;ql(Aa,r._currentValue);r._currentValue=l;break;case 13:r=n.memoizedState;if(null!==r){if(null!==r.dehydrated)return ql(Tu,Tu.current&1),n.flags|=128,null;if(0!==(t&n.child.childLanes))return to(e,n,t);ql(Tu,Tu.current&1);e=co(e,n,t);return null!==e?e.sibling:null}ql(Tu,Tu.current&1);break;case 19:r=0!==(t&n.childLanes);if(0!==(e.flags&128)){if(r)return oo(e,n,t);n.flags|=128}l=n.memoizedState;null!==l&&(l.rendering=null,l.tail=null,l.lastEffect=null);ql(Tu,Tu.current);if(r)break;else return null;case 22:case 23:return n.lanes=0,Ki(e,n,t)}return co(e,n,t)}var po,mo,ho,go;po=function(e,n){for(var t=n.child;null!==t;){if(5===t.tag||6===t.tag)e.appendChild(t.stateNode);else if(4!==t.tag&&null!==t.child){t.child.return=t;t=t.child;continue}if(t===n)break;for(;null===t.sibling;){if(null===t.return||t.return===n)return;t=t.return}t.sibling.return=t.return;t=t.sibling}};mo=function(){};ho=function(e,n,t,r){var l=e.memoizedProps;if(l!==r){e=n.stateNode;Cu(Su.current);var a=null;switch(t){case"input":l=J(e,l);r=J(e,r);a=[];break;case"select":l=V({},l,{value:void 0});r=V({},r,{value:void 0});a=[];break;case"textarea":l=ie(e,l);r=ie(e,r);a=[];break;default:"function"!==typeof l.onClick&&"function"===typeof r.onClick&&(e.onclick=wl)}we(t,r);var u;t=null;for(c in l)if(!r.hasOwnProperty(c)&&l.hasOwnProperty(c)&&null!=l[c])if("style"===c){var o=l[c];for(u in o)o.hasOwnProperty(u)&&(t||(t={}),t[u]="")}else"dangerouslySetInnerHTML"!==c&&"children"!==c&&"suppressContentEditableWarning"!==c&&"suppressHydrationWarning"!==c&&"autoFocus"!==c&&(i.hasOwnProperty(c)?a||(a=[]):(a=a||[]).push(c,null));for(c in r){var s=r[c];o=null!=l?l[c]:void 0;if(r.hasOwnProperty(c)&&s!==o&&(null!=s||null!=o))if("style"===c)if(o){for(u in o)!o.hasOwnProperty(u)||s&&s.hasOwnProperty(u)||(t||(t={}),t[u]="");for(u in s)s.hasOwnProperty(u)&&o[u]!==s[u]&&(t||(t={}),t[u]=s[u])}else t||(a||(a=[]),a.push(c,t)),t=s;else"dangerouslySetInnerHTML"===c?(s=s?s.__html:void 0,o=o?o.__html:void 0,null!=s&&o!==s&&(a=a||[]).push(c,s)):"children"===c?"string"!==typeof s&&"number"!==typeof s||(a=a||[]).push(c,""+s):"suppressContentEditableWarning"!==c&&"suppressHydrationWarning"!==c&&(i.hasOwnProperty(c)?(null!=s&&"onScroll"===c&&il("scroll",e),a||o===s||(a=[])):(a=a||[]).push(c,s))}t&&(a=a||[]).push("style",t);var c=a;if(n.updateQueue=c)n.flags|=4}};go=function(e,n,t,r){t!==r&&(n.flags|=4)};function vo(e,n){if(!Na)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;null!==n;)null!==n.alternate&&(t=n),n=n.sibling;null===t?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;null!==t;)null!==t.alternate&&(r=t),t=t.sibling;null===r?n||null===e.tail?e.tail=null:e.tail.sibling=null:r.sibling=null}}function yo(e){var n=null!==e.alternate&&e.alternate.child===e.child,t=0,r=0;if(n)for(var l=e.child;null!==l;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;null!==l;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;e.subtreeFlags|=r;e.childLanes=t;return n}function bo(e,n,t){var r=n.pendingProps;Ea(n);switch(n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yo(n),null;case 1:return ea(n.type)&&na(),yo(n),null;case 3:r=n.stateNode;Nu();Kl(Gl);Kl(Xl);Fu();r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null);if(null===e||null===e.child)Da(n)?n.flags|=4:null===e||e.memoizedState.isDehydrated&&0===(n.flags&256)||(n.flags|=1024,null!==za&&(Ms(za),za=null));mo(e,n);yo(n);return null;case 5:Pu(n);var l=Cu(Eu.current);t=n.type;if(null!==e&&null!=n.stateNode)ho(e,n,t,r,l),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(null===n.stateNode)throw Error(a(166));yo(n);return null}e=Cu(Su.current);if(Da(n)){r=n.stateNode;t=n.type;var u=n.memoizedProps;r[Dl]=n;r[Rl]=u;e=0!==(n.mode&1);switch(t){case"dialog":il("cancel",r);il("close",r);break;case"iframe":case"object":case"embed":il("load",r);break;case"video":case"audio":for(l=0;l<rl.length;l++)il(rl[l],r);break;case"source":il("error",r);break;case"img":case"image":case"link":il("error",r);il("load",r);break;case"details":il("toggle",r);break;case"input":ee(r,u);il("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!u.multiple};il("invalid",r);break;case"textarea":oe(r,u),il("invalid",r)}we(t,u);l=null;for(var o in u)if(u.hasOwnProperty(o)){var s=u[o];"children"===o?"string"===typeof s?r.textContent!==s&&(!0!==u.suppressHydrationWarning&&kl(r.textContent,s,e),l=["children",s]):"number"===typeof s&&r.textContent!==""+s&&(!0!==u.suppressHydrationWarning&&kl(r.textContent,s,e),l=["children",""+s]):i.hasOwnProperty(o)&&null!=s&&"onScroll"===o&&il("scroll",r)}switch(t){case"input":X(r);re(r,u,!0);break;case"textarea":X(r);ce(r);break;case"select":case"option":break;default:"function"===typeof u.onClick&&(r.onclick=wl)}r=l;n.updateQueue=r;null!==r&&(n.flags|=4)}else{o=9===l.nodeType?l:l.ownerDocument;"http://www.w3.org/1999/xhtml"===e&&(e=fe(t));"http://www.w3.org/1999/xhtml"===e?"script"===t?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):"string"===typeof r.is?e=o.createElement(t,{is:r.is}):(e=o.createElement(t),"select"===t&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,t);e[Dl]=n;e[Rl]=r;po(e,n,!1,!1);n.stateNode=e;e:{o=Se(t,r);switch(t){case"dialog":il("cancel",e);il("close",e);l=r;break;case"iframe":case"object":case"embed":il("load",e);l=r;break;case"video":case"audio":for(l=0;l<rl.length;l++)il(rl[l],e);l=r;break;case"source":il("error",e);l=r;break;case"img":case"image":case"link":il("error",e);il("load",e);l=r;break;case"details":il("toggle",e);l=r;break;case"input":ee(e,r);l=J(e,r);il("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple};l=V({},r,{value:void 0});il("invalid",e);break;case"textarea":oe(e,r);l=ie(e,r);il("invalid",e);break;default:l=r}we(t,l);s=l;for(u in s)if(s.hasOwnProperty(u)){var c=s[u];"style"===u?be(e,c):"dangerouslySetInnerHTML"===u?(c=c?c.__html:void 0,null!=c&&me(e,c)):"children"===u?"string"===typeof c?("textarea"!==t||""!==c)&&he(e,c):"number"===typeof c&&he(e,""+c):"suppressContentEditableWarning"!==u&&"suppressHydrationWarning"!==u&&"autoFocus"!==u&&(i.hasOwnProperty(u)?null!=c&&"onScroll"===u&&il("scroll",e):null!=c&&S(e,u,c,o))}switch(t){case"input":X(e);re(e,r,!1);break;case"textarea":X(e);ce(e);break;case"option":null!=r.value&&e.setAttribute("value",""+K(r.value));break;case"select":e.multiple=!!r.multiple;u=r.value;null!=u?ue(e,!!r.multiple,u,!1):null!=r.defaultValue&&ue(e,!!r.multiple,r.defaultValue,!0);break;default:"function"===typeof l.onClick&&(e.onclick=wl)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}null!==n.ref&&(n.flags|=512,n.flags|=2097152)}yo(n);return null;case 6:if(e&&null!=n.stateNode)go(e,n,e.memoizedProps,r);else{if("string"!==typeof r&&null===n.stateNode)throw Error(a(166));t=Cu(Eu.current);Cu(Su.current);if(Da(n)){r=n.stateNode;t=n.memoizedProps;r[Dl]=n;if(u=r.nodeValue!==t)if(e=Ca,null!==e)switch(e.tag){case 3:kl(r.nodeValue,t,0!==(e.mode&1));break;case 5:!0!==e.memoizedProps.suppressHydrationWarning&&kl(r.nodeValue,t,0!==(e.mode&1))}u&&(n.flags|=4)}else r=(9===t.nodeType?t:t.ownerDocument).createTextNode(r),r[Dl]=n,n.stateNode=r}yo(n);return null;case 13:Kl(Tu);r=n.memoizedState;if(null===e||null!==e.memoizedState&&null!==e.memoizedState.dehydrated){if(Na&&null!==_a&&0!==(n.mode&1)&&0===(n.flags&128))Ra(),Oa(),n.flags|=98560,u=!1;else if(u=Da(n),null!==r&&null!==r.dehydrated){if(null===e){if(!u)throw Error(a(318));u=n.memoizedState;u=null!==u?u.dehydrated:null;if(!u)throw Error(a(317));u[Dl]=n}else Oa(),0===(n.flags&128)&&(n.memoizedState=null),n.flags|=4;yo(n);u=!1}else null!==za&&(Ms(za),za=null),u=!0;if(!u)return n.flags&65536?n:null}if(0!==(n.flags&128))return n.lanes=t,n;r=null!==r;r!==(null!==e&&null!==e.memoizedState)&&r&&(n.child.flags|=8192,0!==(n.mode&1)&&(null===e||0!==(Tu.current&1)?0===us&&(us=3):Hs()));null!==n.updateQueue&&(n.flags|=4);yo(n);return null;case 4:return Nu(),mo(e,n),null===e&&cl(n.stateNode.containerInfo),yo(n),null;case 10:return ja(n.type._context),yo(n),null;case 17:return ea(n.type)&&na(),yo(n),null;case 19:Kl(Tu);u=n.memoizedState;if(null===u)return yo(n),null;r=0!==(n.flags&128);o=u.rendering;if(null===o)if(r)vo(u,!1);else{if(0!==us||null!==e&&0!==(e.flags&128))for(e=n.child;null!==e;){o=Lu(e);if(null!==o){n.flags|=128;vo(u,!1);r=o.updateQueue;null!==r&&(n.updateQueue=r,n.flags|=4);n.subtreeFlags=0;r=t;for(t=n.child;null!==t;)u=t,e=r,u.flags&=14680066,o=u.alternate,null===o?(u.childLanes=0,u.lanes=e,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=o.childLanes,u.lanes=o.lanes,u.child=o.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=o.memoizedProps,u.memoizedState=o.memoizedState,u.updateQueue=o.updateQueue,u.type=o.type,e=o.dependencies,u.dependencies=null===e?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;ql(Tu,Tu.current&1|2);return n.child}e=e.sibling}null!==u.tail&&tn()>ms&&(n.flags|=128,r=!0,vo(u,!1),n.lanes=4194304)}else{if(!r)if(e=Lu(o),null!==e){if(n.flags|=128,r=!0,t=e.updateQueue,null!==t&&(n.updateQueue=t,n.flags|=4),vo(u,!0),null===u.tail&&"hidden"===u.tailMode&&!o.alternate&&!Na)return yo(n),null}else 2*tn()-u.renderingStartTime>ms&&1073741824!==t&&(n.flags|=128,r=!0,vo(u,!1),n.lanes=4194304);u.isBackwards?(o.sibling=n.child,n.child=o):(t=u.last,null!==t?t.sibling=o:n.child=o,u.last=o)}if(null!==u.tail)return n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=tn(),n.sibling=null,t=Tu.current,ql(Tu,r?t&1|2:t&1),n;yo(n);return null;case 22:case 23:return Us(),r=null!==n.memoizedState,null!==e&&null!==e.memoizedState!==r&&(n.flags|=8192),r&&0!==(n.mode&1)?0!==(ls&1073741824)&&(yo(n),n.subtreeFlags&6&&(n.flags|=8192)):yo(n),null;case 24:return null;case 25:return null}throw Error(a(156,n.tag))}function ko(e,n){Ea(n);switch(n.tag){case 1:return ea(n.type)&&na(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Nu(),Kl(Gl),Kl(Xl),Fu(),e=n.flags,0!==(e&65536)&&0===(e&128)?(n.flags=e&-65537|128,n):null;case 5:return Pu(n),null;case 13:Kl(Tu);e=n.memoizedState;if(null!==e&&null!==e.dehydrated){if(null===n.alternate)throw Error(a(340));Oa()}e=n.flags;return e&65536?(n.flags=e&-65537|128,n):null;case 19:return Kl(Tu),null;case 4:return Nu(),null;case 10:return ja(n.type._context),null;case 22:case 23:return Us(),null;case 24:return null;default:return null}}var wo=!1,So=!1,xo="function"===typeof WeakSet?WeakSet:Set,Eo=null;function Co(e,n){var t=e.ref;if(null!==t)if("function"===typeof t)try{t(null)}catch(r){Zs(e,n,r)}else t.current=null}function _o(e,n,t){try{t()}catch(r){Zs(e,n,r)}}var No=!1;function zo(e,n){Sl=nt;e=Mr();if(Fr(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&0!==r.rangeCount){t=r.anchorNode;var l=r.anchorOffset,u=r.focusNode;r=r.focusOffset;try{t.nodeType,u.nodeType}catch(w){t=null;break e}var i=0,o=-1,s=-1,c=0,f=0,d=e,p=null;n:for(;;){for(var m;;){d!==t||0!==l&&3!==d.nodeType||(o=i+l);d!==u||0!==r&&3!==d.nodeType||(s=i+r);3===d.nodeType&&(i+=d.nodeValue.length);if(null===(m=d.firstChild))break;p=d;d=m}for(;;){if(d===e)break n;p===t&&++c===l&&(o=i);p===u&&++f===r&&(s=i);if(null!==(m=d.nextSibling))break;d=p;p=d.parentNode}d=m}t=-1===o||-1===s?null:{start:o,end:s}}else t=null}t=t||{start:0,end:0}}else t=null;xl={focusedElem:e,selectionRange:t};nt=!1;for(Eo=n;null!==Eo;)if(n=Eo,e=n.child,0!==(n.subtreeFlags&1028)&&null!==e)e.return=n,Eo=e;else for(;null!==Eo;){n=Eo;try{var h=n.alternate;if(0!==(n.flags&1024))switch(n.tag){case 0:case 11:case 15:break;case 1:if(null!==h){var g=h.memoizedProps,v=h.memoizedState,y=n.stateNode,b=y.getSnapshotBeforeUpdate(n.elementType===n.type?g:Va(n.type,g),v);y.__reactInternalSnapshotBeforeUpdate=b}break;case 3:var k=n.stateNode.containerInfo;1===k.nodeType?k.textContent="":9===k.nodeType&&k.documentElement&&k.removeChild(k.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(a(163))}}catch(w){Zs(n,n.return,w)}e=n.sibling;if(null!==e){e.return=n.return;Eo=e;break}Eo=n.return}h=No;No=!1;return h}function Po(e,n,t){var r=n.updateQueue;r=null!==r?r.lastEffect:null;if(null!==r){var l=r=r.next;do{if((l.tag&e)===e){var a=l.destroy;l.destroy=void 0;void 0!==a&&_o(n,t,a)}l=l.next}while(l!==r)}}function To(e,n){n=n.updateQueue;n=null!==n?n.lastEffect:null;if(null!==n){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Lo(e){var n=e.ref;if(null!==n){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}"function"===typeof n?n(e):n.current=e}}function Mo(e){var n=e.alternate;null!==n&&(e.alternate=null,Mo(n));e.child=null;e.deletions=null;e.sibling=null;5===e.tag&&(n=e.stateNode,null!==n&&(delete n[Dl],delete n[Rl],delete n[Il],delete n[Ul],delete n[Vl]));e.stateNode=null;e.return=null;e.dependencies=null;e.memoizedProps=null;e.memoizedState=null;e.pendingProps=null;e.stateNode=null;e.updateQueue=null}function Fo(e){return 5===e.tag||3===e.tag||4===e.tag}function Do(e){e:for(;;){for(;null===e.sibling;){if(null===e.return||Fo(e.return))return null;e=e.return}e.sibling.return=e.return;for(e=e.sibling;5!==e.tag&&6!==e.tag&&18!==e.tag;){if(e.flags&2)continue e;if(null===e.child||4===e.tag)continue e;else e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ro(e,n,t){var r=e.tag;if(5===r||6===r)e=e.stateNode,n?8===t.nodeType?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(8===t.nodeType?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,null!==t&&void 0!==t||null!==n.onclick||(n.onclick=wl));else if(4!==r&&(e=e.child,null!==e))for(Ro(e,n,t),e=e.sibling;null!==e;)Ro(e,n,t),e=e.sibling}function Oo(e,n,t){var r=e.tag;if(5===r||6===r)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(4!==r&&(e=e.child,null!==e))for(Oo(e,n,t),e=e.sibling;null!==e;)Oo(e,n,t),e=e.sibling}var Io=null,Uo=!1;function Vo(e,n,t){for(t=t.child;null!==t;)Ao(e,n,t),t=t.sibling}function Ao(e,n,t){if(fn&&"function"===typeof fn.onCommitFiberUnmount)try{fn.onCommitFiberUnmount(cn,t)}catch(i){}switch(t.tag){case 5:So||Co(t,n);case 6:var r=Io,l=Uo;Io=null;Vo(e,n,t);Io=r;Uo=l;null!==Io&&(Uo?(e=Io,t=t.stateNode,8===e.nodeType?e.parentNode.removeChild(t):e.removeChild(t)):Io.removeChild(t.stateNode));break;case 18:null!==Io&&(Uo?(e=Io,t=t.stateNode,8===e.nodeType?Tl(e.parentNode,t):1===e.nodeType&&Tl(e,t),Jn(e)):Tl(Io,t.stateNode));break;case 4:r=Io;l=Uo;Io=t.stateNode.containerInfo;Uo=!0;Vo(e,n,t);Io=r;Uo=l;break;case 0:case 11:case 14:case 15:if(!So&&(r=t.updateQueue,null!==r&&(r=r.lastEffect,null!==r))){l=r=r.next;do{var a=l,u=a.destroy;a=a.tag;void 0!==u&&(0!==(a&2)?_o(t,n,u):0!==(a&4)&&_o(t,n,u));l=l.next}while(l!==r)}Vo(e,n,t);break;case 1:if(!So&&(Co(t,n),r=t.stateNode,"function"===typeof r.componentWillUnmount))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(i){Zs(t,n,i)}Vo(e,n,t);break;case 21:Vo(e,n,t);break;case 22:t.mode&1?(So=(r=So)||null!==t.memoizedState,Vo(e,n,t),So=r):Vo(e,n,t);break;default:Vo(e,n,t)}}function Bo(e){var n=e.updateQueue;if(null!==n){e.updateQueue=null;var t=e.stateNode;null===t&&(t=e.stateNode=new xo);n.forEach((function(n){var r=tc.bind(null,e,n);t.has(n)||(t.add(n),n.then(r,r))}))}}function Ho(e,n){var t=n.deletions;if(null!==t)for(var r=0;r<t.length;r++){var l=t[r];try{var u=e,i=n,o=i;e:for(;null!==o;){switch(o.tag){case 5:Io=o.stateNode;Uo=!1;break e;case 3:Io=o.stateNode.containerInfo;Uo=!0;break e;case 4:Io=o.stateNode.containerInfo;Uo=!0;break e}o=o.return}if(null===Io)throw Error(a(160));Ao(u,i,l);Io=null;Uo=!1;var s=l.alternate;null!==s&&(s.return=null);l.return=null}catch(c){Zs(l,n,c)}}if(n.subtreeFlags&12854)for(n=n.child;null!==n;)Wo(n,e),n=n.sibling}function Wo(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Ho(n,e);Qo(e);if(r&4){try{Po(3,e,e.return),To(3,e)}catch(g){Zs(e,e.return,g)}try{Po(5,e,e.return)}catch(g){Zs(e,e.return,g)}}break;case 1:Ho(n,e);Qo(e);r&512&&null!==t&&Co(t,t.return);break;case 5:Ho(n,e);Qo(e);r&512&&null!==t&&Co(t,t.return);if(e.flags&32){var l=e.stateNode;try{he(l,"")}catch(g){Zs(e,e.return,g)}}if(r&4&&(l=e.stateNode,null!=l)){var u=e.memoizedProps,i=null!==t?t.memoizedProps:u,o=e.type,s=e.updateQueue;e.updateQueue=null;if(null!==s)try{"input"===o&&"radio"===u.type&&null!=u.name&&ne(l,u);Se(o,i);var c=Se(o,u);for(i=0;i<s.length;i+=2){var f=s[i],d=s[i+1];"style"===f?be(l,d):"dangerouslySetInnerHTML"===f?me(l,d):"children"===f?he(l,d):S(l,f,d,c)}switch(o){case"input":te(l,u);break;case"textarea":se(l,u);break;case"select":var p=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!u.multiple;var m=u.value;null!=m?ue(l,!!u.multiple,m,!1):p!==!!u.multiple&&(null!=u.defaultValue?ue(l,!!u.multiple,u.defaultValue,!0):ue(l,!!u.multiple,u.multiple?[]:"",!1))}l[Rl]=u}catch(g){Zs(e,e.return,g)}}break;case 6:Ho(n,e);Qo(e);if(r&4){if(null===e.stateNode)throw Error(a(162));l=e.stateNode;u=e.memoizedProps;try{l.nodeValue=u}catch(g){Zs(e,e.return,g)}}break;case 3:Ho(n,e);Qo(e);if(r&4&&null!==t&&t.memoizedState.isDehydrated)try{Jn(n.containerInfo)}catch(g){Zs(e,e.return,g)}break;case 4:Ho(n,e);Qo(e);break;case 13:Ho(n,e);Qo(e);l=e.child;l.flags&8192&&(u=null!==l.memoizedState,l.stateNode.isHidden=u,!u||null!==l.alternate&&null!==l.alternate.memoizedState||(ps=tn()));r&4&&Bo(e);break;case 22:f=null!==t&&null!==t.memoizedState;e.mode&1?(So=(c=So)||f,Ho(n,e),So=c):Ho(n,e);Qo(e);if(r&8192){c=null!==e.memoizedState;if((e.stateNode.isHidden=c)&&!f&&0!==(e.mode&1))for(Eo=e,f=e.child;null!==f;){for(d=Eo=f;null!==Eo;){p=Eo;m=p.child;switch(p.tag){case 0:case 11:case 14:case 15:Po(4,p,p.return);break;case 1:Co(p,p.return);var h=p.stateNode;if("function"===typeof h.componentWillUnmount){r=p;t=p.return;try{n=r,h.props=n.memoizedProps,h.state=n.memoizedState,h.componentWillUnmount()}catch(g){Zs(r,t,g)}}break;case 5:Co(p,p.return);break;case 22:if(null!==p.memoizedState){qo(d);continue}}null!==m?(m.return=p,Eo=m):qo(d)}f=f.sibling}e:for(f=null,d=e;;){if(5===d.tag){if(null===f){f=d;try{l=d.stateNode,c?(u=l.style,"function"===typeof u.setProperty?u.setProperty("display","none","important"):u.display="none"):(o=d.stateNode,s=d.memoizedProps.style,i=void 0!==s&&null!==s&&s.hasOwnProperty("display")?s.display:null,o.style.display=ye("display",i))}catch(g){Zs(e,e.return,g)}}}else if(6===d.tag){if(null===f)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(g){Zs(e,e.return,g)}}else if((22!==d.tag&&23!==d.tag||null===d.memoizedState||d===e)&&null!==d.child){d.child.return=d;d=d.child;continue}if(d===e)break e;for(;null===d.sibling;){if(null===d.return||d.return===e)break e;f===d&&(f=null);d=d.return}f===d&&(f=null);d.sibling.return=d.return;d=d.sibling}}break;case 19:Ho(n,e);Qo(e);r&4&&Bo(e);break;case 21:break;default:Ho(n,e),Qo(e)}}function Qo(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;null!==t;){if(Fo(t)){var r=t;break e}t=t.return}throw Error(a(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(he(l,""),r.flags&=-33);var u=Do(e);Oo(e,u,l);break;case 3:case 4:var i=r.stateNode.containerInfo,o=Do(e);Ro(e,o,i);break;default:throw Error(a(161))}}catch(s){Zs(e,e.return,s)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function jo(e,n,t){Eo=e;$o(e,n,t)}function $o(e,n,t){for(var r=0!==(e.mode&1);null!==Eo;){var l=Eo,a=l.child;if(22===l.tag&&r){var u=null!==l.memoizedState||wo;if(!u){var i=l.alternate,o=null!==i&&null!==i.memoizedState||So;i=wo;var s=So;wo=u;if((So=o)&&!s)for(Eo=l;null!==Eo;)u=Eo,o=u.child,22===u.tag&&null!==u.memoizedState?Yo(l):null!==o?(o.return=u,Eo=o):Yo(l);for(;null!==a;)Eo=a,$o(a,n,t),a=a.sibling;Eo=l;wo=i;So=s}Ko(e,n,t)}else 0!==(l.subtreeFlags&8772)&&null!==a?(a.return=l,Eo=a):Ko(e,n,t)}}function Ko(e){for(;null!==Eo;){var n=Eo;if(0!==(n.flags&8772)){var t=n.alternate;try{if(0!==(n.flags&8772))switch(n.tag){case 0:case 11:case 15:So||To(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!So)if(null===t)r.componentDidMount();else{var l=n.elementType===n.type?t.memoizedProps:Va(n.type,t.memoizedProps);r.componentDidUpdate(l,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;null!==u&&iu(n,u,r);break;case 3:var i=n.updateQueue;if(null!==i){t=null;if(null!==n.child)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}iu(n,i,t)}break;case 5:var o=n.stateNode;if(null===t&&n.flags&4){t=o;var s=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&t.focus();break;case"img":s.src&&(t.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(null===n.memoizedState){var c=n.alternate;if(null!==c){var f=c.memoizedState;if(null!==f){var d=f.dehydrated;null!==d&&Jn(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(a(163))}So||n.flags&512&&Lo(n)}catch(p){Zs(n,n.return,p)}}if(n===e){Eo=null;break}t=n.sibling;if(null!==t){t.return=n.return;Eo=t;break}Eo=n.return}}function qo(e){for(;null!==Eo;){var n=Eo;if(n===e){Eo=null;break}var t=n.sibling;if(null!==t){t.return=n.return;Eo=t;break}Eo=n.return}}function Yo(e){for(;null!==Eo;){var n=Eo;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{To(4,n)}catch(o){Zs(n,t,o)}break;case 1:var r=n.stateNode;if("function"===typeof r.componentDidMount){var l=n.return;try{r.componentDidMount()}catch(o){Zs(n,l,o)}}var a=n.return;try{Lo(n)}catch(o){Zs(n,a,o)}break;case 5:var u=n.return;try{Lo(n)}catch(o){Zs(n,u,o)}}}catch(o){Zs(n,n.return,o)}if(n===e){Eo=null;break}var i=n.sibling;if(null!==i){i.return=n.return;Eo=i;break}Eo=n.return}}var Xo=Math.ceil,Go=x.ReactCurrentDispatcher,Zo=x.ReactCurrentOwner,Jo=x.ReactCurrentBatchConfig,es=0,ns=null,ts=null,rs=0,ls=0,as=$l(0),us=0,is=null,os=0,ss=0,cs=0,fs=null,ds=null,ps=0,ms=Infinity,hs=null,gs=!1,vs=null,ys=null,bs=!1,ks=null,ws=0,Ss=0,xs=null,Es=-1,Cs=0;function _s(){return 0!==(es&6)?tn():-1!==Es?Es:Es=tn()}function Ns(e){if(0===(e.mode&1))return 1;if(0!==(es&2)&&0!==rs)return rs&-rs;if(null!==Ua.transition)return 0===Cs&&(Cs=En()),Cs;e=Pn;if(0!==e)return e;e=window.event;e=void 0===e?16:it(e.type);return e}function zs(e,n,t,r){if(50<Ss)throw Ss=0,xs=null,Error(a(185));_n(e,t,r);if(0===(es&2)||e!==ns)e===ns&&(0===(es&2)&&(ss|=t),4===us&&Ds(e,rs)),Ps(e,r),1===t&&0===es&&0===(n.mode&1)&&(ms=tn()+500,ia&&fa())}function Ps(e,n){var t=e.callbackNode;Sn(e,n);var r=kn(e,e===ns?rs:0);if(0===r)null!==t&&Je(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){null!=t&&Je(t);if(1===n)0===e.tag?ca(Rs.bind(null,e)):sa(Rs.bind(null,e)),zl((function(){0===(es&6)&&fa()})),t=null;else{switch(Tn(r)){case 1:t=ln;break;case 4:t=an;break;case 16:t=un;break;case 536870912:t=sn;break;default:t=un}t=lc(t,Ts.bind(null,e))}e.callbackPriority=n;e.callbackNode=t}}function Ts(e,n){Es=-1;Cs=0;if(0!==(es&6))throw Error(a(327));var t=e.callbackNode;if(Xs()&&e.callbackNode!==t)return null;var r=kn(e,e===ns?rs:0);if(0===r)return null;if(0!==(r&30)||0!==(r&e.expiredLanes)||n)n=Ws(e,r);else{n=r;var l=es;es|=2;var u=Bs();if(ns!==e||rs!==n)hs=null,ms=tn()+500,Vs(e,n);do{try{js();break}catch(o){As(e,o)}}while(1);Qa();Go.current=u;es=l;null!==ts?n=0:(ns=null,rs=0,n=us)}if(0!==n){2===n&&(l=xn(e),0!==l&&(r=l,n=Ls(e,l)));if(1===n)throw t=is,Vs(e,0),Ds(e,r),Ps(e,tn()),t;if(6===n)Ds(e,r);else{l=e.current.alternate;if(0===(r&30)&&!Fs(l)&&(n=Ws(e,r),2===n&&(u=xn(e),0!==u&&(r=u,n=Ls(e,u))),1===n))throw t=is,Vs(e,0),Ds(e,r),Ps(e,tn()),t;e.finishedWork=l;e.finishedLanes=r;switch(n){case 0:case 1:throw Error(a(345));case 2:qs(e,ds,hs);break;case 3:Ds(e,r);if((r&130023424)===r&&(n=ps+500-tn(),10<n)){if(0!==kn(e,0))break;l=e.suspendedLanes;if((l&r)!==r){_s();e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Cl(qs.bind(null,e,ds,hs),n);break}qs(e,ds,hs);break;case 4:Ds(e,r);if((r&4194240)===r)break;n=e.eventTimes;for(l=-1;0<r;){var i=31-pn(r);u=1<<i;i=n[i];i>l&&(l=i);r&=~u}r=l;r=tn()-r;r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Xo(r/1960))-r;if(10<r){e.timeoutHandle=Cl(qs.bind(null,e,ds,hs),r);break}qs(e,ds,hs);break;case 5:qs(e,ds,hs);break;default:throw Error(a(329))}}}Ps(e,tn());return e.callbackNode===t?Ts.bind(null,e):null}function Ls(e,n){var t=fs;e.current.memoizedState.isDehydrated&&(Vs(e,n).flags|=256);e=Ws(e,n);2!==e&&(n=ds,ds=t,null!==n&&Ms(n));return e}function Ms(e){null===ds?ds=e:ds.push.apply(ds,e)}function Fs(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(null!==t&&(t=t.stores,null!==t))for(var r=0;r<t.length;r++){var l=t[r],a=l.getSnapshot;l=l.value;try{if(!Nr(a(),l))return!1}catch(u){return!1}}}t=n.child;if(n.subtreeFlags&16384&&null!==t)t.return=n,n=t;else{if(n===e)break;for(;null===n.sibling;){if(null===n.return||n.return===e)return!0;n=n.return}n.sibling.return=n.return;n=n.sibling}}return!0}function Ds(e,n){n&=~cs;n&=~ss;e.suspendedLanes|=n;e.pingedLanes&=~n;for(e=e.expirationTimes;0<n;){var t=31-pn(n),r=1<<t;e[t]=-1;n&=~r}}function Rs(e){if(0!==(es&6))throw Error(a(327));Xs();var n=kn(e,0);if(0===(n&1))return Ps(e,tn()),null;var t=Ws(e,n);if(0!==e.tag&&2===t){var r=xn(e);0!==r&&(n=r,t=Ls(e,r))}if(1===t)throw t=is,Vs(e,0),Ds(e,n),Ps(e,tn()),t;if(6===t)throw Error(a(345));e.finishedWork=e.current.alternate;e.finishedLanes=n;qs(e,ds,hs);Ps(e,tn());return null}function Os(e,n){var t=es;es|=1;try{return e(n)}finally{es=t,0===es&&(ms=tn()+500,ia&&fa())}}function Is(e){null!==ks&&0===ks.tag&&0===(es&6)&&Xs();var n=es;es|=1;var t=Jo.transition,r=Pn;try{if(Jo.transition=null,Pn=1,e)return e()}finally{Pn=r,Jo.transition=t,es=n,0===(es&6)&&fa()}}function Us(){ls=as.current;Kl(as)}function Vs(e,n){e.finishedWork=null;e.finishedLanes=0;var t=e.timeoutHandle;-1!==t&&(e.timeoutHandle=-1,_l(t));if(null!==ts)for(t=ts.return;null!==t;){var r=t;Ea(r);switch(r.tag){case 1:r=r.type.childContextTypes;null!==r&&void 0!==r&&na();break;case 3:Nu();Kl(Gl);Kl(Xl);Fu();break;case 5:Pu(r);break;case 4:Nu();break;case 13:Kl(Tu);break;case 19:Kl(Tu);break;case 10:ja(r.type._context);break;case 22:case 23:Us()}t=t.return}ns=e;ts=e=sc(e.current,null);rs=ls=n;us=0;is=null;cs=ss=os=0;ds=fs=null;if(null!==Ya){for(n=0;n<Ya.length;n++)if(t=Ya[n],r=t.interleaved,null!==r){t.interleaved=null;var l=r.next,a=t.pending;if(null!==a){var u=a.next;a.next=l;r.next=u}t.pending=r}Ya=null}return e}function As(e,n){do{var t=ts;try{Qa();Du.current=zi;if(Au){for(var r=Iu.memoizedState;null!==r;){var l=r.queue;null!==l&&(l.pending=null);r=r.next}Au=!1}Ou=0;Vu=Uu=Iu=null;Bu=!1;Hu=0;Zo.current=null;if(null===t||null===t.return){us=1;is=n;ts=null;break}e:{var u=e,i=t.return,o=t,s=n;n=rs;o.flags|=32768;if(null!==s&&"object"===typeof s&&"function"===typeof s.then){var c=s,f=o,d=f.tag;if(0===(f.mode&1)&&(0===d||11===d||15===d)){var p=f.alternate;p?(f.updateQueue=p.updateQueue,f.memoizedState=p.memoizedState,f.lanes=p.lanes):(f.updateQueue=null,f.memoizedState=null)}var m=Vi(i);if(null!==m){m.flags&=-257;Ai(m,i,o,u,n);m.mode&1&&Ui(u,c,n);n=m;s=c;var h=n.updateQueue;if(null===h){var g=new Set;g.add(s);n.updateQueue=g}else h.add(s);break e}else{if(0===(n&1)){Ui(u,c,n);Hs();break e}s=Error(a(426))}}else if(Na&&o.mode&1){var v=Vi(i);if(null!==v){0===(v.flags&65536)&&(v.flags|=256);Ai(v,i,o,u,n);Ia(Mi(s,o));break e}}u=s=Mi(s,o);4!==us&&(us=2);null===fs?fs=[u]:fs.push(u);u=i;do{switch(u.tag){case 3:u.flags|=65536;n&=-n;u.lanes|=n;var y=Oi(u,s,n);au(u,y);break e;case 1:o=s;var b=u.type,k=u.stateNode;if(0===(u.flags&128)&&("function"===typeof b.getDerivedStateFromError||null!==k&&"function"===typeof k.componentDidCatch&&(null===ys||!ys.has(k)))){u.flags|=65536;n&=-n;u.lanes|=n;var w=Ii(u,o,n);au(u,w);break e}}u=u.return}while(null!==u)}Ks(t)}catch(S){n=S;ts===t&&null!==t&&(ts=t=t.return);continue}break}while(1)}function Bs(){var e=Go.current;Go.current=zi;return null===e?zi:e}function Hs(){if(0===us||3===us||2===us)us=4;null===ns||0===(os&268435455)&&0===(ss&268435455)||Ds(ns,rs)}function Ws(e,n){var t=es;es|=2;var r=Bs();if(ns!==e||rs!==n)hs=null,Vs(e,n);do{try{Qs();break}catch(l){As(e,l)}}while(1);Qa();es=t;Go.current=r;if(null!==ts)throw Error(a(261));ns=null;rs=0;return us}function Qs(){for(;null!==ts;)$s(ts)}function js(){for(;null!==ts&&!en();)$s(ts)}function $s(e){var n=rc(e.alternate,e,ls);e.memoizedProps=e.pendingProps;null===n?Ks(e):ts=n;Zo.current=null}function Ks(e){var n=e;do{var t=n.alternate;e=n.return;if(0===(n.flags&32768)){if(t=bo(t,n,ls),null!==t){ts=t;return}}else{t=ko(t,n);if(null!==t){t.flags&=32767;ts=t;return}if(null!==e)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{us=6;ts=null;return}}n=n.sibling;if(null!==n){ts=n;return}ts=n=e}while(null!==n);0===us&&(us=5)}function qs(e,n,t){var r=Pn,l=Jo.transition;try{Jo.transition=null,Pn=1,Ys(e,n,t,r)}finally{Jo.transition=l,Pn=r}return null}function Ys(e,n,t,r){do{Xs()}while(null!==ks);if(0!==(es&6))throw Error(a(327));t=e.finishedWork;var l=e.finishedLanes;if(null===t)return null;e.finishedWork=null;e.finishedLanes=0;if(t===e.current)throw Error(a(177));e.callbackNode=null;e.callbackPriority=0;var u=t.lanes|t.childLanes;Nn(e,u);e===ns&&(ts=ns=null,rs=0);0===(t.subtreeFlags&2064)&&0===(t.flags&2064)||bs||(bs=!0,lc(un,(function(){Xs();return null})));u=0!==(t.flags&15990);if(0!==(t.subtreeFlags&15990)||u){u=Jo.transition;Jo.transition=null;var i=Pn;Pn=1;var o=es;es|=4;Zo.current=null;zo(e,t);Wo(t,e);Dr(xl);nt=!!Sl;xl=Sl=null;e.current=t;jo(t,e,l);nn();es=o;Pn=i;Jo.transition=u}else e.current=t;bs&&(bs=!1,ks=e,ws=l);u=e.pendingLanes;0===u&&(ys=null);dn(t.stateNode,r);Ps(e,tn());if(null!==n)for(r=e.onRecoverableError,t=0;t<n.length;t++)l=n[t],r(l.value,{componentStack:l.stack,digest:l.digest});if(gs)throw gs=!1,e=vs,vs=null,e;0!==(ws&1)&&0!==e.tag&&Xs();u=e.pendingLanes;0!==(u&1)?e===xs?Ss++:(Ss=0,xs=e):Ss=0;fa();return null}function Xs(){if(null!==ks){var e=Tn(ws),n=Jo.transition,t=Pn;try{Jo.transition=null;Pn=16>e?16:e;if(null===ks)var r=!1;else{e=ks;ks=null;ws=0;if(0!==(es&6))throw Error(a(331));var l=es;es|=4;for(Eo=e.current;null!==Eo;){var u=Eo,i=u.child;if(0!==(Eo.flags&16)){var o=u.deletions;if(null!==o){for(var s=0;s<o.length;s++){var c=o[s];for(Eo=c;null!==Eo;){var f=Eo;switch(f.tag){case 0:case 11:case 15:Po(8,f,u)}var d=f.child;if(null!==d)d.return=f,Eo=d;else for(;null!==Eo;){f=Eo;var p=f.sibling,m=f.return;Mo(f);if(f===c){Eo=null;break}if(null!==p){p.return=m;Eo=p;break}Eo=m}}}var h=u.alternate;if(null!==h){var g=h.child;if(null!==g){h.child=null;do{var v=g.sibling;g.sibling=null;g=v}while(null!==g)}}Eo=u}}if(0!==(u.subtreeFlags&2064)&&null!==i)i.return=u,Eo=i;else e:for(;null!==Eo;){u=Eo;if(0!==(u.flags&2048))switch(u.tag){case 0:case 11:case 15:Po(9,u,u.return)}var y=u.sibling;if(null!==y){y.return=u.return;Eo=y;break e}Eo=u.return}}var b=e.current;for(Eo=b;null!==Eo;){i=Eo;var k=i.child;if(0!==(i.subtreeFlags&2064)&&null!==k)k.return=i,Eo=k;else e:for(i=b;null!==Eo;){o=Eo;if(0!==(o.flags&2048))try{switch(o.tag){case 0:case 11:case 15:To(9,o)}}catch(S){Zs(o,o.return,S)}if(o===i){Eo=null;break e}var w=o.sibling;if(null!==w){w.return=o.return;Eo=w;break e}Eo=o.return}}es=l;fa();if(fn&&"function"===typeof fn.onPostCommitFiberRoot)try{fn.onPostCommitFiberRoot(cn,e)}catch(S){}r=!0}return r}finally{Pn=t,Jo.transition=n}}return!1}function Gs(e,n,t){n=Mi(t,n);n=Oi(e,n,1);e=ru(e,n,1);n=_s();null!==e&&(_n(e,1,n),Ps(e,n))}function Zs(e,n,t){if(3===e.tag)Gs(e,e,t);else for(;null!==n;){if(3===n.tag){Gs(n,e,t);break}else if(1===n.tag){var r=n.stateNode;if("function"===typeof n.type.getDerivedStateFromError||"function"===typeof r.componentDidCatch&&(null===ys||!ys.has(r))){e=Mi(t,e);e=Ii(n,e,1);n=ru(n,e,1);e=_s();null!==n&&(_n(n,1,e),Ps(n,e));break}}n=n.return}}function Js(e,n,t){var r=e.pingCache;null!==r&&r.delete(n);n=_s();e.pingedLanes|=e.suspendedLanes&t;ns===e&&(rs&t)===t&&(4===us||3===us&&(rs&130023424)===rs&&500>tn()-ps?Vs(e,0):cs|=t);Ps(e,n)}function ec(e,n){0===n&&(0===(e.mode&1)?n=1:(n=yn,yn<<=1,0===(yn&130023424)&&(yn=4194304)));var t=_s();e=Za(e,n);null!==e&&(_n(e,n,t),Ps(e,t))}function nc(e){var n=e.memoizedState,t=0;null!==n&&(t=n.retryLane);ec(e,t)}function tc(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode;var l=e.memoizedState;null!==l&&(t=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(a(314))}null!==r&&r.delete(n);ec(e,t)}var rc;rc=function(e,n,t){if(null!==e)if(e.memoizedProps!==n.pendingProps||Gl.current)Hi=!0;else{if(0===(e.lanes&t)&&0===(n.flags&128))return Hi=!1,fo(e,n,t);Hi=0!==(e.flags&131072)?!0:!1}else Hi=!1,Na&&0!==(n.flags&1048576)&&Sa(n,ha,n.index);n.lanes=0;switch(n.tag){case 2:var r=n.type;so(e,n);e=n.pendingProps;var l=Jl(n,Xl.current);Ka(n,t);l=$u(null,n,r,e,l,t);var u=Ku();n.flags|=1;"object"===typeof l&&null!==l&&"function"===typeof l.render&&void 0===l.$$typeof?(n.tag=1,n.memoizedState=null,n.updateQueue=null,ea(r)?(u=!0,la(n)):u=!1,n.memoizedState=null!==l.state&&void 0!==l.state?l.state:null,eu(n),l.updater=cu,n.stateNode=l,l._reactInternals=n,mu(n,r,e,t),n=Gi(null,n,r,!0,u,t)):(n.tag=0,Na&&u&&xa(n),Wi(null,n,l,t),n=n.child);return n;case 16:r=n.elementType;e:{so(e,n);e=n.pendingProps;l=r._init;r=l(r._payload);n.type=r;l=n.tag=oc(r);e=Va(r,e);switch(l){case 0:n=Yi(null,n,r,e,t);break e;case 1:n=Xi(null,n,r,e,t);break e;case 11:n=Qi(null,n,r,e,t);break e;case 14:n=ji(null,n,r,Va(r.type,e),t);break e}throw Error(a(306,r,""))}return n;case 0:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Va(r,l),Yi(e,n,r,l,t);case 1:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Va(r,l),Xi(e,n,r,l,t);case 3:e:{Zi(n);if(null===e)throw Error(a(387));r=n.pendingProps;u=n.memoizedState;l=u.element;nu(e,n);uu(n,r,null,t);var i=n.memoizedState;r=i.element;if(u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){l=Mi(Error(a(423)),n);n=Ji(e,n,r,t,l);break e}else if(r!==l){l=Mi(Error(a(424)),n);n=Ji(e,n,r,t,l);break e}else for(_a=Ll(n.stateNode.containerInfo.firstChild),Ca=n,Na=!0,za=null,t=ku(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{Oa();if(r===l){n=co(e,n,t);break e}Wi(e,n,r,t)}n=n.child}return n;case 5:return zu(n),null===e&&Ma(n),r=n.type,l=n.pendingProps,u=null!==e?e.memoizedProps:null,i=l.children,El(r,l)?i=null:null!==u&&El(r,u)&&(n.flags|=32),qi(e,n),Wi(e,n,i,t),n.child;case 6:return null===e&&Ma(n),null;case 13:return to(e,n,t);case 4:return _u(n,n.stateNode.containerInfo),r=n.pendingProps,null===e?n.child=bu(n,null,r,t):Wi(e,n,r,t),n.child;case 11:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Va(r,l),Qi(e,n,r,l,t);case 7:return Wi(e,n,n.pendingProps,t),n.child;case 8:return Wi(e,n,n.pendingProps.children,t),n.child;case 12:return Wi(e,n,n.pendingProps.children,t),n.child;case 10:e:{r=n.type._context;l=n.pendingProps;u=n.memoizedProps;i=l.value;ql(Aa,r._currentValue);r._currentValue=i;if(null!==u)if(Nr(u.value,i)){if(u.children===l.children&&!Gl.current){n=co(e,n,t);break e}}else for(u=n.child,null!==u&&(u.return=n);null!==u;){var o=u.dependencies;if(null!==o){i=u.child;for(var s=o.firstContext;null!==s;){if(s.context===r){if(1===u.tag){s=tu(-1,t&-t);s.tag=2;var c=u.updateQueue;if(null!==c){c=c.shared;var f=c.pending;null===f?s.next=s:(s.next=f.next,f.next=s);c.pending=s}}u.lanes|=t;s=u.alternate;null!==s&&(s.lanes|=t);$a(u.return,t,n);o.lanes|=t;break}s=s.next}}else if(10===u.tag)i=u.type===n.type?null:u.child;else if(18===u.tag){i=u.return;if(null===i)throw Error(a(341));i.lanes|=t;o=i.alternate;null!==o&&(o.lanes|=t);$a(i,t,n);i=u.sibling}else i=u.child;if(null!==i)i.return=u;else for(i=u;null!==i;){if(i===n){i=null;break}u=i.sibling;if(null!==u){u.return=i.return;i=u;break}i=i.return}u=i}Wi(e,n,l.children,t);n=n.child}return n;case 9:return l=n.type,r=n.pendingProps.children,Ka(n,t),l=qa(l),r=r(l),n.flags|=1,Wi(e,n,r,t),n.child;case 14:return r=n.type,l=Va(r,n.pendingProps),l=Va(r.type,l),ji(e,n,r,l,t);case 15:return $i(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Va(r,l),so(e,n),n.tag=1,ea(r)?(e=!0,la(n)):e=!1,Ka(n,t),du(n,r,l),mu(n,r,l,t),Gi(null,n,r,!0,e,t);case 19:return oo(e,n,t);case 22:return Ki(e,n,t)}throw Error(a(156,n.tag))};function lc(e,n){return Ze(e,n)}function ac(e,n,t,r){this.tag=e;this.key=t;this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null;this.index=0;this.ref=null;this.pendingProps=n;this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null;this.mode=r;this.subtreeFlags=this.flags=0;this.deletions=null;this.childLanes=this.lanes=0;this.alternate=null}function uc(e,n,t,r){return new ac(e,n,t,r)}function ic(e){e=e.prototype;return!(!e||!e.isReactComponent)}function oc(e){if("function"===typeof e)return ic(e)?1:0;if(void 0!==e&&null!==e){e=e.$$typeof;if(e===L)return 11;if(e===D)return 14}return 2}function sc(e,n){var t=e.alternate;null===t?(t=uc(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null);t.flags=e.flags&14680064;t.childLanes=e.childLanes;t.lanes=e.lanes;t.child=e.child;t.memoizedProps=e.memoizedProps;t.memoizedState=e.memoizedState;t.updateQueue=e.updateQueue;n=e.dependencies;t.dependencies=null===n?null:{lanes:n.lanes,firstContext:n.firstContext};t.sibling=e.sibling;t.index=e.index;t.ref=e.ref;return t}function cc(e,n,t,r,l,u){var i=2;r=e;if("function"===typeof e)ic(e)&&(i=1);else if("string"===typeof e)i=5;else e:switch(e){case _:return fc(t.children,l,u,n);case N:i=8;l|=8;break;case z:return e=uc(12,t,n,l|2),e.elementType=z,e.lanes=u,e;case M:return e=uc(13,t,n,l),e.elementType=M,e.lanes=u,e;case F:return e=uc(19,t,n,l),e.elementType=F,e.lanes=u,e;case O:return dc(t,l,u,n);default:if("object"===typeof e&&null!==e)switch(e.$$typeof){case P:i=10;break e;case T:i=9;break e;case L:i=11;break e;case D:i=14;break e;case R:i=16;r=null;break e}throw Error(a(130,null==e?e:typeof e,""))}n=uc(i,t,n,l);n.elementType=e;n.type=r;n.lanes=u;return n}function fc(e,n,t,r){e=uc(7,e,r,n);e.lanes=t;return e}function dc(e,n,t,r){e=uc(22,e,r,n);e.elementType=O;e.lanes=t;e.stateNode={isHidden:!1};return e}function pc(e,n,t){e=uc(6,e,null,n);e.lanes=t;return e}function mc(e,n,t){n=uc(4,null!==e.children?e.children:[],e.key,n);n.lanes=t;n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation};return n}function hc(e,n,t,r,l){this.tag=n;this.containerInfo=e;this.finishedWork=this.pingCache=this.current=this.pendingChildren=null;this.timeoutHandle=-1;this.callbackNode=this.pendingContext=this.context=null;this.callbackPriority=0;this.eventTimes=Cn(0);this.expirationTimes=Cn(-1);this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0;this.entanglements=Cn(0);this.identifierPrefix=r;this.onRecoverableError=l;this.mutableSourceEagerHydrationData=null}function gc(e,n,t,r,l,a,u,i,o){e=new hc(e,n,t,i,o);1===n?(n=1,!0===a&&(n|=8)):n=0;a=uc(3,null,null,n);e.current=a;a.stateNode=e;a.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null};eu(a);return e}function vc(e,n,t){var r=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null;return{$$typeof:C,key:null==r?null:""+r,children:e,containerInfo:n,implementation:t}}function yc(e){if(!e)return Yl;e=e._reactInternals;e:{if($e(e)!==e||1!==e.tag)throw Error(a(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(ea(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(null!==n);throw Error(a(171))}if(1===e.tag){var t=e.type;if(ea(t))return ra(e,t,n)}return n}function bc(e,n,t,r,l,a,u,i,o){e=gc(t,r,!0,e,l,a,u,i,o);e.context=yc(null);t=e.current;r=_s();l=Ns(t);a=tu(r,l);a.callback=void 0!==n&&null!==n?n:null;ru(t,a,l);e.current.lanes=l;_n(e,l,r);Ps(e,r);return e}function kc(e,n,t,r){var l=n.current,a=_s(),u=Ns(l);t=yc(t);null===n.context?n.context=t:n.pendingContext=t;n=tu(a,u);n.payload={element:e};r=void 0===r?null:r;null!==r&&(n.callback=r);e=ru(l,n,u);null!==e&&(zs(e,l,u,a),lu(e,l,u));return u}function wc(e){e=e.current;if(!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Sc(e,n){e=e.memoizedState;if(null!==e&&null!==e.dehydrated){var t=e.retryLane;e.retryLane=0!==t&&t<n?t:n}}function xc(e,n){Sc(e,n);(e=e.alternate)&&Sc(e,n)}function Ec(){return null}var Cc="function"===typeof reportError?reportError:function(e){console.error(e)};function _c(e){this._internalRoot=e}Nc.prototype.render=_c.prototype.render=function(e){var n=this._internalRoot;if(null===n)throw Error(a(409));kc(e,n,null,null)};Nc.prototype.unmount=_c.prototype.unmount=function(){var e=this._internalRoot;if(null!==e){this._internalRoot=null;var n=e.containerInfo;Is((function(){kc(null,e,null,null)}));n[Ol]=null}};function Nc(e){this._internalRoot=e}Nc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Dn();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Wn.length&&0!==n&&n<Wn[t].priority;t++);Wn.splice(t,0,e);0===t&&qn(e)}};function zc(e){return!(!e||1!==e.nodeType&&9!==e.nodeType&&11!==e.nodeType)}function Pc(e){return!(!e||1!==e.nodeType&&9!==e.nodeType&&11!==e.nodeType&&(8!==e.nodeType||" react-mount-point-unstable "!==e.nodeValue))}function Tc(){}function Lc(e,n,t,r,l){if(l){if("function"===typeof r){var a=r;r=function(){var e=wc(u);a.call(e)}}var u=bc(n,r,e,0,null,!1,!1,"",Tc);e._reactRootContainer=u;e[Ol]=u.current;cl(8===e.nodeType?e.parentNode:e);Is();return u}for(;l=e.lastChild;)e.removeChild(l);if("function"===typeof r){var i=r;r=function(){var e=wc(o);i.call(e)}}var o=gc(e,0,!1,null,null,!1,!1,"",Tc);e._reactRootContainer=o;e[Ol]=o.current;cl(8===e.nodeType?e.parentNode:e);Is((function(){kc(n,o,t,r)}));return o}function Mc(e,n,t,r,l){var a=t._reactRootContainer;if(a){var u=a;if("function"===typeof l){var i=l;l=function(){var e=wc(u);i.call(e)}}kc(n,u,e,l)}else u=Lc(t,n,e,l,r);return wc(u)}Ln=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=bn(n.pendingLanes);0!==t&&(zn(n,t|1),Ps(n,tn()),0===(es&6)&&(ms=tn()+500,fa()))}break;case 13:Is((function(){var n=Za(e,1);if(null!==n){var t=_s();zs(n,e,1,t)}})),xc(e,1)}};Mn=function(e){if(13===e.tag){var n=Za(e,134217728);if(null!==n){var t=_s();zs(n,e,134217728,t)}xc(e,134217728)}};Fn=function(e){if(13===e.tag){var n=Ns(e),t=Za(e,n);if(null!==t){var r=_s();zs(t,e,n,r)}xc(e,n)}};Dn=function(){return Pn};Rn=function(e,n){var t=Pn;try{return Pn=e,n()}finally{Pn=t}};Ce=function(e,n,t){switch(n){case"input":te(e,t);n=t.name;if("radio"===t.type&&null!=n){for(t=e;t.parentNode;)t=t.parentNode;t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]');for(n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var l=Wl(r);if(!l)throw Error(a(90));G(r);te(r,l)}}}break;case"textarea":se(e,t);break;case"select":n=t.value,null!=n&&ue(e,!!t.multiple,n,!1)}};Le=Os;Me=Is;var Fc={usingClientEntryPoint:!1,Events:[Bl,Hl,Wl,Pe,Te,Os]},Dc={findFiberByHostInstance:Al,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"};var Rc={bundleType:Dc.bundleType,version:Dc.version,rendererPackageName:Dc.rendererPackageName,rendererConfig:Dc.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:x.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){e=Xe(e);return null===e?null:e.stateNode},findFiberByHostInstance:Dc.findFiberByHostInstance||Ec,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__){var Oc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Oc.isDisabled&&Oc.supportsFiber)try{cn=Oc.inject(Rc),fn=Oc}catch(Ic){}}n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fc;n.createPortal=function(e,n){var t=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;if(!zc(n))throw Error(a(200));return vc(e,n,null,t)};n.createRoot=function(e,n){if(!zc(e))throw Error(a(299));var t=!1,r="",l=Cc;null!==n&&void 0!==n&&(!0===n.unstable_strictMode&&(t=!0),void 0!==n.identifierPrefix&&(r=n.identifierPrefix),void 0!==n.onRecoverableError&&(l=n.onRecoverableError));n=gc(e,1,!1,null,null,t,!1,r,l);e[Ol]=n.current;cl(8===e.nodeType?e.parentNode:e);return new _c(n)};n.findDOMNode=function(e){if(null==e)return null;if(1===e.nodeType)return e;var n=e._reactInternals;if(void 0===n){if("function"===typeof e.render)throw Error(a(188));e=Object.keys(e).join(",");throw Error(a(268,e))}e=Xe(n);e=null===e?null:e.stateNode;return e};n.flushSync=function(e){return Is(e)};n.hydrate=function(e,n,t){if(!Pc(n))throw Error(a(200));return Mc(null,e,n,!0,t)};n.hydrateRoot=function(e,n,t){if(!zc(e))throw Error(a(405));var r=null!=t&&t.hydratedSources||null,l=!1,u="",i=Cc;null!==t&&void 0!==t&&(!0===t.unstable_strictMode&&(l=!0),void 0!==t.identifierPrefix&&(u=t.identifierPrefix),void 0!==t.onRecoverableError&&(i=t.onRecoverableError));n=bc(n,null,e,1,null!=t?t:null,l,!1,u,i);e[Ol]=n.current;cl(e);if(r)for(e=0;e<r.length;e++)t=r[e],l=t._getVersion,l=l(t._source),null==n.mutableSourceEagerHydrationData?n.mutableSourceEagerHydrationData=[t,l]:n.mutableSourceEagerHydrationData.push(t,l);return new Nc(n)};n.render=function(e,n,t){if(!Pc(n))throw Error(a(200));return Mc(null,e,n,!1,t)};n.unmountComponentAtNode=function(e){if(!Pc(e))throw Error(a(40));return e._reactRootContainer?(Is((function(){Mc(null,null,e,!1,(function(){e._reactRootContainer=null;e[Ol]=null}))})),!0):!1};n.unstable_batchedUpdates=Os;n.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!Pc(t))throw Error(a(200));if(null==e||void 0===e._reactInternals)throw Error(a(38));return Mc(e,n,t,!1,r)};n.version="18.2.0-next-9e3b772b8-20220608"},
"40961":(e,n,t)=>{function r(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__==="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function"){return}if(false){}try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}if(true){r();e.exports=t(22551)}else{}},
"69982":(e,n,t)=>{if(true){e.exports=t(7463)}else{}},
"96540":(e,t,r)=>{if(true){e.exports=r(15287)}else{}}};const cache={};function req(id){if(id===44914)id=96540;if(cache[id])return cache[id].exports;const m={exports:{}};cache[id]=m;mods[id](m,m.exports,req);return m.exports;}window.React=req(96540);window.ReactDOM=req(40961);})();
(function(){const modules={"src/App.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = App;
const react_1 = __importDefault(require("react"));
const Login_jsx_1 = __importDefault(require("./pages/Login.jsx"));
const WorkspaceView_jsx_1 = __importDefault(require("./WorkspaceView.jsx"));
const localStore_js_1 = require("./services/localStore.js");
const workspace_js_1 = require("./services/workspace.js");
const localCommands_js_1 = require("./services/localCommands.js");
function App({ router } = {}) {
    const [data, setData] = react_1.default.useState(localStore_js_1.load), [actorId, setActor] = react_1.default.useState(() => { try {
        return sessionStorage.getItem('fc-active');
    }
    catch {
        return null;
    } });
    const ref = react_1.default.useRef(data);
    const actor = data.accounts.find(a => a.id === actorId && (0, workspace_js_1.activeHierarchy)(data, a));
    const login = a => { sessionStorage.setItem('fc-active', a.id); setActor(a.id); router ? router.go('home') : location.hash = 'home'; };
    const logout = () => { sessionStorage.removeItem('fc-active'); setActor(null); router ? router.go('home') : location.hash = 'home'; };
    const execute = (name, payload) => { const current = ref.current, identity = current.accounts.find(a => a.id === actorId && (0, workspace_js_1.activeHierarchy)(current, a)); if (!identity)
        throw Error('Session expired'); const next = (0, localCommands_js_1.applyLocalCommand)(current, identity, name, payload); (0, localStore_js_1.save)(next); ref.current = next; setData(next); };
    return actor ? react_1.default.createElement(WorkspaceView_jsx_1.default, { key: actor.id, router: router, actor: actor, data: data, s: (0, workspace_js_1.scope)(data, actor), execute: execute, logout: logout }) : react_1.default.createElement(Login_jsx_1.default, { data: data, onLogin: login });
}

},
"src/WorkspaceView.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = WorkspaceView;
const i18n_jsx_1 = require("./features/i18n.jsx");
const CompletionTools_jsx_1 = require("./features/CompletionTools.jsx");
const Analytics_jsx_1 = __importDefault(require("./features/Analytics.jsx"));
const BusinessTools_jsx_1 = require("./features/BusinessTools.jsx");
const LoanViews_jsx_1 = require("./features/LoanViews.jsx");
const WorkspaceTools_jsx_1 = require("./features/WorkspaceTools.jsx");
const react_1 = __importDefault(require("react"));
const Dashboard_jsx_1 = __importDefault(require("./pages/Dashboard.jsx"));
const Workspace_jsx_1 = require("./layouts/Workspace.jsx");
const Customers_jsx_1 = require("./pages/Customers.jsx");
const Products_jsx_1 = require("./pages/Products.jsx");
const Network_jsx_1 = require("./pages/Network.jsx");
const Finance_jsx_1 = require("./pages/Finance.jsx");
const Account_jsx_1 = require("./pages/Account.jsx");
const UI_jsx_1 = require("./components/UI.jsx");
const workspace_js_1 = require("./services/workspace.js");
function readRoute() { const [p, id] = location.hash.slice(1).replace(/^\//, '').split('/'); return { page: p || 'home', selected: id || null }; }
function WorkspaceView({ actor, s, data, execute, logout, mode = 'local', busy = false, router, adminApi }) {
    const [localRoute, setRoute] = react_1.default.useState(readRoute), [message, setMessage] = react_1.default.useState('');
    const route = router?.route || localRoute;
    react_1.default.useEffect(() => { if (router)
        return; const f = () => setRoute(readRoute()); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, [!!router]);
    const go = (page, selected = null) => { if (!(0, workspace_js_1.canPage)(actor, page)) {
        setMessage('This page is not available for your role.');
        return;
    } if (router)
        router.go(page, selected);
    else {
        setRoute({ page, selected });
        location.hash = page + (selected ? '/' + selected : '');
    } window.scrollTo(0, 0); };
    const pending = react_1.default.useRef(false);
    const run = async (name, payload, done) => { if (pending.current)
        return false; pending.current = true; try {
        await execute(name, payload);
        done?.();
        return true;
    }
    catch (e) {
        setMessage(e.message || 'Request failed');
        return false;
    }
    finally {
        pending.current = false;
    } };
    react_1.default.useEffect(() => { const f = e => { if (e.key === 'Escape')
        setMessage(''); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, []);
    const known = Object.values(workspace_js_1.nav).flat().includes(route.page) || Object.hasOwn(workspace_js_1.aliases, route.page);
    const page = (0, workspace_js_1.canPage)(actor, route.page) ? route.page : known ? 'forbidden' : 'notFound', selected = route.selected, ctx = { actor, s, data, page, selected, go, run, notice: setMessage, logout, mode, busy, adminApi };
    let View = Dashboard_jsx_1.default, props = { ctx };
    if (page === 'forbidden' || page === 'notFound')
        View = WorkspaceTools_jsx_1.Forbidden;
    else if (['customers', 'devices', 'locked', 'pending', 'active', 'removed'].includes(page))
        View = Customers_jsx_1.Customers;
    else if (page === 'details')
        View = Customers_jsx_1.Details;
    else if (page === 'add' || page === 'customerEdit') {
        View = Customers_jsx_1.CustomerForm;
        props.editing = page === 'customerEdit';
    }
    else if (page === 'products' || page === 'tvproducts') {
        View = Products_jsx_1.Products;
        if (page === 'tvproducts')
            props.ctx = { ...ctx, selected: 'TV' };
    }
    else if (page === 'product')
        View = Products_jsx_1.ProductDetails;
    else if (page === 'productAdd' || page === 'productEdit') {
        View = Products_jsx_1.ProductForm;
        props.editing = page === 'productEdit';
    }
    else if (page === 'inventory')
        View = Products_jsx_1.Inventory;
    else if (['network', 'staff', 'superdistributors', 'distributors', 'retailers'].includes(page)) {
        View = Network_jsx_1.Network;
        props.staff = page === 'staff';
        props.forcedRole = { superdistributors: 'Super Distributor', distributors: 'Distributor', retailers: 'Retailer' }[page];
    }
    else if (page === 'sales')
        View = LoanViews_jsx_1.SaleWizard;
    else if (page === 'installments' || page === 'loan')
        View = LoanViews_jsx_1.LoanInstallments;
    else if (page === 'collections' || page === 'payment')
        View = LoanViews_jsx_1.LoanCollections;
    else if (page === 'codes')
        View = Finance_jsx_1.Codes;
    else if (page === 'history')
        View = Finance_jsx_1.History;
    else if (page === 'wallet')
        View = Finance_jsx_1.Wallet;
    else if (page === 'support' || page === 'feedback')
        View = Account_jsx_1.Support;
    else if (page === 'notifications')
        View = Account_jsx_1.Notifications;
    else if (page === 'cashbook')
        View = BusinessTools_jsx_1.Cashbook;
    else if (page === 'audit')
        View = BusinessTools_jsx_1.AuditPage;
    else if (page === 'reports')
        View = Analytics_jsx_1.default;
    else if (page === 'profile')
        View = Account_jsx_1.Profile;
    else if (['myproducts', 'payments', 'receipts', 'agreement'].includes(page))
        View = Account_jsx_1.CustomerPortal;
    else if (['qr', 'runningqr', 'bulklock', 'bulkunlock', 'release', 'iphone', 'lockmessage', 'mandate', 'video', 'credit', 'advertisement'].includes(page))
        View = Account_jsx_1.ProviderPage;
    return react_1.default.createElement(i18n_jsx_1.LanguageContext.Provider, { value: data.settings?.[actor.id]?.language || 'English' },
        react_1.default.createElement(Workspace_jsx_1.Workspace, { ctx: ctx },
            busy && react_1.default.createElement("div", { className: "fc-busy", role: "status" }, "Saving changes\u2026"),
            react_1.default.createElement(WorkspaceTools_jsx_1.ErrorBoundary, { key: `${actor.id}:${page}:${selected || ''}` },
                mode === 'live' && ['support', 'feedback', 'myproducts'].includes(page) && (s.support?.phone || s.support?.email || s.support?.hours) && react_1.default.createElement("section", { className: "whitepanel" },
                    react_1.default.createElement("h3", null, "Business support"),
                    s.support.phone && react_1.default.createElement("p", null,
                        "Phone: ",
                        s.support.phone),
                    s.support.email && react_1.default.createElement("p", null,
                        "Email: ",
                        s.support.email),
                    s.support.hours && react_1.default.createElement("p", null,
                        "Service hours: ",
                        s.support.hours)),
                react_1.default.createElement(View, { ...props }),
                react_1.default.createElement(CompletionTools_jsx_1.CompletionTools, { ctx: ctx })),
            message && react_1.default.createElement("div", { className: "overlay", onClick: () => setMessage('') },
                react_1.default.createElement("section", { className: "dialog", role: "dialog", "aria-modal": "true", "aria-label": "Famous Communication notification", onClick: e => e.stopPropagation() },
                    react_1.default.createElement("h3", null, "Famous Communication"),
                    react_1.default.createElement("p", null, message),
                    react_1.default.createElement(UI_jsx_1.Button, { onClick: () => setMessage('') }, "Close")))));
}

},
"src/components/DeviceActionPanel.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = DeviceActionPanel;
const react_1 = __importDefault(require("react"));
const Icon_jsx_1 = require("./Icon.jsx");
const actions = [['EMI reminder by audio', 'bell', 'Play'], ['EMI reminder by screen', 'phone', 'Send'], ['Get location', 'pin', 'Request'], ['Get phone number', 'call', 'View'], ['Get location via message', 'message', 'Request'], ['Get offline contact number', 'call', 'View'], ['Reboot', 'refresh', 'Unavailable'], ["User’s location on/off", 'pin', 'Customer choice'], ['App lock', 'grid', 'Unavailable'], ['Call lock', 'call', 'Unavailable'], ['Camera lock', 'camera', 'Unavailable'], ['Set wallpaper', 'image', 'Preview'], ['USB lock / unlock', 'usb', 'Unavailable'], ['App hide', 'eye', 'Unavailable'], ['Activate/deactivate App', 'power', 'Review'], ['Reset password', 'key', 'Recovery'], ['User agreement', 'file', 'View'], ['Remove', 'trash', 'Review']];
const switches = new Set([7, 8, 9, 10, 11, 12, 13, 14]);
function DeviceActionPanel({ customer, go, notice }) {
    const [tab, setTab] = react_1.default.useState('Online'), [preview, setPreview] = react_1.default.useState({}), [expand, setExpand] = react_1.default.useState(false);
    const labels = ['Play', 'Send', 'Get', 'Get', 'Get', 'Get', 'Send', '', '', '', '', '', '', '', '', 'Set', 'Send', 'Remove'];
    function select(i) { if (i === 3)
        notice(customer.mobile || 'Not provided');
    else if (i === 5)
        notice(customer.alternate || 'Not provided');
    else if (i === 16)
        go('loan', customer.id);
    else if (i === 17)
        go('release', customer.id);
    else
        notice('No device command sent. Customer approval and supported official integration are required.'); }
    return react_1.default.createElement("section", { className: "fc-device" },
        react_1.default.createElement("div", { className: "tabs", role: "tablist", "aria-label": "Connectivity views" }, ['Online', 'Offline'].map(t => react_1.default.createElement("button", { key: t, role: "tab", "aria-selected": tab === t, className: tab === t ? 'selected' : '', onClick: () => setTab(t) }, t))),
        react_1.default.createElement("p", { className: "fc-device-note" }, "Interface preview only \u00B7 Device connection not verified"),
        tab === 'Online' ? react_1.default.createElement("div", { className: "actionlist" }, actions.map(([label, icon], i) => react_1.default.createElement(react_1.default.Fragment, { key: label },
            react_1.default.createElement("div", { className: "actionrow" },
                react_1.default.createElement("span", { className: "circle" },
                    react_1.default.createElement(Icon_jsx_1.Icon, { name: icon, size: 28 })),
                react_1.default.createElement("b", null, label),
                i === 8 && react_1.default.createElement("button", { className: "fc-drop", "aria-label": "App restriction information", "aria-expanded": expand, onClick: () => setExpand(!expand) }, "\u2304"),
                switches.has(i) ? react_1.default.createElement("button", { className: 'fc-switch ' + (preview[i] ? 'on' : 'off'), role: "switch", "aria-label": label + ' (preview only)', "aria-checked": !!preview[i], onClick: () => setPreview(p => ({ ...p, [i]: !p[i] })) },
                    react_1.default.createElement("span", { className: "knob" }),
                    react_1.default.createElement("span", null, preview[i] ? 'On' : 'Off')) : react_1.default.createElement("button", { className: 'fc-pill ' + (i === 17 ? 'remove' : ''), onClick: () => select(i) },
                    i !== 17 && react_1.default.createElement("span", null,
                        react_1.default.createElement(Icon_jsx_1.Icon, { name: i === 0 ? 'video' : i === 3 || i === 5 ? 'call' : icon, size: 16 })),
                    labels[i])),
            i === 8 && expand && react_1.default.createElement("p", { className: "fc-device-note" }, "No policy applied. Supported capabilities must be verified by the official provider.")))) : react_1.default.createElement("div", { className: "actionlist" }, ['Last verified connectivity', 'Last synchronization', 'Offline capability', 'Pending reviews'].map(t => react_1.default.createElement("div", { className: "actionrow", key: t },
            react_1.default.createElement("span", { className: "circle" },
                react_1.default.createElement(Icon_jsx_1.Icon, { name: "phone" })),
            react_1.default.createElement("b", null, t),
            react_1.default.createElement("span", { className: "fc-pill" }, "Not verified")))));
}

},
"src/components/Icon.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Icon = Icon;
const react_1 = __importDefault(require("react"));
const h = react_1.default.createElement;
const paths = { home: 'M3 11L12 3l9 8v10h-6v-7H9v7H3z', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-2a8 8 0 0 1 16 0v2z', users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-2a7 7 0 0 1 14 0v2M17 4a4 4 0 0 1 0 8m1 3a6 6 0 0 1 4 6', phone: 'M7 2h10v20H7zM10 19h4', call: 'M5 3l4 5-2 3c2 3 3 4 6 6l3-2 5 4-2 3C9 22 2 15 2 5z', bell: 'M4 17h16l-2-3V9a6 6 0 0 0-12 0v5zM9 20a3 3 0 0 0 6 0', key: 'M14 3a6 6 0 1 0 0 12l3 3h3v3h3v-5l-6-6a6 6 0 0 0-3-7z', lock: 'M5 11h14v11H5zM8 11V7a4 4 0 0 1 8 0v4', unlock: 'M5 11h14v11H5zM8 11V7a4 4 0 0 1 8 0', grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', qr: 'M2 2h8v8H2zM14 2h8v8h-8zM2 14h8v8H2zM14 14h3v3h5v5h-8z', file: 'M5 2h10l4 4v16H5zM14 2v6h5M8 12h8M8 16h8', calendar: 'M3 5h18v17H3zM3 10h18M7 2v6M17 2v6', wallet: 'M3 5h18v15H3zM15 10h7v6h-7z', trash: 'M3 5h18M8 5V2h8v3M5 5l1 17h12l1-17M10 9v9M14 9v9', pin: 'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13zM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', message: 'M3 3h18v14H9l-6 5zM7 8h10M7 12h7', refresh: 'M20 8A9 9 0 1 0 21 15M20 2v6h-6', camera: 'M3 6h5l2-3h4l2 3h5v15H3zM12 9a5 5 0 1 0 0 10 5 5 0 0 0 0-10z', image: 'M3 3h18v18H3zM3 18l6-7 5 5 3-3 4 5', usb: 'M12 22V2m-3 4 3-4 3 4M12 17l-6-5V8M12 13l6-5V5', eye: 'M2 12s5-7 10-7 10 7 10 7-5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', power: 'M12 2v10M7 5a9 9 0 1 0 10 0', search: 'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM15 15l7 7', tv: 'M2 3h20v15H2zM8 22h8M12 18v4', plus: 'M12 3v18M3 12h18', back: 'M15 4l-8 8 8 8', chevron: 'M9 4l8 8-8 8', check: 'M3 12l6 6L21 5', video: 'M3 3h18v18H3zM9 7l7 5-7 5z', support: 'M3 13v-2a9 9 0 0 1 18 0v2M3 12h4v7H3zM17 12h4v7h-4zM19 19l-4 3h-4', chart: 'M3 3v18h18M7 16v-5M12 16V7M17 16V4', box: 'M3 6l9-4 9 4v13l-9 4-9-4zM3 6l9 4 9-4M12 10v13' };
function Icon({ name = 'grid', size = 23 }) { return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d: paths[name] || paths.grid })); }

},
"src/components/UI.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.values = exports.date = exports.money = void 0;
exports.Button = Button;
exports.Heading = Heading;
exports.Card = Card;
exports.Shortcut = Shortcut;
exports.Row = Row;
exports.Table = Table;
exports.Field = Field;
exports.Search = Search;
exports.Status = Status;
exports.Empty = Empty;
exports.downloadCSV = downloadCSV;
const i18n_jsx_1 = require("../features/i18n.jsx");
const react_1 = __importDefault(require("react"));
const Icon_jsx_1 = require("./Icon.jsx");
const money = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n || 0);
exports.money = money;
const date = v => v ? new Date(v).toLocaleDateString('en-IN') : '—';
exports.date = date;
function Button({ children, onClick, kind = '', type = 'button', disabled = false }) { const t = (0, i18n_jsx_1.useT)(); return react_1.default.createElement("button", { type: type, className: 'btn ' + kind, onClick: onClick, disabled: disabled }, t(children)); }
function Heading({ title, subtitle, children, back }) { const t = (0, i18n_jsx_1.useT)(); return react_1.default.createElement("div", { className: "pagehead" },
    react_1.default.createElement("div", { className: "flex items-center gap-3 min-w-0" },
        back && react_1.default.createElement("button", { className: "iconbtn", onClick: back, "aria-label": "Back" },
            react_1.default.createElement(Icon_jsx_1.Icon, { name: "back" })),
        react_1.default.createElement("div", null,
            react_1.default.createElement("h2", null, t(title)),
            subtitle && react_1.default.createElement("p", { className: "muted" }, t(subtitle)))),
    react_1.default.createElement("div", { className: "flex flex-wrap gap-2 items-center" }, children)); }
function Card({ children, className = '' }) { return react_1.default.createElement("section", { className: 'whitepanel ' + className }, children); }
function Shortcut({ label, icon, onClick, detail }) { return react_1.default.createElement("button", { className: "shortcut", onClick: onClick },
    react_1.default.createElement("span", { className: "circle" },
        react_1.default.createElement(Icon_jsx_1.Icon, { name: icon, size: 30 })),
    react_1.default.createElement("span", null, label),
    detail && react_1.default.createElement("small", null, detail)); }
function Row({ icon, children }) { return react_1.default.createElement("div", { className: "info-row" },
    react_1.default.createElement("span", { className: "mini" },
        react_1.default.createElement(Icon_jsx_1.Icon, { name: icon, size: 18 })),
    react_1.default.createElement("span", null, children)); }
function cellText(v) { if (v == null)
    return ''; if (react_1.default.isValidElement(v))
    return typeof v.props.value === 'string' ? v.props.value : cellText(v.props.children); if (Array.isArray(v))
    return v.map(cellText).join(' '); return String(v); }
function Table({ heads, rows, empty = 'No records found' }) {
    const t = (0, i18n_jsx_1.useT)();
    const [q, setQ] = react_1.default.useState(''), [sort, setSort] = react_1.default.useState(null), [page, setPage] = react_1.default.useState(0), [size, setSize] = react_1.default.useState(10);
    const filtered = rows.filter(r => r.some(v => cellText(v).toLowerCase().includes(q.trim().toLowerCase())));
    if (sort)
        filtered.sort((a, b) => cellText(a[sort.index]).localeCompare(cellText(b[sort.index]), 'en-IN', { numeric: true }) * sort.dir);
    const pages = Math.max(1, Math.ceil(filtered.length / size)), current = Math.min(page, pages - 1), controls = rows.length > 5 || q;
    return react_1.default.createElement("section", { className: "fc-table-section" },
        controls && react_1.default.createElement("div", { className: "fc-table-tools" },
            react_1.default.createElement(Search, { value: q, onChange: v => { setQ(v); setPage(0); }, placeholder: "Filter table" }),
            react_1.default.createElement("label", null,
                "Rows ",
                react_1.default.createElement("select", { value: size, onChange: e => { setSize(+e.target.value); setPage(0); } }, [10, 25, 50].map(n => react_1.default.createElement("option", { key: n }, n))))),
        react_1.default.createElement("div", { className: "tablewrap" },
            react_1.default.createElement("table", null,
                react_1.default.createElement("thead", null,
                    react_1.default.createElement("tr", null, heads.map((x, i) => react_1.default.createElement("th", { key: i, "aria-sort": sort?.index === i ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none' },
                        react_1.default.createElement("button", { type: "button", className: "fc-sort", onClick: () => { setSort({ index: i, dir: sort?.index === i ? -sort.dir : 1 }); setPage(0); } },
                            t(x),
                            " ",
                            sort?.index === i ? (sort.dir === 1 ? '↑' : '↓') : ''))))),
                react_1.default.createElement("tbody", null, filtered.length ? filtered.slice(current * size, (current + 1) * size).map((r, i) => react_1.default.createElement("tr", { key: i }, r.map((x, j) => react_1.default.createElement("td", { key: j }, x)))) : react_1.default.createElement("tr", null,
                    react_1.default.createElement("td", { colSpan: heads.length, className: "text-center muted" }, t(empty)))))),
        controls && react_1.default.createElement("div", { className: "fc-table-tools" },
            react_1.default.createElement("small", null,
                filtered.length,
                " records \u00B7 Page ",
                current + 1,
                " of ",
                pages),
            react_1.default.createElement("div", null,
                react_1.default.createElement(Button, { kind: "outline", disabled: current === 0, onClick: () => setPage(current - 1) }, "Previous"),
                " ",
                react_1.default.createElement(Button, { kind: "outline", disabled: current + 1 >= pages, onClick: () => setPage(current + 1) }, "Next"))));
}
function Field({ label, name, type = 'text', value = '', options, required = true, min, max, readOnly = false, pattern, minLength, maxLength }) { const t = (0, i18n_jsx_1.useT)(); return react_1.default.createElement("label", null,
    t(label),
    options ? react_1.default.createElement("select", { "aria-label": t(label), name: name, defaultValue: value, required: required },
        !value && react_1.default.createElement("option", { value: "" },
            t('Select'),
            " ",
            t(label)),
        options.map(o => typeof o === 'string' ? react_1.default.createElement("option", { key: o, value: o }, t(o)) : react_1.default.createElement("option", { key: o.value, value: o.value }, o.label))) : type === 'textarea' ? react_1.default.createElement("textarea", { "aria-label": t(label), name: name, defaultValue: value, required: required, rows: 3, minLength: minLength, maxLength: maxLength || 2000 }) : react_1.default.createElement("input", { "aria-label": t(label), name: name, type: type, defaultValue: value, required: required, min: min, max: max, step: type === 'number' ? 'any' : undefined, readOnly: readOnly, pattern: pattern || (type === 'tel' && name === 'mobile' ? '[0-9]{10}' : undefined), minLength: minLength, maxLength: maxLength || (type === 'tel' ? 15 : type === 'number' ? undefined : 500), autoComplete: type === 'password' ? 'current-password' : type === 'tel' ? 'tel' : type === 'email' ? 'email' : undefined })); }
const values = e => Object.fromEntries(new FormData(e.currentTarget));
exports.values = values;
function Search({ value, onChange, placeholder = 'Search records' }) { const t = (0, i18n_jsx_1.useT)(); return react_1.default.createElement("div", { className: "searchbar" },
    react_1.default.createElement(Icon_jsx_1.Icon, { name: "search" }),
    react_1.default.createElement("input", { "aria-label": t(placeholder), placeholder: t(placeholder), value: value, onChange: e => onChange(e.target.value) })); }
function Status({ value }) { const t = (0, i18n_jsx_1.useT)(); return react_1.default.createElement("span", { className: 'pill ' + String(value).toLowerCase() }, t(value)); }
function Empty({ children = 'No records available' }) { const t = (0, i18n_jsx_1.useT)(); return react_1.default.createElement("div", { className: "whitepanel text-center muted py-8" }, t(children)); }
function downloadCSV(name, rows) { const csv = rows.map(r => r.map(v => '"' + String(v ?? '').replace(/^[\s]*[=+@-]/, "'$&").replaceAll('"', '""') + '"').join(',')).join('\n'); const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }

},
"src/data/fixtures.js":function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.actions = exports.catalog = exports.names = exports.roles = void 0;
exports.initialData = initialData;
exports.roles = ['Admin', 'Super Distributor', 'Distributor', 'Retailer', 'Staff', 'Customer'];
exports.names = ['Aarav Sharma', 'Ananya Singh', 'Rohan Verma', 'Priya Kumari', 'Aditya Kumar', 'Sneha Gupta', 'Vikram Yadav', 'Meera Joshi', 'Rahul Sinha', 'Kavya Patel', 'Imran Khan', 'Neha Roy', 'Nikhil Mishra', 'Pooja Jha', 'Arjun Das', 'Sana Ali', 'Amit Sahu', 'Divya Patel', 'Ravi Prasad', 'Ritu Kumari', 'Sameer Khan', 'Nisha Verma', 'Manish Gupta', 'Farah Ansari', 'Saurav Kumar', 'Tanvi Sinha', 'Pranav Jha', 'Alisha Khan', 'Harsh Vardhan', 'Riya Das', 'Kunal Prasad', 'Sakshi Thakur', 'Ishaan Roy', 'Muskan Kumari', 'Yash Gupta', 'Nazia Parveen', 'Mohit Saini', 'Swati Mishra', 'Devendra Yadav', 'Aditi Rao', 'Nitin Verma', 'Shreya Bose', 'Vivek Singh', 'Saba Noor', 'Akash Patel', 'Kritika Joshi', 'Raman Mehta', 'Ira Saxena', 'Anil Chauhan', 'Reena Devi', 'Kabir Ali', 'Jaya Nair', 'Akhil Menon', 'Nandini Iyer', 'Vijay Rao', 'Preeti Shah', 'Gaurav Das', 'Ayesha Siddiqui', 'Ajay Prasad', 'Rashmi Jha', 'Sanjay Kumar', 'Mansi Sinha', 'Omkar Mishra', 'Fatima Khan'];
exports.catalog = [['Samsung Galaxy A16', 'Mobile', 'Samsung', 14999, 24], ['Redmi 13 5G', 'Mobile', 'Redmi', 12999, 18], ['LG 43 Smart TV', 'TV', 'LG', 28999, 8], ['Samsung 253L Refrigerator', 'Refrigerator', 'Samsung', 24999, 5], ['IFB 7kg Washing Machine', 'Washing machine', 'IFB', 21999, 6], ['Voltas 1.5 Ton AC', 'AC', 'Voltas', 33999, 4], ['Luminous Eco Volt', 'Inverter', 'Luminous', 8999, 9], ['Exide 150Ah Battery', 'Battery', 'Exide', 11999, 12], ['Oppo K13', 'Mobile', 'Oppo', 17999, 15], ['Vivo Y29', 'Mobile', 'Vivo', 13999, 10], ['Realme 14x', 'Mobile', 'Realme', 14999, 7], ['Motorola G35', 'Mobile', 'Motorola', 9999, 14]];
const categoryVariants = { TV: [['LG 43 Smart TV', 'LG', 28999, 8], ['Samsung Crystal 43', 'Samsung', 32999, 5], ['Sony Bravia 43', 'Sony', 39999, 4]], Refrigerator: [['Samsung 253L Refrigerator', 'Samsung', 24999, 5], ['LG 260L Frost Free', 'LG', 27499, 6], ['Whirlpool 240L Refrigerator', 'Whirlpool', 22999, 8]], 'Washing machine': [['IFB 7kg Washing Machine', 'IFB', 21999, 6], ['LG 8kg Front Load', 'LG', 30999, 4], ['Samsung 7kg Top Load', 'Samsung', 18999, 8]], AC: [['Voltas 1.5 Ton AC', 'Voltas', 33999, 4], ['Blue Star 1.5 Ton AC', 'Blue Star', 36999, 3], ['Daikin 1.5 Ton AC', 'Daikin', 41999, 2]], Inverter: [['Luminous Eco Volt', 'Luminous', 8999, 9], ['Microtek UPS 900', 'Microtek', 7999, 10], ['Exide Home Inverter', 'Exide', 9499, 5]], Battery: [['Exide 150Ah Battery', 'Exide', 11999, 12], ['Amaron 150Ah Battery', 'Amaron', 12999, 8], ['Luminous 150Ah Battery', 'Luminous', 13999, 7]] };
exports.actions = [['EMI reminder by audio', 'bell', 'Play'], ['EMI reminder by screen', 'phone', 'Send'], ['Get location', 'pin', 'Request'], ['Get phone number', 'call', 'View'], ['Get location via message', 'message', 'Request'], ['Get offline contact number', 'call', 'View'], ['Reboot', 'refresh', 'Unavailable'], ["User’s location on/off", 'pin', 'Customer choice'], ['App lock', 'grid', 'Unavailable'], ['Call lock', 'call', 'Unavailable'], ['Camera lock', 'camera', 'Unavailable'], ['Set wallpaper', 'image', 'Preview'], ['USB lock / unlock', 'usb', 'Unavailable'], ['App hide', 'eye', 'Unavailable'], ['Activate/deactivate App', 'power', 'Review'], ['Reset password', 'key', 'Recovery'], ['User agreement', 'file', 'View'], ['Remove', 'trash', 'Review']];
const accounts = [['a', 'Admin', 'Zafar Alam', 'Famous Communication', null, 'Patna'], ['s', 'Super Distributor', 'Abhishek Sinha', 'Bihar Regional Network', 'a', 'Patna'], ['d', 'Distributor', 'Rakesh Kumar', 'Magadh Distribution', 's', 'Gaya'], ['r', 'Retailer', 'Tausif Alam', 'Famous Mobile Store', 'd', 'Patna'], ['t', 'Staff', 'Aman Kumar', 'Famous Mobile Store', 'r', 'Patna'], ['s2', 'Super Distributor', 'Rajesh Yadav', 'North Bihar Network', 'a', 'Muzaffarpur'], ['d2', 'Distributor', 'Naveen Gupta', 'Patna Distribution', 'a', 'Patna'], ['r2', 'Retailer', 'Ayesha Khan', 'City Mobile Hub', 'a', 'Patna'], ['r3', 'Retailer', 'Deepak Sahu', 'Bihar Electronics', 's', 'Hajipur'], ['d3', 'Distributor', 'Vishal Rai', 'Vaishali Distribution', 's', 'Hajipur'], ['r4', 'Retailer', 'Kiran Singh', 'Magadh Mobile Centre', 'd', 'Gaya']].map(([id, role, name, business, parent, city], i) => ({ id, role, name, business, parent, city, mobile: '600000' + String(i + 1).padStart(4, '0'), email: id + '@example.test', status: 'Active', password: 'Famous@123', joined: '2026-10-12' }));
function initialData() { const owners = accounts.filter(a => a.role !== 'Staff'); const products = owners.flatMap((a, i) => Array.from({ length: 8 }, (_, j) => { const mobiles = exports.catalog.filter(x => x[1] === 'Mobile'); const category = ['TV', 'Refrigerator', 'Washing machine', 'AC', 'Inverter', 'Battery'][j - 2]; const variant = category ? categoryVariants[category][i % 3] : null; const [name, cat, brand, price, stock] = variant ? [variant[0], category, variant[1], variant[2], variant[3]] : mobiles[(i * 2 + j) % mobiles.length]; return { id: `p-${a.id}-${j}`, owner: a.id, name, category: cat, brand, model: name, price: price + i * 100, cost: Math.floor(price * .8), stock: stock + i, sku: `FC-${a.id.toUpperCase()}-${101 + j}`, description: `${name} · Manufacturer warranty`, status: 'Active', creator: a.id === 'r' && j >= 5 ? 't' : a.id, created: '2026-11-02' }; })); const counts = [5, 6, 3, 7, 4, 3, 5, 4, 3, 5]; const customers = owners.flatMap((a, i) => Array.from({ length: counts[i] || 4 }, (_, j) => { const idx = counts.slice(0, i).reduce((a, b) => a + b, 0) + j; const p = products.find(p => p.id === `p-${a.id}-${j % 8}`); return { id: `c-${a.id}-${j}`, owner: a.id, creator: a.id === 'r' && j >= 5 ? 't' : a.id, name: exports.names[idx], mobile: '6001' + String(idx + 100).padStart(6, '0'), alternate: '6002' + String(idx + 100).padStart(6, '0'), city: a.city, address: `Ward ${j + 1}, ${a.city}, Bihar`, email: '', avatar: `assets/avatars/${idx}.png`, productId: p.id, model: p.name, imei: p.category === 'Mobile' ? `FC-${a.id.toUpperCase()}-${10001 + j}` : '', imei2: p.category === 'Mobile' ? `FC-${a.id.toUpperCase()}-${20001 + j}` : '', date: '2026-11-08', status: ['Active', 'Locked', 'Pending', 'Removed', 'Active', 'Pending', 'Active'][j], price: p.price, down: 3000, months: 6, paid: j === 0 ? 4000 : j === 1 ? 2000 : 0 }; })); const loginCustomers = customers.map((c, j) => ({ id: `u-${c.id}`, role: 'Customer', name: c.name, business: 'Personal account', parent: c.owner, customerId: c.id, mobile: c.mobile, password: 'Famous@123', status: 'Active' })); const codes = owners.flatMap((a, i) => Array.from({ length: 5 + i % 4 }, (_, j) => ({ id: `k-${a.id}-${j}`, owner: a.id, code: `FES-${a.id.toUpperCase()}-${(100001 + i * 100 + j).toString(16).toUpperCase()}`, status: j === 4 ? 'Reserved' : 'Available', date: '2026-12-01' }))); const wallet = owners.map((a, i) => ({ owner: a.id, balance: 25000 + i * 7500 })); const payments = customers.filter(c => c.paid > 0).map(c => ({ id: 'pay-' + c.id, owner: c.owner, customerId: c.id, amount: c.paid, method: 'Cash', reference: 'RC-' + c.id.toUpperCase(), date: '2026-12-01' })); return { accounts: [...accounts, ...loginCustomers], products, customers, codes, wallet, movements: [], payments, tickets: owners.map((a, i) => ({ id: `ticket-${a.id}`, owner: a.id, subject: i % 2 ? 'Installation assistance' : 'EMI statement enquiry', message: 'Please review the account and advise.', status: 'Open', date: '2026-12-03' })), notifications: owners.map(a => ({ id: `n-${a.id}`, owner: a.id, title: 'Welcome to Famous Communication', message: 'Your workspace is ready.', read: false })), settings: {} }; }

},
"src/features/AdminFinancingPlans.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = AdminFinancingPlans;
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const adminPlan_js_1 = require("./adminPlan.js");
function AdminFinancingPlans({ api, configuration = {}, settings = {}, agreements = [] }) { const [rows, setRows] = react_1.default.useState([]), [total, setTotal] = react_1.default.useState(0), [page, setPage] = react_1.default.useState(1), [tax, setTax] = react_1.default.useState(''), [message, setMessage] = react_1.default.useState(''), [busy, setBusy] = react_1.default.useState(false), [revision, reload] = react_1.default.useReducer(x => x + 1, 0); const lock = react_1.default.useRef(false); react_1.default.useEffect(() => { let active = true; const controller = new AbortController(); api('/financing-plans', { query: { page, limit: 20 }, signal: controller.signal }).then(r => { if (active) {
    setRows(r.data.rows);
    setTotal(r.data.total);
} }).catch(e => { if (active)
    setMessage(e.message); }); return () => { active = false; controller.abort(); }; }, [api, page, revision]); async function submit(path, body, form) { if (lock.current)
    return; lock.current = true; setBusy(true); setMessage(''); try {
    await api('/financing-plans' + path, { method: 'POST', body: { ...body, requestKey: crypto.randomUUID() } });
    form?.reset();
    setMessage('Saved by server. Only independently approved plans can be used for EMI checkout.');
    reload();
}
catch (e) {
    setMessage(e.message);
}
finally {
    lock.current = false;
    setBusy(false);
} } const latest = agreements.at(-1); return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("h3", null, "Authoritative financing plans & agreement terms"),
    react_1.default.createElement("p", null, "Draft preferences below are only starting values. Use an approved version to calculate and execute EMI sales; existing loan terms are never overwritten."),
    message && react_1.default.createElement("p", { role: "status" }, message),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Plan', 'Version', 'Method', 'Annual rate', 'Status', 'Actions'], rows: rows.map(r => [r.name, r.version, r.terms?.method, r.terms?.rateBps / 100 + '%', r.status, r.status === 'proposed' ? react_1.default.createElement("form", { key: r._id, onSubmit: e => { e.preventDefault(); if (window.confirm('Independently approve reviewed financing and tax terms?'))
                    submit('/' + r._id + '/approve', { confirmed: true, reference: (0, UI_jsx_1.values)(e).reference }, e.currentTarget); } },
                react_1.default.createElement(UI_jsx_1.Field, { name: "reference", label: "Independent approval reference", maxLength: 240 }),
                react_1.default.createElement(UI_jsx_1.Button, { type: "submit", disabled: busy }, "Approve")) : r.status === 'approved' ? react_1.default.createElement(UI_jsx_1.Button, { key: r._id, disabled: busy, onClick: () => { if (window.confirm('Retire this version for new checkouts?'))
                    submit('/' + r._id + '/retire', {}); } }, "Retire") : '—']) }),
    react_1.default.createElement("p", null,
        total,
        " plans \u00B7 Page ",
        page),
    react_1.default.createElement(UI_jsx_1.Button, { disabled: page === 1, onClick: () => setPage(n => n - 1) }, "Previous"),
    react_1.default.createElement(UI_jsx_1.Button, { disabled: page * 20 >= total, onClick: () => setPage(n => n + 1) }, "Next"),
    react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); try {
            submit('', (0, adminPlan_js_1.buildAdminPlan)((0, UI_jsx_1.values)(e)), e.currentTarget);
        }
        catch (err) {
            setMessage(err.message);
        } } },
        react_1.default.createElement("div", { className: "formgrid" },
            react_1.default.createElement(UI_jsx_1.Field, { name: "name", label: "Plan name", maxLength: 100 }),
            react_1.default.createElement(UI_jsx_1.Field, { name: "method", label: "Interest method", options: ['zero', 'flat', 'reducing'], value: configuration.interestMethod === 'zero-interest' ? 'zero' : ['flat', 'reducing'].includes(configuration.interestMethod) ? configuration.interestMethod : '' }),
            react_1.default.createElement(UI_jsx_1.Field, { name: "frequency", label: "Installment frequency", options: ['monthly', 'weekly', 'fortnightly'], value: "monthly" }),
            react_1.default.createElement(UI_jsx_1.Field, { name: "rate", label: "Annual interest %", type: "number", min: 0, max: 36, value: configuration.annualInterestPercent ?? '' }),
            react_1.default.createElement(UI_jsx_1.Field, { name: "minPeriods", label: "Minimum installments", type: "number", min: 1, max: 260, value: configuration.minTenure ?? '' }),
            react_1.default.createElement(UI_jsx_1.Field, { name: "maxPeriods", label: "Maximum installments", type: "number", min: 1, max: 260, value: configuration.maxTenure ?? '' }),
            react_1.default.createElement(UI_jsx_1.Field, { name: "minDown", label: "Minimum down payment %", type: "number", min: 0, max: 100 }),
            react_1.default.createElement(UI_jsx_1.Field, { name: "confirmationReference", label: "Reviewed commercial terms reference", maxLength: 240 })),
        react_1.default.createElement(UI_jsx_1.Field, { name: "agreementEn", label: "English loan agreement", type: "textarea", maxLength: 5000, value: latest?.text || '' }),
        react_1.default.createElement(UI_jsx_1.Field, { name: "agreementHi", label: "Hindi loan agreement", type: "textarea", maxLength: 5000 }),
        react_1.default.createElement("label", null,
            "Reviewed tax treatment",
            react_1.default.createElement("select", { name: "taxAndFees", value: tax, required: true, onChange: e => setTax(e.target.value) },
                react_1.default.createElement("option", { value: "" }, "Choose reviewed treatment"),
                react_1.default.createElement("option", { value: "none-confirmed" }, "Explicitly reviewed no-tax scope"),
                react_1.default.createElement("option", { value: "gst-confirmed" }, "GST-confirmed domestic B2C"))),
        tax === 'gst-confirmed' && react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("div", { className: "formgrid" },
                react_1.default.createElement(UI_jsx_1.Field, { name: "basis", label: "GST pricing basis", options: ['inclusive', 'exclusive'] }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "gstin", label: "Supplier GSTIN", value: settings.gst || '', maxLength: 15 }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "supplierName", label: "Supplier legal name", value: settings.name || '', maxLength: 160 }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "supplierAddress", label: "Supplier address", value: settings.address || '', maxLength: 500 }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "supplyCode", label: "Supply state code", pattern: "[0-9]{2}" }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "supplyState", label: "Supply state" }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "sku", label: "Exact product SKU" }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "hsn", label: "HSN", pattern: "[0-9]{4,8}" }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "productRate", label: "Product GST %", type: "number", min: 0, max: 100, value: configuration.taxPercent ?? '' }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "fee", label: "Processing fee (INR)", type: "number", min: 0, value: "0" }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "feeRate", label: "Processing fee GST %", type: "number", min: 0, max: 100, value: "0" }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "feeSac", label: "Fee SAC (if applicable)", required: false }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "taxReference", label: "Tax treatment confirmation reference", maxLength: 240 })),
            react_1.default.createElement("label", null,
                react_1.default.createElement("input", { type: "checkbox", name: "taxConfirmed", required: true }),
                " Independently confirmed domestic B2C, no cess, no mandatory e-invoice and reviewed interest tax treatment.")),
        react_1.default.createElement("label", null,
            react_1.default.createElement("input", { type: "checkbox", name: "confirmed", required: true }),
            " Reviewed own-business funding, own-business loan ownership and payment recipient, no external settlement and no mandatory device enrollment."),
        react_1.default.createElement(UI_jsx_1.Button, { type: "submit", disabled: busy }, "Create proposed financing plan"))); }

},
"src/features/AdminStage03.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminDashboard = AdminDashboard;
exports.AdminSettings = AdminSettings;
const react_1 = __importDefault(require("react"));
const AdminFinancingPlans_jsx_1 = __importDefault(require("./AdminFinancingPlans.jsx"));
const UI_jsx_1 = require("../components/UI.jsx");
const amountNames = new Set(['Outstanding EMI', "Today's collections", 'Wallet balance']);
const scopes = ['combined', 'direct', 'network'];
function useRead(api, path, query) { const [data, setData] = react_1.default.useState(null), [error, setError] = react_1.default.useState(''), [version, reload] = react_1.default.useReducer(x => x + 1, 0); const key = JSON.stringify(query || {}); react_1.default.useEffect(() => { const ctrl = new AbortController(); let active = true; setData(null); setError(''); api(path, { query: JSON.parse(key), signal: ctrl.signal }).then(r => { if (active)
    setData(r.data); }).catch(e => { if (active)
    setError(e.message); }); return () => { active = false; ctrl.abort(); }; }, [api, path, key, version]); return { data, error, reload, setData }; }
function AdminImage({ api, id, label }) { const [src, setSrc] = react_1.default.useState(null); react_1.default.useEffect(() => { let active = true, url; setSrc(null); if (id)
    api('/files/' + id).then(r => { if (!active || !['image/png', 'image/jpeg'].includes(r.data.mime))
        return; url = URL.createObjectURL(new Blob([Uint8Array.from(atob(r.data.base64), c => c.charCodeAt(0))], { type: r.data.mime })); setSrc(url); }).catch(() => { }); return () => { active = false; if (url)
    URL.revokeObjectURL(url); }; }, [api, id]); return src ? react_1.default.createElement("img", { src: src, alt: label, style: { maxWidth: '100%', maxHeight: 180, objectFit: 'contain' } }) : null; }
function Drilldown({ api, scope, range }) { const [kind, setKind] = react_1.default.useState('sales'), [page, setPage] = react_1.default.useState(1); const { data, error } = useRead(api, '/drilldown/' + kind, { scope, ...range, page, limit: 20 }); return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("h3", null, "Financial drilldown"),
    react_1.default.createElement("label", null,
        "Report",
        react_1.default.createElement("select", { value: kind, onChange: e => { setKind(e.target.value); setPage(1); } }, ['sales', 'loans', 'collections'].map(k => react_1.default.createElement("option", { key: k }, k)))),
    error ? react_1.default.createElement("p", { role: "alert" }, error) : !data ? react_1.default.createElement("p", null, "Loading report\u2026") : react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement(UI_jsx_1.Table, { heads: ['Reference / method', 'Amount outstanding / received', 'Date'], rows: data.rows.map(r => [r.invoiceLabel || r.accountNumber || r.method || '—', Number.isSafeInteger(r.outstandingAmount ?? r.amount) ? (0, UI_jsx_1.money)((r.outstandingAmount ?? r.amount) / 100) : '—', (0, UI_jsx_1.date)(r.createdAt)]) }),
        react_1.default.createElement("p", null,
            data.total,
            " records \u00B7 Page ",
            page),
        react_1.default.createElement(UI_jsx_1.Button, { disabled: page === 1, onClick: () => setPage(p => p - 1) }, "Previous"),
        react_1.default.createElement(UI_jsx_1.Button, { disabled: page * 20 >= data.total, onClick: () => setPage(p => p + 1) }, "Next"))); }
function AdminProviders({ api }) { const profiles = useRead(api, '/providers', { limit: 100 }), creds = useRead(api, '/provider-credentials'), [busy, setBusy] = react_1.default.useState(false), [message, setMessage] = react_1.default.useState(''); const lock = react_1.default.useRef(false), providers = ['android-financing', 'knox-guard', 'other-official']; async function submit(path, body, form) { if (lock.current)
    return; lock.current = true; setBusy(true); setMessage(''); try {
    await api(path, { method: 'POST', body: { ...body, requestKey: crypto.randomUUID() } });
    form?.reset();
    profiles.reload();
    creds.reload();
    setMessage('Saved by server. Provider connectivity is not verified.');
}
catch (e) {
    setMessage(e.message);
}
finally {
    lock.current = false;
    setBusy(false);
} } return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("h3", null, "Authorized provider configuration"),
    react_1.default.createElement("p", null, "Credential storage and revocation only. No enrollment, live restriction or provider verification is triggered."),
    [profiles.error, creds.error, message].filter(Boolean).map((m, i) => react_1.default.createElement("p", { key: i, role: "status" }, m)),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Provider', 'Profile', 'Status'], rows: (profiles.data?.rows || []).map(r => [r.provider, r.name, r.status]) }),
    react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); submit('/providers', (0, UI_jsx_1.values)(e), e.currentTarget); } },
        react_1.default.createElement(UI_jsx_1.Field, { name: "provider", label: "Provider", options: providers }),
        react_1.default.createElement(UI_jsx_1.Field, { name: "name", label: "Provider display name", maxLength: 100 }),
        react_1.default.createElement(UI_jsx_1.Field, { name: "reference", label: "Authorization reference", maxLength: 500 }),
        react_1.default.createElement(UI_jsx_1.Field, { name: "capabilityNotes", label: "Approved capabilities / notes", type: "textarea", maxLength: 1000 }),
        react_1.default.createElement(UI_jsx_1.Button, { type: "submit", disabled: busy }, "Save provider profile")),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Provider', 'Tenant credential', 'Vault', 'Action'], rows: (creds.data || []).map(r => [r.provider, r.tenantConfigured ? 'Stored' : 'Not stored', r.vaultReady ? 'Configured' : 'Unavailable', r.tenantConfigured ? react_1.default.createElement(UI_jsx_1.Button, { key: r.provider, disabled: busy, onClick: () => { if (window.confirm('Revoke stored credential?'))
                    submit('/provider-credentials/revoke', { provider: r.provider, revision: String(r.revision) }); } }, "Revoke") : '—']) }),
    react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); submit('/provider-credentials', (0, UI_jsx_1.values)(e), e.currentTarget); } },
        react_1.default.createElement(UI_jsx_1.Field, { name: "provider", label: "Provider", options: providers }),
        react_1.default.createElement(UI_jsx_1.Field, { name: "secret", label: "Authorized credential", type: "password", minLength: 8, maxLength: 4096 }),
        react_1.default.createElement(UI_jsx_1.Button, { disabled: busy || !creds.data?.some(x => x.vaultReady), type: "submit" }, "Save encrypted credential"))); }
function AdminSecurity({ api }) { const [setup, setSetup] = react_1.default.useState(null), [message, setMessage] = react_1.default.useState(''), [busy, setBusy] = react_1.default.useState(false); const lock = react_1.default.useRef(false); async function run(path, body, form) { if (lock.current)
    return; lock.current = true; setBusy(true); setMessage(''); try {
    const r = await api('/security/' + path, { method: 'POST', body });
    form.reset();
    if (path === 'mfa/setup') {
        setSetup(r.data);
        setMessage('Enter the new key into your authenticator and confirm within five minutes.');
    }
    else {
        setSetup(null);
        setMessage('Updated. All sessions were revoked; sign in again.');
    }
}
catch (e) {
    setMessage(e.message);
}
finally {
    lock.current = false;
    setBusy(false);
} } return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("h3", null, "Administrator security"),
    message && react_1.default.createElement("p", { role: "status" }, message),
    react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); run('password', (0, UI_jsx_1.values)(e), e.currentTarget); } },
        react_1.default.createElement(UI_jsx_1.Field, { name: "currentPassword", label: "Current password", type: "password" }),
        react_1.default.createElement(UI_jsx_1.Field, { name: "newPassword", label: "New password", type: "password", minLength: 12, maxLength: 128 }),
        react_1.default.createElement(UI_jsx_1.Button, { disabled: busy, type: "submit" }, "Change password and revoke sessions")),
    react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); run('mfa/setup', (0, UI_jsx_1.values)(e), e.currentTarget); } },
        react_1.default.createElement(UI_jsx_1.Field, { name: "password", label: "Password for MFA rotation", type: "password" }),
        react_1.default.createElement(UI_jsx_1.Field, { name: "currentCode", label: "Current authenticator code", pattern: "[0-9]{6}", maxLength: 6 }),
        react_1.default.createElement(UI_jsx_1.Button, { disabled: busy, type: "submit" }, "Prepare new authenticator")),
    setup && react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); run('mfa/confirm', { ...(0, UI_jsx_1.values)(e), setupToken: setup.setupToken }, e.currentTarget); } },
        react_1.default.createElement("p", null,
            "Private authenticator key (do not share): ",
            react_1.default.createElement("code", null, setup.secret)),
        react_1.default.createElement(UI_jsx_1.Field, { name: "password", label: "Password", type: "password" }),
        react_1.default.createElement(UI_jsx_1.Field, { name: "newCode", label: "New authenticator code", pattern: "[0-9]{6}", maxLength: 6 }),
        react_1.default.createElement(UI_jsx_1.Button, { disabled: busy, type: "submit" }, "Confirm rotation"),
        react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => setSetup(null) }, "Hide key / cancel"))); }
function AdminSessions({ api }) { const { data, error, reload } = useRead(api, '/sessions'), [message, setMessage] = react_1.default.useState(''), [busy, setBusy] = react_1.default.useState(false); return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("h3", null, "Active administrator sessions"),
    error && react_1.default.createElement("p", { role: "alert" }, error),
    message && react_1.default.createElement("p", { role: "status" }, message),
    react_1.default.createElement(UI_jsx_1.Button, { onClick: reload }, "Refresh sessions"),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Channel', 'Started', 'Expires', 'MFA', 'Action'], rows: (data?.rows || []).map(r => [r.channel, (0, UI_jsx_1.date)(r.createdAt), (0, UI_jsx_1.date)(r.expiresAt), r.mfaVerified ? 'Verified' : 'Not verified', r.current ? 'Current session' : react_1.default.createElement(UI_jsx_1.Button, { key: r._id, disabled: busy, onClick: async () => { if (!window.confirm('Revoke this session?'))
                    return; setBusy(true); try {
                    await api('/sessions/' + r._id + '/revoke', { method: 'POST', body: {} });
                    setMessage('Session revoked');
                    reload();
                }
                catch (e) {
                    setMessage(e.message);
                }
                finally {
                    setBusy(false);
                } } }, "Revoke")]) }),
    react_1.default.createElement("h3", null, "Recent account security events"),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Event', 'Outcome', 'Date'], rows: (data?.history || []).map(r => [r.event, r.outcome, (0, UI_jsx_1.date)(r.createdAt)]) })); }
function AdminDashboard({ ctx }) { const [scope, setScope] = react_1.default.useState('combined'), [range, setRange] = react_1.default.useState({}), [banner, setBanner] = react_1.default.useState(0); const { data, error, reload } = useRead(ctx.adminApi, '/dashboard', { scope, ...range }); const banners = data?.banners || []; return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement("div", { className: "purple hero" },
        react_1.default.createElement(AdminImage, { api: ctx.adminApi, id: data?.logoId, label: "Business logo" }),
        react_1.default.createElement("small", null, "Platform administration"),
        react_1.default.createElement("h1", null, "EMI Finance & Device Management"),
        react_1.default.createElement("p", null,
            ctx.actor.name,
            " \u00B7 ",
            ctx.actor.business)),
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Main Admin Dashboard", subtitle: "Database-backed business overview" },
        react_1.default.createElement(UI_jsx_1.Button, { onClick: () => ctx.go('profile') }, "Business settings"),
        react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: reload }, "Refresh")),
    react_1.default.createElement(UI_jsx_1.Card, null,
        react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); setRange(Object.fromEntries(Object.entries((0, UI_jsx_1.values)(e)).filter(([, v]) => v))); } },
            react_1.default.createElement("div", { className: "formgrid" },
                react_1.default.createElement("label", null,
                    "Business scope",
                    react_1.default.createElement("select", { value: scope, onChange: e => { setScope(e.target.value); setBanner(0); } }, scopes.map(v => react_1.default.createElement("option", { key: v, value: v }, v[0].toUpperCase() + v.slice(1))))),
                react_1.default.createElement(UI_jsx_1.Field, { label: "From (sales and partner registrations)", name: "from", type: "date", required: false }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "To", name: "to", type: "date", required: false })),
            react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Apply date range"))),
    error ? react_1.default.createElement("p", { role: "alert" }, error) : !data ? react_1.default.createElement("p", { role: "status" }, "Loading verified records\u2026") : react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement("div", { className: "stats" }, data.metrics.map(m => react_1.default.createElement("div", { key: m.name, className: "stat" },
            react_1.default.createElement("small", null, m.name),
            react_1.default.createElement("strong", null, m.value === null ? '—' : amountNames.has(m.name) ? (0, UI_jsx_1.money)(m.value / 100) : m.value),
            m.reason && react_1.default.createElement("small", null, m.reason)))),
        react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Wallet overview"),
            data.fes.wallet ? react_1.default.createElement("p", null,
                "Available: ",
                (0, UI_jsx_1.money)(data.fes.wallet.available / 100),
                " \u00B7 Reserved: ",
                (0, UI_jsx_1.money)(data.fes.wallet.reserved / 100)) : react_1.default.createElement("p", null, "No wallet balance available.")),
        banners.length > 0 && react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement(AdminImage, { api: ctx.adminApi, id: banners[banner % banners.length].imageId, label: "Dashboard banner" }),
            react_1.default.createElement("h3", null, banners[banner % banners.length].title),
            react_1.default.createElement("p", null, banners[banner % banners.length].message),
            react_1.default.createElement(UI_jsx_1.Button, { onClick: () => setBanner(n => n + 1) }, "Next banner"))),
    react_1.default.createElement(Drilldown, { key: JSON.stringify([scope, range]), api: ctx.adminApi, scope: scope, range: range }),
    react_1.default.createElement("h3", { className: "section-title" }, "Quick actions"),
    react_1.default.createElement("div", { className: "shortcuts" }, [['Network', 'users', 'network'], ['Customers', 'user', 'customers'], ['Inventory', 'box', 'inventory'], ['Collections', 'wallet', 'collections'], ['FES codes', 'key', 'codes'], ['Notifications', 'bell', 'notifications'], ['Business settings', 'file', 'profile']].map(([label, icon, page]) => react_1.default.createElement(UI_jsx_1.Shortcut, { key: page, label: label, icon: icon, onClick: () => ctx.go(page) })))); }
const fields = [['name', 'Business name'], ['email', 'Business email'], ['phone', 'Business phone'], ['address', 'Address'], ['gst', 'GSTIN'], ['supportPhone', 'Support phone'], ['supportEmail', 'Support email'], ['serviceHours', 'Service hours'], ['invoicePrefix', 'Invoice prefix'], ['agreement', 'Agreement text'], ['notificationTemplate', 'Notification template'], ['preferences', 'Preferences']];
function AdminSettings({ api }) { const settings = useRead(api, '/settings'), extra = useRead(api, '/extra'), files = useRead(api, '/files'), audit = useRead(api, '/audit', { limit: 20 }); const [error, setError] = react_1.default.useState(''), [message, setMessage] = react_1.default.useState(''), [busy, setBusy] = react_1.default.useState(false); const lock = react_1.default.useRef(false); async function save(path, body, target, method = 'PUT') { if (lock.current)
    return false; lock.current = true; setBusy(true); setError(''); setMessage(''); try {
    const r = await api(path, { method, body });
    target.setData(r.data);
    audit.reload();
    setMessage('Saved by server');
    return true;
}
catch (e) {
    setError(e.message);
    return false;
}
finally {
    lock.current = false;
    setBusy(false);
} } const s = settings.data, x = extra.data; return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Admin business settings", subtitle: "Revision-protected business configuration" }),
    react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => { settings.reload(); extra.reload(); files.reload(); audit.reload(); } }, "Reload all settings"),
    [error, settings.error, extra.error, files.error, audit.error].filter(Boolean).map((v, i) => react_1.default.createElement("p", { key: i, role: "alert" }, v)),
    message && react_1.default.createElement("p", { role: "status" }, message),
    s && react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Business profile"),
            react_1.default.createElement("form", { key: s.revision, className: "form", onSubmit: e => { e.preventDefault(); save('/settings', { revision: s.revision, settings: (0, UI_jsx_1.values)(e) }, settings); } },
                react_1.default.createElement("div", { className: "formgrid" }, fields.map(([name, label]) => react_1.default.createElement(UI_jsx_1.Field, { key: name, name: name, label: label, value: s.settings[name] || '', required: name === 'name', type: ['agreement', 'notificationTemplate'].includes(name) ? 'textarea' : 'text', maxLength: name === 'agreement' ? 6000 : undefined }))),
                react_1.default.createElement(UI_jsx_1.Button, { type: "submit", disabled: busy }, "Save profile"))),
        react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Dashboard banners"),
            s.banners.map(b => react_1.default.createElement("form", { key: b.id + ':' + s.revision, className: "form", onSubmit: e => { e.preventDefault(); const v = (0, UI_jsx_1.values)(e); save('/banners', { revision: s.revision, operation: 'edit', id: b.id, banner: { title: v.title, message: v.message, active: v.active === 'on' } }, settings, 'POST'); } },
                react_1.default.createElement(UI_jsx_1.Field, { name: "title", label: "Title", value: b.title }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "message", label: "Message", value: b.message, required: false }),
                react_1.default.createElement("label", null,
                    react_1.default.createElement("input", { type: "checkbox", name: "active", defaultChecked: b.active }),
                    " Active"),
                react_1.default.createElement(UI_jsx_1.Button, { type: "submit", disabled: busy }, "Save banner"),
                ['up', 'down', 'remove'].map(operation => react_1.default.createElement(UI_jsx_1.Button, { key: operation, kind: "outline", disabled: busy, onClick: () => save('/banners', { revision: s.revision, operation, id: b.id }, settings, 'POST') }, operation)))),
            react_1.default.createElement("form", { className: "form", onSubmit: async (e) => { e.preventDefault(); const form = e.currentTarget, v = (0, UI_jsx_1.values)(e); if (await save('/banners', { revision: s.revision, operation: 'add', banner: { title: v.title, message: v.message, active: v.active === 'on' } }, settings, 'POST'))
                    form.reset(); } },
                react_1.default.createElement(UI_jsx_1.Field, { name: "title", label: "New banner title" }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "message", label: "Message", required: false }),
                react_1.default.createElement("label", null,
                    react_1.default.createElement("input", { type: "checkbox", name: "active", defaultChecked: true }),
                    " Active"),
                react_1.default.createElement(UI_jsx_1.Button, { type: "submit", disabled: busy }, "Add banner")))),
    x && react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Bank details"),
            react_1.default.createElement("p", null,
                "Stored account: ",
                x.bankLast4 ? '••••' + x.bankLast4 : 'Not configured'),
            react_1.default.createElement("form", { className: "form", onSubmit: async (e) => { e.preventDefault(); const form = e.currentTarget; if (await save('/bank', { revision: x.revision, bank: (0, UI_jsx_1.values)(e) }, extra))
                    form.reset(); } },
                react_1.default.createElement(UI_jsx_1.Field, { name: "holder", label: "Account holder" }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "account", label: "Account number", type: "password", pattern: "[0-9]{6,18}" }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "ifsc", label: "IFSC", pattern: "[A-Z]{4}0[A-Z0-9]{6}" }),
                react_1.default.createElement(UI_jsx_1.Button, { type: "submit", disabled: busy }, "Save encrypted bank details"))),
        react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Financial and notification configuration (draft)"),
            react_1.default.createElement("p", null, "These values do not activate financial rules or provider actions."),
            react_1.default.createElement("form", { key: x.revision, className: "form", onSubmit: e => { e.preventDefault(); const configuration = (0, UI_jsx_1.values)(e); for (const k of ['taxPercent', 'annualInterestPercent', 'minTenure', 'maxTenure'])
                    configuration[k] = configuration[k] === '' ? null : Number(configuration[k]); save('/configuration', { revision: x.revision, configuration }, extra); } },
                ['taxPercent', 'annualInterestPercent', 'minTenure', 'maxTenure'].map(k => react_1.default.createElement(UI_jsx_1.Field, { key: k, name: k, label: k, type: "number", min: 0, required: false, value: x.configuration[k] ?? '' })),
                react_1.default.createElement(UI_jsx_1.Field, { name: "interestMethod", label: "Interest method", options: ['unconfirmed', 'flat', 'reducing', 'zero-interest'], value: x.configuration.interestMethod || 'unconfirmed' }),
                ['invoiceFooter', 'notificationEnglish', 'notificationHindi'].map(k => react_1.default.createElement(UI_jsx_1.Field, { key: k, name: k, label: k, type: "textarea", required: false, value: x.configuration[k] || '' })),
                react_1.default.createElement(UI_jsx_1.Button, { type: "submit", disabled: busy }, "Save configuration draft")),
            react_1.default.createElement("p", null,
                "Next invoice sequence: ",
                x.invoiceNext)),
        react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Publish bilingual in-app EMI reminder text"),
            react_1.default.createElement("p", null, "The verified amount and due date remain authoritative. This optional text is appended only to in-app reminders; SMS and other external templates remain provider-controlled."),
            react_1.default.createElement("form", { key: 'reminder:' + x.revision, className: "form", onSubmit: e => { e.preventDefault(); const v = (0, UI_jsx_1.values)(e); save('/reminder-template', { revision: x.revision, confirmed: v.confirmed === 'on', en: v.en, hi: v.hi }, extra); } },
                react_1.default.createElement(UI_jsx_1.Field, { name: "en", label: "English reminder text", value: x.notificationPublished?.en || '', required: false, maxLength: 500 }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "hi", label: "Hindi reminder text", value: x.notificationPublished?.hi || '', required: false, maxLength: 500 }),
                react_1.default.createElement("label", null,
                    react_1.default.createElement("input", { type: "checkbox", name: "confirmed", required: true }),
                    " Publish this text to customer in-app reminders (empty clears)."),
                react_1.default.createElement(UI_jsx_1.Button, { type: "submit", disabled: busy }, "Publish reminder text"))),
        react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Agreement versions"),
            react_1.default.createElement(UI_jsx_1.Table, { heads: ['Version', 'Created', 'Status'], rows: x.agreements.map(a => [a.version, (0, UI_jsx_1.date)(a.createdAt), a.status]) }),
            react_1.default.createElement("form", { className: "form", onSubmit: async (e) => { e.preventDefault(); const form = e.currentTarget; if (await save('/agreements', { revision: x.revision, text: (0, UI_jsx_1.values)(e).text }, extra, 'POST'))
                    form.reset(); } },
                react_1.default.createElement(UI_jsx_1.Field, { name: "text", label: "New agreement draft", type: "textarea", maxLength: 6000 }),
                react_1.default.createElement(UI_jsx_1.Button, { type: "submit", disabled: busy }, "Create version"))),
        react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Logo and documents"),
            react_1.default.createElement("form", { className: "form", onSubmit: async (e) => { e.preventDefault(); const form = e.currentTarget, v = (0, UI_jsx_1.values)(e), file = v.file; if (!file?.size || file.size > 2 * 1024 * 1024) {
                    setError('Choose a file up to 2 MB');
                    return;
                } try {
                    const bytes = new Uint8Array(await file.arrayBuffer());
                    let binary = '';
                    for (let i = 0; i < bytes.length; i += 8192)
                        binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
                    if (await save('/files', { revision: x.revision, kind: v.kind, bannerId: v.bannerId, name: file.name, mime: file.type, base64: btoa(binary) }, extra, 'POST')) {
                        files.reload();
                        form.reset();
                    }
                }
                catch (e) {
                    setError(e.message);
                } } },
                react_1.default.createElement(UI_jsx_1.Field, { name: "kind", label: "File category", options: ['logo', 'document', 'banner'], value: "document" }),
                react_1.default.createElement(UI_jsx_1.Field, { name: "bannerId", label: "Banner (for banner images)", options: (s?.banners || []).map(b => ({ value: b.id, label: b.title })), required: false }),
                react_1.default.createElement("label", null,
                    "File",
                    react_1.default.createElement("input", { name: "file", type: "file", accept: "image/png,image/jpeg,application/pdf", required: true })),
                react_1.default.createElement(UI_jsx_1.Button, { type: "submit", disabled: busy }, "Upload")),
            react_1.default.createElement(UI_jsx_1.Table, { heads: ['Name', 'Type', 'Created', 'File'], rows: (files.data || []).map(f => [f.name, f.kind, (0, UI_jsx_1.date)(f.createdAt), react_1.default.createElement(UI_jsx_1.Button, { key: f._id, onClick: async () => { try {
                            const r = await api('/files/' + f._id);
                            const blob = new Blob([Uint8Array.from(atob(r.data.base64), c => c.charCodeAt(0))], { type: r.data.mime });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = r.data.name;
                            a.click();
                            setTimeout(() => URL.revokeObjectURL(url), 1000);
                        }
                        catch (e) {
                            setError(e.message);
                        } } }, "Download")]) }))),
    x && s && react_1.default.createElement(AdminFinancingPlans_jsx_1.default, { api: api, configuration: x.configuration, settings: s.settings, agreements: x.agreements }),
    react_1.default.createElement(AdminProviders, { api: api }),
    react_1.default.createElement(AdminSecurity, { api: api }),
    react_1.default.createElement(AdminSessions, { api: api }),
    audit.data && react_1.default.createElement(UI_jsx_1.Card, null,
        react_1.default.createElement("h3", null, "Recent server audit events"),
        react_1.default.createElement(UI_jsx_1.Table, { heads: ['Date', 'Event', 'Outcome'], rows: audit.data.rows.map(a => [(0, UI_jsx_1.date)(a.createdAt), a.event, a.outcome]) }))); }

},
"src/features/Analytics.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsSummary = AnalyticsSummary;
exports.default = Analytics;
const xlsx_js_1 = require("./xlsx.js");
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const loanBook_js_1 = require("./loanBook.js");
const today = () => new Date().toISOString().slice(0, 10);
function AnalyticsSummary({ s }) { const [months, setMonths] = react_1.default.useState(6); const periods = Array.from({ length: months }, (_, i) => { const d = new Date(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() - months + 1 + i); return d.toISOString().slice(0, 7); }); const bars = periods.map(key => ({ key, sales: s.loans.filter(l => String(l.created || l.date).startsWith(key)).reduce((n, l) => n + l.price, 0), collections: s.payments.filter(p => String(p.date).startsWith(key)).reduce((n, p) => n + p.amount, 0) })); const max = Math.max(1, ...bars.flatMap(b => [b.sales, b.collections])); return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("div", { className: "fc-toolbar" },
        react_1.default.createElement("h3", null, "Sales & collection analytics"),
        react_1.default.createElement("label", null,
            "Period ",
            react_1.default.createElement("select", { value: months, onChange: e => setMonths(+e.target.value) },
                react_1.default.createElement("option", { value: 3 }, "3 months"),
                react_1.default.createElement("option", { value: 6 }, "6 months"),
                react_1.default.createElement("option", { value: 12 }, "12 months")))),
    react_1.default.createElement("div", { className: "fc-chart", "aria-label": "Sales and collections chart" }, bars.map(b => react_1.default.createElement("div", { className: "fc-bar-group", key: b.key },
        react_1.default.createElement("div", { className: "fc-bars" },
            react_1.default.createElement("span", { style: { height: (b.sales / max * 100) + '%' }, title: (0, UI_jsx_1.money)(b.sales) }),
            react_1.default.createElement("span", { style: { height: (b.collections / max * 100) + '%' }, title: (0, UI_jsx_1.money)(b.collections) })),
        react_1.default.createElement("small", null, b.key.slice(2))))),
    react_1.default.createElement("p", { className: "muted" }, "Dark purple: sales \u00B7 light purple: recorded collections"),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Month', 'Sales', 'Collections'], rows: bars.map(b => [b.key, (0, UI_jsx_1.money)(b.sales), (0, UI_jsx_1.money)(b.collections)]) })); }
function Analytics({ ctx }) { const { s } = ctx, [start, setStart] = react_1.default.useState(''), [end, setEnd] = react_1.default.useState(''), [status, setStatus] = react_1.default.useState('All'); const loans = s.loans.filter(l => { const day = String(l.created || l.date).slice(0, 10); return (!start || day >= start) && (!end || day <= end) && (status === 'All' || (status === 'Open' ? (0, loanBook_js_1.loanBalance)(l) > 0 : (0, loanBook_js_1.loanBalance)(l) === 0)); }); const rows = loans.map(l => [l.name, l.model, l.id, l.total, l.paid, (0, loanBook_js_1.loanBalance)(l), (0, loanBook_js_1.loanBalance)(l) > 0 ? 'Open' : 'Settled']); const overdue = loans.reduce((n, l) => n + (0, loanBook_js_1.loanSchedule)(l).filter(r => r.due < today()).reduce((a, r) => a + Math.max(0, r.amount - r.paid), 0), 0); return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Reports & analytics", subtitle: "Own business records" },
        react_1.default.createElement(UI_jsx_1.Button, { onClick: () => (0, UI_jsx_1.downloadCSV)('loan-report.csv', [['Customer', 'Product', 'Loan ID', 'Total payable', 'Paid', 'Outstanding', 'Status'], ...rows]) }, "Export Excel-compatible CSV"),
        react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => (0, xlsx_js_1.downloadXlsx)('loan-report.xlsx', [['Customer', 'Product', 'Loan ID', 'Total payable', 'Paid', 'Outstanding', 'Status'], ...rows]) }, "Export Excel XLSX"),
        react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => window.print() }, "Print / PDF")),
    react_1.default.createElement(UI_jsx_1.Card, null,
        react_1.default.createElement("div", { className: "formgrid" },
            react_1.default.createElement("label", null,
                "Sale date from",
                react_1.default.createElement("input", { type: "date", value: start, onChange: e => setStart(e.target.value) })),
            react_1.default.createElement("label", null,
                "Sale date to",
                react_1.default.createElement("input", { type: "date", value: end, onChange: e => setEnd(e.target.value) })),
            react_1.default.createElement("label", null,
                "Account status",
                react_1.default.createElement("select", { value: status, onChange: e => setStatus(e.target.value) }, ['All', 'Open', 'Settled'].map(v => react_1.default.createElement("option", { key: v }, v))))),
        start && end && start > end && react_1.default.createElement("p", { role: "alert" }, "Start date must not exceed end date.")),
    react_1.default.createElement("div", { className: "stats" }, [['Loan accounts', loans.length], ['Total payable', (0, UI_jsx_1.money)(loans.reduce((n, l) => n + l.total, 0))], ['Outstanding', (0, UI_jsx_1.money)(loans.reduce((n, l) => n + (0, loanBook_js_1.loanBalance)(l), 0))], ['Overdue', (0, UI_jsx_1.money)(overdue)]].map(([k, v]) => react_1.default.createElement("div", { key: k, className: "stat" },
        react_1.default.createElement("small", null, k),
        react_1.default.createElement("strong", null, v)))),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Customer', 'Product', 'Loan ID', 'Total payable', 'Paid', 'Outstanding', 'Status'], rows: rows.map(r => [...r.slice(0, 3), ...r.slice(3, 6).map(UI_jsx_1.money), r[6]]) }),
    react_1.default.createElement(AnalyticsSummary, { s: s }),
    react_1.default.createElement("h3", null, "Inventory valuation"),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Product', 'Stock', 'Cost', 'Value'], rows: s.products.map(p => [p.name, p.stock, (0, UI_jsx_1.money)(p.cost), (0, UI_jsx_1.money)(p.cost * p.stock)]) }),
    react_1.default.createElement("h3", null, "Staff collection attribution"),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Staff', 'Recorded payments', 'Amount'], rows: s.staff.map(a => [a.name, s.payments.filter(p => p.creator === a.id).length, (0, UI_jsx_1.money)(s.payments.filter(p => p.creator === a.id).reduce((n, p) => n + p.amount, 0))]) })); }

},
"src/features/BusinessTools.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BusinessSettings = BusinessSettings;
exports.Cashbook = Cashbook;
exports.AuditPage = AuditPage;
exports.DeviceReviews = DeviceReviews;
const AdminStage03_jsx_1 = require("./AdminStage03.jsx");
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
function BusinessSettings({ ctx }) { if (ctx.actor.role === 'Admin' && ctx.mode === 'live')
    return react_1.default.createElement(AdminStage03_jsx_1.AdminSettings, { api: ctx.adminApi }); const b = ctx.data.settings[ctx.actor.id]?.business || {}; return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("h3", null, "Business settings"),
    react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); ctx.run('business.settings', (0, UI_jsx_1.values)(e), () => ctx.notice('Business settings saved')); } },
        react_1.default.createElement("div", { className: "formgrid" },
            react_1.default.createElement(UI_jsx_1.Field, { label: "Shop name", name: "shopName", value: b.shopName || ctx.actor.business }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Address", name: "address", value: b.address, required: false }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "GSTIN", name: "gstin", value: b.gstin, required: false }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Support phone", name: "supportPhone", value: b.supportPhone, required: false }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Invoice prefix", name: "invoicePrefix", value: b.invoicePrefix || 'FC', required: false }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Bank name", name: "bankName", value: b.bankName, required: false }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Account last four digits", name: "accountLast4", value: b.accountLast4, required: false }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "IFSC", name: "ifsc", value: b.ifsc, required: false })),
        react_1.default.createElement("p", { className: "muted" }, "No account secrets or payment credentials. Backend validation and invoice generation will be required."),
        react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Save business settings"))); }
function Cashbook({ ctx }) { const [day, setDay] = react_1.default.useState(new Date().toISOString().slice(0, 10)); const payments = ctx.s.payments.filter(p => String(p.date).slice(0, 10) === day), expenses = (ctx.s.expenses || []).filter(p => p.date === day); const cashIn = payments.filter(p => p.method === 'Cash').reduce((n, p) => n + p.amount, 0), cashOut = expenses.filter(p => p.method === 'Cash').reduce((n, p) => n + p.amount, 0); const rows = [...payments.map(p => ['Collection', p.reference, p.method, p.amount, 0]), ...expenses.map(p => [p.category, p.reference, p.method, 0, p.amount])]; return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Cashbook & expenses", subtitle: "Business journal \u00B7 recorded entries, not bank reconciliation" },
        react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => (0, UI_jsx_1.downloadCSV)('cashbook-' + day + '.csv', [['Type', 'Reference', 'Method', 'Receipt', 'Expense'], ...rows]) }, "Export CSV"),
        react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => window.print() }, "Print / PDF")),
    react_1.default.createElement("label", null,
        "Journal date",
        react_1.default.createElement("input", { className: "input", type: "date", value: day, onChange: e => setDay(e.target.value) })),
    react_1.default.createElement("div", { className: "stats mt-4" }, [['Cash receipts', cashIn], ['Cash expenses', cashOut], ['Net cash movement', cashIn - cashOut]].map(([label, n]) => react_1.default.createElement("div", { className: "stat", key: label },
        react_1.default.createElement("small", null, label),
        react_1.default.createElement("strong", null, (0, UI_jsx_1.money)(n))))),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Type', 'Reference', 'Method', 'Receipt', 'Expense'], rows: rows.map(r => [...r.slice(0, 3), (0, UI_jsx_1.money)(r[3]), (0, UI_jsx_1.money)(r[4])]) }),
    react_1.default.createElement(UI_jsx_1.Card, null,
        react_1.default.createElement("h3", null, "Record expense"),
        react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); const form = e.currentTarget; ctx.run('expense.create', (0, UI_jsx_1.values)(e), () => form.reset()); } },
            react_1.default.createElement("div", { className: "formgrid" },
                react_1.default.createElement(UI_jsx_1.Field, { label: "Date", name: "date", type: "date", value: day }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Category", name: "category", options: ['Rent', 'Salary', 'Transport', 'Utilities', 'Other'] }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Amount", name: "amount", type: "number", min: 0.01 }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Payment method", name: "method", options: ['Cash', 'UPI', 'Bank transfer'] }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Reference", name: "reference" }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Description", name: "memo" })),
            react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Record expense")),
        react_1.default.createElement("p", null, "Opening cash, physical reconciliation and general ledger posting require the backend. No actual payout is made."))); }
function AuditPage({ ctx }) { const rows = (ctx.s.audit || []).slice().reverse(); return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Activity log", subtitle: "Recorded workspace operations" }),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Time', 'Role', 'Operation', 'Record ID'], rows: rows.map(r => [(0, UI_jsx_1.date)(r.date) + ' ' + new Date(r.date).toLocaleTimeString('en-IN'), r.role, r.action, r.targetId || '—']) }),
    react_1.default.createElement("p", { className: "muted" }, "Local mode history is not tamper-proof. Server audit logs are required in production.")); }
function DeviceReviews({ ctx, customer }) { return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement("p", null, "Compatibility, consent and enrollment are unverified. A review does not apply any device policy."),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Review type', 'Requested', 'Status'], rows: (ctx.s.deviceReviews || []).filter(r => r.customerId === customer.id).map(r => [r.type, (0, UI_jsx_1.date)(r.date), react_1.default.createElement(UI_jsx_1.Status, { value: r.status })]) }),
    react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); const form = e.currentTarget; ctx.run('deviceReview.create', { ...(0, UI_jsx_1.values)(e), customerId: customer.id }, () => form.reset()); } },
        react_1.default.createElement(UI_jsx_1.Field, { label: "Review type", name: "type", options: ['Compatibility review', 'Enrollment review', 'Release review', 'Consent review'] }),
        react_1.default.createElement(UI_jsx_1.Field, { label: "Review reason", name: "note", type: "textarea" }),
        react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Create review request"))); }

},
"src/features/CatalogueMasters.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = CatalogueMasters;
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const catalogue_js_1 = require("./catalogue.js");
function CatalogueMasters({ ctx }) { const [edit, setEdit] = react_1.default.useState(null), [kind, setKind] = react_1.default.useState('Category'); const rows = ctx.s.catalogueMasters || []; if (['Customer', 'Staff'].includes(ctx.actor.role))
    return null; const current = rows.find(x => x.id === edit); return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("h3", null, "Catalogue master records"),
    react_1.default.createElement("p", { className: "muted" }, "Manage your own categories, brands and suppliers. Archived records retain historical product references."),
    react_1.default.createElement("form", { key: edit || kind, className: "form", onSubmit: e => { e.preventDefault(); const f = e.currentTarget; ctx.run('catalogue.save', { ...(0, UI_jsx_1.values)(e), kind, id: edit }, () => { setEdit(null); f.reset(); }); } },
        react_1.default.createElement("div", { className: "formgrid" },
            react_1.default.createElement("label", null,
                "Master type",
                react_1.default.createElement("select", { value: kind, disabled: !!edit, onChange: e => setKind(e.target.value) }, catalogue_js_1.masterKinds.map(k => react_1.default.createElement("option", { key: k }, k)))),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Master name", name: "name", value: current?.name }),
            kind === 'Supplier' && react_1.default.createElement(UI_jsx_1.Field, { label: "Supplier contact", name: "contact", value: current?.contact, required: false })),
        react_1.default.createElement("div", { className: "flex gap-2" },
            react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, edit ? 'Save master changes' : 'Add master record'),
            edit && react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => setEdit(null) }, "Cancel edit"))),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Type', 'Name', 'Contact', 'Status', 'Actions'], rows: rows.map(r => [r.kind, r.name, r.contact || '—', r.status, react_1.default.createElement("div", { className: "flex gap-2" },
                react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => { setKind(r.kind); setEdit(r.id); } }, "Edit"),
                react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => { if (window.confirm(`${r.status === 'Active' ? 'Archive' : 'Restore'} ${r.name}?`))
                        ctx.run('catalogue.save', { id: r.id, operation: r.status === 'Active' ? 'archive' : 'restore' }); } }, r.status === 'Active' ? 'Archive' : 'Restore'))]) })); }

},
"src/features/CompletionTools.jsx":function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewRequests = ReviewRequests;
exports.AccountingSummary = AccountingSummary;
exports.CompletionTools = CompletionTools;
const DocumentPreview_jsx_1 = __importDefault(require("./DocumentPreview.jsx"));
const FinancialStatements_jsx_1 = __importStar(require("./FinancialStatements.jsx"));
const CatalogueMasters_jsx_1 = __importDefault(require("./CatalogueMasters.jsx"));
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const reviewRequests_js_1 = require("./reviewRequests.js");
const loanBook_js_1 = require("./loanBook.js");
function ReviewRequests({ ctx, area }) { if (!['Admin', 'Super Distributor', 'Distributor', 'Retailer'].includes(ctx.actor.role))
    return null; const rows = (ctx.s.reviewRequests || []).filter(r => r.area === area); return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("h3", null, ({ wallet: 'Wallet service requests', installments: 'Loan lifecycle requests', inventory: 'Catalogue & stock administration', support: 'Dispute & escalation requests' })[area]),
    react_1.default.createElement("p", { className: "muted" },
        "Requests only. No balance, stock, loan terms or provider state is changed. ",
        ctx.mode === 'local' ? 'Stored in this browser; not submitted externally.' : 'Server review and authorization required.'),
    react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); const f = e.currentTarget; ctx.run('review.create', { ...(0, UI_jsx_1.values)(e), area }, () => f.reset()); } },
        react_1.default.createElement("div", { className: "formgrid" },
            react_1.default.createElement(UI_jsx_1.Field, { label: "Request type", name: "type", options: reviewRequests_js_1.reviewTypes[area] }),
            area === 'installments' && react_1.default.createElement(UI_jsx_1.Field, { label: "Loan account", name: "target", options: ctx.s.loans.map(l => ({ value: l.id, label: l.name + ' · ' + l.model })) }),
            area === 'support' && react_1.default.createElement(UI_jsx_1.Field, { label: "Ticket", name: "target", options: ctx.s.tickets.map(t => ({ value: t.id, label: t.subject || t.id })) }),
            ['wallet', 'installments'].includes(area) && react_1.default.createElement(UI_jsx_1.Field, { label: "Requested amount (optional)", name: "amount", type: "number", min: 0.01, required: false }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Reason / details", name: "note", type: "textarea" })),
        react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Save review request")),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Type', 'Reference', 'Amount', 'Date', 'Status', 'Actions'], rows: rows.map(r => [r.type, r.target || '—', r.amount == null ? '—' : (0, UI_jsx_1.money)(r.amount), (0, UI_jsx_1.date)(r.date), r.status, r.status === 'Draft — not submitted to provider' ? react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => { if (window.confirm('Cancel this draft request?'))
                    ctx.run('review.cancel', { id: r.id }); } }, "Cancel draft") : '—']) })); }
function AccountingSummary({ ctx }) { const { s } = ctx; const sum = (a, k) => a.reduce((n, x) => n + Number(x[k] || 0), 0); const received = sum(s.payments, 'amount'), expenses = sum(s.expenses || [], 'amount'), outstanding = s.loans.reduce((n, l) => n + (0, loanBook_js_1.loanBalance)(l), 0), overdue = s.loans.reduce((n, l) => n + (0, loanBook_js_1.loanSchedule)(l).filter(r => r.due < new Date().toISOString().slice(0, 10)).reduce((v, r) => v + Math.max(0, r.amount - r.paid), 0), 0); const rows = [['Recorded collections', received], ['Recorded expenses', expenses], ['Recorded net cash movement (all methods)', received - expenses], ['Contractual outstanding', outstanding], ['Past-due installments', overdue]]; return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("h3", null, "Financial overview"),
    react_1.default.createElement("p", { className: "muted" }, "Recorded operational amounts only. Not a reconciled general ledger, profit/loss statement or balance sheet."),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Metric', 'Amount'], rows: rows.map(([a, b]) => [a, (0, UI_jsx_1.money)(b)]) }),
    react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => (0, UI_jsx_1.downloadCSV)('financial-overview.csv', [['Metric', 'Amount'], ...rows]) }, "Export financial overview")); }
function CompletionTools({ ctx }) { const area = ({ loan: 'installments', payment: 'installments' })[ctx.page] || ctx.page; return react_1.default.createElement(react_1.default.Fragment, null,
    area === 'wallet' && react_1.default.createElement(FinancialStatements_jsx_1.WalletHistory, { ctx: ctx }),
    ['cashbook', 'reports'].includes(area) && react_1.default.createElement(FinancialStatements_jsx_1.default, { ctx: ctx }),
    area === 'inventory' && react_1.default.createElement(CatalogueMasters_jsx_1.default, { ctx: ctx }),
    reviewRequests_js_1.reviewTypes[area] && react_1.default.createElement(ReviewRequests, { ctx: ctx, area: area }),
    ['cashbook', 'reports'].includes(area) && react_1.default.createElement(AccountingSummary, { ctx: ctx }),
    ['installments', 'receipts', 'agreement'].includes(area) && react_1.default.createElement(DocumentPreview_jsx_1.default, { ctx: ctx })); }

},
"src/features/CustomerOverview.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = CustomerOverview;
const BusinessTools_jsx_1 = require("./BusinessTools.jsx");
const loanBook_js_1 = require("./loanBook.js");
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const workspace_js_1 = require("../services/workspace.js");
function CustomerOverview({ ctx, customer: c }) {
    const [tab, setTab] = react_1.default.useState('Overview');
    const payments = ctx.s.payments.filter(p => p.customerId === c.id);
    const product = ctx.s.products.find(p => p.id === c.productId);
    const loans = ctx.s.loans.filter(l => l.customerId === c.id);
    return react_1.default.createElement(UI_jsx_1.Card, null,
        react_1.default.createElement("h3", null, "Customer 360\u00B0"),
        react_1.default.createElement("div", { className: "fc-pills" }, ['Overview', 'Loans', 'Products', 'Payments', 'Documents', 'Devices', 'Activity'].map(t => react_1.default.createElement(UI_jsx_1.Button, { key: t, kind: t === tab ? '' : 'outline', onClick: () => setTab(t) }, t))),
        tab === 'Overview' ? react_1.default.createElement(UI_jsx_1.Table, { heads: ['Field', 'Value'], rows: [['Name', c.name], ['City', c.city], ['Address', c.address || '—'], ['Email', c.email || '—'], ['Outstanding', (0, UI_jsx_1.money)(loans.reduce((n, l) => n + (0, loanBook_js_1.loanBalance)(l), 0))]] }) : tab === 'Loans' ? react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement(UI_jsx_1.Table, { heads: ['Product', 'Price', 'Outstanding'], rows: loans.map(l => [l.model, (0, UI_jsx_1.money)(l.price), (0, UI_jsx_1.money)((0, loanBook_js_1.loanBalance)(l))]) }),
            loans.length > 0 && react_1.default.createElement(UI_jsx_1.Button, { onClick: () => ctx.go('loan', c.id) }, "Repayment schedule")) : tab === 'Products' ? react_1.default.createElement(UI_jsx_1.Table, { heads: ['Product', 'Category', 'Serial / IMEI'], rows: loans.map(l => [l.model, ctx.s.products.find(p => p.id === l.productId)?.category || '—', l.imei || 'Not applicable']) }) : tab === 'Payments' ? react_1.default.createElement(UI_jsx_1.Table, { heads: ['Reference', 'Amount', 'Method', 'Date'], rows: payments.map(p => [p.reference, (0, UI_jsx_1.money)(p.amount), p.method, (0, UI_jsx_1.date)(p.date)]) }) : tab === 'Devices' ? react_1.default.createElement(BusinessTools_jsx_1.DeviceReviews, { ctx: ctx, customer: c }) : tab === 'Documents' ? react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("p", null, "Signed agreements and invoices require backend document storage."),
            loans.length > 0 && react_1.default.createElement(UI_jsx_1.Button, { onClick: () => ctx.go('loan', c.id) }, "View account summary")) : react_1.default.createElement(UI_jsx_1.Table, { heads: ['Event', 'Date'], rows: [["Registration", (0, UI_jsx_1.date)(c.date)], ...payments.map(p => ['Local payment entry ' + p.reference, (0, UI_jsx_1.date)(p.date)])] }));
}

},
"src/features/DocumentPreview.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = DocumentPreview;
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const loanBook_js_1 = require("./loanBook.js");
const docTypes = ['Loan summary', 'Invoice preview', 'Collection statement', 'Receipt preview', 'Agreement preview'];
function DocTable({ heads, rows }) { return react_1.default.createElement("div", { className: "tablewrap" },
    react_1.default.createElement("table", null,
        react_1.default.createElement("thead", null,
            react_1.default.createElement("tr", null, heads.map(h => react_1.default.createElement("th", { key: h }, h)))),
        react_1.default.createElement("tbody", null,
            rows.map((r, i) => react_1.default.createElement("tr", { key: i }, r.map((v, j) => react_1.default.createElement("td", { key: j }, v)))),
            !rows.length && react_1.default.createElement("tr", null,
                react_1.default.createElement("td", { colSpan: heads.length }, "No records"))))); }
function DocumentPreview({ ctx }) {
    const [id, setId] = react_1.default.useState(ctx.s.loans[0]?.id || ''), [type, setType] = react_1.default.useState('Loan summary'), [paymentId, setPaymentId] = react_1.default.useState(''), [language, setLanguage] = react_1.default.useState('English');
    const l = ctx.s.loans.find(x => x.id === id);
    const payments = l ? ctx.s.payments.filter(p => p.loanId === l.id || (l.legacy && !p.loanId && p.customerId === l.customerId)) : [];
    const payment = payments.find(p => p.id === paymentId) || payments[0];
    const c = ctx.s.customers.find(x => x.id === l?.customerId);
    const product = ctx.s.products.find(x => x.id === l?.productId);
    const isCustomer = ctx.actor.role === 'Customer';
    const business = isCustomer ? (ctx.s.financingBusiness || {}) : (ctx.data.settings?.[ctx.actor.id]?.business || {});
    const hin = language === 'Hindi';
    const gstKnown = Number.isFinite(l?.productGst) && ['exclusive', 'inclusive'].includes(l?.taxMode) && !l?.legacy;
    const taxBase = gstKnown ? Math.round(l.price / (1 + l.productGst / 100) * 100) / 100 : null;
    const tax = gstKnown ? Math.round((l.price - taxBase) * 100) / 100 : null;
    return react_1.default.createElement(UI_jsx_1.Card, null,
        react_1.default.createElement("h3", null, "Document previews"),
        react_1.default.createElement("div", { className: "formgrid" },
            react_1.default.createElement("label", null,
                "Loan account",
                react_1.default.createElement("select", { value: id, onChange: e => { setId(e.target.value); setPaymentId(''); } },
                    react_1.default.createElement("option", { value: "" }, "Select loan"),
                    ctx.s.loans.map(x => react_1.default.createElement("option", { key: x.id, value: x.id },
                        x.name,
                        " \u00B7 ",
                        x.model)))),
            react_1.default.createElement("label", null,
                "Document type",
                react_1.default.createElement("select", { value: type, onChange: e => setType(e.target.value) }, docTypes.map(t => react_1.default.createElement("option", { key: t }, t)))),
            type === 'Receipt preview' && react_1.default.createElement("label", null,
                "Payment record",
                react_1.default.createElement("select", { value: payment?.id || '', onChange: e => setPaymentId(e.target.value) },
                    react_1.default.createElement("option", { value: "" }, "Select payment"),
                    payments.map(p => react_1.default.createElement("option", { key: p.id, value: p.id },
                        p.reference,
                        " \u00B7 ",
                        (0, UI_jsx_1.money)(p.amount))))),
            type === 'Agreement preview' && react_1.default.createElement("label", null,
                "Agreement language",
                react_1.default.createElement("select", { value: language, onChange: e => setLanguage(e.target.value) },
                    react_1.default.createElement("option", null, "English"),
                    react_1.default.createElement("option", null, "Hindi")))),
        l && react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("article", { className: "fc-print-document" },
                react_1.default.createElement("header", null,
                    react_1.default.createElement("h2", null, "Famous Communication"),
                    react_1.default.createElement("p", null, business.shopName || (!isCustomer ? ctx.actor.business : 'Financing business')),
                    business.address && react_1.default.createElement("p", null, business.address),
                    business.gstin && react_1.default.createElement("p", null,
                        "GSTIN: ",
                        business.gstin)),
                react_1.default.createElement("h3", null, type === 'Agreement preview' && hin ? 'ऋण समझौते का प्रारूप' : type),
                react_1.default.createElement("p", { className: "fc-document-warning" }, "UNVERIFIED PREVIEW \u2014 not an official invoice, receipt or signed agreement"),
                react_1.default.createElement("dl", null, [[hin ? 'ऋण खाता' : 'Account', l.id], [hin ? 'ग्राहक' : 'Customer', l.name], [hin ? 'उत्पाद' : 'Product', l.model], [hin ? 'तारीख' : 'Sale date', (0, UI_jsx_1.date)(l.created || l.date)], [hin ? 'मोबाइल' : 'Mobile', c?.mobile || '—'], ['SKU', product?.sku || '—'], ['IMEI / Serial', l.imei || 'Not applicable']].map(([k, v]) => react_1.default.createElement(react_1.default.Fragment, { key: k },
                    react_1.default.createElement("dt", null, k),
                    react_1.default.createElement("dd", null, v)))),
                type === 'Invoice preview' ? react_1.default.createElement(react_1.default.Fragment, null,
                    react_1.default.createElement(DocTable, { heads: ['Product', 'Quantity', 'Taxable amount', 'Recorded GST', 'Total'], rows: [[l.model, 1, gstKnown ? (0, UI_jsx_1.money)(taxBase) : 'Not recorded', gstKnown ? (0, UI_jsx_1.money)(tax) + ' (' + l.productGst + '%)' : 'Not recorded', (0, UI_jsx_1.money)(l.price)]] }),
                    react_1.default.createElement("p", null,
                        "Tax treatment: ",
                        gstKnown ? l.taxMode : 'Not recorded',
                        ". GST classification, place of supply, invoice numbering and registration verification require backend validation.")) : type === 'Receipt preview' ? react_1.default.createElement(react_1.default.Fragment, null,
                    payment ? react_1.default.createElement(DocTable, { heads: ['Reference', 'Date', 'Method', 'Recorded amount', 'Verification'], rows: [[payment.reference, (0, UI_jsx_1.date)(payment.date), payment.method, (0, UI_jsx_1.money)(payment.amount), payment.verification || 'Not verified']] }) : react_1.default.createElement("p", null, "No recorded payment available for this loan."),
                    react_1.default.createElement("p", null, "Payment record only. No settlement or transfer of funds is confirmed by this preview.")) : type === 'Collection statement' ? react_1.default.createElement(DocTable, { heads: ['Reference', 'Method', 'Amount', 'Date', 'Verification'], rows: payments.map(p => [p.reference, p.method, (0, UI_jsx_1.money)(p.amount), (0, UI_jsx_1.date)(p.date), p.verification || 'Not verified']) }) : react_1.default.createElement(react_1.default.Fragment, null,
                    react_1.default.createElement(DocTable, { heads: [hin ? 'विवरण' : 'Item', hin ? 'राशि' : 'Value'], rows: [[hin ? 'बिक्री मूल्य' : 'Sale price', (0, UI_jsx_1.money)(l.price)], [hin ? 'अग्रिम भुगतान' : 'Down payment', (0, UI_jsx_1.money)(l.down)], [hin ? 'मूलधन' : 'Financed principal', l.principal == null ? 'Not recorded' : (0, UI_jsx_1.money)(l.principal)], [hin ? 'ब्याज' : 'Interest', l.interest == null ? 'Not recorded' : (0, UI_jsx_1.money)(l.interest)], [hin ? 'प्रोसेसिंग शुल्क' : 'Processing fee', l.fee == null ? 'Not recorded' : (0, UI_jsx_1.money)(l.fee)], [hin ? 'कुल देय' : 'Total payable', (0, UI_jsx_1.money)(l.total)], [hin ? 'शेष' : 'Outstanding', (0, UI_jsx_1.money)((0, loanBook_js_1.loanBalance)(l))]] }),
                    react_1.default.createElement(DocTable, { heads: [hin ? 'देय तारीख' : 'Due', hin ? 'किस्त' : 'Installment', hin ? 'भुगतान' : 'Paid'], rows: (0, loanBook_js_1.loanSchedule)(l).map(r => [(0, UI_jsx_1.date)(r.due), (0, UI_jsx_1.money)(r.amount), (0, UI_jsx_1.money)(r.paid)]) }),
                    type === 'Agreement preview' && react_1.default.createElement("section", null,
                        react_1.default.createElement("h4", null, hin ? 'समझौता और ग्राहक अधिकार' : 'Agreement and customer rights'),
                        react_1.default.createElement("p", null, hin ? 'यह केवल वित्तीय शर्तों का प्रारूप है। अंतिम अनुबंध, ग्राहक की सहमति, पहचान सत्यापन और भुगतान की पुष्टि सर्वर पर आवश्यक हैं। सहायता या विवाद के लिए वित्तपोषण व्यवसाय से संपर्क करें।' : 'This is a draft of recorded financing terms. Final agreement, customer consent, identity verification and payment confirmation require the financing business and server. Contact the financing business for support or disputes.'),
                        react_1.default.createElement("p", null, hin ? 'हस्ताक्षर स्थिति: सत्यापित नहीं' : 'Signature status: not verified')))),
            react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => { document.body.classList.add('fc-print-only'); window.addEventListener('afterprint', () => document.body.classList.remove('fc-print-only'), { once: true }); window.print(); document.body.classList.remove('fc-print-only'); } }, "Print preview / Save PDF")));
}

},
"src/features/EmiCalculator.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = EmiCalculator;
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const emi_js_1 = require("./emi.js");
function EmiCalculator() { const [result, setResult] = react_1.default.useState(null), [error, setError] = react_1.default.useState(''); return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("h3", null, "Advanced EMI estimate"),
    react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); try {
            setResult((0, emi_js_1.calculateEmi)((0, UI_jsx_1.values)(e)));
            setError('');
        }
        catch (e) {
            setError(e.message);
            setResult(null);
        } } },
        react_1.default.createElement("div", { className: "formgrid" },
            react_1.default.createElement(UI_jsx_1.Field, { label: "Product price (\u20B9)", name: "price", type: "number", min: 1 }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Down payment (\u20B9)", name: "down", type: "number", value: "0", min: 0 }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Interest method", name: "method", options: ['zero', 'flat', 'reducing'], value: "zero" }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Annual interest (%)", name: "rate", type: "number", value: "0", min: 0 }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Frequency", name: "frequency", options: ['monthly', 'weekly', 'fortnightly'], value: "monthly" }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Number of installments", name: "periods", type: "number", value: "6", min: 1 }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Financed processing fee (\u20B9)", name: "fee", type: "number", value: "0", min: 0 }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "GST on fee (%)", name: "gst", type: "number", value: "0", min: 0 })),
        react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Calculate estimate")),
    error && react_1.default.createElement("p", { role: "alert" }, error),
    result && react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement("p", null,
            "Principal ",
            (0, UI_jsx_1.money)(result.principal),
            " \u00B7 Interest ",
            (0, UI_jsx_1.money)(result.interest),
            " \u00B7 Total ",
            (0, UI_jsx_1.money)(result.total)),
        react_1.default.createElement(UI_jsx_1.Table, { heads: ['Installment', 'Amount'], rows: result.amounts.map((a, i) => [i + 1, (0, UI_jsx_1.money)(a)]) })),
    react_1.default.createElement("p", { className: "muted" }, "Estimate only. Existing local sales use zero interest; this calculator does not create a loan.")); }

},
"src/features/FinancialStatements.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = FinancialStatements;
exports.WalletHistory = WalletHistory;
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const xlsx_js_1 = require("./xlsx.js");
const definitions = {
    'Chart of accounts': [['Code', 'code'], ['Account', 'account'], ['Account type', 'type'], ['Status', 'status']],
    'General ledger': [['Date', 'date', 'date'], ['Reference', 'reference'], ['Account', 'account'], ['Debit', 'debit', 'money'], ['Credit', 'credit', 'money'], ['Balance', 'balance', 'money']],
    'Trial balance': [['Code', 'code'], ['Account', 'account'], ['Debit balance', 'debit', 'money'], ['Credit balance', 'credit', 'money']],
    'Profit & loss': [['Section', 'section'], ['Account', 'account'], ['Amount', 'amount', 'money']],
    'Balance sheet': [['Section', 'section'], ['Account', 'account'], ['Amount', 'amount', 'money']],
    'Cash flow': [['Activity', 'section'], ['Account', 'account'], ['Amount', 'amount', 'money']]
};
const getDisplay = (row, k, type) => row[k] == null ? '—' : type === 'money' ? (0, UI_jsx_1.money)(row[k]) : type === 'date' ? (0, UI_jsx_1.date)(row[k]) : String(row[k]);
// Financial statements are rendered from the server's reconciled reporting period.
// Do not date-filter balances client-side; a subset is not a valid trial balance or P&L.
function FinancialStatements({ ctx }) {
    const [tab, setTab] = react_1.default.useState('General ledger');
    const verified = ctx.mode === 'live' && ctx.s.accounting?.verification === 'server-reconciled';
    const data = verified ? ctx.s.accounting : null;
    const columns = definitions[tab];
    const source = data?.statements?.[tab];
    const rows = Array.isArray(source) ? source : [];
    const heads = columns.map(c => c[0]);
    const valid = verified && Array.isArray(source);
    return react_1.default.createElement(UI_jsx_1.Card, null,
        react_1.default.createElement("h3", null, "Accounting statements"),
        react_1.default.createElement("div", { className: "filters" }, Object.keys(definitions).map(t => react_1.default.createElement(UI_jsx_1.Button, { key: t, kind: tab === t ? '' : 'outline', onClick: () => setTab(t) }, t))),
        react_1.default.createElement("h4", null, tab),
        !valid ? react_1.default.createElement("p", { role: "status", className: "muted" }, "Verified accounting data unavailable. Formal balances require backend journal posting, opening balances and reconciliation. Recorded collections are not automatically revenue.") : react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("p", { className: "muted" },
                "Reporting period: ",
                (0, UI_jsx_1.date)(data.periodStart),
                " \u2013 ",
                (0, UI_jsx_1.date)(data.periodEnd),
                " \u00B7 Server reconciliation reference: ",
                data.reconciliationReference || 'Not supplied'),
            react_1.default.createElement(UI_jsx_1.Table, { heads: heads, rows: rows.map(r => columns.map(([, k, t]) => getDisplay(r, k, t))) }),
            react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", disabled: !rows.length, onClick: () => (0, xlsx_js_1.downloadXlsx)('accounting.xlsx', [['Reporting period', data.periodStart || '', data.periodEnd || ''], heads, ...rows.map(r => columns.map(([, k]) => r[k] ?? ''))]) }, "Export statement XLSX")));
}
function WalletHistory({ ctx }) { const ledger = ctx.mode === 'live' && Array.isArray(ctx.s.walletTransactions) ? ctx.s.walletTransactions : []; const summary = ctx.mode === 'live' ? ctx.s.walletSummary : null; return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("h3", null, "Wallet transaction history"),
    react_1.default.createElement("p", { className: "muted" }, "Only server-confirmed journal entries appear here. Review requests do not change the balance."),
    summary && react_1.default.createElement("div", { className: "stats" }, [['Available', summary.available], ['Reserved', summary.reserved], ['Ledger balance', summary.balance]].map(([label, value]) => react_1.default.createElement("div", { className: "stat", key: label },
        react_1.default.createElement("small", null, label),
        react_1.default.createElement("strong", null, value == null ? 'Unavailable' : (0, UI_jsx_1.money)(value))))),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Reference', 'Type', 'Date', 'Amount', 'Status'], rows: ledger.map(r => [r.reference, r.type, (0, UI_jsx_1.date)(r.date), (0, UI_jsx_1.money)(r.amount), r.status]) }),
    react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", disabled: !ledger.length, onClick: () => (0, xlsx_js_1.downloadXlsx)('wallet.xlsx', [['Reference', 'Type', 'Date', 'Amount', 'Status'], ...ledger.map(r => [r.reference, r.type, r.date, r.amount, r.status])]) }, "Export wallet statement")); }

},
"src/features/LiveApp.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateWorkspace = validateWorkspace;
exports.default = LiveApp;
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const client_js_1 = require("../services/api/client.js");
const WorkspaceView_jsx_1 = __importDefault(require("../WorkspaceView.jsx"));
const allowedRoles = ['Admin', 'Super Distributor', 'Distributor', 'Retailer', 'Staff', 'Customer'];
const listKeys = ['customers', 'loans', 'products', 'children', 'staff', 'codes', 'payments', 'tickets', 'notifications', 'movements'];
function validateWorkspace(w) { if (!w?.actor?.id || !allowedRoles.includes(w.actor.role) || !w.scope || typeof w.csrfToken !== 'string' || !w.csrfToken || listKeys.some(k => !Array.isArray(w.scope[k])) || typeof w.scope.wallet !== 'number')
    throw Error('Invalid workspace response'); return w; }
function LiveApp({ base, router }) {
    const [workspace, setWorkspace] = react_1.default.useState(null), [error, setError] = react_1.default.useState(''), [busy, setBusy] = react_1.default.useState(false), [loading, setLoading] = react_1.default.useState(true), [recovery, setRecovery] = react_1.default.useState(false), [recoverySent, setRecoverySent] = react_1.default.useState(false), [recoveryComplete, setRecoveryComplete] = react_1.default.useState(false);
    const running = react_1.default.useRef(false);
    const api = react_1.default.useMemo(() => { try {
        return (0, client_js_1.createApiClient)(base || '/api/v1');
    }
    catch {
        return null;
    } }, [base]);
    async function refresh() { const w = validateWorkspace(await api('/web/workspace')); setWorkspace(w); return w; }
    react_1.default.useEffect(() => { let active = true; const ctrl = new AbortController(); if (!api) {
        setLoading(false);
        return;
    } api('/web/workspace', { signal: ctrl.signal }).then(w => { if (active)
        setWorkspace(validateWorkspace(w)); }).catch(e => { if (active && e.status !== 401)
        setError(e.message === 'Failed to fetch' ? 'Backend unavailable.' : e.message); }).finally(() => { if (active)
        setLoading(false); }); return () => { active = false; ctrl.abort(); }; }, [api]);
    async function login(e) { e.preventDefault(); if (running.current || !api)
        return; const form = (0, UI_jsx_1.values)(e); running.current = true; setBusy(true); setError(''); try {
        await api('/web/session', { method: 'POST', body: form });
        await refresh();
        router ? router.go('home') : location.hash = 'home';
    }
    catch (e) {
        setError(e.message === 'Failed to fetch' ? 'Backend unavailable. No local login or sample data used.' : e.message);
    }
    finally {
        running.current = false;
        setBusy(false);
    } }
    async function recover(e) { e.preventDefault(); if (running.current || !api)
        return; running.current = true; setBusy(true); setError(''); try {
        await api('/web/recovery/request', { method: 'POST', body: (0, UI_jsx_1.values)(e) });
        setRecoverySent(true);
    }
    catch (e) {
        setError(e.message === 'Failed to fetch' ? 'Backend unavailable. Recovery request not sent.' : e.message);
    }
    finally {
        running.current = false;
        setBusy(false);
    } }
    async function completeRecovery(e) { e.preventDefault(); if (running.current || !api)
        return; const f = (0, UI_jsx_1.values)(e); if (f.password !== f.confirmPassword) {
        setError('Passwords do not match.');
        return;
    } running.current = true; setBusy(true); setError(''); try {
        await api('/web/recovery/complete', { method: 'POST', body: { role: f.role, mobile: f.mobile, code: f.code, password: f.password } });
        setRecoveryComplete(false);
        setRecovery(false);
        setRecoverySent(false);
        setError('Recovery request accepted by server. Try signing in with your new password.');
    }
    catch (e) {
        setError(e.message === 'Failed to fetch' ? 'Backend unavailable. Password was not changed.' : e.message);
    }
    finally {
        running.current = false;
        setBusy(false);
    } }
    async function logout() { if (running.current)
        return; running.current = true; setBusy(true); try {
        await api('/web/session/logout', { method: 'POST', csrfToken: workspace.csrfToken });
        setWorkspace(null);
        setError('');
        router ? router.go('home') : location.hash = 'home';
    }
    catch (e) {
        if (e.status === 401)
            setWorkspace(null);
        else
            setError(e.message);
    }
    finally {
        running.current = false;
        setBusy(false);
    } }
    async function execute(name, payload) { if (running.current)
        throw Error('Another request is in progress'); running.current = true; setBusy(true); let applied = false; try {
        await api('/web/commands', { method: 'POST', csrfToken: workspace.csrfToken, body: { name, payload, idempotencyKey: crypto.randomUUID() } });
        applied = true;
        await refresh();
    }
    catch (e) {
        if (e.status === 401) {
            setWorkspace(null);
            setError('Session expired. Sign in again.');
        }
        if (applied) {
            setWorkspace(null);
            setError('Operation accepted, but refresh failed. Sign in and check the record before retrying.');
            throw Error('Operation accepted but refresh failed. Check the record before retrying.');
        }
        throw e;
    }
    finally {
        running.current = false;
        setBusy(false);
    } }
    const adminApi = react_1.default.useCallback(async (path, opts = {}) => { try {
        const result = await api('/web/admin' + path, { ...opts, csrfToken: workspace?.csrfToken });
        if (opts.method === 'POST' && ['/security/password', '/security/mfa/confirm'].includes(path)) {
            setWorkspace(null);
            setError('Security settings updated. Sign in again.');
        }
        return result;
    }
    catch (e) {
        if (e.status === 401) {
            setWorkspace(null);
            setError('Session expired. Sign in again.');
        }
        throw e;
    } }, [api, workspace?.csrfToken]);
    if (workspace)
        return react_1.default.createElement(react_1.default.Fragment, null,
            error && react_1.default.createElement("p", { role: "alert", className: "fc-device-note" }, error),
            react_1.default.createElement(WorkspaceView_jsx_1.default, { key: workspace.actor.id, router: router, actor: workspace.actor, s: workspace.scope, data: { accounts: workspace.portalAccounts || [], settings: { [workspace.actor.id]: workspace.preferences || {} } }, execute: execute, logout: logout, mode: "live", busy: busy, adminApi: workspace.actor.role === 'Admin' ? adminApi : null }));
    return react_1.default.createElement("main", { className: "fc-live" },
        react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement(UI_jsx_1.Heading, { title: "Famous Communication", subtitle: "Secure business workspace" }),
            !api && react_1.default.createElement("p", { role: "alert" }, "Invalid backend configuration."),
            loading ? react_1.default.createElement("div", { className: "fc-skeleton", role: "status" }, "Checking session\u2026") : react_1.default.createElement("form", { className: "form", onSubmit: recoveryComplete ? completeRecovery : recovery ? recover : login },
                react_1.default.createElement(UI_jsx_1.Field, { label: "Role", name: "role", options: allowedRoles }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Mobile number", name: "mobile", type: "tel" }),
                !recovery && react_1.default.createElement(react_1.default.Fragment, null,
                    react_1.default.createElement(UI_jsx_1.Field, { label: "Password", name: "password", type: "password" }),
                    react_1.default.createElement(UI_jsx_1.Field, { label: "Authenticator code (Admin)", name: "mfaCode", required: false, maxLength: 6, pattern: "[0-9]{6}" })),
                recoveryComplete && react_1.default.createElement(react_1.default.Fragment, null,
                    react_1.default.createElement(UI_jsx_1.Field, { label: "Recovery code", name: "code", minLength: 6, maxLength: 128 }),
                    react_1.default.createElement(UI_jsx_1.Field, { label: "New password", name: "password", type: "password", minLength: 12, maxLength: 128 }),
                    react_1.default.createElement(UI_jsx_1.Field, { label: "Confirm new password", name: "confirmPassword", type: "password", minLength: 12, maxLength: 128 })),
                react_1.default.createElement(UI_jsx_1.Button, { type: "submit", disabled: busy || !api }, busy ? 'Connecting…' : recoveryComplete ? 'Complete account recovery' : recovery ? 'Request account recovery' : 'Sign in'),
                react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", disabled: busy, onClick: () => { setRecovery(v => !v); setRecoverySent(false); setRecoveryComplete(false); setError(''); } }, recovery ? 'Return to sign in' : 'Forgot password?'),
                recovery && !recoveryComplete && react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", disabled: busy, onClick: () => { setRecoveryComplete(true); setError(''); } }, "I have a recovery code"),
                recoverySent && !recoveryComplete && react_1.default.createElement("p", { role: "status" }, "If eligible, follow the recovery instructions provided by your financing business. This response does not confirm message delivery.")),
            error && react_1.default.createElement("p", { className: "error", role: "alert" }, error),
            react_1.default.createElement("p", { className: "muted" }, "A configured backend is required. No local authentication is available in production.")));
}

},
"src/features/LoanViews.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleWizard = SaleWizard;
exports.LoanInstallments = LoanInstallments;
exports.LoanCollections = LoanCollections;
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const loanBook_js_1 = require("./loanBook.js");
const EmiCalculator_jsx_1 = __importDefault(require("./EmiCalculator.jsx"));
const initial = { customerId: '', productId: '', down: '0', periods: '6', frequency: 'monthly', method: 'zero', rate: '0', fee: '0', gst: '0', taxMode: 'inclusive', productGst: '0', serial: '', serial2: '' };
const loanOptions = loans => loans.map(l => ({ value: l.id, label: l.name + ' · ' + l.model + ' · ' + (0, UI_jsx_1.money)((0, loanBook_js_1.loanBalance)(l)) }));
function SaleWizard({ ctx }) {
    const { s, go, run, actor } = ctx, [step, setStep] = react_1.default.useState(0), [f, setF] = react_1.default.useState(initial), [error, setError] = react_1.default.useState(''), [confirmed, setConfirmed] = react_1.default.useState(false);
    const product = s.products.find(p => p.id === f.productId), customer = s.customers.find(c => c.id === f.customerId);
    let q;
    try {
        q = (0, loanBook_js_1.quoteLoan)(product, f);
    }
    catch { }
    const change = e => { setF(v => ({ ...v, [e.target.name]: e.target.value })); setConfirmed(false); setError(''); };
    const field = (label, name, type = 'number') => react_1.default.createElement("label", null,
        label,
        react_1.default.createElement("input", { name: name, type: type, value: f[name], onChange: change, min: type === 'number' ? 0 : undefined, step: type === 'number' ? 'any' : undefined }));
    const select = (label, name, opts) => react_1.default.createElement("label", null,
        label,
        react_1.default.createElement("select", { name: name, value: f[name], onChange: change }, opts.map(o => typeof o === 'string' ? react_1.default.createElement("option", { key: o }, o) : react_1.default.createElement("option", { key: o.value, value: o.value }, o.label))));
    function next() { if (step === 0 && !customer)
        return setError('Select customer'); if (step === 1 && !product)
        return setError('Select product'); if (step === 2 && !q)
        return setError('Check EMI terms'); setError(''); setStep(x => x + 1); }
    return react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement(UI_jsx_1.Heading, { title: "EMI sales", subtitle: "Create a separate financed account for an existing or new customer" }),
        react_1.default.createElement("div", { className: "fc-stepper" }, ['Customer', 'Product', 'EMI terms', 'Review'].map((x, i) => react_1.default.createElement("span", { className: i === step ? 'current' : i < step ? 'done' : '', key: x },
            i + 1,
            ". ",
            x))),
        react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("div", { className: "form wideform" },
                step === 0 ? react_1.default.createElement(react_1.default.Fragment, null,
                    select('Customer', 'customerId', [{ value: '', label: 'Select customer' }, ...s.customers.map(c => ({ value: c.id, label: c.name + ' · ' + c.mobile }))]),
                    react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => go('add') }, "Register new customer")) : step === 1 ? react_1.default.createElement(react_1.default.Fragment, null,
                    select('Product', 'productId', [{ value: '', label: 'Select product' }, ...s.products.filter(p => p.stock > 0 && p.status === 'Active').map(p => ({ value: p.id, label: p.name + ' · ' + (0, UI_jsx_1.money)(p.price) + ' · ' + p.stock + ' available' }))]),
                    field('IMEI / serial (optional)', 'serial', 'text'),
                    field('Second IMEI (optional)', 'serial2', 'text')) : step === 2 ? react_1.default.createElement("div", { className: "formgrid" },
                    field('Down payment (₹)', 'down'),
                    field('Number of installments', 'periods'),
                    select('Frequency', 'frequency', ['monthly', 'weekly', 'fortnightly']),
                    select('Interest method', 'method', ['zero', 'flat', 'reducing']),
                    field('Annual interest (%)', 'rate'),
                    field('Financed processing fee (₹)', 'fee'),
                    field('GST on fee (%)', 'gst'),
                    select('Product tax mode', 'taxMode', ['inclusive', 'exclusive']),
                    field('Product GST (%)', 'productGst')) : react_1.default.createElement(react_1.default.Fragment, null,
                    q && react_1.default.createElement(react_1.default.Fragment, null,
                        react_1.default.createElement(UI_jsx_1.Table, { heads: ['Item', 'Value'], rows: [["Customer", customer?.name], ["Product", product?.name], ["Sale price", (0, UI_jsx_1.money)(q.price)], ["Down payment", (0, UI_jsx_1.money)(q.down)], ["Principal including fees", (0, UI_jsx_1.money)(q.principal)], ["Interest", (0, UI_jsx_1.money)(q.interest)], ["Total financed payable", (0, UI_jsx_1.money)(q.total)], ["Frequency", f.frequency]] }),
                        react_1.default.createElement(UI_jsx_1.Table, { heads: ['Installment', 'Amount'], rows: q.amounts.map((v, i) => [i + 1, (0, UI_jsx_1.money)(v)]) })),
                    react_1.default.createElement("p", null, ctx.mode === 'local' ? 'Local presentation only. Agreement, identity and payment verification are not connected.' : 'The server must validate identity, agreement, payment and sale terms before committing.'),
                    react_1.default.createElement("label", { className: "fc-permission" },
                        react_1.default.createElement("input", { type: "checkbox", checked: confirmed, onChange: e => setConfirmed(e.target.checked) }),
                        ctx.mode === 'local' ? 'Review calculation and save local record' : 'Review calculation and request server validation')),
                error && react_1.default.createElement("p", { role: "alert", className: "error" }, error),
                react_1.default.createElement("div", { className: "flex gap-2 flex-wrap" },
                    step > 0 && react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => setStep(x => x - 1) }, "Back"),
                    step < 3 ? react_1.default.createElement(UI_jsx_1.Button, { onClick: next }, "Continue") : react_1.default.createElement(UI_jsx_1.Button, { disabled: !confirmed || !q, onClick: () => run('loan.create', f, () => go('installments')) }, "Save financed sale")))),
        react_1.default.createElement(EmiCalculator_jsx_1.default, null),
        react_1.default.createElement("h3", null, "Financed accounts"),
        react_1.default.createElement(UI_jsx_1.Table, { heads: ['Customer', 'Product', 'Total payable', 'Outstanding', 'Details'], rows: s.loans.map(l => [l.name, l.model, (0, UI_jsx_1.money)(l.total), (0, UI_jsx_1.money)((0, loanBook_js_1.loanBalance)(l)), react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('loan', l.id) }, "View loan")]) }));
}
function LoanInstallments({ ctx }) { const { s, selected, actor, go } = ctx; const relevant = s.loans.filter(l => !selected || selected === l.id || selected === l.customerId), [id, setId] = react_1.default.useState(relevant[0]?.id || ''), l = s.loans.find(l => l.id === id); return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Loan accounts & installments", subtitle: "Select a separate financed account" }),
    react_1.default.createElement("label", null,
        "Loan account",
        react_1.default.createElement("select", { className: "input w-full", value: id, onChange: e => setId(e.target.value) },
            react_1.default.createElement("option", { value: "" }, "Select loan"),
            loanOptions(s.loans).map(o => react_1.default.createElement("option", { value: o.value, key: o.value }, o.label)))),
    l ? react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement("div", { className: "purple hero mt-4" },
            react_1.default.createElement("small", null,
                l.name,
                " \u00B7 ",
                l.model),
            react_1.default.createElement("h1", null, (0, UI_jsx_1.money)((0, loanBook_js_1.loanBalance)(l))),
            react_1.default.createElement("p", null,
                "Total payable ",
                (0, UI_jsx_1.money)(l.total),
                " \u00B7 Paid ",
                (0, UI_jsx_1.money)(l.paid),
                " \u00B7 ",
                l.frequency)),
        react_1.default.createElement(UI_jsx_1.Table, { heads: ['EMI', 'Due date', 'Amount', 'Paid', 'Balance', 'Status'], rows: (0, loanBook_js_1.loanSchedule)(l).map(r => [r.no, (0, UI_jsx_1.date)(r.due), (0, UI_jsx_1.money)(r.amount), (0, UI_jsx_1.money)(r.paid), (0, UI_jsx_1.money)(r.amount - r.paid), react_1.default.createElement(UI_jsx_1.Status, { value: r.status })]) }),
        react_1.default.createElement("div", { className: "flex gap-2 flex-wrap" },
            react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go(actor.role === 'Customer' ? 'payments' : 'collections', l.id) }, "Payment details"),
            react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => (0, UI_jsx_1.downloadCSV)('repayment-schedule.csv', [['EMI', 'Due', 'Amount', 'Paid', 'Status'], ...(0, loanBook_js_1.loanSchedule)(l).map(r => [r.no, r.due, r.amount, r.paid, r.status])]) }, "Export schedule"),
            react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => window.print() }, "Print account summary"))) : react_1.default.createElement(UI_jsx_1.Empty, null, "No financed account selected")); }
function LoanCollections({ ctx }) { const { s, selected, actor, run } = ctx; const first = s.loans.find(l => l.id === selected || l.customerId === selected)?.id || ''; return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Collections", subtitle: ctx.mode === 'local' ? "Local collection journal · no gateway verification" : "Collection requests require server validation" }),
    react_1.default.createElement("div", { className: "stats" },
        react_1.default.createElement("div", { className: "stat" },
            react_1.default.createElement("small", null, "Outstanding"),
            react_1.default.createElement("strong", null, (0, UI_jsx_1.money)(s.loans.reduce((n, l) => n + (0, loanBook_js_1.loanBalance)(l), 0)))),
        react_1.default.createElement("div", { className: "stat" },
            react_1.default.createElement("small", null, "Collected"),
            react_1.default.createElement("strong", null, (0, UI_jsx_1.money)(s.loans.reduce((n, l) => n + l.paid, 0))))),
    react_1.default.createElement("form", { className: "form wideform", onSubmit: e => { e.preventDefault(); const f = (0, UI_jsx_1.values)(e), form = e.currentTarget; run('loan.payment', f, () => form.reset()); } },
        react_1.default.createElement("div", { className: "formgrid" },
            react_1.default.createElement(UI_jsx_1.Field, { label: "Loan account", name: "loanId", options: loanOptions(s.loans.filter(l => (0, loanBook_js_1.loanBalance)(l) > 0)), value: first }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Amount (\u20B9)", name: "amount", type: "number", min: 0.01 }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Method", name: "method", options: ['Cash', 'UPI', 'Bank transfer'] }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Receipt reference", name: "reference" })),
        react_1.default.createElement("p", null, "Amounts allocate to oldest installments first. Partial and advance entries are supported; payment records are local and unverified."),
        react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, ctx.mode === 'local' ? 'Record local payment' : 'Submit payment record')),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Customer', 'Reference', 'Method', 'Amount', 'Date', 'Record'], rows: s.payments.map(p => [s.customers.find(c => c.id === p.customerId)?.name, p.reference, p.method, (0, UI_jsx_1.money)(p.amount), (0, UI_jsx_1.date)(p.date), p.verification || 'Verification not supplied']) })); }

},
"src/features/PwaControls.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = PwaControls;
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
function PwaControls() { const [prompt, setPrompt] = react_1.default.useState(null), [online, setOnline] = react_1.default.useState(navigator.onLine), [update, setUpdate] = react_1.default.useState(null); react_1.default.useEffect(() => { const install = e => { e.preventDefault(); setPrompt(e); }, installed = () => setPrompt(null), connection = () => setOnline(navigator.onLine); window.addEventListener('beforeinstallprompt', install); window.addEventListener('appinstalled', installed); window.addEventListener('online', connection); window.addEventListener('offline', connection); let active = true, registration, watch; const check = () => { if (active && registration?.waiting)
    setUpdate(registration.waiting); }; if ('serviceWorker' in navigator)
    navigator.serviceWorker.getRegistration().then(r => { if (!active || !r)
        return; registration = r; check(); watch = () => { const w = r.installing; w?.addEventListener('statechange', check); }; r.addEventListener('updatefound', watch); r.update().catch(() => { }); }).catch(() => { }); return () => { active = false; window.removeEventListener('beforeinstallprompt', install); window.removeEventListener('appinstalled', installed); window.removeEventListener('online', connection); window.removeEventListener('offline', connection); if (watch)
    registration?.removeEventListener('updatefound', watch); }; }, []); return react_1.default.createElement("div", { className: "fc-toolbar", "aria-live": "polite" },
    !online && react_1.default.createElement("span", { role: "status" }, "Offline \u2014 live actions require a connection."),
    prompt && react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: async () => { try {
            await prompt.prompt();
            await prompt.userChoice;
        }
        finally {
            setPrompt(null);
        } } }, "Install application"),
    update && react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => { if (!window.confirm('Reload to update? Save any unsaved form first.'))
            return; navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true }); update.postMessage({ type: 'ACTIVATE_UPDATE' }); } }, "Update application")); }

},
"src/features/WorkspaceTools.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorBoundary = void 0;
exports.Forbidden = Forbidden;
exports.default = WorkspaceTools;
const PwaControls_jsx_1 = __importDefault(require("./PwaControls.jsx"));
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const workspace_js_1 = require("../services/workspace.js");
class ErrorBoundary extends react_1.default.Component {
    constructor(p) { super(p); this.state = { error: false }; }
    static getDerivedStateFromError() { return { error: true }; }
    render() { return this.state.error ? react_1.default.createElement(UI_jsx_1.Card, null,
        react_1.default.createElement("h3", null, "Page could not load"),
        react_1.default.createElement("p", null, "Please reload or return to the dashboard."),
        react_1.default.createElement(UI_jsx_1.Button, { onClick: () => location.reload() }, "Reload")) : this.props.children; }
}
exports.ErrorBoundary = ErrorBoundary;
function Forbidden({ ctx }) { return react_1.default.createElement(UI_jsx_1.Card, null,
    react_1.default.createElement("h2", null, "Access unavailable"),
    react_1.default.createElement("p", null, "This page does not belong to your role or does not exist."),
    react_1.default.createElement(UI_jsx_1.Button, { onClick: () => ctx.go('home') }, "Return to dashboard")); }
function WorkspaceTools({ ctx }) { const [q, setQ] = react_1.default.useState(''), [dark, setDark] = react_1.default.useState(() => localStorage.getItem('fc-theme') === 'dark'); react_1.default.useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; localStorage.setItem('fc-theme', dark ? 'dark' : 'light'); return () => delete document.documentElement.dataset.theme; }, [dark]); react_1.default.useEffect(() => setQ(''), [ctx.page, ctx.selected]); const term = q.trim().toLowerCase(); const matches = term.length >= 2 ? [...((0, workspace_js_1.canPage)(ctx.actor, 'details') ? ctx.s.customers.map(c => ({ id: c.id, page: 'details', label: c.name, sub: c.mobile + ' · ' + c.model, search: [c.name, c.mobile, c.imei, c.imei2, c.model].join(' ') })) : []), ...((0, workspace_js_1.canPage)(ctx.actor, 'product') ? ctx.s.products.map(p => ({ id: p.id, page: 'product', label: p.name, sub: p.sku, search: [p.name, p.sku, p.brand].join(' ') })) : []), ...((0, workspace_js_1.canPage)(ctx.actor, 'codes') ? ctx.s.codes.map(c => ({ id: c.id, page: 'codes', label: c.code, sub: c.status, search: c.code })) : [])].filter(x => x.search.toLowerCase().includes(term)).slice(0, 10) : []; return react_1.default.createElement("div", { className: "fc-workspace-tools" },
    ctx.mode === 'live' && react_1.default.createElement(PwaControls_jsx_1.default, null),
    react_1.default.createElement("div", { className: "fc-toolbar" },
        react_1.default.createElement("span", { className: "fc-crumb" },
            ctx.actor.role,
            " / ",
            ctx.page),
        react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => setDark(x => !x) }, dark ? 'Light mode' : 'Dark mode')),
    react_1.default.createElement(UI_jsx_1.Search, { value: q, onChange: setQ, placeholder: "Search your workspace" }),
    term.length >= 2 && react_1.default.createElement(UI_jsx_1.Card, null, matches.length ? matches.map(m => react_1.default.createElement("button", { className: "fc-result", key: m.page + m.id, onClick: () => { setQ(''); ctx.go(m.page, m.id); } },
        react_1.default.createElement("b", null, m.label),
        react_1.default.createElement("small", null, m.sub))) : react_1.default.createElement("p", null, "No matching records in your workspace."))); }

},
"src/features/adminPlan.js":function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildAdminPlan = buildAdminPlan;
const decimal = (v, max, label) => { if (typeof v !== 'string' || !/^\d+(?:\.\d{1,2})?$/.test(v) || Number(v) > max)
    throw Error('Invalid ' + label); return Math.round(Number(v) * 100); };
const whole = (v, min, max, label) => { if (typeof v !== 'string' || !/^\d+$/.test(v) || Number(v) < min || Number(v) > max)
    throw Error('Invalid ' + label); return Number(v); };
function buildAdminPlan(v) { const frequency = v.frequency, max = { monthly: 60, weekly: 260, fortnightly: 130 }[frequency]; if (!max || !['zero', 'flat', 'reducing'].includes(v.method) || v.confirmed !== 'on')
    throw Error('Explicit reviewed financing terms are required'); const rateBps = decimal(v.rate, 36, 'annual rate'), minMonths = whole(v.minPeriods, 1, max, 'minimum periods'), maxMonths = whole(v.maxPeriods, minMonths, max, 'maximum periods'); if (v.method === 'zero' && rateBps !== 0)
    throw Error('Zero-interest plan requires zero rate'); if (!['none-confirmed', 'gst-confirmed'].includes(v.taxAndFees))
    throw Error('Choose reviewed tax treatment'); const terms = { method: v.method, frequency, rateBps, minMonths, maxMonths, minDownBps: decimal(v.minDown, 100, 'minimum down payment'), funding: 'own-business', loanOwner: 'own-business', recipient: 'own-business', settlement: 'none', devicePolicy: 'not-required-confirmed', taxAndFees: v.taxAndFees, confirmationReference: v.confirmationReference, agreementEn: v.agreementEn, agreementHi: v.agreementHi }; if (v.taxAndFees === 'gst-confirmed') {
    if (v.taxConfirmed !== 'on')
        throw Error('Explicit GST scope confirmation required');
    terms.tax = { basis: v.basis, confirmed: true, b2cOnly: true, noEInvoiceRequired: true, noCess: true, interestTaxExcludedConfirmed: true, gstin: v.gstin, supplyCode: v.supplyCode, supplyState: v.supplyState, supplierName: v.supplierName, supplierAddress: v.supplierAddress, sku: v.sku, hsn: v.hsn, feeSac: v.feeSac, fee: decimal(v.fee, 1000000, 'processing fee'), feeBps: decimal(v.feeRate, 100, 'fee GST'), productBps: decimal(v.productRate, 100, 'product GST'), reference: v.taxReference };
} return { name: v.name, terms }; }

},
"src/features/catalogue.js":function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.masterKinds = void 0;
exports.changeMaster = changeMaster;
exports.masterOptions = masterOptions;
const workspace_js_1 = require("../services/workspace.js");
exports.masterKinds = ['Category', 'Brand', 'Supplier'];
function changeMaster(data, actor, p) {
    if (!(0, workspace_js_1.canPage)(actor, 'inventory') || ['Staff', 'Customer'].includes(actor.role))
        throw Error('Access denied');
    const owner = (0, workspace_js_1.businessOwner)(actor), list = data.catalogueMasters || [], old = p.id ? list.find(x => x.id === p.id && x.owner === owner) : null;
    if (p.id && !old)
        throw Error('Master record unavailable');
    if (p.operation === 'archive') {
        if (!old)
            throw Error('Master record unavailable');
        return { ...data, catalogueMasters: list.map(x => x.id === old.id ? { ...x, status: 'Archived' } : x) };
    }
    if (p.operation === 'restore') {
        if (!old)
            throw Error('Master record unavailable');
        return { ...data, catalogueMasters: list.map(x => x.id === old.id ? { ...x, status: 'Active' } : x) };
    }
    if (p.operation && p.operation !== 'save')
        throw Error('Invalid operation');
    const kind = String(p.kind || ''), name = String(p.name || '').trim(), contact = String(p.contact || '').trim();
    if (!exports.masterKinds.includes(kind) || !name || name.length > 100 || contact.length > 150 || old && old.kind !== kind)
        throw Error('Invalid master record');
    if (list.some(x => x.owner === owner && x.kind === kind && x.id !== old?.id && x.name.toLowerCase() === name.toLowerCase()))
        throw Error('Duplicate master name');
    if (old && old.name !== name && data.products.some(x => x.owner === owner && String(x[kind.toLowerCase()] || '').toLowerCase() === old.name.toLowerCase()))
        throw Error('Name is used by a product; retain name or archive the record');
    const record = { id: old?.id || (0, workspace_js_1.uid)(), owner, kind, name, contact: kind === 'Supplier' ? contact : '', status: old?.status || 'Active' };
    return { ...data, catalogueMasters: old ? list.map(x => x.id === old.id ? record : x) : [...list, record] };
}
function masterOptions(s, kind, defaults = [], current = '') { return [...new Set([...defaults, ...(s.catalogueMasters || []).filter(x => x.kind === kind && x.status === 'Active').map(x => x.name), ...(current ? [current] : [])])]; }

},
"src/features/emi.js":function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateEmi = calculateEmi;
function calculateEmi({ price, down = 0, rate = 0, periods, frequency = 'monthly', method = 'zero', fee = 0, gst = 0 }) {
    const values = [price, down, rate, periods, fee, gst].map(Number);
    if (values.some(n => !Number.isFinite(n) || n < 0))
        throw Error('Invalid amount');
    [price, down, rate, periods, fee, gst] = values;
    if (!Number.isInteger(periods) || periods < 1 || periods > 520 || down >= price || rate > 100 || gst > 100)
        throw Error('Invalid loan terms');
    const yearly = { monthly: 12, weekly: 52, fortnightly: 26 }[frequency];
    if (!yearly || !['zero', 'flat', 'reducing'].includes(method))
        throw Error('Invalid repayment method');
    const principal = Math.round((price - down + fee * (1 + gst / 100)) * 100);
    const r = rate / 100 / yearly;
    const interest = method === 'flat' ? Math.round(principal * r * periods) : method === 'reducing' && r ? Math.max(0, Math.round(principal * r / (1 - (1 + r) ** -periods) * periods - principal)) : 0;
    const total = principal + interest, regular = Math.floor(total / periods);
    return { principal: principal / 100, interest: interest / 100, total: total / 100, installment: regular / 100, amounts: Array.from({ length: periods }, (_, i) => (regular + (i === periods - 1 ? total - regular * periods : 0)) / 100) };
}

},
"src/features/i18n.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LanguageContext = void 0;
exports.useT = useT;
const react_1 = __importDefault(require("react"));
exports.LanguageContext = react_1.default.createContext('English');
const hi = {
    'Dashboard': 'डैशबोर्ड', 'Customers': 'ग्राहक', 'Customers & Devices': 'ग्राहक और डिवाइस', 'Customer details': 'ग्राहक विवरण', 'Customer 360°': 'ग्राहक प्रोफ़ाइल', 'Add customer': 'ग्राहक जोड़ें', '+ Add customer': 'ग्राहक जोड़ें', 'Edit customer': 'ग्राहक संपादित करें', 'Register customer': 'ग्राहक पंजीकृत करें', 'Products': 'उत्पाद', '+ Add product': 'उत्पाद जोड़ें', 'Add product': 'उत्पाद जोड़ें', 'Edit product': 'उत्पाद संपादित करें', 'View details': 'विवरण देखें', 'Inventory': 'स्टॉक', 'Stock in': 'स्टॉक प्राप्ति', 'Stock out': 'स्टॉक निकासी', 'EMI sales': 'ईएमआई बिक्री', 'Loan accounts & installments': 'ऋण खाते और किस्तें', 'Collections': 'वसूली', 'Wallet': 'वॉलेट', 'Available FES codes': 'उपलब्ध एफईएस कोड', 'Code history': 'कोड इतिहास', 'Notifications': 'सूचनाएँ', 'Reports & analytics': 'रिपोर्ट और विश्लेषण', 'Cashbook & expenses': 'कैशबुक और खर्च', 'Activity log': 'गतिविधि विवरण', 'Call for service': 'सेवा सहायता', 'User profile': 'उपयोगकर्ता प्रोफ़ाइल', 'My products': 'मेरे उत्पाद', 'Payments': 'भुगतान', 'Receipts': 'रसीदें', 'User agreement': 'उपयोगकर्ता समझौता', 'Edit': 'संपादित करें', 'Save changes': 'बदलाव सहेजें', 'Save preferences': 'प्राथमिकताएँ सहेजें', 'Save business settings': 'व्यवसाय सेटिंग सहेजें', 'Cancel': 'रद्द करें', 'Close': 'बंद करें', 'Continue': 'आगे बढ़ें', 'Back': 'वापस', 'Previous': 'पिछला', 'Next': 'अगला', 'Sign out': 'लॉग आउट', 'Login': 'लॉगिन', 'Full name': 'पूरा नाम', 'Mobile number': 'मोबाइल नंबर', 'Alternate number': 'वैकल्पिक नंबर', 'Email': 'ईमेल', 'City': 'शहर', 'Address': 'पता', 'Product': 'उत्पाद', 'Product name': 'उत्पाद नाम', 'Category': 'श्रेणी', 'Brand': 'ब्रांड', 'Supplier': 'आपूर्तिकर्ता', 'Model': 'मॉडल', 'Stock': 'स्टॉक', 'Price': 'मूल्य', 'Cost': 'लागत', 'Amount': 'राशि', 'Reference': 'संदर्भ', 'Date': 'तारीख', 'Status': 'स्थिति', 'Type': 'प्रकार', 'Name': 'नाम', 'Contact': 'संपर्क', 'Actions': 'कार्रवाई', 'Customer': 'ग्राहक', 'Loan account': 'ऋण खाता', 'Loan ID': 'ऋण आईडी', 'Total payable': 'कुल देय', 'Outstanding': 'बकाया', 'Paid': 'भुगतान हुआ', 'Open': 'खुला', 'Settled': 'निपटाया गया', 'Pending': 'लंबित', 'Overdue': 'अतिदेय', 'Active': 'सक्रिय', 'Archived': 'संग्रहित', 'Removed': 'हटाया गया', 'Locked': 'लॉक', 'All': 'सभी', 'Read': 'पढ़ा गया', 'Unread': 'अपठित', 'Mark read': 'पढ़ा हुआ चिह्नित करें', 'Read status': 'पढ़ने की स्थिति', 'Subject': 'विषय', 'Message': 'संदेश', 'Create support ticket': 'सहायता अनुरोध बनाएं', 'No records found': 'कोई रिकॉर्ड नहीं मिला', 'No records available': 'कोई रिकॉर्ड उपलब्ध नहीं', 'No matching notifications': 'कोई सूचना नहीं मिली', 'Field': 'फ़ील्ड', 'Value': 'मान', 'Role': 'भूमिका', 'Language': 'भाषा', 'Notification preference': 'सूचना प्राथमिकता', 'English': 'अंग्रेज़ी', 'Hindi': 'हिन्दी', 'Enabled': 'सक्रिय', 'Disabled': 'निष्क्रिय', 'Shop name': 'दुकान का नाम', 'Support phone': 'सहायता नंबर', 'Bank name': 'बैंक का नाम', 'Invoice prefix': 'चालान उपसर्ग', 'Description': 'विवरण', 'Payment method': 'भुगतान विधि', 'Cash': 'नकद', 'Bank transfer': 'बैंक हस्तांतरण', 'Journal date': 'जर्नल तारीख', 'Record expense': 'खर्च दर्ज करें', 'Export CSV': 'सीएसवी निर्यात', 'Export Excel XLSX': 'एक्सेल निर्यात', 'Print / PDF': 'प्रिंट / पीडीएफ', 'Search records': 'रिकॉर्ड खोजें', 'Filter table': 'तालिका खोजें', 'Search your workspace': 'अपने कार्यक्षेत्र में खोजें', 'Light mode': 'लाइट मोड', 'Dark mode': 'डार्क मोड', 'Save review request': 'समीक्षा अनुरोध सहेजें', 'Request type': 'अनुरोध प्रकार', 'Reason / details': 'कारण / विवरण', 'Requested amount (optional)': 'अनुरोधित राशि (वैकल्पिक)', 'Master name': 'मास्टर नाम', 'Supplier contact': 'आपूर्तिकर्ता संपर्क', 'Add master record': 'मास्टर रिकॉर्ड जोड़ें', 'Save master changes': 'मास्टर बदलाव सहेजें', 'Archive': 'संग्रहित करें', 'Restore': 'बहाल करें', 'Cancel edit': 'संपादन रद्द करें', 'Document type': 'दस्तावेज़ प्रकार', 'Review reason': 'समीक्षा कारण', 'Review type': 'समीक्षा प्रकार', 'Create review request': 'समीक्षा अनुरोध बनाएं', 'Account status': 'खाता स्थिति', 'Selling price (₹)': 'बिक्री मूल्य (₹)', 'Purchase cost (₹)': 'खरीद लागत (₹)', 'Opening stock': 'प्रारंभिक स्टॉक', 'Your business records only': 'केवल आपके व्यवसाय के रिकॉर्ड', 'Your product catalogue': 'आपके उत्पादों की सूची', 'View Loan': 'ऋण देखें', 'Installment': 'किस्त', 'Repayment schedule': 'भुगतान अनुसूची', 'Download statement': 'विवरण डाउनलोड करें', 'Contact support': 'सहायता से संपर्क करें', 'View installments': 'किस्तें देखें', 'No account linked': 'कोई खाता जुड़ा नहीं है', 'From date': 'आरंभ तारीख', 'To date': 'अंतिम तारीख', 'Debit': 'डेबिट', 'Credit': 'क्रेडिट', 'Balance': 'शेष', 'Account': 'खाता', 'Overview': 'अवलोकन', 'Loans': 'ऋण', 'Documents': 'दस्तावेज़', 'Devices': 'डिवाइस', 'Activity': 'गतिविधि', 'Create access': 'खाता एक्सेस बनाएं', 'Create customer login': 'ग्राहक लॉगिन बनाएं', 'Search name, mobile, IMEI or product': 'नाम, मोबाइल, IMEI या उत्पाद खोजें', 'Search product, brand or SKU': 'उत्पाद, ब्रांड या SKU खोजें', 'Save financed sale': 'ईएमआई बिक्री सहेजें', 'Register new customer': 'नया ग्राहक पंजीकृत करें', 'Transfer selected keys': 'चयनित कोड हस्तांतरित करें', 'Your business balance': 'आपके व्यवसाय का शेष', 'Own business records': 'अपने व्यवसाय के रिकॉर्ड', 'Sale date from': 'बिक्री की आरंभ तारीख', 'Sale date to': 'बिक्री की अंतिम तारीख', 'Product tax mode': 'उत्पाद कर मोड', 'Product GST (%)': 'उत्पाद जीएसटी (%)', 'Password': 'पासवर्ड', 'Role': 'भूमिका', 'Sign in': 'साइन इन', 'Forgot password?': 'पासवर्ड भूल गए?', 'Return to sign in': 'साइन इन पर लौटें', 'Request account recovery': 'खाता रिकवरी अनुरोध', 'Loading workspace…': 'कार्यक्षेत्र लोड हो रहा है…', 'View loan': 'ऋण देखें', 'Payment': 'भुगतान', 'No records': 'कोई रिकॉर्ड नहीं'
};
function useT() { const language = react_1.default.useContext(exports.LanguageContext); return value => language === 'Hindi' && typeof value === 'string' ? (hi[value] || value) : value; }

},
"src/features/loanBook.js":function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.legacyLoan = void 0;
exports.loanBalance = loanBalance;
exports.loanSchedule = loanSchedule;
exports.dueDate = dueDate;
exports.quoteLoan = quoteLoan;
exports.createLoan = createLoan;
exports.payLoan = payLoan;
// Additional loan accounts are separate from customer profiles. Legacy presentation
// loans remain readable and payable without changing their original identifiers.
const workspace_js_1 = require("../services/workspace.js");
const emi_js_1 = require("./emi.js");
const legacyLoan = c => ({ ...c, id: `legacy-${c.id}`, customerId: c.id, legacy: true, total: Math.round((c.price - c.down) * 100) / 100, frequency: 'monthly', method: 'zero', created: c.date, rows: (0, workspace_js_1.schedule)(c) });
exports.legacyLoan = legacyLoan;
function loanBalance(l) { return Math.max(0, Math.round((Number(l.total) - Number(l.paid || 0)) * 100) / 100); }
function loanSchedule(l) { if (l.legacy)
    return l.rows; let paid = Math.round(l.paid * 100); return l.rows.map((r, i) => { const due = Math.round(r.amount * 100), got = Math.min(Math.max(0, paid), due); paid -= got; return { ...r, no: i + 1, paid: got / 100, status: got === due ? 'Paid' : got ? 'Partial' : r.due < new Date().toISOString().slice(0, 10) ? 'Overdue' : 'Pending' }; }); }
function dueDate(start, frequency, period) { const d = new Date(start + 'T00:00:00Z'); if (!Number.isFinite(+d))
    throw Error('Invalid sale date'); if (frequency === 'monthly') {
    const day = d.getUTCDate();
    d.setUTCDate(1);
    d.setUTCMonth(d.getUTCMonth() + period);
    const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
    d.setUTCDate(Math.min(day, last));
}
else
    d.setUTCDate(d.getUTCDate() + period * (frequency === 'weekly' ? 7 : 14)); return d.toISOString().slice(0, 10); }
function quoteLoan(product, form) { if (!product)
    throw Error('Product unavailable'); const gst = Number(form.productGst || 0); if (!Number.isFinite(gst) || gst < 0 || gst > 100)
    throw Error('Invalid product GST'); const exclusive = form.taxMode === 'exclusive'; const price = Math.round(product.price * (exclusive ? 1 + gst / 100 : 1) * 100) / 100; const down = Number(form.down || 0), fee = Number(form.fee || 0); if (![price, down, fee].every(n => Number.isFinite(n) && Math.abs(n * 100 - Math.round(n * 100)) < 1e-6))
    throw Error('Use valid amounts with up to two decimals'); return { ...(0, emi_js_1.calculateEmi)({ ...form, price, down, fee }), price, down, productGst: gst, taxMode: exclusive ? 'exclusive' : 'inclusive', fee }; }
function createLoan(data, actor, form) {
    if (!workspace_js_1.businessRoles.includes(actor.role) || !(0, workspace_js_1.canPage)(actor, 'sales'))
        throw Error('Access denied');
    const s = (0, workspace_js_1.scope)(data, actor), c = s.customers.find(c => c.id === form.customerId), p = s.products.find(p => p.id === form.productId);
    if (!c || !p || p.stock < 1 || p.status !== 'Active')
        throw Error('Select an owned customer and available product');
    const q = quoteLoan(p, form), created = new Date().toISOString().slice(0, 10), id = (0, workspace_js_1.uid)(), serial = String(form.serial || '').trim(), serial2 = String(form.serial2 || '').trim();
    if (serial && serial === serial2)
        throw Error('Device identifiers must differ');
    const occupied = new Set([...data.customers.filter(x => x.owner === c.owner).flatMap(x => [x.imei, x.imei2]), ...(data.loanAccounts || []).filter(x => x.owner === c.owner).flatMap(x => [x.imei, x.imei2])].filter(Boolean));
    if ([serial, serial2].some(v => v && occupied.has(v)))
        throw Error('Identifier already assigned in this business');
    const l = { id, customerId: c.id, owner: c.owner, creator: actor.id, name: c.name, productId: p.id, model: p.name, price: q.price, down: q.down, total: q.total, principal: q.principal, interest: q.interest, fee: q.fee, feeGst: Number(form.gst || 0), productGst: q.productGst, taxMode: q.taxMode, frequency: form.frequency, method: form.method, rate: Number(form.rate || 0), months: Number(form.periods), created, date: created, paid: 0, imei: serial, imei2: serial2, rows: q.amounts.map((amount, i) => ({ no: i + 1, due: dueDate(created, form.frequency, i + 1), amount })), status: 'Active', agreement: 'Not signed', paymentVerification: 'Not connected' };
    return { ...data, loanAccounts: [...(data.loanAccounts || []), l], products: data.products.map(x => x.id === p.id ? { ...x, stock: x.stock - 1 } : x), movements: [...data.movements, { id: (0, workspace_js_1.uid)(), owner: c.owner, creator: actor.id, loanId: id, type: 'EMI sale', product: p.name, quantity: 1, before: p.stock, after: p.stock - 1, date: new Date().toISOString() }] };
}
function payLoan(data, actor, form) {
    if (!workspace_js_1.businessRoles.includes(actor.role) || !(0, workspace_js_1.canPage)(actor, 'collections'))
        throw Error('Access denied');
    const l = (0, workspace_js_1.scope)(data, actor).loans.find(x => x.id === form.loanId);
    if (!l)
        throw Error('Loan unavailable');
    const amount = Number(form.amount), reference = String(form.reference || '').trim();
    if (!Number.isFinite(amount) || amount <= 0 || Math.abs(amount * 100 - Math.round(amount * 100)) > 1e-6 || amount > loanBalance(l) || !reference || !['Cash', 'UPI', 'Bank transfer'].includes(form.method))
        throw Error('Invalid amount, reference or method');
    if (data.payments.some(p => p.owner === l.owner && p.reference.toLowerCase() === reference.toLowerCase()))
        throw Error('Duplicate reference');
    if (l.legacy) {
        const next = (0, workspace_js_1.recordPayment)(data, actor, { ...form, customerId: l.customerId, amount, reference });
        return { ...next, payments: next.payments.map((p, i) => i === next.payments.length - 1 ? { ...p, loanId: l.id, creator: actor.id, verification: 'Local entry only' } : p) };
    }
    return { ...data, loanAccounts: data.loanAccounts.map(x => x.id === l.id ? { ...x, paid: Math.round((x.paid + amount) * 100) / 100 } : x), payments: [...data.payments, { id: (0, workspace_js_1.uid)(), owner: l.owner, creator: actor.id, customerId: l.customerId, loanId: l.id, amount, reference, method: form.method, date: new Date().toISOString(), verification: 'Local entry only' }] };
}

},
"src/features/reviewRequests.js":function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reviewTypes = void 0;
exports.validateReview = validateReview;
exports.reviewTypes = { wallet: ['Recharge', 'Refund', 'Reserve credits', 'Release reservation'], installments: ['Reschedule', 'Settlement', 'Cancellation', 'Refund', 'Penalty waiver'], inventory: ['Supplier registration', 'Category registration', 'Brand registration', 'Stock reconciliation'], support: ['Dispute review', 'Ticket escalation'] };
function validateReview(p, s) { const area = String(p.area), type = String(p.type), target = String(p.target || ''), note = String(p.note || '').trim(), amount = p.amount === '' || p.amount == null ? null : Number(p.amount); if (!exports.reviewTypes[area]?.includes(type) || !note || note.length > 500)
    throw Error('Select a valid request and enter a reason (1–500 characters)'); if (amount !== null && (!Number.isFinite(amount) || amount <= 0 || Math.abs(amount * 100 - Math.round(amount * 100)) > 1e-6))
    throw Error('Invalid amount'); if (area === 'installments' && !s.loans.some(l => l.id === target))
    throw Error('Loan unavailable'); if (area === 'support' && !s.tickets.some(t => t.id === target))
    throw Error('Ticket unavailable'); if (['wallet', 'inventory'].includes(area) && target)
    throw Error('Unexpected target'); return { area, type, target, note, amount }; }

},
"src/features/xlsx.js":function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeXlsx = makeXlsx;
exports.downloadXlsx = downloadXlsx;
// Minimal standards-based XLSX writer: uncompressed ZIP, inline text, numeric cells.
const enc = new TextEncoder();
const xml = v => String(v ?? '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '').replace(/[&<>"']/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[x]));
function crc(b) { let c = 0xffffffff; for (const x of b) {
    c ^= x;
    for (let i = 0; i < 8; i++)
        c = (c >>> 1) ^ ((c & 1) ? 0xedb88320 : 0);
} return (c ^ 0xffffffff) >>> 0; }
function header(n, fields) { const a = new Uint8Array(n), v = new DataView(a.buffer); for (const [at, size, x] of fields)
    size === 2 ? v.setUint16(at, x, true) : v.setUint32(at, x, true); return a; }
function concat(a) { const b = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let off = 0; for (const x of a) {
    b.set(x, off);
    off += x.length;
} return b; }
function zip(files) { let off = 0; const local = [], central = []; for (const [name, content] of Object.entries(files)) {
    const n = enc.encode(name), b = enc.encode(content), c = crc(b), l = header(30, [[0, 4, 0x04034b50], [4, 2, 20], [14, 4, c], [18, 4, b.length], [22, 4, b.length], [26, 2, n.length]]), h = header(46, [[0, 4, 0x02014b50], [4, 2, 20], [6, 2, 20], [16, 4, c], [20, 4, b.length], [24, 4, b.length], [28, 2, n.length], [42, 4, off]]);
    local.push(l, n, b);
    central.push(h, n);
    off += l.length + n.length + b.length;
} const c = concat(central), count = Object.keys(files).length; return concat([...local, c, header(22, [[0, 4, 0x06054b50], [8, 2, count], [10, 2, count], [12, 4, c.length], [16, 4, off]])]); }
function col(i) { let s = ''; for (i++; i; i = Math.floor((i - 1) / 26))
    s = String.fromCharCode(65 + (i - 1) % 26) + s; return s; }
function makeXlsx(rows) { const ns = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main', rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', pkg = 'http://schemas.openxmlformats.org/package/2006/relationships'; const sheet = rows.map((r, i) => `<row r="${i + 1}">${r.map((v, j) => { const ref = col(j) + (i + 1); return typeof v === 'number' && Number.isFinite(v) ? `<c r="${ref}"><v>${v}</v></c>` : `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${xml(v)}</t></is></c>`; }).join('')}</row>`).join(''); return zip({ '[Content_Types].xml': '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>', '_rels/.rels': `<Relationships xmlns="${pkg}"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>`, 'xl/workbook.xml': `<workbook xmlns="${ns}" xmlns:r="${rel}"><sheets><sheet name="Report" sheetId="1" r:id="rId1"/></sheets></workbook>`, 'xl/_rels/workbook.xml.rels': `<Relationships xmlns="${pkg}"><Relationship Id="rId1" Type="${rel}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`, 'xl/worksheets/sheet1.xml': `<worksheet xmlns="${ns}"><sheetData>${sheet}</sheetData></worksheet>` }); }
function downloadXlsx(name, rows) { const url = URL.createObjectURL(new Blob([makeXlsx(rows)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }

},
"src/layouts/Workspace.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.labels = void 0;
exports.Workspace = Workspace;
const WorkspaceTools_jsx_1 = __importDefault(require("../features/WorkspaceTools.jsx"));
const react_1 = __importDefault(require("react"));
const workspace_js_1 = require("../services/workspace.js");
const Icon_jsx_1 = require("../components/Icon.jsx");
exports.labels = { cashbook: ['Cashbook & expenses', 'wallet'], audit: ['Activity log', 'file'], home: ['Dashboard', 'home'], network: ['Distribution network', 'users'], superdistributors: ['Super Distributors', 'users'], distributors: ['Distributors', 'users'], retailers: ['Retailers', 'users'], customers: ['Customers', 'users'], add: ['Add customer', 'plus'], products: ['Products', 'box'], inventory: ['Inventory', 'box'], sales: ['EMI sales', 'wallet'], installments: ['Installments', 'calendar'], collections: ['Collections', 'wallet'], devices: ['Devices', 'phone'], codes: ['FES codes', 'key'], history: ['Code history', 'qr'], wallet: ['Wallet', 'wallet'], staff: ['Staff management', 'users'], support: ['Call for service', 'support'], reports: ['Reports', 'chart'], notifications: ['Notifications', 'bell'], profile: ['Profile & settings', 'user'], myproducts: ['My products', 'phone'], payments: ['Payments', 'wallet'], receipts: ['Receipts', 'file'], agreement: ['Agreement', 'file'] };
function Workspace({ ctx, children }) { const { actor, page, go, logout, s } = ctx; const [menu, setMenu] = react_1.default.useState(false); const move = p => { setMenu(false); go(p); }; const list = workspace_js_1.nav[actor.role].filter(p => (0, workspace_js_1.canPage)(actor, p)); const hindi = ctx.data.settings[actor.id]?.language === 'Hindi'; const hi = { home: 'डैशबोर्ड', network: 'वितरण नेटवर्क', superdistributors: 'सुपर वितरक', distributors: 'वितरक', retailers: 'रिटेलर', customers: 'ग्राहक', add: 'ग्राहक जोड़ें', products: 'उत्पाद', inventory: 'स्टॉक', sales: 'ईएमआई बिक्री', installments: 'किस्तें', collections: 'वसूली', devices: 'डिवाइस', codes: 'एफईएस कोड', history: 'कोड इतिहास', wallet: 'वॉलेट', staff: 'स्टाफ', support: 'सहायता', reports: 'रिपोर्ट', notifications: 'सूचनाएं', profile: 'प्रोफाइल', myproducts: 'मेरे उत्पाद', payments: 'भुगतान', receipts: 'रसीदें', agreement: 'समझौता', cashbook: 'कैशबुक', audit: 'गतिविधि' }; const label = p => hindi ? hi[p] || exports.labels[p][0] : exports.labels[p][0]; return react_1.default.createElement("div", { className: 'app ' + (actor.role === 'Retailer' ? 'retailer' : actor.role === 'Customer' ? 'customer' : 'business') },
    react_1.default.createElement("a", { className: "fc-skip-link", href: "#workspace-main", onClick: e => { e.preventDefault(); document.getElementById('workspace-main')?.focus(); } }, "Skip to main content"),
    react_1.default.createElement("header", { className: "topbar" },
        react_1.default.createElement("button", { className: "menubtn", "aria-label": "Menu", "aria-expanded": menu, onClick: () => setMenu(!menu) }, "\u2630"),
        react_1.default.createElement("span", { className: "brandmark small" },
            react_1.default.createElement(Icon_jsx_1.Icon, { name: "lock", size: 20 })),
        react_1.default.createElement("b", null, "Famous Communication"),
        react_1.default.createElement("span", { className: "flex-1" }),
        react_1.default.createElement("button", { className: "rolebutton", onClick: () => move('notifications'), "aria-label": "Notifications" },
            react_1.default.createElement(Icon_jsx_1.Icon, { name: "bell", size: 22 }),
            s.notifications.filter(n => !n.read).length || ''),
        react_1.default.createElement("button", { className: "rolebutton", onClick: () => move('profile') }, actor.role)),
    react_1.default.createElement("aside", { className: 'sidebar ' + (menu ? 'open' : '') },
        react_1.default.createElement("div", { className: "sidebrand" },
            react_1.default.createElement("strong", null, actor.business),
            react_1.default.createElement("small", null,
                actor.role,
                " workspace")),
        list.map(p => react_1.default.createElement("button", { key: p, className: page === p ? 'navactive' : '', onClick: () => move(p) },
            react_1.default.createElement(Icon_jsx_1.Icon, { name: exports.labels[p][1], size: 19 }),
            label(p))),
        react_1.default.createElement("button", { onClick: logout },
            "\u21AA ",
            hindi ? 'लॉग आउट' : 'Sign out')),
    react_1.default.createElement("main", { className: "main", id: "workspace-main", tabIndex: -1 },
        react_1.default.createElement("div", { className: "content" },
            react_1.default.createElement(WorkspaceTools_jsx_1.default, { ctx: ctx }),
            children)),
    react_1.default.createElement("nav", { className: "bottomnav" }, (actor.role === 'Customer' ? ['home', 'installments', 'support', 'profile'] : list.includes('history') ? ['home', 'support', 'history', 'profile'] : ['home', 'customers', 'support', 'profile']).filter(p => (0, workspace_js_1.canPage)(actor, p)).map(p => react_1.default.createElement("button", { key: p, className: page === p ? 'selected' : '', onClick: () => move(p) },
        react_1.default.createElement(Icon_jsx_1.Icon, { name: exports.labels[p][1], size: 25 }),
        react_1.default.createElement("span", null, hindi ? label(p) : p === 'home' ? 'Home' : p === 'profile' ? 'User profile' : label(p)))))); }

},
"src/pages/Account.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Support = Support;
exports.Notifications = Notifications;
exports.Reports = Reports;
exports.Profile = Profile;
exports.CustomerPortal = CustomerPortal;
exports.ProviderPage = ProviderPage;
const BusinessTools_jsx_1 = require("../features/BusinessTools.jsx");
const loanBook_js_1 = require("../features/loanBook.js");
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const workspace_js_1 = require("../services/workspace.js");
const Products_jsx_1 = require("./Products.jsx");
function Support({ ctx }) { const { s, actor, run } = ctx; return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Call for service", subtitle: "Support and dealer feedback" }),
    react_1.default.createElement("form", { className: "form wideform", onSubmit: e => { e.preventDefault(); const form = e.currentTarget; run('support.create', (0, UI_jsx_1.values)(e), () => form.reset()); } },
        react_1.default.createElement(UI_jsx_1.Field, { label: "Category", name: "category", options: ['General', 'Payment dispute', 'Device support', 'Account recovery'], value: "General" }),
        react_1.default.createElement(UI_jsx_1.Field, { label: "Subject", name: "subject" }),
        react_1.default.createElement(UI_jsx_1.Field, { label: "Message", name: "message", type: "textarea" }),
        react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Create support ticket")),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Category', 'Subject', 'Message', 'Date', 'Status'], rows: s.tickets.map(t => [t.category || 'General', t.subject, t.message, (0, UI_jsx_1.date)(t.date), react_1.default.createElement(UI_jsx_1.Status, { value: t.status })]) })); }
function Notifications({ ctx }) { const { s, run } = ctx; const [filter, setFilter] = react_1.default.useState('All'), [query, setQuery] = react_1.default.useState(''); const rows = s.notifications.filter(n => (filter === 'All' || (filter === 'Unread' ? !n.read : n.read)) && [n.title, n.message].join(' ').toLowerCase().includes(query.trim().toLowerCase())); return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Notifications", subtitle: `${s.notifications.filter(n => !n.read).length} unread in your workspace` }),
    react_1.default.createElement(UI_jsx_1.Card, null,
        react_1.default.createElement("div", { className: "formgrid" },
            react_1.default.createElement("label", null,
                "Search notifications",
                react_1.default.createElement("input", { value: query, onChange: e => setQuery(e.target.value) })),
            react_1.default.createElement("label", null,
                "Read status",
                react_1.default.createElement("select", { value: filter, onChange: e => setFilter(e.target.value) }, ['All', 'Unread', 'Read'].map(v => react_1.default.createElement("option", { key: v }, v)))))),
    rows.map(n => react_1.default.createElement(UI_jsx_1.Card, { key: n.id },
        react_1.default.createElement("div", { className: "flex justify-between gap-3 items-start" },
            react_1.default.createElement("div", null,
                react_1.default.createElement("h3", null, n.title),
                react_1.default.createElement("p", null, n.message),
                react_1.default.createElement("small", null, (0, UI_jsx_1.date)(n.date))),
            react_1.default.createElement(UI_jsx_1.Button, { disabled: n.read || ctx.busy, kind: "outline", onClick: () => run('notification.read', { id: n.id }) }, n.read ? 'Read' : 'Mark read')))),
    !rows.length && react_1.default.createElement(UI_jsx_1.Empty, null, "No matching notifications")); }
function Reports({ ctx }) { const { s } = ctx; const rows = s.loans.map(c => [c.name, c.model, c.price, c.down, c.paid, (0, loanBook_js_1.loanBalance)(c), (0, loanBook_js_1.loanBalance)(c) > 0 ? 'Open' : 'Settled']); return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Reports & analytics", subtitle: "Own-business financial and inventory records" },
        react_1.default.createElement(UI_jsx_1.Button, { onClick: () => (0, UI_jsx_1.downloadCSV)('customer-loan-report.csv', [['Customer', 'Product', 'Price', 'Down', 'Paid', 'Outstanding', 'Status'], ...rows]) }, "Export CSV"),
        react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => window.print() }, "Print / PDF")),
    react_1.default.createElement("div", { className: "stats" }, [['Customers', s.customers.length], ['Total financed', (0, UI_jsx_1.money)(s.loans.reduce((n, c) => n + c.total, 0))], ['Collections', (0, UI_jsx_1.money)(s.loans.reduce((n, c) => n + c.paid, 0))], ['Outstanding', (0, UI_jsx_1.money)(s.loans.reduce((n, c) => n + (0, loanBook_js_1.loanBalance)(c), 0))]].map(([l, v]) => react_1.default.createElement("div", { className: "stat", key: l },
        react_1.default.createElement("small", null, l),
        react_1.default.createElement("strong", null, v)))),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Customer', 'Product', 'Price', 'Down', 'Paid', 'Outstanding', 'Status'], rows: rows.map(r => [...r.slice(0, 2), ...r.slice(2, 6).map(UI_jsx_1.money), r[6]]) }),
    react_1.default.createElement("h3", null, "Inventory valuation"),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Product', 'Stock', 'Cost', 'Value'], rows: s.products.map(p => [p.name, p.stock, (0, UI_jsx_1.money)(p.cost), (0, UI_jsx_1.money)(p.cost * p.stock)]) })); }
function Profile({ ctx }) { const { actor, data, run, logout } = ctx, settings = data.settings[actor.id] || {}; return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "User profile", subtitle: actor.role }),
    react_1.default.createElement(UI_jsx_1.Card, null,
        react_1.default.createElement("div", { className: "welcome" },
            react_1.default.createElement("img", { src: "assets/avatars/0.png", alt: "" }),
            react_1.default.createElement("div", null,
                react_1.default.createElement("h2", null, actor.name),
                react_1.default.createElement("p", null, actor.business))),
        react_1.default.createElement(UI_jsx_1.Table, { heads: ['Field', 'Value'], rows: [["Mobile", actor.mobile], ["Role", actor.role], ["City", actor.city || '—'], ["Account status", actor.status]] })),
    react_1.default.createElement("form", { className: "form wideform", onSubmit: e => { e.preventDefault(); const f = (0, UI_jsx_1.values)(e); run('profile.preferences', f); } },
        react_1.default.createElement("h3", null, "Preferences"),
        react_1.default.createElement(UI_jsx_1.Field, { label: "Language", name: "language", options: ['English', 'Hindi'], value: settings.language || 'English' }),
        react_1.default.createElement(UI_jsx_1.Field, { label: "Notification preference", name: "notifications", options: ['Enabled', 'Disabled'], value: settings.notifications || 'Enabled' }),
        react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Save preferences")),
    ['Admin', 'Super Distributor', 'Distributor', 'Retailer'].includes(actor.role) && react_1.default.createElement(BusinessTools_jsx_1.BusinessSettings, { ctx: ctx }),
    react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: logout }, "Sign out")); }
function CustomerPortal({ ctx }) {
    const { s, go, page } = ctx, c = s.customers[0];
    if (!c)
        return react_1.default.createElement(UI_jsx_1.Empty, null, "No account linked");
    if (page === 'myproducts')
        return react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement(UI_jsx_1.Heading, { title: "My products" }),
            react_1.default.createElement(UI_jsx_1.Card, null,
                s.products.map(p => react_1.default.createElement("div", { key: p.id, className: "flex flex-wrap gap-4 items-center" },
                    react_1.default.createElement(Products_jsx_1.ProductArt, { p: p }),
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("h2", null, p.name),
                        react_1.default.createElement("p", null,
                            p.category,
                            " \u00B7 ",
                            p.brand),
                        react_1.default.createElement("p", null, (0, UI_jsx_1.money)(s.loans.filter(l => l.productId === p.id).reduce((n, l) => n + l.price, 0))),
                        react_1.default.createElement("p", null,
                            "Device identifiers: ",
                            s.loans.filter(l => l.productId === p.id).map(l => l.imei || 'Not applicable').join(', '))))),
                react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('installments') }, "View installments")));
    if (page === 'payments' || page === 'receipts')
        return react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement(UI_jsx_1.Heading, { title: page === 'payments' ? 'Payments' : 'Receipts' }),
            react_1.default.createElement(UI_jsx_1.Card, null,
                react_1.default.createElement("h3", null,
                    "Outstanding: ",
                    (0, UI_jsx_1.money)(s.loans.reduce((n, l) => n + (0, loanBook_js_1.loanBalance)(l), 0))),
                react_1.default.createElement("p", null, "Contact your financing business to verify payment options. Online checkout is not connected."),
                react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('support') }, "Contact support")),
            react_1.default.createElement(UI_jsx_1.Table, { heads: ['Reference', 'Amount', 'Method', 'Date'], rows: s.payments.map(p => [p.reference, (0, UI_jsx_1.money)(p.amount), p.method, (0, UI_jsx_1.date)(p.date)]) }),
            s.payments.length > 0 && react_1.default.createElement(UI_jsx_1.Button, { onClick: () => (0, UI_jsx_1.downloadCSV)('payments.csv', [['Reference', 'Amount', 'Method', 'Date'], ...s.payments.map(p => [p.reference, p.amount, p.method, p.date])]) }, "Download statement"));
    return react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement(UI_jsx_1.Heading, { title: "User agreement" }),
        react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Financed product summary"),
            react_1.default.createElement(UI_jsx_1.Table, { heads: ['Field', 'Value'], rows: s.loans.flatMap(l => [["Customer", c.name], ["Product", l.model], ["Price", (0, UI_jsx_1.money)(l.price)], ["Total payable", (0, UI_jsx_1.money)(l.total)], ["Tenure", `${l.months} ${l.frequency}`]]) }),
            react_1.default.createElement("p", { className: "muted" }, "Illustrative account terms, not a signed legal agreement."),
            react_1.default.createElement(UI_jsx_1.Button, { onClick: () => window.print() }, "Print summary")));
}
function ProviderPage({ ctx }) {
    const { page, go, s, selected } = ctx, c = s.customers.find(x => x.id === selected);
    const [chosen, setChosen] = react_1.default.useState([]), [draft, setDraft] = react_1.default.useState('');
    const titles = { qr: 'Enrollment QR', runningqr: 'Running app QR', bulklock: 'Bulk lock', bulkunlock: 'Bulk unlock', release: 'Device release', iphone: 'iPhone locker', lockmessage: 'Lockscreen dynamic message', mandate: 'E-Mandate', video: 'Installation guide', credit: 'Credit score enquiry', advertisement: 'Send advertisement' };
    const isBulk = ['bulklock', 'bulkunlock'].includes(page), isMessage = ['lockmessage', 'advertisement'].includes(page), isQR = ['qr', 'runningqr'].includes(page);
    return react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement(UI_jsx_1.Heading, { title: titles[page] || 'Device services', subtitle: "Integration workspace", back: () => go('home') }),
        isQR ? react_1.default.createElement(UI_jsx_1.Card, { className: "text-center" },
            react_1.default.createElement("div", { className: "qr-placeholder" },
                react_1.default.createElement("span", null, "QR")),
            react_1.default.createElement("h3", null, page === 'qr' ? 'Device enrollment' : 'Existing device enrollment'),
            react_1.default.createElement("p", null, "Official provider connection required to issue a valid enrollment code."),
            react_1.default.createElement(UI_jsx_1.Button, { disabled: true }, "Generate official QR")) : isBulk ? react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement(UI_jsx_1.Card, null,
                react_1.default.createElement("h3", null, "Select devices for review"),
                react_1.default.createElement("p", null, "Only your own registered device records are shown. Remote restrictions require provider authorization."),
                react_1.default.createElement(UI_jsx_1.Table, { heads: ['Select', 'Customer', 'Product', 'Recorded status'], rows: s.customers.filter(x => x.status !== 'Removed').map(x => [react_1.default.createElement("input", { type: "checkbox", "aria-label": 'Select ' + x.name, checked: chosen.includes(x.id), onChange: e => setChosen(e.target.checked ? [...chosen, x.id] : chosen.filter(id => id !== x.id)) }), x.name, x.model, react_1.default.createElement(UI_jsx_1.Status, { value: x.status })]) }),
                react_1.default.createElement("p", null,
                    chosen.length,
                    " selected"),
                react_1.default.createElement(UI_jsx_1.Button, { disabled: true },
                    page === 'bulklock' ? 'Lock' : 'Unlock',
                    " selected devices"))) : isMessage ? react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Message preview"),
            react_1.default.createElement("form", { className: "form innerform", onSubmit: e => e.preventDefault() },
                react_1.default.createElement("label", null,
                    "Message",
                    react_1.default.createElement("textarea", { rows: 4, maxLength: 240, value: draft, onChange: e => setDraft(e.target.value), placeholder: "Write a customer message" })),
                react_1.default.createElement("div", { className: "message-preview" },
                    react_1.default.createElement("strong", null, "Famous Communication"),
                    react_1.default.createElement("p", null, draft || 'Your message will appear here')),
                react_1.default.createElement("p", { className: "muted" }, "No external delivery connection. This is a local preview."),
                react_1.default.createElement(UI_jsx_1.Button, { disabled: true }, "Send to devices"))) : page === 'video' ? react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Installation guide"),
            react_1.default.createElement("div", { className: "guide-grid" }, ['Register customer and financed product', 'Confirm customer consent', 'Check provider compatibility', 'Use an official enrollment link', 'Verify enrollment from provider'].map((t, i) => react_1.default.createElement("div", { className: "guide-step", key: t },
                react_1.default.createElement("span", null, i + 1),
                t))),
            react_1.default.createElement("p", null, "Official installation media can be connected when the provider is configured."),
            react_1.default.createElement(UI_jsx_1.Button, { disabled: true }, "Play installation video")) : page === 'credit' ? react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Credit enquiry"),
            react_1.default.createElement("form", { className: "form innerform", onSubmit: e => e.preventDefault() },
                react_1.default.createElement(UI_jsx_1.Field, { label: "Customer", name: "customer", options: s.customers.map(c => ({ value: c.id, label: c.name })) }),
                react_1.default.createElement("p", { className: "muted" }, "A credit bureau connection and customer authorization are required. No score is generated here."),
                react_1.default.createElement(UI_jsx_1.Button, { disabled: true }, "Request credit score"))) : page === 'mandate' ? react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "Automatic payment mandate"),
            react_1.default.createElement("form", { className: "form innerform", onSubmit: e => e.preventDefault() },
                react_1.default.createElement(UI_jsx_1.Field, { label: "Customer", name: "customer", options: s.customers.map(c => ({ value: c.id, label: c.name })) }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Payment frequency", name: "frequency", options: ['Monthly', 'Weekly', 'Fortnightly'] }),
                react_1.default.createElement("p", { className: "muted" }, "A verified mandate provider is required to create an actual payment authorization."),
                react_1.default.createElement(UI_jsx_1.Button, { disabled: true }, "Create mandate"))) : react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, c ? c.name : page === 'iphone' ? 'iPhone compatibility' : 'Provider connection required'),
            c && react_1.default.createElement(UI_jsx_1.Table, { heads: ['Field', 'Value'], rows: [["Product", c.model], ["Status", c.status], ["Outstanding", (0, UI_jsx_1.money)(s.loans.reduce((n, l) => n + (0, loanBook_js_1.loanBalance)(l), 0))]] }),
            react_1.default.createElement("p", null, "Official provider integration is not connected. No physical device action can be executed here."),
            react_1.default.createElement(UI_jsx_1.Button, { disabled: true }, page === 'release' ? 'Confirm provider release' : 'Verify provider compatibility')),
        react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => go('home') }, "Back to dashboard"));
}

},
"src/pages/Customers.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customers = Customers;
exports.CustomerForm = CustomerForm;
exports.Details = Details;
const react_1 = __importDefault(require("react"));
const Icon_jsx_1 = require("../components/Icon.jsx");
const UI_jsx_1 = require("../components/UI.jsx");
const workspace_js_1 = require("../services/workspace.js");
const DeviceActionPanel_jsx_1 = __importDefault(require("../components/DeviceActionPanel.jsx"));
const CustomerOverview_jsx_1 = __importDefault(require("../features/CustomerOverview.jsx"));
function Customers({ ctx }) {
    const { s, page, go, notice } = ctx, [q, setQ] = react_1.default.useState(''), [filter, setFilter] = react_1.default.useState('All'), [day, setDay] = react_1.default.useState('');
    const status = { locked: 'Locked', pending: 'Pending', active: 'Active', removed: 'Removed' }[page] || filter;
    const rows = s.customers.filter(c => (status === 'All' || c.status === status) && (!day || c.date === day) && [c.name, c.mobile, c.model, c.imei, c.imei2].join(' ').toLowerCase().includes(q.toLowerCase()));
    return react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement(UI_jsx_1.Heading, { title: { locked: 'Locked users', pending: 'Pending devices', active: 'Active devices', removed: 'Removed users', devices: 'Customers & Devices' }[page] || 'Customers', subtitle: "Your business records only" },
            react_1.default.createElement("span", { className: "count" }, rows.length),
            react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('add') }, "+ Add customer")),
        react_1.default.createElement(UI_jsx_1.Search, { value: q, onChange: setQ, placeholder: "Search name, mobile, IMEI or product" }),
        react_1.default.createElement("div", { className: "filters" },
            ['All', 'Pending', 'Active', 'Locked', 'Removed'].map(t => react_1.default.createElement(UI_jsx_1.Button, { key: t, kind: status === t ? '' : 'outline', onClick: () => {
                    setFilter(t);
                    if (page !== 'customers' && page !== 'devices')
                        go('devices');
                } }, t)),
            react_1.default.createElement("input", { type: "date", "aria-label": "Registration date", value: day, onChange: e => setDay(e.target.value) })),
        rows.length ? react_1.default.createElement("div", { className: "customer-list" }, rows.map(c => react_1.default.createElement("article", { key: c.id, className: "purple customer-card" },
            react_1.default.createElement("span", { className: 'status ' + c.status.toLowerCase() }, c.status),
            react_1.default.createElement("p", { className: "registered" }, (0, UI_jsx_1.date)(c.date)),
            react_1.default.createElement("div", { className: "cardcols" },
                react_1.default.createElement("div", null,
                    react_1.default.createElement(UI_jsx_1.Row, { icon: "lock" }, "Famous Communication"),
                    react_1.default.createElement(UI_jsx_1.Row, { icon: "user" }, c.name),
                    react_1.default.createElement(UI_jsx_1.Row, { icon: "call" }, c.mobile),
                    react_1.default.createElement(UI_jsx_1.Row, { icon: "qr" }, c.imei || 'Not applicable'),
                    react_1.default.createElement(UI_jsx_1.Row, { icon: "qr" }, c.imei2 || 'Not applicable'),
                    react_1.default.createElement(UI_jsx_1.Row, { icon: "phone" }, c.model)),
                react_1.default.createElement("div", { className: "cardactions" },
                    react_1.default.createElement("img", { src: c.avatar, alt: "Customer profile" }),
                    react_1.default.createElement(UI_jsx_1.Button, { kind: "red", disabled: true }, "LOCK"),
                    react_1.default.createElement(UI_jsx_1.Button, { kind: "green", disabled: true }, "UNLOCK"),
                    react_1.default.createElement(UI_jsx_1.Button, { kind: "dark", onClick: () => go('details', c.id) }, "MORE"),
                    react_1.default.createElement(UI_jsx_1.Button, { kind: "green", onClick: () => notice('Contact ' + c.name + ' at ' + c.mobile + '. External messaging is not connected.') }, "WHATSAPP")))))) : react_1.default.createElement(UI_jsx_1.Empty, null));
}
function CustomerForm({ ctx, editing = false }) {
    const { s, selected, go, run } = ctx, c = editing ? s.customers.find(x => x.id === selected) : null;
    const [avatar, setAvatar] = react_1.default.useState(c?.avatar || '');
    if (editing && !c)
        return react_1.default.createElement(UI_jsx_1.Empty, null, "Customer not found");
    return react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement(UI_jsx_1.Heading, { title: editing ? 'Edit customer' : 'Add customer', back: () => go('customers') }),
        react_1.default.createElement("form", { className: "form wideform", onSubmit: e => { e.preventDefault(); const f = { ...(0, UI_jsx_1.values)(e), avatar }; run('customer.save', { form: f, id: c?.id }, () => go('customers')); } },
            react_1.default.createElement("div", { className: "form-photo" },
                react_1.default.createElement("img", { src: avatar || 'assets/avatars/0.png', alt: "Customer photo" }),
                react_1.default.createElement("label", null,
                    "Customer photo",
                    react_1.default.createElement("input", { type: "file", accept: "image/png,image/jpeg,image/webp", onChange: e => {
                            const file = e.target.files[0];
                            if (file && file.size <= 500000 && ['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
                                const r = new FileReader();
                                r.onload = () => setAvatar(r.result);
                                r.readAsDataURL(file);
                            }
                            else if (file)
                                ctx.notice('Choose a PNG, JPEG or WebP image under 500 KB.');
                        } }))),
            react_1.default.createElement("div", { className: "formgrid" },
                react_1.default.createElement(UI_jsx_1.Field, { label: "Full name", name: "name", value: c?.name }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Mobile number", name: "mobile", type: "tel", value: c?.mobile }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Alternate number", name: "alternate", required: false, value: c?.alternate }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Email", name: "email", type: "email", required: false, value: c?.email }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "City", name: "city", value: c?.city || ctx.actor.city }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Address", name: "address", type: "textarea", value: c?.address, required: false }),
                !editing && react_1.default.createElement(UI_jsx_1.Field, { label: "Product", name: "productId", options: s.products.map(p => ({ value: p.id, label: p.name })), required: false }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "IMEI / Serial", name: "imei", value: c?.imei, required: false }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Second IMEI", name: "imei2", value: c?.imei2, required: false })),
            react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, editing ? 'Save changes' : 'Register customer')));
}
function Details({ ctx }) {
    const { s, selected, go, notice } = ctx, c = s.customers.find(x => x.id === selected);
    const [access, setAccess] = react_1.default.useState(false);
    if (!c)
        return react_1.default.createElement(UI_jsx_1.Empty, null, "Customer not found in your workspace.");
    return react_1.default.createElement("div", { className: "detail" },
        react_1.default.createElement(UI_jsx_1.Heading, { title: "Customer details", back: () => go('customers') },
            react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => go('customerEdit', c.id) }, "Edit")),
        react_1.default.createElement("div", { className: "portrait" },
            react_1.default.createElement("img", { src: c.avatar, alt: "Customer profile" }),
            react_1.default.createElement("h2", null, "Famous Communication")),
        react_1.default.createElement("div", { className: "purple detailcard" },
            react_1.default.createElement(UI_jsx_1.Row, { icon: "user" }, c.name),
            react_1.default.createElement(UI_jsx_1.Row, { icon: "call" },
                "+91 ",
                c.mobile),
            react_1.default.createElement(UI_jsx_1.Row, { icon: "call" }, c.alternate || 'Not provided'),
            react_1.default.createElement(UI_jsx_1.Row, { icon: "qr" }, c.imei || 'Not applicable'),
            react_1.default.createElement(UI_jsx_1.Row, { icon: "calendar" }, (0, UI_jsx_1.date)(c.date)),
            react_1.default.createElement("div", { className: "split" },
                react_1.default.createElement(UI_jsx_1.Button, { kind: "orange", onClick: () => go('loan', c.id) }, "View Loan"),
                react_1.default.createElement(UI_jsx_1.Button, { kind: "charcoal", onClick: () => go('installments', c.id) }, "Installment"))),
        react_1.default.createElement("div", { className: "detailquick" }, [['User location', 'pin', 'Location sharing requires customer approval.'], ['Phone number', 'call', c.mobile], ['Unlock code', 'unlock', 'Official provider required.'], ['Device info', 'phone', `${c.model} · ${c.imei || 'No device identifier'} · ${c.status}`]].map(([l, i, m]) => react_1.default.createElement(UI_jsx_1.Button, { key: l, kind: "dark", onClick: () => notice(m) },
            react_1.default.createElement(Icon_jsx_1.Icon, { name: i }),
            l,
            " ",
            react_1.default.createElement("span", { className: "ml-auto" }, "\u203A")))),
        ['Admin', 'Super Distributor', 'Distributor', 'Retailer'].includes(ctx.actor.role) && react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("div", { className: "flex flex-wrap justify-between items-center gap-2" },
                react_1.default.createElement("div", null,
                    react_1.default.createElement("h3", null, "Customer portal access"),
                    react_1.default.createElement("p", { className: "muted" }, ctx.data.accounts.some(a => a.customerId === c.id) ? 'Account registered · ' + c.mobile : 'No portal account registered')),
                !ctx.data.accounts.some(a => a.customerId === c.id) && react_1.default.createElement(UI_jsx_1.Button, { onClick: () => setAccess(!access) }, "Create access")),
            access && react_1.default.createElement("form", { className: "form innerform", onSubmit: e => { e.preventDefault(); ctx.run('customer.access', { id: c.id, password: (0, UI_jsx_1.values)(e).password }, () => setAccess(false)); } },
                react_1.default.createElement(UI_jsx_1.Field, { label: "Initial password (minimum 8 characters)", name: "password", type: "password" }),
                react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Create customer login"))),
        react_1.default.createElement(CustomerOverview_jsx_1.default, { ctx: ctx, customer: c }),
        react_1.default.createElement(DeviceActionPanel_jsx_1.default, { key: c.id, customer: c, go: go, notice: notice }));
}

},
"src/pages/Dashboard.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Dashboard;
const AdminStage03_jsx_1 = require("../features/AdminStage03.jsx");
const Analytics_jsx_1 = require("../features/Analytics.jsx");
const loanBook_js_1 = require("../features/loanBook.js");
const react_1 = __importDefault(require("react"));
const Icon_jsx_1 = require("../components/Icon.jsx");
const UI_jsx_1 = require("../components/UI.jsx");
const workspace_js_1 = require("../services/workspace.js");
const roleCopy = { Admin: ['Platform administration', 'EMI Finance & Device Management', 'Manage your direct business, distribution partners and financial operations.'], 'Super Distributor': ['Regional network', 'Super Distributor Dashboard', 'Manage your appointed distributors, retailers and key allocations.'], Distributor: ['Distribution operations', 'Distributor Dashboard', 'Manage your own retailer network, key inventory and business accounts.'], Retailer: ['Retail operations', 'Retailer Dashboard', 'Manage your own customers, financed products and EMI collections.'], Staff: ['Assigned operations', 'Staff Dashboard', 'Manage your assigned customer records, inventory and collections.'] };
const shortcuts = [['Add customer', 'user', 'add'], ['Enrollment QR', 'qr', 'qr'], ['Total customer', 'users', 'customers'], ['Removed users', 'trash', 'removed'], ['Balance keys', 'key', 'codes'], ['Call for service', 'support', 'support'], ['Installation video', 'video', 'video'], ['Running app QR', 'qr', 'runningqr'], ['TV financing', 'tv', 'tvproducts'], ['Bulk lock', 'lock', 'bulklock'], ['Bulk unlock', 'unlock', 'bulkunlock'], ['Dealer feedback', 'message', 'feedback']];
function Dashboard({ ctx }) {
    const { actor, s, go } = ctx, cs = s.customers, active = cs.filter(c => c.status === 'Active').length, locked = cs.filter(c => c.status === 'Locked').length, pending = cs.filter(c => c.status === 'Pending').length, available = s.codes.filter(c => c.status === 'Available').length, total = s.loans.reduce((n, l) => n + (0, loanBook_js_1.loanBalance)(l), 0);
    const tile = (label, value, icon, page) => react_1.default.createElement("button", { key: label, className: "stat", onClick: () => go(page) },
        react_1.default.createElement(Icon_jsx_1.Icon, { name: icon, size: 25 }),
        react_1.default.createElement("small", null, label),
        react_1.default.createElement("strong", null, value));
    const welcome = react_1.default.createElement("div", { className: "welcome" },
        react_1.default.createElement("img", { src: actor.role === 'Customer' ? cs[0]?.avatar : 'assets/avatars/' + ({ a: 0, s: 2, d: 4, r: 6, t: 8 }[actor.id] || 0) + '.png', alt: "" }),
        react_1.default.createElement("div", null,
            react_1.default.createElement("p", null, "Welcome back"),
            react_1.default.createElement("h2", null, actor.name),
            react_1.default.createElement("small", { className: "muted" }, actor.business)),
        react_1.default.createElement("button", { className: "iconbtn ml-auto", onClick: () => go('notifications'), "aria-label": "Notifications" },
            react_1.default.createElement(Icon_jsx_1.Icon, { name: "bell" })));
    if (actor.role === 'Admin' && ctx.mode === 'live')
        return react_1.default.createElement(AdminStage03_jsx_1.AdminDashboard, { ctx: ctx });
    if (actor.role === 'Customer') {
        const c = cs[0], next = s.loans.flatMap(loanBook_js_1.loanSchedule).filter(x => x.status !== 'Paid').sort((a, b) => a.due.localeCompare(b.due))[0];
        return react_1.default.createElement("div", { className: "customerhome" },
            welcome,
            react_1.default.createElement("div", { className: "purple hero" },
                react_1.default.createElement("small", null, "Remaining EMI amount"),
                react_1.default.createElement("h1", null, (0, UI_jsx_1.money)(total)),
                react_1.default.createElement("p", null,
                    "Next installment: ",
                    next ? (0, UI_jsx_1.money)(next.amount - next.paid) + ' · ' + next.due : 'No payment due'),
                react_1.default.createElement(UI_jsx_1.Button, { kind: "soft", onClick: () => go('installments') }, "View installment schedule")),
            react_1.default.createElement("div", { className: "shortcuts customer-grid" }, [['My products', 'phone', 'myproducts'], ['Installments', 'calendar', 'installments'], ['Make payment', 'wallet', 'payments'], ['Receipts', 'file', 'receipts'], ['Agreement', 'file', 'agreement'], ['Support', 'support', 'support']].map(([label, icon, p]) => react_1.default.createElement(UI_jsx_1.Shortcut, { key: p, label: label, icon: icon, onClick: () => go(p) }))));
    }
    if (actor.role === 'Retailer')
        return react_1.default.createElement("div", { className: "retailer-home" },
            welcome,
            react_1.default.createElement("div", { className: "service-banner" },
                react_1.default.createElement("div", null,
                    react_1.default.createElement("small", null, "FAMOUS COMMUNICATION"),
                    react_1.default.createElement("h1", null, "Customer Service"),
                    react_1.default.createElement("p", null, "We're here to help your business grow."),
                    react_1.default.createElement(UI_jsx_1.Button, { kind: "soft", onClick: () => go('support') }, "Contact support")),
                react_1.default.createElement(Icon_jsx_1.Icon, { name: "support", size: 76 })),
            react_1.default.createElement("div", { className: "promo" },
                react_1.default.createElement("article", null,
                    react_1.default.createElement("small", null, "Coming soon"),
                    react_1.default.createElement("h3", null, "E-Mandate"),
                    react_1.default.createElement("p", null, "Manage recurring payments"),
                    react_1.default.createElement(UI_jsx_1.Button, { kind: "soft", onClick: () => go('mandate') }, "View service")),
                react_1.default.createElement("article", null,
                    react_1.default.createElement("small", null, "Provider required"),
                    react_1.default.createElement("h3", null, "iPhone Locker"),
                    react_1.default.createElement("p", null, "Device compatibility"),
                    react_1.default.createElement(UI_jsx_1.Button, { kind: "soft", onClick: () => go('iphone') }, "View service"))),
            react_1.default.createElement("div", { className: "purple device-stats" },
                [['Pending devices', pending, 'pending'], ['Active devices', active, 'active'], ['Locked devices', locked, 'locked'], ["Today's activation", 0, 'active']].map(([label, count, p]) => react_1.default.createElement("button", { key: label, className: "statrow", onClick: () => go(p) },
                    react_1.default.createElement("span", { className: "mini" },
                        react_1.default.createElement(Icon_jsx_1.Icon, { name: "phone" })),
                    label,
                    react_1.default.createElement("strong", null, count))),
                react_1.default.createElement(UI_jsx_1.Button, { kind: "soft", onClick: () => go('devices') }, "See more \u2304")),
            react_1.default.createElement("div", { className: "shortcuts" }, shortcuts.map(([label, icon, p]) => react_1.default.createElement(UI_jsx_1.Shortcut, { key: label, label: label, icon: icon, detail: p === 'codes' ? `${available} available` : null, onClick: () => go(p) }))),
            react_1.default.createElement("div", { className: "featuretiles" }, [['Check your credit score', 'chart', 'credit'], ['Send advertisement', 'message', 'advertisement'], ['Lockscreen dynamic message', 'bell', 'lockmessage']].map(([l, i, p]) => react_1.default.createElement("button", { key: p, onClick: () => go(p) },
                react_1.default.createElement("b", null, l),
                react_1.default.createElement(Icon_jsx_1.Icon, { name: i, size: 42 })))),
            react_1.default.createElement("div", { className: "grid grid-cols-2 gap-3 mt-4" },
                tile('Own outstanding', (0, UI_jsx_1.money)(total), 'wallet', 'collections'),
                tile('Products', s.products.length, 'box', 'products')));
    const copy = roleCopy[actor.role], network = (0, workspace_js_1.canPage)(actor, 'network');
    return react_1.default.createElement("div", { className: "desktop-home" },
        welcome,
        react_1.default.createElement("div", { className: "purple hero" },
            react_1.default.createElement("small", null, copy[0]),
            react_1.default.createElement("h1", null, copy[1]),
            react_1.default.createElement("p", null, copy[2])),
        react_1.default.createElement("div", { className: "stats" },
            network && tile(actor.role === 'Admin' ? 'Super distributors' : actor.role === 'Super Distributor' ? 'My distributors' : 'My retailers', s.children.filter(x => x.role === (actor.role === 'Admin' ? 'Super Distributor' : actor.role === 'Super Distributor' ? 'Distributor' : 'Retailer')).length, 'users', actor.role === 'Admin' ? 'superdistributors' : actor.role === 'Super Distributor' ? 'distributors' : 'retailers'),
            network && actor.role !== 'Distributor' && tile('My retailers', s.children.filter(x => x.role === 'Retailer').length, 'users', 'retailers'),
            actor.role === 'Admin' && tile('My distributors', s.children.filter(x => x.role === 'Distributor').length, 'users', 'distributors'),
            tile(actor.role === 'Staff' ? 'Assigned customers' : 'My customers', cs.length, 'users', 'customers'),
            tile('Pending devices', pending, 'phone', 'pending'),
            tile('Active devices', active, 'check', 'active'),
            tile('Locked devices', locked, 'lock', 'locked'),
            tile('Outstanding EMI', (0, UI_jsx_1.money)(total), 'wallet', 'collections'),
            tile('Products in stock', s.products.reduce((n, p) => n + p.stock, 0), 'box', 'inventory'),
            (0, workspace_js_1.canPage)(actor, 'codes') && tile('Available FES keys', available, 'key', 'codes'),
            (0, workspace_js_1.canPage)(actor, 'wallet') && tile('Wallet balance', (0, UI_jsx_1.money)(s.wallet), 'wallet', 'wallet')),
        actor.role !== 'Staff' && react_1.default.createElement(Analytics_jsx_1.AnalyticsSummary, { s: s }),
        react_1.default.createElement("h3", { className: "section-title" }, "Quick actions"),
        react_1.default.createElement("div", { className: "shortcuts" }, (network ? [['Add partner', 'users', 'network']] : []).concat([['Add customer', 'user', 'add'], ['Add product', 'box', 'productAdd'], ['Inventory', 'box', 'inventory'], ['EMI sale', 'wallet', 'sales'], ['Collections', 'calendar', 'collections'], ['Support', 'support', 'support'], ['Reports', 'chart', 'reports'], ['Code history', 'qr', 'history']]).filter(x => (0, workspace_js_1.canPage)(actor, x[2])).map(([label, icon, p]) => react_1.default.createElement(UI_jsx_1.Shortcut, { key: p, label: label, icon: icon, onClick: () => go(p) }))),
        actor.role === 'Admin' && react_1.default.createElement("div", { className: "grid md:grid-cols-2 gap-4 mt-4" },
            react_1.default.createElement(UI_jsx_1.Card, null,
                react_1.default.createElement("h3", null, "Distribution overview"),
                ['Super Distributor', 'Distributor', 'Retailer'].map(r => react_1.default.createElement("div", { className: "flex justify-between items-center py-3 border-b border-purple-100", key: r },
                    react_1.default.createElement("span", null, r),
                    react_1.default.createElement("strong", null, s.children.filter(a => a.role === r).length))),
                react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => go('network') }, "Manage network")),
            react_1.default.createElement(UI_jsx_1.Card, null,
                react_1.default.createElement("h3", null, "Direct business summary"),
                react_1.default.createElement("p", null,
                    "Financed accounts: ",
                    react_1.default.createElement("b", null, s.loans.length)),
                react_1.default.createElement("p", null,
                    "Collections: ",
                    react_1.default.createElement("b", null, (0, UI_jsx_1.money)(s.loans.reduce((n, l) => n + l.paid, 0)))),
                react_1.default.createElement("p", null,
                    "Staff accounts: ",
                    react_1.default.createElement("b", null, s.staff.length)),
                react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => go('reports') }, "Business reports"))),
        actor.role === 'Super Distributor' && react_1.default.createElement("div", { className: "grid md:grid-cols-2 gap-4 mt-4" },
            react_1.default.createElement(UI_jsx_1.Card, null,
                react_1.default.createElement("h3", null, "Regional partner allocation"),
                react_1.default.createElement("p", null,
                    "Distributors appointed: ",
                    react_1.default.createElement("b", null, s.children.filter(a => a.role === 'Distributor').length)),
                react_1.default.createElement("p", null,
                    "Direct retailers: ",
                    react_1.default.createElement("b", null, s.children.filter(a => a.role === 'Retailer').length)),
                react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('network') }, "Manage regional network")),
            react_1.default.createElement(UI_jsx_1.Card, null,
                react_1.default.createElement("h3", null, "Key distribution"),
                react_1.default.createElement("p", null,
                    "Available: ",
                    react_1.default.createElement("b", null, available),
                    " \u00B7 Reserved: ",
                    react_1.default.createElement("b", null, s.codes.length - available)),
                react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('codes') }, "Allocate FES keys"))),
        actor.role === 'Distributor' && react_1.default.createElement("div", { className: "grid md:grid-cols-2 gap-4 mt-4" },
            react_1.default.createElement(UI_jsx_1.Card, null,
                react_1.default.createElement("h3", null, "My retailer network"),
                react_1.default.createElement("p", null,
                    s.children.length,
                    " direct retailers"),
                react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('network') }, "Add / manage retailers")),
            react_1.default.createElement(UI_jsx_1.Card, null,
                react_1.default.createElement("h3", null, "Retailer key supply"),
                react_1.default.createElement("p", null,
                    available,
                    " keys ready to allocate"),
                react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('codes') }, "Manage FES supply"))),
        actor.role === 'Staff' && react_1.default.createElement(UI_jsx_1.Card, null,
            react_1.default.createElement("h3", null, "My assigned work"),
            react_1.default.createElement("p", null,
                cs.length,
                " assigned customers \u00B7 ",
                s.products.length,
                " assigned products"),
            react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('collections') }, "Open collection desk")),
        react_1.default.createElement("h3", { className: "section-title" },
            "Recent ",
            network ? 'partners' : 'customers'),
        network ? react_1.default.createElement(UI_jsx_1.Table, { heads: ['Business', 'Role', 'City', 'Status'], rows: s.children.slice(0, 5).map(a => [a.business, a.role, a.city, react_1.default.createElement(UI_jsx_1.Status, { value: a.status })]) }) : react_1.default.createElement(UI_jsx_1.Table, { heads: ['Customer', 'Product', 'Status', 'Details'], rows: cs.slice(0, 5).map(c => [c.name, c.model, react_1.default.createElement(UI_jsx_1.Status, { value: c.status }), react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('details', c.id) }, "View")]) }));
}

},
"src/pages/Finance.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Codes = Codes;
exports.History = History;
exports.Wallet = Wallet;
const EmiCalculator_jsx_1 = __importDefault(require("../features/EmiCalculator.jsx"));
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const workspace_js_1 = require("../services/workspace.js");
function Codes({ ctx }) { const { s, actor, run, go } = ctx, [q, setQ] = react_1.default.useState(''), [to, setTo] = react_1.default.useState(''), [ids, setIds] = react_1.default.useState([]); const cs = s.codes.filter(c => c.status === 'Available' && c.code.toLowerCase().includes(q.toLowerCase())); return react_1.default.createElement("div", { className: "codespage" },
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Available FES codes", subtitle: "Your allocated keys", back: () => go('home') },
        react_1.default.createElement("span", { className: "count" }, cs.length)),
    react_1.default.createElement("input", { className: "input w-full", placeholder: "Search codes", "aria-label": "Search codes", value: q, onChange: e => setQ(e.target.value) }),
    react_1.default.createElement("div", { className: "codebuttons" }, cs.map(c => react_1.default.createElement("button", { className: 'code purple ' + (ids.includes(c.id) ? 'chosen' : ''), key: c.id, onClick: () => setIds(ids.includes(c.id) ? ids.filter(x => x !== c.id) : [...ids, c.id]) },
        c.code,
        ids.includes(c.id) && ' ✓'))),
    !cs.length && react_1.default.createElement(UI_jsx_1.Empty, null),
    s.children.length > 0 && react_1.default.createElement(UI_jsx_1.Card, null,
        react_1.default.createElement("h3", null, "Transfer selected keys"),
        react_1.default.createElement("select", { className: "input w-full", value: to, onChange: e => setTo(e.target.value), "aria-label": "Transfer recipient" },
            react_1.default.createElement("option", { value: "" }, "Select your partner"),
            s.children.map(a => react_1.default.createElement("option", { key: a.id, value: a.id },
                a.business,
                " \u00B7 ",
                a.role))),
        react_1.default.createElement(UI_jsx_1.Button, { disabled: !to || !ids.length, onClick: () => run('code.transfer', { to, ids }, () => setIds([])) },
            "Transfer ",
            ids.length,
            " keys")),
    react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => go('history') }, "View code history")); }
function History({ ctx }) { const { s } = ctx; return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Code history" }),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['FES code', 'Status', 'Allocated date'], rows: s.codes.map(c => [c.code, react_1.default.createElement(UI_jsx_1.Status, { value: c.status }), (0, UI_jsx_1.date)(c.date)]) }),
    react_1.default.createElement("h3", null, "Transfers"),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Movement', 'Quantity', 'Date'], rows: s.movements.filter(m => m.type.startsWith('FES')).map(m => [m.type, m.quantity, (0, UI_jsx_1.date)(m.date)]) })); }
function Wallet({ ctx }) { return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Wallet", subtitle: "Your business balance" }),
    react_1.default.createElement("div", { className: "purple hero" },
        react_1.default.createElement("small", null, "Available balance"),
        react_1.default.createElement("h1", null, (0, UI_jsx_1.money)(ctx.s.wallet)),
        react_1.default.createElement("p", null, "External recharge and withdrawal require payment integration.")),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Description', 'Amount'], rows: [["Recorded current balance", (0, UI_jsx_1.money)(ctx.s.wallet)]] })); }

},
"src/pages/Login.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Login;
const react_1 = __importDefault(require("react"));
const fixtures_js_1 = require("../data/fixtures.js");
const workspace_js_1 = require("../services/workspace.js");
const Icon_jsx_1 = require("../components/Icon.jsx");
const UI_jsx_1 = require("../components/UI.jsx");
function Login({ data, onLogin }) {
    const [role, setRole] = react_1.default.useState('Admin'), [mobile, setMobile] = react_1.default.useState(''), [password, setPassword] = react_1.default.useState(''), [error, setError] = react_1.default.useState(''), [visible, setVisible] = react_1.default.useState(false);
    return react_1.default.createElement("div", { className: "loginpage" },
        react_1.default.createElement("div", { className: "topbar" },
            react_1.default.createElement("b", null, "Famous Communication")),
        react_1.default.createElement("div", { className: "loginbox" },
            react_1.default.createElement("span", { className: "brandmark" },
                react_1.default.createElement(Icon_jsx_1.Icon, { name: "lock", size: 32 })),
            react_1.default.createElement("h1", null, "Famous Communication"),
            react_1.default.createElement("p", { className: "muted" }, "Welcome back! Please sign in."),
            react_1.default.createElement("form", { className: "form", onSubmit: e => {
                    e.preventDefault();
                    const actor = (0, workspace_js_1.authenticate)(data, role, mobile, password);
                    if (actor)
                        onLogin(actor);
                    else
                        setError('Invalid mobile number or password.');
                } },
                react_1.default.createElement("label", null,
                    "Login as",
                    react_1.default.createElement("select", { value: role, onChange: e => { setRole(e.target.value); setMobile(''); setPassword(''); setError(''); } }, fixtures_js_1.roles.map(r => react_1.default.createElement("option", { key: r }, r)))),
                react_1.default.createElement("label", null,
                    "Mobile number",
                    react_1.default.createElement("input", { type: "tel", value: mobile, onChange: e => setMobile(e.target.value), required: true, pattern: "[0-9]{10}" })),
                react_1.default.createElement("label", null,
                    "Password",
                    react_1.default.createElement("div", { className: "passwordfield" },
                        react_1.default.createElement("input", { type: visible ? 'text' : 'password', value: password, onChange: e => setPassword(e.target.value), required: true }),
                        react_1.default.createElement("button", { type: "button", onClick: () => setVisible(!visible), "aria-label": "Toggle password visibility" },
                            react_1.default.createElement(Icon_jsx_1.Icon, { name: "eye" })))),
                error && react_1.default.createElement("p", { role: "alert", className: "error" }, error),
                react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Login")),
            react_1.default.createElement("small", { className: "muted" }, "Contact your administrator for account access.")),
        react_1.default.createElement("p", { className: "text-center muted" }, "Famous Communication \u00B7 Local presentation workspace"));
}

},
"src/pages/Network.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Network = Network;
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const workspace_js_1 = require("../services/workspace.js");
function Network({ ctx, staff = false, forcedRole }) { const { actor, s, run, notice } = ctx, types = staff ? ['Staff'] : forcedRole ? [forcedRole] : workspace_js_1.allowedChildren[actor.role], accounts = staff ? s.staff : s.children, [open, setOpen] = react_1.default.useState(false), [q, setQ] = react_1.default.useState(''), [role, setRole] = react_1.default.useState(forcedRole || 'All'), [detail, setDetail] = react_1.default.useState(null), [edit, setEdit] = react_1.default.useState(false); return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: staff ? 'Staff management' : forcedRole ? forcedRole + 's' : 'Distribution network', subtitle: staff ? 'Your assigned staff accounts' : 'Only accounts created by your workspace' }, types.length > 0 && react_1.default.createElement(UI_jsx_1.Button, { onClick: () => setOpen(!open) },
        "+ Add ",
        staff ? 'staff' : 'partner')),
    !staff && react_1.default.createElement("div", { className: "stats" }, types.map(t => react_1.default.createElement("button", { className: "stat", key: t, onClick: () => setRole(t) },
        react_1.default.createElement("small", null,
            t,
            "s"),
        react_1.default.createElement("strong", null, accounts.filter(a => a.role === t).length)))),
    open && react_1.default.createElement("form", { className: "form wideform", onSubmit: e => { e.preventDefault(); const f = (0, UI_jsx_1.values)(e); run(staff ? 'staff.create' : 'partner.create', f, () => setOpen(false)); } },
        react_1.default.createElement("h3", null,
            "Create ",
            staff ? 'staff' : 'partner',
            " account"),
        react_1.default.createElement("div", { className: "formgrid" },
            !staff && react_1.default.createElement(UI_jsx_1.Field, { label: "Account role", name: "role", options: types, value: types.length === 1 ? types[0] : '' }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Full name", name: "name" }),
            !staff && react_1.default.createElement(UI_jsx_1.Field, { label: "Business name", name: "business" }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Mobile number", name: "mobile", type: "tel" }),
            !staff && react_1.default.createElement(UI_jsx_1.Field, { label: "City", name: "city", value: actor.city }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Email", name: "email", type: "email", required: false }),
            react_1.default.createElement(UI_jsx_1.Field, { label: "Initial password", name: "password", type: "password" })),
        react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Create account")),
    react_1.default.createElement(UI_jsx_1.Search, { value: q, onChange: setQ, placeholder: "Search name, business or mobile" }),
    !staff && !forcedRole && react_1.default.createElement("div", { className: "filters" }, ['All', ...types].map(r => react_1.default.createElement(UI_jsx_1.Button, { key: r, kind: role === r ? '' : 'outline', onClick: () => setRole(r) }, r))),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Name', 'Business', 'Role', 'Mobile', 'Status', 'Details'], rows: accounts.filter(a => (role === 'All' || a.role === role) && [a.name, a.business, a.mobile].join(' ').toLowerCase().includes(q.toLowerCase())).map(a => [a.name, a.business, a.role, a.mobile, react_1.default.createElement(UI_jsx_1.Status, { value: a.status }), react_1.default.createElement(UI_jsx_1.Button, { onClick: () => { setDetail(a.id); setEdit(false); } }, "View")]) }),
    detail && accounts.some(a => a.id === detail) && react_1.default.createElement(UI_jsx_1.Card, null, (() => { const a = accounts.find(x => x.id === detail); return react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement("h3", null, a.business),
        a.role === 'Staff' && react_1.default.createElement("form", { className: "form", onSubmit: e => { e.preventDefault(); const allowed = new FormData(e.currentTarget).getAll('permission'); run('staff.permissions', { id: a.id, permissions: allowed }, () => notice('Staff permissions saved')); } },
            react_1.default.createElement("h3", null, "Module permissions"),
            react_1.default.createElement("div", { className: "fc-pills" }, workspace_js_1.nav.Staff.filter(p => !['home', 'profile', 'support', 'notifications'].includes(p)).map(p => react_1.default.createElement("label", { className: "fc-permission", key: a.id + p },
                react_1.default.createElement("input", { type: "checkbox", name: "permission", value: p, defaultChecked: !a.permissions || a.permissions.includes(p) }),
                p))),
            react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Save permissions")),
        react_1.default.createElement(UI_jsx_1.Table, { heads: ['Field', 'Value'], rows: [["Name", a.name], ["Role", a.role], ["Mobile", a.mobile], ["City", a.city], ["Email", a.email || '—'], ["Status", a.status]] }),
        react_1.default.createElement("div", { className: "flex flex-wrap gap-2" },
            react_1.default.createElement(UI_jsx_1.Button, { onClick: () => setEdit(!edit) }, edit ? 'Cancel edit' : 'Edit account'),
            react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => { setDetail(null); setEdit(false); } }, "Close details")),
        edit && react_1.default.createElement("form", { className: "form wideform", onSubmit: e => { e.preventDefault(); run('partner.update', { id: a.id, form: (0, UI_jsx_1.values)(e) }, () => setEdit(false)); } },
            react_1.default.createElement("div", { className: "formgrid" },
                react_1.default.createElement(UI_jsx_1.Field, { label: "Name", name: "name", value: a.name }),
                !staff && react_1.default.createElement(UI_jsx_1.Field, { label: "Business", name: "business", value: a.business }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Mobile", name: "mobile", value: a.mobile }),
                !staff && react_1.default.createElement(UI_jsx_1.Field, { label: "City", name: "city", value: a.city }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Email", name: "email", value: a.email, required: false }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Account status", name: "status", options: ['Active', 'Suspended'], value: a.status })),
            react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Save account"))); })())); }

},
"src/pages/Products.jsx":function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductArt = ProductArt;
exports.Products = Products;
exports.ProductForm = ProductForm;
exports.ProductDetails = ProductDetails;
exports.Inventory = Inventory;
const catalogue_js_1 = require("../features/catalogue.js");
const react_1 = __importDefault(require("react"));
const UI_jsx_1 = require("../components/UI.jsx");
const Icon_jsx_1 = require("../components/Icon.jsx");
const workspace_js_1 = require("../services/workspace.js");
const categories = ['Mobile', 'Tablet', 'TV', 'Refrigerator', 'Washing machine', 'AC', 'Inverter', 'Battery', 'Other'];
const artwork = { Mobile: 'mobile', Tablet: 'mobile', TV: 'tv', Refrigerator: 'refrigerator', 'Washing machine': 'washing', AC: 'ac', Inverter: 'inverter', Battery: 'battery', Other: 'other' };
function ProductArt({ p }) { return react_1.default.createElement("div", { className: "productart" }, p.image ? react_1.default.createElement("img", { src: p.image, alt: p.name }) : react_1.default.createElement("img", { className: "artwork", src: 'assets/products/' + (artwork[p.category] || 'other') + '.svg', alt: p.category + ' illustration' })); }
function Products({ ctx }) { const { s, go } = ctx, [q, setQ] = react_1.default.useState(''), [cat, setCat] = react_1.default.useState(ctx.selected === 'TV' ? 'TV' : 'All'); const ps = s.products.filter(p => (cat === 'All' || p.category === cat) && [p.name, p.sku, p.brand, p.category].join(' ').toLowerCase().includes(q.toLowerCase())); return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Products", subtitle: "Your product catalogue" },
        react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('productAdd') }, "+ Add product")),
    react_1.default.createElement(UI_jsx_1.Search, { value: q, onChange: setQ, placeholder: "Search product, brand or SKU" }),
    react_1.default.createElement("div", { className: "filters" }, ['All', ...(0, catalogue_js_1.masterOptions)(s, 'Category', [...categories, ...s.products.map(p => p.category)])].map(c => react_1.default.createElement(UI_jsx_1.Button, { key: c, kind: cat === c ? '' : 'outline', onClick: () => setCat(c) }, c))),
    react_1.default.createElement("div", { className: "product-grid" }, ps.map(p => react_1.default.createElement("article", { className: "whitepanel product-card", key: p.id },
        react_1.default.createElement(ProductArt, { p: p }),
        react_1.default.createElement("div", { className: "flex justify-between items-center gap-2" },
            react_1.default.createElement("small", { className: "muted" }, p.category),
            react_1.default.createElement(UI_jsx_1.Status, { value: p.stock ? 'In stock' : 'Out of stock' })),
        react_1.default.createElement("h3", null, p.name),
        react_1.default.createElement("p", { className: "muted" },
            p.sku,
            " \u00B7 ",
            p.brand),
        react_1.default.createElement("div", { className: "flex justify-between items-center" },
            react_1.default.createElement("strong", { className: "price" }, (0, UI_jsx_1.money)(p.price)),
            react_1.default.createElement("small", null,
                p.stock,
                " units")),
        react_1.default.createElement("div", { className: "grid grid-cols-2 gap-2 mt-3" },
            react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('product', p.id) }, "View details"),
            react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => go('productEdit', p.id) }, "Edit"))))),
    !ps.length && react_1.default.createElement(UI_jsx_1.Empty, null)); }
function ProductForm({ ctx, editing = false }) {
    const { s, selected, go, run } = ctx, p = editing ? s.products.find(x => x.id === selected) : null, [image, setImage] = react_1.default.useState(p?.image || ''), [images, setImages] = react_1.default.useState(p?.images || []);
    if (editing && !p)
        return react_1.default.createElement(UI_jsx_1.Empty, null, "Product not found");
    return react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement(UI_jsx_1.Heading, { title: editing ? 'Edit product' : 'Add product', back: () => go('products') }),
        react_1.default.createElement("form", { className: "form wideform", onSubmit: e => { e.preventDefault(); const f = { ...(0, UI_jsx_1.values)(e), image, images }; run('product.save', { form: f, id: p?.id }, () => go('products')); } },
            react_1.default.createElement("div", { className: "form-photo" },
                react_1.default.createElement(ProductArt, { p: { image, category: p?.category || 'Mobile', name: p?.name || 'Product' } }),
                react_1.default.createElement("label", null,
                    "Product image",
                    react_1.default.createElement("input", { type: "file", accept: "image/png,image/jpeg,image/webp", onChange: e => {
                            const f = e.target.files[0];
                            if (f && f.size <= 500000 && ['image/png', 'image/jpeg', 'image/webp'].includes(f.type)) {
                                const r = new FileReader();
                                r.onload = () => setImage(r.result);
                                r.readAsDataURL(f);
                            }
                            else if (f)
                                ctx.notice('Choose a PNG, JPEG or WebP image under 500 KB.');
                        } }))),
            react_1.default.createElement("div", { className: "fc-gallery" },
                react_1.default.createElement("label", null,
                    "Additional product photos (up to 4)",
                    react_1.default.createElement("input", { type: "file", multiple: true, accept: "image/png,image/jpeg,image/webp", onChange: async (e) => { const files = Array.from(e.target.files).slice(0, 4); if (files.some(f => f.size > 500000 || !['image/png', 'image/jpeg', 'image/webp'].includes(f.type))) {
                            ctx.notice('Choose PNG, JPEG or WebP under 500 KB each');
                            return;
                        } try {
                            setImages(await Promise.all(files.map(f => new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = reject; r.readAsDataURL(f); }))));
                        }
                        catch {
                            ctx.notice('Image could not be read');
                        } } })),
                images.map((img, i) => react_1.default.createElement("div", { key: i },
                    react_1.default.createElement("img", { src: img, alt: 'Product photo ' + (i + 1) }),
                    react_1.default.createElement(UI_jsx_1.Button, { kind: "outline", onClick: () => setImages(images.filter((_, j) => j !== i)) }, "Remove")))),
            react_1.default.createElement("div", { className: "formgrid" },
                react_1.default.createElement(UI_jsx_1.Field, { label: "Supplier", name: "supplier", value: p?.supplier, required: false, options: s.catalogueMasters?.some(x => x.kind === 'Supplier' && x.status === 'Active') ? (0, catalogue_js_1.masterOptions)(s, 'Supplier', s.products.map(x => x.supplier).filter(Boolean), p?.supplier) : undefined }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Variant / colour", name: "variant", value: p?.variant, required: false }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Product name", name: "name", value: p?.name }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Category", name: "category", options: (0, catalogue_js_1.masterOptions)(s, 'Category', categories, p?.category), value: p?.category }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Brand", name: "brand", value: p?.brand, options: s.catalogueMasters?.some(x => x.kind === 'Brand' && x.status === 'Active') ? (0, catalogue_js_1.masterOptions)(s, 'Brand', s.products.map(x => x.brand), p?.brand) : undefined }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Model", name: "model", value: p?.model, required: false }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "SKU", name: "sku", value: p?.sku }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Selling price (\u20B9)", name: "price", type: "number", min: 0, value: p?.price }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Purchase cost (\u20B9)", name: "cost", type: "number", min: 0, value: p?.cost }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Opening stock", name: "stock", type: "number", min: 0, value: p?.stock || 0, readOnly: editing }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Status", name: "status", options: ['Active', 'Inactive'], value: p?.status || 'Active' }),
                react_1.default.createElement(UI_jsx_1.Field, { label: "Description", name: "description", type: "textarea", required: false, value: p?.description })),
            react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Save product")));
}
function ProductDetails({ ctx }) {
    const { s, selected, go, run } = ctx, p = s.products.find(x => x.id === selected);
    if (!p)
        return react_1.default.createElement(UI_jsx_1.Empty, null, "Product not found in your workspace.");
    return react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement(UI_jsx_1.Heading, { title: "Product details", back: () => go('products') },
            react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('productEdit', p.id) }, "Edit product")),
        react_1.default.createElement("div", { className: "grid md:grid-cols-2 gap-4" },
            react_1.default.createElement(UI_jsx_1.Card, null,
                react_1.default.createElement(ProductArt, { p: p }),
                react_1.default.createElement("div", { className: "fc-gallery" }, (p.images || []).map((img, i) => react_1.default.createElement("img", { key: i, src: img, alt: p.name + " photo " + (i + 1) }))),
                react_1.default.createElement("h2", null, p.name),
                react_1.default.createElement("p", null, p.description),
                react_1.default.createElement("strong", { className: "price" }, (0, UI_jsx_1.money)(p.price)),
                react_1.default.createElement("p", { className: "muted" },
                    p.category,
                    " \u00B7 ",
                    p.brand,
                    " \u00B7 ",
                    p.sku)),
            react_1.default.createElement(UI_jsx_1.Card, null,
                react_1.default.createElement("h3", null, "Product information"),
                react_1.default.createElement(UI_jsx_1.Table, { heads: ['Field', 'Value'], rows: [["Model", p.model], ["Supplier", p.supplier || "—"], ["Variant", p.variant || "—"], ["Purchase cost", (0, UI_jsx_1.money)(p.cost)], ["Selling price", (0, UI_jsx_1.money)(p.price)], ["Available quantity", p.stock], ["Status", p.status]] }),
                react_1.default.createElement("form", { className: "form innerform", onSubmit: e => { e.preventDefault(); const f = (0, UI_jsx_1.values)(e); const form = e.currentTarget; run('inventory.adjust', { id: p.id, quantity: f.quantity, type: f.type }, () => form.reset()); } },
                    react_1.default.createElement(UI_jsx_1.Field, { label: "Stock movement", name: "type", options: ['Stock in', 'Stock out'], value: "Stock in" }),
                    react_1.default.createElement(UI_jsx_1.Field, { label: "Quantity", name: "quantity", type: "number", min: 1 }),
                    react_1.default.createElement(UI_jsx_1.Button, { type: "submit" }, "Update stock")))));
}
function Inventory({ ctx }) { const { s, go } = ctx; return react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement(UI_jsx_1.Heading, { title: "Inventory", subtitle: "Stock levels and movement history" },
        react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('productAdd') }, "+ Add product")),
    react_1.default.createElement("div", { className: "stats" },
        react_1.default.createElement("div", { className: "stat" },
            react_1.default.createElement("small", null, "Stock units"),
            react_1.default.createElement("strong", null, s.products.reduce((n, p) => n + p.stock, 0))),
        react_1.default.createElement("div", { className: "stat" },
            react_1.default.createElement("small", null, "Stock value at cost"),
            react_1.default.createElement("strong", null, (0, UI_jsx_1.money)(s.products.reduce((n, p) => n + p.stock * p.cost, 0)))),
        react_1.default.createElement("div", { className: "stat" },
            react_1.default.createElement("small", null, "Low stock"),
            react_1.default.createElement("strong", null, s.products.filter(p => p.stock <= 5).length))),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Product', 'SKU', 'Quantity', 'Cost', 'Action'], rows: s.products.map(p => [p.name, p.sku, p.stock, (0, UI_jsx_1.money)(p.cost), react_1.default.createElement(UI_jsx_1.Button, { onClick: () => go('product', p.id) }, "Manage stock")]) }),
    react_1.default.createElement("h3", null, "Stock movements"),
    react_1.default.createElement(UI_jsx_1.Table, { heads: ['Product', 'Type', 'Quantity', 'Before', 'After'], rows: s.movements.filter(m => m.product).map(m => [m.product, m.type, m.quantity, m.before, m.after]) })); }

},
"src/services/api/client.js":function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApiClient = createApiClient;
// Future backend contract. Never fall back to fixture authentication.
function createApiClient(base, fetcher = globalThis.fetch) {
    const url = new URL(base, globalThis.location?.origin || 'https://localhost');
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash)
        throw Error('Invalid API URL');
    if (url.protocol !== 'https:' && !['localhost', '127.0.0.1', '10.0.2.2'].includes(url.hostname))
        throw Error('HTTPS required');
    const root = url.href.replace(/\/$/, '');
    return async function request(path, { method = 'GET', body, signal, csrfToken, query } = {}) {
        if (!/^\/[a-zA-Z0-9/_-]+$/.test(path) || path.includes('//'))
            throw Error('Invalid API path');
        const response = await fetcher(root + path + (query ? '?' + new URLSearchParams(query).toString() : ''), { method, credentials: 'include', headers: { Accept: 'application/json', ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {}), ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) }, body: body === undefined ? undefined : JSON.stringify(body), signal });
        if (!response.ok) {
            const error = Error(response.status === 401 ? 'Session expired or invalid credentials' : response.status === 403 ? 'Access denied' : `Request failed (${response.status})`);
            error.status = response.status;
            throw error;
        }
        if (response.status === 204)
            return null;
        return response.json();
    };
}

},
"src/services/localCommands.js":function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyLocalCommand = applyLocalCommand;
const catalogue_js_1 = require("../features/catalogue.js");
const reviewRequests_js_1 = require("../features/reviewRequests.js");
const workspace_js_1 = require("./workspace.js");
const loanBook_js_1 = require("../features/loanBook.js");
function mutate(d, a, name, p) {
    switch (name) {
        case 'catalogue.save': return (0, catalogue_js_1.changeMaster)(d, a, p);
        case 'partner.create': return (0, workspace_js_1.addPartner)(d, a, p);
        case 'staff.create': return (0, workspace_js_1.addStaff)(d, a, p);
        case 'partner.update': return (0, workspace_js_1.updatePartner)(d, a, p.id, p.form);
        case 'staff.permissions': return (0, workspace_js_1.setStaffPermissions)(d, a, p.id, p.permissions);
        case 'product.save': return (0, workspace_js_1.saveProduct)(d, a, p.form, p.id);
        case 'inventory.adjust': return (0, workspace_js_1.adjustStock)(d, a, p.id, p.quantity, p.type);
        case 'customer.save': return (0, workspace_js_1.saveCustomer)(d, a, p.form, p.id);
        case 'customer.access': return (0, workspace_js_1.createCustomerAccess)(d, a, p.id, p.password);
        case 'loan.create': return (0, loanBook_js_1.createLoan)(d, a, p);
        case 'loan.payment': return (0, loanBook_js_1.payLoan)(d, a, p);
        case 'code.transfer': return (0, workspace_js_1.transferCodes)(d, a, p.to, p.ids);
        case 'support.create': return (0, workspace_js_1.addTicket)(d, a, p);
        case 'notification.read':
            if (!(0, workspace_js_1.scope)(d, a).notifications.some(n => n.id === p.id))
                throw Error('Notification unavailable');
            return { ...d, notifications: d.notifications.map(n => n.id === p.id && n.owner === (0, workspace_js_1.businessOwner)(a) ? { ...n, read: true } : n) };
        case 'profile.preferences':
            if (!['English', 'Hindi'].includes(p.language) || !['Enabled', 'Disabled'].includes(p.notifications))
                throw Error('Invalid preferences');
            return { ...d, settings: { ...d.settings, [a.id]: { ...d.settings[a.id], ...p } } };
        case 'business.settings': {
            if (!['Admin', 'Super Distributor', 'Distributor', 'Retailer'].includes(a.role))
                throw Error('Access denied');
            const allowed = ['shopName', 'address', 'gstin', 'supportPhone', 'invoicePrefix', 'bankName', 'accountLast4', 'ifsc'];
            const fields = Object.fromEntries(allowed.map(k => [k, String(p[k] || '').trim().slice(0, 200)]));
            if (!fields.shopName)
                throw Error('Shop name required');
            if (fields.gstin && !/^[0-9A-Z]{15}$/.test(fields.gstin))
                throw Error('GSTIN must contain 15 letters/digits');
            if (fields.accountLast4 && !/^\d{4}$/.test(fields.accountLast4))
                throw Error('Enter only last four account digits');
            return { ...d, settings: { ...d.settings, [a.id]: { ...d.settings[a.id], business: fields } } };
        }
        case 'expense.create': {
            if (!(0, workspace_js_1.canPage)(a, 'cashbook'))
                throw Error('Access denied');
            const amount = Number(p.amount), ref = String(p.reference || '').trim(), memo = String(p.memo || '').trim();
            if (!Number.isFinite(amount) || amount <= 0 || Math.abs(amount * 100 - Math.round(amount * 100)) > 1e-6 || !ref || !memo || !['Cash', 'UPI', 'Bank transfer'].includes(p.method) || !['Rent', 'Salary', 'Transport', 'Utilities', 'Other'].includes(p.category) || !/^\d{4}-\d{2}-\d{2}$/.test(p.date) || Number.isNaN(Date.parse(p.date)) || p.date > new Date().toISOString().slice(0, 10))
                throw Error('Invalid expense entry');
            if ((d.expenses || []).some(x => x.owner === a.id && x.reference.toLowerCase() === ref.toLowerCase()))
                throw Error('Duplicate expense reference');
            return { ...d, expenses: [...(d.expenses || []), { id: (0, workspace_js_1.uid)(), owner: a.id, creator: a.id, amount, reference: ref, memo, category: p.category, method: p.method, date: p.date }] };
        }
        case 'deviceReview.create': {
            if (!(0, workspace_js_1.canPage)(a, 'devices') || !(0, workspace_js_1.scope)(d, a).customers.some(c => c.id === p.customerId) || !['Compatibility review', 'Enrollment review', 'Release review', 'Consent review'].includes(p.type))
                throw Error('Invalid review request');
            const note = String(p.note || '').trim();
            if (!note || note.length > 500)
                throw Error('Provide a review reason (up to 500 characters)');
            return { ...d, deviceReviews: [...(d.deviceReviews || []), { id: (0, workspace_js_1.uid)(), owner: (0, workspace_js_1.businessOwner)(a), creator: a.id, customerId: p.customerId, type: p.type, note, date: new Date().toISOString(), status: 'Review requested' }] };
        }
        case 'review.cancel': {
            if (['Customer', 'Staff'].includes(a.role))
                throw Error('Access denied');
            const r = (d.reviewRequests || []).find(x => x.id === p.id && x.owner === (0, workspace_js_1.businessOwner)(a));
            if (!r || !(0, workspace_js_1.canPage)(a, r.area) || r.status !== 'Draft — not submitted to provider')
                throw Error('Cancellable draft unavailable');
            return { ...d, reviewRequests: d.reviewRequests.map(x => x.id === r.id ? { ...x, status: 'Cancelled draft', cancelledAt: new Date().toISOString() } : x) };
        }
        case 'review.create': {
            if (!(0, workspace_js_1.canPage)(a, p.area) || a.role === 'Customer' || a.role === 'Staff')
                throw Error('Access denied');
            const f = (0, reviewRequests_js_1.validateReview)(p, (0, workspace_js_1.scope)(d, a));
            return { ...d, reviewRequests: [...(d.reviewRequests || []), { ...f, id: (0, workspace_js_1.uid)(), owner: (0, workspace_js_1.businessOwner)(a), creator: a.id, date: new Date().toISOString(), status: 'Draft — not submitted to provider' }] };
        }
        default: throw Error('Unknown operation');
    }
}
function applyLocalCommand(d, a, name, p) { const next = mutate(d, a, name, p); return { ...next, audit: [...(d.audit || []), { id: (0, workspace_js_1.uid)(), owner: (0, workspace_js_1.businessOwner)(a), actorId: a.id, role: a.role, action: name, date: new Date().toISOString(), targetId: p.id || p.customerId || p.loanId || null }] }; }

},
"src/services/localStore.js":function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.load = load;
exports.save = save;
const fixtures_js_1 = require("../data/fixtures.js");
const key = 'fc-workspace-v4';
function load() {
    try {
        const d = JSON.parse(localStorage.getItem(key));
        if (d && Array.isArray(d.accounts) && Array.isArray(d.products))
            return d;
    }
    catch { }
    return (0, fixtures_js_1.initialData)();
}
function save(d) { localStorage.setItem(key, JSON.stringify(d)); return d; }

},
"src/services/workspace.js":function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.outstanding = exports.uid = exports.aliases = exports.nav = exports.businessRoles = exports.allowedChildren = void 0;
exports.canPage = canPage;
exports.businessOwner = businessOwner;
exports.scope = scope;
exports.activeHierarchy = activeHierarchy;
exports.authenticate = authenticate;
exports.addPartner = addPartner;
exports.addStaff = addStaff;
exports.saveProduct = saveProduct;
exports.adjustStock = adjustStock;
exports.saveCustomer = saveCustomer;
exports.schedule = schedule;
exports.createSale = createSale;
exports.recordPayment = recordPayment;
exports.transferCodes = transferCodes;
exports.addTicket = addTicket;
exports.updatePartner = updatePartner;
exports.createCustomerAccess = createCustomerAccess;
exports.setStaffPermissions = setStaffPermissions;
exports.allowedChildren = { Admin: ['Super Distributor', 'Distributor', 'Retailer'], 'Super Distributor': ['Distributor', 'Retailer'], Distributor: ['Retailer'], Retailer: [], Staff: [], Customer: [] };
exports.businessRoles = ['Admin', 'Super Distributor', 'Distributor', 'Retailer', 'Staff'];
exports.nav = { Admin: ['home', 'network', 'superdistributors', 'distributors', 'retailers', 'customers', 'add', 'products', 'inventory', 'sales', 'installments', 'collections', 'devices', 'codes', 'history', 'wallet', 'staff', 'support', 'reports', 'notifications', 'profile'], 'Super Distributor': ['home', 'network', 'distributors', 'retailers', 'customers', 'add', 'products', 'inventory', 'sales', 'installments', 'collections', 'devices', 'codes', 'history', 'wallet', 'support', 'reports', 'notifications', 'profile'], Distributor: ['home', 'network', 'retailers', 'customers', 'add', 'products', 'inventory', 'sales', 'installments', 'collections', 'devices', 'codes', 'history', 'wallet', 'support', 'reports', 'notifications', 'profile'], Retailer: ['home', 'customers', 'add', 'products', 'inventory', 'sales', 'installments', 'collections', 'devices', 'codes', 'history', 'wallet', 'staff', 'support', 'reports', 'notifications', 'profile'], Staff: ['home', 'customers', 'add', 'products', 'inventory', 'sales', 'installments', 'collections', 'devices', 'support', 'notifications', 'profile'], Customer: ['home', 'myproducts', 'installments', 'payments', 'receipts', 'agreement', 'support', 'notifications', 'profile'] };
for (const role of ['Admin', 'Super Distributor', 'Distributor', 'Retailer'])
    exports.nav[role].splice(exports.nav[role].indexOf('reports'), 0, 'cashbook', 'audit');
exports.aliases = { tvproducts: 'products', runningqr: 'devices', details: 'customers', locked: 'devices', pending: 'devices', active: 'devices', removed: 'devices', product: 'products', productAdd: 'products', productEdit: 'products', customerEdit: 'customers', loan: 'installments', payment: 'collections', qr: 'devices', video: 'support', feedback: 'support', credit: 'support', advertisement: 'notifications', lockmessage: 'devices', bulklock: 'devices', bulkunlock: 'devices', mandate: 'sales', iphone: 'devices', release: 'devices' };
function canPage(actor, page) { const key = exports.aliases[page] || page; return !!actor && exports.nav[actor.role]?.includes(key) && (actor.role !== 'Staff' || !Array.isArray(actor.permissions) || ['home', 'profile', 'support', 'notifications'].includes(key) || actor.permissions.includes(key)); }
const uid = () => globalThis.crypto?.randomUUID?.() || `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
exports.uid = uid;
function businessOwner(actor) { return actor.role === 'Staff' ? actor.parent : actor.role === 'Customer' ? actor.parent : actor.id; }
function scope(data, actor) {
    if (!actor)
        return { customers: [], products: [], children: [], staff: [], codes: [], wallet: 0, payments: [], tickets: [], notifications: [], movements: [], loans: [], expenses: [], audit: [], deviceReviews: [], reviewRequests: [] };
    const owner = businessOwner(actor), customer = actor.role === 'Customer', staff = actor.role === 'Staff';
    const customers = data.customers.filter(c => customer ? c.id === actor.customerId && c.owner === owner : c.owner === owner && (!staff || c.creator === actor.id));
    const ids = new Set(customers.map(c => c.id));
    const loans = [...customers.filter(c => c.price > 0).map(c => ({ ...c, id: 'legacy-' + c.id, customerId: c.id, legacy: true, total: Math.round((c.price - c.down) * 100) / 100, frequency: 'monthly', method: 'zero', created: c.date, rows: schedule(c) })), ...(data.loanAccounts || []).filter(l => l.owner === owner && ids.has(l.customerId)).map(l => ({ ...l, name: customers.find(c => c.id === l.customerId)?.name || l.name }))];
    const loanProducts = new Set(loans.map(l => l.productId));
    return { customers, loans, catalogueMasters: customer || staff ? [] : (data.catalogueMasters || []).filter(r => r.owner === owner), reviewRequests: customer || staff ? [] : (data.reviewRequests || []).filter(r => r.owner === owner), expenses: customer || staff ? [] : (data.expenses || []).filter(e => e.owner === owner), audit: customer ? [] : (data.audit || []).filter(e => e.owner === owner && (!staff || e.actorId === actor.id)), deviceReviews: (data.deviceReviews || []).filter(e => e.owner === owner && ids.has(e.customerId)), products: data.products.filter(p => p.owner === owner && (customer ? loanProducts.has(p.id) || customers.some(c => c.productId === p.id) : !staff || p.creator === actor.id || loanProducts.has(p.id) || customers.some(c => c.productId === p.id))), children: data.accounts.filter(a => a.parent === actor.id && exports.allowedChildren[actor.role]?.includes(a.role)), staff: data.accounts.filter(a => a.parent === actor.id && a.role === 'Staff'), codes: customer || staff ? [] : data.codes.filter(c => c.owner === owner), wallet: customer || staff ? 0 : data.wallet.find(w => w.owner === owner)?.balance || 0, payments: data.payments.filter(p => p.owner === owner && ids.has(p.customerId)), tickets: data.tickets.filter(t => t.owner === owner && (!customer || t.customerId === actor.customerId) && (!staff || t.creator === actor.id)), notifications: data.notifications.filter(n => n.owner === owner && (!customer || n.customerId === actor.customerId) && (!staff || n.creator === actor.id)), movements: customer ? [] : data.movements.filter(m => m.owner === owner && (!staff || m.creator === actor.id)) };
}
function activeHierarchy(data, actor) {
    const visited = new Set();
    let cur = actor;
    while (cur) {
        if (cur.status !== 'Active' || visited.has(cur.id))
            return false;
        visited.add(cur.id);
        if (!cur.parent)
            return true;
        cur = data.accounts.find(a => a.id === cur.parent);
        if (!cur)
            return false;
    }
    return false;
}
function authenticate(data, role, mobile, password) { return data.accounts.find(a => a.role === role && a.mobile === mobile && a.password === password && activeHierarchy(data, a)) || null; }
function text(v, label) {
    v = String(v || '').trim();
    if (!v)
        throw Error(`${label} is required`);
    return v;
}
function number(v, label, integer = false) {
    v = Number(v);
    if (!Number.isFinite(v) || v < 0 || (integer && !Number.isInteger(v)))
        throw Error(`Invalid ${label}`);
    return v;
}
function passwordValue(v) {
    v = text(v, 'Password');
    if (v.length < 8)
        throw Error('Use at least 8 characters for password');
    return v;
}
function phone(v) {
    v = text(v, 'Mobile number');
    if (!/^\d{10}$/.test(v))
        throw Error('Enter a 10 digit mobile number');
    return v;
}
function addPartner(data, actor, form) {
    if (!exports.allowedChildren[actor.role]?.includes(form.role))
        throw Error('This role cannot create that account');
    const mobile = phone(form.mobile);
    if (data.accounts.some(a => a.mobile === mobile))
        throw Error('Mobile number already registered');
    const id = (0, exports.uid)();
    return { ...data, accounts: [...data.accounts, { id, parent: actor.id, role: form.role, name: text(form.name, 'Name'), business: text(form.business, 'Business'), city: text(form.city, 'City'), mobile, email: form.email || '', password: passwordValue(form.password), status: 'Active', joined: new Date().toISOString().slice(0, 10) }], wallet: [...data.wallet, { owner: id, balance: 0 }] };
}
function addStaff(data, actor, form) {
    if (!['Admin', 'Retailer'].includes(actor.role))
        throw Error('Staff creation is not permitted');
    const mobile = phone(form.mobile);
    if (data.accounts.some(a => a.mobile === mobile))
        throw Error('Mobile number already registered');
    return { ...data, accounts: [...data.accounts, { id: (0, exports.uid)(), parent: actor.id, role: 'Staff', name: text(form.name, 'Name'), business: actor.business, city: actor.city, mobile, password: passwordValue(form.password), status: 'Active' }] };
}
function saveProduct(data, actor, form, id) {
    if (actor.role === 'Staff' && !canPage(actor, 'products'))
        throw Error('Permission required');
    if (!exports.businessRoles.includes(actor.role))
        throw Error('Access denied');
    const old = id ? scope(data, actor).products.find(p => p.id === id) : null;
    if (id && !old)
        throw Error('Product not found');
    const p = { ...old, id: id || (0, exports.uid)(), owner: businessOwner(actor), creator: old?.creator || actor.id, name: text(form.name, 'Product name'), category: text(form.category, 'Category'), brand: text(form.brand, 'Brand'), model: form.model || form.name, sku: text(form.sku, 'SKU'), price: number(form.price, 'selling price'), cost: number(form.cost, 'cost'), stock: old ? old.stock : number(form.stock, 'stock', true), description: form.description || '', image: form.image || old?.image || '', images: Array.isArray(form.images) ? form.images.slice(0, 4) : old?.images || [], supplier: String(form.supplier || '').trim(), variant: String(form.variant || '').trim(), status: form.status || 'Active', created: old?.created || new Date().toISOString().slice(0, 10) };
    if (data.products.some(x => x.owner === p.owner && x.sku.toLowerCase() === p.sku.toLowerCase() && x.id !== p.id))
        throw Error('SKU already exists');
    return { ...data, products: id ? data.products.map(x => x.id === id ? p : x) : [...data.products, p] };
}
function adjustStock(data, actor, id, qty, type) {
    if (actor.role === 'Staff' && !canPage(actor, 'inventory'))
        throw Error('Permission required');
    if (!exports.businessRoles.includes(actor.role))
        throw Error('Access denied');
    const p = scope(data, actor).products.find(x => x.id === id);
    if (!p)
        throw Error('Product not found');
    const n = number(qty, 'quantity', true);
    if (n <= 0 || !['Stock in', 'Stock out'].includes(type) || type === 'Stock out' && n > p.stock)
        throw Error('Invalid quantity');
    const next = p.stock + (type === 'Stock in' ? n : -n);
    return { ...data, products: data.products.map(x => x.id === id ? { ...x, stock: next } : x), movements: [...data.movements, { id: (0, exports.uid)(), owner: p.owner, creator: actor.id, type, product: p.name, quantity: n, before: p.stock, after: next, date: new Date().toISOString() }] };
}
function saveCustomer(data, actor, form, id) {
    if (actor.role === 'Staff' && !canPage(actor, 'customers'))
        throw Error('Permission required');
    if (!exports.businessRoles.includes(actor.role))
        throw Error('Access denied');
    const s = scope(data, actor), old = id ? s.customers.find(c => c.id === id) : null;
    if (id && !old)
        throw Error('Customer not found');
    const mobile = phone(form.mobile);
    if (old && old.mobile !== mobile && data.accounts.some(a => a.customerId === old.id))
        throw Error('Portal access is linked to this mobile number; keep it unchanged in this workspace');
    if (data.customers.some(c => c.owner === businessOwner(actor) && c.mobile === mobile && c.id !== id))
        throw Error('Customer mobile already exists');
    const p = s.products.find(p => p.id === form.productId);
    if (form.productId && !p)
        throw Error('Product not found');
    const c = { ...old, id: id || (0, exports.uid)(), owner: businessOwner(actor), creator: old?.creator || actor.id, name: text(form.name, 'Customer name'), mobile, alternate: form.alternate ? phone(form.alternate) : '', city: text(form.city, 'City'), address: form.address || '', email: form.email || '', avatar: form.avatar || old?.avatar || 'assets/avatars/0.png', date: old?.date || new Date().toISOString().slice(0, 10), status: old?.status || 'Pending', productId: old?.productId || p?.id || '', model: old?.model || p?.name || 'Not assigned', imei: form.imei || '', imei2: form.imei2 || '', price: old?.price || 0, down: old?.down || 0, paid: old?.paid || 0, months: old?.months || 6 };
    return { ...data, customers: id ? data.customers.map(x => x.id === id ? c : x) : [...data.customers, c], accounts: id ? data.accounts.map(a => a.customerId === id ? { ...a, name: c.name } : a) : data.accounts };
}
const outstanding = c => Math.max(0, c.price - c.down - c.paid);
exports.outstanding = outstanding;
function schedule(c) {
    if (!c.price)
        return [];
    const total = Math.round((c.price - c.down) * 100), paid = Math.round(c.paid * 100), months = c.months || 6, base = Math.floor(total / months);
    let remaining = paid;
    return Array.from({ length: months }, (_, i) => { const amount = i === months - 1 ? total - base * i : base; const got = Math.max(0, Math.min(remaining, amount)); remaining -= got; const start = new Date(c.date || '2026-11-08'); const due = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1 + i, 15)).toISOString().slice(0, 10); return { no: i + 1, due, amount: amount / 100, paid: got / 100, status: got === amount ? 'Paid' : got > 0 ? 'Partial' : 'Pending' }; });
}
function createSale(data, actor, form) {
    if (actor.role === 'Staff' && !canPage(actor, 'sales'))
        throw Error('Permission required');
    if (!exports.businessRoles.includes(actor.role))
        throw Error('Access denied');
    const s = scope(data, actor), c = s.customers.find(x => x.id === form.customerId), p = s.products.find(x => x.id === form.productId);
    if (!c || !p || c.price > 0 || p.stock < 1 || p.status !== 'Active')
        throw Error('Choose a customer without a loan and an in-stock product');
    const down = number(form.down, 'down payment'), months = number(form.months, 'tenure', true);
    if (down >= p.price || months < 1 || months > 36)
        throw Error('Invalid EMI terms');
    return { ...data, customers: data.customers.map(x => x.id === c.id ? { ...x, productId: p.id, model: p.name, price: p.price, down, months, paid: 0, date: new Date().toISOString().slice(0, 10) } : x), products: data.products.map(x => x.id === p.id ? { ...x, stock: x.stock - 1 } : x), movements: [...data.movements, { id: (0, exports.uid)(), owner: p.owner, creator: actor.id, type: 'EMI sale', product: p.name, quantity: 1, before: p.stock, after: p.stock - 1, date: new Date().toISOString() }] };
}
function recordPayment(data, actor, form) {
    if (actor.role === 'Staff' && !canPage(actor, 'collections'))
        throw Error('Permission required');
    if (!exports.businessRoles.includes(actor.role))
        throw Error('Customer payment requires a verified gateway');
    const c = scope(data, actor).customers.find(c => c.id === form.customerId);
    const amount = number(form.amount, 'amount');
    if (!c || !['Cash', 'UPI', 'Bank transfer'].includes(form.method) || amount <= 0 || amount > (0, exports.outstanding)(c))
        throw Error('Amount exceeds outstanding balance or customer unavailable');
    const reference = text(form.reference, 'Reference');
    if (data.payments.some(p => p.owner === c.owner && p.reference === reference))
        throw Error('Duplicate reference');
    return { ...data, customers: data.customers.map(x => x.id === c.id ? { ...x, paid: Math.round((x.paid + amount) * 100) / 100 } : x), payments: [...data.payments, { id: (0, exports.uid)(), owner: c.owner, customerId: c.id, amount, method: form.method, reference, date: new Date().toISOString() }] };
}
function transferCodes(data, actor, to, ids) {
    const s = scope(data, actor);
    if (!s.children.some(a => a.id === to))
        throw Error('Select an account you created');
    const unique = [...new Set(ids)];
    if (!unique.length || unique.some(id => !s.codes.some(c => c.id === id && c.status === 'Available')))
        throw Error('Select available keys');
    return { ...data, codes: data.codes.map(c => unique.includes(c.id) ? { ...c, owner: to } : c), movements: [...data.movements, { id: (0, exports.uid)(), owner: actor.id, type: 'FES transfer', quantity: unique.length, to, date: new Date().toISOString() }, { id: (0, exports.uid)(), owner: to, type: 'FES received', quantity: unique.length, from: actor.id, date: new Date().toISOString() }] };
}
function addTicket(data, actor, form) { return { ...data, tickets: [...data.tickets, { id: (0, exports.uid)(), owner: businessOwner(actor), creator: actor.id, customerId: actor.customerId || null, category: ['General', 'Payment dispute', 'Device support', 'Account recovery'].includes(form.category) ? form.category : 'General', subject: text(form.subject, 'Subject'), message: text(form.message, 'Message'), status: 'Open', date: new Date().toISOString().slice(0, 10) }] }; }
function updatePartner(data, actor, id, form) {
    const s = scope(data, actor);
    const old = [...s.children, ...s.staff].find(a => a.id === id);
    if (!old)
        throw Error('Account not found in your workspace');
    const mobile = phone(form.mobile);
    if (data.accounts.some(a => a.id !== id && a.mobile === mobile))
        throw Error('Mobile number already registered');
    const status = form.status || old.status;
    if (!['Active', 'Suspended'].includes(status))
        throw Error('Invalid account status');
    const next = { ...old, name: text(form.name, 'Name'), business: old.role === 'Staff' ? old.business : text(form.business, 'Business'), city: old.role === 'Staff' ? old.city : text(form.city, 'City'), mobile, email: form.email || '', status };
    return { ...data, accounts: data.accounts.map(a => a.id === id ? next : a) };
}
function createCustomerAccess(data, actor, id, password) {
    if (!['Admin', 'Super Distributor', 'Distributor', 'Retailer'].includes(actor.role))
        throw Error('Only the account owner can create portal access');
    const c = scope(data, actor).customers.find(c => c.id === id);
    if (!c)
        throw Error('Customer not found');
    if (data.accounts.some(a => a.role === 'Customer' && (a.customerId === c.id || a.mobile === c.mobile)))
        throw Error('Customer already has login access or the mobile number is in use');
    if (String(password).length < 8)
        throw Error('Use at least 8 characters');
    return { ...data, accounts: [...data.accounts, { id: (0, exports.uid)(), role: 'Customer', parent: c.owner, customerId: c.id, name: c.name, business: 'Personal account', mobile: c.mobile, password, status: 'Active' }] };
}
function setStaffPermissions(data, actor, id, permissions) { const staff = scope(data, actor).staff.find(a => a.id === id); if (!staff || !['Admin', 'Retailer'].includes(actor.role))
    throw Error('Staff account not found'); return { ...data, accounts: data.accounts.map(a => a.id === id ? { ...a, permissions: exports.nav.Staff.filter(p => permissions.includes(p)) } : a) }; }

}};const cache={};function resolve(base,p){const arr=base.split("/");arr.pop();for(const x of p.split("/")){if(x==="..")arr.pop();else if(x!==".")arr.push(x)}return arr.join("/")}function req(id){if(id==="react")return window.React;if(cache[id])return cache[id].exports;const m={exports:{}};cache[id]=m;modules[id](p=>req(p.startsWith(".")?resolve(id,p):p),m,m.exports);return m.exports}ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(req("src/App.jsx").default))})();