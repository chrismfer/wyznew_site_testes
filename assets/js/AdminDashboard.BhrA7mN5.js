const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./DashboardOverview.Ct2cbMNl.js","./vendor-react.Bxpvzt8v.js","./index.DYPNt2P_.js","./catalogBoot.KR_NLrjR.js","./index.Duv19g9w.js","./imageConfig.XX4sFIO2.js","./vendor-icons.CvEvf9UJ.js","./VipCore.B6CfFjZ3.js","./PublicGasCatalog.DokPnHj3.js","./CatalogTaxonomyCore.Cq-rjMRT.js","./AuthOrchestrator.TOZRmbRZ.js","./ethicalHackerShield.DtunV1P1.js","./CacheSystem.BlYiR7ei.js","./PlatformCore.DX1yfujw.js","./mockBackend.prod-stub.Bz344fPz.js","./AuthService.But-bMPe.js","./PaymentGatewayClient.BvISiQ3m.js","./SettingsService.BD_qT9rt.js","./Modal.B767-ciR.js","./useOverlayLayer.Dd7T5TcH.js","./AppProviders.DRNLbsAO.js","./AffiliateOrchestrator.CJF_QDoe.js","./vendor-charts.CyZNPgGD.js","./AdminProductManager.DHgAx979.js","./CatalogOrchestrator.B1BOVEYD.js","./ProductsService.ByFtRBSD.js","./OrdersService.C0003XBS.js","./EvolutionTimelineCore.DbC7KAdS.js","./ProdutoModal.CTJPBLr9.js","./UsersManager.CUJbcYDR.js","./CommissionsManager.F8brRirG.js","./PlatformSettings.DVVjc0BP.js"])))=>i.map(i=>d[i]);
import{_ as g}from"./catalogBoot.KR_NLrjR.js";import{r as n,j as a}from"./vendor-react.Bxpvzt8v.js";import{s as j,b as E,q as O}from"./index.DYPNt2P_.js";import{U as C}from"./UnifiedLayout.CMlheXCA.js";import{AdminSyncScreen as V}from"./MaintenanceScreen.CRMl8mjJ.js";import"./PublicGasCatalog.DokPnHj3.js";import"./VipCore.B6CfFjZ3.js";import"./AuthOrchestrator.TOZRmbRZ.js";import{e as L,A as p}from"./PlatformCore.DX1yfujw.js";import"./CatalogTaxonomyCore.Cq-rjMRT.js";import"./imageConfig.XX4sFIO2.js";import"./mockBackend.prod-stub.Bz344fPz.js";import"./AuthService.But-bMPe.js";import"./SettingsService.BD_qT9rt.js";import{u as B,h as M,S as F,T as U}from"./index.Duv19g9w.js";import{A as G,u as H}from"./AppProviders.DRNLbsAO.js";import{verifyAdminAuthenticity as q}from"./ethicalHackerShield.DtunV1P1.js";import"./navigationScroll.CsvmRQjO.js";import"./vendor-icons.CvEvf9UJ.js";import"./SupportTicketsTracker.ChikeCoM.js";import"./NavigationCore.CzEB_hho.js";import"./LegalCenterModal.DOb5skk8.js";import"./Modal.B767-ciR.js";import"./useOverlayLayer.Dd7T5TcH.js";import"./Header.DwGB9yTb.js";import"./CacheSystem.BlYiR7ei.js";import"./PaymentGatewayClient.BvISiQ3m.js";const z=e=>{if(typeof e!="string")return e||{};if(!e.trim())return{};try{return JSON.parse(e)}catch{return console.warn("[useAdminData] variantesPromoJSON invalido ignorado."),{}}},J=e=>e.variantesPromo!==void 0&&e.variantesPromo!==null&&String(e.variantesPromo)!==""?z(e.variantesPromo):z(e.variantesPromoJSON),Y=(e,b,x="dashboard")=>{const[h,v]=n.useState({categories:[],globalFeatures:[],versions:[],bases:[],systemDescription:"",systemOptimizations:"",dashboardData:null,dashboardError:null,productsList:[],usersList:[],onlineUsers:[],adminBootstrapSyncedAt:0,isGlobalRefreshing:!1,isInitialLoading:!0});n.useEffect(()=>{if(!(L.isMockMode?!0:!!e)){v(i=>({...i,isInitialLoading:!1}));return}(async()=>{await P()?(v(c=>({...c,isInitialLoading:!1})),await w()):w(!0)})()},[e]),n.useEffect(()=>{if(!(L.isMockMode||!!e)||x!=="dashboard"||h.productsList.length===0)return;const s={};h.productsList.forEach(o=>{s[o.id]=o.nome||o.id,o.code&&(s[o.code]=o.nome||o.code),o.variants&&Array.isArray(o.variants)&&o.variants.forEach(f=>{const d=f;d.code&&(s[d.code]=d.fullName||d.nome||o.nome)})});let i=null,c=null;const r=()=>{i=p.listenDashboardMetrics(s,o=>{if(o.sucesso){const f={revision:o.revision,atualizadoEm:o.atualizadoEm,kpis:o.kpis,topProdutos:o.topProdutos||E,topClientes:o.topClientes||E,historicoMensal:o.historicoMensal||E};v(d=>f.revision&&d.dashboardData?.revision===f.revision?d.dashboardError?{...d,dashboardError:null}:d:(p.cacheSet("admin_dashboard",f).catch(console.error),{...d,dashboardData:f,dashboardError:null}))}else v(f=>({...f,dashboardError:o.erro||"Falha ao carregar métricas."}))})},u=Date.now()-h.adminBootstrapSyncedAt;return h.adminBootstrapSyncedAt>0&&h.dashboardData&&u<6e4?c=setTimeout(r,Math.max(1e3,6e4-u)):r(),()=>{c&&clearTimeout(c),i?.()}},[e,h.productsList,x,h.adminBootstrapSyncedAt]),n.useEffect(()=>{const t=setTimeout(()=>{v(s=>s.isInitialLoading?(console.warn("[useAdminData] Safety timeout ativado — forçando fim do loading."),{...s,isInitialLoading:!1}):s)},8e3);return()=>clearTimeout(t)},[]);const P=async()=>{try{const t="v4-faturamento-canonico";if(j.getItem("admin_cache_version")!==t)return j.removeItem("admin_last_sync"),await p.cacheRemove("admin_dashboard"),await p.cacheRemove("admin_definitions"),await p.cacheRemove("admin_products_full"),await p.cacheRemove("admin_users_cache"),j.setItem("admin_cache_version",t),!1;const i=j.getItem("admin_last_sync"),c=Date.now(),r=i&&c-Number(i)<1e3*60*60,[u,o,f,d]=await Promise.all([p.cacheGet("admin_definitions"),p.cacheGet("admin_dashboard"),p.cacheGet("admin_products_full"),p.cacheGet("admin_users_cache")]);if(u&&f&&r)return v(_=>{const m={..._};return u&&A(u,m),o&&(m.dashboardData=o),f&&(m.productsList=f),d&&(m.usersList=d),m.isInitialLoading=!1,m}),d||p.getUsersList().then(_=>{_.sucesso&&_.users&&(v(m=>({...m,usersList:_.users})),p.cacheSet("admin_users_cache",_.users).catch(console.error))}).catch(()=>{}),!0}catch(t){console.error("Cache load error",t)}return!1},A=n.useCallback((t,s)=>{const i=c=>(c||E).map(r=>typeof r=="string"?{id:"",name:r}:r);s.categories=i(t.categories),s.globalFeatures=i(t.features),s.versions=Array.isArray(t.versions)?[...t.versions]:[],s.bases=i(t.bases),s.systemDescription=t.description||"",s.systemOptimizations=t.optimizations||""},[]),w=n.useCallback(async(t=!1)=>{if(!(!e&&!L.isMockMode)){v(t?s=>({...s,isInitialLoading:!0}):s=>({...s,isGlobalRefreshing:!0}));try{const s=L.isMockMode?{sucesso:!1}:await p.getAdminBootstrap(!t).catch(()=>({sucesso:!1}));let i,c,r,u,o=null,f=!1;if(s?.sucesso)f=!0,i=s.definitions||{sucesso:!0},c={sucesso:!0,produtos:s.produtos||[]},r=s.dash||{sucesso:!0},u={sucesso:!0,users:s.users||[]},o=Array.isArray(s.presencaOnline)?[...s.presencaOnline]:[];else{const[_,m]=await Promise.all([p.getSystemDefinitions(),p.getProductsFull()]);i=_,c=m;const l={};c.sucesso&&c.produtos&&c.produtos.forEach(y=>{l[y.id]=y.nome||y.id,y.code&&(l[y.code]=y.nome||y.code),y.variants&&Array.isArray(y.variants)&&y.variants.forEach(I=>{const S=I;S.code&&(l[S.code]=S.fullName||S.nome||y.nome)})});const[k,R]=await Promise.all([p.getDashboardMetrics(l),p.getUsersList()]);r=k,u=R}i.sucesso&&c.sucesso&&u.sucesso&&j.setItem("admin_last_sync",Date.now().toString()),v(_=>{const m={..._};if(i.sucesso&&(A(i,m),p.cacheSet("admin_definitions",i).catch(console.error)),r.sucesso){const l={revision:r.revision,atualizadoEm:r.atualizadoEm,kpis:r.kpis,topProdutos:r.topProdutos||E,topClientes:r.topClientes||E,historicoMensal:r.historicoMensal||E};m.dashboardData=l,m.dashboardError=null,p.cacheSet("admin_dashboard",l).catch(console.error)}else m.dashboardError=r.erro||"Falha ao carregar métricas.";if(c.sucesso&&c.produtos){const l=c.produtos.map(k=>({...k,variantesPromoJSON:J(k),valorDescontoCaixa:Number(k.valorDescontoCaixa||0)}));m.productsList=l,p.cacheSet("admin_products_full",l).catch(console.error)}return u.sucesso&&u.users&&(m.usersList=u.users,p.cacheSet("admin_users_cache",u.users).catch(console.error)),o!==null&&(m.onlineUsers=o),f&&(m.adminBootstrapSyncedAt=Date.now()),m}),u.sucesso||b("Não foi possível atualizar a lista de usuários — mostrando a última cópia salva.","aviso");const d=[!i.sucesso&&"cadastros",!c.sucesso&&"produtos",!u.sucesso&&"usuários",!r.sucesso&&"dashboard"].filter(Boolean);d.length?b("Atualização incompleta: "+d.join(", ")+". Tente atualizar novamente.","erro"):b(t?"Painel sincronizado.":"Dados atualizados.","sucesso")}catch(s){console.error(s),b(t?"Erro na sincronização.":"Falha ao atualizar os dados. Tente novamente.","erro")}finally{v(s=>({...s,isGlobalRefreshing:!1})),t&&v(s=>({...s,isInitialLoading:!1}))}}},[e,b,A]);return n.useMemo(()=>({...h,refreshAllData:w}),[h,w])},$=`/* skull-style-rev:admin:mxpoyqu3 */
[data-app-mode="admin"] .sk-user-avatar {
  background: var(--sk-ds-inset);
  color: var(--sk-ds-t2);
  border-color: var(--sk-ds-line);
  font-family: var(--sk-font-heading);
  font-weight: 700;
}
[data-app-mode="admin"] .sk-panel__icon {
  background: var(--sk-ds-inset);
  color: var(--sk-ds-t2);
}
[data-app-mode="admin"] .sk-stat__icon { color: var(--sk-ds-t3); }
[data-app-mode="admin"] .sk-metric__value {
  font-family: var(--sk-font-heading);
  color: var(--sk-ds-t1);
  font-variant-numeric: tabular-nums;
}
[data-app-mode="admin"] .sk-card__icon:not([class*="sk-card__icon--"]) {
  background: var(--sk-ds-inset);
  color: var(--sk-ds-t2);
}
[data-app-mode="admin"] .sk-stat__value {
  font-family: var(--sk-font-heading);
  font-weight: 800;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
}
[data-app-mode="admin"] .sk-segment__btn.is-active { background: var(--sk-ds-accent); color: var(--sk-palette-neutral-ffffff); }
[data-app-mode="admin"] .sk-eyebrow--accent { color: var(--sk-ds-t2); }
[data-app-mode="admin"] .sk-panel__title {
  text-transform: none;
  letter-spacing: 0;
  font-weight: 700;
}
[data-app-mode="admin"] .sk-btn--primary {
  background: var(--sk-ds-accent);
  color: var(--sk-palette-neutral-ffffff);
  box-shadow: none;
}
[data-app-mode="admin"] .sk-btn--primary:hover:not(:disabled) { background: var(--sk-ds-accent-strong, var(--sk-ds-accent)); }
[data-app-mode="admin"] .sk-btn { text-transform: none; letter-spacing: 0; }
[data-app-mode="admin"] .sk-badge { text-transform: none; letter-spacing: 0; font-weight: 700; }
[data-app-mode="admin"] .sk-table td { font-variant-numeric: tabular-nums; }

[data-app-mode="admin"] .sk-title {
  font-size: var(--sk-text-xl);
  font-weight: 800;
  letter-spacing: -0.01em;
}
[data-app-mode="admin"] .sk-lead { font-size: var(--sk-text-ui); margin-top: 4px; }
[data-app-mode="admin"] .sk-stat__value { font-size: var(--sk-text-xl); line-height: 1.2; }
[data-app-mode="admin"] .sk-stat__label { font-weight: 500; }
[data-app-mode="admin"] .sk-stat__delta {
  text-transform: none;
  letter-spacing: 0;
  font-weight: 600;
  font-size: var(--sk-text-xs);
}
[data-app-mode="admin"] .sk-metric__value {
  font-size: var(--sk-text-xl);
  font-weight: 800;
  letter-spacing: -0.01em;
  line-height: 1.2;
}
[data-app-mode="admin"] .sk-metric__value--sm {
  font-family: var(--sk-font-heading);
  font-size: var(--sk-text-md);
  font-weight: 700;
  letter-spacing: 0;
}
html.dark [data-app-mode="admin"] .sk-metric__value,
html.dark [data-app-mode="admin"] .sk-metric__value--premium,
html.dark [data-app-mode="admin"] .sk-metric__value--danger { text-shadow: none; }
html.dark [data-app-mode="admin"] .sk-segment__btn.is-active {
  background: var(--sk-ds-surface-2);
  color: var(--sk-ds-t1);
}
[data-app-mode="admin"] .sk-table td { font-size: var(--sk-text-ui); }
[data-app-mode="admin"] .sk-list-item__title { font-size: var(--sk-text-ui); font-weight: 600; }

[data-app-mode="admin"] .sk-panel,
[data-app-mode="admin"] .sk-surface,
[data-app-mode="admin"] .sk-stat {
  border-color: var(--sk-ds-line-soft);
  box-shadow: none;
  border-radius: 14px;
}
html.dark [data-app-mode="admin"] .sk-panel,
html.dark [data-app-mode="admin"] .sk-surface,
html.dark [data-app-mode="admin"] .sk-stat { border-color: var(--sk-ds-line); }
[data-app-mode="admin"] .sk-panel--quiet { background: var(--sk-ds-surface); }
[data-app-mode="admin"] .sk-btn { border-radius: var(--sk-r-sm, 6px); }
[data-app-mode="admin"] .sk-btn--secondary {
  background: var(--sk-ds-surface);
  border-color: var(--sk-ds-line);
  color: var(--sk-ds-t2);
}
[data-app-mode="admin"] .sk-btn--ghost {
  border-color: transparent;
  color: var(--sk-ds-t3);
}
[data-app-mode="admin"] .sk-btn--ghost:hover:not(:disabled) {
  background: var(--sk-ds-inset);
  border-color: transparent;
  color: var(--sk-ds-t1);
}
[data-app-mode="admin"] .sk-table td { border-bottom: 0; }
[data-app-mode="admin"] .sk-table tbody tr:nth-child(even) td { background: var(--sk-ds-inset); }
[data-app-mode="admin"] .sk-table tbody tr:hover td { background: var(--sk-ds-surface-2); }
[data-app-mode="admin"] .sk-table th { border-bottom: 1px solid var(--sk-ds-line-soft); }
[data-app-mode="admin"] .sk-badge { border-color: transparent; }
[data-app-mode="admin"] .sk-segment { background: var(--sk-ds-inset); border-radius: 12px; }
[data-app-mode="admin"] .sk-segment__btn { border-radius: 9px; }
[data-app-mode="admin"] .sk-input,
[data-app-mode="admin"] .sk-select,
[data-app-mode="admin"] .sk-textarea {
  background: var(--sk-ds-inset);
  border-color: var(--sk-ds-line-soft);
  border-radius: 12px;
}
[data-app-mode="admin"] .sk-input:focus,
[data-app-mode="admin"] .sk-select:focus,
[data-app-mode="admin"] .sk-textarea:focus { border-color: var(--sk-ds-line-strong); }
[data-app-mode="admin"] .sk-note { border-radius: 12px; }
[data-app-mode="admin"] .sk-panel__body--divided { border-top-color: var(--sk-ds-line-soft); }
html.dark [data-app-mode="admin"] .sk-panel__body--divided { border-top-color: var(--sk-ds-line); }
[data-app-mode="admin"] .sk-page-head--compact .sk-title { font-size: var(--sk-text-lg); font-weight: 700; }
[data-app-mode="admin"] .sk-page-head--compact .sk-card__icon { width: 32px; height: 32px; }`,W=n.lazy(()=>g(()=>import("./DashboardOverview.Ct2cbMNl.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]),import.meta.url).then(e=>({default:e.DashboardOverview}))),X=n.lazy(()=>g(()=>import("./AdminProductManager.DHgAx979.js"),__vite__mapDeps([23,3,1,20,13,7,2,12,8,9,5,4,6,24,25,14,26,16,15,11,17,27,28,18,19]),import.meta.url).then(e=>({default:e.ProductCatalog}))),K=n.lazy(()=>g(()=>import("./UsersManager.CUJbcYDR.js"),__vite__mapDeps([29,1,4,2,3,5,6,8,7,9,10,11,12,13,14,15,16,17,20,18,19]),import.meta.url).then(e=>({default:e.UsersManager}))),Q=n.lazy(()=>g(()=>import("./CommissionsManager.F8brRirG.js"),__vite__mapDeps([30,1,8,3,7,9,2,5,10,11,12,13,21,14,15,16,17,4,6,20,18,19]),import.meta.url).then(e=>({default:e.CommissionsManager}))),Z=n.lazy(()=>g(()=>import("./CommissionsManager.F8brRirG.js"),__vite__mapDeps([30,1,8,3,7,9,2,5,10,11,12,13,21,14,15,16,17,4,6,20,18,19]),import.meta.url).then(e=>({default:e.PaymentsManager}))),ee=n.lazy(()=>g(()=>import("./CommissionsManager.F8brRirG.js"),__vite__mapDeps([30,1,8,3,7,9,2,5,10,11,12,13,21,14,15,16,17,4,6,20,18,19]),import.meta.url).then(e=>({default:e.ServerAndSheet}))),ae=n.lazy(()=>g(()=>import("./PlatformSettings.DVVjc0BP.js"),__vite__mapDeps([31,1,28,18,4,2,3,5,6,19,24,25,12,14,8,7,9,26,16,15,11,17,13,20]),import.meta.url).then(e=>({default:e.PlatformSettings}))),D=()=>a.jsx("div",{className:"flex flex-col h-full w-full sk-bg-page",children:a.jsx("div",{className:"flex-1 overflow-hidden relative",children:a.jsx("section",{"aria-label":"Equipe / Usuários",className:"h-full",children:a.jsx(n.Suspense,{fallback:a.jsx(M,{}),children:a.jsx(K,{})})})})});D.displayName="PeopleHub";const N=()=>{const[e,b]=n.useState("commissions");return a.jsxs("div",{className:"flex flex-col h-full w-full sk-bg-page",children:[a.jsx("div",{className:"sk-shell pt-4 pb-2 shrink-0",children:a.jsx(U,{idPrefix:"finance",label:"Seções financeiras administrativas",value:e,onChange:b,options:[{value:"commissions",label:"Comissões e saques"},{value:"payments",label:"Infraestrutura de pagamentos"}]})}),a.jsxs("div",{className:"flex-1 overflow-hidden relative",children:[e==="commissions"&&a.jsx("section",{role:"tabpanel",id:"finance-panel-commissions","aria-labelledby":"finance-tab-commissions",className:"h-full",children:a.jsx(n.Suspense,{fallback:a.jsx(M,{}),children:a.jsx(Q,{})})}),e==="payments"&&a.jsx("section",{role:"tabpanel",id:"finance-panel-payments","aria-labelledby":"finance-tab-payments",className:"h-full",children:a.jsx(n.Suspense,{fallback:a.jsx(M,{}),children:a.jsx(Z,{})})})]})]})};N.displayName="FinanceHub";const se=["dashboard","catalog","people","finance","platform","server"],T=e=>se.includes(e),te=n.memo(({user:e,onPreview:b,onLogout:x,apiToken:h,theme:v,toggleTheme:P,isProfileModalOpen:A,onOpenProfile:w})=>{B("admin",$);const[t,s]=n.useState("dashboard"),[i,c]=n.useState(new Set(["dashboard"])),[r,u]=n.useState({show:!1,message:"",type:"sucesso"});n.useEffect(()=>{c(l=>{if(l.has(t))return l;const k=new Set(l);return k.add(t),k})},[t]),n.useEffect(()=>{e.role!=="ADMIN"&&x()},[e,x]),n.useEffect(()=>{const l=k=>{s(T(k.detail.tab)?k.detail.tab:"dashboard")};return window.addEventListener("admin-force-tab",l),()=>window.removeEventListener("admin-force-tab",l)},[]),n.useEffect(()=>{Promise.all([g(()=>import("./DashboardOverview.Ct2cbMNl.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]),import.meta.url),g(()=>import("./AdminProductManager.DHgAx979.js"),__vite__mapDeps([23,3,1,20,13,7,2,12,8,9,5,4,6,24,25,14,26,16,15,11,17,27,28,18,19]),import.meta.url),g(()=>import("./UsersManager.CUJbcYDR.js"),__vite__mapDeps([29,1,4,2,3,5,6,8,7,9,10,11,12,13,14,15,16,17,20,18,19]),import.meta.url),g(()=>import("./CommissionsManager.F8brRirG.js"),__vite__mapDeps([30,1,8,3,7,9,2,5,10,11,12,13,21,14,15,16,17,4,6,20,18,19]),import.meta.url),g(()=>import("./PlatformSettings.DVVjc0BP.js"),__vite__mapDeps([31,1,28,18,4,2,3,5,6,19,24,25,12,14,8,7,9,26,16,15,11,17,13,20]),import.meta.url)]).catch(()=>{})},[]);const o=n.useRef(null),f=n.useCallback((l,k)=>{o.current&&clearTimeout(o.current),u({show:!0,message:l,type:k}),o.current=setTimeout(()=>u(R=>({...R,show:!1})),3500)},[]);n.useEffect(()=>()=>{o.current&&clearTimeout(o.current)},[]);const d=Y(h,f,t),_=n.useCallback(l=>{s(T(l)?l:"dashboard"),O()},[]),m=n.useMemo(()=>({user:e,apiToken:h,showNotify:f,...d}),[e,h,f,d]);return d.isInitialLoading?a.jsx(V,{isLoading:!0}):e.role!=="ADMIN"?null:a.jsxs(G,{value:m,children:[r.show&&a.jsx("div",{className:"fixed top-2 left-1/2 z-[9999] transition-all duration-400 translate-y-0 opacity-100",style:{transform:"translateX(-50%)"},children:a.jsxs("div",{role:"status","aria-live":"polite",className:`flex items-center justify-center gap-3 px-6 py-2 rounded-xl shadow-2xl border sk-text-2xs font-bold bg-[var(--sk-ds-surface)] min-w-[200px] ${r.type==="sucesso"?"sk-bd-accent sk-fg-accent shadow-[0_10px_30px_-5px_color-mix(in_srgb,_var(--sk-accent)_30%,_transparent)]":r.type==="aviso"?"sk-bd-premium sk-fg-premium shadow-[0_10px_30px_-5px_color-mix(in_srgb,_var(--sk-ds-premium)_30%,_transparent)]":"sk-bd-danger sk-fg-danger shadow-[0_10px_30px_-5px_color-mix(in_srgb,_var(--sk-palette-red-f87171)_30%,_transparent)]"}`,children:[a.jsx("span",{className:`sk-text-md ${r.type==="sucesso"?"sk-fg-accent":r.type==="aviso"?"sk-fg-premium":"sk-fg-danger"}`,children:r.type==="sucesso"?"✓":r.type==="aviso"?"⚠":"✕"}),a.jsx("span",{className:"font-sans tracking-widest uppercase text-center",children:r.message})]})}),a.jsx(C,{mode:"admin",isProfileModalOpen:A,onOpenProfile:w,user:e,activeTab:t,onNavigate:(l,k)=>_(k),onPreview:b,theme:v,toggleTheme:P,onLogout:x,onRefreshData:()=>d.refreshAllData(!1),isRefreshing:d.isGlobalRefreshing,children:a.jsxs(n.Suspense,{fallback:a.jsx(M,{}),children:[i.has("dashboard")&&a.jsx("div",{style:{display:t==="dashboard"?"block":"none",height:"100%"},children:a.jsx(W,{})}),i.has("catalog")&&a.jsx("div",{style:{display:t==="catalog"?"block":"none",height:"100%"},children:a.jsx(X,{})}),i.has("people")&&a.jsx("div",{style:{display:t==="people"?"block":"none",height:"100%"},children:a.jsx(D,{onPreview:b})}),i.has("finance")&&a.jsx("div",{style:{display:t==="finance"?"block":"none",height:"100%"},children:a.jsx(N,{})}),i.has("server")&&a.jsx("div",{style:{display:t==="server"?"block":"none",height:"100%"},children:a.jsx(ee,{})}),i.has("platform")&&a.jsx("div",{style:{display:t==="platform"?"block":"none",height:"100%"},children:a.jsx(ae,{})})]})})]})}),Re=({setAdminPreviewMode:e,uiState:b,uiActions:x})=>{const{user:h,apiToken:v,handleLogout:P,isProfileModalOpen:A,setIsProfileModalOpen:w}=H();return!b||!h?.isAdmin||h?.role!=="ADMIN"||!q(h)?null:a.jsx("div",{className:"h-screen w-full sk-bg-canvas sk-fg-1 overflow-hidden",children:a.jsx(F,{children:a.jsx(te,{user:h,isProfileModalOpen:A,onOpenProfile:()=>w(!0),onPreview:()=>{e(!0),x.setViewMode("store"),x.setActiveTab("loja"),x.showNotify("Visualizando como Cliente","sucesso")},onLogout:P,apiToken:v,theme:b.theme,toggleTheme:x.toggleTheme})})})};export{te as AdminDashboard,Re as AdminRoutes,N as FinanceHub,D as PeopleHub};
