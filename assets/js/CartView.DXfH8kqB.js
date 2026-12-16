const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./StoreSyncCoordinator.BMWqdj7A.js","./CacheSystem.BlYiR7ei.js","./catalogBoot.KR_NLrjR.js","./index.DYPNt2P_.js","./vendor-react.Bxpvzt8v.js","./WhatsAppInput.Cpcsakkm.js","./VipCore.B6CfFjZ3.js","./index.Duv19g9w.js","./imageConfig.XX4sFIO2.js","./vendor-icons.CvEvf9UJ.js"])))=>i.map(i=>d[i]);
import{_ as bt}from"./catalogBoot.KR_NLrjR.js";import{j as e,r as t}from"./vendor-react.Bxpvzt8v.js";import{M as ar,C as or}from"./Modal.B767-ciR.js";import{a as ir}from"./auth.CdFZ4nU7.js";import{F as p,c as sr,u as it,V as lr}from"./index.Duv19g9w.js";import{a as cr}from"./AppProviders.DRNLbsAO.js";import{t as ze,s as h,S as V,A as st,F as lt}from"./index.DYPNt2P_.js";import{f as me,B as dr,v as mr,a as ct,e as dt,w as mt,d as pr,x as ur,u as gr,F as pt,r as xr}from"./VipCore.B6CfFjZ3.js";import{CatalogOrchestrator as pn}from"./CatalogOrchestrator.B1BOVEYD.js";import{C as Pe,q as Kn,B as fr,G as ut,v as hr,e as br,j as Qn,S as gt,k as vt,z as kt}from"./PublicGasCatalog.DokPnHj3.js";import{U as vr,a as kr}from"./AuthOrchestrator.TOZRmbRZ.js";import{u as yt,F as Pn,e as Ae}from"./PlatformCore.DX1yfujw.js";import{A as _t,a as en,C as xt,u as wt}from"./AffiliateOrchestrator.CJF_QDoe.js";import{q as yr,P as _r}from"./CatalogTaxonomyCore.Cq-rjMRT.js";import"./mockBackend.prod-stub.Bz344fPz.js";import{w as wr,F as Cr}from"./imageConfig.XX4sFIO2.js";import"./AuthService.But-bMPe.js";import{u as jr}from"./useProductImage.kx78Sc5v.js";import"./SettingsService.BD_qT9rt.js";import{a_ as Nr,bp as ft,h as Pr,A as Jn,G as Sr}from"./vendor-icons.CvEvf9UJ.js";import"./useOverlayLayer.Dd7T5TcH.js";import"./ProductsService.ByFtRBSD.js";import"./CacheSystem.BlYiR7ei.js";import"./OrdersService.C0003XBS.js";import"./PaymentGatewayClient.BvISiQ3m.js";import"./ethicalHackerShield.DtunV1P1.js";const zr=`/* skull-style-rev:checkout:mxpoyqus */
:root {
  --ml-blue:         var(--sk-ds-accent);
  --ml-blue-hover:   var(--sk-ds-accent-strong);
  --ml-green:        var(--sk-ds-accent);
  --ml-green-light:  var(--sk-ds-accent-strong);
  --ml-text:         var(--sk-ds-t1);
  --ml-text-sec:     var(--sk-ds-t2);
  --ml-muted:        var(--sk-ds-t3);
  --ml-faint:        color-mix(in srgb, var(--sk-palette-neutral-000000) 5%, transparent);
  --ml-page:         var(--sk-ds-page);
  --ml-card:         var(--sk-ds-surface);
  --ml-soft:         var(--sk-ds-inset);
  --ml-border:       var(--sk-ds-line);
  --ml-border-focus: var(--sk-ds-accent);
  --ml-shadow:       0 4px 20px color-mix(in srgb, var(--sk-palette-neutral-000000) 5%, transparent);
  --ml-shadow-hover: 0 8px 30px color-mix(in srgb, var(--sk-palette-neutral-000000) 8%, transparent);
  --ml-radius:       16px;
  --ml-radius-sm:    12px;
  --ml-font:         "Montserrat", "Inter", -apple-system, sans-serif;
  --ml-font-heading: "Montserrat", "Inter", sans-serif;
  --ml-font-money:   var(--sk-font-heading);
  --ml-trust-green:  var(--sk-ds-accent);
  --ml-cta-glow:     var(--sk-ds-accent-glow);
}

html.dark {
  --ml-faint:        color-mix(in srgb, var(--sk-palette-neutral-ffffff) 6%, transparent);
  --ml-shadow:       0 8px 32px color-mix(in srgb, var(--sk-palette-neutral-000000) 65%, transparent);
  --ml-shadow-hover: 0 12px 40px var(--sk-ds-accent-soft);
}

.ml-checkout {
  width: 100%;
  min-width: 0;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--ml-page);
  color: var(--ml-text);
  font-family: var(--ml-font);
  font-size: 14px;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  -webkit-tap-highlight-color: transparent;
  overflow-x: hidden;
}

.ml-checkout__shell {

  width: 100%;
  max-width: var(--rv-page-max, 1312px);
  margin-inline: auto;

  padding-inline: clamp(12px, 3vw, 28px);
  box-sizing: border-box;
}

.ml-checkout__shell {
  padding-block: 0 24px;
  flex: 1 1 auto;
}

.ml-checkout__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 0.95fr);
  gap: clamp(16px, 2vw, 28px);
  align-items: start;
  min-width: 0;
  width: 100%;
}

@media (min-width: 861px) {
  .ml-checkout__grid[data-logged="true"] {
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  }
}

.ml-main-stack {
  display: grid;
  gap: 10px;
  min-width: 0;
  width: 100%;
  align-self: start;
}

.ml-side-stack {
  display: grid;
  gap: 10px;
  min-width: 0;
  width: 100%;
  align-self: start;
}

.ml-side-stack__sticky {
  position: sticky;
  top: 24px;
  display: grid;
  gap: 20px;
  min-width: 0;
}

.ml-page-subtitle {
  max-width: 720px;
  margin: 2px 0 0;
  color: var(--sk-ds-t3, var(--ml-muted));
  font-size: var(--sk-text-xs, 0.75rem);
  font-weight: 500;
  line-height: 1.5;
}

.ml-card {
  background: var(--ml-card);
  border: 1px solid var(--ml-border);
  border-radius: var(--ml-radius);
  box-shadow: var(--ml-shadow);
  overflow: hidden;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.ml-card:hover {
  box-shadow: var(--ml-shadow-hover);
}

html.dark .ml-card,
html.dark .ml-summary,
html.dark .ml-payment-card,
html.dark .ml-approved__card {
  background-color: color-mix(in srgb, var(--sk-palette-neutral-0c0c0e) 88%, transparent);
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--sk-accent) 5%, transparent) 0%, color-mix(in srgb, var(--sk-palette-indigo-060608) 95%, transparent) 100%);
  border-color: color-mix(in srgb, var(--sk-accent) 22%, transparent);
  box-shadow: 0 8px 32px color-mix(in srgb, var(--sk-palette-neutral-000000) 65%, transparent), inset 0 0 20px color-mix(in srgb, var(--sk-accent) 3%, transparent);
}

html.dark .ml-card:hover,
html.dark .ml-summary:hover,
html.dark .ml-payment-card:hover {
  border-color: color-mix(in srgb, var(--sk-accent) 45%, transparent);
  box-shadow: 0 10px 36px color-mix(in srgb, var(--sk-palette-neutral-000000) 75%, transparent), 0 0 24px color-mix(in srgb, var(--sk-accent) 15%, transparent);
}

html.dark .ml-card__header,
html.dark .ml-summary__header {
  background: transparent;
  border-color: var(--ml-border);
}

.ml-card__header {
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px solid var(--ml-border);
  background: var(--ml-card);
}

.ml-card__title {
  margin: 0;
  color: var(--ml-text);
  font-family: var(--ml-font);
  font-size: 13px;
  line-height: 1.3;
  font-weight: 700;
  letter-spacing: -0.01em;
  display: flex;
  align-items: center;
  gap: 6px;
}

.ml-card__count {
  color: var(--ml-muted);
  font-family: var(--ml-font-heading);
  font-size: 11.5px;
  font-weight: 700;
  background: var(--ml-soft);
  padding: 2px 9px;
  border-radius: 20px;
  border: 1px solid var(--ml-border);
}

.ml-link-button {
  color: var(--ml-blue);
  font-size: 12.5px;
  font-weight: 600;
  border: 0;
  background: transparent;
  padding: 0;
  cursor: pointer;
  transition: opacity 0.15s;
}

.ml-link-button:hover {
  opacity: 0.75;
}

.ml-item {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr) auto;
  gap: 10px 14px;
  padding: 12px 16px;
  border-top: 1px solid var(--ml-border);
  align-items: center;
  transition: background 0.15s;
}

.ml-item:first-child {
  border-top: 0;
}

.ml-item:hover {
  background: var(--ml-soft);
}

html.dark .ml-item:hover {
  background: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 2.5%, transparent);
}

.ml-item__image {
  width: 56px;
  height: 56px;
  border-radius: var(--sk-r-sm, 6px);
  background: var(--ml-soft);
  border: 1px solid var(--ml-border);
  overflow: hidden;
  flex-shrink: 0;
  position: relative;
  align-self: center;
}

html.dark .ml-item__image {
  background-color: color-mix(in srgb, var(--sk-palette-neutral-000000) 60%, transparent);
  border-color: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 6%, transparent);
}

.ml-item__image img {
  width: 100%;
  height: 100%;
  -o-object-fit: cover;
     object-fit: cover;
  display: block;
}

.ml-item__main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
}

.ml-item__side {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  min-width: 5.5rem;
}

.ml-item__pricing {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  font-variant-numeric: tabular-nums;
}

.ml-badge {
  display: inline-flex;
  width: -moz-fit-content;
  width: fit-content;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 10.5px;
  line-height: 1;
  font-weight: 700;
  margin-bottom: 6px;
  letter-spacing: 0.03em;
}

.ml-badge--orange {
  color: var(--sk-palette-neutral-ffffff);
  background: linear-gradient(135deg, var(--sk-palette-red-ff5e22), var(--sk-palette-red-ff8c38));
}

.ml-badge--green {
  color: var(--ml-trust-green);
  background: color-mix(in srgb, var(--sk-palette-green-00a650) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--sk-palette-green-00a650) 15%, transparent);
}

.ml-item__name {
  margin: 0;
  color: var(--ml-text);
  font-family: var(--ml-font);
  font-size: 14px;
  line-height: 1.35;
  font-weight: 650;
  letter-spacing: -0.012em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}

.ml-item__meta {
  margin: 0;
  color: var(--ml-muted);
  font-family: var(--ml-font);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.005em;
}

.ml-item__sublist {
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 4px;
  width: 100%;
  color: var(--ml-muted);
  font-size: 12px;
}

.ml-item__sub {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
}

.ml-item__sub-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ml-item__sub-price {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}

.ml-price-old {
  color: var(--ml-muted);
  text-decoration: line-through;
  font-weight: 400;
}

.ml-price-green {
  color: var(--ml-trust-green);
  font-weight: 700;
}

.ml-price-vip {
  color: var(--sk-ds-premium);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.ml-summary__vip-row > span {
  color: var(--sk-ds-premium);
  font-weight: 600;
}

.ml-item__coupon-note {
  margin: 7px 0 0;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ml-trust-green);
  background: color-mix(in srgb, var(--sk-palette-green-00a650) 8%, transparent);
  border: 1px solid color-mix(in srgb, var(--sk-palette-green-00a650) 16%, transparent);
  border-radius: 5px;
  padding: 4px 7px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.25;
}

.ml-item__coupon-note i {
  font-size: 9px;
}

.ml-money {
  display: inline-flex;
  align-items: flex-start;
  gap: 2px;
  color: var(--ml-text);
  font-weight: 800;
  letter-spacing: -0.01em;
  white-space: nowrap;
  font-family: var(--ml-font-money);
  font-variant-numeric: tabular-nums;
}

.ml-money--sm { font-size: 13px; }
.ml-money--md { font-size: 17px; }
.ml-money--lg {
  font-size: 24px;
  text-shadow: 0 0 16px color-mix(in srgb, var(--sk-accent) 30%, transparent);
}

html.dark .ml-money--lg {
  color: var(--ml-green);
  text-shadow: 0 0 20px color-mix(in srgb, var(--sk-accent) 45%, transparent);
}

.ml-money__cents {
  font-size: 0.62em;
  line-height: 1.2;
  margin-top: 0.18em;
  font-weight: 700;
}

.ml-remove {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 40px;
  min-height: 40px;
  padding: 0 10px;
  border-radius: var(--sk-r-sm, 6px);
  border: 1px solid var(--ml-border);
  background: var(--ml-card);
  color: var(--ml-muted);
  cursor: pointer;
  font-family: var(--ml-font);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.01em;
  line-height: 1;
  transition: color 0.15s, background 0.15s, border-color 0.15s, box-shadow 0.15s;
}

.ml-remove i {
  font-size: 13px;
  line-height: 1;
}

.ml-remove__label {
  display: none;
}

.ml-remove:hover,
.ml-remove:focus-visible {
  color: var(--sk-ds-danger);
  border-color: color-mix(in srgb, var(--sk-palette-red-ef4444) 35%, transparent);
  background: color-mix(in srgb, var(--sk-palette-red-ef4444) 8%, transparent);
  outline: none;
}

.ml-remove:active {
  transform: scale(0.96);
}

html.dark .ml-remove {
  background: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 3%, transparent);
  border-color: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 10%, transparent);
}

html.dark .ml-remove:hover,
html.dark .ml-remove:focus-visible {
  color: var(--sk-ds-danger);
  border-color: color-mix(in srgb, var(--sk-palette-red-f87171) 40%, transparent);
  background: color-mix(in srgb, var(--sk-palette-red-f87171) 10%, transparent);
}

@media (min-width: 640px) {
  .ml-remove {
    min-width: auto;
    padding: 0 12px;
    height: 36px;
    min-height: 36px;
  }

  .ml-remove__label {
    display: inline;
  }
}

html.dark .ml-coupon input,
html.dark .ml-copy-row input {
  background-color: var(--sk-palette-neutral-0c0c0e);
  border-color: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 7%, transparent);
}

.ml-option-title {
  color: var(--ml-text);
  font-size: 14px;
  line-height: 1.25;
  font-weight: 600;
}

.ml-option-desc {
  margin-top: 3px;
  color: var(--ml-muted);
  font-size: 12.5px;
  line-height: 1.4;
}

.ml-coupon {
  padding: 10px 14px;
}

.ml-affiliate-referral {
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
  padding: 13px 14px;
  border-radius: var(--sk-r-sm, 6px);
  border: 1px solid color-mix(in srgb, var(--sk-palette-orange-f59e0b) 32%, transparent);
  background:
    linear-gradient(135deg, color-mix(in srgb, var(--sk-palette-orange-f59e0b) 13%, transparent), color-mix(in srgb, var(--sk-palette-green-00a650) 7%, transparent)),
    var(--ml-card);
}

.ml-affiliate-referral__icon {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  color: var(--sk-palette-neutral-ffffff);
  background: linear-gradient(135deg, var(--sk-palette-orange-f59e0b), var(--sk-palette-red-ea580c));
  box-shadow: 0 8px 20px color-mix(in srgb, var(--sk-palette-orange-f59e0b) 22%, transparent);
}

.ml-affiliate-referral__body {
  min-width: 0;
}

.ml-affiliate-referral__body strong {
  display: block;
  color: var(--ml-text);
  font-size: 13.5px;
  font-weight: 800;
  line-height: 1.2;
}

.ml-affiliate-referral__body p {
  margin: 4px 0 0;
  color: var(--ml-muted);
  font-size: 12.2px;
  line-height: 1.35;
}

.ml-affiliate-referral__body span {
  color: var(--ml-text);
  font-weight: 800;
  background: color-mix(in srgb, var(--sk-palette-orange-f59e0b) 16%, transparent);
  border: 1px solid color-mix(in srgb, var(--sk-palette-orange-f59e0b) 24%, transparent);
  border-radius: 4px;
  padding: 1px 5px;
}

.ml-affiliate-referral__badge {
  color: var(--ml-trust-green);
  background: color-mix(in srgb, var(--sk-palette-green-00a650) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--sk-palette-green-00a650) 20%, transparent);
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 11px;
  font-weight: 800;
  white-space: nowrap;
}

.ml-affiliate-referral__button {
  min-height: 38px;
  padding-inline: 12px;
  white-space: nowrap;
}

.ml-affiliate-referral--applied {
  border-color: color-mix(in srgb, var(--sk-palette-green-00a650) 28%, transparent);
  background:
    linear-gradient(135deg, color-mix(in srgb, var(--sk-palette-green-00a650) 12%, transparent), color-mix(in srgb, var(--sk-palette-orange-f59e0b) 7%, transparent)),
    var(--ml-card);
}

.ml-affiliate-referral--applied .ml-affiliate-referral__icon {
  background: linear-gradient(135deg, var(--ml-trust-green), var(--ml-green-light));
  box-shadow: 0 8px 20px color-mix(in srgb, var(--sk-palette-green-00a650) 18%, transparent);
}

.ml-coupon__applied,
.ml-coupon__form {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ml-coupon__form {
  gap: 0;
}

.ml-coupon__form input {
  border-radius: 10px 0 0 10px;
  border-right: 0;
}

.ml-coupon__form .ml-button {
  border-radius: 0 10px 10px 0;
  min-width: 96px;
  min-height: 42px;
  white-space: nowrap;
}

.ml-coupon__applied {
  justify-content: space-between;
  padding: 12px 16px;
  border: 1.5px solid color-mix(in srgb, var(--sk-palette-green-00a650) 25%, transparent);
  background: color-mix(in srgb, var(--sk-palette-green-00a650) 6%, transparent);
  border-radius: var(--sk-r-sm, 6px);
}

html.dark .ml-coupon__applied {
  background: color-mix(in srgb, var(--sk-ds-accent) 6%, transparent);
  border-color: color-mix(in srgb, var(--sk-ds-accent) 20%, transparent);
}

.ml-coupon input {
  width: 100%;
  min-height: 42px;
  border: 1.5px solid var(--ml-border);
  border-radius: var(--sk-r-sm, 6px);
  padding: 0 12px;
  background: var(--ml-card);
  color: var(--ml-text);
  font-size: 13.5px;
  font-family: var(--ml-font);
  outline: 0;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.ml-coupon input:focus {
  border-color: var(--ml-border-focus);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--sk-ds-accent) 12%, transparent);
}

.ml-button {
  min-height: 52px;
  border: 0;
  border-radius: var(--sk-r-sm, 6px);
  padding: 0 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  font-family: var(--ml-font);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.01em;
  transition: background-color 0.18s, opacity 0.18s, transform 0.12s, box-shadow 0.18s;
  position: relative;
  overflow: hidden;
}

.ml-button::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 0%, transparent);
  transition: background 0.3s;
}
.ml-button:active::after {
  background: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 12%, transparent);
}

.ml-button:active {
  transform: scale(0.99);
}

.ml-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.ml-button--primary {
  background: linear-gradient(135deg, var(--ml-green) 0%, var(--ml-blue-hover) 100%);
  color: var(--sk-ds-on-accent);
  font-weight: 800;
  width: 100%;
  box-shadow: 0 4px 20px color-mix(in srgb, var(--sk-accent) 35%, transparent);
  font-size: 15.5px;
  letter-spacing: -0.01em;
  transition: background 0.18s ease, box-shadow 0.18s ease;
}

.ml-button--primary:hover:not(:disabled) {
  background: linear-gradient(135deg, var(--ml-green-light) 0%, var(--ml-green) 100%);
  box-shadow: 0 6px 28px color-mix(in srgb, var(--sk-accent) 50%, transparent);
  transform: none;
}

.ml-button--secondary {
  background: var(--ml-card);
  color: var(--ml-text);
  border: 1.5px solid var(--ml-border);
  font-weight: 700;
  transition: border-color 0.18s, background 0.18s, box-shadow 0.18s;
}

.ml-button--secondary:hover:not(:disabled) {
  border-color: var(--ml-green);
  background: color-mix(in srgb, var(--sk-accent) 6%, transparent);
}

html.dark .ml-button--secondary {
  background: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 4%, transparent);
  border-color: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 12%, transparent);
  color: var(--sk-palette-blue-f8fafc);
}

html.dark .ml-button--secondary:hover:not(:disabled) {
  border-color: var(--ml-green);
  background: color-mix(in srgb, var(--sk-accent) 10%, transparent);
}

.ml-button--green {

  background-color: var(--ml-green);
  background-image: none;
  color: var(--sk-ds-on-accent);
  font-weight: 800;
  width: 100%;
  box-shadow: 0 4px 16px color-mix(in srgb, var(--sk-accent) 28%, transparent);
}

.ml-button--green:hover:not(:disabled) {
  background-color: var(--ml-blue-hover);
  background-image: none;
}

.ml-warning {
  border: 1.5px solid color-mix(in srgb, var(--sk-palette-red-ef4444) 22%, transparent);
  background: color-mix(in srgb, var(--sk-palette-red-ef4444) 7%, transparent);
  color: var(--sk-ds-danger);
  border-radius: var(--sk-r-sm, 6px);
  padding: 14px 16px;
  font-size: 13px;
  line-height: 1.45;
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

html.dark .ml-warning {
  color: var(--sk-ds-danger);
  background: color-mix(in srgb, var(--sk-palette-red-ef4444) 10%, transparent);
  border-color: color-mix(in srgb, var(--sk-palette-red-ef4444) 25%, transparent);
}

.ml-payment-card {
  background: var(--ml-card);
  border: 1px solid var(--ml-border);
  border-radius: var(--ml-radius);
  box-shadow: var(--ml-shadow);
  overflow: hidden;
}

.ml-pix-box{
  padding: 18px 20px;
  border-top: 1px solid var(--ml-border);
}

.ml-digital-note {
  display: flex;
  gap: 10px;
  padding: 12px 14px;
  border-radius: var(--sk-r-sm, 6px);
  background: color-mix(in srgb, var(--sk-ds-accent) 8%, transparent);
  color: var(--ml-trust-green);
  font-size: 13px;
  line-height: 1.45;
  margin-bottom: 14px;
  border: 1px solid color-mix(in srgb, var(--sk-ds-accent) 12%, transparent);
  align-items: center;
  text-align: left;
  box-sizing: border-box;
  width: 100%;
}

.ml-digital-note__spin {
  flex: 0 0 auto;
  width: 1.25rem;
  height: 1.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 0;
}

.ml-digital-note__spin svg,
.ml-digital-note__spin .sk-spin,
.ml-digital-note__spin .animate-spin {
  width: 1.05rem !important;
  height: 1.05rem !important;
  display: block !important;
  margin: 0 !important;
  vertical-align: 0 !important;
  flex-shrink: 0;
}

.ml-digital-note__text {
  flex: 1 1 auto;
  min-width: 0;
}

html.dark .ml-digital-note {
  background: color-mix(in srgb, var(--sk-ds-accent) 8%, transparent);
  border-color: color-mix(in srgb, var(--sk-ds-accent) 14%, transparent);
}

.ml-test-note {
  display: flex;
  gap: 12px;
  padding: 12px 15px;
  border-radius: var(--sk-r-sm, 6px);
  border: 1px solid color-mix(in srgb, var(--sk-palette-orange-fbbf24) 35%, transparent);
  background: color-mix(in srgb, var(--sk-palette-orange-fbbf24) 8%, transparent);
  color: var(--sk-palette-red-92400e);
  font-size: 13px;
  line-height: 1.45;
  margin: 0 0 14px;
}

html.dark .ml-test-note {
  color: var(--sk-palette-orange-fbbf24);
  background: color-mix(in srgb, var(--sk-palette-orange-fbbf24) 6%, transparent);
  border-color: color-mix(in srgb, var(--sk-palette-orange-fbbf24) 22%, transparent);
}

.ml-pix-pending {
  text-align: center;
  padding: 20px;
}

.ml-pix-qr {
  width: 200px;
  height: 200px;
  padding: 8px;
  background: var(--sk-palette-neutral-ffffff);
  border: 1px solid var(--ml-border);
  border-radius: var(--sk-r-sm, 6px);
  display: inline-grid;
  place-items: center;
  margin: 8px auto 16px;
  box-shadow: 0 4px 16px color-mix(in srgb, var(--sk-palette-neutral-000000) 10%, transparent);
}

.ml-pix-qr img {
  width: 100%;
  height: 100%;
}

.ml-test-qr {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(13, 1fr);
  grid-template-rows: repeat(13, 1fr);
  gap: 3px;
  padding: 10px;
  background: var(--sk-palette-neutral-ffffff);
  border-radius: 4px;
}

.ml-test-qr span {
  border-radius: 2px;
  background: color-mix(in srgb, var(--sk-palette-blue-080c10) 7%, transparent);
}

.ml-test-qr span.is-active {
  background: var(--sk-palette-teal-050807);
}

.ml-copy-row {
  display: flex;
  align-items: stretch;
  width: min(480px, 100%);
  margin: 0 auto 16px;
  border: 1.5px solid var(--ml-border);
  border-radius: 12px;
  overflow: hidden;
  background: var(--ml-soft);
  box-sizing: border-box;
}

.ml-copy-row input {
  flex: 1 1 auto;
  min-width: 0;
  height: 44px;
  border: 0;
  border-radius: var(--sk-r-sm);
  padding: 0 12px;
  background: transparent;
  color: var(--ml-muted);
  font-size: 12.5px;
  box-sizing: border-box;
}

.ml-copy-row input:focus {
  outline: none;
}

.ml-copy-row button,
.ml-copy-row .ml-copy-row__btn,
.ml-copy-row .ml-button--green {
  flex: 0 0 auto;
  width: auto !important;
  min-width: 6.75rem;
  min-height: 44px !important;
  height: 44px;
  border-radius: var(--sk-r-sm) !important;
  padding: 0 18px !important;
  box-shadow: none !important;

  background-color: var(--ml-green) !important;
  background-image: none !important;
  color: var(--sk-palette-neutral-ffffff) !important;
  animation: none !important;
}

.ml-copy-row button:hover:not(:disabled),
.ml-copy-row .ml-button--green:hover:not(:disabled) {
  background-color: var(--ml-blue-hover) !important;
  background-image: none !important;
  transform: none !important;
}

.ml-copy-row button::after {
  display: none;
}

.ml-summary {

  margin: 0;
  background: var(--ml-card);
  border: 1px solid var(--ml-border);
  border-radius: var(--ml-radius);
  box-shadow: var(--ml-shadow);
  overflow: hidden;
  transition: box-shadow 0.2s;
}

.ml-summary__header {
  padding: 10px 14px;
  border-bottom: 1px solid var(--ml-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ml-summary__body {
  padding: 12px 14px;
  display: grid;
  gap: 10px;
}

.ml-summary__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  color: var(--ml-muted);
  font-size: 13.5px;
}

.ml-summary__row strong {
  color: var(--ml-text);
  font-weight: 700;
}

.ml-summary__coupon {
  color: var(--ml-blue);
  font-weight: 700;
  font-size: 12px;
  background: color-mix(in srgb, var(--sk-ds-accent) 8%, transparent);
  padding: 2px 8px;
  border-radius: 4px;
  border: 1px solid color-mix(in srgb, var(--sk-ds-accent) 15%, transparent);
}

.ml-summary__coupon-owner {
  display: block;
  margin-top: 5px;
  color: var(--ml-muted);
  font-size: 11.5px;
  line-height: 1.3;
}

.ml-summary__line {
  height: 1px;
  background: var(--ml-border);
}

.ml-summary__total {
  align-items: flex-end;
  color: var(--ml-text);
}

.ml-summary__total > span {
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.ml-summary__total .ml-money--lg {
  font-size: 22px;
  font-weight: 800;
}

.ml-summary__save {
  color: var(--ml-trust-green);
  font-size: 12.5px;
  font-weight: 700;
  text-align: right;
}

.ml-summary__save--big {
  font-size: 14px;
  background: color-mix(in srgb, var(--sk-palette-green-00a650) 8%, transparent);
  border: 1px solid color-mix(in srgb, var(--sk-palette-green-00a650) 15%, transparent);
  padding: 6px 12px;
  border-radius: var(--sk-r-sm, 6px);
  text-align: center;
  margin-top: 4px;
}

.ml-summary__benefits {
  border-top: 1px solid var(--ml-border);
  padding-top: 14px;
  display: grid;
  gap: 9px;
}

.ml-summary__benefit-item {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--ml-muted);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.3;
}

.ml-summary__benefit-item i,
.ml-summary__benefit-icon {
  color: var(--ml-trust-green);
  flex-shrink: 0;
  width: 16px;
  text-align: center;
}

.ml-overlay {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: grid;
  place-items: center;
  padding: 24px;
  background: color-mix(in srgb, var(--ml-page) 86%, transparent);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.ml-spinner {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 3px solid color-mix(in srgb, var(--sk-ds-accent) 18%, transparent);
  border-top-color: var(--ml-blue);

  animation: ml-spin 0.75s linear infinite !important;
  transform-origin: 50% 50%;
  will-change: transform;
  box-sizing: border-box;
  flex-shrink: 0;
}

@keyframes ml-spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

.ml-overlay__content {
  display: grid;
  justify-items: center;
  gap: 10px;
  max-width: 280px;
  padding: 22px 20px;
  border-radius: 16px;
  border: 1px solid var(--ml-border);
  background: var(--ml-card);
  box-shadow: var(--ml-shadow-hover);
  text-align: center;
  color: var(--ml-text);
  font-size: 14px;
  font-weight: 700;
}

.ml-overlay__sub {
  font-size: 12px;
  font-weight: 500;
  line-height: 1.45;
  color: var(--ml-muted);
}

.ml-approved {

  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 40px 20px 56px;
  background: var(--ml-page);
  color: var(--ml-text);
  font-family: var(--ml-font);
}

.ml-approved__card {
  width: min(640px, 100%);
  background: var(--ml-card);
  border: 1px solid var(--ml-border);
  border-radius: 16px;
  box-shadow: 0 20px 60px color-mix(in srgb, var(--sk-palette-neutral-000000) 12%, transparent), 0 4px 16px color-mix(in srgb, var(--sk-palette-neutral-000000) 6%, transparent);
  padding: 36px 32px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

html.dark .ml-approved__card {
  box-shadow: 0 24px 80px color-mix(in srgb, var(--sk-palette-neutral-000000) 65%, transparent), 0 4px 20px color-mix(in srgb, var(--sk-palette-neutral-000000) 40%, transparent);
}

.ml-approved__card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--ml-green), var(--ml-green-light));
  border-radius: 16px 16px 0 0;
}

.ml-approved__icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  margin: 0 auto 20px;
  background: color-mix(in srgb, var(--sk-palette-green-00a650) 10%, transparent);
  color: var(--ml-trust-green);
  font-size: 34px;
  border: 2px solid color-mix(in srgb, var(--sk-palette-green-00a650) 15%, transparent);
  box-shadow: 0 0 32px color-mix(in srgb, var(--sk-ds-accent) 20%, transparent);
}

.ml-approved h2 {
  margin: 0 0 10px;
  font-size: 26px;
  line-height: 1.2;
  font-weight: 800;
  font-family: var(--ml-font);
  color: var(--ml-text);
}

.ml-approved p {
  color: var(--ml-muted);
  font-size: 14.5px;
  line-height: 1.55;
  max-width: 440px;
  margin: 0 auto;
}

.ml-approved__actions,
.ml-approved__affiliate {
  margin-top: 22px;
}

.ml-approved__actions {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
}

.ml-approved__actions .ml-button {
  width: 100%;
}

.post-purchase-next {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--ml-border);
  text-align: left;
}

.post-purchase-next-title {
  margin: 0 0 4px;
  font: 700 13.5px/1.3 var(--sk-font-heading);
  color: var(--ml-text);
}

.post-purchase-next-sub {
  margin: 0 0 12px;
  font-size: 12px;
  line-height: 1.45;
  color: var(--ml-muted);
}

.post-purchase-next-grid {
  display: grid;
  gap: 10px;
}

.post-purchase-next-card {
  width: 100%;
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 12px 13px;
  border-radius: 12px;
  border: 1px solid var(--ml-border);
  background: var(--ml-soft);
  color: var(--ml-text);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.16s ease, background 0.16s ease;
}

.post-purchase-next-card:hover {
  border-color: var(--sk-ds-accent);
  background: color-mix(in srgb, var(--sk-ds-accent) 7%, var(--ml-card));
}

.post-purchase-next-card > svg:first-child {
  color: var(--ml-trust-green);
  justify-self: center;
}

.post-purchase-next-card > svg:last-child {
  color: var(--ml-muted);
}

.post-purchase-next-card > span {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.post-purchase-next-card strong {
  font: 700 13px/1.3 var(--sk-font-heading);
  color: var(--ml-text);
}

.post-purchase-next-card em {
  font-style: normal;
  font-size: 11.5px;
  line-height: 1.35;
  color: var(--ml-muted);
}

.post-purchase-next-card--vip {
  border-color: color-mix(in srgb, var(--sk-ds-premium) 32%, var(--ml-border));
  background: color-mix(in srgb, var(--sk-ds-premium) 7%, var(--ml-card));
}

.post-purchase-next-card--vip > svg:first-child,
.post-purchase-next-card--vip strong {
  color: var(--sk-ds-premium);
}

.post-purchase-next-card--vip:hover {
  border-color: var(--sk-ds-premium);
  background: color-mix(in srgb, var(--sk-ds-premium) 12%, var(--ml-card));
}

.ml-approved__affiliate {
  border-top: 1px solid var(--ml-border);
  padding-top: 22px;
  text-align: left;
}

.ml-approved__affiliate h3 {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 8px;
}

.ml-approved__affiliate p {
  font-size: 13.5px;
  text-align: left;
  margin-bottom: 16px;
}

.ml-mobile-cta-bar {
  display: none;
  position: fixed;
  bottom: calc(var(--rv-bottom-nav-h, 56px) + var(--rv-safe-bottom, env(safe-area-inset-bottom, 0px)));
  left: 0;
  right: 0;
  z-index: 75;
  padding: 12px 16px;
  background: var(--ml-card);
  border-top: 1px solid var(--ml-border);
  box-shadow: 0 -4px 20px color-mix(in srgb, var(--sk-palette-neutral-000000) 12%, transparent);
}

html.dark .ml-mobile-cta-bar {
  box-shadow: 0 -4px 28px color-mix(in srgb, var(--sk-palette-neutral-000000) 55%, transparent);
}

@media (max-width: 860px) {

  .ml-checkout__grid,
  .ml-checkout__grid[data-logged="true"] {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .ml-main-stack {
    order: 0;
    width: 100%;
    gap: 12px;
  }

  .ml-side-stack {
    order: 0;
    width: 100%;
    gap: 12px;
  }

  .ml-side-stack__sticky {
    position: static;
    width: 100%;
  }

  .ml-checkout__shell {
    max-width: 100%;
    padding-inline: 14px;
    padding-block: 8px 32px;
  }

  .ml-checkout[data-mobile-dock="single-action"] .ml-checkout__shell {
    padding-bottom: 150px;
  }

  .ml-checkout[data-mobile-dock="payment-options"] .ml-checkout__shell {
    padding-bottom: 150px;
  }

  .ml-desktop-only {
    display: none !important;
  }

  .ml-page-subtitle {
    max-width: 100%;
    margin-top: 3px;
    font-size: 0.78125rem;
    line-height: 1.5;
  }

  .ml-card,
  .ml-payment-card,
  .ml-summary {
    margin: 0;
    border-radius: 14px;
  }

  .ml-card__header,
  .ml-summary__header {
    padding: 10px 14px;
  }

  .ml-card__title {
    font-size: 0.8125rem;
  }

  .ml-item {
    grid-template-columns: 52px minmax(0, 1fr) auto;
    gap: 8px 10px;
    padding: 10px 14px;
    align-items: center;
  }

  .ml-item__image {
    width: 52px;
    height: 52px;
    border-radius: 8px;
  }

  .ml-item__name {
    font-size: 0.8125rem;
    letter-spacing: -0.015em;
  }

  .ml-item__meta {
    font-size: 0.71875rem;
  }

  .ml-item__side {
    gap: 6px;
    min-width: 4.75rem;
  }

  .ml-item__pricing {
    align-items: flex-end;
  }

  .ml-remove {
    min-width: 36px;
    min-height: 36px;
    width: 36px;
    height: 36px;
    padding: 0;
    border-radius: var(--sk-r-sm, 6px);
  }

  .ml-remove__label {
    display: none;
  }

  .ml-option-title {
    font-size: 0.8125rem;
    font-weight: 700;
  }

  .ml-option-desc {
    margin-top: 2px;
    font-size: 0.71875rem;
  }

  .ml-affiliate-referral {
    grid-template-columns: 34px minmax(0, 1fr);
    align-items: flex-start;
    gap: 10px;
  }

  .ml-affiliate-referral__icon {
    width: 34px;
    height: 34px;
  }

  .ml-affiliate-referral__badge,
  .ml-affiliate-referral__button {
    grid-column: 1 / -1;
    width: 100%;
    justify-content: center;
    text-align: center;
  }

  .ml-coupon {
    padding: 10px 14px;
  }

  .ml-coupon input {
    min-height: 44px;
    font-size: 0.8125rem;
  }

  .ml-pix-box {
    padding: 12px 14px;
  }

  .ml-digital-note,
  .ml-test-note {
    gap: 8px;
    padding: 10px 12px;
    margin-bottom: 10px;
    font-size: 0.75rem;
    line-height: 1.45;
  }

  .ml-pix-hero-banner {
    padding: 12px 14px;
    gap: 12px;
    margin-bottom: 12px;
  }

  .ml-pix-hero-banner__icon {
    width: 40px;
    height: 40px;
  }

  .ml-pix-hero-banner__title {
    font-size: 0.8125rem;
  }

  .ml-pix-hero-banner__sub {
    font-size: 0.71875rem;
  }

  .ml-pix-pending {
    padding: 16px 14px;
  }

  .ml-pix-qr {
    width: min(180px, 56vw);
    height: min(180px, 56vw);
    padding: 6px;
    margin: 6px auto 14px;
  }

  .ml-copy-row {
    flex-direction: column;
    gap: 0;
    width: 100%;
    border-radius: var(--sk-r-sm, 6px);
  }

  .ml-copy-row input {
    width: 100%;
    min-height: 44px;
    height: 44px;
    border-bottom: 1px solid var(--ml-border);
    font-size: 0.8125rem;
  }

  .ml-copy-row button,
  .ml-copy-row .ml-copy-row__btn,
  .ml-copy-row .ml-button--green {
    width: 100% !important;
    min-height: 46px !important;
    height: 46px;
    border-radius: var(--sk-r-sm) !important;
    font-size: 0.8125rem;
  }

  .ml-button {
    min-height: 48px;
    padding: 0 16px;
    gap: 8px;
    font-size: 0.875rem;
    border-radius: var(--sk-r-sm, 6px);
  }

  .ml-button--primary {
    min-height: 50px;
    font-size: 0.9375rem;
  }

  .ml-link-button {
    font-size: 0.78125rem;
  }

  .ml-badge {
    font-size: 0.625rem;
    padding: 3px 8px;
  }

  .ml-summary__body {
    padding: 12px 14px;
    gap: 9px;
  }

  .ml-summary__row {
    font-size: 0.8125rem;
  }

  .ml-summary__total .ml-money--lg {
    font-size: 22px;
  }

  .ml-summary__benefits {
    padding-top: 12px;
    gap: 8px;
  }

  .ml-mobile-cta-bar {
    display: flex;
    flex-direction: column;
    gap: 8px;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    box-sizing: border-box;
    z-index: 100;
    padding: 8px 10px;
    padding-bottom: calc(10px + env(safe-area-inset-bottom, 0px));
    background: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 96%, transparent);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-top: 1px solid color-mix(in srgb, var(--sk-palette-neutral-000000) 6%, transparent);
    box-shadow: 0 -2px 16px color-mix(in srgb, var(--sk-palette-neutral-000000) 6%, transparent);
  }

  html.dark .ml-mobile-cta-bar {
    background: color-mix(in srgb, var(--sk-palette-neutral-09090b) 96%, transparent);
    border-top-color: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 8%, transparent);
    box-shadow: 0 -2px 20px color-mix(in srgb, var(--sk-palette-neutral-000000) 50%, transparent);
  }

  .ml-mobile-cta-bar .ml-button--primary {
    width: 100% !important;
    min-height: 48px;
    border-radius: var(--sk-r-md, 8px) !important;
    font-family: var(--sk-font-heading, 'Montserrat', sans-serif);
    font-weight: 800;
    font-size: 0.875rem;
    letter-spacing: 0.01em;
    text-transform: none;
    background: var(--sk-ds-accent) !important;
    color: var(--sk-ds-on-accent) !important;
    box-shadow: 0 4px 14px color-mix(in srgb, var(--sk-accent) 28%, transparent) !important;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    box-sizing: border-box;
  }

  

  

  .ml-approved {
    padding: 16px 14px 32px;
    align-items: flex-start;
    min-height: 0;
  }

  .ml-approved__card {
    padding: 24px 18px;
    border-radius: 16px;
  }

  .ml-approved h2 {
    font-size: 1.375rem;
    letter-spacing: -0.02em;
  }

  .ml-approved__actions {
    flex-direction: column;
    gap: 8px;
  }

  .ml-approved__actions .ml-button {
    width: 100% !important;
    min-height: 50px;
    border-radius: var(--sk-r-sm, 6px);
  }
}

.checkout-profile-modal {
  width: min(calc(100% - 1.5rem), 32.5rem) !important;
  max-width: 32.5rem !important;
  max-height: calc(100dvh - 1.5rem) !important;
  padding: clamp(1.25rem, 4vw, 2rem) !important;
  border-radius: var(--sk-r-lg, 16px) !important;
  border: 1px solid var(--sk-ds-line, color-mix(in srgb, var(--sk-palette-neutral-ffffff) 10%, transparent)) !important;
  font-family: var(--sk-font-heading, 'Montserrat', sans-serif);
  scrollbar-gutter: stable;
}

.checkout-profile-form {
  display: flex;
  flex-direction: column;
  gap: clamp(1rem, 2.4vw, 1.35rem);
}

.checkout-profile-header {
  padding-right: 2.25rem;
}

.checkout-profile-icon {
  display: flex;
  width: 3rem;
  height: 3rem;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  border: 1px solid color-mix(in srgb, var(--sk-accent) 24%, transparent);
  border-radius: 0.85rem;
  background: color-mix(in srgb, var(--sk-accent) 10%, transparent);
  color: var(--ml-green);
}

.checkout-profile-kicker {
  margin: 0 0 0.4rem;
  color: var(--ml-blue-hover);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  line-height: 1.2;
  text-transform: uppercase;
}

.checkout-profile-title {
  margin: 0;
  color: var(--sk-palette-blue-111827);
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(1.18rem, 4.4vw, 1.55rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.24;
  text-wrap: balance;
}

.checkout-profile-subtitle {
  max-width: 28rem;
  margin: 0.65rem 0 0;
  color: var(--sk-palette-blue-4b5563);
  font-size: clamp(0.86rem, 2.6vw, 0.95rem);
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.7;
}

.checkout-profile-context {
  padding: clamp(0.9rem, 3vw, 1.1rem);
  border: 1px solid color-mix(in srgb, var(--sk-accent) 20%, transparent);
  border-radius: 0.9rem;
  background: color-mix(in srgb, var(--sk-accent) 5.5%, transparent);
}

.checkout-profile-context-title {
  display: block;
  color: var(--ml-blue-hover);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.075em;
  line-height: 1.35;
  text-transform: uppercase;
}

.checkout-profile-context-copy {
  margin: 0.45rem 0 0;
  color: var(--sk-palette-blue-4b5563);
  font-size: clamp(0.77rem, 2.4vw, 0.84rem);
  font-weight: 500;
  line-height: 1.65;
}

.checkout-profile-field {
  min-width: 0;
}

.checkout-profile-label {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.55rem;
  color: var(--sk-palette-blue-374151);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.075em;
  line-height: 1.35;
  text-transform: uppercase;
}

.checkout-profile-label span {
  color: var(--ml-blue-hover);
  font-size: 0.62rem;
  letter-spacing: 0.045em;
}

.checkout-profile-input {
  width: 100%;
  height: 3rem;
  padding: 0 1rem;
  border: 1px solid var(--sk-palette-blue-e5e7eb);
  border-radius: var(--sk-r-sm, 6px);
  background: var(--sk-palette-blue-f9fafb);
  color: var(--sk-palette-blue-111827);
  font-size: 0.9rem;
  font-weight: 700;
  outline: none;
  transition: border-color 160ms ease, box-shadow 160ms ease, background-color 160ms ease;
}

.checkout-profile-input:focus {
  border-color: var(--ml-green);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--sk-accent) 14%, transparent);
}

.checkout-profile-input:disabled {
  cursor: wait;
  opacity: 0.6;
}

.checkout-profile-actions {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
  gap: 0.65rem;
  padding-top: 0.15rem;
}

.checkout-profile-primary,
.checkout-profile-secondary {
  min-height: 2.9rem;
  padding: 0.7rem 1rem;
  border-radius: var(--sk-r-sm, 6px);
  font-size: 0.84rem;
  font-weight: 800;
  line-height: 1.25;
  transition: color 160ms ease, background-color 160ms ease, border-color 160ms ease, opacity 160ms ease;
}

.checkout-profile-primary {
  grid-column: 2;
  grid-row: 1;
  border: 1px solid var(--ml-blue-hover);
  background: var(--sk-ds-accent);
  color: var(--sk-ds-on-accent);
}

.checkout-profile-primary:hover {
  border-color: var(--ml-green);
  background: var(--ml-green);
}

.checkout-profile-secondary {
  grid-column: 1;
  grid-row: 1;
  border: 1px solid var(--sk-palette-blue-e5e7eb);
  background: transparent;
  color: var(--sk-palette-blue-4b5563);
}

.checkout-profile-secondary:hover {
  background: var(--sk-palette-blue-f3f4f6);
  color: var(--sk-palette-blue-111827);
}

.ml-pix-hero-banner {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 18px;
  margin-bottom: 18px;
  border-radius: 14px;
  background: linear-gradient(135deg, color-mix(in srgb, var(--sk-accent) 10%, transparent) 0%, color-mix(in srgb, var(--sk-palette-neutral-0c0c0e) 70%, transparent) 100%);
  border: 1px solid color-mix(in srgb, var(--sk-accent) 25%, transparent);
  box-shadow: inset 0 0 16px color-mix(in srgb, var(--sk-accent) 5%, transparent);
}

.ml-pix-hero-banner__icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--sk-accent) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--sk-accent) 30%, transparent);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.ml-pix-hero-banner__tag {
  font-family: var(--ml-font-heading);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--ml-green);
  display: inline-block;
  margin-bottom: 2px;
}

.ml-pix-hero-banner__title {
  margin: 0;
  font-size: 14px;
  font-weight: 800;
  color: var(--ml-text);
}

.ml-pix-hero-banner__sub {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--ml-muted);
  line-height: 1.4;
}



@media (min-width: 1024px) {
}


.checkout-profile-primary:disabled,
.checkout-profile-secondary:disabled {
  cursor: wait;
  opacity: 0.58;
}

.dark .checkout-profile-title { color: var(--sk-palette-blue-f9fafb); }
.dark .checkout-profile-subtitle,
.dark .checkout-profile-context-copy { color: var(--sk-palette-neutral-9ca3af); }
.dark .checkout-profile-context { background: color-mix(in srgb, var(--sk-accent) 7%, transparent); }
.dark .checkout-profile-label { color: var(--sk-palette-blue-d1d5db); }
.dark .checkout-profile-input {
  border-color: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 11%, transparent);
  background: var(--sk-palette-neutral-000000);
  color: var(--sk-palette-neutral-ffffff);
}
.dark .checkout-profile-secondary {
  border-color: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 12%, transparent);
  color: var(--sk-palette-blue-d1d5db);
}
.dark .checkout-profile-secondary:hover { background: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 5.5%, transparent); }

@media (max-width: 639px) {
  .checkout-profile-modal {
    width: calc(100% - 1rem) !important;
    max-height: calc(100dvh - 1rem) !important;
    padding: 1.15rem !important;
    border-radius: 1rem !important;
  }

  .checkout-profile-header { padding-right: 2rem; }
  .checkout-profile-icon {
    width: 2.7rem;
    height: 2.7rem;
    margin-bottom: 0.85rem;
  }
  .checkout-profile-actions { grid-template-columns: 1fr; }
  .checkout-profile-primary,
  .checkout-profile-secondary {
    grid-column: 1;
    min-height: 3rem;
  }
  .checkout-profile-primary { grid-row: 1; }
  .checkout-profile-secondary { grid-row: 2; }
}
.ml-stage {
  padding: clamp(14px, 1.4vw, 18px);
  border: 1px solid var(--ml-border);
  border-radius: 18px;
  background: var(--ml-card);
  box-shadow: var(--ml-shadow);
  min-width: 0;
}
.ml-stage[data-active="true"] { border-color: var(--sk-ds-accent); }
.ml-stage-title {
  display: flex; align-items: center; gap: 8px; margin: 0;
  font: 700 14px/1.3 var(--ml-font-heading); color: var(--ml-text);
}
.ml-stage-number {
  display: grid; place-items: center;
  width: 22px; height: 22px; flex: 0 0 22px;
  border-radius: 50%; background: var(--ml-soft); color: var(--ml-text-sec); font-size: 11px;
}
.ml-stage[data-active="true"] .ml-stage-number {
  background: var(--sk-ds-accent); color: var(--sk-ds-on-accent, var(--sk-palette-neutral-ffffff));
}
.ml-stage-copy { margin: 6px 0 14px; color: var(--ml-muted); font-size: 11.5px; line-height: 1.5; }
.ml-stage-footnote {
  display: flex; align-items: flex-start; gap: 8px;
  margin: 20px 0 0; padding-top: 16px;
  border-top: 1px solid var(--ml-border); color: var(--ml-muted); font-size: 11px; line-height: 1.7;
}
.ml-stage-footnote svg { flex-shrink: 0; margin-top: 3px; }
.ml-payment-selection { min-width: 0; }
.ml-stage .ml-button { border-radius: var(--sk-r-sm, 6px); min-height: 40px; font-size: 12px; }
.ml-stage .ml-card, .ml-stage .ml-payment-card { border: 0; box-shadow: none; }
.ml-side-stack .ml-card, .ml-side-stack .ml-summary { border: 1px solid var(--ml-border); border-radius: var(--sk-r-md, 12px); background: var(--ml-card); box-shadow: none; overflow: hidden; }
.ml-side-stack .ml-card__header, .ml-side-stack .ml-summary__header { padding: 18px 20px; background: transparent; border-bottom: 1px solid var(--ml-border); }
.ml-side-stack .ml-coupon, .ml-side-stack .ml-summary__body { padding: 20px; background: transparent; }
.ml-side-stack .ml-item { grid-template-columns: 56px minmax(0, 1fr) auto; gap: 16px; padding: 20px; }
.ml-side-stack .ml-item__side { gap: 12px; }
.ml-side-stack .ml-item__name { font: 600 14px/1.5 var(--sk-font-heading); }
.ml-side-stack .ml-money--md { font-size: 16px; }
.ml-side-stack .ml-summary__total .ml-money--lg { font-size: 26px; text-shadow: none; }
.ml-side-stack .ml-affiliate-referral { grid-template-columns: 34px minmax(0, 1fr); align-items: start; gap: 10px; }
.ml-side-stack .ml-affiliate-referral__icon { width: 34px; height: 34px; }
.ml-side-stack .ml-affiliate-referral__body { overflow-wrap: anywhere; }
.ml-side-stack .ml-affiliate-referral__badge, .ml-side-stack .ml-affiliate-referral__button { grid-column: 1 / -1; width: 100%; justify-content: center; text-align: center; }
.ml-checkout__grid--centered,
.ml-checkout__grid--pending-pix,
.ml-checkout__grid[data-payment-stage="true"],
.ml-checkout__grid[data-pending-pix="true"] {
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  max-width: 580px !important;
  margin-inline: auto !important;
  width: 100% !important;
}
.ml-checkout__grid--centered .ml-main-stack,
.ml-checkout__grid--pending-pix .ml-main-stack,
.ml-checkout__grid[data-payment-stage="true"] .ml-main-stack,
.ml-checkout__grid[data-pending-pix="true"] .ml-main-stack {
  width: 100% !important;
  max-width: 580px !important;
  margin: 0 auto !important;
}
.ml-page-subtitle--center {
  text-align: center !important;
  margin: 10px auto !important;
}
.ml-stage .ml-pix-pending, .ml-stage .ml-pix-box { padding: 16px 0 0; text-align: center; }
.ml-stage .ml-pix-qr { max-width: 100%; margin: 8px auto 14px; display: flex; justify-content: center; }
.ml-stage .ml-copy-row {
  flex-wrap: wrap;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 12px 14px;
  width: min(520px, 100%);
  margin: 0 auto 16px;
  border: 1px solid var(--ml-border);
  border-radius: 14px;
  background: var(--ml-soft);
}
.ml-stage .ml-copy-row input {
  min-width: 0;
  width: 100%;
  border: 1px solid var(--ml-border);
  border-radius: 8px;
  background: var(--ml-surface);
  padding: 10px 12px;
  font-family: var(--sk-font-mono, monospace);
  font-size: 12px;
  color: var(--ml-text, var(--sk-ds-t1));
  text-align: center;
}
.ml-stage .ml-copy-row .ml-copy-row__btn,
.ml-stage .ml-copy-row .ml-button--green,
.ml-copy-row__btn--centered {
  margin: 0 auto !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  border-radius: var(--sk-r-sm, 6px) !important;
  min-width: 160px;
  height: 42px;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.02em;
}
.ml-digital-note--centered,
.ml-pix-pending .ml-digital-note,
.ml-stage .ml-pix-pending .ml-digital-note,
.ml-stage .ml-digital-note {
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  text-align: center !important;
  margin: 16px auto 0 !important;
  padding: 16px 20px !important;
  max-width: 520px !important;
  width: 100% !important;
  gap: 10px !important;
  border-radius: 14px !important;
  box-sizing: border-box !important;
}

.ml-digital-note--centered .ml-digital-note__spin,
.ml-pix-pending .ml-digital-note .ml-digital-note__spin,
.ml-stage .ml-pix-pending .ml-digital-note .ml-digital-note__spin,
.ml-stage .ml-digital-note .ml-digital-note__spin {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin: 0 auto !important;
  width: 28px !important;
  height: 28px !important;
}

.ml-digital-note--centered .ml-digital-note__spin svg,
.ml-digital-note--centered .ml-digital-note__spin .fa-spin,
.ml-pix-pending .ml-digital-note .ml-digital-note__spin svg,
.ml-pix-pending .ml-digital-note .ml-digital-note__spin .fa-spin,
.ml-stage .ml-pix-pending .ml-digital-note .ml-digital-note__spin svg,
.ml-stage .ml-pix-pending .ml-digital-note .ml-digital-note__spin .fa-spin,
.ml-stage .ml-digital-note .ml-digital-note__spin svg,
.ml-stage .ml-digital-note .ml-digital-note__spin .fa-spin {
  font-size: 22px !important;
  width: 22px !important;
  height: 22px !important;
  color: var(--ml-trust-green, var(--sk-ds-accent)) !important;
  display: block !important;
  margin: 0 auto !important;
}

.ml-digital-note--centered .ml-digital-note__text,
.ml-pix-pending .ml-digital-note .ml-digital-note__text,
.ml-stage .ml-pix-pending .ml-digital-note .ml-digital-note__text,
.ml-stage .ml-digital-note .ml-digital-note__text {
  text-align: center !important;
  font-size: 13px !important;
  line-height: 1.5 !important;
  color: var(--ml-trust-green, var(--sk-ds-accent)) !important;
  margin: 0 auto !important;
  max-width: 440px !important;
  display: block !important;
}
.ml-checkout button:focus-visible { outline: 2px solid var(--sk-ds-accent); outline-offset: 4px; }
@media (max-width: 1100px) and (min-width: 861px) {
  .ml-checkout__grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .ml-side-stack { grid-column: 1 / -1; }
}
@media (max-width: 860px) {
  .ml-stage { padding: 12px 14px; border-radius: 14px; }
}

.yp-header {
  width: 100%;
  background: var(--sk-nav-surface);
  border-bottom: 1px solid var(--ml-border);
  padding: 10px 16px;
  padding-top: calc(10px + env(safe-area-inset-top, 0px));
  position: relative;
  z-index: 40;
}
.yp-header__inner {
  max-width: 1320px;
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.yp-header__brand {
  display: flex;
  align-items: center;
  gap: 12px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}
.yp-header__secure {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--sk-ds-accent);
  font-size: 11px;
}
.yp-header__secure-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
  text-align: right;
}
.yp-header__secure-text strong {
  font-size: 10px;
  letter-spacing: 0.05em;
  color: var(--ml-text);
}
.yp-header__secure-text span {
  font-weight: 700;
  color: var(--sk-ds-accent);
}

.yp-card-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
}

.yp-card-inputs {
  display: grid;
  gap: 10px;
  min-width: 0;
}
.yp-form-group {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.yp-form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.yp-label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--ml-muted);
}
.yp-input {
  width: 100%;
  height: 36px;
  padding: 0 11px;
  border-radius: var(--sk-r-sm, 6px);
  border: 1px solid var(--ml-border);
  background: var(--ml-card);
  color: var(--ml-text);
  font-size: 13px;
  transition: border-color 0.2s;
}
.yp-input:focus {
  outline: none;
  border-color: var(--sk-ds-accent);
}

.yp-footer {
  width: 100%;
  box-sizing: border-box;
  margin-top: auto;
  padding: 16px 16px calc(18px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: var(--ml-page);
  border-top: 1px solid var(--ml-border);
  text-align: center;
  flex-shrink: 0;
}
.yp-footer__trust {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ml-muted);
}
.yp-footer__trust svg {
  width: 11px;
  height: 11px;
  color: var(--ml-trust-green);
  flex-shrink: 0;
}
.yp-footer__brands {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
}
.yp-footer__brand-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 25px;
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--sk-palette-neutral-ffffff) 14%, var(--ml-border));
  background: var(--sk-palette-neutral-ffffff);
  padding: 2px;
  box-sizing: border-box;
  flex-shrink: 0;
  opacity: 0.92;
}
.yp-footer__brand-badge:hover {
  opacity: 1;
}
.yp-footer__brand-badge--more {
  width: 28px;
  background: var(--ml-soft);
  border-color: var(--ml-border);
  color: var(--ml-text);
  font: 800 14px/1 var(--sk-font-heading);
}
.yp-footer__brand-img {
  width: 100%;
  height: 100%;
  -o-object-fit: contain;
     object-fit: contain;
  display: block;
}

.yp-method-tabs {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-block: 14px;
}
.yp-method-option {
  border: 1px solid var(--ml-border);
  border-radius: var(--sk-r-md, 10px);
  padding: 16px;
  background: var(--ml-card);
  cursor: default;
  transition: transform 0.2s ease, opacity 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}
.yp-method-option.is-selected {
  cursor: default;
  border-color: var(--sk-accent);
  box-shadow: 0 0 0 1px var(--sk-accent);
}
.yp-method-option__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  cursor: pointer;
}
.yp-card-section,
.yp-card-inputs,
.yp-form-group,
.yp-form-row,
.yp-label,
.ml-payment-selection .ml-stage-copy {
  cursor: default;
}
.yp-method-option__left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;
}
.yp-method-option__radio {
  width: 20px;
  height: 20px;
  min-width: 20px;
  min-height: 20px;
  max-width: 20px;
  max-height: 20px;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  border: 2px solid var(--ml-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-sizing: border-box;
}
.yp-method-option.is-selected .yp-method-option__radio {
  border-color: var(--sk-accent);
}
.yp-method-option.is-selected .yp-method-option__radio::after {
  content: "";
  width: 8px;
  height: 8px;
  min-width: 8px;
  min-height: 8px;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  background: var(--sk-accent);
  flex-shrink: 0;
}
.yp-badge-instant {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--sk-accent) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--sk-accent) 25%, transparent);
  color: var(--sk-accent);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
  flex-shrink: 0;
  line-height: 1.2;
}
.yp-method-sub {
  font-size: 12px;
  color: var(--ml-muted);
  margin-top: 3px;
  line-height: 1.4;
  font-weight: 400;
}
.yp-method-sub strong {
  color: var(--ml-text);
  font-weight: 600;
}

.yp-btn-gold {
  width: 100%;
  height: 44px;
  min-height: 44px;
  border-radius: var(--sk-r-md, 8px) !important;
  border: none;
  background: var(--sk-ds-accent) !important;
  color: var(--sk-ds-on-accent) !important;
  font-family: var(--sk-font-heading, 'Montserrat', sans-serif);
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.03em;
  text-transform: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: none !important;
  transition: box-shadow 0.15s ease, background 0.15s ease;
}
.yp-btn-gold:hover {
  background: linear-gradient(135deg, var(--sk-accent) 0%, var(--sk-ds-accent-strong) 100%) !important;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--sk-accent) 38%, transparent) !important;
  transform: none;
}
.yp-btn-gold:active {
  transform: none;
}
html.dark .yp-btn-gold {
  background: linear-gradient(135deg, var(--sk-accent) 0%, var(--sk-accent) 100%) !important;
  box-shadow: 0 4px 14px color-mix(in srgb, var(--sk-accent) 32%, transparent) !important;
}

.ml-checkout__grid[data-review="true"], .ml-checkout__grid[data-review="false"][data-logged="true"] { grid-template-columns: minmax(0, 1fr); max-width: 720px; margin-inline: auto; }
.yp-card-inputs { border: 0; padding: 0; margin: 0; width: 100%; }

.yp-header__secure[data-secure="false"], .yp-header__secure[data-secure="false"] span { color: var(--sk-palette-orange-8a640e); }
html.dark .yp-header__secure[data-secure="false"], html.dark .yp-header__secure[data-secure="false"] span { color: var(--sk-palette-orange-d6b362); }

.ml-checkout .ml-checkout__shell { padding-bottom: 28px; }
.ml-checkout .ml-card__title { font: 600 15px/1.5 var(--sk-font-heading); letter-spacing: 0; gap: 10px; }
.ml-checkout .ml-card__title svg, .ml-checkout .ml-summary__benefit-icon { display: block; width: 16px !important; height: 16px !important; flex: 0 0 16px; stroke-width: 1.75; }
.ml-checkout .ml-summary__row { font: 400 14px/1.6 var(--sk-font-body, var(--ml-font)); }
.ml-checkout .ml-summary__benefit-item { font: 400 13px/1.6 var(--sk-font-body, var(--ml-font)); align-items: center; }
.ml-checkout .ml-summary__total { align-items: center; }
.ml-checkout .ml-money { gap: 0; align-items: baseline; font-family: var(--sk-font-heading); font-variant-numeric: tabular-nums; letter-spacing: -.025em; text-shadow: none; }
.ml-checkout .ml-money__cents { font-size: 1em; line-height: inherit; margin-top: 0; font-weight: inherit; align-self: baseline; }
.ml-checkout .ml-side-stack { gap: 24px; }
.ml-checkout .ml-side-stack > .ml-button { min-height: 48px; font: 600 14px/1.4 var(--sk-font-heading); box-shadow: none; }
.ml-checkout .ml-button svg, .ml-checkout .ml-remove svg { display: block; flex-shrink: 0; }
.ml-checkout .ml-coupon__form { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; }
.ml-checkout .ml-coupon__form input { width: 100%; min-width: 0; font: 400 14px/1.5 var(--ml-font); }
@media (max-width: 1023px) {
  .ml-checkout .ml-desktop-only { display: none; }
  .ml-checkout { --checkout-action-height: calc(64px + env(safe-area-inset-bottom, 0px)); }
  .ml-checkout .yp-footer { position: static; min-height: 0; margin-top: auto; padding: 14px 14px 16px; gap: 7px; }
  .ml-checkout[data-status="approved"] .yp-footer { padding: 14px 14px calc(16px + env(safe-area-inset-bottom, 0px)); }
  .ml-checkout .yp-footer__brand-badge { width: 38px; height: 24px; box-shadow: none; }
  .ml-checkout .yp-footer__brands { gap: 7px; }
  .ml-checkout .ml-mobile-cta-bar { position: sticky; bottom: 0; left: auto; right: auto; width: 100%; min-height: 0; height: auto; padding: 10px 14px calc(12px + env(safe-area-inset-bottom, 0px)); display: flex; flex-direction: column; align-items: stretch; gap: 8px; box-sizing: border-box; background: color-mix(in srgb, var(--ml-card) 96%, transparent); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-top: 1px solid var(--ml-border); box-shadow: 0 -6px 20px color-mix(in srgb, var(--sk-palette-neutral-000000) 24%, transparent); z-index: 35; flex-shrink: 0; }
  .ml-checkout .ml-mobile-cta-bar__meta { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--ml-muted); }
  .ml-checkout .ml-mobile-cta-bar__meta strong { font: 800 15px/1.1 var(--sk-font-heading); color: var(--ml-text); font-variant-numeric: tabular-nums; }
  .ml-checkout .ml-mobile-cta-bar .ml-button { width: 100%; flex: 0 0 auto; min-height: 46px !important; height: 46px; margin: 0; font: 700 13.5px/1.3 var(--sk-font-heading); box-shadow: none; }
  .ml-checkout .ml-checkout__shell, .ml-checkout[data-mobile-dock="payment-options"] .ml-checkout__shell, .ml-checkout[data-mobile-dock="single-action"] .ml-checkout__shell { padding: 0 14px 16px; }
  .ml-checkout .ml-page-subtitle, .ml-checkout .ml-stage-copy { font-size: 12px; line-height: 1.5; margin-bottom: 10px; }
  .ml-checkout .ml-stage { padding: 12px; border-radius: 12px; }
  .ml-checkout .ml-stage-title, .ml-checkout .ml-card__title { font-size: 13px; line-height: 1.4; }
  .ml-checkout .ml-card__title svg, .ml-checkout .ml-summary__benefit-icon { width: 14px !important; height: 14px !important; flex-basis: 14px; }
  .ml-checkout .ml-side-stack, .ml-checkout .ml-side-stack__sticky { gap: 12px; }
  .ml-checkout .ml-card__header, .ml-checkout .ml-summary__header { padding: 12px; }
  .ml-checkout .ml-coupon, .ml-checkout .ml-summary__body { padding: 12px; }
  .ml-checkout .ml-summary__row, .ml-checkout .ml-summary__benefit-item, .ml-checkout .ml-item__name { font-size: 12.5px; line-height: 1.45; }
  .ml-checkout .ml-summary__total .ml-money--lg { font-size: 22px; }
  .ml-checkout .yp-label { font-size: 10.5px; line-height: 1.35; }
  .ml-checkout .yp-card-inputs { gap: 9px; }
  .ml-checkout .yp-method-option { padding: 12px; }
  .ml-checkout .yp-method-option__header strong { font-size: 12.5px; }
  .ml-checkout .yp-method-sub, .ml-checkout .ml-warning { font-size: 11.5px; line-height: 1.45; }
  .ml-checkout .yp-method-tabs { gap: 10px; margin-block: 12px; }
  .ml-checkout .yp-input { height: 36px; border-radius: var(--sk-r-sm, 6px); }
}
@media (max-width: 640px) {
  .ml-side-stack__sticky { gap: 12px; }
  .ml-side-stack .ml-card__header, .ml-side-stack .ml-summary__header { padding: 12px; }
  .ml-side-stack .ml-coupon, .ml-side-stack .ml-summary__body { padding: 12px; }
  .ml-side-stack .ml-item,
  .checkout-drawer .ml-side-stack .ml-item { grid-template-columns: 50px minmax(0, 1fr); padding: 12px 14px; gap: 8px 12px; align-items: start; }
  .ml-side-stack .ml-item__side,
  .checkout-drawer .ml-side-stack .ml-item__side { grid-column: 2; flex-direction: row; justify-content: space-between; align-items: center; gap: 10px; padding-top: 2px; }
  .ml-side-stack .ml-item__image,
  .checkout-drawer .ml-side-stack .ml-item__image { width: 50px; height: 50px; border-radius: 8px; }
  .ml-checkout .ml-coupon__form input,
  .ml-checkout .yp-input { font-size: 14px; }
}

.ml-checkout .ml-side-stack .ml-card, .ml-checkout .ml-side-stack .ml-summary, .ml-checkout .yp-method-option, .ml-checkout .ml-stage { border: 1px solid var(--sk-ds-line); background: var(--ml-card); box-shadow: none; }
.ml-checkout .yp-method-option.is-selected { border-color: color-mix(in srgb, var(--sk-ds-accent) 55%, var(--sk-ds-line)); background: color-mix(in srgb, var(--sk-ds-accent) 4%, var(--ml-card)); box-shadow: none; }
.ml-checkout .ml-card__header, .ml-checkout .ml-summary__header { background: transparent; }
.ml-checkout .ml-cart-products-list { display: flex; flex-direction: column; width: 100%; min-width: 0; box-sizing: border-box; padding: 0; }
.ml-cart-products-list > [role="listitem"] { min-width: 0; border-top: 1px solid var(--ml-border); }
.ml-cart-products-list > [role="listitem"]:first-child { border-top: 0; }
.ml-cart-products-list .ml-item { border-top: 0; }
.ml-checkout-back-bar { display: flex; align-items: center; padding: 8px 14px 0; max-width: var(--rv-page-max, 1312px); width: 100%; margin-inline: auto; box-sizing: border-box; }
.ml-checkout-topbar { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px 0; max-width: var(--rv-page-max, 1312px); width: 100%; margin-inline: auto; box-sizing: border-box; }
.ml-checkout-topbar--with-back { padding-top: 10px; }
.ml-checkout-back { display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; border: 0; background: transparent; padding: 2px 0; color: var(--ml-muted); font: 600 12px/1.3 var(--ml-font); cursor: pointer; transition: color 0.16s ease; }
.ml-checkout-back:hover:not(:disabled) { color: var(--ml-text); }
.ml-checkout-back:disabled { opacity: 0.45; cursor: not-allowed; }
.ml-checkout-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px; list-style: none; margin: 0; padding: 4px; border-radius: 10px; border: 1px solid var(--ml-border); background: var(--ml-soft); }
.ml-checkout-steps li { display: flex; align-items: center; justify-content: center; gap: 5px; padding: 6px 6px; border-radius: 7px; font: 600 11px/1.2 var(--ml-font); color: var(--ml-muted); white-space: nowrap; transition: background 0.16s ease, color 0.16s ease; }
.ml-checkout-step-btn { display: inline-flex; align-items: center; justify-content: center; gap: 5px; width: 100%; border: 0; padding: 0; background: transparent; color: inherit; font: inherit; cursor: pointer; }
.ml-checkout-step-btn:hover { opacity: 0.85; }
.ml-checkout-steps li span { display: inline-grid; place-items: center; width: 18px; height: 18px; border-radius: 999px; font: 800 10px/1 var(--sk-font-heading); background: color-mix(in srgb, var(--ml-muted) 18%, transparent); color: var(--ml-muted); flex-shrink: 0; }
.ml-checkout-steps li.is-current { background: color-mix(in srgb, var(--sk-ds-accent) 14%, var(--ml-card)); color: var(--ml-text); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--sk-ds-accent) 34%, transparent); }
.ml-checkout-steps li.is-current span { background: var(--sk-ds-accent); color: var(--sk-ds-on-accent); }
.ml-checkout-steps li.is-done { color: var(--ml-trust-green); }
.ml-checkout-steps li.is-done span { background: color-mix(in srgb, var(--sk-ds-accent) 22%, transparent); color: var(--ml-trust-green); }
.ml-payment-order-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 12px; margin-top: 10px; border-radius: 10px; border: 1px solid var(--ml-border); background: var(--ml-soft); font-size: 12px; color: var(--ml-muted); }
.ml-payment-order-bar__info { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.ml-payment-order-bar__save { font-size: 11px; font-weight: 700; color: var(--ml-trust-green); }
.ml-payment-order-bar__save.is-vip { color: var(--sk-ds-premium); }
.ml-payment-order-bar strong { color: var(--ml-text); font: 800 14.5px/1.2 var(--sk-font-heading); font-variant-numeric: tabular-nums; flex-shrink: 0; }
.ml-pix-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; list-style: none; margin: 0 0 14px; padding: 0; }
.ml-pix-steps li { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 6px; border-radius: 10px; border: 1px solid var(--ml-border); background: var(--ml-soft); font-size: 10.5px; font-weight: 600; line-height: 1.25; color: var(--ml-muted); text-align: center; }
.ml-pix-steps li span { display: inline-grid; place-items: center; width: 18px; height: 18px; border-radius: 999px; background: color-mix(in srgb, var(--sk-ds-accent) 18%, transparent); color: var(--ml-trust-green); font: 800 10px/1 var(--sk-font-heading); }
.ml-pix-expired-actions { display: grid; gap: 8px; width: 100%; }
.ml-pix-expired-actions .ml-button { width: 100%; min-height: 44px; }
.ml-checkout .ml-card__title { font-size: 13px; }
.ml-checkout .ml-summary__row, .ml-checkout .ml-summary__benefit-item { font-size: 12px; }
.ml-checkout .ml-card__header, .ml-checkout .ml-summary__header { padding: 12px 14px; }
.ml-checkout .ml-coupon, .ml-checkout .ml-summary__body { padding: 14px; }
.ml-checkout .ml-side-stack .ml-summary__total .ml-money--lg { font-size: 22px; }
@media (min-width: 1024px) {
  .ml-checkout .ml-page-subtitle, .ml-checkout .ml-stage-copy { font-size: 12px; }
  .ml-checkout .yp-method-option__header strong { font-size: 13px; }
  .ml-checkout__shell[data-review="true"], .ml-checkout .ml-checkout__grid[data-review="true"] { max-width: none; }
  .ml-checkout__shell[data-review="true"] { padding-inline: clamp(24px, 3vw, 64px); }
  .ml-checkout .ml-side-stack__sticky { grid-template-columns: minmax(0, 1fr) clamp(320px, 30vw, 480px); gap: clamp(16px, 2vw, 32px); position: static; }
  .ml-cart-coupon { grid-column: 1; grid-row: 2; }
  .ml-cart-products { grid-column: 1; grid-row: 1; }
  .ml-side-stack__sticky > .ml-summary { grid-column: 2; grid-row: 1 / span 2; align-self: start; }
  .ml-checkout .ml-side-stack > .ml-button.ml-desktop-only { position: static; width: 100%; margin: 16px 0 0; padding: 0; border: 0; background: transparent; box-sizing: border-box; }
  .ml-checkout .ml-checkout__shell { padding-bottom: 24px; }
}

.ml-checkout .ml-button.ml-button--primary { min-height: 48px; padding: 12px 16px; border: 1px solid transparent; border-radius: 8px !important; background: var(--sk-ds-accent) !important; color: var(--sk-ds-on-accent) !important; box-shadow: none !important; font: 700 13.5px/1.35 var(--sk-font-heading); letter-spacing: 0; text-transform: none; transform: none !important; }
.ml-checkout .ml-button.ml-button--primary:hover:not(:disabled) { transform: none !important; filter: brightness(1.06); }
.ml-checkout .ml-button.ml-button--primary:active:not(:disabled) { transform: none !important; filter: brightness(0.96); }
.ml-checkout .ml-button.ml-button--primary:disabled { opacity: .45; cursor: not-allowed; }

.yp-header__navigation { display: flex; align-items: center; gap: 16px; min-width: 0; }
.yp-header__back { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 36px; min-height: 36px; padding: 6px; border: 0; border-radius: 6px; background: transparent; color: var(--ml-text-sec); font: 500 12px/1.4 var(--ml-font); }
.ml-checkout .ml-checkout__grid { margin-top: 12px; }
.ml-checkout .ml-checkout__grid:focus { outline: none; }
@media (max-width: 640px) { .yp-header__navigation { gap: 8px; } .yp-header__back span { display: none; } }

.yp-secure-field { display: flex; align-items: center; height: 36px; padding: 0; overflow: hidden; box-sizing: border-box; min-width: 0; background: var(--ml-soft); color-scheme: light !important; }
.yp-secure-field iframe { color-scheme: light !important; background: transparent !important; display: block; width: 100%; height: 100%; border: 0; margin: 0; padding: 0; }
.checkout-drawer .yp-input { height: 36px; background: var(--ml-soft); border-radius: var(--sk-r-sm, 6px); border: 1px solid var(--ml-border); font-size: 13px; }
.checkout-drawer .yp-input:focus,
.checkout-drawer .yp-input:focus-visible,
.checkout-drawer .yp-secure-field:focus-within,
.checkout-drawer .ml-coupon input:focus,
.checkout-drawer .ml-coupon input:focus-visible { outline: none !important; outline-offset: 0 !important; border-color: var(--sk-ds-accent); box-shadow: none !important; }
.checkout-drawer .ml-stage { border: 0; padding: 0; background: transparent; border-radius: 0; }
.yp-input[data-invalid="true"] { border-color: var(--sk-ds-danger, var(--sk-palette-red-ef4444)); }
.yp-card-brand-row { display: flex; justify-content: flex-end; margin-bottom: -4px; }
.yp-mp-brand-pill { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--ml-border); background: var(--ml-card); color: var(--ml-text); font: 700 11px/1.2 var(--sk-font-heading); flex-shrink: 0; }
.yp-card-section fieldset { min-width: 0; }
.yp-bank-challenge { display: block; width: 100%; height: 600px; max-height: 75vh; border: 0; background: var(--sk-palette-neutral-ffffff); }
.yp-method-option__header[role="radio"] { cursor: pointer; }
.yp-method-option__header[aria-disabled="true"] { cursor: default; }
.ml-checkout .yp-method-option:not(.is-selected):hover { border-color: color-mix(in srgb, var(--sk-ds-accent) 45%, var(--sk-ds-line)); }
@media (max-width: 1023px) {
  .ml-checkout[data-mobile-dock="single-action"] .sk-auth-back,
  .ml-checkout[data-mobile-dock="payment-options"] .sk-auth-back { bottom: calc(var(--checkout-action-height, 64px) + 10px); z-index: 65; }
  .ml-checkout[data-cart-empty="true"] .sk-auth-back { bottom: calc(var(--rv-nav-mobile-bottom-h, 64px) + 10px); z-index: 65; }
}


.checkout-drawer-layer {
  position: fixed;
  inset: 0;
  z-index: 150;
  display: flex;
  justify-content: flex-end;
  background: color-mix(in srgb, var(--sk-palette-neutral-000000) 56%, transparent);
}
.checkout-drawer-layer[hidden] { display: none; }
.checkout-drawer {
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  width: min(100%, 440px);
  height: 100%;
  display: flex;
  flex-direction: column;
  color: var(--ml-text);
  background: var(--ml-page);
  border: 0;
  box-shadow: var(--ml-shadow-hover);
  contain: layout style;
}
@media (max-width: 479px) {
  .checkout-drawer {
    width: 100%;
    border: 0;
    box-shadow: none;
  }
}
.checkout-drawer *,
.checkout-drawer *::before,
.checkout-drawer *::after {
  box-sizing: border-box;
}
.checkout-drawer__header {
  position: relative;
  flex: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: env(safe-area-inset-top, 0px) 12px 0 18px;
  min-height: 56px;
  background: var(--ml-card);
  border-bottom: 1px solid var(--ml-border);
  box-sizing: border-box;
}
.checkout-drawer__header h2 { font: 700 0.96rem var(--ml-font-heading); letter-spacing: -0.01em; }
.checkout-drawer__header button { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 8px; }
.checkout-drawer__body { position: relative; flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; }
.checkout-drawer .ml-checkout { position: relative; flex: 1 0 auto; min-height: 100%; overflow: visible; }
.checkout-drawer .ml-overlay {
  position: fixed;
  top: calc(56px + env(safe-area-inset-top, 0px));
  right: 0;
  bottom: 0;
  left: auto;
  width: min(100%, 440px);
  z-index: 160;
}
.checkout-drawer .ml-checkout[data-cart-empty="true"] { justify-content: center; }
.checkout-drawer .ml-checkout[data-cart-empty="true"] .sk-page-center { min-height: 0; padding: 28px 16px; }
.checkout-drawer .ml-checkout[data-cart-empty="true"] .sk-orbital { width: 6.25rem; height: 6.25rem; }
.checkout-drawer .ml-checkout .ml-checkout__shell { flex: 1 0 auto; padding-inline: 14px; padding-bottom: 16px; }
.checkout-drawer .ml-checkout .ml-checkout__grid,
.checkout-drawer .ml-checkout .ml-side-stack__sticky { grid-template-columns: minmax(0, 1fr); }
.checkout-drawer .ml-side-stack__sticky > * { grid-column: 1; grid-row: auto; width: 100%; align-self: stretch; }
.checkout-drawer .ml-side-stack__sticky > .ml-summary { align-self: stretch; width: 100%; }
.checkout-drawer .ml-side-stack .ml-item { grid-template-columns: 50px minmax(0, 1fr) auto; gap: 10px 12px; padding: 13px 14px; align-items: center; }
.checkout-drawer .ml-side-stack .ml-item__image { width: 50px; height: 50px; border-radius: 8px; }
.checkout-drawer .ml-side-stack .ml-item__name { font-size: 13.5px; line-height: 1.35; }
.checkout-drawer .ml-side-stack .ml-item__side { grid-column: auto; flex-direction: column; align-items: flex-end; justify-content: center; gap: 6px; min-width: 0; padding-top: 0; }
.checkout-drawer .ml-remove { height: 30px; min-height: 30px; min-width: 30px; padding: 0 9px; font-size: 11px; gap: 5px; }
.checkout-drawer .ml-stage .ml-pix-pending { padding: 14px 2px 6px; }
.checkout-drawer .ml-stage .ml-pix-qr { width: 192px; height: 192px; padding: 10px; border-radius: 14px; margin: 6px auto 14px; }
.checkout-drawer .ml-stage .ml-copy-row { width: 100%; padding: 10px; gap: 10px; margin-bottom: 12px; }
.checkout-drawer .ml-stage .ml-copy-row .ml-copy-row__btn { width: 100% !important; min-width: 0; }
.checkout-drawer .ml-approved { padding: 18px 14px 22px; }
.checkout-drawer .ml-approved__card { padding: 24px 18px; }
.checkout-drawer .sk-auth-back[aria-label="Voltar para a loja"] { display: none; }
.checkout-drawer .yp-footer { padding: 14px 16px 16px; gap: 7px; }
.checkout-drawer .yp-footer__brand-badge { width: 38px; height: 24px; box-shadow: none; }
.checkout-drawer .ml-checkout .ml-mobile-cta-bar {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
  position: sticky;
  bottom: 0;
  left: auto;
  right: auto;
  width: 100%;
  max-width: 100%;
  min-height: 0;
  height: auto;
  padding: 10px 14px calc(12px + env(safe-area-inset-bottom, 0px));
  box-sizing: border-box;
  background: color-mix(in srgb, var(--ml-card) 96%, transparent);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-top: 1px solid var(--ml-border);
  box-shadow: 0 -6px 20px color-mix(in srgb, var(--sk-palette-neutral-000000) 22%, transparent);
  z-index: 35;
  flex-shrink: 0;
}
.checkout-drawer .ml-checkout .ml-mobile-cta-bar__meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: var(--ml-muted);
}
.checkout-drawer .ml-checkout .ml-mobile-cta-bar__meta strong {
  font: 800 15px/1.1 var(--sk-font-heading);
  color: var(--ml-text);
  font-variant-numeric: tabular-nums;
}
.checkout-drawer .ml-checkout .ml-mobile-cta-bar .ml-button {
  width: 100%;
  min-height: 46px !important;
  height: 46px;
  margin: 0;
  font: 700 13.5px/1.3 var(--sk-font-heading);
  box-shadow: none;
}
@media (min-width: 1024px) {
  .checkout-drawer__header {
    height: var(--rv-store-nav-bottom, 86px);
    min-height: var(--rv-store-nav-bottom, 86px);
    padding: var(--rv-store-ticker-h, 31px) 12px 0 18px;
    background: var(--sk-nav-surface, var(--ml-card));
    box-sizing: border-box;
  }
  .checkout-drawer__header button {
    border-radius: var(--sk-r-sm, 6px);
  }
  .checkout-drawer__header::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: var(--rv-store-ticker-h, 31px);
    background: color-mix(in srgb, var(--sk-ds-accent) 10%, var(--sk-nav-surface, var(--ml-card)));
    border-bottom: 1px solid var(--ml-border);
    box-sizing: border-box;
    pointer-events: none;
  }
  .checkout-drawer .ml-overlay {
    top: var(--rv-store-nav-bottom, 86px);
  }
  .checkout-drawer .ml-checkout-back-bar {
    height: var(--rv-store-guide-h, 33px);
    min-height: var(--rv-store-guide-h, 33px);
    padding: 0 14px;
    background: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 2%, var(--sk-nav-surface, var(--ml-card)));
    border-bottom: 1px solid var(--ml-border);
    box-sizing: border-box;
  }
  .checkout-drawer .ml-checkout-topbar:not(.ml-checkout-topbar--with-back) {
    height: var(--rv-store-guide-h, 33px);
    min-height: var(--rv-store-guide-h, 33px);
    padding: 0 14px;
    justify-content: center;
    background: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 1.5%, var(--sk-nav-surface, var(--ml-card)));
    border-bottom: 1px solid var(--ml-border);
    box-sizing: border-box;
  }
  .checkout-drawer .ml-checkout-topbar:not(.ml-checkout-topbar--with-back) .ml-checkout-steps {
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    height: 100%;
    align-items: center;
  }
  .checkout-drawer .ml-checkout-topbar:not(.ml-checkout-topbar--with-back) .ml-checkout-steps li {
    height: 24px;
    padding: 0 6px;
    border-radius: 6px;
    font-size: 10.5px;
  }
  .checkout-drawer .ml-checkout-topbar:not(.ml-checkout-topbar--with-back) .ml-checkout-steps li span {
    width: 16px;
    height: 16px;
    font-size: 9.5px;
  }
  .checkout-drawer .ml-checkout__shell[data-review="true"] { padding-block: 0 16px; }
  .checkout-drawer [data-review="true"] .ml-side-stack__sticky {
    padding-top: 0; padding-bottom: 0; display: flex; flex-direction: column; gap: 12px;
  }
  .checkout-drawer .ml-side-stack__sticky > * { flex: none; width: 100%; align-self: stretch; }
  .checkout-drawer .yp-footer { padding: 14px 16px 16px; }
}
@media (max-width: 639px) {
  .ml-checkout .ml-remove,
  .checkout-drawer .ml-remove {
    min-height: 40px;
    min-width: 40px;
    height: auto;
    padding: 0 10px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .checkout-drawer { animation: checkout-drawer-open .24s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .checkout-drawer-layer[data-closing="true"] .checkout-drawer { animation: checkout-drawer-close .22s cubic-bezier(0.4, 0, 1, 1) forwards; }
  @keyframes checkout-drawer-open { from { transform: translateX(100%); } to { transform: translateX(0); } }
  @keyframes checkout-drawer-close { from { transform: translateX(0); } to { transform: translateX(100%); } }
}

.post-purchase-next {
  margin-top: 18px; padding-top: 16px;
  border-top: 1px solid var(--ml-border, color-mix(in srgb, var(--sk-palette-blue-94a3b8) 25%, transparent));
  text-align: left;
}
.post-purchase-next-title {
  margin: 0 0 4px; font-size: 14px; font-weight: 800; color: inherit;
}
.post-purchase-next-sub {
  margin: 0 0 12px; font-size: 12px; color: var(--ml-muted, var(--sk-palette-blue-64748b)); line-height: 1.45;
}
.post-purchase-next-grid { display: flex; flex-direction: column; gap: 8px; }
.post-purchase-next-card {
  display: flex; align-items: center; gap: 12px; width: 100%;
  padding: 12px 14px; border-radius: 12px;
  border: 1px solid color-mix(in srgb, var(--sk-accent) 20%, transparent);
  background: color-mix(in srgb, var(--sk-accent) 6%, transparent); color: inherit;
  cursor: pointer; text-align: left; font: inherit;
}
.post-purchase-next-card span { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.post-purchase-next-card strong { font-size: 13px; font-weight: 800; }
.post-purchase-next-card em { font-style: normal; font-size: 11px; color: var(--sk-palette-blue-64748b); }

.post-purchase-next-card--vip {
  border-color: var(--sk-ds-premium-line);
  background: var(--sk-ds-premium-soft);
}`,Er=n=>{const r=me(n),s=r.match(/^R\$\s*([\d.]+),(\d{2})$/);return s?{amount:`R$ ${s[1]}`,cents:s[2]}:{amount:r,cents:""}},un=({value:n,size:r="md",previous:s=!1,className:a=""})=>{const u=Er(n),l=me(n);return e.jsxs("span",{className:`ml-money ml-money--${r} ${s?"ml-price-old":""} ${a}`,role:"img","aria-label":l,children:[e.jsx("span",{className:"sr-only",children:l}),e.jsx("span",{"aria-hidden":"true",children:u.amount}),u.cents&&e.jsx("span",{className:"ml-money__cents","aria-hidden":"true",children:`,${u.cents}`})]})},Ct=t.memo(({value:n})=>{const r=n.split("").reduce((a,u)=>a+u.charCodeAt(0),0),s=(a,u,l,S)=>{const v=a-l,b=u-S;return v<0||v>4||b<0||b>4?!1:v===0||v===4||b===0||b===4||v===2&&b===2};return e.jsx("div",{className:"ml-test-qr","aria-label":"QR Code PIX de teste",role:"img",children:Array.from({length:169}).map((a,u)=>{const l=u%13,S=Math.floor(u/13),v=s(l,S,0,0)||s(l,S,8,0)||s(l,S,0,8)||(r+l*17+S*31+l*S*7)%5===0;return e.jsx("span",{className:v?"is-active":void 0},u)})})});Ct.displayName="TestPixQr";const jt=t.memo(()=>e.jsxs("div",{className:"ml-pix-hero-banner",children:[e.jsx("div",{className:"ml-pix-hero-banner__icon",children:e.jsx(p,{className:"fab fa-pix text-2xl sk-fg-accent"})}),e.jsxs("div",{children:[e.jsx("span",{className:"ml-pix-hero-banner__tag",children:"APROVAÇÃO INSTANTÂNEA • 24/7"}),e.jsx("h4",{className:"ml-pix-hero-banner__title font-orbitron",children:"Pagamento via PIX com Liberação Imediata"}),e.jsx("p",{className:"ml-pix-hero-banner__sub",children:"Gere o QR Code com liquidação bancária em segundos. Seu acesso é ativado automaticamente."})]})]}));jt.displayName="PixVisualBox";const Nt=t.memo(({entry:n,removeItem:r,removeGroup:s,coupon:a})=>{const u=n.type==="group",l=n.data,{src:S,onError:v}=jr({imagemCapaUrl:l.imagemCapaUrl||l.image,imagem:l.imagem,imagensAdicionais:l.imagensAdicionais}),b=S||Cr,_=Number(u?l.finalPrice||0:l.preco||0),k=a?.code&&a.rate>0?Number((_*(a.rate/100)).toFixed(2)):0,N=String(l.name||l.nome||"Produto").trim()||"Produto",d=String(l.meta||"").trim();return e.jsxs("article",{className:"ml-item",children:[e.jsx("div",{className:"ml-item__image",children:e.jsx("img",{decoding:"async",src:b,alt:N,width:56,height:56,loading:"lazy",referrerPolicy:"no-referrer",onError:v})}),e.jsxs("div",{className:"ml-item__main",children:[u&&e.jsxs("span",{className:"ml-badge ml-badge--orange",children:[e.jsx(p,{className:"fas fa-box-open",style:{fontSize:9}}),"Combo"]}),e.jsx("h3",{className:"ml-item__name",children:N}),d&&e.jsx("p",{className:"ml-item__meta",children:d}),u&&Array.isArray(l.items)&&l.items.length>0&&e.jsx("ul",{className:"ml-item__sublist",children:l.items.map(x=>{const F=l.totalPrice>0?x.preco/l.totalPrice:0,I=l.discount*F,m=x.preco-I,i=String(x.nome||"Produto").trim();return e.jsxs("li",{className:"ml-item__sub",children:[e.jsx("span",{className:"ml-item__sub-name",children:i}),e.jsxs("span",{className:"ml-item__sub-price",children:[l.discount>0&&e.jsx("span",{className:"ml-price-old",children:me(x.preco)}),e.jsx("span",{className:"ml-price-green",children:me(m)})]})]},x.code||i)})}),k>0&&e.jsxs("p",{className:"ml-item__coupon-note",children:[e.jsx(p,{className:"fas fa-ticket-alt"})," Cupom ",a.code,": − ",me(k)]})]}),e.jsxs("div",{className:"ml-item__side",children:[e.jsxs("div",{className:"ml-item__pricing",children:[u&&l.discount>0&&e.jsx(un,{value:l.totalPrice,size:"sm",previous:!0}),e.jsx(un,{value:u?l.finalPrice:l.preco,size:"md"})]}),e.jsxs("button",{type:"button",className:"ml-remove",onClick:()=>u?s(l.items):r(l.code),"aria-label":"Remover "+String(N)+" do carrinho",children:[e.jsx(p,{className:"fas fa-trash-alt","aria-hidden":!0}),e.jsx("span",{className:"ml-remove__label",children:"Remover"})]})]})]})});Nt.displayName="CartItemRow";const Gn=t.memo(({label:n,onClick:r,disabled:s,totalLabel:a})=>e.jsxs("div",{className:"ml-mobile-cta-bar","data-mobile-checkout-dock":"single-action",role:"region","aria-label":"Ação principal do checkout",children:[a&&e.jsxs("div",{className:"ml-mobile-cta-bar__meta",children:[e.jsx("span",{children:"Total"}),e.jsx("strong",{children:a})]}),e.jsxs("button",{type:"button",onClick:r,disabled:s,className:"ml-button ml-button--primary",children:[e.jsx(p,{className:"fas fa-lock",style:{fontSize:13}}),e.jsx("span",{children:n})]})]}));Gn.displayName="MobileCtaBar";const Pt=t.memo(({onPix:n,isSubmitting:r,disabled:s=!1,selectedMethod:a="pix",amount:u})=>{const l=typeof u=="number"&&Number.isFinite(u)?me(u):"";return e.jsxs("div",{className:"ml-mobile-cta-bar ml-mobile-payment-cta","data-mobile-checkout-dock":"payment-options",role:"region","aria-label":"Finalizar pagamento",children:[l&&e.jsxs("div",{className:"ml-mobile-cta-bar__meta",children:[e.jsx("span",{children:"Total"}),e.jsx("strong",{children:l})]}),e.jsx("button",{type:"button",onClick:n,disabled:r||s,id:"mobile-cta-pix","aria-label":a==="cartao"?"Concluir pagamento (Pagar no Cartão)":"Gerar pagamento (Pagar com PIX)",className:"ml-button ml-button--primary",children:r?e.jsxs(e.Fragment,{children:[e.jsx(p,{className:"fas fa-spinner fa-spin"}),e.jsx("span",{children:a==="cartao"?"Processando...":"Gerando PIX..."})]}):a==="cartao"?e.jsxs(e.Fragment,{children:[e.jsx(p,{className:"fas fa-lock",style:{fontSize:13}}),e.jsx("span",{children:"Pagar com cartão"})]}):e.jsxs(e.Fragment,{children:[e.jsx(p,{className:"fab fa-pix",style:{fontSize:14}}),e.jsx("span",{children:"Gerar PIX"})]})})]})});Pt.displayName="MobilePaymentCtaBar";function St(n,r){const s=String(n||"").trim();return!s||r&&s===r?!0:/\s/.test(s)?!1:/^[A-Za-z0-9]+(?:[_-][A-Za-z0-9]+)+$/.test(s)&&s.length<=24}function Ir(n,r){const s=[r?.nome,n.name,n.nome,r?.nomeBase].map(a=>String(a||"").trim()).filter(Boolean);for(const a of s)if(!St(a,n.code))return a;return"Produto"}function Tr(n){if(!n)return"";const r=String(n.baseWindows||"").trim();if(r)return`Baseado em ${r}`;const s=String(n.versao||"").trim();if(s)return`Versão ${s}`;const a=String(n.edicao||"").trim();return a&&!St(a,n.code)?a:""}function Ar(n,r){return r.find(s=>s.id===n.parentCode||s.code===n.code||(s.variants||[]).some(a=>a.code===n.code))}const Rr=t.memo(({onNavigateToStore:n,onBack:r})=>e.jsx("header",{className:"yp-header",role:"banner",children:e.jsxs("div",{className:"yp-header__inner",children:[e.jsxs("div",{className:"yp-header__navigation",children:[r&&e.jsxs("button",{type:"button",className:"yp-header__back",onClick:r,"aria-label":"Voltar",children:[e.jsx(Jn,{size:16}),e.jsx("span",{children:"Voltar"})]}),e.jsx("button",{type:"button",onClick:n,className:"yp-header__brand","aria-label":"Voltar à loja Skull Legion",children:e.jsx(sr,{})})]}),e.jsxs("div",{className:"yp-header__secure",children:[e.jsx(Sr,{size:16,"aria-hidden":"true"}),e.jsx("div",{className:"yp-header__secure-text",children:e.jsx("strong",{children:"PAGAMENTO"})})]})]})}));Rr.displayName="YampiHeader";const qr=[{id:"visa",name:"Visa",logo:"assets/payments/visa.svg"},{id:"mastercard",name:"Mastercard",logo:"assets/payments/mastercard.svg"},{id:"hipercard",name:"Hipercard",logo:"assets/payments/hipercard.svg"},{id:"mercadopago",name:"Mercado Pago",logo:"assets/payments/mercadopago.svg"},{id:"pix",name:"PIX",logo:"assets/payments/pix.svg"}],Hn=t.memo(({cardAvailable:n=!1})=>e.jsxs("footer",{className:"yp-footer",role:"contentinfo",children:[e.jsxs("div",{className:"yp-footer__brands",role:"group","aria-label":"Bandeiras e formas de pagamento aceitas",children:[qr.filter(r=>n||r.id==="pix").map(r=>e.jsx("div",{className:"yp-footer__brand-badge",children:e.jsx("img",{src:wr(r.logo),alt:r.name,className:"yp-footer__brand-img",width:"40",height:"26",loading:"lazy"})},r.id)),n&&e.jsx("div",{className:"yp-footer__brand-badge yp-footer__brand-badge--more",role:"img","aria-label":"E outras bandeiras aceitas",children:e.jsx("span",{"aria-hidden":"true",children:"+"})})]}),e.jsxs("div",{className:"yp-footer__trust",children:[e.jsx(p,{className:"fas fa-lock","aria-hidden":!0}),e.jsx("span",{children:"Checkout criptografado • Ambiente seguro"})]})]}));Hn.displayName="YampiFooter";const zt=t.memo(({onOpenDownloads:n,onOpenVip:r,isVip:s})=>e.jsxs("section",{className:"post-purchase-next","data-testid":"post-purchase-next","aria-label":"Próximos passos",children:[e.jsx("h3",{className:"post-purchase-next-title",children:"Pedido confirmado — próximos passos"}),e.jsx("p",{className:"post-purchase-next-sub",children:"Seus produtos estão disponíveis na sua conta."}),e.jsxs("div",{className:"post-purchase-next-grid",children:[e.jsxs("button",{type:"button",className:"post-purchase-next-card",onClick:n,children:[e.jsx(Nr,{size:18}),e.jsxs("span",{children:[e.jsx("strong",{children:"Minha Coleção"}),e.jsx("em",{children:"Acesse os arquivos e sistemas adquiridos"})]}),e.jsx(ft,{size:14})]}),!s&&r&&e.jsxs("button",{type:"button",className:"post-purchase-next-card post-purchase-next-card--vip",onClick:r,children:[e.jsx(Pr,{size:18}),e.jsxs("span",{children:[e.jsx("strong",{children:"Clube VIP"}),e.jsx("em",{children:"Descontos e benefícios contínuos"})]}),e.jsx(ft,{size:14})]})]})]}));zt.displayName="PostPurchaseNextSteps";const Or=({user:n,isTestMode:r,onNavigateToStore:s,onViewOrders:a,onOpenVip:u,onOpenCommissions:l})=>{const S=yt(),v=n,b=v?.nome?v.nome.trim().split(" ")[0]:"",_=v?.cpf?v.cpf.replace(/\D/g,"").substring(0,3)+".***.***-**":"",k=async()=>{const N=()=>{if(l)l();else{window.dispatchEvent(new CustomEvent("skull:navigate",{detail:{tab:"commissions"}})),window.dispatchEvent(new CustomEvent("store-navigate-tab",{detail:{tab:"commissions"}}));try{const d=new URL(window.location.href);d.searchParams.set("tab","commissions"),window.history.pushState({},"",d.toString())}catch{window.location.href="?tab=commissions"}}};if(!v){N();return}try{const d=await Pe.acceptAffiliateTerms({emailUsuario:v.email,whatsapp:v.telefone||"00000000000",chavePix:v.cpf||"00000000000"});d?.sucesso&&d?.codigoAfiliado&&h.setItem(V.affiliateCode,d.codigoAfiliado)}catch{}finally{N()}};return e.jsx("div",{className:"ml-approved",children:e.jsxs("section",{className:"ml-approved__card","aria-labelledby":"checkout-approved-title",children:[e.jsx("div",{className:"ml-approved__icon",children:e.jsx(p,{className:"fas fa-check"})}),e.jsx("h2",{id:"checkout-approved-title",children:b?String(b)+", pagamento aprovado!":"Pagamento aprovado!"}),e.jsx("p",{children:r?"Pagamento de teste aprovado localmente. Nenhuma cobrança, venda ou liberação real foi criada.":"Sua compra foi concluída. O produto foi liberado instantaneamente e já está disponível em Minha Coleção."}),!r&&e.jsx("div",{style:{display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap",marginTop:18,padding:"14px 0",borderTop:"1px solid var(--ml-border)",borderBottom:"1px solid var(--ml-border)"},children:[{icon:"fa-download",text:"Acesso imediato",color:"var(--ml-trust-green)"},{icon:"fa-headset",text:"Suporte disponível",color:ze("--sk-palette-violet-a855f7")},{icon:"fa-shield-alt",text:"Compra segura",color:ze("--sk-palette-blue-3b82f6")}].map(({icon:N,text:d,color:x})=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:5,minWidth:70},children:[e.jsx("div",{style:{width:36,height:36,borderRadius:"50%",backgroundColor:`${x}18`,border:`1px solid ${x}25`,display:"grid",placeItems:"center",color:x},children:e.jsx(p,{className:`fas ${N}`,style:{fontSize:14}})}),e.jsx("span",{style:{fontSize:11,color:"var(--ml-muted)",fontWeight:600},children:d})]},d))}),v?.senhaIsCpf&&e.jsxs("div",{className:"ml-warning",style:{color:ze("--sk-palette-red-92400e"),backgroundColor:"color-mix(in srgb, var(--sk-palette-orange-fbbf24) 12%, transparent)",borderColor:"color-mix(in srgb, var(--sk-palette-orange-fbbf24) 35%, transparent)",marginTop:18,textAlign:"left"},children:[e.jsx(p,{className:"fas fa-key",style:{color:ze("--sk-palette-orange-f59e0b"),marginTop:2}}),e.jsxs("div",{children:[e.jsx("strong",{children:"Senha gerada automaticamente"}),e.jsxs("p",{style:{margin:"6px 0 0",fontSize:13,lineHeight:1.45},children:["Sua senha atual é o ",e.jsx("strong",{children:"CPF completo"})," utilizado na compra",_&&e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700},children:[" (",_,")"]}),". Recomendamos que você"," ",e.jsx("button",{type:"button",onClick:()=>window.location.href="?tab=perfil",className:"ml-link-button",children:"altere sua senha"})," ","em Minha Conta o quanto antes."]})]})]}),e.jsxs("div",{className:"ml-approved__actions",children:[e.jsxs("button",{type:"button",onClick:a,className:"ml-button ml-button--primary",children:[e.jsx(p,{className:"fas fa-download",style:{fontSize:13}}),e.jsx("span",{children:r?"Ver Minha Coleção":"Ir para Minha Coleção"})]}),e.jsxs("button",{type:"button",onClick:s,className:"ml-button ml-button--secondary",children:[e.jsx(p,{className:"fas fa-arrow-left",style:{fontSize:12}}),e.jsx("span",{children:"Continuar na loja"})]})]}),e.jsx(zt,{onOpenDownloads:a,onOpenVip:S.vipEnabled?u||(()=>{window.location.href="?tab=vip"}):void 0,isVip:!!v?.isVIP}),S.affiliateEnabled&&e.jsxs("div",{className:"ml-approved__affiliate animate-slide-up",style:{animationDelay:"0.3s"},children:[e.jsxs("h3",{className:"ml-card__title",style:{marginBottom:10,justifyContent:"flex-start"},children:[e.jsx(p,{className:"fas fa-hand-holding-usd",style:{color:"var(--ml-trust-green)",fontSize:14}}),"Transforme sua compra em renda extra"]}),e.jsx("p",{style:{textAlign:"left",fontSize:13.5,lineHeight:1.55,color:"var(--ml-muted)",marginBottom:14},children:"Agora que você utiliza nossos sistemas, pode recomendá-los para colegas e ganhar comissão real por cada venda."}),e.jsxs("button",{type:"button",onClick:k,className:"ml-button ml-button--secondary",style:{width:"100%"},children:["Ativar minha conta de afiliado",e.jsx(p,{className:"fas fa-chevron-right",style:{fontSize:11}})]})]})]})})},Dr=[],mn=n=>String(n||"").trim().toUpperCase(),Fr=n=>(n||[]).map(r=>`${String(r.code||r.parentCode||"").trim()}:${String(r.licenca?.id||r.licenca?.nome||"")}:${r.isRepurchase?"1":"0"}`).filter(Boolean).sort().join("|"),Un=()=>{try{return mn(h.getItem(V.refToken))}catch{return""}};function ht(){try{const n=h.getItem(V.appliedCouponCatalog);if(!n)return null;const r=JSON.parse(n);return!r||typeof r.catalogCode!="string"||!Array.isArray(r.requiredCodes)?null:{catalogId:String(r.catalogId||""),catalogCode:r.catalogCode.trim().toUpperCase(),catalogTitle:String(r.catalogTitle||""),creatorName:String(r.creatorName||""),requiredCodes:r.requiredCodes.map(String).filter(Boolean),catalogRevision:String(r.catalogRevision||"")}}catch{return null}}function Mr(){try{const n=new AudioContext,r=(s,a,u,l=.3)=>{const S=n.createOscillator(),v=n.createGain();S.connect(v),v.connect(n.destination),S.frequency.value=s,S.type="sine",v.gain.setValueAtTime(l,n.currentTime+a),v.gain.exponentialRampToValueAtTime(.001,n.currentTime+a+u),S.start(n.currentTime+a),S.stop(n.currentTime+a+u)};r(880,0,.12,.4),r(1100,.08,.12,.35),r(1320,.16,.18,.3),r(1760,.24,.4,.25),setTimeout(()=>n.close(),1500)}catch{}}function Br(n){const{cart:r,products:s,catalogProducts:a,user:u,policy:l,allowAffiliate:S,appliedCoupon:v}=n,b=Kn(u?.isVIP,u?.validadeAcesso),_=i=>a.find(f=>f.code===i.code)||a.find(f=>(f.variants||[]).some(A=>A.code===i.code))||a.find(f=>f.id===i.parentCode),k=(i,f)=>{if(i.isRepurchase||Number(i.lockedPrice)>0)return Number(i.preco)||0;if(i.licenca&&typeof i.preco=="number"&&i.preco>0){if(i.licenca.precoPix!==void 0){const g=Number(i.licenca.precoPromocao),E=g>0&&g<i.licenca.precoPix?g:i.licenca.precoPix;return f?Math.min(i.licenca.precosVip?.[dr()]??E,E):E}return f&&i.licenca.precoVip?i.licenca.precoVip:i.licenca.precoPromocao&&i.licenca.precoPromocao<i.preco?i.licenca.precoPromocao:i.preco}const A=_(i),C=A?_r.price({...A,code:i.code},f):0;return C>0?C:Number(i.preco)||0},N=r.map(i=>({...i,preco:k(i,!1),precoVip:k(i,b)})),d=yr(N,l,S&&!!v&&!!l),x=N.map(i=>{const f=Ar(i,s),A=i.licenca?`Plano: ${i.licenca.nome}${i.licenca.tempoUso?" ("+i.licenca.tempoUso+")":""}`:"";return{type:"item",data:{...i,nome:Ir(i,f),imagem:f?.imagemCapaUrl||f?.imagem||i.imagem,meta:A||Tr(f)}}}),F=r.map((i,f)=>({...i,preco:d.items[f].paidCents/100})),I=d.paidCents/100,m=(d.paidCents+d.couponDiscountCents)/100;return{itemsToRender:x,proportionalCart:F,totalOriginal:d.publicCents/100,totalDiscount:d.vipDiscountCents/100,vipDiscount:d.vipDiscountCents/100,couponBaseTotal:m,couponDiscount:d.couponDiscountCents/100,couponDiscountRate:m>0?Number((d.couponDiscountCents/m).toFixed(2)):0,finalTotal:I,couponEligible:d.couponEligible}}function Vr({user:n,policy:r,sessionRef:s,captureSession:a,quoteRevisionRef:u,paymentOptionsRef:l,continueToPaymentRef:S,onLoginRequired:v,onUserProfileUpdated:b,showNotify:_}){const k=t.useRef(!1),N=t.useRef(0),d=t.useRef(null),x=t.useCallback(()=>(d.current=null,N.current+=1,N.current),[]),[F,I]=t.useState({nome:n?.nome||"",email:n?.email||"",cpf:n?.cpf||""}),m=t.useRef(F);t.useEffect(()=>{m.current=F},[F]);const[i,f]=t.useState(!1),[A,C]=t.useState(""),[g,E]=t.useState("+55"),[y,c]=t.useState(""),[L,re]=t.useState(null),[Z,X]=t.useState(null),[ae,ie]=t.useState(null),[pe,le]=t.useState(!1);t.useEffect(()=>{if(n){const H={nome:n.nome,email:n.email,cpf:n.cpf||""};m.current=H,I(H)}},[n?.nome,n?.email,n?.cpf]);const w=t.useCallback(()=>{x(),k.current=!1,le(!1),f(!1)},[x]),G=t.useCallback((H=m.current)=>H.nome.trim()?mr(H.email)?ct(H.cpf)?!0:(_("CPF inválido.","erro"),!1):(_("Use um e-mail válido.","erro"),!1):(_("Preencha seu nome.","erro"),!1),[_]),$=t.useCallback(()=>{if(!n)return v?.(),!1;if(!r&&d.current!==null)return!1;const H=x();if(vr.isCheckoutProfileComplete(n))return!0;const ge=()=>{C(dt(m.current.cpf||""));const P=ur(n.telefone);E(P.ddi),c(P.numero),re(null),X(null),ie(null),f(!0)};if(!r){d.current=H;const P=a(),M=()=>P()&&H===N.current;return _t.getPolicy().then(T=>{M()&&(T?ge():_("Política de afiliados indisponível. Tente novamente após atualizar a loja.","erro"))}).catch(()=>{M()&&_("Política de afiliados indisponível. Tente novamente após atualizar a loja.","erro")}).finally(()=>{M()&&(d.current=null)}),!1}return ge(),!1},[n,v,r,a,_,x]),O=t.useCallback(()=>{pe||(x(),re(null),X(null),ie(null),f(!1))},[pe,x]),ue=t.useCallback(H=>{C(dt(H)),L&&re(null),ae&&ie(null)},[L,ae]),_e=t.useCallback(H=>{c(mt(H,g)),Z&&X(null),ae&&ie(null)},[g,Z,ae]),we=t.useCallback(H=>{E(H),c(ge=>mt(ge,H)),X(null),ie(null)},[]),ce=t.useCallback(async()=>{if(!s.current.active||k.current)return;if(!n){O(),v?.();return}if(!ct(A)){re("Informe um CPF válido para continuar.");return}if(!pr(y,g)){X("Informe um WhatsApp válido para continuar.");return}x();const H=a(),ge=u.current.revision;k.current=!0,le(!0),re(null),X(null),ie(null);try{const P=await kr.completeCheckoutProfile(n,{cpf:A,whatsapp:y,ddi:g});if(!H())return;if(!P?.sucesso||!P.cpf||!P.telefone){ie(P?.mensagem||"Não foi possível concluir seu cadastro. Tente novamente.");return}const M={...m.current,cpf:P.cpf};if(m.current=M,I(M),b?.({cpf:P.cpf,telefone:P.telefone}),!H())return;f(!1);const T=ge===u.current.revision;_(T?"Cadastro concluído com segurança. Continuando sua compra...":"Cadastro concluído com segurança. Revise seu carrinho para continuar.","sucesso"),T&&await S.current(l.current)}catch{if(!H())return;ie("Não foi possível concluir seu cadastro. Verifique sua conexão e tente novamente.")}finally{H()&&(k.current=!1,le(!1))}},[n,A,y,g,O,v,b,_,a,x,s,u,l,S]);return{formData:F,formDataRef:m,isProfileCompletionOpen:i,profileCpf:A,profileWhatsappDdi:g,profileWhatsapp:y,profileCpfError:L,profileWhatsappError:Z,profileCompletionError:ae,isCompletingProfile:pe,invalidateProfileHydration:x,resetProfileState:w,validateForm:G,ensureCheckoutProfile:$,handleCloseProfileCompletion:O,handleProfileCpfChange:ue,handleProfileWhatsappChange:_e,handleProfileWhatsappDdiChange:we,handleCompleteProfile:ce}}function $r({cart:n,user:r,identity:s,currentCartSignature:a,policy:u,affiliateEnabled:l,status:S,setStatus:v,pixData:b,resetTerminalPix:_,sessionRef:k,captureSession:N,activePixRef:d,isSubmittingRef:x,continuationRef:F,paymentRequestRef:I,showNotify:m}){const i=t.useRef(0),[f,A]=t.useState(()=>h.getItem(V.appliedCoupon)||en.getPendingCatalog()?.catalogCode||""),[C,g]=t.useState(()=>h.getItem(V.appliedCoupon)?"valid":"idle"),[E,y]=t.useState(()=>h.getItem(V.appliedCouponOwner)||""),[c,L]=t.useState(()=>h.getItem(V.appliedCoupon)),[re,Z]=t.useState(ht),[X,ae]=t.useState(()=>en.getPendingCatalog()),ie=t.useRef(null),pe=t.useRef(null),le=t.useRef(null),[w,G]=t.useState(Un),$=t.useRef(!1),O=t.useCallback(T=>{$.current=T},[]),ue=t.useCallback(()=>{i.current+=1},[]),_e=t.useCallback(()=>{h.removeItem(V.refToken),h.removeItem(V.appliedCoupon),h.removeItem(V.appliedCouponOwner),h.removeItem(V.appliedCouponCatalog),h.removeItem(V.pendingAffiliateCatalog),L(null),Z(null),ae(null)},[]),we=t.useCallback(()=>{i.current+=1,L(null),A(""),y(""),g("idle"),G(""),h.removeItem(V.appliedCoupon),h.removeItem(V.appliedCouponOwner),h.removeItem(V.refToken)},[]);t.useEffect(()=>{const T=()=>{if(b&&S==="pending_pix"||x.current)return;i.current+=1,(S==="approved"||S==="expired")&&_();const R=h.getItem(V.appliedCoupon),D=en.getPendingCatalog();ie.current=null,pe.current=null,L(R),A(R||D?.catalogCode||""),y(h.getItem(V.appliedCouponOwner)||""),Z(ht()),ae(D),g(R?"valid":"idle"),G(Un())};return window.addEventListener(xt,T),()=>window.removeEventListener(xt,T)},[b,S,_,x]);const ce=t.useCallback(async(T,R={})=>{if(!Pn.get().affiliateEnabled||!k.current.active||d.current||x.current||F.current)return;const D=N(),oe=++i.current,se=()=>D()&&oe===i.current&&!d.current&&!x.current,ne=mn(T);if(!ne){m("Digite um código de cupom.","erro");return}if(!u){R.silent||m("Política de afiliados indisponível. Tente novamente em instantes.","erro");return}if(!$.current){R.silent||m("Adicione um produto pago ao carrinho para aplicar o código.","erro");return}if(!r&&!R.allowGuestCatalog){R.silent||m("Faça login para usar cupom de desconto.","erro");return}if(r&&mn(r.codigoAfiliado)===ne){m("Cupom desativado para esta compra! Não é permitido utilizar um cupom gerado pelo seu próprio CPF/E-mail, pois viola as políticas de segurança da plataforma.","erro");return}g("validating");try{if(!Ae.isMockMode&&pn.getCatalogFreshness()!=="live"){const fe=await pn.waitForLiveCatalogSync(2e4);if(!se())return;if(!fe.ok){g("idle"),R.silent||m("Não foi possível confirmar o catálogo com o servidor agora. Tente novamente em instantes.","erro");return}}const be=n.map(fe=>String(fe.code||"").trim()).filter(Boolean),ee=await Pe.validateCoupon(ne,r?.email,be);if(!se())return;if(ee.sucesso&&ee.codigoValido){if(ie.current=null,r?.email&&(le.current=`${ne}|${r.email.trim().toLowerCase()}`),L(ne),A(ne),y(ee.nomeAfiliado||"Afiliado"),g("valid"),h.setItem(V.appliedCoupon,ne),h.setItem(V.appliedCouponOwner,ee.nomeAfiliado||"Afiliado"),ee.isCatalogCode&&Array.isArray(ee.catalogCodes)&&ee.catalogCodes.length>0){const fe={catalogId:String(ee.catalogId||""),catalogCode:ne,catalogTitle:String(ee.catalogTitle||""),creatorName:String(ee.nomeAfiliado||"Afiliado"),requiredCodes:ee.catalogCodes.map(String).filter(Boolean),catalogRevision:String(ee.catalogRevision||"")};Z(fe),h.setItem(V.appliedCouponCatalog,JSON.stringify(fe))}else Z(null),h.removeItem(V.appliedCouponCatalog);R.silent||m(`Código de ${ee.nomeAfiliado||"afiliado"} aplicado!`,"sucesso")}else g("invalid"),L(null),y(""),Z(null),h.removeItem(V.appliedCoupon),h.removeItem(V.appliedCouponOwner),h.removeItem(V.appliedCouponCatalog),(!R.silent||/próprio|auto-indica/i.test(String(ee.mensagem||"")))&&m(ee.mensagem||"Código inválido ou expirado.","erro")}catch{if(!se())return;g("invalid"),R.silent||m("Sem conexão para validar cupom.","erro")}},[r,m,u,N,n,k,d,x,F]),H=t.useCallback(async()=>{if(!Pn.get().affiliateEnabled)return;const T=mn(f),R=!!(X&&T&&T===X.catalogCode);await ce(f,{allowGuestCatalog:R})},[ce,f,X]),ge=t.useCallback(()=>{!k.current.active||d.current||x.current||(i.current+=1,c&&(ie.current=c),le.current=null,L(null),A(""),y(""),Z(null),g("idle"),h.removeItem(V.appliedCoupon),h.removeItem(V.appliedCouponOwner),h.removeItem(V.appliedCouponCatalog))},[c,k,d,x]);t.useEffect(()=>{if(!l||!X||!u||!$.current||n.length===0||d.current||x.current||F.current)return;const T=mn(X.catalogCode);if(!T||ie.current===T||c===T&&C==="valid")return;const R=new Set(n.map(se=>String(se.code||"").trim()));if(!(X.codes.length>0&&X.codes.every(se=>R.has(se))))return;const oe=`${T}|${a}|${s}`;pe.current!==oe&&(pe.current=oe,A(T),ce(T,{silent:!0,allowGuestCatalog:!0}))},[l,X,u,n,c,C,a,s,ce,d,x,F]),t.useEffect(()=>{if(!l||!r?.email||!c||S!=="idle"||d.current||x.current)return;const T=`${c}|${r.email.trim().toLowerCase()}`;if(le.current===T)return;le.current=T;const R=N(),D=++i.current,oe=n.map(se=>String(se.code||"").trim()).filter(Boolean);Pe.validateCoupon(c,r.email,oe).then(se=>{!R()||D!==i.current||(!se.sucesso||!se.codigoValido)&&(ie.current=c,L(null),y(""),Z(null),g("invalid"),h.removeItem(V.appliedCoupon),h.removeItem(V.appliedCouponOwner),h.removeItem(V.appliedCouponCatalog),m(se.mensagem||"Cupom desativado para esta compra! Não é permitido utilizar um cupom gerado pelo seu próprio CPF/E-mail.","erro"))}).catch(()=>{})},[l,r?.email,c,S,n,N,m,d,x]),t.useEffect(()=>{const T=()=>{G(Un()),ae(en.getPendingCatalog())};return T(),window.addEventListener("storage",T),()=>window.removeEventListener("storage",T)},[]);const P=l&&X?{code:X.catalogCode,ownerName:X.creatorName||E||"Afiliado",status:c===X.catalogCode&&C==="valid"?"applied":"detected",isApplied:c===X.catalogCode&&C==="valid",isCatalogNotice:!0,catalogTitle:X.title}:l&&w?{code:w,ownerName:c===w?E:"",status:c===w&&C==="valid"?"applied":"detected",isApplied:c===w&&C==="valid"}:null;t.useEffect(()=>{n.length===0&&c&&ge()},[n.length,c,ge]),t.useEffect(()=>{if(!c||!re||!re.requiredCodes.length||re.catalogCode!==c||d.current||x.current)return;const T=new Set(n.map(D=>String(D.code||"").trim()));re.requiredCodes.filter(D=>!T.has(D)).length>0&&(ge(),m(`O código ${c} exige o catálogo completo${re.creatorName?` de ${re.creatorName}`:""} e foi desativado porque um item foi removido.`,"erro"))},[n,c,re,ge,m,d,x]);const M=t.useCallback(async T=>{if(!c)return!0;const R=N(),D=i.current,oe=I.current,se=()=>R()&&D===i.current&&oe===I.current;v("processing");try{const ne=n.map(ee=>String(ee.code||"").trim()).filter(Boolean),be=await Pe.validateCoupon(c,T||void 0,ne);return se()?!be.sucesso||!be.codigoValido?(L(null),y(""),Z(null),h.removeItem(V.appliedCoupon),h.removeItem(V.appliedCouponOwner),h.removeItem(V.appliedCouponCatalog),m(be.mensagem||"Cupom desativado para esta compra! Não é permitido utilizar um cupom gerado pelo seu próprio CPF/E-mail, pois viola as políticas de segurança da plataforma.","erro"),v("idle"),!1):(v("idle"),!0):!1}catch{return se()&&(m("Falha de conexão. Verifique a internet.","erro"),v("idle")),!1}},[c,m,N,n,I,v]);return{couponRequestRef:i,couponInput:f,setCouponInput:A,couponStatus:C,setCouponStatus:g,couponOwnerName:E,appliedCoupon:c,affiliateReferral:P,setCouponEligibleFlag:O,bumpCouponRequest:ue,clearCouponStorageAfterPayment:_e,clearCouponOnAffiliateDisabled:we,handleApplyCoupon:H,handleRemoveCoupon:ge,validateAppliedCouponForBuyer:M}}const Lr=Ae.pixTestMode;function Wr({cart:n,setCart:r,products:s,user:a,purchasedItems:u=Dr,onPaymentApproved:l,onUserProfileUpdated:S,onLoginRequired:v,showNotify:b,paymentStepActive:_=!1,isActive:k=!0}){const N=wt(),{affiliateEnabled:d,vipEnabled:x}=yt(),F=`${a?.uid||""}:${a?.email||""}`,I=t.useRef({identity:F,active:!0});I.current.identity!==F&&(I.current.active=!1,I.current={identity:F,active:!0});const m=t.useCallback(()=>{const o=I.current;return()=>o.active&&I.current===o},[]);t.useEffect(()=>{I.current={identity:F,active:!0};const o=I.current;return()=>{o.active=!1}},[F]),t.useEffect(()=>()=>{i.current+=1,C.current=!1},[k]);const i=t.useRef(0),f=t.useRef(!1),A=t.useRef(0),C=t.useRef(!1),g=t.useRef(null),E=t.useRef(null),y=t.useMemo(()=>Fr(n),[n]),[c,L]=t.useState(null),re=t.useRef(void 0),Z=t.useRef(null),[X,ae]=t.useState(1),[ie,pe]=t.useState(()=>Ae.isMockMode),[le,w]=t.useState(!1),[G,$]=t.useState(null),[O,ue]=t.useState(null),[_e,we]=t.useState(null),ce=t.useRef(null),[H,ge]=t.useState("");t.useEffect(()=>{let o=!0;return(async()=>{try{const q=await Pe.paymentCapabilities?.({allowRemote:!!_});o&&q&&(q.publicKey||_||Ae.isMockMode)&&(pe(q.cartao===!0),ge(q.publicKey||""))}catch{o&&!Ae.isMockMode&&Ae.pixTestMode&&pe(!1)}})(),()=>{o=!1}},[_]);const[P,M]=t.useState("idle"),[T,R]=t.useState(!1),[D,oe]=t.useState(null),se=t.useRef(k);se.current=k;const ne=t.useRef(null),[be,ee]=t.useState(!1),[fe,Ce]=t.useState(null),[nn,Be]=t.useState(""),[Sn,Ee]=t.useState(!1),[zn,Ie]=t.useState(null),[gn,ve]=t.useState(null),[En,xn]=t.useState(!1),Ve=t.useRef(null),Xe=t.useRef(!1),tn=t.useRef(0),$e=t.useRef(0),U=t.useRef(!1);t.useEffect(()=>(en.setPixPending(!!(T||D&&P==="pending_pix")),()=>en.setPixPending(!1)),[D,T,P]);const Re=t.useRef(()=>{}),rn=t.useRef(async()=>{}),In=t.useCallback(()=>{w(!1),ue(null),oe(null),Ce(null),M("idle")},[]),{couponRequestRef:Ue,couponInput:Tn,setCouponInput:An,couponStatus:an,setCouponStatus:fn,couponOwnerName:Rn,appliedCoupon:he,affiliateReferral:Te,setCouponEligibleFlag:qn,bumpCouponRequest:hn,clearCouponStorageAfterPayment:bn,clearCouponOnAffiliateDisabled:on,handleApplyCoupon:On,handleRemoveCoupon:Dn,validateAppliedCouponForBuyer:Ke}=$r({cart:n,user:a,identity:F,currentCartSignature:y,policy:N,affiliateEnabled:d,status:P,setStatus:M,pixData:D,resetTerminalPix:In,sessionRef:I,captureSession:m,activePixRef:g,isSubmittingRef:U,continuationRef:f,paymentRequestRef:i,showNotify:b}),Le=fr(s,a),Fn=gr(),qe=JSON.stringify([Le,a?.planoVip,Fn]),sn=Kn(a?.isVIP,a?.validadeAcesso),je=t.useRef({cart:n,products:s,purchasedItems:u,appliedCoupon:he,isVIP:sn,pricingRevision:qe,policyRevision:N?.revision,revision:0}),Se=je.current;(Se.cart!==n||Se.products!==s||Se.purchasedItems!==u||Se.appliedCoupon!==he||Se.isVIP!==sn||Se.pricingRevision!==qe||Se.policyRevision!==N?.revision)&&(je.current={cart:n,products:s,purchasedItems:u,appliedCoupon:he,isVIP:sn,pricingRevision:qe,policyRevision:N?.revision,revision:Se.revision+1});const{formDataRef:ye,isProfileCompletionOpen:vn,profileCpf:kn,profileWhatsappDdi:ln,profileWhatsapp:Mn,profileCpfError:yn,profileWhatsappError:Oe,profileCompletionError:Bn,isCompletingProfile:_n,invalidateProfileHydration:xe,resetProfileState:wn,validateForm:cn,ensureCheckoutProfile:Je,handleCloseProfileCompletion:Et,handleProfileCpfChange:It,handleProfileWhatsappChange:Tt,handleProfileWhatsappDdiChange:At,handleCompleteProfile:Rt}=Vr({user:a,policy:N,sessionRef:I,captureSession:m,quoteRevisionRef:je,paymentOptionsRef:re,continueToPaymentRef:rn,onLoginRequired:v,onUserProfileUpdated:S,showNotify:b}),Yn=t.useRef(F);t.useEffect(()=>{Yn.current!==F&&(Yn.current=F,wn(),hn(),i.current+=1,f.current=!1,A.current+=1,C.current=!1,g.current=null,E.current=null,U.current=!1,R(!1),Ee(!1),Ie(null),ee(!1),ne.current=null,w(!1),ue(null),oe(null),Ce(null),ve(null),M("idle"),L(null),Z.current=null,re.current=void 0)},[F,wn,hn]);const De=t.useCallback((o,q=d,z=s)=>Br({cart:n,products:s,catalogProducts:z,user:a,policy:o,allowAffiliate:q,appliedCoupon:he}),[n,s,he,a,qe,d]),[Zn,qt]=t.useState(null),Cn=t.useMemo(()=>De(N),[De,N]);t.useEffect(()=>{if(!(d||g.current||U.current)){if(he){const o=De(N,!0).finalTotal;Math.abs(o-Cn.finalTotal)>.009&&L({previousTotal:o,nextTotal:Cn.finalTotal})}on()}},[d,he,De,N,Cn.finalTotal,P,on]);const{itemsToRender:Ot,proportionalCart:Dt,totalOriginal:Ft,totalDiscount:Mt,vipDiscount:Bt,couponBaseTotal:Vt,couponDiscount:$t,couponDiscountRate:Lt,finalTotal:jn,couponEligible:et}=D&&Zn?Zn:Cn;qn(et),t.useEffect(()=>{if(n.length===0||!a)return;let o="";try{o=h.getSessionItem("skull_checkout_express")||(h.getSessionItem("skull_vip_express")==="1"?"vip":"")}catch{o=""}if(!o)return;const q=n.length===1&&ut({code:n[0].code,nome:n[0].nome,id:n[0].parentCode||n[0].code}),z=n.every(Q=>Q.isRepurchase);if(o==="vip"&&!q||o==="repurchase"&&!z)return;!!(a.cpf&&String(a.cpf).replace(/\D/g,"").length>=11)&&X===1&&P==="idle"&&ae(3);try{h.removeSessionItem("skull_checkout_express"),h.removeSessionItem("skull_vip_express")}catch{}},[n,a?.email,a?.cpf]),t.useEffect(()=>{if(!(!a?.email||P!=="idle"||D||g.current||U.current))try{const o=h.getJSON("skull_pending_payment",null);if(!o?.id||!o?.email||String(o.email).trim().toLowerCase()!==String(a.email).trim().toLowerCase())return;if(o.cartSignature&&y&&o.cartSignature!==y){h.removeItem("skull_pending_payment");return}const z=typeof o.expiresAt=="number"&&Number.isFinite(o.expiresAt)&&o.expiresAt<=Date.now();ne.current={qrCode:String(o.qrCode||""),qrCodeBase64:String(o.qrCodeBase64||"")},g.current=String(o.id),E.current=o.cartSignature||y||null,w(o.metodoPagamento==="cartao");const W=!z&&/^(?:FB|PIX)-/.test(String(o.id));oe({id:String(o.id),qrCode:W&&o.qrCode||"",qrCodeBase64:W&&o.qrCodeBase64||""}),Ce(typeof o.expiresAt=="number"?o.expiresAt:null),ae(3),ee(!1),M(z?"expired":"pending_pix"),z&&(ne.current=null,h.setJSON("skull_pending_payment",{...o,qrCode:"",qrCodeBase64:""}))}catch{}},[a?.email,P,D,y]),t.useEffect(()=>{if(!(P!=="pending_pix"||!g.current)&&y){if(!E.current){E.current=y;return}if(E.current!==y){E.current=null,g.current=null,ce.current=null,i.current+=1,C.current=!1,U.current=!1,Ee(!1),L(null),Z.current=null,M("idle"),R(!1),Ce(null),ae(1),w(!1),ue(null),oe(null),ve(null);try{h.removeItem("skull_pending_payment")}catch{}}}},[P,y]),t.useEffect(()=>{if(!fe){Be("");return}const o=()=>{const z=fe-Date.now();if(z<=0){if(Be("Expirado"),P==="pending_pix"&&!le&&!be){M("expired"),ne.current=null,oe(j=>j?{...j,qrCode:"",qrCodeBase64:""}:null);const B=h.getJSON("skull_pending_payment",null);B&&h.setJSON("skull_pending_payment",{...B,qrCode:"",qrCodeBase64:""})}return}const W=Math.floor(z/6e4),Q=Math.floor(z%6e4/1e3);Be(`${String(W).padStart(2,"0")}:${String(Q).padStart(2,"0")}`)};o();const q=setInterval(o,1e3);return()=>clearInterval(q)},[fe,P,le,be]);const nt=k&&(T||P==="pending_pix");t.useEffect(()=>(st(nt),lt(T||!!O),()=>{st(!1),lt(!1)}),[nt,T,O]),t.useEffect(()=>()=>{Ve.current&&clearTimeout(Ve.current)},[]);const dn=t.useCallback(async o=>{if(I.current.active){g.current=null,Xe.current=!1,tn.current=0,E.current=null,ce.current=null,h.removeItem("skull_payment_attempt"),we(null),Ie(null),Mr(),pt("success"),M("approved"),r([]),R(!1),U.current=!1;try{h.setJSON(V.userCart,[])}catch{}try{h.removeItem("skull_pending_payment")}catch{}bn(),bt(()=>import("./StoreSyncCoordinator.BMWqdj7A.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url).then(q=>q.StoreSyncCoordinator.broadcast({type:"orders_updated",email:ye.current.email})).catch(()=>{}),l(o)}},[r,l,bn,ye]);t.useEffect(()=>{Re.current=dn},[dn]),t.useEffect(()=>{const o=g.current;if(P==="pending_pix"&&o?.startsWith("TEST-PIX-")&&nn==="Expirado"){g.current=null,M("expired");return}(P==="pending_pix"||P==="expired")&&o&&u.some(q=>String(q.numeroPedido)===o)&&Re.current()},[P,u,nn]);const tt=t.useCallback(()=>n.some(o=>o.code!=="360"&&hr(o,u,a)==="owned")?{ok:!1,reason:"Há um produto com acesso ativo neste carrinho. Acesse sua coleção ou remova o produto antes de continuar."}:br.assertCheckoutReady(n,s,ye.current,Kn(a?.isVIP,a?.validadeAcesso)),[n,s,a,u]),Nn=!n.some(o=>Number(o.lockedPrice)>0),Ge=t.useCallback(async o=>{if(!I.current.active||g.current||U.current||C.current)return;if(!x&&n.some(ke=>ut({...ke,id:ke.parentCode||ke.code}))){b("Novas adesões VIP estão indisponíveis. Remova o plano do carrinho para continuar.","erro");return}if(c&&Z.current!==c.nextTotal)return;const q=m(),z=++i.current,W=()=>q()&&z===i.current,Q=je.current,B=Ue.current,j=ye.current;if(!cn(j))return;const K=tt();if(!K.ok){const ke=K.reason||"Não foi possível validar seu carrinho.";ve(ke),b(ke,"erro");return}const te=De(N),J=o?.metodoPagamento||"pix",Vn=J==="pix"&&Nn;U.current=!0,ve(null),R(!0),M("processing");try{if(!Vn&&!Ae.isMockMode&&pn.getCatalogFreshness()!=="live"){const de=await pn.waitForLiveCatalogSync(2e4);if(!W())return;if(!de.ok)throw new Error("Não foi possível confirmar preços e disponibilidade atuais no servidor. Tente novamente em instantes.");if(de.changed.includes("products")&&Array.isArray(de.produtos)&&de.produtos.length>0){const Me=de.produtos;if(n.find(ot=>{const Wn=String(ot.code||"").trim(),Xn=String(ot.parentCode||"").trim();return!Me.some(Ze=>Ze.code===Wn||Ze.id===Wn||Xn&&(Ze.code===Xn||Ze.id===Xn)||Array.isArray(Ze.variants)&&Ze.variants.some(rr=>String(rr.code||"").trim()===Wn))}))throw new Error("Um ou mais itens do carrinho tiveram a disponibilidade alterada no servidor. Revise o carrinho antes de continuar.");const Ye=De(N,d,Me);if(Math.abs(Ye.finalTotal-te.finalTotal)>.009&&Z.current!==Ye.finalTotal){re.current=o,L({previousTotal:te.finalTotal,nextTotal:Ye.finalTotal}),M("idle"),R(!1),U.current=!1;return}}}const ke=d&&!N&&(!Vn||!!he),We=ke?await _t.getPolicy(!0):N;if(!W())return;const Qe=je.current;if(Q.cart!==Qe.cart||Q.products!==Qe.products||Q.purchasedItems!==Qe.purchasedItems||Q.appliedCoupon!==Qe.appliedCoupon||Q.isVIP!==Qe.isVIP||Q.pricingRevision!==Qe.pricingRevision||B!==Ue.current||JSON.stringify(j)!==JSON.stringify(ye.current)){M("idle"),R(!1),U.current=!1;return}if(ke&&!We)throw new Error("Política de afiliados indisponível.");if(d!==Pn.get().affiliateEnabled||x!==Pn.get().vipEnabled){M("idle"),R(!1),U.current=!1;return}const Ne=De(We);if(Math.abs(Ne.finalTotal-te.finalTotal)>.009&&Z.current!==Ne.finalTotal){re.current=o,L({previousTotal:te.finalTotal,nextTotal:Ne.finalTotal}),M("idle"),R(!1),U.current=!1;return}Z.current=null;const rt=o?.parcelas||1;if(Ne.finalTotal<=0)throw new Error("Esta configuração zera o pedido. Solicite atendimento para concluir a aquisição gratuita.");const at=J==="cartao"?Qn(Ne.finalTotal):Ne.finalTotal,$n=JSON.stringify([j.email,J,at,he,We?.revision,Ne.proportionalCart.map(de=>[de.code,de.licenca]),rt]);if(ce.current?.fingerprint!==$n){const de=h.getJSON("skull_payment_attempt",null);ce.current=de?.fingerprint===$n&&typeof de.key=="string"?de:{fingerprint:$n,key:typeof crypto.randomUUID=="function"?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),Me=>Me.toString(16).padStart(2,"0")).join("")},h.setJSON("skull_payment_attempt",ce.current)}const Y=await Pe.createPixPayment({email:j.email,nome:j.nome,cpf:j.cpf.replace(/\D/g,""),valor:at,valorBase:Ne.couponBaseTotal,itens:Ne.proportionalCart,pricingCodes:n.map(de=>de.code),codigoCupom:d?he:null,descontoCupom:Ne.couponDiscount,affiliatePolicyRevision:We?.revision,metodoPagamento:J,cotacaoPixSoberana:Vn,parcelas:rt,card:o?.card,attemptKey:ce.current?.key,refToken:d?h.getItem(V.refToken):null});if(!W()){z===i.current&&(M("idle"),R(!1),U.current=!1);return}if(Y.sucesso){if(J==="cartao"&&Y.cardPayment!==!0)throw new Error("O gateway não oferece o pagamento integrado. Atualize o gateway antes de continuar.");w(J==="cartao"),$(J==="cartao"&&o?.card?o.card.amountCents/100:null),ue(J==="cartao"&&Y.cardChallenge||null),L(null),qt(Ne);const de=Y.expiraEm?Date.parse(String(Y.expiraEm)):NaN,Me=Number.isFinite(de)&&de>Date.now();if(ne.current=Me?null:{qrCode:Y.qrCode||"",qrCodeBase64:Y.qrCodeBase64||""},ee(!1),oe({qrCode:Me&&Y.qrCode||"",qrCodeBase64:Me&&Y.qrCodeBase64||"",id:Y.idPagamento}),(Y.aprovado===!0||Y.delivery===void 0&&(Y.statusInterno==="Pago"||Y.status==="approved"))&&Y.delivery!=="pending"&&!Y.cardChallenge){R(!1),U.current=!1,await Re.current(Y);return}g.current=Y.idPagamento,Xe.current=!0,tn.current=0,$e.current=0,E.current=y||null,Ie(null);const Ln=Y.expiraEm?Date.parse(String(Y.expiraEm)):NaN,Ye=Number.isFinite(Ln)?Ln:null;we(Y.financial==="approved"&&Y.delivery==="pending"?"delivery":null),Ce(Ye),ae(3),M("pending_pix"),R(!1),U.current=!1;try{h.setJSON("skull_pending_payment",{id:Y.idPagamento,qrCode:Y.qrCode||"",qrCodeBase64:Y.qrCodeBase64||"",email:j.email,expiresAt:Ye,metodoPagamento:J,cartSignature:y,timestamp:Date.now()})}catch{}}else{Y.revisarCotacaoPix&&pn.startSnapshotDeltaRevalidation(!0),Y.finalizado===!0&&(ce.current=null,h.removeItem("skull_payment_attempt"));try{h.removeItem("skull_pending_payment")}catch{}ae(1);const de=Y.mensagem||(J==="cartao"?"Não foi possível preparar o pagamento com cartão.":"Não foi possível gerar o pagamento via PIX.");ve(de),M("idle"),R(!1),U.current=!1,gt.reportIncident({tipo:J==="cartao"?"CHECKOUT_CARTAO_ERRO":"CHECKOUT_PIX_ERRO",mensagem:de,detalhes:{total:jn,itensCount:n.length,metodoPagamento:J}})}}catch(ke){if(!W()){z===i.current&&(M("idle"),R(!1),U.current=!1);return}ae(1);const We=ke instanceof Error&&/Política de afili|Esta configuração|confirmar preços e disponibilidade|disponibilidade alterada/.test(ke.message)?ke.message:o?.metodoPagamento==="cartao"?"Não conseguimos preparar o pagamento com cartão agora. Tente de novo em instantes.":"Não conseguimos gerar o PIX agora. Tente de novo em instantes.";ve(We),M("idle"),R(!1),U.current=!1,gt.reportIncident({tipo:o?.metodoPagamento==="cartao"?"CHECKOUT_CARTAO_ERRO":"CHECKOUT_PIX_ERRO",mensagem:ke?.message||We,stack:ke?.stack,detalhes:{total:jn,itensCount:n.length,metodoPagamento:o?.metodoPagamento}})}},[cn,tt,De,jn,he,b,n,m,N,c,d,x,Nn]),Wt=t.useCallback(async()=>{c&&(Z.current=c.nextTotal,await Ge(re.current))},[c,Ge]),Xt=t.useCallback(()=>{Z.current=null,L(null),ae(1)},[]),Ut=t.useCallback(async o=>{o?.preventDefault(),o?.stopPropagation(),!f.current&&Je()&&((P==="expired"||P==="rejected")&&(ce.current=null,h.removeItem("skull_payment_attempt"),g.current=null,ne.current=null,ee(!1),oe(null),Ce(null),h.removeItem("skull_pending_payment")),await Ge())},[Je,Ge,P]),Kt=t.useCallback(async o=>{if(!fe||fe<=Date.now()){b("Este código PIX não está disponível. Confira o pagamento novamente.","erro");return}const q=String(o||"").trim();if(!q)return;let z=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(q),z=!0)}catch{}if(!z)try{const W=document.createElement("textarea");W.value=q,W.setAttribute("readonly","true"),W.style.position="fixed",W.style.opacity="0",document.body.appendChild(W),W.select(),W.setSelectionRange(0,q.length),z=document.execCommand("copy"),W.remove()}catch{}z?(pt("success"),xn(!0),Ve.current&&clearTimeout(Ve.current),Ve.current=setTimeout(()=>xn(!1),2e3)):b("Toque no campo do código PIX para selecionar e copiar manualmente.","erro")},[b,fe]),Jt=t.useCallback(async o=>{if(o?.preventDefault(),!D?.id||C.current||!I.current.active||g.current!==D.id)return;const q=m(),z=D.id,W=i.current,Q=()=>q()&&W===i.current&&g.current===z;C.current=!0,Ee(!0);try{const B=await Pe.simulatePixPaymentTest(D.id);if(!Q())return;B.sucesso?dn():b(B.mensagem||"Erro na simulação.","erro")}catch{Q()&&b("Erro ao processar.","erro")}finally{q()&&W===i.current&&(C.current=!1,Ee(!1))}},[D,b,dn,m]),Fe=t.useCallback(async(o=!1,q)=>{const z=D?.id;if(!z||C.current||!se.current||!I.current.active||g.current!==z||z.startsWith("TEST-PIX-")||z.startsWith("MOCK-CARD-"))return!0;const W=m(),Q=i.current,B=()=>W()&&se.current&&Q===i.current&&g.current===z;C.current=!0,o||Ee(!0);try{const j=await Pe.verifyPixPayment(z,{modo:!o||q?.confirmProvider?"ativo":"auto"});if(!B())return!0;if(!j?.sucesso)throw new Error(j?.mensagem||"Não foi possível consultar o pagamento.");const K=j.financial==="approved"||j.aprovado===!0||j.finalizado===!0;if(ee(K),we(j.financial==="approved"&&j.delivery==="pending"?"delivery":["disputed","partial_refund"].includes(j.financial)&&j.delivery!=="available"?"review":null),j.aprovado===!0)await Re.current(j);else if(j.finalizado)g.current=j.statusInterno==="Expirado"?z:null,ce.current=null,h.removeItem("skull_payment_attempt"),ne.current=null,j.statusInterno==="Expirado"?h.setJSON("skull_pending_payment",{id:z,email:a?.email,expiresAt:Date.now()-1}):h.removeItem("skull_pending_payment"),oe(te=>te?{...te,qrCode:"",qrCodeBase64:""}:null),M(j.statusInterno==="Devolvido"?"reversed":j.statusInterno==="Recusado"?"rejected":"expired");else{j.cardPayment&&j.cardChallenge&&!K&&(w(!0),ue(J=>J?.url===j.cardChallenge?.url&&J?.creq===j.cardChallenge?.creq?J:j.cardChallenge||null));const te=j.expiraEm?Date.parse(String(j.expiraEm)):NaN;if(Number.isFinite(te)&&(Ce(te),te>Date.now()&&j.qrCode&&!K&&(ne.current={qrCode:j.qrCode,qrCodeBase64:j.qrCodeBase64||""}),te>Date.now()&&ne.current&&!K)){const J=ne.current;ne.current=null,oe({id:z,...J})}K&&oe(J=>J?{...J,qrCode:"",qrCodeBase64:""}:null),o||Ie("Ainda aguardando a confirmação. Sua coleção será atualizada após o processamento.")}return!0}catch(j){return console.error("Falha ao carregar o pagamento registrado.",j),B()&&Ie("Não foi possível consultar agora. Tente novamente em instantes."),!1}finally{W()&&Q===i.current&&(C.current=!1,Ee(!1))}},[D?.id,m,a?.email]),Gt=t.useCallback(async o=>{o?.preventDefault(),await Fe(!1)},[Fe]);t.useEffect(()=>{if(!k||!D?.id.startsWith("FB-")||be||!["pending_pix","expired"].includes(P))return;const o=D.id,q=m(),z=[],W=Pe.watchPayment(o,B=>{if(!q()||g.current!==o)return;if(B.aprovado){ee(!0),Re.current(B);return}if(B.finalizado){Fe(!0);return}B.cardPayment&&B.cardChallenge&&(w(!0),ue(K=>K?.url===B.cardChallenge?.url&&K?.creq===B.cardChallenge?.creq?K:B.cardChallenge||null));const j=B.expiraEm?Date.parse(String(B.expiraEm)):NaN;if(Number.isFinite(j)&&Ce(j),B.qrCode&&oe(K=>{if(!K||K.id!==o||K.qrCode===B.qrCode&&K.qrCodeBase64===(B.qrCodeBase64||K.qrCodeBase64))return K;const te={...K,qrCode:B.qrCode||"",qrCodeBase64:B.qrCodeBase64||K.qrCodeBase64||""};try{const J=h.getJSON("skull_pending_payment",null);J&&J.id===o&&h.setJSON("skull_pending_payment",{...J,qrCode:te.qrCode,qrCodeBase64:te.qrCodeBase64,expiresAt:Number.isFinite(j)?j:J.expiresAt})}catch{}return te}),B.criacaoPendente&&!B.qrCode)for(const K of[1e3,2500,5e3])z.push(setTimeout(()=>{!q()||g.current!==o||be||Fe(!0,{confirmProvider:!0})},K))}),Q=()=>{if(document.visibilityState==="hidden"||navigator.onLine===!1)return;const B=Date.now();B-$e.current<2e3||($e.current=B,Fe(!0))};return document.addEventListener("visibilitychange",Q),window.addEventListener("online",Q),()=>{W(),z.forEach(clearTimeout),document.removeEventListener("visibilitychange",Q),window.removeEventListener("online",Q)}},[k,D?.id,P,be,m,Fe]),t.useEffect(()=>{if(!k||!a?.email||!D?.id||/^(FIN|FB)-/.test(D.id)||!["pending_pix","expired"].includes(P)||be)return;let o=!1,q=!1,z=0;const W=Date.now();let Q;const B=()=>{if(z)return Math.min(6e4,5e3*2**z);const te=Date.now()-W;return te<12e4?3500:te<3e5?6e3:1e4},j=async(te=!1)=>{if(o||q||document.visibilityState==="hidden"||navigator.onLine===!1)return;q=!0;const J=await Fe(!0,te?{confirmProvider:!0}:void 0);q=!1,z=J?0:z+1,!o&&P==="pending_pix"&&(Q=setTimeout(()=>{j(!1)},B()))},K=()=>{if(document.visibilityState==="hidden"||navigator.onLine===!1)return;const te=Date.now();te-$e.current<1500||($e.current=te,clearTimeout(Q),j(!0))};return document.addEventListener("visibilitychange",K),window.addEventListener("online",K),Xe.current&&P==="pending_pix"?Q=setTimeout(()=>{j(!1)},3e3):j(!1),()=>{o=!0,clearTimeout(Q),document.removeEventListener("visibilitychange",K),window.removeEventListener("online",K)}},[k,a?.email,D?.id,P,be,Fe]);const Ht=t.useCallback(()=>{xe(),i.current+=1,f.current=!1,A.current+=1,g.current=null,Xe.current=!1,tn.current=0,E.current=null,C.current=!1,Ee(!1),Ie(null),L(null),Z.current=null,U.current=!1,M("idle"),R(!1),Ce(null),ae(1),w(!1),ue(null),oe(null),ve(null),U.current=!1;try{h.removeItem("skull_pending_payment")}catch{}},[xe]),He=t.useCallback(async o=>{if(!I.current.active||f.current||U.current||g.current||C.current)return;f.current=!0;const q=++A.current,z=m(),W=i.current,Q=je.current.revision,B=Ue.current,j=ye.current;try{if(!cn(j))return;const J=(o?.metodoPagamento||"pix")==="pix"&&Nn||(!he||an==="valid")||await Ke(j.email);if(!z()||W!==i.current)return;if(!J||Q!==je.current.revision||B!==Ue.current||JSON.stringify(j)!==JSON.stringify(ye.current)){M("idle");return}w(o?.metodoPagamento==="cartao"),ue(null),ve(null),await Ge(o)}finally{z()&&q===A.current&&(f.current=!1)}},[cn,Ke,Ge,m,Nn,he,an]),Qt=t.useCallback(async()=>{if(!a){v?.();return}Je()&&await He()},[a,v,Je,He]),Yt=t.useCallback(async o=>{if(!Je()){re.current=o;return}await He(o)},[Je,He]);t.useEffect(()=>{rn.current=He},[He]);const Zt=t.useCallback(()=>{g.current||U.current||f.current||(xe(),X===3&&(P!=="idle"&&(M("idle"),R(!1)),ve(null),ae(1)))},[X,P,xe]),er=t.useCallback(()=>{ve(null)},[]),nr=t.useCallback(o=>r(n.filter(q=>q.code!==o)),[n,r]),tr=t.useCallback(o=>{const q=o.map(z=>z.code);r(n.filter(z=>!q.includes(z.code)))},[n,r]);return{checkoutStep:X,status:P,isSubmitting:T,isProfileCompletionOpen:vn,profileCpf:kn,profileWhatsappDdi:ln,profileWhatsapp:Mn,profileCpfError:yn,profileWhatsappError:Oe,profileCompletionError:Bn,isCompletingProfile:_n,pixData:D,pixExpiresAt:fe,pixCountdown:nn,isVerifying:Sn,paymentCheckFeedback:zn,pixError:gn,clearPixError:er,pixCopied:En,paymentProcessing:_e,pixTestMode:Lr,cardAvailable:ie,isCardPayment:le,cardChargeTotal:G,cardChallenge:O,cardPublicKey:H,couponInput:Tn,setCouponInput:An,couponStatus:an,setCouponStatus:fn,couponOwnerName:Rn,appliedCoupon:he,couponDiscountRate:Lt,affiliateReferral:Te,itemsToRender:Ot,proportionalCart:Dt,totalOriginal:Ft,totalDiscount:Mt,vipDiscount:Bt,couponBaseTotal:Vt,couponDiscount:$t,couponEligible:d&&et,finalTotal:jn,policyChange:c,handleConfirmPolicyChange:Wt,handleCancelPolicyChange:Xt,handlePaymentSuccess:dn,handleGeneratePix:Ut,handleApplyCoupon:On,handleRemoveCoupon:Dn,handleCopyPixCode:Kt,handleSimulatePixPayment:Jt,handleCheckPaymentStatus:Gt,handleCancelPix:Ht,handleStartCheckout:Qt,handlePayWithPix:Yt,handleBackStep:Zt,handleProfileCpfChange:It,handleProfileWhatsappChange:Tt,handleProfileWhatsappDdiChange:At,handleCompleteProfile:Rt,handleCloseProfileCompletion:Et,removeItem:nr,removeGroup:tr,validateForm:cn}}const Xr=({id:n,amount:r,publicKey:s="",disabled:a=!1,defaultHolderName:u="",defaultEmail:l="",defaultDocument:S="",onToken:v,onReadyChange:b})=>{const _=Ae.isMockMode,k=t.useRef(v);k.current=v;const N=t.useRef(null),d=t.useRef({number:_,expiry:_,cvv:_}),[x,F]=t.useState(""),[I,m]=t.useState(""),[i,f]=t.useState(0),[A,C]=t.useState(()=>typeof document<"u"&&document.documentElement.classList.contains("dark")?"dark":"light"),[g,E]=t.useState(!_),[y,c]=t.useState({}),L=String(S||"").replace(/\D/g,"").slice(0,14),[re,Z]=t.useState(L);t.useEffect(()=>{if(typeof document>"u"||typeof MutationObserver>"u")return;const w=new MutationObserver(()=>{C(document.documentElement.classList.contains("dark")?"dark":"light")});return w.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),()=>w.disconnect()},[]),t.useEffect(()=>{Z(L)},[L]),t.useEffect(()=>{let w=!0,G;if(F(""),m(""),c({}),d.current={number:_,expiry:_,cvv:_},E(!_),b(_),!_){const $=O=>{w&&(E(!1),F(O),console.error("[Cartão] Campos seguros indisponíveis."))};Pe.mountInlineCardForm({id:n,amount:r,publicKey:s,onToken:O=>w?k.current(O):void 0,onReady:()=>{w&&(E(!1),b(!0))},onError:$,onValidationError:O=>{w&&m(O)},onCardStateChange:O=>{w&&c(ue=>({...ue,...O}))},onFieldsValidityChange:O=>{w&&(d.current=O,O.number&&O.expiry&&O.cvv&&m(""))}}).then(O=>{w?G=O:O()}).catch(O=>$(O instanceof Error?O.message:"Não foi possível preparar o cartão."))}return()=>{w=!1,G?.(),b(!1)}},[n,r,s,_,i,A,b]),t.useEffect(()=>{const w=N.current;if(!w)return;const G=$=>{const O=ge=>w.querySelector(`#${n}-${ge}`)?.value?.trim()||"",ue=O("document").replace(/\D/g,""),_e=O("document-type")||"CPF",we=O("holder"),ce=O("email");if(!_){if(!d.current.number){$.preventDefault(),m("Informe um número de cartão válido.");return}if(!d.current.expiry){$.preventDefault(),m("Informe uma data de validade válida (MM/AA).");return}if(!d.current.cvv){$.preventDefault(),m("Informe o código de segurança (CVV) do cartão.");return}}if(we.length<3){$.preventDefault(),m("Informe o nome completo impresso no cartão.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ce)){$.preventDefault(),m("Informe um e-mail válido do titular do cartão.");return}const H=_e==="CNPJ"?14:11;if(ue.length!==H){$.preventDefault(),m(_e==="CNPJ"?"Informe um CNPJ válido com 14 números.":"Informe um CPF válido com 11 números.");return}if(!_&&r<.5){$.preventDefault(),m("O valor mínimo para pagamento no cartão não foi atingido. Use Pix para concluir este pedido.");return}m("")};return w.addEventListener("skull:card-validate",G),()=>w.removeEventListener("skull:card-validate",G)},[n,_,r]);const X=vt(r),ae=y.paymentMethodName||(_?"Visa":""),ie=(w,G,$="text",O="")=>e.jsxs("div",{className:"yp-form-group",children:[e.jsx("label",{className:"yp-label",htmlFor:`${n}-${w}`,children:G}),e.jsx("input",{id:`${n}-${w}`,className:"yp-input",type:$,defaultValue:O,autoComplete:"off",onInput:()=>{I&&m("")},required:!0})]}),pe=(w,G)=>e.jsxs("div",{className:"yp-form-group",children:[e.jsx("label",{className:"yp-label",htmlFor:`${n}-${w}`,children:G}),e.jsxs("select",{id:`${n}-${w}`,className:"yp-input",onChange:()=>{I&&m("")},required:!0,children:[w==="installments"&&X.map($=>e.jsx("option",{value:$.installments,children:$.label},$.installments)),_&&w==="issuer"&&e.jsx("option",{value:"mock",children:"Banco de teste"}),_&&w==="document-type"&&e.jsx("option",{value:"CPF",children:"CPF"})]})]}),le=(w,G,$)=>e.jsxs("div",{className:"yp-form-group",children:[e.jsx("span",{id:`${n}-${w}-label`,className:"yp-label",children:G}),e.jsx("div",{id:`${n}-${w}`,className:"yp-input yp-secure-field",role:"group","aria-labelledby":`${n}-${w}-label`,children:_?$:null})]});return e.jsxs("form",{ref:N,id:n,className:"yp-card-section","aria-label":"Formulário de cartão de crédito",onSubmit:_?w=>{if(w.preventDefault(),a)return;const G=w.currentTarget,$=O=>G.querySelector(`#${n}-${O}`)?.value||"";k.current({amountCents:Math.round(r*100),token:"MOCK-CARD-TOKEN",paymentMethodId:"visa",issuerId:"mock",installments:Number($("installments")||1),email:$("email"),identificationType:"CPF",identificationNumber:$("document").replace(/\D/g,"")})}:void 0,children:[ae&&e.jsx("div",{className:"yp-card-brand-row",children:e.jsxs("span",{className:"yp-mp-brand-pill","data-brand":y.paymentMethodId||"card",children:[y.paymentMethodThumbnail?e.jsx("img",{src:y.paymentMethodThumbnail,alt:"",width:20,height:14}):null,e.jsx("span",{children:ae.toUpperCase()})]})}),_&&e.jsx("p",{className:"ml-stage-copy",children:"Simulação local: cartão fictício. Não informe dados reais."}),!_&&g&&!x&&e.jsx("p",{className:"ml-stage-copy",role:"status","aria-live":"polite",children:"Carregando campos seguros…"}),e.jsxs("fieldset",{className:"yp-card-inputs",disabled:a,children:[le("number","Número do cartão","4111 •••• •••• 1111"),ie("holder","Nome no cartão","text",u),e.jsxs("div",{className:"yp-form-row",children:[le("expiry","Validade","12/30"),le("cvv","CVV","•••")]}),ie("email","E-mail do titular","email",l),e.jsxs("div",{className:"yp-form-row",children:[pe("document-type","Tipo de documento"),e.jsxs("div",{className:"yp-form-group",children:[e.jsx("label",{className:"yp-label",htmlFor:`${n}-document`,children:"CPF ou CNPJ do titular"}),e.jsx("input",{id:`${n}-document`,className:"yp-input",type:"text",inputMode:"numeric",maxLength:14,value:re,placeholder:"Somente números",autoComplete:"off",onChange:w=>{Z(w.target.value.replace(/\D/g,"").slice(0,14)),I&&m("")},required:!0})]})]}),pe("issuer","Banco emissor"),pe("installments","Parcelamento")]}),x&&e.jsxs("div",{className:"ml-warning",role:"alert",children:[e.jsx("span",{children:x}),e.jsx("button",{type:"button",className:"ml-link-button",onClick:()=>f(w=>w+1),children:"Tentar novamente"})]}),!x&&I&&e.jsx("div",{className:"ml-warning",role:"alert",children:e.jsx("span",{children:I})})]})},Ur=({challenge:n})=>{const r=t.useRef(null),s="skull-card-authentication",a=/^https:\/\/(?:[a-z0-9-]+\.)+[a-z]{2,63}(?::443)?\//i.test(n.url)&&!/\.(?:local|localhost|internal)(?::443)?\//i.test(n.url)&&/^[A-Za-z0-9_+=/-]{16,16000}$/.test(n.creq);return t.useEffect(()=>{a&&r.current?.submit()},[n.url,n.creq,a]),a?e.jsxs("section",{"aria-label":"Autenticação do banco",children:[e.jsx("p",{className:"ml-stage-copy",children:"Confirme o pagamento com seu banco abaixo."}),e.jsx("iframe",{name:s,title:"Autenticação segura do cartão",className:"yp-bank-challenge",sandbox:"allow-forms allow-scripts allow-same-origin"}),e.jsx("form",{ref:r,action:n.url,method:"post",target:s,hidden:!0,children:e.jsx("input",{type:"hidden",name:"creq",value:n.creq})})]}):e.jsx("div",{className:"ml-warning",role:"alert",children:"Não foi possível abrir a autenticação do banco. Aguarde a confirmação antes de tentar novamente."})},Kr=({summary:n,cart:r,itemsToRender:s,appliedCoupon:a,couponStatus:u,couponInput:l,couponOwnerName:S,couponDiscountRate:v,couponDiscount:b,couponEligible:_,affiliateReferral:k,removeItem:N,removeGroup:d,handleApplyCoupon:x,handleRemoveCoupon:F,setCouponInput:I,setCouponStatus:m})=>{const i=wt();return e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"ml-card ml-cart-products","aria-labelledby":"cart-products-title",children:[e.jsxs("div",{className:"ml-card__header",children:[e.jsxs("h2",{id:"cart-products-title",className:"ml-card__title",children:[e.jsx(p,{className:"fas fa-shopping-bag",style:{color:"var(--ml-trust-green)",fontSize:13}}),"Produtos selecionados"]}),e.jsxs("span",{className:"ml-card__count",children:[r.length," ",r.length===1?"item":"itens"]})]}),e.jsx("div",{className:"ml-cart-products-list",role:"list","aria-label":"Produtos do carrinho",children:s.map((f,A)=>e.jsx("div",{role:"listitem",children:e.jsx(Nt,{entry:f,removeItem:N,removeGroup:d,coupon:a?{code:a,rate:v}:null})},f.type==="group"?`g-${f.data?.id||f.data?.name||A}`:`i-${f.data?.code||f.data?.id||A}`))})]}),_&&e.jsxs("section",{className:"ml-card ml-cart-coupon","aria-labelledby":"coupon-title",children:[e.jsxs("div",{className:"ml-card__header",children:[e.jsxs("h2",{id:"coupon-title",className:"ml-card__title",children:[e.jsx(p,{className:"fas fa-shield-alt",style:{color:"var(--sk-ds-accent)",fontSize:13}}),"Cupom de desconto"]}),a&&e.jsxs("span",{className:"ml-badge ml-badge--green",children:[e.jsx(p,{className:"fas fa-check",style:{fontSize:9}}),"Aplicado"]})]}),e.jsxs("div",{className:"ml-coupon",children:[k&&e.jsxs("div",{className:`ml-affiliate-referral ml-affiliate-referral--${k.status}`,children:[e.jsx("div",{className:"ml-affiliate-referral__icon",children:e.jsx(p,{className:k.isApplied?"fas fa-check":"fas fa-handshake"})}),e.jsxs("div",{className:"ml-affiliate-referral__body",children:[e.jsx("strong",{children:k.isApplied?String(k.ownerName||"Seu afiliado")+" garantiu seu desconto":k.isCatalogNotice?`Catálogo de ${k.ownerName||"Afiliado"}${k.catalogTitle?` — ${k.catalogTitle}`:""}`:"Cupom de Afiliado Disponível"}),e.jsx("p",{children:k.isCatalogNotice?k.isApplied?e.jsxs(e.Fragment,{children:["Código ",e.jsx("span",{className:"font-mono font-bold",children:k.code})," aplicado automaticamente com todos os itens do catálogo. Mantenha todos os itens no carrinho para preservar o desconto."]}):e.jsxs(e.Fragment,{children:["Código ",e.jsx("span",{className:"font-mono font-bold",children:k.code})," pronto para este catálogo. Mantenha todos os itens no carrinho e clique em Aplicar para ativar o desconto."]}):e.jsxs(e.Fragment,{children:["Você chegou por indicação. O desconto e o registro da comissão só valem se",e.jsx("strong",{children:" você mesmo digitar"})," o cupom no campo abaixo e clicar em aplicar (não aplicamos o código sozinhos — isso protege o histórico do afiliado e o seu). Código: ",e.jsx("span",{className:"font-mono font-bold",children:k.code})]})})]}),k.isApplied?e.jsx("span",{className:"ml-affiliate-referral__badge",children:"Ativado"}):e.jsx("button",{type:"button",onClick:()=>{I(k.code),m("idle")},className:"ml-button ml-button--secondary ml-affiliate-referral__button",children:"Preencher código"})]}),a&&u==="valid"?e.jsxs("div",{className:"ml-coupon__applied",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"ml-option-title",style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(p,{className:"fas fa-tag",style:{color:"var(--ml-trust-green)",fontSize:11}}),a,S&&e.jsxs("span",{style:{fontSize:11,color:"var(--ml-muted)",fontWeight:400},children:["— de ",S]})]}),e.jsxs("div",{className:"ml-option-desc",children:["Economia de ",e.jsxs("strong",{style:{color:"var(--ml-trust-green)"},children:[me(b),i?` (${i.buyerDiscountPct}%)`:""]})," aplicada"]})]}),e.jsx("button",{type:"button",onClick:F,className:"ml-link-button",children:"Remover"})]}):e.jsxs("div",{children:[e.jsxs("div",{className:"ml-coupon__form",children:[e.jsx("input",{id:"coupon-input",type:"text",placeholder:"Insira seu código",value:l,autoComplete:"off",onFocus:f=>f.target.select(),onChange:f=>{I(f.target.value.toUpperCase()),u!=="idle"&&m("idle")},onKeyDown:f=>f.key==="Enter"&&x()}),e.jsx("button",{type:"button",onClick:x,disabled:!i||u==="validating"||!l.trim(),className:"ml-button ml-button--secondary",children:u==="validating"?e.jsx(p,{className:"fas fa-spinner fa-spin"}):"Aplicar"})]}),u==="invalid"&&e.jsxs("p",{className:"ml-warning",style:{marginTop:10},children:[e.jsx(p,{className:"fas fa-times-circle"}),"Código inválido ou expirado. Verifique e tente novamente."]})]})]})]}),n]})},Jr=({isCheckoutLocked:n,isSubmitting:r,handlePayWithPix:s,selectedMethod:a,onMethodChange:u,cardFormId:l,onCardReadyChange:S,finalTotal:v=119.9,itemCount:b=1,totalSaved:_=0,hasVipDiscount:k=!1,pixError:N=null,onClearError:d,cardAvailable:x=!1,cardPublicKey:F,payerName:I,payerEmail:m,payerDocument:i})=>{const f=c=>{d?.(),u(c)},A=kt(),C=Qn(v,A),g=vt(C),E=g.length>0?g[g.length-1]:null,y=a==="cartao"?C:v;return e.jsxs("div",{className:"ml-payment-selection",children:[e.jsxs("div",{className:"ml-payment-order-bar",role:"group","aria-label":"Resumo do valor",children:[e.jsxs("div",{className:"ml-payment-order-bar__info",children:[e.jsxs("span",{children:[b," ",b===1?"item":"itens"," · ",a==="cartao"?"Total no cartão":"Total no Pix"]}),_>0&&e.jsxs("small",{className:k?"ml-payment-order-bar__save is-vip":"ml-payment-order-bar__save",children:["Economia de ",me(_)]})]}),e.jsx("strong",{children:me(y)})]}),e.jsxs("div",{className:"yp-method-tabs",role:"radiogroup","aria-label":"Forma de pagamento",children:[e.jsxs("div",{className:`yp-method-option ${a==="cartao"?"is-selected":""}`,onClick:c=>{x&&!c.target?.closest(".yp-card-section")&&f("cartao")},children:[e.jsxs("div",{className:"yp-method-option__header",role:"radio","aria-checked":a==="cartao","aria-disabled":!x,tabIndex:x?0:-1,onClick:()=>{x&&f("cartao")},onKeyDown:c=>{x&&c.target===c.currentTarget&&(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),f("cartao"))},children:[e.jsxs("div",{className:"yp-method-option__left",children:[e.jsx("div",{className:"yp-method-option__radio"}),e.jsxs("div",{children:[e.jsxs("strong",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(p,{className:"fas fa-credit-card",style:{color:ze("--sk-palette-cyan-38bdf8")}}),"Cartão de crédito"]}),e.jsx("div",{className:"yp-method-sub",children:x?E&&E.installments>1?e.jsxs(e.Fragment,{children:[me(C)," · Em até ",E.installments,"x de ",me(E.installmentValue)," sem juros"]}):e.jsxs(e.Fragment,{children:[me(C)," · 1x sem juros no cartão"]}):e.jsx("span",{children:"Indisponível"})})]})]}),x?e.jsx("span",{className:"yp-badge-instant",style:{background:"color-mix(in srgb, var(--sk-palette-cyan-38bdf8) 12%, transparent)",color:ze("--sk-palette-cyan-38bdf8"),borderColor:"color-mix(in srgb, var(--sk-palette-cyan-38bdf8) 25%, transparent)"},children:E&&E.installments>1?`Até ${E.installments}x s/ juros`:"1x s/ juros"}):e.jsx("span",{className:"yp-method-sub",children:"Indisponível"})]}),x&&a==="cartao"&&e.jsx("div",{style:{marginTop:12},children:e.jsx(Xr,{id:l,amount:C,publicKey:F,disabled:r,onReadyChange:S,onToken:c=>s({metodoPagamento:"cartao",parcelas:c.installments,card:c}),defaultHolderName:I,defaultEmail:m,defaultDocument:i})}),!x&&e.jsx("div",{style:{marginTop:12,opacity:.65},children:e.jsx("p",{className:"ml-stage-copy",children:"Cartão indisponível no momento. Tente novamente mais tarde."})})]}),e.jsxs("div",{className:`yp-method-option ${a==="pix"?"is-selected":""}`,onClick:()=>f("pix"),children:[e.jsxs("div",{className:"yp-method-option__header",role:"radio","aria-checked":a==="pix",onClick:()=>f("pix"),onKeyDown:c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),f("pix"))},tabIndex:0,children:[e.jsxs("div",{className:"yp-method-option__left",children:[e.jsx("div",{className:"yp-method-option__radio"}),e.jsxs("div",{children:[e.jsxs("strong",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(p,{className:"fab fa-pix",style:{color:ze("--sk-palette-teal-10b981")}}),"Pix"]}),e.jsxs("div",{className:"yp-method-sub",children:[e.jsx("strong",{style:{color:ze("--sk-palette-teal-10b981")},children:me(v)})," à vista • Liberação imediata"]})]})]}),e.jsx("span",{className:"yp-badge-instant",children:"Melhor valor"})]}),a==="pix"&&e.jsx("div",{style:{marginTop:10},children:e.jsx("p",{className:"ml-stage-copy",style:{margin:0},children:"A confirmação do Pix é instantânea. Pague pelo app do seu banco com o QR Code ou código gerado."})})]})]}),N&&e.jsxs("div",{className:"ml-warning",role:"alert",style:{marginBottom:14},children:[e.jsx(p,{className:"fas fa-exclamation-circle",style:{marginTop:2,flexShrink:0}}),e.jsx("span",{children:N})]}),n&&e.jsxs("div",{className:"ml-warning",children:[e.jsx(p,{className:"fas fa-tools"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Checkout temporariamente bloqueado."}),e.jsx("br",{}),"Estamos realizando manutenção no sistema de pagamentos. Tente novamente em breve."]})]})]})},Gr=({status:n,isSubmitting:r,isVerifying:s,isPixTestMode:a,instantAccessText:u,pixData:l,pixCountdown:S,pixError:v,pixCopied:b,isCardPayment:_,cardChallenge:k,paymentProcessing:N,paymentCheckFeedback:d,handleGeneratePix:x,handleCopyPixCode:F,handleSimulatePixPayment:I,handleCheckPaymentStatus:m,handleCancelPix:i})=>{const[f,A]=t.useState(()=>typeof navigator<"u"&&navigator.onLine===!1);if(t.useEffect(()=>{if(typeof window>"u")return;const y=()=>A(!0),c=()=>A(!1);return window.addEventListener("offline",y),window.addEventListener("online",c),()=>{window.removeEventListener("offline",y),window.removeEventListener("online",c)}},[]),n==="reversed"||N)return e.jsxs("section",{className:"ml-card",role:"status",children:[e.jsx("div",{className:"ml-card__header",children:e.jsx("h2",{className:"ml-card__title",children:n==="reversed"?"Pagamento revertido":N==="delivery"?"Pagamento confirmado. Preparando sua entrega.":"Pagamento em análise"})}),n==="reversed"&&e.jsx("button",{type:"button",className:"ml-link-button",onClick:i,children:"Voltar ao carrinho"})]});if(_&&n!=="approved")return e.jsxs("section",{className:"ml-card","aria-label":"Pagamento com cartão",children:[e.jsx("div",{className:"ml-card__header",children:e.jsx("h2",{className:"ml-card__title",children:n==="expired"?"Pagamento expirado":n==="rejected"?"Cartão recusado":"Confirmando pagamento com cartão"})}),e.jsxs("div",{className:"ml-card__body sk-stack",children:[n!=="expired"&&e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"ml-stage-copy",children:n==="rejected"?"O banco recusou esta tentativa. Confira os dados ou escolha outro meio de pagamento.":"Conclua a verificação do banco abaixo. Assim que o Mercado Pago confirmar, o acesso será liberado em Minha Coleção e por e-mail."}),k&&n==="pending_pix"&&e.jsx(Ur,{challenge:k}),(a||!!l?.id?.startsWith("MOCK-CARD-"))&&e.jsxs("button",{type:"button",onClick:I,disabled:s,className:"ml-button ml-button--secondary",style:{marginTop:8},children:[s?e.jsx(p,{className:"fas fa-spinner fa-spin"}):e.jsx(p,{className:"fas fa-bolt"}),"Simular aprovação do cartão"]}),!a&&!l?.id?.startsWith("MOCK-CARD-")&&n==="pending_pix"&&m&&e.jsxs("button",{type:"button",onClick:m,disabled:s,className:"ml-button ml-button--secondary",style:{marginTop:8},children:[s?e.jsx(p,{className:"fas fa-spinner fa-spin"}):e.jsx(p,{className:"fas fa-check-circle"}),e.jsx("span",{children:s?"Verificando…":"Já concluí — verificar liberação"})]}),d&&e.jsx("p",{className:"ml-stage-copy",role:"status","aria-live":"polite",style:{marginTop:6},children:d})]}),n==="expired"||n==="rejected"?e.jsx("button",{type:"button",className:"ml-link-button",onClick:i,children:"Voltar às formas de pagamento"}):e.jsx("p",{className:"ml-stage-copy",children:"Você pode fechar esta tela; a confirmação continua no Mercado Pago."})]})]});const C=a&&/^(TEST-PIX-|MOCK-PIX-)/.test(l?.id||""),g=!!(l?.qrCodeBase64&&!C),E=!!l?.qrCode;return n==="expired"?e.jsxs("section",{className:"ml-card animate-slide-up","aria-labelledby":"pix-expired-title",children:[e.jsx("div",{className:"ml-card__header",children:e.jsxs("h2",{id:"pix-expired-title",className:"ml-card__title",children:[e.jsx(p,{className:"fas fa-clock",style:{color:ze("--sk-palette-orange-f59e0b"),fontSize:13}}),"Este código PIX venceu"]})}),e.jsxs("div",{className:"ml-pix-pending",children:[e.jsxs("div",{className:"ml-warning",style:{marginBottom:14,textAlign:"left"},children:[e.jsx(p,{className:"fas fa-clock",style:{marginTop:2,flexShrink:0},"aria-hidden":!0}),e.jsx("span",{children:"O prazo deste código acabou. Se você já pagou, confira o pedido e o extrato antes de gerar outro código."})]}),e.jsxs("div",{className:"ml-pix-expired-actions",children:[m&&e.jsx("button",{type:"button",className:"ml-button ml-button--secondary",onClick:m,disabled:s,children:s?"Verificando…":"Já paguei — verificar liberação"}),e.jsxs("button",{type:"button",className:"ml-button ml-button--primary",onClick:x,disabled:r,children:[e.jsx(p,{className:"fas fa-rotate-right","aria-hidden":!0}),e.jsx("span",{children:r?"Gerando…":"Gerar novo código PIX"})]}),e.jsx("button",{type:"button",className:"ml-button ml-button--secondary",onClick:i,children:e.jsx("span",{children:"Voltar ao carrinho"})})]})]})]}):n==="rejected"?e.jsxs("section",{className:"ml-card animate-slide-up","aria-labelledby":"pix-rejected-title",children:[e.jsx("div",{className:"ml-card__header",children:e.jsxs("h2",{id:"pix-rejected-title",className:"ml-card__title",children:[e.jsx(p,{className:"fas fa-exclamation-circle",style:{color:ze("--sk-palette-orange-f59e0b"),fontSize:13}}),"Pagamento PIX não concluído"]})}),e.jsxs("div",{className:"ml-pix-pending",children:[e.jsxs("div",{className:"ml-warning",style:{marginBottom:14,textAlign:"left"},children:[e.jsx(p,{className:"fas fa-exclamation-circle",style:{marginTop:2,flexShrink:0},"aria-hidden":!0}),e.jsx("span",{children:"Esta cobrança PIX foi cancelada ou recusada antes da confirmação. Você pode gerar um novo código ou escolher outra forma de pagamento."})]}),e.jsxs("div",{className:"ml-pix-expired-actions",children:[e.jsxs("button",{type:"button",className:"ml-button ml-button--primary",onClick:x,disabled:r,children:[e.jsx(p,{className:"fas fa-rotate-right","aria-hidden":!0}),e.jsx("span",{children:r?"Gerando…":"Gerar novo código PIX"})]}),e.jsx("button",{type:"button",className:"ml-button ml-button--secondary",onClick:i,children:e.jsx("span",{children:"Voltar ao carrinho"})})]})]})]}):n==="pending_pix"?e.jsxs("section",{className:"ml-card animate-slide-up","aria-labelledby":"pix-pending-title",children:[e.jsxs("div",{className:"ml-card__header",children:[e.jsx("h2",{id:"pix-pending-title",className:"ml-card__title",children:E?"PIX pronto para pagar":"Preparando o pagamento Pix"}),S&&e.jsx("span",{className:"ml-badge ml-badge--orange",children:S==="Expirado"?"Expirado":"Expira em "+String(S)})]}),e.jsxs("div",{className:"ml-pix-pending",children:[f&&e.jsxs("div",{className:"ml-warning",role:"status","aria-live":"polite",style:{marginBottom:14,textAlign:"left"},children:[e.jsx(p,{className:"fas fa-wifi",style:{marginTop:2,flexShrink:0},"aria-hidden":!0}),e.jsx("span",{children:"Sem conexão no momento. Seu código PIX permanece válido e a confirmação será retomada automaticamente assim que a internet voltar."})]}),E&&e.jsxs("ol",{className:"ml-pix-steps","aria-label":"Como pagar com PIX",children:[e.jsxs("li",{children:[e.jsx("span",{children:"1"}),"Abra seu banco"]}),e.jsxs("li",{children:[e.jsx("span",{children:"2"}),"Escaneie ou copie"]}),e.jsxs("li",{children:[e.jsx("span",{children:"3"}),"Liberação automática"]})]}),(g||C&&E)&&e.jsx("div",{className:"ml-pix-qr",children:g?e.jsx("img",{decoding:"async",src:`data:image/png;base64,${l?.qrCodeBase64}`,alt:"QR Code Pix"}):e.jsx(Ct,{value:l?.qrCode||""})}),E&&e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"ml-page-subtitle ml-page-subtitle--center",children:"Ou use o código copia-e-cola:"}),e.jsxs("div",{className:"ml-copy-row ml-copy-row--centered",children:[e.jsx("input",{type:"text",readOnly:!0,value:l?.qrCode||"","aria-label":"Código Pix copia e cola",onClick:y=>y.target.select(),onFocus:y=>y.target.select()}),e.jsx("button",{type:"button",onClick:()=>F(l?.qrCode||""),className:"ml-button ml-button--green ml-copy-row__btn ml-copy-row__btn--centered",style:b?{opacity:.9}:void 0,children:b?e.jsxs(e.Fragment,{children:[e.jsx(p,{className:"fas fa-check"}),e.jsx("span",{children:"Código copiado!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(p,{className:"far fa-copy"}),e.jsx("span",{children:"Copiar código PIX"})]})})]})]}),e.jsxs("div",{className:"ml-digital-note ml-digital-note--centered",role:"status","aria-live":"polite",children:[e.jsx("span",{className:"ml-digital-note__spin","aria-hidden":"true",children:e.jsx(p,{className:s?"fas fa-spinner fa-spin":"fas fa-bolt"})}),e.jsx("span",{className:"ml-digital-note__text",children:a?"Modo teste ativo. Nenhum link real será liberado.":E?"Você pode fechar a loja após pagar. Assim que o acesso estiver liberado, enviaremos um e-mail e o produto aparecerá em Minha Coleção.":"Preparando o código Pix no Mercado Pago."})]}),a&&e.jsxs("button",{type:"button",onClick:I,disabled:s,className:"ml-button ml-button--secondary",style:{margin:"14px auto 0",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,width:"auto",minWidth:220},children:[s?e.jsx(p,{className:"fas fa-spinner fa-spin"}):e.jsx(p,{className:"fas fa-bolt"}),"Simular pagamento teste"]}),!C&&!!l?.id&&m&&e.jsxs("button",{type:"button",onClick:m,disabled:s,className:"ml-button ml-button--secondary",style:{margin:"14px auto 0",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,width:"auto",minWidth:220},children:[s?e.jsx(p,{className:"fas fa-spinner fa-spin"}):e.jsx(p,{className:"fas fa-check-circle"}),e.jsx("span",{children:s?"Verificando…":"Já paguei — verificar liberação"})]}),d&&e.jsx("p",{className:"ml-page-subtitle ml-page-subtitle--center",role:"status","aria-live":"polite",style:{marginTop:10},children:d}),e.jsxs("div",{style:{marginTop:16,textAlign:"center",display:"grid",gap:6,justifyItems:"center"},children:[e.jsx("button",{type:"button",onClick:i,className:"ml-link-button",children:"Trocar forma de pagamento ou editar carrinho"}),e.jsx("p",{className:"ml-page-subtitle ml-page-subtitle--center",style:{margin:0,fontSize:11.5},children:"Caso já tenha pago este código no banco, aguarde a confirmação automática antes de trocar."})]})]})]}):e.jsxs("section",{className:"ml-payment-card","aria-label":"Pagamento via PIX",children:[e.jsxs("div",{className:"ml-card__header",children:[e.jsxs("h2",{id:"checkout-payment-card-title",className:"ml-card__title",children:[e.jsx(p,{className:"fab fa-pix",style:{color:"var(--ml-trust-green)",fontSize:13}}),"Pague com PIX"]}),e.jsxs("span",{className:"ml-badge ml-badge--green",children:[e.jsx(p,{className:"fas fa-shield-alt",style:{fontSize:9}}),"Seguro"]})]}),e.jsxs("div",{className:"ml-pix-box",children:[e.jsx(jt,{}),e.jsxs("div",{className:"ml-digital-note",children:[e.jsx(p,{className:"fas fa-bolt"}),e.jsxs("span",{children:[e.jsx("strong",{children:"À vista, s/juros."})," ","Aprovação em segundos — ",u]})]}),a&&e.jsxs("div",{className:"ml-test-note",children:[e.jsx(p,{className:"fas fa-flask"}),e.jsx("span",{children:"Ambiente TEST ativo: o pagamento pode ser simulado sem gerar cobrança real."})]}),e.jsx("button",{type:"button",onClick:x,disabled:r,className:"ml-button ml-button--green",style:{width:"100%",minHeight:48,borderRadius:24,fontSize:13,fontWeight:700,margin:"14px 0 0",display:"flex",alignItems:"center",justifyContent:"center",gap:8},children:r?e.jsxs(e.Fragment,{children:[e.jsx(p,{className:"fas fa-spinner fa-spin"}),e.jsx("span",{children:"Gerando QR Code..."})]}):e.jsxs(e.Fragment,{children:[e.jsx(p,{className:"fas fa-lock",style:{fontSize:12}}),e.jsx("span",{children:"Gerar QR Code PIX"})]})}),v&&e.jsxs("div",{className:"ml-warning",style:{marginTop:12},children:[e.jsx(p,{className:"fas fa-exclamation-circle"}),v]})]})]})},Hr=t.lazy(()=>bt(()=>import("./WhatsAppInput.Cpcsakkm.js"),__vite__mapDeps([5,4,6,7,3,2,8,9]),import.meta.url).then(n=>({default:n.WhatsAppInput}))),Qr=({checkoutStep:n,totalOriginal:r,totalDiscount:s,couponDiscount:a,appliedCoupon:u,couponOwnerName:l,finalTotal:S,isTestMode:v,vipDiscount:b=0,cardSurcharge:_=0})=>{const k=s+a;return e.jsxs("aside",{className:"ml-summary","aria-label":"Resumo da compra",children:[e.jsx("div",{className:"ml-summary__header",children:e.jsxs("h3",{className:"ml-card__title",children:[e.jsx(p,{className:"fas fa-receipt",style:{color:"var(--ml-trust-green)",fontSize:13}}),"Resumo da compra"]})}),e.jsxs("div",{className:"ml-summary__body",children:[e.jsxs("div",{className:"ml-summary__row",children:[e.jsx("span",{children:"Produto(s)"}),e.jsx(un,{value:r,size:"sm"})]}),b>0&&e.jsxs("div",{className:"ml-summary__row ml-summary__vip-row",children:[e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:5},children:[e.jsx(p,{className:"fas fa-crown",style:{color:"var(--sk-ds-premium)",fontSize:11}}),"Desconto Clube VIP"]}),e.jsxs("strong",{className:"ml-price-vip",children:["− ",me(b)]})]}),u&&a>0&&e.jsxs("div",{className:"ml-summary__row",children:[e.jsxs("span",{children:[e.jsxs("span",{className:"ml-summary__coupon",children:[e.jsx(p,{className:"fas fa-ticket-alt",style:{marginRight:4,fontSize:9}}),u]}),l&&e.jsxs("small",{className:"ml-summary__coupon-owner",children:["Desconto aplicado por ",l]})]}),e.jsxs("strong",{className:"ml-price-green",children:["− ",me(a)]})]}),_>0&&e.jsxs("div",{className:"ml-summary__row",children:[e.jsx("span",{children:"Acréscimo no cartão"}),e.jsx(un,{value:_,size:"sm"})]}),e.jsx("div",{className:"ml-summary__line"}),e.jsxs("div",{className:"ml-summary__row ml-summary__total",children:[e.jsx("div",{children:e.jsx("strong",{style:{fontSize:15},children:n===3?"Você paga":"Total"})}),e.jsx("div",{style:{textAlign:"right"},children:e.jsx(un,{value:S,size:"lg"})})]}),k>0&&e.jsxs("div",{className:"ml-summary__save ml-summary__save--big",children:[e.jsx(p,{className:"fas fa-piggy-bank",style:{marginRight:6}}),"Você economiza ",me(k)," nesta compra!"]}),e.jsxs("div",{className:"ml-summary__benefits",children:[e.jsxs("div",{className:"ml-summary__benefit-item",children:[e.jsx(p,{className:"fas fa-bolt ml-summary__benefit-icon"}),e.jsx("span",{children:"Liberação instantânea após aprovação"})]}),e.jsx("div",{className:"ml-summary__benefit-item",children:v?e.jsxs(e.Fragment,{children:[e.jsx(p,{className:"fas fa-flask ml-summary__benefit-icon"}),e.jsx("span",{children:"Modo de teste — sem cobrança real"})]}):e.jsxs(e.Fragment,{children:[e.jsx(p,{className:"fas fa-layer-group ml-summary__benefit-icon"}),e.jsx("span",{children:"Disponível em Minha Coleção"})]})})]})]})]})},Yr=t.memo(({cart:n,setCart:r,onNavigateToStore:s,onViewOrders:a,onPaymentApproved:u,onUserProfileUpdated:l,onLoginRequired:S,products:v=[],user:b,showNotify:_,onOpenVip:k,onOpenCommissions:N,isActive:d=!0})=>{it("checkout",zr),it("auth",ir);const{platformConfig:x,purchasedItems:F,catalogSource:I,retryLiveCatalogSync:m}=cr(),i=I==="snapshot_unconfirmed",f=I==="snapshot",A=!!(x?.checkoutLocked||i),[C,g]=t.useState(!1),E=Wr({cart:n,setCart:r,products:v,user:b,purchasedItems:F,onPaymentApproved:u,onUserProfileUpdated:l,onLoginRequired:S,showNotify:_,paymentStepActive:C,isActive:d}),{checkoutStep:y,status:c,isSubmitting:L,isVerifying:re,isProfileCompletionOpen:Z,profileCpf:X,profileWhatsappDdi:ae,profileWhatsapp:ie,profileCpfError:pe,profileWhatsappError:le,profileCompletionError:w,isCompletingProfile:G,pixData:$,pixCountdown:O,pixError:ue,clearPixError:_e,pixCopied:we,paymentProcessing:ce,paymentCheckFeedback:H,pixTestMode:ge,cardAvailable:P,isCardPayment:M,cardChargeTotal:T,cardChallenge:R,cardPublicKey:D,couponInput:oe,setCouponInput:se,couponStatus:ne,setCouponStatus:be,couponOwnerName:ee,appliedCoupon:fe,couponDiscountRate:Ce,affiliateReferral:nn,couponDiscount:Be,couponEligible:Sn,itemsToRender:Ee,totalOriginal:zn,totalDiscount:Ie,vipDiscount:gn,finalTotal:ve,handleGeneratePix:En,handleApplyCoupon:xn,handleRemoveCoupon:Ve,handleCopyPixCode:Xe,handleSimulatePixPayment:tn,handleCheckPaymentStatus:$e,handleCancelPix:U,handleStartCheckout:Re,handlePayWithPix:rn,handleBackStep:In,handleProfileCpfChange:Ue,handleProfileWhatsappChange:Tn,handleProfileWhatsappDdiChange:An,handleCompleteProfile:an,handleCloseProfileCompletion:fn,removeItem:Rn,removeGroup:he}=E;t.useEffect(()=>{d&&C&&b&&!Ae.isMockMode&&Pe.prewarmCheckoutSession().catch(()=>{})},[d,C,b]);const[Te,qn]=t.useState("pix"),[hn,bn]=t.useState(!1),on=`inline-card-${t.useId().replace(/:/g,"")}`,On=kt(),Dn=Qn(ve,On),Ke=M||C&&Te==="cartao",Le=M&&T!==null?T:Ke?Dn:ve,Fn=Ke?xr(Math.max(0,Le-ve)):0,qe=t.useRef(null);t.useEffect(()=>{C&&(qe.current?.focus({preventScroll:!0}),qe.current?.scrollIntoView?.({block:"start",behavior:"auto"}))},[C]);const sn=()=>{if(!(Te==="cartao"&&!P)){if(_e(),Te==="cartao"){const xe=document.getElementById(on);if(!xe)return;const wn=new CustomEvent("skull:card-validate",{cancelable:!0});if(!xe.dispatchEvent(wn))return;xe.requestSubmit();return}rn({metodoPagamento:Te,parcelas:1})}},je=ge,Se=je?"Modo teste: o pagamento pode ser concluído sem gerar cobrança ou link real.":"O produto fica disponível na sua conta após a confirmação da compra.",ye=n.map(xe=>`${String(xe.code||xe.parentCode||"").trim()}:${String(xe.licenca?.id||xe.licenca?.nome||"")}:${xe.isRepurchase?"1":"0"}`).sort().join("|"),vn=t.useRef(ye);if(t.useEffect(()=>{vn.current!==ye&&(vn.current=ye,n.length>0&&g(!1))},[ye,n.length]),t.useEffect(()=>{!d&&c==="approved"&&(U(),g(!1))},[d,c,U]),c==="approved")return e.jsxs("div",{className:"store-interface ml-checkout","data-status":"approved",children:[e.jsx("div",{className:"ml-checkout-topbar",children:e.jsxs("ol",{className:"ml-checkout-steps","aria-label":"Etapas do checkout",children:[e.jsxs("li",{className:"is-done",children:[e.jsx("span",{children:"1"}),"Carrinho"]}),e.jsxs("li",{className:"is-done",children:[e.jsx("span",{children:"2"}),"Pagamento"]}),e.jsxs("li",{className:"is-done",children:[e.jsx("span",{children:"3"}),"Conclusão"]})]})}),e.jsx(Or,{user:b,isTestMode:je,onNavigateToStore:()=>{U(),g(!1),s()},onViewOrders:()=>{U(),g(!1),a()},onOpenVip:k?()=>{U(),g(!1),k()}:void 0,onOpenCommissions:N?()=>{U(),g(!1),N()}:void 0}),e.jsx(Hn,{cardAvailable:P})]});if(n.length===0&&c==="idle"&&!$)return e.jsxs("div",{className:"store-interface ml-checkout","data-cart-empty":"true",children:[e.jsxs("button",{type:"button",className:"sk-auth-back ml-desktop-only",onClick:s,"aria-label":"Voltar para a loja",children:[e.jsx(Jn,{size:14,"aria-hidden":!0}),e.jsx("span",{children:"Voltar para a loja"})]}),e.jsx("div",{className:"sk-page-center w-full bg-light dark:bg-dark",children:e.jsx(lr,{onAction:s})})]});const kn=A||c!=="idle"?"none":y===1&&!C?"single-action":y===1&&b?"payment-options":"single-action",ln=y>1?"Voltar à etapa anterior":C?"Voltar para conferir itens":"Voltar para a loja",Mn=y>1?In:C?()=>g(!1):s,yn=e.jsx(Qr,{checkoutStep:y,totalOriginal:zn,totalDiscount:Ie,vipDiscount:gn,couponDiscount:Be,appliedCoupon:fe,couponOwnerName:ee,finalTotal:Le,cardSurcharge:Fn,isTestMode:je}),Oe=y===3||c==="pending_pix"?3:C?2:1,Bn=Oe===2&&!L&&c==="idle",_n=ln!=="Voltar para a loja";return e.jsxs("div",{className:"store-interface ml-checkout","data-mobile-dock":kn,"data-mobile-checkout-dock":kn,children:[_n&&e.jsx("div",{className:"ml-checkout-back-bar",children:e.jsxs("button",{type:"button",className:"ml-checkout-back",disabled:L||c==="processing",onClick:Mn,"aria-label":ln,children:[e.jsx(Jn,{size:14,"aria-hidden":!0}),e.jsx("span",{children:ln})]})}),e.jsx("div",{className:`ml-checkout-topbar${_n?" ml-checkout-topbar--with-back":""}`,children:e.jsxs("ol",{className:"ml-checkout-steps","aria-label":"Etapas do checkout",children:[e.jsx("li",{className:Oe===1?"is-current":Oe>1?"is-done":"",children:Bn?e.jsxs("button",{type:"button",className:"ml-checkout-step-btn",onClick:()=>g(!1),children:[e.jsx("span",{children:"1"}),"Carrinho"]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{children:"1"}),"Carrinho"]})}),e.jsxs("li",{className:Oe===2?"is-current":Oe>2?"is-done":"",children:[e.jsx("span",{children:"2"}),"Pagamento"]}),e.jsxs("li",{className:Oe===3?"is-current":"",children:[e.jsx("span",{children:"3"}),"Conclusão"]})]})}),e.jsx(ar,{isOpen:d&&Z,onClose:fn,disableBackdropClick:G,disableClose:G,ariaLabel:"Conclua seu cadastro",className:"checkout-profile-modal",children:e.jsxs("form",{className:"checkout-profile-form",noValidate:!0,onSubmit:xe=>{xe.preventDefault(),an()},children:[e.jsxs("header",{className:"checkout-profile-header",children:[e.jsx("div",{className:"checkout-profile-icon",children:e.jsx(p,{className:"fas fa-user-shield text-lg"})}),e.jsx("p",{className:"checkout-profile-kicker",children:"Dados do titular"}),e.jsx("h2",{className:"checkout-profile-title",children:"Conclua seu cadastro"}),e.jsx("p",{className:"checkout-profile-subtitle",children:"CPF e WhatsApp são obrigatórios para continuar com o pagamento."})]}),e.jsxs("div",{className:"checkout-profile-context",children:[e.jsx("strong",{className:"checkout-profile-context-title",children:"Por que pedimos só agora?"}),e.jsx("p",{id:"checkout-profile-help",className:"checkout-profile-context-copy",children:"O CPF identifica o titular da compra. O WhatsApp mantém um canal direto para informações sobre o pedido e suporte de acesso. Esses dados ficam vinculados somente ao seu perfil."})]}),e.jsxs("div",{className:"checkout-profile-field",children:[e.jsxs("label",{htmlFor:"checkout-profile-cpf",className:"checkout-profile-label",children:["CPF",e.jsx("span",{children:"Obrigatório"})]}),e.jsx("input",{id:"checkout-profile-cpf",name:"tax-id",type:"text",inputMode:"numeric",autoComplete:"off",value:X,maxLength:14,required:!0,"aria-required":"true","aria-describedby":pe?"checkout-profile-help checkout-cpf-error":"checkout-profile-help","aria-invalid":pe?"true":"false",placeholder:"000.000.000-00",disabled:G,onChange:xe=>Ue(xe.target.value),className:"checkout-profile-input font-mono"}),pe&&e.jsxs("p",{id:"checkout-cpf-error",className:"mt-2 flex items-center gap-2 text-xs font-semibold sk-fg-danger",role:"alert",children:[e.jsx(p,{className:"fas fa-exclamation-circle"})," ",pe]})]}),e.jsxs("div",{className:"checkout-profile-field",children:[e.jsxs("label",{htmlFor:"checkout-profile-whatsapp",className:"checkout-profile-label",children:["WhatsApp",e.jsx("span",{children:"Obrigatório"})]}),e.jsx(t.Suspense,{fallback:e.jsx("input",{id:"checkout-profile-whatsapp",type:"tel",disabled:!0,value:ie,readOnly:!0,className:"checkout-profile-input font-mono"}),children:e.jsx(Hr,{id:"checkout-profile-whatsapp",ddi:ae,value:ie,onDdiChange:An,onValueChange:Tn,disabled:G,required:!0,ariaDescribedBy:le?"checkout-profile-help checkout-whatsapp-error":"checkout-profile-help",ariaInvalid:!!le})}),le&&e.jsxs("p",{id:"checkout-whatsapp-error",className:"mt-2 flex items-center gap-2 text-xs font-semibold sk-fg-danger",role:"alert",children:[e.jsx(p,{className:"fas fa-exclamation-circle"})," ",le]})]}),w&&e.jsxs("p",{className:"flex items-center gap-2 rounded-lg sk-bg-danger px-3 py-2.5 text-xs font-semibold sk-fg-danger",role:"alert",children:[e.jsx(p,{className:"fas fa-exclamation-circle"})," ",w]}),e.jsxs("div",{className:"checkout-profile-actions",children:[e.jsx("button",{type:"button",onClick:fn,disabled:G,className:"checkout-profile-secondary",children:"Voltar ao carrinho"}),e.jsx("button",{type:"submit",disabled:G,className:"checkout-profile-primary",children:G?e.jsxs(e.Fragment,{children:[e.jsx(p,{className:"fas fa-spinner fa-spin mr-2"}),"Salvando..."]}):"Salvar e continuar"})]})]})}),c==="processing"&&e.jsx("div",{className:"ml-overlay",role:"status","aria-live":"polite",children:e.jsxs("div",{className:"ml-overlay__content",children:[e.jsx("div",{className:"ml-spinner"}),e.jsx("strong",{children:Ke?"Processando pagamento...":"Gerando QR Code PIX..."}),e.jsx("span",{className:"ml-overlay__sub",children:"Aguarde alguns segundos sem fechar o carrinho."})]})}),e.jsxs("main",{className:"ml-checkout__shell",role:"main","data-review":y===1&&!C?"true":void 0,children:[e.jsx("h1",{className:"sr-only",children:"Revise sua compra"}),(f||i)&&e.jsxs("div",{role:"status","aria-live":"polite",className:"mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-slate-900 dark:text-amber-100",children:[e.jsx("span",{children:i?"Não foi possível confirmar preços e disponibilidade atuais com o servidor. O pagamento permanece protegido até a reconexão.":"Confirmando preços e disponibilidade atuais com o servidor em tempo real..."}),i&&m&&e.jsx("button",{type:"button",onClick:()=>void m(),className:"rounded-lg border border-amber-600/40 bg-amber-600 px-3 py-1.5 font-semibold text-white hover:bg-amber-700",children:"Tentar novamente"})]}),e.jsxs("div",{ref:qe,tabIndex:-1,className:`ml-checkout__grid ${c==="pending_pix"||y===3?"ml-checkout__grid--centered ml-checkout__grid--pending-pix":""}`,"data-pending-pix":c==="pending_pix"||y===3?"true":"false","data-payment-stage":c==="pending_pix"||y===3?"true":"false","data-review":y===1&&!C,"data-logged":b?"true":"false",children:[!b&&C&&e.jsxs("section",{className:"ml-stage ml-identity","aria-labelledby":"checkout-identity-title","data-active":"true",children:[e.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4},children:e.jsxs("h2",{id:"checkout-identity-title",className:"ml-stage-title",style:{margin:0},children:[e.jsx("span",{className:"ml-stage-number","aria-hidden":!0,children:"1"}),"Identificação"]})}),e.jsx("p",{className:"ml-stage-copy",children:"Seus itens estão reservados no carrinho. Entre na sua conta ou crie seu cadastro rápido para liberar o pagamento e o acesso imediato aos seus produtos."}),e.jsxs("div",{className:"ml-identity__actions",style:{display:"grid",gap:10,marginTop:12},children:[e.jsxs("button",{type:"button",className:"ml-button ml-button--primary yp-btn-gold",onClick:Re,disabled:A,"aria-label":"Entrar para continuar",children:[e.jsx(p,{className:"fas fa-lock","aria-hidden":!0}),e.jsx("span",{children:"ENTRAR NA MINHA CONTA"}),e.jsx(p,{className:"fas fa-arrow-right","aria-hidden":!0})]}),e.jsxs("button",{type:"button",className:"ml-button ml-button--secondary",style:{width:"100%",minHeight:44},onClick:()=>{try{h.setItem("skull_pending_auth_target_tab","carrinho")}catch{}window.dispatchEvent(new CustomEvent("skull:require-register",{detail:{targetTab:"carrinho"}}))},disabled:A,children:[e.jsx(p,{className:"fas fa-user-plus","aria-hidden":!0}),e.jsx("span",{children:"Criar conta grátis"})]})]}),e.jsxs("div",{className:"ml-stage-footnote",style:{marginTop:14},children:[e.jsx(p,{className:"fas fa-lock","aria-hidden":!0}),"Powered by • Payments Protect • Seus dados acompanham somente a sua compra e o seu perfil."]})]}),(y!==1||C)&&e.jsxs("section",{className:"ml-stage ml-main-stack","aria-labelledby":c==="pending_pix"?"pix-pending-title":y===3?"checkout-payment-card-title":"checkout-payment-title","data-active":"true",children:[c!=="pending_pix"&&y!==3&&e.jsxs("h2",{id:"checkout-payment-title",className:"ml-stage-title",children:[!b&&e.jsx("span",{className:"ml-stage-number","aria-hidden":!0,children:"2"}),"Pagamento"]}),y===1?e.jsx(Jr,{isCheckoutLocked:A,isSubmitting:L||c==="processing",handlePayWithPix:rn,selectedMethod:Te,onMethodChange:qn,cardFormId:on,onCardReadyChange:bn,finalTotal:ve,itemCount:n.length,totalSaved:Ie+Be,hasVipDiscount:gn>0,pixError:ue,onClearError:_e,cardAvailable:P,cardPublicKey:D,payerName:b?.nome,payerEmail:b?.email,payerDocument:b?.cpf}):e.jsx(Gr,{isCardPayment:M,cardChallenge:R,status:c,isSubmitting:L,isVerifying:re,isPixTestMode:ge,instantAccessText:Se,pixData:$,pixCountdown:O,paymentProcessing:ce,paymentCheckFeedback:H,pixError:ue,pixCopied:we,handleGeneratePix:En,handleCopyPixCode:Xe,handleSimulatePixPayment:tn,handleCheckPaymentStatus:$e,handleCancelPix:U})]}),y===1&&!C&&e.jsx("div",{className:"ml-side-stack",children:e.jsx("div",{className:"ml-side-stack__sticky",children:y===1?e.jsx(Kr,{summary:yn,couponDiscountRate:Ce,cart:n,itemsToRender:Ee,appliedCoupon:fe,couponStatus:ne,couponInput:oe,couponOwnerName:ee,couponDiscount:Be,couponEligible:Sn,affiliateReferral:nn,removeItem:Rn,removeGroup:he,handleApplyCoupon:xn,handleRemoveCoupon:Ve,setCouponInput:se,setCouponStatus:be}):yn})})]}),e.jsx(or,{closeOnConfirm:!1,busy:E.isSubmitting,isOpen:d&&!!E.policyChange,onClose:E.handleCancelPolicyChange,onConfirm:()=>{E.handleConfirmPolicyChange()},title:"Confirme o total atualizado",message:"A política de afiliados foi atualizada. O total passou de "+String(me(E.policyChange?.previousTotal||0))+" para "+String(me(E.policyChange?.nextTotal||0))+". Confirme para continuar o pagamento.",confirmText:"Confirmar novo total",cancelText:"Revisar carrinho"})]}),e.jsx(Hn,{cardAvailable:P}),y===1&&!C&&e.jsx(Gn,{label:"Continuar para pagamento",totalLabel:me(Le),disabled:A||ne==="validating",onClick:()=>g(!0)}),y===1&&C&&!A&&c==="idle"&&(b?e.jsx(Pt,{onPix:sn,isSubmitting:L,disabled:Te==="cartao"&&(!P||!hn),selectedMethod:Te,amount:Le}):e.jsx(Gn,{label:"Entrar para comprar",totalLabel:me(Le),onClick:Re}))]})});Yr.displayName="CartView";export{Yr as CartView,Qr as OrderSummary};
