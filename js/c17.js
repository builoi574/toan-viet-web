__d(function(g,r,i,a,m,_e,_d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return A}});var t=r(_d[0]),n=r(_d[1]),o=r(_d[2]),c=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var o=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,o.get?o:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[3])),l=r(_d[4]),s=r(_d[5]),S=r(_d[6]),h=e(r(_d[7])),u=e(r(_d[8])),f=e(r(_d[9])),_=r(_d[10]),d=r(_d[11]),b=r(_d[12]),y=r(_d[13]),p=r(_d[14]),k=r(_d[15]),x=r(_d[16]),j=r(_d[17]),v=r(_d[18]),T=r(_d[19]),C=r(_d[20]),P=r(_d[21]),B=r(_d[22]),w=r(_d[23]);c.preventAutoHideAsync();const O=()=>{const e=(0,t.c)(1);let n;return e[0]===Symbol.for("react.memo_cache_sentinel")?(n=(0,w.jsx)(u.default,{role:"button","aria-label":"V\u1ec1 trang ch\u1ee7",onPress:z,style:{width:48,height:44,alignItems:"center",justifyContent:"center"},children:(0,w.jsx)(y.Icon,{name:"home-outline",size:22})}),e[0]=n):n=e[0],n};function E(){const e=(0,t.c)(1);let n;return e[0]===Symbol.for("react.memo_cache_sentinel")?(n=[],e[0]=n):n=e[0],(0,S.useEffect)(L,n),null}function L(){if(!C.landing)return;const e=setTimeout(D,0);return()=>clearTimeout(e)}function D(){return o.router.replace("reset"===C.landing?"/reset":{pathname:"/forgot",params:{loi:"1"}})}const M={...o.DefaultTheme,colors:{...o.DefaultTheme.colors,primary:B.C.blue,background:B.C.bg,card:B.C.paper,text:B.C.ink,border:B.C.line,notification:B.C.red}};function A(){const e=(0,t.c)(64),u="dark"===(0,x.useMode)(),_="/"===(0,o.usePathname)();let b,y;e[0]!==_?(b=()=>{(0,s.setBackgroundColorAsync)(B.isWeb?null:B.C.bg);const e=h.default.addEventListener("change",e=>{"active"===e&&_&&(0,x.catchUp)()});return()=>e.remove()},y=[_],e[0]=_,e[1]=b,e[2]=y):(b=e[1],y=e[2]),(0,S.useEffect)(b,y);const[j,v]=(0,n.useFonts)(p.FONTS);let C,P,L;e[3]!==v||e[4]!==j?(C=()=>{if(!j&&!v)return;c.hideAsync(),B.isWeb&&document.getElementById("boot")?.remove();const e=setTimeout(I,1500);return()=>clearTimeout(e)},P=[j,v],e[3]=v,e[4]=j,e[5]=C,e[6]=P):(C=e[5],P=e[6]),(0,S.useEffect)(C,P),(0,k.useSendWaiting)(),e[7]===Symbol.for("react.memo_cache_sentinel")?(L=[],e[7]=L):L=e[7],(0,S.useEffect)(G,L);const D=(0,d.useSide)();if(!j&&!v)return null;const A=u?"light":"dark";let W,V,z,H,K,N,Q,R,U,q,J,X,Y,Z,$,ee,te,ne,oe,ce,ae,re,ie,le,se,me,Se,he,ue,fe,de,be,ye,pe,ke,xe,je,ge,ve,Te,Ce,Pe,Be,we,Oe,Ee;return e[8]!==A?(W=(0,w.jsx)(l.StatusBar,{style:A}),e[8]=A,e[9]=W):W=e[9],e[10]===Symbol.for("react.memo_cache_sentinel")?(V={flex:1,flexDirection:"row",backgroundColor:B.C.bg},e[10]=V):V=e[10],e[11]!==D?(z=D?(0,w.jsx)(d.SideBar,{width:D}):null,e[11]=D,e[12]=z):z=e[12],e[13]===Symbol.for("react.memo_cache_sentinel")?(H={flex:1,minWidth:0},e[13]=H):H=e[13],e[14]!==D?(K=e=>{const{navigation:t}=e;return{...(/^hoc\//.test(e.route.name)?{title:"T\u1ef1 h\u1ecdc"}:{}),headerLeft:t.canGoBack()||D?void 0:O,headerTintColor:B.C.ink,headerStyle:{backgroundColor:B.C.bg},headerShadowVisible:!1,headerTitleStyle:{fontFamily:B.F.bold,fontSize:17},headerBackTitle:"Quay l\u1ea1i",contentStyle:{backgroundColor:B.C.bg}}},e[14]=D,e[15]=K):K=e[15],e[16]===Symbol.for("react.memo_cache_sentinel")?(N=(0,w.jsx)(o.Stack.Screen,{name:"(tabs)",options:{headerShown:!1,title:"To\xe1nVi\u1ec7t"}}),e[16]=N):N=e[16],e[17]===Symbol.for("react.memo_cache_sentinel")?(Q=(0,w.jsx)(o.Stack.Screen,{name:"exam/[id]",options:{title:"\u0110\u1ec1 thi"}}),e[17]=Q):Q=e[17],e[18]===Symbol.for("react.memo_cache_sentinel")?(R=(0,w.jsx)(o.Stack.Screen,{name:"drill",options:{title:"Luy\u1ec7n theo ch\u1ee7 \u0111\u1ec1"}}),e[18]=R):R=e[18],e[19]===Symbol.for("react.memo_cache_sentinel")?(U=(0,w.jsx)(o.Stack.Screen,{name:"chapter/[id]",options:{title:"Ch\u01b0\u01a1ng"}}),e[19]=U):U=e[19],e[20]===Symbol.for("react.memo_cache_sentinel")?(q=(0,w.jsx)(o.Stack.Screen,{name:"skill",options:{title:"B\u1ea3n \u0111\u1ed3 n\u0103ng l\u1ef1c"}}),e[20]=q):q=e[20],e[21]===Symbol.for("react.memo_cache_sentinel")?(J=(0,w.jsx)(o.Stack.Screen,{name:"class/skill/[id]",options:{title:"B\u1ea3n \u0111\u1ed3 n\u0103ng l\u1ef1c"}}),e[21]=J):J=e[21],e[22]===Symbol.for("react.memo_cache_sentinel")?(X=(0,w.jsx)(o.Stack.Screen,{name:"review",options:{title:"\xd4n l\u1ed7i sai"}}),e[22]=X):X=e[22],e[23]===Symbol.for("react.memo_cache_sentinel")?(Y=(0,w.jsx)(o.Stack.Screen,{name:"bank/index",options:{title:"Ng\xe2n h\xe0ng c\xe2u h\u1ecfi"}}),e[23]=Y):Y=e[23],e[24]===Symbol.for("react.memo_cache_sentinel")?(Z=(0,w.jsx)(o.Stack.Screen,{name:"bank/import",options:{title:"Th\xeam c\xe2u h\u1ecfi"}}),e[24]=Z):Z=e[24],e[25]===Symbol.for("react.memo_cache_sentinel")?($=(0,w.jsx)(o.Stack.Screen,{name:"bank/matrix",options:{title:"Ma tr\u1eadn \u0111\u1ec1"}}),e[25]=$):$=e[25],e[26]===Symbol.for("react.memo_cache_sentinel")?(ee=(0,w.jsx)(o.Stack.Screen,{name:"bank/paper/[id]",options:{title:"\u0110\u1ec1 nhi\u1ec1u m\xe3"}}),e[26]=ee):ee=e[26],e[27]===Symbol.for("react.memo_cache_sentinel")?(te=(0,w.jsx)(o.Stack.Screen,{name:"bank/practice",options:{title:"Luy\u1ec7n ng\xe2n h\xe0ng c\xe2u h\u1ecfi"}}),e[27]=te):te=e[27],e[28]===Symbol.for("react.memo_cache_sentinel")?(ne=(0,w.jsx)(o.Stack.Screen,{name:"lesson/[id]",options:{title:"B\xe0i h\u1ecdc"}}),e[28]=ne):ne=e[28],e[29]===Symbol.for("react.memo_cache_sentinel")?(oe=(0,w.jsx)(o.Stack.Screen,{name:"flashcards",options:{title:"Th\u1ebb ghi nh\u1edb"}}),e[29]=oe):oe=e[29],e[30]===Symbol.for("react.memo_cache_sentinel")?(ce=(0,w.jsx)(o.Stack.Screen,{name:"words/translate",options:{title:"Luy\u1ec7n d\u1ecbch"}}),e[30]=ce):ce=e[30],e[31]===Symbol.for("react.memo_cache_sentinel")?(ae=(0,w.jsx)(o.Stack.Screen,{name:"words/[game]",options:{title:"Tr\xf2 ch\u01a1i t\u1eeb v\u1ef1ng"}}),e[31]=ae):ae=e[31],e[32]===Symbol.for("react.memo_cache_sentinel")?(re=(0,w.jsx)(o.Stack.Screen,{name:"game/[code]",options:{title:"\u0110\u1ea5u tr\u01b0\u1eddng"}}),e[32]=re):re=e[32],e[33]===Symbol.for("react.memo_cache_sentinel")?(ie=(0,w.jsx)(o.Stack.Screen,{name:"teach/active/index",options:{title:"To\xe1n t\xedch c\u1ef1c"}}),e[33]=ie):ie=e[33],e[34]===Symbol.for("react.memo_cache_sentinel")?(le=(0,w.jsx)(o.Stack.Screen,{name:"teach/active/[id]",options:{title:"To\xe1n t\xedch c\u1ef1c"}}),e[34]=le):le=e[34],e[35]===Symbol.for("react.memo_cache_sentinel")?(se=(0,w.jsx)(o.Stack.Screen,{name:"teach/run/[id]",options:{title:"To\xe1n t\xedch c\u1ef1c"}}),e[35]=se):se=e[35],e[36]===Symbol.for("react.memo_cache_sentinel")?(me=(0,w.jsx)(o.Stack.Screen,{name:"teach/groups",options:{title:"Chia nh\xf3m"}}),e[36]=me):me=e[36],e[37]===Symbol.for("react.memo_cache_sentinel")?(Se=(0,w.jsx)(o.Stack.Screen,{name:"teach/names",options:{title:"G\u1ecdi t\xean ng\u1eabu nhi\xean"}}),e[37]=Se):Se=e[37],e[38]===Symbol.for("react.memo_cache_sentinel")?(he=(0,w.jsx)(o.Stack.Screen,{name:"teach/timer",options:{title:"\u0110\u1ebfm gi\u1edd"}}),e[38]=he):he=e[38],e[39]===Symbol.for("react.memo_cache_sentinel")?(ue=(0,w.jsx)(o.Stack.Screen,{name:"tug",options:{title:"K\xe9o co"}}),e[39]=ue):ue=e[39],e[40]===Symbol.for("react.memo_cache_sentinel")?(fe=(0,w.jsx)(o.Stack.Screen,{name:"tug-live/[code]",options:{title:"K\xe9o co c\u1ea3 l\u1edbp"}}),e[40]=fe):fe=e[40],e[41]===Symbol.for("react.memo_cache_sentinel")?(de=(0,w.jsx)(o.Stack.Screen,{name:"class/index",options:{title:"Ph\xf2ng h\u1ecdc"}}),e[41]=de):de=e[41],e[42]===Symbol.for("react.memo_cache_sentinel")?(be=(0,w.jsx)(o.Stack.Screen,{name:"class/[id]",options:{title:"Ph\xf2ng h\u1ecdc"}}),e[42]=be):be=e[42],e[43]===Symbol.for("react.memo_cache_sentinel")?(ye=(0,w.jsx)(o.Stack.Screen,{name:"class/assign",options:{title:"Giao b\xe0i"}}),e[43]=ye):ye=e[43],e[44]===Symbol.for("react.memo_cache_sentinel")?(pe=(0,w.jsx)(o.Stack.Screen,{name:"class/book/[id]",options:{title:"S\u1ed5 \u0111i\u1ec3m"}}),e[44]=pe):pe=e[44],e[45]===Symbol.for("react.memo_cache_sentinel")?(ke=(0,w.jsx)(o.Stack.Screen,{name:"class/report/[id]",options:{title:"B\u1ea3ng \u0111i\u1ec3m"}}),e[45]=ke):ke=e[45],e[46]===Symbol.for("react.memo_cache_sentinel")?(xe=(0,w.jsx)(o.Stack.Screen,{name:"work/[id]",options:{title:"B\xe0i \u0111\u01b0\u1ee3c giao"}}),e[46]=xe):xe=e[46],e[47]===Symbol.for("react.memo_cache_sentinel")?(je=(0,w.jsx)(o.Stack.Screen,{name:"sitemap",options:{title:"S\u01a1 \u0111\u1ed3 trang"}}),e[47]=je):je=e[47],e[48]===Symbol.for("react.memo_cache_sentinel")?(ge=(0,w.jsx)(o.Stack.Screen,{name:"auth",options:{title:"T\xe0i kho\u1ea3n"}}),e[48]=ge):ge=e[48],e[49]===Symbol.for("react.memo_cache_sentinel")?(ve=(0,w.jsx)(o.Stack.Screen,{name:"forgot",options:{title:"Qu\xean m\u1eadt kh\u1ea9u"}}),e[49]=ve):ve=e[49],e[50]===Symbol.for("react.memo_cache_sentinel")?(Te=(0,w.jsx)(o.Stack.Screen,{name:"reset",options:{title:"\u0110\u1eb7t m\u1eadt kh\u1ea9u m\u1edbi"}}),e[50]=Te):Te=e[50],e[51]===Symbol.for("react.memo_cache_sentinel")?(Ce=(0,w.jsx)(o.Stack.Screen,{name:"teachers",options:{title:"Duy\u1ec7t gi\xe1o vi\xean"}}),e[51]=Ce):Ce=e[51],e[52]!==K?(Pe=(0,w.jsx)(f.default,{style:H,children:(0,w.jsxs)(o.Stack,{screenLayout:F,screenOptions:K,children:[N,Q,R,U,q,J,X,Y,Z,$,ee,te,ne,oe,ce,ae,re,ie,le,se,me,Se,he,ue,fe,de,be,ye,pe,ke,xe,je,ge,ve,Te,Ce]})}),e[52]=K,e[53]=Pe):Pe=e[53],e[54]!==D||e[55]!==Pe?(Be=(0,w.jsx)(d.SideSpace.Provider,{value:D,children:Pe}),e[54]=D,e[55]=Pe,e[56]=Be):Be=e[56],e[57]!==Be||e[58]!==z?(we=(0,w.jsx)(o.ThemeProvider,{value:M,children:(0,w.jsxs)(f.default,{style:V,children:[z,Be]})}),e[57]=Be,e[58]=z,e[59]=we):we=e[59],e[60]===Symbol.for("react.memo_cache_sentinel")?(Oe=(0,w.jsx)(E,{}),e[60]=Oe):Oe=e[60],e[61]!==we||e[62]!==W?(Ee=(0,w.jsxs)(T.SessionProvider,{children:[W,we,Oe]}),e[61]=we,e[62]=W,e[63]=Ee):Ee=e[63],Ee}function F(e){const{children:t,route:n,options:o}=e;return(0,w.jsxs)(B.HueContext.Provider,{value:(0,B.hueOf)(n.name),children:["(tabs)"===n.name?null:(0,w.jsx)(b.TabTitle,{title:o.title}),(0,w.jsx)(_.Gate,{route:n.name,children:t})]})}function G(){(0,v.keepShell)();const e=(0,j.onReminderTap)(W),t=(0,r(_d[24]).startEdgeBack)(o.router);return()=>{t(),"function"==typeof e&&e()}}function W(e){return o.router.push(e)}function I(){(0,P.loadTex)().catch(V)}function V(){}function z(){return o.router.replace("/")}},775,[812,881,813,866,560,868,12,213,245,109,814,815,816,819,874,846,882,883,880,822,823,884,817,6,99001]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0});var t=r(d[0]);Object.keys(t).forEach(function(n){'default'===n||Object.prototype.hasOwnProperty.call(e,n)||Object.defineProperty(e,n,{enumerable:!0,get:function(){return t[n]}})})},866,[867]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.preventAutoHideAsync=async function(){return!1},e.setOptions=function(n){},e.hide=function(){},e.hideAsync=async function(){}},867,[]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.setBackgroundColorAsync=async function(n){if(null==n)return await e.default.setBackgroundColorAsync(null);{const t=n;return await e.default.setBackgroundColorAsync(t)}},_e.getBackgroundColorAsync=async function(){return await e.default.getBackgroundColorAsync()},r(d[0]),r(d[1]);var n,t=r(d[2]),e=(n=t)&&n.__esModule?n:{default:n}},868,[104,35,869]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"default",{enumerable:!0,get:function(){return n}});var n={getBackgroundColorAsync(){if('undefined'==typeof window)return null;return r(d[0])(document.body.style.backgroundColor)},setBackgroundColorAsync(n){'undefined'!=typeof window&&(document.body.style.backgroundColor=n??'white')}}},869,[870]);
__d(function(_g,_r,i,_a,m,e,d){"use strict";var t=_r(d[0]).default;e.__esModule=!0,e.default=void 0;var u=t(_r(d[1])),f=t(_r(d[2]));e.default=function(t,l){if(void 0===l&&(l=1),null!=t){if('string'==typeof t&&(0,u.default)(t))return t;var r=(0,f.default)(t);if(null!=r)return"rgba("+(r>>16&255)+","+(r>>8&255)+","+(255&r)+","+((r>>24&255)/255*l).toFixed(2)+")"}};m.exports=e.default},870,[871,872,873]);
__d(function(g,r,i,a,m,_e,d){m.exports=function(e){return e&&e.__esModule?e:{default:e}},m.exports.__esModule=!0,m.exports.default=m.exports},871,[]);
__d(function(g,r,i,a,m,e,d){"use strict";e.__esModule=!0,e.default=void 0;e.default=t=>'currentcolor'===t||'currentColor'===t||'inherit'===t||0===t.indexOf('var(');m.exports=e.default},872,[]);
__d(function(g,r,i,a,m,e,d){"use strict";var u=r(d[0]).default;e.__esModule=!0,e.default=void 0;var t=u(r(d[1]));e.default=u=>{if(null==u)return u;var l=(0,t.default)(u);return null!=l?l=(l<<24|l>>>8)>>>0:void 0};m.exports=e.default},873,[871,36]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"FONTS",{enumerable:!0,get:function(){return n}});var t=r(d[0]);const n={BeVietnamPro_400Regular:r(d[1]),BeVietnamPro_500Medium:r(d[2]),BeVietnamPro_700Bold:r(d[3]),BeVietnamPro_800ExtraBold:r(d[4]),PatrickHand_400Regular:r(d[5]),...t.Glyphs.font}},874,[885,875,876,877,878,879]);
__d(function(g,r,i,a,m,e,d){"use strict";m.exports=self.__B+"f/1.woff2"},875,[]);
__d(function(g,r,i,a,m,e,d){"use strict";m.exports=self.__B+"f/5.woff2"},876,[]);
__d(function(g,r,i,a,m,e,d){"use strict";m.exports=self.__B+"f/3.woff2"},877,[]);
__d(function(g,r,i,a,m,e,d){"use strict";m.exports=self.__B+"f/0.woff2"},878,[]);
__d(function(g,r,i,a,m,e,d){"use strict";m.exports=self.__B+"f/4.woff2"},879,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.keepShell=function(){if(!t.isWeb||'undefined'==typeof navigator||!('serviceWorker'in navigator)||!window.isSecureContext||window.top!==window.self)return;const n=async()=>{try{await navigator.serviceWorker.register('/toan-viet-web/sw.js');const t=(await navigator.serviceWorker.ready).active;t?.postMessage({keep:performance.getEntriesByType('resource').map(t=>t.name).filter(t=>t.startsWith(location.origin))})}catch{}};'complete'===document.readyState?n():window.addEventListener('load',()=>{n()},{once:!0})};var t=r(d[0])},880,[817]);
__d(function(g,r,i,a,m,e,d){"use strict";
// Vuốt từ mép trái hoặc mép phải vào trong để về trang trước (bản web, màn hình cảm ứng).
// iOS và Android bản cài đặt đã có sẵn cử chỉ này, xem vuotMep.js.

// Vùng bắt đầu vuốt rộng hơn dải mép mà Android và iOS giữ cho cử chỉ của hệ thống (khoảng 20 đến 40),
// để vuốt chệch vào trong một chút vẫn về trang trước trong app.
const EDGE = 72;
const NEED = 64;
// Đang thi hoặc đang chơi: phải vuốt hai lần, tránh lỡ tay thoát ra.
const TWICE = /^\/(exam|work|game|tug|tug-live|teach\/run)(\/|$)/;
const AGAIN = 2500;

// Vùng cuộn ngang (bảng điểm, công thức dài) còn cuộn được theo hướng vuốt thì nhường cho nó.
function busy(node, dir) {
  for (let e = node; e && e !== document.body; e = e.parentElement) {
    if (e.matches('input[type=range], [data-khong-vuot]')) return true;
    const room = e.scrollWidth - e.clientWidth;
    if (room > 1 && /auto|scroll/.test(getComputedStyle(e).overflowX)) {
      if (dir > 0 ? e.scrollLeft > 1 : e.scrollLeft < room - 1) return true;
    }
  }
  return false;
}

e.startEdgeBack=startEdgeBack;function startEdgeBack(router) {
  if (typeof window === 'undefined' || !('ontouchstart' in window)) return () => {};
  let s = null;
  let asked = { path: '', at: 0 };
  let toastTimer;

  const knob = document.createElement('div');
  knob.setAttribute('aria-hidden', 'true');
  knob.style.cssText = 'position:fixed;top:0;width:48px;height:48px;border-radius:24px;background:#1D4FD7;display:flex;align-items:center;justify-content:center;pointer-events:none;opacity:0;z-index:99999;box-shadow:0 2px 10px rgba(18,28,45,.3)';
  knob.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const toast = document.createElement('div');
  toast.setAttribute('role', 'status');
  toast.style.cssText = 'position:fixed;left:50%;bottom:96px;transform:translateX(-50%);max-width:80vw;padding:12px 18px;border-radius:14px;background:#121C2D;color:#fff;border:1px solid #536078;font:500 15px/22px BeVietnamPro_500Medium,system-ui,sans-serif;text-align:center;pointer-events:none;opacity:0;transition:opacity .15s;z-index:99999';
  document.body.append(knob, toast);

  const say = text => {
    toast.textContent = text;
    toast.style.opacity = text ? '1' : '0';
    clearTimeout(toastTimer);
    if (text) toastTimer = setTimeout(() => say(''), AGAIN);
  };

  const show = d => {
    const p = Math.min(1, d / NEED);
    const x = -48 + p * 64;
    knob.style.transition = 'none';
    knob.style.left = s.dir > 0 ? `${x}px` : 'auto';
    knob.style.right = s.dir > 0 ? 'auto' : `${x}px`;
    knob.style.top = `${Math.max(8, Math.min(window.innerHeight - 56, s.y - 24))}px`;
    knob.style.opacity = String(p < 1 ? p * 0.6 : 1);
  };
  const hide = () => {
    knob.style.transition = 'opacity .15s';
    knob.style.opacity = '0';
  };

  const goBack = () => {
    // Đang mở bảng chọn thì vuốt là đóng bảng, giống nút quay lại của Android.
    if (document.querySelector('[role=dialog][aria-modal=true]')) {
      document.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape' }));
      return;
    }
    const path = window.location.pathname.replace(/^\/toan-viet-web(?=\/|$)/, '') || '/';
    if (TWICE.test(path) && !(asked.path === path && Date.now() - asked.at < AGAIN)) {
      asked = { path, at: Date.now() };
      say('Vuốt lần nữa để thoát');
      return;
    }
    asked = { path: '', at: 0 };
    say('');
    if (router.canGoBack()) router.back();
    else if (path !== '/') router.replace('/');
  };

  const start = e => {
    if (e.touches.length > 1) return cancel();
    const { clientX: x, clientY: y } = e.touches[0];
    const dir = x <= EDGE ? 1 : x >= window.innerWidth - EDGE ? -1 : 0;
    s = dir ? { dir, x, y, on: false, d: 0, node: e.target } : null;
  };
  const move = e => {
    if (!s) return;
    const { clientX, clientY } = e.touches[0];
    s.d = (clientX - s.x) * s.dir;
    if (!s.on) {
      const dy = Math.abs(clientY - s.y);
      if (Math.max(Math.abs(s.d), dy) < 8) return;
      if (s.d < dy * 1.5 || !e.cancelable || busy(s.node, s.dir)) { s = null; return; }
      s.on = true;
    }
    if (e.cancelable) e.preventDefault();
    show(Math.max(0, s.d));
  };
  const end = e => {
    if (!s) return;
    const go = s.on && s.d >= NEED;
    if (s.on && e.cancelable) e.preventDefault();
    cancel();
    if (go) goBack();
  };
  const cancel = () => {
    if (s?.on) hide();
    s = null;
  };

  const live = { capture: true, passive: false };
  window.addEventListener('touchstart', start, { capture: true, passive: true });
  window.addEventListener('touchmove', move, live);
  window.addEventListener('touchend', end, live);
  window.addEventListener('touchcancel', cancel, true);
  return () => {
    window.removeEventListener('touchstart', start, true);
    window.removeEventListener('touchmove', move, true);
    window.removeEventListener('touchend', end, true);
    window.removeEventListener('touchcancel', cancel, true);
    clearTimeout(toastTimer);
    knob.remove();
    toast.remove();
  };
}
},99001,[]);
