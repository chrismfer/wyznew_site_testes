import{r as s,j as e,c as he}from"./vendor-react.Bxpvzt8v.js";import{t as ka,S as Ee,s as aa,i as ja,E as _a}from"./index.DYPNt2P_.js";import{s as ya}from"./sections.DJwdZKPN.js";import{B as v,F as _,i as Y,I as ue,R as Ne,v as wa,N as R,w as Ca,M as sa,x as Na,u as Fe,L as $e,P as le,l as Oe,m as de,n as Sa,k as Aa,r as Te,z as za,D as ve,G as na,H as Pa,J as $a,K as Ma,s as ia,C as oa}from"./index.Duv19g9w.js";import{f as qa}from"./PublicGasCatalog.DokPnHj3.js";import{t as Ra,i as d,x as Da,A as Ea,z as Ta,G as Ia,d as Fa,n as Oa}from"./VipCore.B6CfFjZ3.js";import{U as La}from"./AuthOrchestrator.TOZRmbRZ.js";import{u as Ga}from"./PlatformCore.DX1yfujw.js";import{u as _e,a as je,r as ke,A as pe,M as ta,b as Se}from"./AffiliateOrchestrator.CJF_QDoe.js";import{P as Me}from"./CatalogTaxonomyCore.Cq-rjMRT.js";import"./mockBackend.prod-stub.Bz344fPz.js";import"./catalogBoot.KR_NLrjR.js";import{b as Va,F as Xa,f as Ba}from"./imageConfig.XX4sFIO2.js";import"./AuthService.But-bMPe.js";import"./SettingsService.BD_qT9rt.js";import{WhatsAppInput as Wa}from"./WhatsAppInput.Cpcsakkm.js";import{c as qe,s as Ua,p as Ha}from"./shareLink.BIyq34vc.js";import{M as Ka,C as Ya}from"./Modal.B767-ciR.js";import{x as ge,l as Ja,bI as Le,r as Xe,a as Qa,b3 as Be,k as ma,P as Za,s as es,ah as as,N as ss,aB as ns,S as Ge,a3 as is,Z as Ae,w as ze,bB as os,aP as ts,v as Ie,D as ra,R as rs,ad as ca,z as cs,u as ls,bJ as ds,aF as la,d as ms}from"./vendor-icons.CvEvf9UJ.js";import{R as ps,A as us,X as fs,Y as xs,C as hs,T as gs,a as bs}from"./vendor-charts.CyZNPgGD.js";import"./ethicalHackerShield.DtunV1P1.js";import"./CacheSystem.BlYiR7ei.js";import"./PaymentGatewayClient.BvISiQ3m.js";import"./useOverlayLayer.Dd7T5TcH.js";const pa=`/* skull-style-rev:commissions:mxpoyqwt */
.affiliate-page {
  min-height: 100%;
  padding-bottom: 24px;
  background: var(--sk-ds-page);
  color: var(--sk-ds-t1);
  font-variant-numeric: tabular-nums;
}

.affiliate-page .sk-panel {
  border-radius: var(--sk-r-lg);
  border: 1px solid var(--sk-home-ui-line);
  background: var(--sk-home-ui-surface);
  box-shadow: none;
}

html.dark .affiliate-page .sk-panel {
  border-color: var(--sk-home-ui-line);
  background: var(--sk-home-ui-surface);
}

.affiliate-page .sk-surface {
  border-radius: var(--sk-r-lg);
  border: 1px solid var(--sk-home-ui-line);
  background: var(--sk-ds-surface);
}

.affiliate-page .sk-stat-grid {
  margin-bottom: 0;
}

.affiliate-page .sk-stat {
  border: 1px solid var(--sk-home-ui-line) !important;
  border-radius: var(--sk-r-lg) !important;
  background: var(--sk-home-ui-surface) !important;
  box-shadow: none !important;
}

.aff-user-hero {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.aff-user-hero__main {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: clamp(18px, 2.5vw, 26px);
  border: 1px solid var(--sk-home-ui-line);
  border-radius: var(--sk-r-lg);
  background: var(--sk-home-ui-surface);
}

.aff-user-hero__avatar-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.aff-user-hero__avatar {
  position: relative;
  z-index: 1;
  width: 68px;
  height: 68px;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--sk-ds-surface);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (min-width: 640px) {
  .aff-user-hero__avatar {
    width: 76px;
    height: 76px;
    border-radius: 18px;
  }
}

.aff-user-hero__avatar:hover {
  transform: scale(1.03);
}

.aff-user-hero__check-badge {
  position: absolute;
  right: -4px;
  bottom: -4px;
  z-index: 2;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--sk-ds-accent);
  border: 2px solid var(--sk-home-ui-surface);
  display: flex;
  align-items: center;
  justify-content: center;
}

.aff-user-hero__badge-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.aff-user-hero__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.aff-user-hero__title {
  font-family: var(--sk-font-heading);
  font-size: clamp(1.35rem, 2.3vw, 1.85rem);
  font-weight: 700;
  line-height: 1.2;
  color: var(--sk-home-ui-text);
  margin: 0;
  letter-spacing: -0.02em;
}

.aff-user-hero__desc {
  font-size: var(--sk-text-sm);
  color: var(--sk-home-ui-muted);
  line-height: 1.55;
  max-width: 65ch;
  margin: 0;
}

.aff-benefits {
  margin: 0;
}

.aff-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0;
}

.aff-duo {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
  align-items: stretch;
}

@media (min-width: 900px) {
  .aff-duo {
    grid-template-columns: minmax(300px, 0.95fr) minmax(0, 1.25fr);
  }
}

.aff-summary-stack {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
  min-width: 0;
}

.aff-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 10px 14px;
  border: 1px solid var(--sk-home-ui-line);
  border-radius: var(--sk-r-lg);
  background: var(--sk-home-ui-surface);
}

.aff-metrics-drawer-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin-right: auto;
  min-height: 34px;
  padding: 6px 12px;
  background: var(--sk-ds-surface);
  border: 1px solid var(--sk-home-ui-line);
  border-radius: var(--sk-r-sm, 6px);
  color: var(--sk-home-ui-text);
  font-family: var(--sk-font-heading);
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.aff-metrics-drawer-toggle:hover {
  background: var(--sk-home-ui-raised);
  color: var(--sk-home-ui-accent);
  border-color: color-mix(in srgb, var(--sk-home-ui-accent) 45%, var(--sk-home-ui-line));
}

.aff-metrics-chevron {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  font-size: 0.7rem;
  color: var(--sk-home-ui-accent);
}

.aff-metrics-chevron.is-open {
  transform: rotate(180deg);
}

.aff-metrics-drawer {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.aff-calculator-section {
  display: flex;
  flex-direction: column;
  margin: 0;
}

.aff-projection {
  width: 100%;
}

.aff-terms {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: var(--sk-text-sm);
  line-height: 1.5;
  cursor: pointer;
}

.aff-terms input {
  margin-top: 3px;
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  accent-color: var(--sk-ds-accent);
}

.aff-sim-compact .aff-sim-grid {
  gap: 18px;
  padding: 14px 0;
}

.aff-sim-compact .aff-readout-compact {
  border-top: 1px solid var(--sk-home-ui-line);
  margin-top: 8px;
}

.aff-contacts > summary {
  padding: 14px 0;
  cursor: pointer;
  color: var(--sk-home-ui-text);
  font-size: var(--sk-text-sm);
  font-weight: 600;
}

.aff-contacts > summary:focus-visible {
  outline: 2px solid var(--sk-ds-accent);
  outline-offset: 4px;
}

.affiliate-page .aff-sim-container {
  container-type: inline-size;
  container-name: commission-simulator;
}

@container commission-simulator (min-width: 850px) {
  .aff-sim-root.aff-sim-compact {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    -moz-column-gap: 28px;
         column-gap: 28px;
    align-items: start;
  }
  .aff-sim-compact > .sk-sim-hint { grid-column: 1 / -1; }
  .aff-sim-compact > .aff-sim-grid { grid-column: 1; grid-row: 2; }
  .aff-sim-compact > .aff-readout-compact {
    grid-column: 2;
    grid-row: 2;
    margin-top: 0;
    position: sticky;
    top: 20px;
  }
}

.aff-cart-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.aff-cart-preset-btn {
  padding: 5px 11px;
  border-radius: var(--sk-r-sm, 6px);
  background: var(--sk-ds-surface);
  border: 1px solid var(--sk-home-ui-line);
  color: var(--sk-home-ui-muted);
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.15s ease, opacity 0.15s ease, background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}

.aff-cart-preset-btn:hover {
  background: var(--sk-home-ui-raised);
  color: var(--sk-home-ui-text);
  border-color: color-mix(in srgb, var(--sk-home-ui-accent) 40%, var(--sk-home-ui-line));
}

.aff-cart-preset-btn.is-active {
  background: var(--sk-home-ui-active);
  border-color: color-mix(in srgb, var(--sk-home-ui-accent) 50%, var(--sk-home-ui-line));
  color: var(--sk-home-ui-accent);
}

.aff-faq-section {
  margin-top: 0;
}

.aff-section-title {
  margin: 0;
}

.aff-faq-list {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
}

@media (min-width: 900px) {
  .aff-faq-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }
}

.aff-faq-item {
  border-radius: var(--sk-r-lg);
  overflow: hidden;
  transition: background 0.2s ease, border-color 0.2s ease;
  border: 1px solid var(--sk-home-ui-line);
  background: var(--sk-home-ui-surface);
}

.aff-faq-item.open {
  background: var(--sk-ds-surface);
  border-color: color-mix(in srgb, var(--sk-home-ui-accent) 35%, var(--sk-home-ui-line));
}

.aff-faq-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  text-align: left;
  gap: 12px;
  background: none;
  border: none;
  cursor: pointer;
}

.aff-faq-question {
  font-family: var(--sk-font-heading);
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.4;
  transition: color 0.15s ease;
  color: var(--sk-home-ui-text);
}

.aff-faq-trigger:hover .aff-faq-question {
  color: var(--sk-home-ui-accent);
}

.aff-faq-chevron {
  font-size: 0.75rem;
  transition: transform 0.25s ease;
  color: var(--sk-home-ui-accent);
  flex-shrink: 0;
}

.aff-faq-chevron.open {
  transform: rotate(180deg);
}

.aff-faq-body {
  overflow: hidden;
  transition: max-height 0.25s ease, opacity 0.25s ease;
  max-height: 0;
  opacity: 0;
}

.aff-faq-body.open {
  max-height: 420px;
  opacity: 1;
  border-top: 1px solid var(--sk-home-ui-line);
}

.aff-faq-answer {
  padding: 12px 16px 14px;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--sk-home-ui-muted);
  margin: 0;
}

.aff-code {
  text-align: center;
  -webkit-user-select: all;
     -moz-user-select: all;
          user-select: all;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.aff-code--ghost {
  color: var(--sk-ds-t2);
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
}

.aff-right {
  text-align: right;
}

.aff-spread {
  justify-content: space-between;
}

.aff-history-item {
  align-items: flex-start;
}

.aff-sim-root {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.aff-sim-compact {
  gap: 10px;
}

.sk-sim-hint--compact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  background: var(--sk-ds-surface);
  border: 1px solid var(--sk-home-ui-line);
  border-radius: var(--sk-r-md);
  margin-bottom: 2px;
}

.sk-sim-hint--compact .sk-sim-hint__text {
  margin: 0;
  font-size: 12px;
  color: var(--sk-home-ui-muted);
}

.sk-sim-hint--compact .sk-btn {
  padding: 4px 10px;
  height: 28px;
  font-size: 11px;
}

.aff-sim-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 16px;
}

@media (max-width: 640px) {
  .aff-sim-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px 10px;
  }

  .aff-sim-grid .aff-sim-col:nth-child(1),
  .aff-sim-grid .aff-sim-col:nth-child(2) {
    grid-column: 1 / -1;
  }
}

.aff-sim-col {
  margin-bottom: 0 !important;
}

.aff-sim-col .sk-label {
  font-size: 11.5px;
  font-weight: 700;
  margin-bottom: 3px;
  color: var(--sk-home-ui-muted);
}

.aff-sim-col .sk-label__value {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--sk-home-ui-accent);
}

.aff-sim-col .sk-input {
  height: 38px;
  font-size: 14px;
  font-weight: 700;
  padding: 6px 10px;
  border-radius: var(--sk-r-sm, 6px);
  background: var(--sk-ds-surface);
  border: 1px solid var(--sk-home-ui-line);
}

.aff-sim-col .sk-input:focus {
  border-color: var(--sk-home-ui-accent);
  box-shadow: none;
}

.aff-sim-col .sk-range {
  margin: 6px 0;
}

.aff-sim-col--full {
  grid-column: 1 / -1;
  margin-top: 4px;
}

.aff-sim-col--full .sk-label {
  font-size: 11.5px;
  font-weight: 700;
  margin-bottom: 3px;
  color: var(--sk-home-ui-muted);
}

.aff-sim-col--full .sk-label__value {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--sk-home-ui-accent);
}

.aff-sim-col--full .sk-range {
  margin: 6px 0;
}

.aff-sim-col--full .sk-range-ticks {
  margin-top: 4px;
  gap: 6px;
}

.aff-sim-col--full .sk-range-tick {
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 700;
  height: 26px;
  border-radius: var(--sk-r-sm, 6px);
}

.aff-sim-commission-bar-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 4px;
  font-size: 11px;
  flex-wrap: wrap;
}

.aff-sim-commission-status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.aff-sim-pill-synced {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 600;
  color: var(--sk-home-ui-accent);
}

.aff-sim-icon-synced {
  flex-shrink: 0;
}

.aff-sim-reset-link {
  background: none;
  border: none;
  padding: 0;
  color: var(--sk-home-ui-accent);
  font-size: 11px;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.aff-sim-reset-link:hover {
  opacity: 0.8;
}

.aff-sim-commission-max-tag {
  font-size: 10.5px;
  font-weight: 700;
  color: var(--sk-home-ui-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.aff-readout-compact.sk-readout {
  padding: 16px 20px;
  margin: 6px 0 10px;
  border-radius: var(--sk-r-lg);
  background: var(--sk-ds-surface);
  border: 1px solid color-mix(in srgb, var(--sk-home-ui-accent) 30%, var(--sk-home-ui-line));
  box-shadow: none;
  max-width: 100%;
  overflow: hidden;
  box-sizing: border-box;
}

.aff-readout-compact .sk-readout__col {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  box-sizing: border-box;
}

.aff-readout-compact .sk-metric__value:not(.sk-metric__value--sm) {
  font-size: clamp(1.25rem, 3.5vw, 2.1rem);
  line-height: 1.15;
  font-weight: 800;
  color: var(--sk-home-ui-accent);
  text-shadow: none;
  max-width: 100%;
  word-break: break-word;
  overflow-wrap: anywhere;
  text-align: center;
}

.aff-readout-compact .sk-metric__value--sm {
  font-size: clamp(0.95rem, 2.4vw, 1.25rem);
  font-weight: 700;
  max-width: 100%;
  word-break: break-word;
  overflow-wrap: anywhere;
  text-align: center;
}

@media (max-width: 379px) {
  .aff-sim-root .aff-sim-grid { grid-template-columns: minmax(0, 1fr); }
  .aff-sim-root .aff-sim-col { grid-column: 1 / -1; }
}

.affiliate-page .sk-btn {
  min-height: 36px;
  height: 36px;
  padding: 0 14px;
  font-size: 12.5px;
  font-weight: 700;
  border-radius: var(--sk-r-sm, 6px);
  letter-spacing: 0.01em;
}

.affiliate-page .sk-btn--primary {
  background: var(--sk-ds-accent) !important;
  color: var(--sk-ds-on-accent) !important;
  box-shadow: none !important;
}

.affiliate-page .sk-btn--primary:hover:not(:disabled) {
  background: var(--sk-ds-accent-strong) !important;
  transform: translateY(-1px);
}

.affiliate-page .sk-panel__toggle {
  min-height: 46px;
  padding: 12px 16px;
}

.affiliate-page .sk-panel__title {
  font-family: var(--sk-font-heading);
  font-size: 14px;
  font-weight: 700;
}

.affiliate-page .sk-panel__sub {
  margin: 0 16px 12px;
  font-size: 12px;
  line-height: 1.45;
}

@media (max-width: 639px) {
  .aff-user-hero__main {
    flex-direction: column;
    align-items: flex-start;
    padding: 16px;
    gap: 14px;
  }
  .aff-user-hero__title {
    font-size: 1.15rem;
  }
  .aff-user-hero__desc {
    font-size: 12px;
  }
  .aff-toolbar {
    justify-content: stretch;
  }
  .aff-metrics-drawer-toggle {
    width: 100%;
    margin-right: 0;
  }
  .affiliate-page .sk-panel__toggle {
    padding: 10px 14px;
  }
  .affiliate-page .sk-panel__title {
    font-size: 13px;
  }
  .affiliate-page .sk-btn {
    min-height: 34px;
    height: 34px;
    font-size: 12px;
  }
  .aff-faq-trigger {
    padding: 12px 14px;
  }
  .aff-faq-question {
    font-size: 12px;
  }
  .aff-faq-answer {
    padding: 10px 14px 12px;
    font-size: 11.5px;
    line-height: 1.5;
  }
  .sk-stat-grid .sk-metric__label {
    font-size: 10.5px;
  }
  .sk-stat-grid .sk-metric__value {
    font-size: 1.15rem;
  }
}

.sk-pub-cat-modal {
  padding: 0 !important;
  width: min(540px, calc(100vw - 24px)) !important;
  max-width: 540px !important;
  max-height: min(88vh, 780px) !important;
  overflow: hidden !important;
  display: flex;
  flex-direction: column;
  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-variant-numeric: tabular-nums;
  color: var(--sk-ds-t1);
  background: var(--sk-ds-surface);
  border: 1px solid var(--sk-home-ui-line);
  border-radius: 16px;
}

html.dark .sk-pub-cat-modal {
  background: var(--sk-ds-surface-2);
  border-color: color-mix(in srgb, var(--sk-ds-accent) 20%, var(--sk-home-ui-line));
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.04);
}

.sk-pub-cat {
  display: flex;
  flex-direction: column;
  min-height: 0;
  max-height: min(88vh, 780px);
  width: 100%;
  overflow: hidden;
}

.sk-pub-cat__state {
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.sk-pub-cat__header {
  flex: 0 0 auto;
  padding: 20px 56px 16px 20px;
  border-bottom: 1px solid var(--sk-home-ui-line);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sk-pub-cat__eyebrow {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 2px;
}

.sk-pub-cat__tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--sk-ds-t2);
  background: color-mix(in srgb, var(--sk-ds-t1) 6%, transparent);
  border: 1px solid var(--sk-home-ui-line);
  line-height: 1.25;
}

.sk-pub-cat__tag--accent {
  color: var(--sk-ds-accent);
  background: color-mix(in srgb, var(--sk-ds-accent) 12%, transparent);
  border-color: color-mix(in srgb, var(--sk-ds-accent) 30%, transparent);
}

.sk-pub-cat__count {
  font-size: 11px;
  font-weight: 600;
  color: var(--sk-ds-t2);
  margin-left: 2px;
}

.sk-pub-cat__title {
  margin: 0;
  font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: clamp(18px, 4.4vw, 22px);
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.02em;
  color: var(--sk-ds-t1);
  word-break: break-word;
}

.sk-pub-cat__subtitle {
  margin: 0;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.38;
  color: var(--sk-ds-accent);
}

.sk-pub-cat__desc {
  margin: 2px 0 0;
  font-size: 12.5px;
  font-weight: 400;
  line-height: 1.5;
  color: var(--sk-ds-t2);
}

.sk-pub-cat__body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sk-pub-cat__coupon {
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid color-mix(in srgb, var(--sk-ds-accent) 26%, var(--sk-home-ui-line));
  background: color-mix(in srgb, var(--sk-ds-accent) 6%, var(--sk-home-ui-surface));
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sk-pub-cat__coupon-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.sk-pub-cat__coupon-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.sk-pub-cat__coupon-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--sk-ds-t2);
}

.sk-pub-cat__coupon-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--sk-ds-t1);
  line-height: 1.2;
}

.sk-pub-cat__copy-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: var(--sk-r-sm, 6px);
  border: 1px solid var(--sk-home-ui-line);
  background: var(--sk-ds-surface);
  color: var(--sk-ds-t1);
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  transition: border-color 140ms ease, background-color 140ms ease, color 140ms ease;
}

.sk-pub-cat__copy-btn:hover {
  border-color: var(--sk-ds-accent);
  color: var(--sk-ds-accent);
}

.sk-pub-cat__coupon-note {
  margin: 0;
  font-size: 12px;
  line-height: 1.48;
  color: var(--sk-ds-t2);
}

.sk-pub-cat__list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.sk-pub-cat__group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sk-pub-cat__group-label {
  margin: 0;
  font-family: inherit;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--sk-ds-t2);
}

.sk-pub-cat__items {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--sk-home-ui-line);
  border-radius: 10px;
  overflow: hidden;
  background: var(--sk-home-ui-surface);
}

.sk-pub-cat__item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  min-width: 0;
}

.sk-pub-cat__item + .sk-pub-cat__item {
  border-top: 1px solid var(--sk-home-ui-line);
}

.sk-pub-cat__thumb {
  width: 64px;
  height: 40px;
  -o-object-fit: cover;
     object-fit: cover;
  border-radius: 6px;
  flex-shrink: 0;
  border: 1px solid var(--sk-home-ui-line);
}

.sk-pub-cat__item-info {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sk-pub-cat__item-name {
  margin: 0;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--sk-ds-t1);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.sk-pub-cat__item-line {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--sk-ds-t2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sk-pub-cat__item-price {
  font-size: 13px;
  font-weight: 700;
  color: var(--sk-ds-t1);
  white-space: nowrap;
  flex-shrink: 0;
}

.sk-pub-cat__mode {
  margin: 0;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--sk-home-ui-line);
  background: var(--sk-home-ui-surface);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sk-pub-cat__mode-legend {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--sk-ds-t1);
  padding: 0 4px;
}

.sk-pub-cat__radio {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--sk-ds-t1);
  cursor: pointer;
}

.sk-pub-cat__footer {
  flex: 0 0 auto;
  padding: 14px 20px 18px;
  border-top: 1px solid var(--sk-home-ui-line);
  background: var(--sk-home-ui-surface);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sk-pub-cat__summary {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.sk-pub-cat__sum-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 12.5px;
  color: var(--sk-ds-t2);
}

.sk-pub-cat__sum-row > span:last-child,
.sk-pub-cat__sum-row > strong {
  white-space: nowrap;
  flex-shrink: 0;
}

.sk-pub-cat__sum-strike {
  text-decoration: line-through;
  opacity: 0.72;
}

.sk-pub-cat__sum-val {
  font-weight: 700;
  color: var(--sk-ds-t1);
}

.sk-pub-cat__sum-row--discount {
  color: var(--sk-ds-accent);
  font-weight: 600;
}

.sk-pub-cat__sum-row--total {
  margin-top: 4px;
  padding-top: 7px;
  border-top: 1px dashed var(--sk-home-ui-line);
  color: var(--sk-ds-t1);
  font-size: 13.5px;
  font-weight: 700;
}

.sk-pub-cat__sum-row--total strong {
  font-size: 17px;
  font-weight: 800;
  color: var(--sk-ds-accent);
}

.sk-pub-cat__actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.sk-pub-cat__cta {
  width: 100%;
  min-height: 44px;
  padding: 10px 16px;
  border: 0;
  border-radius: var(--sk-r-sm, 6px);
  background: var(--sk-ds-accent);
  color: var(--sk-palette-neutral-080808);
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 800;
  line-height: 1.25;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
  white-space: normal;
  cursor: pointer;
  transition: filter 140ms ease, transform 120ms ease, opacity 140ms ease;
}

.sk-pub-cat__cta:hover:not(:disabled) {
  filter: brightness(1.06);
}

.sk-pub-cat__cta:active:not(:disabled) {
  transform: scale(0.99);
}

.sk-pub-cat__cta:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.sk-pub-cat__secondary {
  width: 100%;
  min-height: 38px;
  padding: 8px 14px;
  border-radius: var(--sk-r-sm, 6px);
  border: 1px solid var(--sk-home-ui-line);
  background: transparent;
  color: var(--sk-ds-t2);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
  transition: border-color 140ms ease, color 140ms ease, background-color 140ms ease;
}

.sk-pub-cat__secondary:hover:not(:disabled) {
  color: var(--sk-ds-t1);
  border-color: color-mix(in srgb, var(--sk-ds-t1) 28%, transparent);
  background: color-mix(in srgb, var(--sk-ds-t1) 4%, transparent);
}

@media (max-width: 480px) {
  .sk-pub-cat__header {
    padding: 18px 50px 14px 16px;
  }
  .sk-pub-cat__body {
    padding: 14px 16px;
    gap: 14px;
  }
  .sk-pub-cat__footer {
    padding: 12px 16px 16px;
  }
  .sk-pub-cat__thumb {
    width: 56px;
    height: 36px;
  }
  .sk-pub-cat__item {
    gap: 10px;
    padding: 9px 10px;
  }
}`,vs=[1,3,6,9,12],da=2800,ks=460;function js(a){const r=a<.5?a*2:(1-a)*2;return r<.5?4*r**3:1-Math.pow(-2*r+2,3)/2}function _s(){return typeof window>"u"||typeof window.matchMedia!="function"?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches}const ua=s.memo(({idPrefix:a,note:r,onEngage:l})=>{const[y,j]=s.useState("R$ 250,00"),c=_e(),$=c?.commissionPct??10,[o,z]=s.useState($),[M,J]=s.useState(1),[p,G]=s.useState(31),[m,w]=s.useState(1),[I,D]=s.useState(!1),N=s.useRef(null),V=s.useMemo(_s,[]);s.useEffect(()=>{c?.commissionPct&&z(c.commissionPct)},[c?.commissionPct]);const H=s.useCallback(()=>{N.current!==null&&(cancelAnimationFrame(N.current),N.current=null),D(!1)},[]),X=s.useCallback(u=>F=>{H(),l?.(),u(parseInt(F.target.value,10))},[H,l]),q=s.useCallback(()=>{if(N.current!==null)return;l?.();const u=V?da*.6:da,F=V?0:ks,E={comissao:o,volume:M,ciclo:p,meses:m},W=[{atraso:0,de:E.volume,ate:100,aplicar:J},{atraso:0,de:E.comissao,ate:35,aplicar:z},{atraso:F,de:E.ciclo,ate:31,aplicar:G},{atraso:F*2,de:E.meses,ate:12,aplicar:w}],Q=u+F*2,Z=performance.now();D(!0);const U=ie=>{const x=ie-Z;for(const k of W){const A=Math.min(1,Math.max(0,(x-k.atraso)/u));k.aplicar(Math.round(k.de+(k.ate-k.de)*js(A)))}if(x<Q){N.current=requestAnimationFrame(U);return}N.current=null,D(!1),z(E.comissao),J(E.volume),G(E.ciclo),w(E.meses)};N.current=requestAnimationFrame(U)},[V,o,M,p,m,l]);s.useEffect(()=>()=>{N.current!==null&&cancelAnimationFrame(N.current)},[]);const h=Ra(y),C=s.useMemo(()=>c?{...c,commissionPct:o}:null,[c,o]),{porVenda:B,perMonth:P,total:ne}=s.useMemo(()=>C?qa.calculateSimulatorEarnings({basePrice:h,policy:C,dailySales:M,activeDays:p,months:m}):{porVenda:0,perMonth:0,total:0},[h,C,M,p,m]);return c?e.jsx("div",{className:"aff-sim-container",children:e.jsxs("div",{className:"aff-sim-root aff-sim-compact",children:[e.jsxs("div",{className:"sk-sim-hint sk-sim-hint--compact",children:[e.jsxs("p",{className:"sk-sim-hint__text",children:[e.jsx("strong",{children:"Ajuste as barras"})," para simular seu potencial de lucro:"]}),e.jsx(v,{variant:"ghost",size:"sm",onClick:q,disabled:I,icon:e.jsx(_,{className:"fas fa-arrows-left-right"}),children:I?"Mostrando…":"Ver as barras em ação"})]}),e.jsxs("div",{className:"aff-sim-grid","data-demo":I?"rodando":void 0,children:[e.jsxs(Y,{label:"1. Montante do carrinho no checkout",value:d(h),htmlFor:`${a}-valor`,className:"aff-sim-col--full",children:[e.jsx(ue,{id:`${a}-valor`,type:"text",inputMode:"decimal",value:y,onChange:u=>{l?.(),j(u.target.value)},placeholder:"R$ 700,00","aria-label":"Valor do carrinho após promoções"}),e.jsx("div",{className:"aff-cart-presets",children:[150,350,700,1500].map(u=>e.jsx("button",{type:"button",className:`aff-cart-preset-btn${h===u?" is-active":""}`,onClick:()=>{H(),l?.(),j(d(u))},children:d(u)},u))})]}),e.jsxs(Y,{label:"2. Percentual de comissão",value:`${o}%`,htmlFor:`${a}-comissao`,className:"aff-sim-col--full",children:[e.jsx(Ne,{id:`${a}-comissao`,min:1,max:50,value:o,onChange:X(z),"aria-label":"Percentual de comissão"}),e.jsxs("div",{className:"aff-sim-commission-bar-info",children:[e.jsx("div",{className:"aff-sim-commission-status",children:o===c.commissionPct?e.jsxs("span",{className:"aff-sim-pill-synced",children:[e.jsx(ge,{size:12,className:"aff-sim-icon-synced"}),"Comissão oficial da loja ("+c.commissionPct+"%)"]}):e.jsx("button",{type:"button",className:"aff-sim-reset-link",onClick:()=>{H(),l?.(),z(c.commissionPct)},children:"Restaurar comissão oficial ("+c.commissionPct+"%)"})}),e.jsx("span",{className:"aff-sim-commission-max-tag",children:"Simule até 50%"})]})]}),e.jsx(Y,{label:"3. Vendas por dia",value:`${M} un`,htmlFor:`${a}-volume`,className:"aff-sim-col",children:e.jsx(Ne,{id:`${a}-volume`,min:1,max:100,value:M,onChange:X(J),"aria-label":"Vendas por dia"})}),e.jsx(Y,{label:"4. Dias ativos no mês",value:`${p} ${p===1?"dia":"dias"}`,htmlFor:`${a}-ciclo`,className:"aff-sim-col",children:e.jsx(Ne,{id:`${a}-ciclo`,min:1,max:31,value:p,onChange:X(G),"aria-label":"Dias ativos no mês"})}),e.jsx("div",{className:"aff-sim-col--full",children:e.jsxs(Y,{label:"5. Projeção em meses",value:`${m} ${m===1?"mês":"meses"}`,htmlFor:`${a}-meses`,children:[e.jsx(Ne,{id:`${a}-meses`,accent:"premium",min:1,max:12,value:m,onChange:X(w),"aria-label":"Projeção em meses"}),e.jsx(wa,{label:"Atalhos de projeção",values:vs,active:m,onSelect:u=>{H(),l?.(),w(u)},format:u=>u===12?"1 ano":`${u}m`})]})}),r&&e.jsx("div",{className:"aff-sim-col--full",children:e.jsx(R,{icon:e.jsx(_,{className:"fas fa-circle-info"}),children:r})})]}),e.jsx(Ca,{className:`aff-readout-compact ${I?"is-simulando":""}`,primary:e.jsx(sa,{icon:e.jsx(_,{className:"fas fa-sack-dollar"}),label:m>1?"Estimativa em "+String(m)+" meses":"Estimativa mensal",value:d(ne),note:`${d(B)} por venda (${o}%)`,children:m>1&&e.jsx(Na,{unit:"/ mês",children:d(P)})}),secondary:e.jsx(sa,{icon:e.jsx(_,{className:"fas fa-crown"}),label:"Mantendo esse ritmo por um ano",value:d(P*12),unit:"/ ano",tone:"premium",size:"sm",note:"Projeção ilustrativa, sem garantia de renda."})})]})}):e.jsx("p",{role:"status",children:"Política de afiliados indisponível. Tente novamente em instantes."})});ua.displayName="AffiliateEarningsSimulator";function Pe(a){return String(a.categoria||a.nomeCategoria||a.linha||"Geral").trim()||"Geral"}function Ve(a,r){const l=a.reduce((j,c)=>j+Number(Me.cartItem(c).preco||0),0);if(!r||l<=0)return{subtotal:l,buyerTotal:l,buyerDiscount:0,commission:0};const y=pe.calculateCart(a.map(j=>({code:j.code,saleValue:Number(Me.cartItem(j).preco||0)})),{hasCoupon:!0,policy:r});return{subtotal:y.totalSaleValue,buyerTotal:Math.max(0,y.totalSaleValue-y.totalDiscountValue),buyerDiscount:y.totalDiscountValue,commission:y.totalCommissionValue}}const ys=({user:a,products:r,cart:l,showNotify:y})=>{const j=_e(),[c,$]=s.useState(null),[o,z]=s.useState(null),[M,J]=s.useState(!0),[p,G]=s.useState(!1),[m,w]=s.useState(""),[I,D]=s.useState(null),[N,V]=s.useState("TODAS"),[H,X]=s.useState(""),q=s.useRef(!0),h=s.useRef(0),C=s.useRef(!1),B=s.useRef(null),P=s.useMemo(()=>ke(r.map(i=>i.code),r).available,[r]),ne=s.useMemo(()=>{const i=new Set;for(const t of P)i.add(Pe(t));return["TODAS",...Array.from(i).sort((t,f)=>t.localeCompare(f,"pt-BR"))]},[P]),u=s.useMemo(()=>{const i=H.trim().toLowerCase();return P.filter(t=>N!=="TODAS"&&Pe(t)!==N?!1:i?String(t.nome||"").toLowerCase().includes(i)||String(t.linha||"").toLowerCase().includes(i)||String(t.code||"").toLowerCase().includes(i):!0)},[P,N,H]),F=s.useMemo(()=>{const i=new Map;for(const t of u){const f=Pe(t),g=i.get(f);g?g.push(t):i.set(f,[t])}return Array.from(i.entries())},[u]),E=s.useMemo(()=>c?[...c.selections].sort((i,t)=>+!!t.pinned-+!!i.pinned):[],[c]),W=`${a.uid||""}:${a.email}:${a.codigoAfiliado}`,Q=s.useRef(a);Q.current=a;const Z=s.useCallback(async()=>{const i=++h.current;J(!0),w("");try{const t=await je.list(Q.current);if(!q.current||i!==h.current)return;$(t),z(null),D(null)}catch(t){q.current&&i===h.current&&w(t instanceof Error?t.message:"Não foi possível carregar seus catálogos.")}finally{q.current&&i===h.current&&J(!1)}},[W]);s.useEffect(()=>(q.current=!0,Z(),()=>{q.current=!1,++h.current}),[Z,W]),s.useEffect(()=>{o&&B.current?.querySelector("input")?.focus()},[o?.id]);const U=async(i,t)=>{if(!c||C.current)return;C.current=!0,G(!0),w("");const f=h.current;try{const g=await je.save(a,c.revision,i);if(!q.current||f!==h.current)return;$(g),z(null),D(null),y(t,"sucesso")}catch(g){q.current&&f===h.current&&w(g instanceof Error?g.message:"Não foi possível salvar. Seu rascunho foi preservado.")}finally{q.current&&f===h.current&&(C.current=!1,G(!1))}},ie=i=>{w(""),D(null),V("TODAS"),X(""),z(i?{...i,codes:[...i.codes]}:{id:crypto.randomUUID(),title:"",description:"",codes:[],pinned:(c?.selections.length||0)===0,updatedAt:new Date().toISOString()})},x=i=>{z(t=>{if(!t)return t;const f=t.codes.includes(i);return!f&&t.codes.length>=Se?t:{...t,codes:f?t.codes.filter(g=>g!==i):[...t.codes,i]}})},k=async i=>{if(!c||p)return;const t=!i.pinned,f=c.selections.map(g=>({...g,pinned:g.id===i.id?t:!1}));await U(f,t?`"${i.title}" fixado como catálogo principal.`:"Catálogo desafixado.")},A=()=>{if(!o)return;const i=ke(l.map(t=>t.code),r).available.map(t=>t.code);z({...o,codes:[...new Set([...o.codes,...i])].slice(0,Se)})},K=async(i,t)=>{try{const f=await qe(i);q.current&&y(f?t:"Não foi possível copiar.",f?"sucesso":"erro")}catch{q.current&&y("Não foi possível copiar.","erro")}},fe=o?ke(o.codes,r):null,oe=s.useMemo(()=>Ve(fe?.available||[],j),[fe,j]);return e.jsxs(le,{title:"Seus catálogos de sugestões",icon:e.jsx(ns,{size:16}),sub:"Monte pacotes exclusivos de produtos por categoria, fixe seu catálogo principal e compartilhe com código único. Sua comissão é garantida quando o cliente fecha o catálogo completo digitando o código no checkout.",divided:!0,children:[m&&e.jsxs("div",{className:"sk-stack-sm",role:"alert",children:[e.jsx(R,{tone:"danger",children:m}),e.jsx(v,{variant:"secondary",size:"sm",disabled:p||M,onClick:()=>void Z(),children:"Recarregar catálogos"})]}),M?e.jsx($e,{label:"Carregando seus catálogos…"}):c&&e.jsxs("div",{className:"sk-stack",children:[e.jsxs("div",{className:"sk-row",children:[e.jsxs("span",{className:"sk-text-sm",children:[c.selections.length," ","de"," ",ta," ","catálogos"]}),e.jsx(v,{size:"sm",variant:"secondary",icon:e.jsx(Za,{size:14}),disabled:p||c.selections.length>=ta,onClick:()=>ie(),children:"Criar catálogo"})]}),!c.selections.length&&!o&&e.jsx(Oe,{title:"Crie seu primeiro catálogo de sugestões",description:"Selecione produtos por categoria, veja na hora sua comissão total e compartilhe um link com código único para seu público."}),E.map(i=>{const t=ke(i.codes,r),f=Ve(t.available,j),g=i.catalogCode||a.codigoAfiliado||"",re=Ua(i.id);return e.jsxs("article",{className:"sk-surface sk-surface--pad sk-stack-sm","data-testid":`affiliate-catalog-card-${i.id}`,children:[e.jsxs("div",{className:"sk-row",style:{justifyContent:"space-between",flexWrap:"wrap",gap:8},children:[e.jsxs("div",{className:"sk-row",style:{gap:8,flexWrap:"wrap"},children:[e.jsx("h3",{className:"sk-text-lg",children:i.title}),i.pinned&&e.jsxs(de,{tone:"accent",children:[e.jsx(Le,{size:11,"aria-hidden":"true"})," ","Fixado"]})]}),g&&e.jsxs(de,{tone:"neutral",children:["Código:"," ",e.jsx("strong",{children:g})]})]}),i.description&&e.jsx("p",{className:"sk-text-sm",children:i.description}),e.jsxs("div",{className:"sk-row",style:{flexWrap:"wrap",gap:12},children:[e.jsxs("span",{className:"sk-text-sm",children:[i.codes.length," ",i.codes.length===1?"produto":"produtos"]}),e.jsxs("span",{className:"sk-text-sm",children:["Total do catálogo:"," ",e.jsx("strong",{children:d(f.subtotal)})]}),j&&f.commission>0&&e.jsxs("span",{className:"sk-text-sm sk-fg-accent",children:["Sua comissão:"," ",e.jsx("strong",{children:d(f.commission)})," ",`(${j.commissionPct}%)`]})]}),e.jsxs("div",{className:"sk-row",style:{flexWrap:"wrap",gap:8},children:[e.jsx(v,{size:"sm",variant:i.pinned?"secondary":"ghost",icon:e.jsx(Le,{size:14}),disabled:p,onClick:()=>void k(i),children:i.pinned?"Desafixar":"Fixar catálogo"}),e.jsx(v,{size:"sm",variant:"secondary",icon:e.jsx(Be,{size:14}),disabled:p,"aria-label":`Copiar link de ${i.title}`,onClick:()=>void K(re,"Link do catálogo copiado."),children:"Copiar link"}),g&&e.jsx(v,{size:"sm",variant:"ghost",icon:e.jsx(Xe,{size:14}),disabled:p,"aria-label":`Copiar código ${g} de ${i.title}`,onClick:()=>void K(g,`Código ${g} copiado.`),children:`Copiar código (${g})`}),e.jsx(v,{size:"sm",variant:"ghost",disabled:p,"aria-label":`Editar ${i.title}`,onClick:()=>ie(i),children:"Editar"}),e.jsx(v,{size:"sm",variant:"danger",icon:e.jsx(es,{size:14}),disabled:p,"aria-label":`Excluir ${i.title}`,onClick:()=>D(i.id),children:"Excluir"})]}),I===i.id&&e.jsxs("div",{className:"sk-stack-sm",children:[e.jsx(R,{tone:"warn",children:"Excluir este catálogo desativa o link e o código único vinculado a ele. Seu histórico de comissões permanece salvo."}),e.jsxs("div",{className:"sk-row",children:[e.jsx(v,{size:"sm",variant:"danger",disabled:p,onClick:()=>void U(c.selections.filter(ce=>ce.id!==i.id),"Catálogo excluído."),children:"Confirmar exclusão"}),e.jsx(v,{size:"sm",variant:"ghost",disabled:p,onClick:()=>D(null),children:"Manter catálogo"})]})]})]},i.id)}),o&&e.jsxs("form",{ref:B,className:"sk-surface sk-surface--pad sk-stack",onSubmit:i=>{i.preventDefault();const t=o.title.trim();if(!t||!o.codes.length){w("Informe um título e escolha pelo menos um produto.");return}const f={...o,title:t,description:o.description.trim(),updatedAt:new Date().toISOString()},re=c.selections.some(te=>te.id===f.id)?c.selections.map(te=>te.id===f.id?f:te):[...c.selections,f],ce=f.pinned?re.map(te=>({...te,pinned:te.id===f.id})):re;U(ce,"Catálogo salvo com código único. Seu link já pode ser compartilhado.")},children:[e.jsx(Y,{label:"Nome do catálogo",htmlFor:"creator-selection-title",hint:`${o.title.length}/60 caracteres`,children:e.jsx(ue,{id:"creator-selection-title",value:o.title,maxLength:60,disabled:p,required:!0,onChange:i=>z({...o,title:i.target.value}),placeholder:"Ex.: Pack Gamer Competitivo ou Kit Técnico"})}),e.jsx(Y,{label:"Descrição para o seu público",htmlFor:"creator-selection-description",hint:"Opcional. Explique por que você recomenda este pacote completo.",children:e.jsx(Sa,{id:"creator-selection-description",value:o.description,maxLength:240,disabled:p,rows:3,onChange:i=>z({...o,description:i.target.value})})}),e.jsxs("label",{className:"sk-row",style:{gap:8},children:[e.jsx("input",{type:"checkbox",checked:!!o.pinned,disabled:p,onChange:i=>z({...o,pinned:i.target.checked})}),e.jsx("span",{className:"sk-text-sm",children:"Fixar este catálogo como minha recomendação principal"})]}),e.jsxs("div",{className:"sk-surface sk-surface--pad sk-stack-sm","data-testid":"affiliate-catalog-live-earnings",children:[e.jsxs("div",{className:"sk-row",style:{justifyContent:"space-between",flexWrap:"wrap",gap:8},children:[e.jsx("strong",{children:`${o.codes.length}/${Se} produtos selecionados`}),e.jsx(v,{size:"sm",variant:"secondary",disabled:p||!l.length,onClick:A,children:"Importar carrinho"})]}),e.jsxs("div",{className:"sk-row",style:{flexWrap:"wrap",gap:14},children:[e.jsxs("span",{className:"sk-text-sm",children:["Total do catálogo:"," ",e.jsx("strong",{children:d(oe.subtotal)})]}),j&&e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"sk-text-sm",children:["Cliente paga com seu código:"," ",e.jsx("strong",{children:d(oe.buyerTotal)})," ",`(-${j.buyerDiscountPct}%)`]}),e.jsxs("span",{className:"sk-text-sm sk-fg-accent",children:["Você recebe por catálogo vendido:"," ",e.jsx("strong",{children:d(oe.commission)})," ",`(${j.commissionPct}%)`]})]})]}),e.jsx("p",{className:"sk-text-xs sk-fg-muted",children:"O cliente precisa manter todos os produtos deste catálogo no carrinho e digitar o código único gerado ao salvar para validar o desconto e a sua comissão."})]}),e.jsxs("div",{className:"sk-stack-sm",children:[e.jsx("div",{className:"sk-row",style:{flexWrap:"wrap",gap:6},role:"group","aria-label":"Filtrar produtos por categoria",children:ne.map(i=>e.jsx(v,{type:"button",size:"sm",variant:N===i?"primary":"ghost",disabled:p,onClick:()=>V(i),children:i==="TODAS"?"Todas as categorias":i},i))}),e.jsxs("div",{className:"sk-row",style:{gap:8},children:[e.jsx(as,{size:14,"aria-hidden":"true"}),e.jsx(ue,{value:H,disabled:p,onChange:i=>X(i.target.value),placeholder:"Buscar produto por nome, linha ou código…","aria-label":"Buscar produto para o catálogo"})]})]}),e.jsxs("fieldset",{disabled:p,className:"sk-stack",children:[e.jsx("legend",{className:"sk-label",children:"Selecione os produtos por categoria"}),F.map(([i,t])=>e.jsxs("div",{className:"sk-stack-sm",children:[e.jsx("strong",{className:"sk-text-xs sk-fg-muted",style:{textTransform:"uppercase",letterSpacing:"0.05em"},children:`${i} (${t.length})`}),e.jsx("div",{className:"sk-stack-sm",children:t.map(f=>{const g=o.codes.includes(f.code),re=Number(Me.cartItem(f).preco||0);return e.jsxs("label",{className:"sk-row",style:{justifyContent:"space-between",gap:10},children:[e.jsxs("span",{className:"sk-row",style:{gap:8},children:[e.jsx("input",{type:"checkbox",checked:g,disabled:!g&&o.codes.length>=Se,onChange:()=>x(f.code)}),e.jsxs("span",{children:[f.nome," ",e.jsx("small",{className:"sk-fg-muted",children:`(${f.code})`})]})]}),e.jsx("strong",{className:"sk-text-sm",children:d(re)})]},f.code)})})]},i))]}),!P.length&&e.jsx(R,{tone:"info",children:"Aguarde o catálogo carregar para escolher produtos disponíveis."}),!!fe?.unavailable.length&&e.jsxs("div",{className:"sk-stack-sm",children:[e.jsx(R,{tone:"warn",children:"Alguns produtos salvos estão indisponíveis e devem ser removidos antes de salvar."}),fe.unavailable.map(i=>e.jsxs("div",{className:"sk-row",children:[e.jsxs("span",{children:[i," ","— indisponível"]}),e.jsx(v,{size:"sm",variant:"ghost",disabled:p,"aria-label":`Remover ${i}`,onClick:()=>x(i),children:"Remover"})]},i))]}),e.jsxs("div",{className:"sk-row",children:[e.jsx(v,{type:"submit",icon:e.jsx(ss,{size:14}),disabled:p||!o.title.trim()||!o.codes.length,children:p?"Salvando catálogo…":"Salvar catálogo"}),e.jsx(v,{variant:"ghost",disabled:p,onClick:()=>{z(null),w("")},children:"Cancelar edição"})]})]})]})]})},ws=a=>!a.user?.aceiteComissao||!a.user.codigoAfiliado?null:e.jsx(ys,{...a,user:a.user},`${a.user.uid||""}:${a.user.email}:${a.user.codigoAfiliado}`),Qs=({selectionId:a,products:r,cart:l,user:y,onApply:j,onClose:c})=>{const $=_e(),[o,z]=s.useState(null),[M,J]=s.useState(!0),[p,G]=s.useState(""),[m,w]=s.useState(!1),[I,D]=s.useState("merge"),[N,V]=s.useState(!1),[H,X]=s.useState(0),q=`${a}:${y?.uid||y?.email||"guest"}`,h=s.useRef(0),C=s.useRef(!0),B=s.useRef(!1),P=s.useCallback(()=>{B.current||c()},[c]),ne=je.isPixPending(),u=s.useMemo(()=>ke(o?.codes||[],r),[o,r]),F=s.useMemo(()=>Ve(u.available,$),[u.available,$]),E=s.useMemo(()=>{const x=new Map;for(const k of u.available){const A=Pe(k),K=x.get(A);K?K.push(k):x.set(A,[k])}return Array.from(x.entries())},[u.available]);s.useEffect(()=>{const x=k=>{const A=k.detail?.changedResources;!B.current&&A?.includes("creatorSelections")&&X(K=>K+1)};return window.addEventListener("skull:manifest-atualizado",x),()=>window.removeEventListener("skull:manifest-atualizado",x)},[]),s.useEffect(()=>{C.current=!0;const x=++h.current;return B.current=!1,w(!1),J(!0),z(null),G(""),D("merge"),V(!1),je.getPublic(a).then(k=>{C.current&&x===h.current&&z(k)}).catch(k=>{C.current&&x===h.current&&G(k instanceof Error?k.message:"Não foi possível abrir este catálogo.")}).finally(()=>{C.current&&x===h.current&&J(!1)}),()=>{C.current=!1,++h.current}},[q,H,a]);const W=o?.catalogCode||o?.affiliateCode||"";Fe("skull-commissions-styles",pa);const Q=async()=>{if(!W)return;await qe(W)&&C.current&&(V(!0),window.setTimeout(()=>{C.current&&V(!1)},2e3))},Z=async()=>{if(!o||B.current||!$||!u.available.length)return;if(je.isPixPending()){G("Conclua ou cancele o pagamento pendente antes de usar um catálogo.");return}B.current=!0,w(!0),G("");const x=h.current;try{await j(o,I),C.current&&x===h.current&&c()}catch(k){C.current&&x===h.current&&G(k instanceof Error?k.message:"Não foi possível adicionar o catálogo ao carrinho.")}finally{C.current&&x===h.current&&(B.current=!1,w(!1))}},U=!!($&&F.buyerDiscount>0),ie=m?"Adicionando catálogo…":U&&$?`Adicionar catálogo com ${$.buyerDiscountPct}% OFF`:"Adicionar catálogo completo";return e.jsx(Ka,{isOpen:!0,onClose:P,disableBackdropClick:m,className:"sk-pub-cat-modal",ariaLabel:o?`Catálogo de ${o.creatorName}`:"Catálogo do afiliado",children:M?e.jsx("div",{className:"sk-pub-cat__state",children:e.jsx($e,{label:"Carregando catálogo do afiliado…"})}):o?e.jsxs("div",{className:"sk-pub-cat","data-testid":"affiliate-catalog-public-view",children:[e.jsxs("header",{className:"sk-pub-cat__header",children:[e.jsxs("div",{className:"sk-pub-cat__eyebrow",children:[e.jsxs("span",{className:"sk-pub-cat__tag sk-pub-cat__tag--accent",children:[e.jsx(Ja,{size:12,"aria-hidden":"true"}),"Catálogo oficial"]}),o.pinned&&e.jsxs("span",{className:"sk-pub-cat__tag",children:[e.jsx(Le,{size:11,"aria-hidden":"true"}),"Destaque"]}),e.jsx("span",{className:"sk-pub-cat__count",children:`${u.available.length} ${u.available.length===1?"item":"itens"}`})]}),e.jsx("h2",{className:"sk-pub-cat__title",children:`Catálogo de ${o.creatorName}`}),o.title&&e.jsx("p",{className:"sk-pub-cat__subtitle",children:o.title}),o.description&&e.jsx("p",{className:"sk-pub-cat__desc",children:o.description})]}),e.jsxs("div",{className:"sk-pub-cat__body",children:[e.jsxs("div",{className:"sk-pub-cat__coupon","data-testid":"affiliate-catalog-code-instruction",children:[e.jsxs("div",{className:"sk-pub-cat__coupon-top",children:[e.jsxs("div",{className:"sk-pub-cat__coupon-meta",children:[e.jsxs("span",{className:"sk-pub-cat__coupon-label",children:[e.jsx(Xe,{size:12,"aria-hidden":"true"}),"Código exclusivo"]}),e.jsx("strong",{className:"sk-pub-cat__coupon-code","data-testid":"affiliate-catalog-unique-code",children:W})]}),e.jsxs("button",{type:"button",className:"sk-pub-cat__copy-btn",onClick:()=>void Q(),children:[N?e.jsx(Qa,{size:13,"aria-hidden":"true"}):e.jsx(Be,{size:13,"aria-hidden":"true"}),e.jsx("span",{children:N?"Copiado":"Copiar"})]})]}),e.jsx("p",{className:"sk-pub-cat__coupon-note",children:$?`Ao clicar abaixo, todos os itens entram no carrinho com o código ${W} e ${$.buyerDiscountPct}% OFF já aplicados. Mantenha o catálogo completo para preservar o desconto.`:`Ao clicar abaixo, todos os itens entram no carrinho com o código ${W} já preenchido no checkout.`})]}),e.jsx("div",{className:"sk-pub-cat__list","aria-label":"Produtos do catálogo",children:E.map(([x,k])=>e.jsxs("section",{className:"sk-pub-cat__group",children:[e.jsx("h3",{className:"sk-pub-cat__group-label",children:x}),e.jsx("div",{className:"sk-pub-cat__items",children:k.map(A=>{const K=Va(A.imagemCapaUrl||A.capa||A.capaLinha||A.imagem||Xa);return e.jsxs("article",{className:"sk-pub-cat__item",children:[e.jsx("img",{src:K,alt:"",width:64,height:40,className:"sk-pub-cat__thumb",loading:"lazy"}),e.jsxs("div",{className:"sk-pub-cat__item-info",children:[e.jsx("h4",{className:"sk-pub-cat__item-name",children:A.nome}),e.jsx("span",{className:"sk-pub-cat__item-line",children:A.linha||A.code})]}),e.jsx("strong",{className:"sk-pub-cat__item-price",children:d(Me.cartItem(A).preco)})]},A.code)})})]},x))}),!!u.unavailable.length&&e.jsxs(R,{tone:"warn",children:["Produtos indisponíveis:"," ",u.unavailable.join(", "),". Eles não serão acrescentados ao carrinho."]}),!!l.length&&e.jsxs("fieldset",{className:"sk-pub-cat__mode",disabled:m,children:[e.jsx("legend",{className:"sk-pub-cat__mode-legend",children:"Como adicionar ao seu carrinho"}),e.jsxs("label",{className:"sk-pub-cat__radio",children:[e.jsx("input",{type:"radio",name:"creator-selection-mode",checked:I==="merge",onChange:()=>D("merge")}),e.jsx("span",{children:"Somar ao meu carrinho atual"})]}),e.jsxs("label",{className:"sk-pub-cat__radio",children:[e.jsx("input",{type:"radio",name:"creator-selection-mode",checked:I==="replace",onChange:()=>D("replace")}),e.jsx("span",{children:"Substituir meu carrinho por este catálogo"})]}),I==="replace"&&e.jsxs(R,{tone:"warn",children:["Os"," ",l.length," ","produtos do carrinho atual serão substituídos pelos produtos deste catálogo."]})]}),ne&&e.jsx(R,{tone:"warn",children:"Conclua ou cancele o pagamento pendente antes de usar um catálogo."}),p&&e.jsx("div",{role:"alert",children:e.jsx(R,{tone:"danger",children:p})})]}),e.jsxs("footer",{className:"sk-pub-cat__footer",children:[e.jsxs("div",{className:"sk-pub-cat__summary",children:[e.jsxs("div",{className:"sk-pub-cat__sum-row",children:[e.jsx("span",{children:`Subtotal (${u.available.length} ${u.available.length===1?"item":"itens"})`}),e.jsx("span",{className:U?"sk-pub-cat__sum-strike":"sk-pub-cat__sum-val",children:d(F.subtotal)})]}),U&&$&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"sk-pub-cat__sum-row sk-pub-cat__sum-row--discount",children:[e.jsx("span",{children:`Desconto ${W} (-${$.buyerDiscountPct}%)`}),e.jsx("span",{children:`− ${d(F.buyerDiscount)}`})]}),e.jsxs("div",{className:"sk-pub-cat__sum-row sk-pub-cat__sum-row--total",children:[e.jsx("span",{children:"Total no Pix"}),e.jsx("strong",{children:d(F.buyerTotal)})]})]})]}),e.jsxs("div",{className:"sk-pub-cat__actions",children:[e.jsxs("button",{type:"button",className:"sk-pub-cat__cta","data-testid":"affiliate-catalog-apply-btn",onClick:()=>void Z(),disabled:m||ne||!$||!u.available.length,children:[e.jsx(ma,{size:16,"aria-hidden":"true"}),e.jsx("span",{children:ie})]}),e.jsx("button",{type:"button",className:"sk-pub-cat__secondary",disabled:m,onClick:c,children:"Continuar na loja"})]})]})]}):e.jsxs("div",{className:"sk-pub-cat__state",children:[e.jsx("div",{role:"alert",children:e.jsx(R,{tone:"danger",children:p||"Este catálogo não está mais disponível."})}),e.jsxs("div",{className:"sk-pub-cat__actions",children:[e.jsx(v,{variant:"secondary",onClick:()=>X(x=>x+1),children:"Tentar novamente"}),e.jsx(v,{variant:"ghost",onClick:c,children:"Continuar na loja"})]})]})})},fa=s.memo(({question:a,answer:r})=>{const[l,y]=s.useState(!1);return e.jsxs("div",{className:`aff-faq-item ${l?"open":""}`,children:[e.jsxs("button",{type:"button",className:"aff-faq-trigger",onClick:()=>y(j=>!j),"aria-expanded":l,children:[e.jsx("span",{className:"aff-faq-question",children:a}),e.jsx(_,{className:`fas fa-chevron-down aff-faq-chevron ${l?"open":""}`})]}),e.jsx("div",{className:`aff-faq-body ${l?"open":""}`,children:e.jsx("p",{className:"aff-faq-answer",dangerouslySetInnerHTML:{__html:r}})})]})});fa.displayName="AffiliateFAQItem";const We=s.memo(()=>{const a=_e(),r=s.useMemo(()=>[{q:"Como funciona o programa de afiliados?",a:"Você compartilha seu código exclusivo. O cliente ganha desconto no carrinho e você recebe comissão a cada pedido confirmado."},{q:"Quanto eu ganho e qual o desconto do cliente?",a:a?`Você recebe <strong>${a.commissionPct}%</strong> de comissão e seu cliente ganha <strong>${a.buyerDiscountPct}%</strong> de desconto sobre o total pago.`:"A comissão e o desconto incidem sobre o total pago pelos produtos no carrinho, conforme a política vigente."},{q:"Quando e como recebo o pagamento?",a:"Pagamentos realizados <strong>todo dia 1º de cada mês</strong> via PIX direto na sua chave cadastrada, sem valor mínimo de saque."},{q:"Como a indicação é validada no carrinho?",a:"O desconto e a comissão são registrados quando o cliente digita seu código no carrinho e clica em <strong>Aplicar</strong>."},{q:"Qual a diferença entre Saldo Pendente e Saldo Liberado?",a:"<strong>Pendente:</strong> período de segurança antifraude pós-compra. <strong>Liberado:</strong> transação confirmada e pronta para o próximo PIX do dia 1º."},{q:"O código acumula com descontos do Clube VIP?",a:"Não acumula. O carrinho aplica automaticamente a opção mais vantajosa para o cliente. Sua comissão incide sobre o total pago."},{q:"Existe meta obrigatória ou exclusividade?",a:"Não. Sem metas mínimas, sem exclusividade e sem taxas. Divulgue no seu próprio ritmo."}],[a]);return e.jsx("div",{className:"aff-faq-list",children:r.map(l=>e.jsx(fa,{question:l.q,answer:l.a},l.q))})});We.displayName="AffiliateProgramGuideBody";const Cs=s.memo(({tone:a="accent",framed:r=!1,className:l=""})=>e.jsx(le,{tone:a,framed:r,className:l,icon:e.jsx(Ge,{size:16}),title:"Como funciona o programa",badge:e.jsx(de,{tone:"neutral",children:"Regras oficiais"}),sub:"Tudo o que vale para a sua comissão está nesta tela — não há regra escondida em outro lugar.",divided:!0,children:e.jsx(We,{})}));Cs.displayName="AffiliateProgramGuide";const L=({label:a,value:r,icon:l,trend:y})=>e.jsx(Aa,{label:y?String(a)+" · "+String(y):a,value:r,icon:e.jsx(l,{size:16})}),Ns=({user:a,isAfiliado:r,className:l=""})=>{const j=he.useMemo(()=>a?La.getAccessLevel(a):null,[a])?.borderColor||ka("--sk-palette-teal-10b981");return e.jsxs("header",{className:`aff-user-hero ${l}`,"aria-label":"Apresentação do colaborador",children:[e.jsxs("div",{className:"aff-user-hero__main",children:[e.jsxs("div",{className:"aff-user-hero__avatar-wrap",children:[e.jsx("div",{className:`aff-user-hero__avatar ${a?.avatarUrl?"":"bg-gradient-to-br from-primary/80 to-accent/80"}`,style:{border:`2.5px solid ${j}`},children:a?.avatarUrl?e.jsx("img",{decoding:"async",src:Ba(a.avatarUrl),alt:a.nome||"Avatar do usuário",className:"w-full h-full object-cover"}):a?.nome?e.jsx("span",{className:"font-semibold sk-fg-accent text-2xl",children:a.nome.charAt(0).toUpperCase()}):e.jsx(is,{size:34,className:"sk-fg-accent"})}),r&&e.jsx("span",{className:"aff-user-hero__check-badge","aria-hidden":!0,children:e.jsx(Ge,{size:14,className:"text-white"})})]}),e.jsxs("div",{className:"aff-user-hero__content",children:[e.jsx("div",{className:"aff-user-hero__badge-row",children:r?e.jsx(de,{tone:"accent",icon:e.jsx(Ge,{size:12}),children:"Colaborador ativo"}):e.jsxs("span",{className:"sk-eyebrow sk-eyebrow--accent",children:[e.jsx(_,{className:"fas fa-handshake"}),"Programa Oficial de Indicação"]})}),r?e.jsxs(e.Fragment,{children:[e.jsx("h1",{className:"aff-user-hero__title",children:"Painel do Colaborador"}),e.jsx("p",{className:"aff-user-hero__desc",children:"Acompanhe seus saldos, comissões, seleções recomendadas e repasses mensais via PIX."})]}):e.jsxs(e.Fragment,{children:[e.jsx("h1",{className:"aff-user-hero__title",children:"Ganhe com suas indicações"}),e.jsx("p",{className:"aff-user-hero__desc",children:"Receba suas comissões todo dia 1º de cada mês por todas as vendas realizadas com seu código exclusivo."})]})]})]}),e.jsxs("ul",{className:"home-benefits aff-benefits","aria-label":"Pilares do programa",children:[e.jsxs("li",{className:"home-benefit",children:[e.jsx("span",{className:"home-benefit__icon","aria-hidden":"true",children:e.jsx(_,{className:"fas fa-bolt"})}),e.jsxs("div",{className:"home-benefit__body",children:[e.jsx("strong",{children:"Repasse PIX todo dia 1º"}),e.jsx("span",{children:"Pagamento direto na sua chave cadastrada sem valor mínimo"})]})]}),e.jsxs("li",{className:"home-benefit",children:[e.jsx("span",{className:"home-benefit__icon","aria-hidden":"true",children:e.jsx(_,{className:"fas fa-tags"})}),e.jsxs("div",{className:"home-benefit__body",children:[e.jsx("strong",{children:"Duplo benefício no carrinho"}),e.jsx("span",{children:"Seu indicado recebe desconto imediato e você garante sua comissão"})]})]}),e.jsxs("li",{className:"home-benefit",children:[e.jsx("span",{className:"home-benefit__icon","aria-hidden":"true",children:e.jsx(_,{className:"fas fa-shield-alt"})}),e.jsxs("div",{className:"home-benefit__body",children:[e.jsx("strong",{children:"Sem metas ou exclusividade"}),e.jsx("span",{children:"Divulgue no seu ritmo com auditoria em tempo real de cada pedido"})]})]})]})]})},xe=a=>Ia(a,"-"),Ss=({user:a,showNotify:r,onUpdateUser:l,products:y=[],cart:j=[]})=>{const{affiliateEnabled:c}=Ga(),$=_e();Fe("commissions",pa),Fe("sections",ya);const[o,z]=s.useState([]),[M,J]=s.useState({}),[p,G]=s.useState([]),m=he.useRef(!0),w=he.useRef(0),I=he.useRef(!1),D=he.useRef(!1),N=he.useRef(!1),[V,H]=s.useState(!1),X=a?.afiliacaoCanceladaPor==="admin"&&!a.aceiteComissao,[q,h]=s.useState(!1);s.useEffect(()=>{m.current=!0;for(const n of[Ee.affiliateCommissions,Ee.affiliateResumo,Ee.affiliateCode])aa.removeItem(n);return()=>{m.current=!1,++w.current}},[]);const[C,B]=s.useState(!o.length),[P,ne]=s.useState(!1),[u,F]=s.useState(!1),[E,W]=s.useState(!1),[Q,Z]=s.useState(!1),[U,ie]=s.useState(!1),[x,k]=s.useState(a?.email||""),A=s.useMemo(()=>Da(a?.telefone),[a?.telefone]),[K,fe]=s.useState(A.ddi),[oe,i]=s.useState(A.numero),[t,f]=s.useState(""),[g,re]=s.useState(""),[ce,te]=s.useState(""),[ye,Ue]=s.useState(!1),[He,Ke]=s.useState(ja()),[xa,Re]=s.useState(!1);s.useEffect(()=>{k(a?.email||"")},[a?.email]);const[ee,we]=s.useState(a?.codigoAfiliado||null),[me,Ye]=s.useState(!1);s.useEffect(()=>{c&&a?.aceiteComissao&&!ee&&!E&&Je()},[a?.aceiteComissao,ee,c]);const De=s.useCallback(async(n=!0)=>{if(!a?.email)return;const b=++w.current;h(!1),n&&o.length===0&&B(!0),n||ie(!0);try{pe.getRanking().then(O=>{m.current&&b===w.current&&O.sucesso&&O.ranking&&G(O.ranking)}).catch(()=>{});const T=await pe.getMyCommissions(a.email);if(!m.current||b!==w.current)return;if(!T.sucesso)throw new Error("Falha no carregamento");T.sucesso&&(z(T.comissoes||[]),J(T.resumo||{}),T.codigoAfiliado&&!ee&&(we(T.codigoAfiliado),l({codigoAfiliado:T.codigoAfiliado})))}catch{m.current&&b===w.current&&h(!0)}finally{m.current&&b===w.current&&(B(!1),ie(!1))}},[a,a?.email,ee,o.length]);s.useEffect(()=>{a?.email&&(a?.aceiteComissao||a?.codigoAfiliado||ye||!c)&&De()},[a?.aceiteComissao,a?.email,ye,c]);const Je=s.useCallback(async()=>{if(!(!a||D.current||!(a.aceiteComissao||ye))){D.current=!0,W(!0);try{const n=await pe.generateCode(a.email);if(!m.current)return;n.sucesso&&n.codigoAfiliado&&(we(n.codigoAfiliado),l({codigoAfiliado:n.codigoAfiliado}))}catch{}finally{m.current&&(D.current=!1,W(!1))}}},[a,a?.email,E,l]),ha=async()=>{if(!(I.current||!V||X)){if(!a){window.dispatchEvent(new CustomEvent("skull:require-login"));return}if(!a.email.trim()||!oe.trim()||!ce.trim()){r("Preencha os campos obrigatórios básicos (E-mail, WhatsApp e PIX)!","erro");return}if(!Fa(oe,K)){r("Informe um WhatsApp válido.","erro");return}I.current=!0,ne(!0);try{const n=Oa(K,oe),b={emailUsuario:a.email,whatsapp:n,facebook:t,instagram:g,chavePix:ce},T=await pe.acceptTerms(b);if(!m.current)return;if(T.sucesso){r("Bem-vindo ao programa de afiliados!","sucesso"),Ue(!0);const O=String(T.codigoAfiliado||T.codigo||"").trim().toUpperCase();l({aceiteComissao:!0,dataAceiteComissao:new Date().toISOString(),telefone:n,...O?{codigoAfiliado:O}:{}}),O&&we(O)}else r(T.mensagem||"Erro ao aceitar termos","erro")}catch{m.current&&r("Não foi possível ativar seu perfil. Tente novamente.","erro")}finally{m.current&&(I.current=!1,ne(!1))}}},ga=async()=>{if(!(!a||N.current)){N.current=!0,F(!0);try{const n=await pe.cancelMembership(a.email,"user","Cancelado pelo próprio usuário");if(!m.current)return;if(n.sucesso){const b=n.dataCancelamentoAfiliacao||new Date().toISOString();Ue(!1),we(null),Re(!1),aa.setItem("dataCancelamentoAfiliacao",b),r("Afiliação cancelada. Seu histórico continua disponível para auditoria.","sucesso"),l({aceiteComissao:!1,dataCancelamentoAfiliacao:b,afiliacaoCanceladaPor:"user",motivoCancelamentoAfiliacao:"Cancelado pelo próprio usuário"})}else r(n.mensagem||"Erro ao cancelar afiliação","erro")}catch{m.current&&r("Erro de conexão ao cancelar afiliação","erro")}finally{m.current&&(N.current=!1,F(!1))}}},ba=async()=>{if(!ee)return;const n=await qe(ee);if(m.current){if(!n){r("Não foi possível copiar o código.","erro");return}Z(!0),r("Código copiado!","sucesso"),setTimeout(()=>{m.current&&Z(!1)},2e3)}},va=async()=>{if(!ee)return;const n=`🔥 Use meu cupom *${ee}* para ganhar desconto na Skull Legion!

Digite o código no carrinho ao finalizar sua compra.`;if(Ha())try{await navigator.share({title:"Skull Legion – Cupom de Desconto",text:n});return}catch{}const b=await qe(n);r(b?"Mensagem copiada para compartilhar!":"Não foi possível copiar a mensagem.",b?"sucesso":"erro")},S=s.useMemo(()=>{if(M.totalGerado!==void 0)return{total:M.totalGerado||0,pendente:M.totalPendente||0,liberado:M.totalLiberado||0,pago:M.totalPago||0,count:o.length};const b=pe.summarizeCommissions(o);return{total:b.totalGerado,pendente:b.totalPendente,liberado:b.totalLiberado,pago:b.totalPago,count:o.length}},[o,M]),Qe=s.useMemo(()=>{const n=[],b=new Date().getFullYear();let O=new Date().getMonth()+1,Ze=b;for(let se=0;se<12;se++)n.unshift(`${String(O).padStart(2,"0")}/${Ze}`),O--,O===0&&(O=12,Ze--);const be=new Map;return o.forEach(se=>{if(se.status==="CANCELADO")return;const ea=new Date(se.dataGeracao||Date.now()),Ce=String(ea.getMonth()+1).padStart(2,"0")+"/"+ea.getFullYear();be.has(Ce)||be.set(Ce,{mesAno:Ce,totalReal:0}),be.get(Ce).totalReal+=Number(se.valorComissao)||0}),n.map(se=>be.has(se)?be.get(se):{mesAno:se,totalReal:0})},[o]),ae=!!(a?.aceiteComissao||ye);return c?e.jsx("div",{className:"store-interface affiliate-page w-full flex flex-col bg-light dark:bg-dark",children:e.jsx("div",{className:"sk-shell flex-1 pb-6 pt-2",children:e.jsxs("div",{className:"home-flow",children:[e.jsx(Ns,{user:a,isAfiliado:ae}),e.jsxs("section",{className:"aff-section","aria-label":"Código e resumo de comissões",children:[e.jsxs("header",{className:"sk-section__head",children:[e.jsxs("span",{className:"sk-eyebrow sk-eyebrow--accent",children:[e.jsx(_,{className:"fas fa-ticket-alt"}),ae?"Gestão e Repasses":"Comece Agora"]}),e.jsx("h2",{className:"sk-title",children:ae?"Seu Código e Saldos":"Seu Código de Indicação"}),e.jsx("p",{className:"sk-lead",children:ae?"Compartilhe seu cupom exclusivo e acompanhe seus saldos acumulados e repasses via PIX.":"Ative seu perfil gratuitamente para liberar seu cupom exclusivo e receber comissões via PIX."})]}),e.jsxs("div",{className:"aff-duo",children:[e.jsx(le,{icon:e.jsx(Xe,{size:16}),title:"Seu código exclusivo",sub:"Válido para produtos pagos na loja.",divided:!0,footer:e.jsx(R,{tone:"info",icon:e.jsx(_,{className:"fas fa-keyboard"}),children:"O desconto e a comissão são validados quando o cliente digita o código no carrinho e clica em aplicar."}),children:e.jsx("div",{className:"sk-stack-sm",children:ee?e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"sk-input sk-input--value aff-code",children:ee}),e.jsx(v,{block:!0,variant:Q?"primary":"secondary",onClick:ba,icon:Q?e.jsx(ge,{size:16}):e.jsx(Be,{size:16}),children:Q?"Código copiado":"Copiar código"}),e.jsx(v,{block:!0,variant:"ghost",onClick:va,icon:e.jsx(os,{size:14}),children:"Compartilhar com clientes"})]}):e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"sk-input sk-input--value aff-code aff-code--ghost",children:E?"Gerando…":"SKL-XXXXXX"}),!E&&(a?e.jsx(v,{block:!0,onClick:Je,icon:e.jsx(ts,{size:14}),children:"Gerar meu código"}):e.jsx(v,{block:!0,onClick:()=>window.dispatchEvent(new CustomEvent("skull:require-login")),icon:e.jsx(Ie,{size:14}),children:"Entrar para gerar código"}))]})})}),ae?e.jsxs("div",{className:"aff-summary-stack",children:[e.jsxs("div",{className:"sk-stat-grid",children:[e.jsx(L,{label:"Saldo Liberado",value:d(S.liberado),icon:Ae,trend:"no próximo repasse PIX"}),e.jsx(L,{label:"Saldo Pendente",value:d(S.pendente),icon:ze,trend:"aguardando liberação"}),e.jsx(L,{label:"Já Pago",value:d(S.pago),icon:ge,trend:"transferido via PIX"}),e.jsx(L,{label:"Total Gerado",value:d(S.total),icon:ra,trend:`${S.count} ${S.count===1?"venda":"vendas"}`})]}),e.jsxs("div",{className:"sk-row aff-toolbar",children:[e.jsxs("button",{type:"button",className:"aff-metrics-drawer-toggle",onClick:()=>Ye(n=>!n),"aria-expanded":me,children:[e.jsx(_,{className:"fas fa-chart-line"}),e.jsx("span",{children:me?"Ocultar métricas e gráficos":"Ver gráficos e métricas"}),e.jsx(_,{className:`fas fa-chevron-down aff-metrics-chevron ${me?"is-open":""}`})]}),e.jsx(v,{variant:"ghost",size:"sm",onClick:()=>De(!1),disabled:U,icon:e.jsx(rs,{size:14,className:U?"animate-spin":""}),children:"Atualizar"}),e.jsx(v,{variant:"danger",size:"sm",onClick:()=>Re(!0),disabled:u,icon:u?e.jsx(ca,{size:14,className:"animate-spin"}):e.jsx(cs,{size:14}),children:"Cancelar afiliação"})]})]}):e.jsx("div",{className:"aff-summary-stack",children:e.jsx(le,{icon:e.jsx(Ae,{size:16}),title:"Repasses mensais via PIX",sub:"Transparência total em cada indicação confirmada.",divided:!0,children:e.jsxs("div",{className:"sk-stack-sm",children:[e.jsx(R,{tone:"info",icon:e.jsx(_,{className:"fas fa-circle-info"}),children:"Comissões de "+String($?.commissionPct||10)+"% pagas todo dia 1º de cada mês via PIX na sua chave cadastrada."}),e.jsx("div",{className:"sk-row aff-toolbar",children:e.jsxs("button",{type:"button",className:"aff-metrics-drawer-toggle",onClick:()=>Ye(n=>!n),"aria-expanded":me,children:[e.jsx(_,{className:"fas fa-chart-line"}),e.jsx("span",{children:me?"Ocultar métricas e gráficos":"Ver gráficos e métricas"}),e.jsx(_,{className:`fas fa-chevron-down aff-metrics-chevron ${me?"is-open":""}`})]})})]})})})]}),me&&e.jsxs("div",{className:"aff-metrics-drawer",children:[!ae&&e.jsxs("div",{className:"sk-stat-grid",children:[e.jsx(L,{label:"Saldo Liberado",value:d(S.liberado),icon:Ae,trend:"no próximo repasse PIX"}),e.jsx(L,{label:"Saldo Pendente",value:d(S.pendente),icon:ze,trend:"aguardando liberação"}),e.jsx(L,{label:"Já Pago",value:d(S.pago),icon:ge,trend:"transferido via PIX"}),e.jsx(L,{label:"Total Gerado",value:d(S.total),icon:ra,trend:`${S.count} ${S.count===1?"venda":"vendas"}`})]}),e.jsx(le,{icon:e.jsx(_,{className:"fas fa-crosshairs"}),title:"Métricas de Vendas",sub:"Desempenho detalhado das suas indicações.",divided:!0,children:e.jsxs("div",{className:"sk-stat-grid",children:[e.jsx(L,{label:"Compradores",value:String(new Set(o.map(n=>n.emailComprador||n.idVenda)).size||S.count),icon:ls,trend:"clientes únicos indicados"}),e.jsx(L,{label:"Vendas",value:String(S.count),icon:ma,trend:"pedidos confirmados"}),e.jsx(L,{label:"Ticket médio",value:d(S.count>0?o.reduce((n,b)=>n+(Number(b.valorVenda)||0),0)/S.count:0),icon:ds,trend:"por venda indicada"}),e.jsx(L,{label:"Comissão média",value:d(S.count>0?S.total/S.count:0),icon:ge,trend:"por venda confirmada"})]})}),e.jsx(le,{icon:e.jsx(_,{className:"fas fa-chart-area"}),title:"Evolução dos Ganhos",badge:e.jsx(de,{tone:"neutral",children:"Últimos 12 meses"}),divided:!0,children:Qe.some(n=>n.totalReal>0)?e.jsx(ps,{width:"100%",height:220,children:e.jsxs(us,{data:Qe,margin:za,children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:"commissionsArea",x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"5%",stopColor:ve.accent,stopOpacity:.8}),e.jsx("stop",{offset:"95%",stopColor:ve.accent,stopOpacity:0})]})}),e.jsx(fs,{dataKey:"mesAno",tickFormatter:Ea,...na,dy:10}),e.jsx(xs,{tickFormatter:$a,...na,width:Pa}),e.jsx(hs,{strokeDasharray:"3 3",vertical:!1,stroke:ve.grid}),e.jsx(gs,{cursor:{fill:ve.cursor},content:({active:n,payload:b,label:T})=>n&&b?.length?e.jsx(Ma,{label:Ta(String(T)),value:d(b[0].value)}):null}),e.jsx(bs,{type:"monotone",dataKey:"totalReal",stroke:ve.accent,strokeWidth:3,fillOpacity:1,fill:"url(#commissionsArea)",animationDuration:1500})]})}):e.jsx(Oe,{icon:"fa-chart-area",title:"Sem histórico no momento",description:"As vendas confirmadas com o seu código alimentarão este gráfico."})}),p.length>0&&e.jsx(le,{icon:e.jsx(_,{className:"fas fa-trophy"}),title:"Ranking da Semana",badge:e.jsx(de,{tone:"neutral",children:"Volume de comissão"}),divided:!0,children:e.jsx("ol",{className:"sk-list",children:p.slice(0,10).map((n,b)=>{const T=n.email.toLowerCase()===(a?.email||"").toLowerCase(),O=["🥇","🥈","🥉"];return e.jsxs("li",{className:"sk-list-item",children:[e.jsx("span",{className:"sk-card__icon","aria-hidden":!0,children:O[b]||`${b+1}`}),e.jsxs("span",{className:"sk-list-item__body",children:[e.jsxs("span",{className:"sk-list-item__title",children:[n.nome||n.email.split("@")[0],T&&e.jsxs(e.Fragment,{children:[" ",e.jsx(de,{tone:"accent",children:"Você"})]})]}),e.jsxs("span",{className:"sk-list-item__desc",children:[n.vendas," ",n.vendas===1?"venda":"vendas"]})]}),e.jsxs("span",{className:"aff-right",children:[e.jsx("span",{className:"sk-metric__value sk-metric__value--sm",children:d(n.totalComissao)}),e.jsxs("span",{className:"sk-list-item__desc",children:[d(n.totalPago)," ","pago"]})]})]},n.email)})})})]})]}),e.jsx("div",{className:"aff-calculator-section",children:e.jsxs("details",{className:"aff-projection store-guide",open:ae?void 0:!0,children:[e.jsxs("summary",{children:[e.jsx(_,{className:"fas fa-calculator"}),e.jsx("span",{children:"Simulador de Ganhos — projete seu potencial de comissão mensal e anual"}),e.jsx(_,{className:"fas fa-chevron-down store-guide__chevron"})]}),e.jsx("div",{className:"store-guide__body",children:e.jsx(ua,{idPrefix:ae?"comissoes-afiliado":"comissoes-preview"})})]})}),e.jsx(Ya,{isOpen:xa,closeOnConfirm:!1,busy:u,onClose:()=>{N.current||Re(!1)},onConfirm:()=>{ga()},title:"Cancelar sua afiliação?",message:e.jsxs(e.Fragment,{children:["Seu código deixa de validar novas vendas"," ",e.jsx("strong",{children:"imediatamente"}),". O histórico permanece salvo e você pode reativar quando quiser."]}),confirmText:"Cancelar afiliação",cancelText:"Continuar afiliado",isDanger:!0}),!a||!ae?a?e.jsx(ia,{className:"aff-section",id:"termo-compromisso","aria-label":"Ativar perfil de colaborador",children:e.jsx(oa,{icon:e.jsx(la,{size:16}),title:"Ative seu perfil de colaborador",sub:"Preencha seus dados de repasse abaixo para receber na hora o seu código exclusivo.",open:He,onToggle:()=>Ke(n=>!n),toggleLabel:"Expandir formulário de ativação de colaborador",children:e.jsxs("div",{className:"sk-stack",children:[X&&e.jsx(R,{tone:"danger",children:"A reativação do seu perfil depende da administração. Entre em contato com o suporte."}),e.jsxs("div",{className:"sk-split",children:[e.jsxs(Y,{label:"E-mail da conta",htmlFor:"affiliate-email",children:[e.jsx(ue,{id:"affiliate-email",type:"email",value:x,readOnly:!0,disabled:!0,placeholder:"voce@exemplo.com"}),e.jsx("p",{className:"sk-field__hint",children:"A afiliação usa obrigatoriamente o e-mail verificado da sua sessão."})]}),e.jsx(Y,{label:"WhatsApp",htmlFor:"affiliate-whatsapp",children:e.jsx(Wa,{id:"affiliate-whatsapp",ddi:K,value:oe,onDdiChange:fe,onValueChange:i,disabled:P,required:!0})})]}),e.jsx(Y,{label:"Chave PIX para recebimento",htmlFor:"affiliate-pix",children:e.jsx(ue,{id:"affiliate-pix",type:"text",disabled:P,value:ce,onChange:n=>te(n.target.value),placeholder:"E-mail, CPF, celular ou chave aleatória"})}),e.jsxs("details",{className:"aff-contacts",children:[e.jsx("summary",{children:"Contatos opcionais"}),e.jsxs("div",{className:"sk-split",children:[e.jsx(Y,{label:"Facebook (opcional)",htmlFor:"affiliate-facebook",children:e.jsx(ue,{id:"affiliate-facebook",type:"text",disabled:P,value:t,onChange:n=>f(n.target.value),placeholder:"Link do perfil"})}),e.jsx(Y,{label:"Instagram (opcional)",htmlFor:"affiliate-instagram",children:e.jsx(ue,{id:"affiliate-instagram",type:"text",disabled:P,value:g,onChange:n=>re(n.target.value),placeholder:"@seu_perfil"})})]}),e.jsx(R,{tone:"info",icon:e.jsx(_,{className:"fas fa-bullhorn"}),children:"As redes sociais são opcionais. Se precisarmos confirmar um repasse PIX, falamos com você pelo WhatsApp ou por elas."})]}),e.jsxs("label",{className:"aff-terms",children:[e.jsx("input",{type:"checkbox",checked:V,disabled:P,onChange:n=>H(n.target.checked)})," ",e.jsx("span",{children:"Li e aceito as regras do programa de comissões."})]}),e.jsx(R,{tone:"warn",icon:e.jsx(ms,{size:14}),children:"Integridade é inegociável: má conduta encerra a afiliação e o acesso à plataforma."}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",paddingTop:10},children:e.jsx(v,{size:"sm",onClick:ha,disabled:P||X||!V||!a.email.trim()||!oe.trim()||!ce.trim(),icon:P?e.jsx(ca,{size:14,className:"animate-spin"}):e.jsx(Ie,{size:14}),children:P?"Ativando…":"Ativar meu perfil de colaborador"})})]})})}):e.jsx(ia,{className:"aff-section",id:"termo-compromisso","aria-label":"Entrar para ativar",children:e.jsx(oa,{icon:e.jsx(la,{size:16}),title:"Entre para ativar seu perfil",sub:"A ativação leva dois minutos e usa o e-mail verificado da sua conta. Criar conta é grátis.",open:He,onToggle:()=>Ke(n=>!n),toggleLabel:"Expandir ativação de perfil",children:e.jsxs("div",{className:"sk-stack",children:[e.jsx(R,{tone:"info",icon:e.jsx(_,{className:"fas fa-circle-info"}),children:"Com a conta ativa, você recebe seu código exclusivo na hora e acompanha cada venda, saldo e repasse por aqui."}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",paddingTop:8},children:e.jsx(v,{size:"sm",icon:e.jsx(Ie,{size:14}),onClick:()=>window.dispatchEvent(new CustomEvent("skull:require-login")),children:"Entrar ou criar conta grátis"})})]})})}):null,a?.aceiteComissao&&a.codigoAfiliado&&e.jsx(ws,{user:a,products:y,cart:j,showNotify:r}),ae?e.jsx(le,{icon:e.jsx(ze,{size:16}),title:"Histórico de comissões",badge:e.jsxs(de,{tone:"neutral",children:[o.length," ","registros"]}),divided:!0,children:C?e.jsx($e,{label:"Carregando suas comissões…"}):q?e.jsx(R,{tone:"danger",children:"Não foi possível carregar suas comissões. Use Atualizar para tentar novamente."}):o.length===0?e.jsx(Oe,{icon:"fa-receipt",title:"Nenhuma comissão registrada",description:"Compartilhe o seu código — cada venda confirmada aparece aqui."}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"sk-table-wrap hidden md:block",children:e.jsxs("table",{className:"sk-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:"Venda"}),e.jsx("th",{scope:"col",children:"Situação"}),e.jsx("th",{scope:"col",children:"Datas"}),e.jsx("th",{scope:"col",className:"aff-right",children:"Sua comissão"})]})}),e.jsx("tbody",{children:o.map(n=>e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{className:"sk-list-item__title",children:n.id}),e.jsxs("div",{className:"sk-list-item__desc",children:["Venda original:"," ",d(Number(n.valorVenda))]})]}),e.jsx("td",{children:e.jsx(Te,{status:n.status})}),e.jsxs("td",{children:[e.jsxs("div",{className:"sk-text-xs",children:["Gerada em"," ",xe(n.dataGeracao)]}),e.jsx("div",{className:"sk-list-item__desc",children:n.status==="PAGO"&&n.detalhesPagamento?"Paga em "+String(xe(n.detalhesPagamento.dataPagamento||"")):"Prevista para "+String(xe(String(n.dataPagamentoPrevista||"")))})]}),e.jsxs("td",{className:"aff-right",children:[e.jsx("div",{className:"sk-metric__value sk-metric__value--sm",children:d(Number(n.valorComissao))}),e.jsx("div",{className:"sk-list-item__desc",children:n.tipoComissao==="percentual"?String(n.valorAplicado)+"% do valor pago":"Valor fixo"})]})]},n.id))})]})}),e.jsx("ul",{className:"sk-list md:hidden",children:o.map(n=>e.jsx("li",{className:"sk-list-item aff-history-item",children:e.jsxs("span",{className:"sk-list-item__body",children:[e.jsxs("span",{className:"sk-row aff-spread",children:[e.jsx("span",{className:"sk-list-item__title",children:n.id}),e.jsx(Te,{status:n.status})]}),e.jsxs("span",{className:"sk-list-item__desc",children:["Venda de ",d(Number(n.valorVenda))," · ",xe(n.dataGeracao)]}),e.jsx("span",{className:"sk-metric__value sk-metric__value--sm",children:d(Number(n.valorComissao))}),n.status==="PAGO"&&n.detalhesPagamento&&e.jsxs("span",{className:"sk-list-item__desc",children:["Recibo processado em ",xe(n.detalhesPagamento.dataPagamento||"")]})]})},n.id))})]})}):null,e.jsxs("section",{className:"aff-section aff-faq-section","aria-label":"Dúvidas Frequentes",children:[e.jsxs("header",{className:"sk-section__head",children:[e.jsxs("span",{className:"sk-eyebrow sk-eyebrow--accent",children:[e.jsx(_,{className:"fas fa-circle-info"}),"Regras Oficiais"]}),e.jsx("h2",{className:"sk-title aff-section-title",children:"Dúvidas Frequentes"}),e.jsx("p",{className:"sk-lead",children:"Tudo o que vale para o uso do seu código, validação no carrinho e repasse mensal via PIX."})]}),e.jsx(We,{})]})]})})}):e.jsxs("div",{className:"store-interface affiliate-page sk-shell sk-stack-sm",children:[e.jsx("h1",{className:"sk-title",children:"Extrato de comissões"}),e.jsx("p",{children:"Novas indicações estão indisponíveis. Seus valores já adquiridos e repasses mensais via PIX permanecem preservados."}),a?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"sk-stat-grid",children:[e.jsx(L,{label:"Saldo Liberado",value:d(S.liberado),icon:Ae,trend:"no próximo repasse PIX"}),e.jsx(L,{label:"Saldo Pendente",value:d(S.pendente),icon:ze,trend:"aguardando liberação"}),e.jsx(L,{label:"Já Pago",value:d(S.pago),icon:ge,trend:"transferido via PIX"})]}),e.jsx(v,{variant:"secondary",disabled:U||C,onClick:()=>void De(!1),children:"Atualizar extrato"}),e.jsx("a",{className:"sk-btn sk-btn--secondary",href:`${_a.contact.href}?subject=${encodeURIComponent("Solicitação de repasse de comissões")}`,children:"Solicitar repasse ao suporte"}),C?e.jsx($e,{label:"Carregando suas comissões…"}):q?e.jsx(R,{tone:"danger",children:"Não foi possível carregar seu extrato. Tente atualizar novamente."}):e.jsx("ul",{className:"sk-list",children:o.map(n=>e.jsxs("li",{className:"sk-list-item",children:[e.jsxs("span",{children:[xe(n.dataGeracao)," · ",d(Number(n.valorComissao))]}),e.jsx(Te,{status:n.status})]},n.id))}),!C&&!q&&!o.length&&e.jsx("p",{children:"Nenhuma comissão registrada."})]}):e.jsx("p",{children:"Entre na sua conta para consultar seu extrato."})]})},Zs=a=>e.jsx(Ss,{...a},a.user?.uid||a.user?.email||"guest");export{ua as AffiliateEarningsSimulator,fa as AffiliateFAQItem,Cs as AffiliateProgramGuide,We as AffiliateProgramGuideBody,Ns as CommissionUserHero,Qs as CreatorSelectionPreview,ws as CreatorSelectionsPanel,Zs as MyCommissions,L as StatCard};
