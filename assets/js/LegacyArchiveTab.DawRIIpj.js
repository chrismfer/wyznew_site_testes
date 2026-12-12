const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ProductDetailPage.Cd4QOjUS.js","./vendor-react.Bxpvzt8v.js","./navigationScroll.CsvmRQjO.js","./imageConfig.BVIvtvtX.js","./index.CzM2y3zf.js","./catalogBoot.COD1ER5H.js","./VipCore.bwvQ8PCO.js","./productDescription.Dh09m6pK.js","./PublicGasCatalog.BQ-1_hUK.js","./CatalogTaxonomyCore.CwrDakpU.js","./AuthOrchestrator.DystO4r1.js","./ethicalHackerShield.Cu-R54Qi.js","./CacheSystem.HE4qIMpJ.js","./PlatformCore.BsMf6fQB.js","./CatalogOrchestrator.DMCataNa.js","./ProductsService.ClT5HPHL.js","./mockBackend.prod-stub.Bz344fPz.js","./OrdersService.DJ1oeYiC.js","./PaymentGatewayClient.KVqFx3rn.js","./AuthService.Dal5I_N2.js","./SettingsService.DWdzb5Rt.js","./shareLink.CqedQLFZ.js","./AppProviders.CUYtbNw0.js","./useRailCarousel.DwQPYK9X.js","./useOverlayLayer.Dd7T5TcH.js","./ProductThumbCard.l_czGtS4.js","./index.DbAJKwX6.js","./vendor-icons.CfuAtMH4.js","./useProductImage.DPbi9qqg.js","./FeedbackCore.Cv1rKTpj.js"])))=>i.map(i=>d[i]);
import{_ as I}from"./catalogBoot.COD1ER5H.js";import{r as e,j as r,c as F}from"./vendor-react.Bxpvzt8v.js";import{u as O,t as f,S as B,f as $,m as V,F as i,P as G,N as W,B as Y,l as U}from"./index.DbAJKwX6.js";import{u as H}from"./useRailCarousel.DwQPYK9X.js";import{d as J,s as K,e as Q,b as v,h as X}from"./EvolutionTimelineCore.D6uWxlJb.js";import"./index.CzM2y3zf.js";import"./imageConfig.BVIvtvtX.js";import"./vendor-icons.CfuAtMH4.js";import"./CatalogTaxonomyCore.CwrDakpU.js";import"./VipCore.bwvQ8PCO.js";const Z=`/* skull-style-rev:timeline:mxjzom83 */
.sk-branchmap__stats {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: 10px;\r
}\r
\r
@media (min-width: 900px) {\r
  .sk-branchmap__stats { grid-template-columns: repeat(4, minmax(0, 1fr)); }\r
}\r
\r
.sk-branchmap__stat {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 3px;\r
  min-width: 0;\r
  padding: 14px 16px;\r
  border: 1px solid var(--sk-ds-line);\r
  border-radius: var(--sk-r-lg, 12px);\r
  background: var(--sk-ds-surface-2);\r
}\r
\r
html.dark .sk-branchmap__stat { background: var(--sk-ds-surface-3); }\r
\r
.sk-branchmap__stat strong {\r
  font-size: var(--sk-text-xl, 20px);\r
  font-weight: 800;\r
  line-height: 1.1;\r
  color: var(--sk-ds-accent);\r
  font-variant-numeric: tabular-nums;\r
  letter-spacing: -0.01em;\r
}\r
\r
.sk-branchmap__stat span {\r
  font-size: var(--sk-text-xs, 12px);\r
  line-height: 1.35;\r
  color: var(--sk-ds-t3);\r
}\r
\r
.sk-branchmap {\r
  position: relative;\r
  margin: 10px 0 0 10px;\r
  padding-left: 30px;\r
  border-left: 2px solid var(--sk-ds-line);\r
}\r
\r
.sk-branchmap__galho {\r
  position: relative;\r
  padding: 26px 0 10px;\r
}\r
\r
.sk-branchmap__no {\r
  position: absolute;\r
  top: 32px;\r
  left: -39px;\r
  width: 16px;\r
  height: 16px;\r
  border-radius: 50%;\r
  box-sizing: border-box;\r
  border: 2px solid var(--sk-ds-accent);\r
  background: var(--sk-ds-accent-soft);\r
  box-shadow: 0 0 0 4px var(--sk-ds-surface);\r
}\r
\r
.sk-branchmap__no::after {\r
  content: '';\r
  position: absolute;\r
  top: 50%;\r
  left: 100%;\r
  width: 23px;\r
  height: 2px;\r
  margin-top: -1px;\r
  background: var(--sk-ds-line);\r
}\r
\r
.sk-branchmap__galho--linha .sk-branchmap__no {\r
  border-color: var(--sk-ds-premium);\r
  background: var(--sk-ds-premium-soft);\r
}\r
\r
.sk-branchmap__galho--marco .sk-branchmap__no {\r
  border-style: dashed;\r
  border-color: var(--sk-ds-premium);\r
  background: transparent;\r
}\r
\r
.sk-branchmap__cabeca {\r
  max-width: 62ch;\r
}\r
\r
.sk-branchmap__titulo {\r
  margin: 2px 0 8px;\r
  font-size: var(--sk-text-xl, 20px);\r
  font-weight: 800;\r
  letter-spacing: -0.01em;\r
  color: var(--sk-ds-t1);\r
}\r
\r
.sk-branchmap__relato {\r
  margin: 0;\r
  font-size: var(--sk-text-md, 15px);\r
  line-height: 1.65;\r
  color: var(--sk-ds-t2);\r
}\r
\r
.sk-branchmap__marco {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 8px;\r
  margin: 12px 0 0;\r
  padding: 10px 14px;\r
  border-left: 2px solid var(--sk-ds-accent-line);\r
  border-radius: 0 var(--sk-r-md, 8px) var(--sk-r-md, 8px) 0;\r
  background: var(--sk-ds-surface-2);\r
  font-size: var(--sk-text-sm, 13px);\r
  line-height: 1.55;\r
  color: var(--sk-ds-t2);\r
}\r
\r
.sk-branchmap__galho--marco .sk-branchmap__marco {\r
  border-left-color: var(--sk-ds-premium-line);\r
}\r
\r
.sk-branchmap__marco svg,\r
.sk-branchmap__marco i {\r
  margin-top: 3px;\r
  flex: 0 0 auto;\r
  color: var(--sk-ds-accent);\r
}\r
\r
.sk-branchmap__planilha {\r
  margin-top: 16px;\r
  border: 1px solid var(--sk-ds-line);\r
  border-radius: var(--sk-r-lg, 12px);\r
  background: var(--sk-ds-surface-2);\r
  overflow: hidden;\r
}\r
\r
html.dark .sk-branchmap__planilha { background: var(--sk-ds-surface-3); }\r
\r
.sk-branchmap__cabecalho,\r
.sk-branchmap__linha {\r
  display: grid;\r
  grid-template-columns: 128px minmax(0, 1fr) 170px 132px;\r
  width: 100%;\r
  text-align: left;\r
}\r
\r
.sk-branchmap__cabecalho .sk-branchmap__cel {\r
  padding-top: 10px;\r
  padding-bottom: 10px;\r
  font-size: var(--sk-text-2xs, 11px);\r
  font-weight: 800;\r
  letter-spacing: 0.1em;\r
  text-transform: uppercase;\r
  color: var(--sk-ds-t3);\r
}\r
\r
.sk-branchmap__linha {\r
  margin: 0;\r
  padding: 0;\r
  border: 0;\r
  border-top: 1px solid var(--sk-ds-line);\r
  background: transparent;\r
  font: inherit;\r
  color: inherit;\r
\r
  align-items: start;\r
  min-height: var(--sk-control-h-md, 40px);\r
}\r
\r
button.sk-branchmap__linha {\r
  cursor: pointer;\r
  transition: background-color var(--sk-t-base), box-shadow var(--sk-t-base);\r
}\r
\r
button.sk-branchmap__linha:hover,\r
button.sk-branchmap__linha.mobile-focused {\r
  background: var(--sk-ds-accent-soft);\r
}\r
\r
button.sk-branchmap__linha:focus-visible {\r
  outline: 2px solid var(--sk-ds-accent);\r
  outline-offset: -2px;\r
}\r
\r
.sk-branchmap__cel {\r
  min-width: 0;\r
  padding: 14px;\r
  font-size: var(--sk-text-sm, 13px);\r
  line-height: 1.5;\r
  color: var(--sk-ds-t2);\r
}\r
\r
.sk-branchmap__cel--data {\r
  padding-top: 16px;\r
  font-variant-numeric: tabular-nums;\r
  color: var(--sk-ds-t2);\r
}\r
\r
.sk-branchmap__cel--nome strong {\r
  display: block;\r
  font-size: var(--sk-text-md, 15px);\r
  font-weight: 700;\r
  color: var(--sk-ds-t1);\r
}\r
\r
.sk-branchmap__historia {\r
  display: block;\r
  margin-top: 4px;\r
  max-width: 56ch;\r
  font-size: var(--sk-text-xs, 12px);\r
  line-height: 1.55;\r
  color: var(--sk-ds-t2);\r
}\r
\r
.sk-branchmap__cel--edicao {\r
  font-weight: 600;\r
}\r
\r
.sk-branchmap__cel--acao {\r
  display: inline-flex;\r
  align-items: center;\r
  align-self: center;\r
  justify-content: flex-end;\r
  gap: 6px;\r
  font-size: var(--sk-text-xs, 12px);\r
  font-weight: 800;\r
  letter-spacing: 0.04em;\r
  text-transform: uppercase;\r
  color: var(--sk-ds-accent);\r
  white-space: nowrap;\r
}\r
\r
.sk-branchmap__cel--build {\r
  color: var(--sk-ds-t1);\r
  font-variant-numeric: tabular-nums;\r
  text-transform: none;\r
  letter-spacing: 0;\r
  font-weight: 700;\r
}\r
\r
.sk-branchmap__linha--marco {\r
  border-top: 1px dashed var(--sk-ds-premium-line);\r
}\r
\r
.sk-branchmap__nota-marco {\r
  margin: 0;\r
  padding: 10px 14px;\r
  border-top: 1px dashed var(--sk-ds-premium-line);\r
  background: var(--sk-ds-premium-soft);\r
  font-size: var(--sk-text-xs, 12px);\r
  line-height: 1.5;\r
  color: var(--sk-ds-t2);\r
}\r
\r
.sk-branchmap__fim {\r
  position: relative;\r
  margin: 0;\r
  padding: 22px 0 4px;\r
  max-width: 62ch;\r
  font-size: var(--sk-text-sm, 13px);\r
  line-height: 1.6;\r
  color: var(--sk-ds-t2);\r
}\r
\r
.sk-branchmap__no--fim {\r
  top: 28px;\r
  left: -36px;\r
  width: 10px;\r
  height: 10px;\r
  border: 0;\r
  background: var(--sk-ds-line-strong);\r
  box-shadow: none;\r
}\r
\r
.sk-branchmap__no--fim::after { content: none; }\r
\r
@media (prefers-reduced-motion: reduce) {\r
  button.sk-branchmap__linha { transition: none; }\r
}\r
\r
@media (max-width: 899px) {\r
  .sk-branchmap {\r
    margin-left: 4px;\r
    padding-left: 20px;\r
  }\r
\r
  .sk-branchmap__no { left: -29px; }\r
  .sk-branchmap__no::after { width: 13px; }\r
  .sk-branchmap__no--fim { left: -26px; }\r
\r
  .sk-branchmap__cabecalho { display: none; }\r
\r
  .sk-branchmap__linha {\r
    display: flex;\r
    flex-direction: column;\r
    align-items: stretch;\r
    gap: 4px;\r
    padding: 14px;\r
  }\r
\r
  .sk-branchmap__cel { padding: 0; }\r
\r
  .sk-branchmap__cel--data { font-size: var(--sk-text-xs, 12px); }\r
\r
  .sk-branchmap__cel--edicao { margin-top: 4px; }\r
\r
  .sk-branchmap__cel--acao {\r
    align-self: flex-start;\r
    justify-content: flex-start;\r
  }\r
}`,rr=F.lazy(()=>I(()=>import("./ProductDetailPage.Cd4QOjUS.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29]),import.meta.url).then(s=>({default:s.ProductDetailPage}))),ar=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],j=s=>{if(!s)return"sem data";const l=new Date(s);return`${String(l.getDate()).padStart(2,"0")} ${ar[l.getMonth()]} ${l.getFullYear()}`},nr=e.memo(({products:s,user:l,cart:N=[],onAddToCart:w,onAddBundle:y,onOpenGallery:S,systemOptimizations:z,systemFeatures:T,showNotify:C,renderCatalogProductCard:E,onNavigateStore:P})=>{O("timeline",Z);const[d,m]=e.useState(null),b=e.useRef(0),o=e.useMemo(()=>J(s),[s]),t=e.useMemo(()=>K(o),[o]),_=e.useMemo(()=>Q(o),[o]),u=e.useRef(null);H(u,`mapa:${s.length}:${d??""}`);const c=e.useMemo(()=>{if(!d)return null;const a=o.find(n=>n.kind==="produto"&&n.modelName===d);return a&&a.kind==="produto"?{modelName:a.modelName,products:a.modelProducts}:null},[d,o]),M=e.useCallback(a=>{const n=document.querySelector('[data-main-scroll-container="true"]');b.current=window.innerWidth>=1024&&n?n.scrollTop:Math.max(window.scrollY||document.documentElement.scrollTop||0,document.body?.scrollTop||0,n?.scrollTop||0),m(a)},[]),D=e.useCallback(()=>{const a=b.current;m(null),requestAnimationFrame(()=>requestAnimationFrame(()=>{const n=document.querySelector('[data-main-scroll-container="true"]');window.innerWidth>=1024&&n?n.scrollTo({top:a,behavior:"auto"}):(window.scrollTo({top:a,behavior:"auto"}),n&&(n.scrollTop=a))}))},[]),R=a=>a.edicao||a.baseWindows||a.categoria||"",q=(a,n)=>r.jsxs("button",{type:"button",className:"sk-branchmap__linha no-tap-highlight","data-mobile-focusable":"true","data-mobile-focused":"false",onClick:()=>M(a.modelName),children:[r.jsx("span",{className:"sk-branchmap__cel sk-branchmap__cel--data",children:r.jsx("time",{dateTime:a.dataInsercao?new Date(a.dataInsercao).toISOString():void 0,children:j(a.dataInsercao)})}),r.jsxs("span",{className:"sk-branchmap__cel sk-branchmap__cel--nome",children:[r.jsx("strong",{children:a.product.nome}),r.jsx("span",{className:"sk-branchmap__historia",children:n})]}),r.jsx("span",{className:"sk-branchmap__cel sk-branchmap__cel--edicao",children:R(a.product)}),r.jsxs("span",{className:"sk-branchmap__cel sk-branchmap__cel--acao","aria-hidden":!0,children:["Ver detalhes",r.jsx(i,{className:"fas fa-arrow-right","aria-hidden":!0})]})]},a.product.code),A=(a,n)=>r.jsxs("div",{className:"sk-branchmap__linha sk-branchmap__linha--marco",children:[r.jsx("span",{className:"sk-branchmap__cel sk-branchmap__cel--data",children:r.jsx("time",{dateTime:new Date(a.dataInsercao).toISOString(),children:j(a.dataInsercao)})}),r.jsxs("span",{className:"sk-branchmap__cel sk-branchmap__cel--nome",children:[r.jsx("strong",{children:a.milestone.nome}),r.jsx("span",{className:"sk-branchmap__historia",children:n})]}),r.jsx("span",{className:"sk-branchmap__cel sk-branchmap__cel--edicao",children:a.milestone.edicao}),r.jsx("span",{className:"sk-branchmap__cel sk-branchmap__cel--acao sk-branchmap__cel--build",children:a.milestone.build})]},a.milestone.id),L=a=>{const{chapter:n}=a,x=n.tipo==="linha"?"Linha permanente":n.tipo==="marco"?"Período":"Geração",k=X(a),p=n.tipo==="marco";return r.jsxs("article",{className:`sk-branchmap__galho sk-branchmap__galho--${n.tipo}`,"aria-label":String(x)+": "+String(n.titulo),children:[r.jsx("span",{className:"sk-branchmap__no","aria-hidden":!0}),r.jsxs("header",{className:"sk-branchmap__cabeca",children:[r.jsx("span",{className:`sk-eyebrow ${n.tipo==="geracao"?"sk-eyebrow--accent":"sk-eyebrow--premium"}`,children:x}),r.jsx("h3",{className:"sk-branchmap__titulo",children:n.titulo}),r.jsx("p",{className:"sk-branchmap__relato",children:n.relato}),n.marco&&r.jsxs("p",{className:"sk-branchmap__marco",children:[r.jsx(i,{className:"fas fa-flag-checkered","aria-hidden":!0}),r.jsx("span",{children:n.tipo==="marco"?n.marco:r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:"Estreou aqui:"})," ",n.marco]})})]})]}),r.jsxs("div",{className:"sk-branchmap__planilha","aria-label":"Edições de "+String(n.titulo),children:[r.jsxs("div",{className:"sk-branchmap__cabecalho","aria-hidden":!0,children:[r.jsx("span",{className:"sk-branchmap__cel sk-branchmap__cel--data",children:"Data"}),r.jsx("span",{className:"sk-branchmap__cel sk-branchmap__cel--nome",children:p?"Publicação":"Produto"}),r.jsx("span",{className:"sk-branchmap__cel sk-branchmap__cel--edicao",children:"Edição"}),r.jsx("span",{className:"sk-branchmap__cel sk-branchmap__cel--acao",children:p?"Build":""})]}),a.entries.map((h,g)=>h.kind==="produto"?q(h,k[g]):A(h,k[g])),p&&r.jsx("p",{className:"sk-branchmap__nota-marco",children:"Distribuição aberta: estas edições não integram o catálogo."})]})]},n.id)};return r.jsxs(r.Fragment,{children:[c&&r.jsx(f,{className:"store-interface",children:r.jsx(B,{children:r.jsx(rr,{modelName:c.modelName,products:c.products,catalogProducts:s,renderProductCard:E,globalSpecs:z,onOpenGallery:S,extraFeatures:T,onAddBundle:y,cart:N,user:l,showNotify:C,categoryName:v,returnLabel:"Voltar para Linha do Tempo",returnContext:v,onClose:D,onAddToCart:w,onOpenRelated:a=>m(a)},c.modelName)})}),r.jsx("div",{hidden:!!c,"aria-hidden":!!c||void 0,children:r.jsxs(f,{className:"store-interface",children:[r.jsx($,{badge:r.jsx(V,{tone:"neutral",icon:r.jsx(i,{className:"fas fa-clock-rotate-left"}),children:"Linha do tempo"}),title:"A evolução",accent:"Skull Legion",sub:"Cada publicação na ordem em que aconteceu, do mais recente ao primeiro — "+String(t.anos.length)+" anos de trabalho contínuo desde "+String(t.primeiroAno??"")+". Toda edição em catálogo desta página está à venda, pelo mesmo preço, com download e suporte."}),r.jsxs(G,{framed:!0,title:"Um percurso, não um lote de produtos",icon:r.jsx(i,{className:"fas fa-landmark"}),sub:"Uma geração resolveu um problema e a seguinte partiu dali. Esta página mostra esse percurso — com data, base e build de cada publicação.",divided:!0,stack:!0,children:[r.jsxs("div",{className:"sk-branchmap__stats",children:[r.jsxs("div",{className:"sk-branchmap__stat",children:[r.jsx("strong",{children:t.publicacoes}),r.jsx("span",{children:"publicações registradas"})]}),r.jsxs("div",{className:"sk-branchmap__stat",children:[r.jsx("strong",{children:t.capitulos}),r.jsx("span",{children:"gerações e linhas"})]}),r.jsxs("div",{className:"sk-branchmap__stat",children:[r.jsx("strong",{children:t.anos.length}),r.jsx("span",{children:"anos de publicação contínua"})]}),r.jsxs("div",{className:"sk-branchmap__stat",children:[r.jsx("strong",{children:t.emCatalogo}),r.jsx("span",{children:"edições à venda hoje"})]})]}),r.jsxs(W,{tone:"info",icon:r.jsx(i,{className:"fas fa-circle-info"}),children:["Cada galho do mapa é uma ",r.jsx("strong",{children:"geração"})," ","ou uma"," ",r.jsx("strong",{children:"linha"})," da plataforma, com a sua história contada no topo. Toque numa linha da planilha para abrir os detalhes daquela edição. Os ",r.jsx("strong",{children:"marcos de publicação"})," são de um período de distribuição aberta e não integram o catálogo: estão aqui como registro de trajetória."]}),r.jsx(Y,{variant:"secondary",size:"sm",icon:r.jsx(i,{className:"fas fa-arrow-left"}),onClick:P,children:"Ver o catálogo completo"})]}),_.length===0?r.jsx(U,{icon:"fa-clock-rotate-left",title:"O mapa está sendo montado",description:"As publicações aparecem aqui assim que o catálogo terminar de sincronizar."}):r.jsxs("section",{ref:u,className:"sk-branchmap","aria-label":"Mapa da evolução das publicações",children:[_.map(L),r.jsxs("p",{className:"sk-branchmap__fim",children:[r.jsx("span",{className:"sk-branchmap__no sk-branchmap__no--fim","aria-hidden":!0}),r.jsx("span",{children:"Registro em curadoria: constam as publicações com data e build verificáveis. Outras edições circularam no período de distribuição aberta e permanecem fora do catálogo."})]})]})]})})]})});nr.displayName="LegacyArchiveTab";export{nr as LegacyArchiveTab};
