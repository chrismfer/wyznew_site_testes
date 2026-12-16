const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./AuthService.But-bMPe.js","./catalogBoot.KR_NLrjR.js","./ethicalHackerShield.DtunV1P1.js","./index.DYPNt2P_.js","./vendor-react.Bxpvzt8v.js","./PublicGasCatalog.DokPnHj3.js","./VipCore.B6CfFjZ3.js","./CatalogTaxonomyCore.Cq-rjMRT.js","./imageConfig.XX4sFIO2.js","./mockBackend.prod-stub.Bz344fPz.js","./PaymentGatewayClient.BvISiQ3m.js","./CacheSystem.BlYiR7ei.js"])))=>i.map(i=>d[i]);
import{r as c,j as s}from"./vendor-react.Bxpvzt8v.js";import{u as J}from"./index.Duv19g9w.js";import{bH as W,X as Q,aa as Z,R as ee,C as te,aY as ne}from"./vendor-icons.CvEvf9UJ.js";import{_ as O}from"./catalogBoot.KR_NLrjR.js";import{e as U}from"./PlatformCore.DX1yfujw.js";const K=`/* skull-style-rev:support:mxpoyrko */
.store-support {
  max-width: 800px;
  color: var(--sk-ds-t1);
  gap: 16px;
  padding: 20px 0 8px;
  display: grid;
}

.store-support__description,.store-support__hint {
  color: var(--sk-ds-t2);
  line-height: 1.6;
  font-size: var(--sk-text-sm);
  margin: 0;
}

.store-support__hint {
  font-size: var(--sk-text-xs);
}

.store-support label {
  font-size: var(--sk-text-sm);
  gap: 8px;
  display: grid;
}

.store-support input:not([type=file]),.store-support textarea {
  border: 1px solid var(--sk-ds-line);
  border-radius: var(--sk-r-md);
  background: var(--sk-ds-inset);
  width: 100%;
  color: var(--sk-ds-t1);
  min-width: 0;
  font: inherit;
  padding: 12px;
}

.store-support textarea {
  resize: vertical;
  min-height: 130px;
}

.store-support input:focus-visible,.store-support textarea:focus-visible {
  outline: 2px solid var(--sk-ds-accent);
  outline-offset: 2px;
}

.store-support .store-support__upload {
  cursor: pointer;
  border: 1px solid var(--sk-ds-line);
  border-radius: var(--sk-r-sm,6px);
  justify-self: start;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  display: inline-flex;
}

.store-support__upload:focus-within {
  outline: 2px solid var(--sk-ds-accent);
  outline-offset: 2px;
}

.store-support__files {
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
}

.store-support__files li {
  border: 1px solid var(--sk-ds-line);
  border-radius: var(--sk-r-md);
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px;
  display: flex;
}

.store-support__files span {
  overflow-wrap: anywhere;
  min-width: 0;
  font-size: var(--sk-text-sm);
}

.store-support__files button {
  color: var(--sk-ds-t2);
  border-radius: var(--sk-r-sm,6px);
  cursor: pointer;
  background: 0 0;
  border: 0;
  flex-shrink: 0;
  padding: 6px;
}

.store-support__error {
  color: var(--sk-ds-danger);
  overflow-wrap: anywhere;
  font-size: var(--sk-text-sm);
  margin: 0;
}

.store-support__success {
  color: var(--sk-ds-accent);
  overflow-wrap: anywhere;
  font-size: var(--sk-text-sm);
  margin: 0;
}

.store-support>button {
  border-radius: var(--sk-r-sm,6px);
  justify-self: start;
  gap: 8px;
}

@media (max-width:600px) {
  .store-support>button {
    width: 100%;
  }
}

.store-support-tracker {
  border-top: 1px solid var(--sk-ds-line);
  width: 100%;
  max-width: 800px;
  color: var(--sk-ds-t1);
  gap: 12px;
  padding: 18px 0 8px;
  display: grid;
}

.store-support-tracker__head {
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  display: flex;
}

.store-support-tracker__title-wrap {
  gap: 3px;
  min-width: 0;
  display: grid;
}

.store-support-tracker__title {
  font-size: var(--sk-text-sm);
  color: var(--sk-ds-t1);
  align-items: center;
  gap: 8px;
  margin: 0;
  font-weight: 700;
  display: inline-flex;
}

.store-support-tracker__subtitle {
  font-size: var(--sk-text-xs);
  color: var(--sk-ds-t2);
  margin: 0;
  line-height: 1.5;
}

.store-support-tracker__clock {
  color: var(--sk-ds-t3,var(--sk-ds-t2));
  font-variant-numeric: tabular-nums;
}

.store-support-tracker__refresh {
  border: 1px solid var(--sk-ds-line);
  border-radius: var(--sk-r-sm,6px);
  background: var(--sk-ds-surface-2);
  color: var(--sk-ds-t2);
  font: 600 12px/1.2 var(--sk-font-heading);
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: border-color var(--sk-t-fast),color var(--sk-t-fast),opacity var(--sk-t-fast);
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  display: inline-flex;
}

.store-support-tracker__refresh:hover:not(:disabled) {
  border-color: var(--sk-ds-accent);
  color: var(--sk-ds-accent);
}

.store-support-tracker__refresh:disabled {
  opacity: .58;
  cursor: not-allowed;
}

.store-support-tracker__refresh[aria-busy=true] {
  cursor: wait;
}

.store-support-tracker__count {
  border-radius: 4px;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  height: 18px;
  padding: 0 6px;
  display: inline-flex;
  background: color-mix(in srgb,var(--sk-ds-accent) 14%,transparent);
  color: var(--sk-ds-accent);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  font-weight: 700;
}

.store-support-tracker__notice {
  border-radius: var(--sk-r-sm,6px);
  border: 1px solid var(--sk-ds-line);
  background: var(--sk-ds-inset);
  color: var(--sk-ds-t2);
  font-size: var(--sk-text-xs);
  margin: 0;
  padding: 10px 12px;
}

.store-support-tracker__empty {
  font-size: var(--sk-text-xs);
  color: var(--sk-ds-t2);
  margin: 4px 0 0;
}

.store-support-tracker__list {
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
}

.store-support-ticket {
  border: 1px solid var(--sk-ds-line);
  border-radius: var(--sk-r-md);
  background: var(--sk-ds-inset);
  overflow: hidden;
}

.store-support-ticket__trigger {
  border-radius: var(--sk-r-sm,6px);
  width: 100%;
  color: inherit;
  text-align: left;
  cursor: pointer;
  background: 0 0;
  border: 0;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  display: flex;
}

.store-support-ticket__trigger:hover {
  background: color-mix(in srgb,var(--sk-ds-accent) 5%,transparent);
}

.store-support-ticket__main {
  gap: 4px;
  min-width: 0;
  display: grid;
}

.store-support-ticket__subject {
  color: var(--sk-ds-t1);
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 700;
}

.store-support-ticket__meta {
  color: var(--sk-ds-t2);
  font-variant-numeric: tabular-nums;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  display: flex;
}

.store-support-ticket__right {
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  display: inline-flex;
}

.store-support-ticket__chevron {
  color: var(--sk-ds-t2);
  transition: transform .16s;
}

.store-support-ticket__chevron.is-open {
  transform: rotate(180deg);
}

.store-support-ticket__detail {
  border-top: 1px solid var(--sk-ds-line);
  background: var(--sk-ds-surface);
  gap: 10px;
  padding: 12px 14px 14px;
  display: grid;
}

.store-support-ticket__body {
  color: var(--sk-ds-t1);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
}

.store-support-ticket__attachments {
  color: var(--sk-ds-t2);
  overflow-wrap: anywhere;
  align-items: center;
  gap: 6px;
  margin: 0;
  font-size: 11.5px;
  display: inline-flex;
}

.store-support-ticket__reply-note {
  color: var(--sk-ds-t2);
  align-items: center;
  gap: 6px;
  margin: 0;
  font-size: 11.5px;
  display: inline-flex;
}

@media (max-width:600px) {
  .store-support-ticket__trigger {
    align-items: flex-start;
    gap: 8px;
  }
}`,X={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",pdf:"application/pdf",txt:"text/plain",log:"text/plain"},se=".png,.jpg,.jpeg,.webp,.pdf,.txt,.log",H=3e4,L=12,G=new Map,q=new Map,I=new Map,$=new Map,F=new Map,z=new Map,C=new Map,R=new Map,T=new Map,oe=6e4;function re(e){const t=new Date(e);if(Number.isNaN(t.getTime()))return"";const n=o=>String(o).padStart(2,"0");return`${n(t.getDate())}/${n(t.getMonth()+1)}/${t.getFullYear()} ${n(t.getHours())}:${n(t.getMinutes())}`}function B(e){return e.length>3?"Anexe no máximo 3 arquivos.":e.reduce((t,n)=>t+n.size,0)>5*1024*1024?"Os anexos devem somar no máximo 5 MB.":e.some(t=>!t.size||t.name.length>120||!X[t.name.split(".").pop()?.toLowerCase()||""]||/[\x00-\x1f\x7f/\\]/.test(t.name))?"Use arquivos PNG, JPG, WebP, PDF, TXT ou LOG, com conteúdo e nome de até 120 caracteres.":null}function Y(e){return!e.titulo?.trim()||e.titulo.trim().length>120||/[\r\n\x00-\x1f\x7f]/.test(e.titulo)?"Informe um título de até 120 caracteres, em uma única linha.":e.mensagem.trim().length<10||e.mensagem.trim().length>5e3?"Escreva sua mensagem com 10 a 5.000 caracteres.":null}async function ae(e){const t=B(e);if(t)throw new Error(t);return Promise.all(e.map(n=>new Promise((o,m)=>{const a=new FileReader;a.onerror=()=>m(new Error("Não foi possível ler o arquivo. Selecione-o novamente.")),a.onload=()=>o({nome:n.name,tipo:X[n.name.split(".").pop().toLowerCase()],base64:String(a.result).split(",")[1]||""}),a.readAsDataURL(n)})))}const y={getDraft(e){const t=String(e||"").trim().toLowerCase(),n=t?$.get(t):void 0;return n?{titulo:n.titulo,mensagem:n.mensagem}:{titulo:"",mensagem:""}},saveDraft(e,t){const n=String(e||"").trim().toLowerCase();n&&(t.titulo||t.mensagem?$.set(n,{titulo:t.titulo,mensagem:t.mensagem}):$.delete(n))},clearDraft(e){const t=String(e||"").trim().toLowerCase();t&&$.delete(t)},async send(e,t){if(!t?.email)return{sucesso:!1,motivo:"nao_autenticado"};if(Y(e))return{sucesso:!1,motivo:"dados_invalidos"};if(U.isMockMode){const m=t.email.trim().toLowerCase(),a=t.uid||m,f=Date.now();for(const[_,E]of q)f-E.at>=7*864e5&&q.delete(_);const r=JSON.stringify(e),p=q.get(e.requestId);if(p)return p.owner===a&&p.fingerprint===r?p.result:{sucesso:!1,motivo:"conflito"};const u=(G.get(a)||[]).filter(_=>f-_<864e5);if(u.length>=2)return{sucesso:!1,motivo:"limite"};if(u.length&&f-u[u.length-1]<6e4)return{sucesso:!1,motivo:"intervalo"};const x="MOCK-"+(e.requestId.length>8?e.requestId.slice(0,8).toUpperCase():e.requestId.toUpperCase()),h=new Date(f).toISOString(),l={protocolo:x,de:t.email,para:"suporte@skulllegion.com",assunto:e.titulo,mensagem:e.mensagem,anexos:e.anexos.map(_=>({nome:_.nome})),dataEnvio:h},v={protocolo:x,dataCriacao:h,dataCriacaoFormatada:re(h),assunto:e.titulo,mensagem:e.mensagem,anexos:e.anexos.map(_=>_.nome)},k=I.get(m)||[];I.set(m,[v,...k]);try{const _=typeof localStorage<"u"?JSON.parse(localStorage.getItem("skull_mock_emails_sent")||"[]"):[];_.push(l),typeof localStorage<"u"&&localStorage.setItem("skull_mock_emails_sent",JSON.stringify(_.slice(-50)))}catch{}console.info("[MOCK EMAIL ENVIADO]",l);const w={sucesso:!0,simulado:!0,protocolo:x,chamado:v};return G.set(a,[...u,f]),q.set(e.requestId,{owner:a,fingerprint:r,result:w,at:f}),w}const o=await(await O(async()=>{const{AuthService:m}=await import("./AuthService.But-bMPe.js").then(a=>a.a);return{AuthService:m}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11]),import.meta.url)).AuthService.getSupportIdentityToken(t.email);return o?(await O(async()=>{const{PaymentGatewayClient:m}=await import("./PaymentGatewayClient.BvISiQ3m.js");return{PaymentGatewayClient:m}},__vite__mapDeps([10,1,3,4,5,6,7,8]),import.meta.url)).PaymentGatewayClient.enviarSuporte(e,o):{sucesso:!1,motivo:"nao_autenticado"}},getRefreshCooldownRemaining(e){const t=String(e||"").trim().toLowerCase();if(!t)return 0;const n=Date.now(),o=z.get(t)||0,m=o>n?Math.ceil((o-n)/1e3):0,a=(C.get(t)||[]).filter(r=>n-r<36e5);a.length!==(C.get(t)||[]).length&&C.set(t,a);let f=0;if(a.length>=L){const r=a[0]+36e5;f=r>n?Math.ceil((r-n)/1e3):0}return Math.max(m,f)},clearRefreshCooldown(e){if(!e){z.clear(),C.clear(),R.clear(),T.clear();return}const t=String(e).trim().toLowerCase();z.delete(t),C.delete(t),R.delete(t),T.delete(t)},registerTicketInSnapshot(e,t){const n=String(e||"").trim().toLowerCase();if(!n||!t?.protocolo)return;const o=R.get(n);if(!o)return;const m=o.envios.some(a=>a.protocolo===t.protocolo)?o.envios:[t,...o.envios];R.set(n,{...o,envios:m,total:m.length}),T.set(n,Date.now())},async listTickets(e,t={}){if(!e?.email)return{sucesso:!1,envios:[],total:0,motivo:"nao_autenticado"};const n=e.email.trim().toLowerCase(),o=t.forcarSync===!0;if(o){const r=Date.now(),p=(C.get(n)||[]).filter(k=>r-k<36e5),u=z.get(n)||0,x=u>r?Math.ceil((u-r)/1e3):0,h=p.length>=L?p[0]+36e5:0,l=h>r?Math.ceil((h-r)/1e3):0,v=Math.max(x,l);if(v>0){const k=R.get(n);if(k)return{...k,cooldownAtivo:!0,tentarEmSegundos:v,limiteHoraAtingido:l>0,atualizadoAgora:!1};if(U.isMockMode){const w=I.get(n)||[];return{sucesso:!0,envios:w,total:w.length,atualizadoEm:new Date().toISOString(),cooldownAtivo:!0,tentarEmSegundos:v,limiteHoraAtingido:l>0,atualizadoAgora:!1}}}}if(U.isMockMode){const r=I.get(n)||[],p=Date.now();let u=y.getRefreshCooldownRemaining(n);if(o){const h=(C.get(n)||[]).filter(l=>p-l<36e5);h.push(p),C.set(n,h.slice(-L)),z.set(n,p+H),u=Math.ceil(H/1e3)}const x={sucesso:!0,envios:r,total:r.length,atualizadoEm:new Date(p).toISOString(),cooldownAtivo:!1,tentarEmSegundos:u,limiteHoraAtingido:!1,atualizadoAgora:o};return R.set(n,x),x}if(!o){const r=R.get(n),p=T.get(n)||0;if(r&&r.sucesso&&Date.now()-p<oe)return{...r,tentarEmSegundos:y.getRefreshCooldownRemaining(n),atualizadoAgora:!1}}const m=`${n}:${o?"1":"0"}`,a=F.get(m);if(a)return a;const f=(async()=>{const r=await(await O(async()=>{const{AuthService:u}=await import("./AuthService.But-bMPe.js").then(x=>x.a);return{AuthService:u}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11]),import.meta.url)).AuthService.getSupportIdentityToken(n);if(!r)return{sucesso:!1,envios:[],total:0,motivo:"nao_autenticado"};const p=await(await O(async()=>{const{PaymentGatewayClient:u}=await import("./PaymentGatewayClient.BvISiQ3m.js");return{PaymentGatewayClient:u}},__vite__mapDeps([10,1,3,4,5,6,7,8]),import.meta.url)).PaymentGatewayClient.listarMeusChamadosSuporte(r,o);if(p.sucesso){const u=Date.now();if(o){const x=Math.max(Math.ceil(H/1e3),Number(p.tentarEmSegundos||0));if(z.set(n,u+x*1e3),!p.cooldownAtivo){const h=(C.get(n)||[]).filter(l=>u-l<36e5);h.push(u),C.set(n,h.slice(-L))}p.tentarEmSegundos=x}else Number(p.tentarEmSegundos||0)>0&&z.set(n,u+Number(p.tentarEmSegundos)*1e3);R.set(n,p),T.set(n,u)}return p})().finally(()=>{F.get(m)===f&&F.delete(m)});return F.set(m,f),f}},ie={dados_invalidos:"Confira sua mensagem.",nao_autenticado:"Entre novamente na sua conta para enviar uma mensagem ao suporte.",anexos_invalidos:"Não foi possível aceitar os anexos. Confira o formato, o conteúdo e o limite de 5 MB.",limite:"Você já enviou 2 e-mails em menos de 24 horas. Acompanhe o e-mail da sua conta para receber a resposta da equipe técnica. Novos envios serão liberados após esse período.",intervalo:"Aguarde um minuto entre os envios. A equipe técnica responderá com brevidade pelo e-mail da sua conta.",cota:"O envio está temporariamente indisponível. Seu texto foi mantido; tente novamente mais tarde.",ocupado:"O suporte está recebendo outra solicitação. Tente novamente em instantes.",conflito:"Esta tentativa já possui outro conteúdo. Atualize os dados e tente novamente.",confirmacao_pendente:"Não foi possível confirmar a entrega. Guarde o protocolo abaixo para consultar o suporte. Repetir esta tentativa não envia outra cópia."};function ge({user:e,onTicketSent:t,onInteractionChange:n}){J("support",K);const[o,m]=c.useState(()=>({...y.getDraft(e.email),website:""})),[a,f]=c.useState([]),[r,p]=c.useState(!1),[u,x]=c.useState(!1),[h,l]=c.useState(""),[v,k]=c.useState(null),[w,_]=c.useState(""),E=c.useRef({fingerprint:"",id:""}),M=c.useRef(!1),b=c.useRef(null);c.useEffect(()=>{y.saveDraft(e.email,{titulo:o.titulo,mensagem:o.mensagem})},[o.titulo,o.mensagem,e.email]),c.useEffect(()=>{n?.(u||r||!!(o.titulo.trim()||o.mensagem.trim()||a.length>0))},[u,r,o.titulo,o.mensagem,a.length,n]);const P=(g,S)=>{m(j=>({...j,[g]:S})),k(null),l(""),_("")},A=async g=>{if(g.preventDefault(),M.current)return;const S=Y(o)||B(a);if(S){l(S);return}M.current=!0,p(!0),l(""),k(null),_("");try{const j=await ae(a),d=JSON.stringify({...o,anexos:j});E.current.fingerprint!==d&&(E.current={fingerprint:d,id:crypto.randomUUID()});const i=await y.send({...o,titulo:o.titulo.trim(),mensagem:o.mensagem.trim(),anexos:j,requestId:E.current.id},e);if(!i.sucesso){l(ie[i.motivo||""]||"Não foi possível enviar agora. Seu texto e seus anexos foram mantidos. Tente novamente."),_(i.protocolo||""),["dados_invalidos","anexos_invalidos","limite","intervalo"].includes(i.motivo||"")||console.error("[SUPORTE] O gateway não confirmou o envio:",i.motivo||"indisponivel");return}k({protocolo:i.protocolo||"",simulado:i.simulado===!0,estado:i.estado}),m(N=>({...N,titulo:"",mensagem:""})),f([]),y.clearDraft(e.email),E.current={fingerprint:"",id:""},b.current&&(b.current.value=""),t?.(i.chamado)}catch{console.error("[SUPORTE] Falha de conexão ou leitura ao enviar a mensagem."),l("Não foi possível confirmar o envio. Seu texto e anexos foram mantidos. Tente novamente; a mesma tentativa usa o mesmo protocolo.")}finally{M.current=!1,p(!1)}};return s.jsxs("form",{className:"store-support",onSubmit:A,"aria-label":"Enviar mensagem ao suporte","aria-busy":r,onFocusCapture:()=>x(!0),onBlurCapture:g=>{g.currentTarget.contains(g.relatedTarget)||x(!1)},children:[s.jsx("p",{className:"store-support__description",children:"Nossa equipe técnica responderá com brevidade pelo e-mail da sua conta. Descreva sua dúvida ou problema e informe e anexe tudo o que for necessário para comprová-lo e agilizar a solução."}),s.jsxs("label",{children:["Título",s.jsx("input",{value:o.titulo,onChange:g=>P("titulo",g.target.value),maxLength:120,disabled:r,required:!0,placeholder:"Resuma sua dúvida ou problema"})]}),s.jsxs("label",{children:["Sua mensagem",s.jsx("textarea",{value:o.mensagem,onChange:g=>P("mensagem",g.target.value),minLength:10,maxLength:5e3,rows:5,disabled:r,required:!0,placeholder:"Conte o que aconteceu e como podemos ajudar. Não informe senhas ou dados de cartão."})]}),s.jsxs("p",{className:"store-support__hint",children:[o.mensagem.length,"/5.000 caracteres · Mínimo de 10 caracteres · Até 3 anexos, somando 5 MB. PNG, JPG, WebP, PDF, TXT ou LOG."]}),s.jsxs("label",{className:"sr-only","aria-hidden":"true",children:["Website",s.jsx("input",{name:"website",tabIndex:-1,autoComplete:"off",value:o.website,onChange:g=>P("website",g.target.value)})]}),s.jsxs("label",{className:"store-support__upload",children:[s.jsx(W,{size:16,"aria-hidden":!0}),"Anexar arquivos",s.jsx("input",{className:"sr-only",ref:b,"aria-label":"Anexar arquivos ao suporte",type:"file",accept:se,multiple:!0,disabled:r,onChange:g=>{const S=[...a,...Array.from(g.target.files||[])],j=B(S);j?l(j):(f(S),l(""),k(null)),g.target.value=""}})]}),a.length>0&&s.jsx("ul",{className:"store-support__files",children:a.map((g,S)=>s.jsxs("li",{children:[s.jsxs("span",{children:[g.name," · ",Math.ceil(g.size/1024)," KB"]}),s.jsx("button",{type:"button",disabled:r,"aria-label":`Remover anexo ${g.name}`,onClick:()=>{f(j=>j.filter((d,i)=>i!==S)),l("")},children:s.jsx(Q,{size:16,"aria-hidden":!0})})]},`${g.name}-${S}`))}),h&&s.jsxs("p",{role:"alert",className:"store-support__error",children:[h,w&&s.jsxs("span",{children:[" Protocolo: ",w]})]}),v&&s.jsxs("p",{role:"status",className:"store-support__success",children:[v.simulado?"E-mail enviado com sucesso (Mock)! Nossa equipe técnica responderá diretamente pelo e-mail da sua conta.":v.estado&&v.estado!=="sent"?"Solicitação registrada. O e-mail para a equipe está na fila de envio.":"Mensagem enviada ao suporte. Nossa equipe técnica responderá diretamente pelo e-mail da sua conta.",v.protocolo&&s.jsxs("span",{children:[" Protocolo: ",v.protocolo]})]}),s.jsxs("button",{type:"submit",className:"sk-btn sk-btn--primary",disabled:r,children:[s.jsx(Z,{size:16,"aria-hidden":!0}),r?"Enviando mensagem...":"Enviar mensagem"]})]})}function V(e){return e>=60?`Aguarde ${Math.ceil(e/60)} min`:`Aguarde ${e}s`}function le(e){if(!e)return"";const t=new Date(e);if(Number.isNaN(t.getTime()))return"";const n=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0");return`${n}:${o}`}const ce=c.memo(({user:e,latestTicket:t})=>{J("support",K);const[n,o]=c.useState([]),[m,a]=c.useState(null),[f,r]=c.useState(!1),[p,u]=c.useState(!1),[x,h]=c.useState(""),[l,v]=c.useState(()=>y.getRefreshCooldownRemaining(e?.email||"")),[k,w]=c.useState(!1),[_,E]=c.useState(""),M=c.useRef(!1),b=String(e?.email||"").trim(),P=e?.uid,A=c.useRef(!0);c.useEffect(()=>(A.current=!0,()=>{A.current=!1}),[]),c.useEffect(()=>{v(y.getRefreshCooldownRemaining(b)),w(!1)},[b]),c.useEffect(()=>{if(l<=0){w(!1);return}const d=window.setInterval(()=>{const i=y.getRefreshCooldownRemaining(b);v(N=>{const D=i>0?i:Math.max(0,N-1);return D<=0&&w(!1),D})},1e3);return()=>window.clearInterval(d)},[l>0,b]);const g=c.useCallback(async(d=!1)=>{if(b){if(d){if(M.current)return;const i=y.getRefreshCooldownRemaining(b);if(i>0){v(i);return}M.current=!0}r(!0),h("");try{const i=await y.listTickets({email:b,uid:P},{forcarSync:d});if(!A.current)return;if(!i.sucesso){h("Não foi possível carregar suas solicitações enviadas agora.");return}o(i.envios||[]),u(!0),i.atualizadoEm&&E(le(i.atualizadoEm));const N=Math.max(y.getRefreshCooldownRemaining(b),Number(i.tentarEmSegundos||0));N>0&&v(N),w(i.limiteHoraAtingido===!0)}catch{A.current&&h("Não foi possível consultar o histórico de envios agora.")}finally{A.current&&r(!1),d&&(M.current=!1)}}},[b,P]);c.useEffect(()=>{g(!1)},[g]),c.useEffect(()=>{t?.protocolo&&(y.registerTicketInSnapshot(e.email,t),o(d=>d.some(i=>i.protocolo===t.protocolo)?d:[t,...d]),a(t.protocolo))},[t,e.email]);const S=f||l>0,j=f?"Atualizando...":l>0?V(l):"Atualizar";return s.jsxs("section",{className:"store-support-tracker","aria-label":"Solicitações de suporte enviadas",children:[s.jsxs("header",{className:"store-support-tracker__head",children:[s.jsxs("div",{className:"store-support-tracker__title-wrap",children:[s.jsxs("h4",{className:"store-support-tracker__title",children:["Solicitações enviadas",s.jsx("span",{className:"store-support-tracker__count","aria-label":`${n.length} ${n.length===1?"envio":"envios"}`,children:n.length})]}),s.jsxs("p",{className:"store-support-tracker__subtitle",children:["Acompanhe aqui o registro das mensagens enviadas. As respostas da nossa equipe chegam diretamente no seu e-mail.",_&&s.jsxs("span",{className:"store-support-tracker__clock",children:[" · Verificado às ",_]})]})]}),s.jsxs("button",{type:"button",className:"store-support-tracker__refresh",onClick:()=>void g(!0),disabled:S,"aria-busy":f,"data-cooldown":l>0?"true":"false","aria-label":f?"Atualizando solicitações enviadas":l>0?`${j} para atualizar solicitações enviadas`:"Atualizar solicitações enviadas",children:[s.jsx(ee,{size:14,className:f?"animate-spin":"","aria-hidden":"true"}),s.jsx("span",{children:j})]})]}),k&&l>0&&s.jsxs("p",{className:"store-support-tracker__notice",role:"status",children:["Limite temporário de atualizações atingido para proteger o serviço. Nova atualização disponível em ",V(l).replace("Aguarde ",""),"."]}),x&&s.jsx("p",{className:"store-support__error",role:"alert",children:x}),f&&!p?s.jsx("p",{className:"store-support-tracker__empty",children:"Carregando suas solicitações enviadas..."}):n.length===0?s.jsx("p",{className:"store-support-tracker__empty",children:"Você ainda não enviou solicitações de suporte."}):s.jsx("ul",{className:"store-support-tracker__list",children:n.map(d=>{const i=m===d.protocolo,N=Array.isArray(d.anexos)?d.anexos:[];return s.jsxs("li",{className:"store-support-ticket",children:[s.jsxs("button",{type:"button",className:"store-support-ticket__trigger","aria-expanded":i,onClick:()=>a(D=>D===d.protocolo?null:d.protocolo),children:[s.jsxs("span",{className:"store-support-ticket__main",children:[s.jsx("span",{className:"store-support-ticket__subject",children:d.assunto}),s.jsxs("span",{className:"store-support-ticket__meta",children:[s.jsx("span",{children:d.protocolo}),s.jsx("span",{"aria-hidden":"true",children:"·"}),s.jsx("span",{children:d.dataCriacaoFormatada}),N.length>0&&s.jsxs(s.Fragment,{children:[s.jsx("span",{"aria-hidden":"true",children:"·"}),s.jsxs("span",{children:[N.length," ",N.length===1?"anexo":"anexos"]})]})]})]}),s.jsx("span",{className:"store-support-ticket__right",children:s.jsx(te,{size:15,className:`store-support-ticket__chevron${i?" is-open":""}`,"aria-hidden":"true"})})]}),i&&s.jsxs("div",{className:"store-support-ticket__detail",role:"region","aria-label":`Detalhes do protocolo ${d.protocolo}`,children:[s.jsx("p",{className:"store-support-ticket__body",children:d.mensagem}),N.length>0&&s.jsxs("p",{className:"store-support-ticket__attachments",children:[s.jsx(W,{size:12,"aria-hidden":"true"}),s.jsxs("span",{children:["Anexos: ",N.join(", ")]})]}),s.jsxs("p",{className:"store-support-ticket__reply-note",children:[s.jsx(ne,{size:12,"aria-hidden":"true"}),s.jsx("span",{children:"Nossa equipe responderá diretamente no seu e-mail."})]})]})]},d.protocolo)})})]})});ce.displayName="SupportTicketsTracker";export{ge as S,ce as a};
