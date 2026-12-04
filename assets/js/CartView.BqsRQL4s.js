const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./StoreSyncCoordinator.S4aK5uZH.js","./CacheSystem.D7vFVZBA.js","./catalogBoot.Dc0siojV.js","./index.CLOY949y.js","./vendor-react.Bxpvzt8v.js"])))=>i.map(i=>d[i]);
import{j as e,r as n}from"./vendor-react.Bxpvzt8v.js";import{M as va,C as ka}from"./Modal.Dq1q5RsF.js";import{F as m,c as ya,u as _a,V as wa}from"./index.BVTkmsSJ.js";import{a as ja}from"./AppProviders.C4LlfHTC.js";import{s as Ca,W as Na}from"./WhatsAppInput.BBXAEqZI.js";import{t as De,s as u,S as R,F as _t,H as wt}from"./index.CLOY949y.js";import{_ as Pa}from"./catalogBoot.Dc0siojV.js";import{w as Z,s as Sa,a3 as jt,A as za,D as Ct,G as Nt,a5 as Pt,F as Ea,P as Ia,t as Ta}from"./CatalogTaxonomyCore.DDCvM7dZ.js";import{CatalogOrchestrator as An}from"./CatalogOrchestrator.DUoEdjLs.js";import{C as Ie,F as Ra,r as st,I as St,w as Aa,f as qa,k as pt,S as zt,l as At,B as qt}from"./PublicGasCatalog.YcdKSCpm.js";import{U as Oa,a as Ma}from"./AuthOrchestrator.DVm7qS21.js";import{u as Ot,f as Me,F as Un}from"./PlatformCore.BD0e37A1.js";import{u as Mt,a as xn,C as Et,A as It}from"./AffiliateOrchestrator.CqQ9lTqv.js";import"./mockBackend.prod-stub.Bz344fPz.js";import{w as Da,F as Fa}from"./imageConfig.CnyAHhBM.js";import"./AuthService.Df83Dht2.js";import{u as $a}from"./useProductImage.CQn3G0ag.js";import"./SettingsService.BiJCbV4c.js";import{b3 as Va,bt as Tt,h as Ba,A as ct,q as Wa}from"./vendor-icons.DTJYySI3.js";import"./useOverlayLayer.Dd7T5TcH.js";import"./ProductsService.B6FutqEC.js";import"./CacheSystem.D7vFVZBA.js";import"./OrdersService.DMFaBOWq.js";import"./PaymentGatewayClient.BXVU9Fi6.js";import"./ethicalHackerShield.DJcKL_RT.js";const La=`/* skull-style-rev:checkout:mx89m1q4 */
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
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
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
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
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
  background: color-mix(in srgb, var(--sk-palette-neutral-000000) 45%, transparent);
}
.ml-stage .ml-copy-row input {
  min-width: 0;
  width: 100%;
  border: 1px solid var(--ml-border);
  border-radius: 8px;
  background: color-mix(in srgb, var(--sk-palette-neutral-000000) 60%, transparent);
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
  gap: 14px;
  margin-top: 16px;
}

.yp-card-inputs {
  display: grid;
  gap: 16px;
  min-width: 0;
}
.yp-form-group {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.yp-form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.yp-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--ml-text);
}
.yp-input {
  width: 100%;
  height: 46px;
  padding: 0 14px;
  border-radius: 12px;
  border: 1px solid var(--ml-border);
  background: var(--ml-card);
  color: var(--ml-text);
  font-size: 14px;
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
  transition: all 0.2s ease;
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
  .ml-checkout .ml-mobile-cta-bar { position: sticky; bottom: 0; left: auto; right: auto; width: 100%; min-height: 0; height: auto; padding: 10px 14px calc(12px + env(safe-area-inset-bottom, 0px)); display: flex; flex-direction: column; align-items: stretch; gap: 8px; box-sizing: border-box; background: color-mix(in srgb, var(--ml-card) 96%, transparent); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); border-top: 1px solid var(--ml-border); box-shadow: 0 -6px 20px color-mix(in srgb, var(--sk-palette-neutral-000000) 24%, transparent); z-index: 35; flex-shrink: 0; }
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
  .ml-checkout .yp-label { font-size: 11px; line-height: 1.4; }
  .ml-checkout .yp-card-inputs { gap: 12px; }
  .ml-checkout .yp-method-option { padding: 12px; }
  .ml-checkout .yp-method-option__header strong { font-size: 12.5px; }
  .ml-checkout .yp-method-sub, .ml-checkout .ml-warning { font-size: 11.5px; line-height: 1.45; }
  .ml-checkout .yp-method-tabs { gap: 10px; margin-block: 12px; }
  .ml-checkout .yp-input { height: 42px; border-radius: 8px; }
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
  .ml-checkout .yp-input { font-size: 16px; }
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

.yp-secure-field { display: flex; align-items: center; height: 44px; padding: 0; overflow: hidden; box-sizing: border-box; min-width: 0; background: var(--ml-soft); }
.yp-secure-field iframe { color-scheme: light; background: transparent !important; display: block; width: 100%; height: 100%; border: 0; margin: 0; padding: 0; }
.checkout-drawer .yp-input { height: 44px; background: var(--ml-soft); border-radius: 10px; border: 1px solid var(--ml-border); }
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
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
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
}`,Xa=a=>{const o=Z(a),s=o.match(/^R\$\s*([\d.]+),(\d{2})$/);return s?{amount:`R$ ${s[1]}`,cents:s[2]}:{amount:o,cents:""}},On=({value:a,size:o="md",previous:s=!1,className:r=""})=>{const b=Xa(a),d=Z(a);return e.jsxs("span",{className:`ml-money ml-money--${o} ${s?"ml-price-old":""} ${r}`,role:"img","aria-label":d,children:[e.jsx("span",{className:"sr-only",children:d}),e.jsx("span",{"aria-hidden":"true",children:b.amount}),b.cents&&e.jsx("span",{className:"ml-money__cents","aria-hidden":"true",children:`,${b.cents}`})]})},Dt=n.memo(({value:a})=>{const o=a.split("").reduce((r,b)=>r+b.charCodeAt(0),0),s=(r,b,d,F)=>{const w=r-d,l=b-F;return w<0||w>4||l<0||l>4?!1:w===0||w===4||l===0||l===4||w===2&&l===2};return e.jsx("div",{className:"ml-test-qr","aria-label":"QR Code PIX de teste",role:"img",children:Array.from({length:169}).map((r,b)=>{const d=b%13,F=Math.floor(b/13),w=s(d,F,0,0)||s(d,F,8,0)||s(d,F,0,8)||(o+d*17+F*31+d*F*7)%5===0;return e.jsx("span",{className:w?"is-active":void 0},b)})})});Dt.displayName="TestPixQr";const Ft=n.memo(()=>e.jsxs("div",{className:"ml-pix-hero-banner",children:[e.jsx("div",{className:"ml-pix-hero-banner__icon",children:e.jsx(m,{className:"fab fa-pix text-2xl sk-fg-accent"})}),e.jsxs("div",{children:[e.jsx("span",{className:"ml-pix-hero-banner__tag",children:"APROVAÇÃO INSTANTÂNEA • 24/7"}),e.jsx("h4",{className:"ml-pix-hero-banner__title font-orbitron",children:"Pagamento via PIX com Liberação Imediata"}),e.jsx("p",{className:"ml-pix-hero-banner__sub",children:"Gere o QR Code com liquidação bancária em segundos. Seu acesso é ativado automaticamente."})]})]}));Ft.displayName="PixVisualBox";const $t=n.memo(({entry:a,removeItem:o,removeGroup:s,coupon:r})=>{const b=a.type==="group",d=a.data,{src:F,onError:w}=$a({imagemCapaUrl:d.imagemCapaUrl||d.image,imagem:d.imagem,imagensAdicionais:d.imagensAdicionais}),l=F||Fa,N=Number(b?d.finalPrice||0:d.preco||0),j=r?.code&&r.rate>0?Number((N*(r.rate/100)).toFixed(2)):0,P=String(d.name||d.nome||"Produto").trim()||"Produto",p=String(d.meta||"").trim();return e.jsxs("article",{className:"ml-item",children:[e.jsx("div",{className:"ml-item__image",children:e.jsx("img",{decoding:"async",src:l,alt:P,width:56,height:56,loading:"lazy",referrerPolicy:"no-referrer",onError:w})}),e.jsxs("div",{className:"ml-item__main",children:[b&&e.jsxs("span",{className:"ml-badge ml-badge--orange",children:[e.jsx(m,{className:"fas fa-box-open",style:{fontSize:9}}),"Combo"]}),e.jsx("h3",{className:"ml-item__name",children:P}),p&&e.jsx("p",{className:"ml-item__meta",children:p}),b&&Array.isArray(d.items)&&d.items.length>0&&e.jsx("ul",{className:"ml-item__sublist",children:d.items.map(z=>{const U=d.totalPrice>0?z.preco/d.totalPrice:0,A=d.discount*U,f=z.preco-A,I=String(z.nome||"Produto").trim();return e.jsxs("li",{className:"ml-item__sub",children:[e.jsx("span",{className:"ml-item__sub-name",children:I}),e.jsxs("span",{className:"ml-item__sub-price",children:[d.discount>0&&e.jsx("span",{className:"ml-price-old",children:Z(z.preco)}),e.jsx("span",{className:"ml-price-green",children:Z(f)})]})]},z.code||I)})}),j>0&&e.jsxs("p",{className:"ml-item__coupon-note",children:[e.jsx(m,{className:"fas fa-ticket-alt"})," Cupom ",r.code,": − ",Z(j)]})]}),e.jsxs("div",{className:"ml-item__side",children:[e.jsxs("div",{className:"ml-item__pricing",children:[b&&d.discount>0&&e.jsx(On,{value:d.totalPrice,size:"sm",previous:!0}),e.jsx(On,{value:b?d.finalPrice:d.preco,size:"md"})]}),e.jsxs("button",{type:"button",className:"ml-remove",onClick:()=>b?s(d.items):o(d.code),"aria-label":"Remover "+String(P)+" do carrinho",children:[e.jsx(m,{className:"fas fa-trash-alt","aria-hidden":!0}),e.jsx("span",{className:"ml-remove__label",children:"Remover"})]})]})]})});$t.displayName="CartItemRow";const dt=n.memo(({label:a,onClick:o,disabled:s,totalLabel:r})=>e.jsxs("div",{className:"ml-mobile-cta-bar","data-mobile-checkout-dock":"single-action",role:"region","aria-label":"Ação principal do checkout",children:[r&&e.jsxs("div",{className:"ml-mobile-cta-bar__meta",children:[e.jsx("span",{children:"Total"}),e.jsx("strong",{children:r})]}),e.jsxs("button",{type:"button",onClick:o,disabled:s,className:"ml-button ml-button--primary",children:[e.jsx(m,{className:"fas fa-lock",style:{fontSize:13}}),e.jsx("span",{children:a})]})]}));dt.displayName="MobileCtaBar";const Vt=n.memo(({onPix:a,isSubmitting:o,disabled:s=!1,selectedMethod:r="pix",amount:b})=>{const d=typeof b=="number"&&Number.isFinite(b)?Z(b):"";return e.jsxs("div",{className:"ml-mobile-cta-bar ml-mobile-payment-cta","data-mobile-checkout-dock":"payment-options",role:"region","aria-label":"Finalizar pagamento",children:[d&&e.jsxs("div",{className:"ml-mobile-cta-bar__meta",children:[e.jsx("span",{children:"Total"}),e.jsx("strong",{children:d})]}),e.jsx("button",{type:"button",onClick:a,disabled:o||s,id:"mobile-cta-pix","aria-label":r==="cartao"?"Concluir pagamento (Pagar no Cartão)":"Gerar pagamento (Pagar com PIX)",className:"ml-button ml-button--primary",children:o?e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-spinner fa-spin"}),e.jsx("span",{children:r==="cartao"?"Processando...":"Gerando PIX..."})]}):r==="cartao"?e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-lock",style:{fontSize:13}}),e.jsx("span",{children:"Pagar com cartão"})]}):e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fab fa-pix",style:{fontSize:14}}),e.jsx("span",{children:"Gerar PIX"})]})})]})});Vt.displayName="MobilePaymentCtaBar";function Bt(a,o){const s=String(a||"").trim();return!s||o&&s===o?!0:/\s/.test(s)?!1:/^[A-Za-z0-9]+(?:[_-][A-Za-z0-9]+)+$/.test(s)&&s.length<=24}function Ua(a,o){const s=[o?.nome,a.name,a.nome,o?.nomeBase].map(r=>String(r||"").trim()).filter(Boolean);for(const r of s)if(!Bt(r,a.code))return r;return"Produto"}function Ka(a){if(!a)return"";const o=String(a.baseWindows||"").trim();if(o)return`Baseado em ${o}`;const s=String(a.versao||"").trim();if(s)return`Versão ${s}`;const r=String(a.edicao||"").trim();return r&&!Bt(r,a.code)?r:""}function Ga(a,o){return o.find(s=>s.id===a.parentCode||s.code===a.code||(s.variants||[]).some(r=>r.code===a.code))}const Ja=n.memo(({onNavigateToStore:a,onBack:o})=>e.jsx("header",{className:"yp-header",role:"banner",children:e.jsxs("div",{className:"yp-header__inner",children:[e.jsxs("div",{className:"yp-header__navigation",children:[o&&e.jsxs("button",{type:"button",className:"yp-header__back",onClick:o,"aria-label":"Voltar",children:[e.jsx(ct,{size:16}),e.jsx("span",{children:"Voltar"})]}),e.jsx("button",{type:"button",onClick:a,className:"yp-header__brand","aria-label":"Voltar à loja Skull Legion",children:e.jsx(ya,{})})]}),e.jsxs("div",{className:"yp-header__secure",children:[e.jsx(Wa,{size:16,"aria-hidden":"true"}),e.jsx("div",{className:"yp-header__secure-text",children:e.jsx("strong",{children:"PAGAMENTO"})})]})]})}));Ja.displayName="YampiHeader";const Ha=[{id:"visa",name:"Visa",logo:"assets/payments/visa.svg"},{id:"mastercard",name:"Mastercard",logo:"assets/payments/mastercard.svg"},{id:"hipercard",name:"Hipercard",logo:"assets/payments/hipercard.svg"},{id:"mercadopago",name:"Mercado Pago",logo:"assets/payments/mercadopago.svg"},{id:"pix",name:"PIX",logo:"assets/payments/pix.svg"}],mt=n.memo(({cardAvailable:a=!1})=>e.jsxs("footer",{className:"yp-footer",role:"contentinfo",children:[e.jsxs("div",{className:"yp-footer__brands","aria-label":"Bandeiras e formas de pagamento aceitas",children:[Ha.filter(o=>a||o.id==="pix").map(o=>e.jsx("div",{className:"yp-footer__brand-badge",children:e.jsx("img",{src:Da(o.logo),alt:o.name,className:"yp-footer__brand-img",width:"40",height:"26",loading:"lazy"})},o.id)),a&&e.jsx("div",{className:"yp-footer__brand-badge yp-footer__brand-badge--more","aria-label":"E outras bandeiras aceitas",children:e.jsx("span",{"aria-hidden":"true",children:"+"})})]}),e.jsxs("div",{className:"yp-footer__trust",children:[e.jsx(m,{className:"fas fa-lock","aria-hidden":!0}),e.jsx("span",{children:"Checkout criptografado • Ambiente seguro"})]})]}));mt.displayName="YampiFooter";const Wt=n.memo(({onOpenDownloads:a,onOpenVip:o,isVip:s})=>e.jsxs("section",{className:"post-purchase-next","data-testid":"post-purchase-next","aria-label":"Próximos passos",children:[e.jsx("h3",{className:"post-purchase-next-title",children:"Pedido confirmado — próximos passos"}),e.jsx("p",{className:"post-purchase-next-sub",children:"Seus produtos estão disponíveis na sua conta."}),e.jsxs("div",{className:"post-purchase-next-grid",children:[e.jsxs("button",{type:"button",className:"post-purchase-next-card",onClick:a,children:[e.jsx(Va,{size:18}),e.jsxs("span",{children:[e.jsx("strong",{children:"Minha Coleção"}),e.jsx("em",{children:"Acesse os arquivos e sistemas adquiridos"})]}),e.jsx(Tt,{size:14})]}),!s&&o&&e.jsxs("button",{type:"button",className:"post-purchase-next-card post-purchase-next-card--vip",onClick:o,children:[e.jsx(Ba,{size:18}),e.jsxs("span",{children:[e.jsx("strong",{children:"Clube VIP"}),e.jsx("em",{children:"Descontos e benefícios contínuos"})]}),e.jsx(Tt,{size:14})]})]})]}));Wt.displayName="PostPurchaseNextSteps";const Qa=({user:a,isTestMode:o,onNavigateToStore:s,onViewOrders:r,onOpenVip:b,onOpenCommissions:d})=>{const F=Ot(),w=a,l=w?.nome?w.nome.trim().split(" ")[0]:"",N=w?.cpf?w.cpf.replace(/\D/g,"").substring(0,3)+".***.***-**":"",j=async()=>{const P=()=>{if(d)d();else{window.dispatchEvent(new CustomEvent("skull:navigate",{detail:{tab:"commissions"}})),window.dispatchEvent(new CustomEvent("store-navigate-tab",{detail:{tab:"commissions"}}));try{const p=new URL(window.location.href);p.searchParams.set("tab","commissions"),window.history.pushState({},"",p.toString())}catch{window.location.href="?tab=commissions"}}};if(!w){P();return}try{const p=await Ie.acceptAffiliateTerms({emailUsuario:w.email,whatsapp:w.telefone||"00000000000",chavePix:w.cpf||"00000000000"});p?.sucesso&&p?.codigoAfiliado&&u.setItem(R.affiliateCode,p.codigoAfiliado)}catch{}finally{P()}};return e.jsx("div",{className:"ml-approved",children:e.jsxs("section",{className:"ml-approved__card","aria-labelledby":"checkout-approved-title",children:[e.jsx("div",{className:"ml-approved__icon",children:e.jsx(m,{className:"fas fa-check"})}),e.jsx("h2",{id:"checkout-approved-title",children:l?String(l)+", pagamento aprovado!":"Pagamento aprovado!"}),e.jsx("p",{children:o?"Pagamento de teste aprovado localmente. Nenhuma cobrança, venda ou liberação real foi criada.":"Sua compra foi concluída. O produto foi liberado instantaneamente e já está disponível em Minha Coleção."}),!o&&e.jsx("div",{style:{display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap",marginTop:18,padding:"14px 0",borderTop:"1px solid var(--ml-border)",borderBottom:"1px solid var(--ml-border)"},children:[{icon:"fa-download",text:"Acesso imediato",color:"var(--ml-trust-green)"},{icon:"fa-headset",text:"Suporte disponível",color:De("--sk-palette-violet-a855f7")},{icon:"fa-shield-alt",text:"Compra segura",color:De("--sk-palette-blue-3b82f6")}].map(({icon:P,text:p,color:z})=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:5,minWidth:70},children:[e.jsx("div",{style:{width:36,height:36,borderRadius:"50%",backgroundColor:`${z}18`,border:`1px solid ${z}25`,display:"grid",placeItems:"center",color:z},children:e.jsx(m,{className:`fas ${P}`,style:{fontSize:14}})}),e.jsx("span",{style:{fontSize:11,color:"var(--ml-muted)",fontWeight:600},children:p})]},p))}),w?.senhaIsCpf&&e.jsxs("div",{className:"ml-warning",style:{color:De("--sk-palette-red-92400e"),backgroundColor:"color-mix(in srgb, var(--sk-palette-orange-fbbf24) 12%, transparent)",borderColor:"color-mix(in srgb, var(--sk-palette-orange-fbbf24) 35%, transparent)",marginTop:18,textAlign:"left"},children:[e.jsx(m,{className:"fas fa-key",style:{color:De("--sk-palette-orange-f59e0b"),marginTop:2}}),e.jsxs("div",{children:[e.jsx("strong",{children:"Senha gerada automaticamente"}),e.jsxs("p",{style:{margin:"6px 0 0",fontSize:13,lineHeight:1.45},children:["Sua senha atual é o ",e.jsx("strong",{children:"CPF completo"})," utilizado na compra",N&&e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700},children:[" (",N,")"]}),". Recomendamos que você"," ",e.jsx("button",{type:"button",onClick:()=>window.location.href="?tab=perfil",className:"ml-link-button",children:"altere sua senha"})," ","em Minha Conta o quanto antes."]})]})]}),e.jsxs("div",{className:"ml-approved__actions",children:[e.jsxs("button",{type:"button",onClick:r,className:"ml-button ml-button--primary",children:[e.jsx(m,{className:"fas fa-download",style:{fontSize:13}}),e.jsx("span",{children:o?"Ver Minha Coleção":"Ir para Minha Coleção"})]}),e.jsxs("button",{type:"button",onClick:s,className:"ml-button ml-button--secondary",children:[e.jsx(m,{className:"fas fa-arrow-left",style:{fontSize:12}}),e.jsx("span",{children:"Continuar na loja"})]})]}),e.jsx(Wt,{onOpenDownloads:r,onOpenVip:F.vipEnabled?b||(()=>{window.location.href="?tab=vip"}):void 0,isVip:!!w?.isVIP}),F.affiliateEnabled&&e.jsxs("div",{className:"ml-approved__affiliate animate-slide-up",style:{animationDelay:"0.3s"},children:[e.jsxs("h3",{className:"ml-card__title",style:{marginBottom:10,justifyContent:"flex-start"},children:[e.jsx(m,{className:"fas fa-hand-holding-usd",style:{color:"var(--ml-trust-green)",fontSize:14}}),"Transforme sua compra em renda extra"]}),e.jsx("p",{style:{textAlign:"left",fontSize:13.5,lineHeight:1.55,color:"var(--ml-muted)",marginBottom:14},children:"Agora que você utiliza nossos sistemas, pode recomendá-los para colegas e ganhar comissão real por cada venda."}),e.jsxs("button",{type:"button",onClick:j,className:"ml-button ml-button--secondary",style:{width:"100%"},children:["Ativar minha conta de afiliado",e.jsx(m,{className:"fas fa-chevron-right",style:{fontSize:11}})]})]})]})})},Ya=Me.pixTestMode,qn=a=>String(a||"").trim().toUpperCase(),Za=a=>(a||[]).map(o=>`${String(o.code||o.parentCode||"").trim()}:${String(o.licenca?.id||o.licenca?.nome||"")}:${o.isRepurchase?"1":"0"}`).filter(Boolean).sort().join("|"),er=[],lt=()=>{try{return qn(u.getItem(R.refToken))}catch{return""}};function Rt(){try{const a=u.getItem(R.appliedCouponCatalog);if(!a)return null;const o=JSON.parse(a);return!o||typeof o.catalogCode!="string"||!Array.isArray(o.requiredCodes)?null:{catalogId:String(o.catalogId||""),catalogCode:o.catalogCode.trim().toUpperCase(),catalogTitle:String(o.catalogTitle||""),creatorName:String(o.creatorName||""),requiredCodes:o.requiredCodes.map(String).filter(Boolean),catalogRevision:String(o.catalogRevision||"")}}catch{return null}}function nr({cart:a,setCart:o,products:s,user:r,purchasedItems:b=er,onPaymentApproved:d,onUserProfileUpdated:F,onLoginRequired:w,showNotify:l,paymentStepActive:N=!1,isActive:j=!0}){const P=Mt(),{affiliateEnabled:p,vipEnabled:z}=Ot(),U=`${r?.uid||""}:${r?.email||""}`,A=n.useRef({identity:U,active:!0});A.current.identity!==U&&(A.current.active=!1,A.current={identity:U,active:!0});const f=n.useCallback(()=>{const t=A.current;return()=>t.active&&A.current===t},[]);n.useEffect(()=>{A.current={identity:U,active:!0};const t=A.current;return()=>{t.active=!1}},[U]),n.useEffect(()=>()=>{k.current+=1,J.current=!1},[j]);const I=n.useRef(0),k=n.useRef(0),X=n.useRef(!1),E=n.useRef(0),K=n.useRef(!1),G=n.useRef(0),O=n.useRef(null),h=n.useCallback(()=>(O.current=null,G.current+=1,G.current),[]),J=n.useRef(!1),$=n.useRef(null),le=n.useRef(null),oe=n.useMemo(()=>Za(a),[a]),[he,pe]=n.useState(null),se=n.useRef(void 0),te=n.useRef(null),[y,M]=n.useState(1),[B,q]=n.useState(()=>Me.isMockMode),[Ce,ue]=n.useState(!1),[fn,hn]=n.useState(null),[Ke,ye]=n.useState(null),[Ge,Je]=n.useState(null),Ne=n.useRef(null),[Kn,Gn]=n.useState("");n.useEffect(()=>{let t=!0;return(async()=>{try{const i=await Ie.paymentCapabilities?.({allowRemote:!!N});t&&i&&(i.publicKey||N||Me.isMockMode)&&(q(i.cartao===!0),Gn(i.publicKey||""))}catch{t&&!Me.isMockMode&&Me.pixTestMode&&q(!1)}})(),()=>{t=!1}},[N]);const[D,W]=n.useState("idle"),[Te,ae]=n.useState(!1),[an,bn]=n.useState({nome:r?.nome||"",email:r?.email||"",cpf:r?.cpf||""}),ce=n.useRef(an);n.useEffect(()=>{ce.current=an},[an]);const[Jn,Fe]=n.useState(!1),[rn,Mn]=n.useState(""),[$e,vn]=n.useState("+55"),[He,Ve]=n.useState(""),[kn,Qe]=n.useState(null),[yn,Be]=n.useState(null),[Ye,Pe]=n.useState(null),[_e,on]=n.useState(!1),[Y,ge]=n.useState(null),_n=n.useRef(j);_n.current=j;const be=n.useRef(null),[sn,Ze]=n.useState(!1),[Se,ze]=n.useState(null),[wn,we]=n.useState(""),[Hn,Re]=n.useState(!1),[Qn,Ae]=n.useState(null),[Yn,ve]=n.useState(null),[jn,We]=n.useState(!1),en=n.useRef(null),nn=n.useRef(!1),Cn=n.useRef(0),Nn=n.useRef(0),V=n.useRef(!1);n.useEffect(()=>(xn.setPixPending(!!(Te||Y&&D==="pending_pix")),()=>xn.setPixPending(!1)),[Y,Te,D]);const qe=n.useRef(()=>{}),[tn,Oe]=n.useState(()=>u.getItem(R.appliedCoupon)||xn.getPendingCatalog()?.catalogCode||""),[xe,ke]=n.useState(()=>u.getItem(R.appliedCoupon)?"valid":"idle"),[ln,de]=n.useState(()=>u.getItem(R.appliedCouponOwner)||""),[S,je]=n.useState(()=>u.getItem(R.appliedCoupon)),[Q,Ee]=n.useState(Rt),[me,Zn]=n.useState(()=>xn.getPendingCatalog()),Pn=n.useRef(null),et=n.useRef(null),Dn=n.useRef(null),[Sn,nt]=n.useState(lt),Fn=Ra(s,r),tt=st(r?.isVIP,r?.validadeAcesso),Le=n.useRef({cart:a,products:s,purchasedItems:b,appliedCoupon:S,isVIP:tt,pricingRevision:Fn,policyRevision:P?.revision,revision:0}),Xe=Le.current;(Xe.cart!==a||Xe.products!==s||Xe.purchasedItems!==b||Xe.appliedCoupon!==S||Xe.isVIP!==tt||Xe.pricingRevision!==Fn||Xe.policyRevision!==P?.revision)&&(Le.current={cart:a,products:s,purchasedItems:b,appliedCoupon:S,isVIP:tt,pricingRevision:Fn,policyRevision:P?.revision,revision:Xe.revision+1});const ut=n.useRef(U);n.useEffect(()=>{ut.current!==U&&(ut.current=U,h(),I.current+=1,k.current+=1,X.current=!1,E.current+=1,K.current=!1,J.current=!1,$.current=null,le.current=null,V.current=!1,ae(!1),Re(!1),on(!1),Ae(null),Ze(!1),be.current=null,ue(!1),ye(null),ge(null),ze(null),ve(null),W("idle"),pe(null),te.current=null,se.current=void 0,Fe(!1))},[U,h]),n.useEffect(()=>{const t=()=>{if(Y&&D==="pending_pix"||V.current)return;I.current+=1,(D==="approved"||D==="expired")&&(ue(!1),ye(null),ge(null),ze(null),W("idle"));const i=u.getItem(R.appliedCoupon),c=xn.getPendingCatalog();Pn.current=null,et.current=null,je(i),Oe(i||c?.catalogCode||""),de(u.getItem(R.appliedCouponOwner)||""),Ee(Rt()),Zn(c),ke(i?"valid":"idle"),nt(lt())};return window.addEventListener(Et,t),()=>window.removeEventListener(Et,t)},[Y,D]);const Ue=n.useCallback((t,i=p,c=s)=>{const g=st(r?.isVIP,r?.validadeAcesso),v=C=>c.find(H=>H.code===C.code)||c.find(H=>(H.variants||[]).some(re=>re.code===C.code))||c.find(H=>H.id===C.parentCode),x=(C,H)=>{if(C.isRepurchase||Number(C.lockedPrice)>0)return Number(C.preco)||0;if(C.licenca&&typeof C.preco=="number"&&C.preco>0)return H&&C.licenca.precoVip?C.licenca.precoVip:C.licenca.precoPromocao&&C.licenca.precoPromocao<C.preco?C.licenca.precoPromocao:C.preco;const re=v(C),Xn=re?Ia.price({...re,code:C.code},H):0;return Xn>0?Xn:Number(C.preco)||0},T=a.map(C=>({...C,preco:x(C,!1),precoVip:x(C,g)})),_=Sa(T,t,i&&!!S&&!!t),ee=T.map(C=>{const H=Ga(C,s),re=C.licenca?`Plano: ${C.licenca.nome}${C.licenca.tempoUso?" ("+C.licenca.tempoUso+")":""}`:"";return{type:"item",data:{...C,nome:Ua(C,H),imagem:H?.imagemCapaUrl||H?.imagem||C.imagem,meta:re||Ka(H)}}}),ie=a.map((C,H)=>({...C,preco:_.items[H].paidCents/100})),Rn=_.paidCents/100,ne=(_.paidCents+_.couponDiscountCents)/100;return{itemsToRender:ee,proportionalCart:ie,totalOriginal:_.publicCents/100,totalDiscount:_.vipDiscountCents/100,vipDiscount:_.vipDiscountCents/100,couponBaseTotal:ne,couponDiscount:_.couponDiscountCents/100,couponDiscountRate:ne>0?Number((_.couponDiscountCents/ne).toFixed(2)):0,finalTotal:Rn,couponEligible:_.couponEligible}},[a,s,S,r?.isVIP,r?.validadeAcesso,Fn,p]),[gt,Lt]=n.useState(null),$n=n.useMemo(()=>Ue(P),[Ue,P]);n.useEffect(()=>{if(!(p||$.current||V.current)){if(I.current+=1,S){const t=Ue(P,!0).finalTotal;Math.abs(t-$n.finalTotal)>.009&&pe({previousTotal:t,nextTotal:$n.finalTotal})}je(null),Oe(""),de(""),ke("idle"),nt(""),u.removeItem(R.appliedCoupon),u.removeItem(R.appliedCouponOwner),u.removeItem(R.refToken)}},[p,S,Ue,P,$n.finalTotal,D]);const{itemsToRender:Xt,proportionalCart:Ut,totalOriginal:Kt,totalDiscount:Gt,vipDiscount:Jt,couponBaseTotal:Ht,couponDiscount:Qt,couponDiscountRate:Yt,finalTotal:Vn,couponEligible:zn}=Y&&gt?gt:$n;n.useEffect(()=>{if(r){const t={nome:r.nome,email:r.email,cpf:r.cpf||""};ce.current=t,bn(t)}},[r?.nome,r?.email,r?.cpf]),n.useEffect(()=>{if(a.length===0||!r)return;let t="";try{t=u.getSessionItem("skull_checkout_express")||(u.getSessionItem("skull_vip_express")==="1"?"vip":"")}catch{t=""}if(!t)return;const i=a.length===1&&St({code:a[0].code,nome:a[0].nome,id:a[0].parentCode||a[0].code}),c=a.every(v=>v.isRepurchase);if(t==="vip"&&!i||t==="repurchase"&&!c)return;!!(r.cpf&&String(r.cpf).replace(/\D/g,"").length>=11)&&y===1&&D==="idle"&&M(3);try{u.removeSessionItem("skull_checkout_express"),u.removeSessionItem("skull_vip_express")}catch{}},[a,r?.email,r?.cpf]),n.useEffect(()=>{if(!(!r?.email||D!=="idle"||Y||$.current||V.current))try{const t=u.getJSON("skull_pending_payment",null);if(!t?.id||!t?.email||String(t.email).trim().toLowerCase()!==String(r.email).trim().toLowerCase())return;if(t.cartSignature&&oe&&t.cartSignature!==oe){u.removeItem("skull_pending_payment");return}const c=typeof t.expiresAt=="number"&&Number.isFinite(t.expiresAt)&&t.expiresAt<=Date.now();be.current={qrCode:String(t.qrCode||""),qrCodeBase64:String(t.qrCodeBase64||"")},$.current=String(t.id),le.current=t.cartSignature||oe||null,ue(t.metodoPagamento==="cartao"),ge({id:String(t.id),qrCode:"",qrCodeBase64:""}),ze(typeof t.expiresAt=="number"?t.expiresAt:null),M(3),Ze(!1),W(c?"expired":"pending_pix"),c&&(be.current=null,u.setJSON("skull_pending_payment",{...t,qrCode:"",qrCodeBase64:""}))}catch{}},[r?.email,D,Y,oe]),n.useEffect(()=>{if(!(D!=="pending_pix"||!$.current)&&oe){if(!le.current){le.current=oe;return}if(le.current!==oe){le.current=null,$.current=null,Ne.current=null,k.current+=1,J.current=!1,V.current=!1,Re(!1),pe(null),te.current=null,W("idle"),ae(!1),ze(null),M(1),ue(!1),ye(null),ge(null),ve(null);try{u.removeItem("skull_pending_payment")}catch{}}}},[D,oe]),n.useEffect(()=>{if(!Se){we("");return}const t=()=>{const c=Se-Date.now();if(c<=0){if(we("Expirado"),D==="pending_pix"&&!Ce&&!sn){W("expired"),be.current=null,ge(T=>T?{...T,qrCode:"",qrCodeBase64:""}:null);const x=u.getJSON("skull_pending_payment",null);x&&u.setJSON("skull_pending_payment",{...x,qrCode:"",qrCodeBase64:""})}return}const g=Math.floor(c/6e4),v=Math.floor(c%6e4/1e3);we(`${String(g).padStart(2,"0")}:${String(v).padStart(2,"0")}`)};t();const i=setInterval(t,1e3);return()=>clearInterval(i)},[Se,D,Ce,sn]);const xt=j&&(Te||D==="pending_pix");n.useEffect(()=>(_t(xt),wt(Te||!!Ke),()=>{_t(!1),wt(!1)}),[xt,Te,Ke]),n.useEffect(()=>()=>{en.current&&clearTimeout(en.current)},[]);const ft=n.useCallback(()=>{try{const t=new AudioContext,i=(c,g,v,x=.3)=>{const T=t.createOscillator(),_=t.createGain();T.connect(_),_.connect(t.destination),T.frequency.value=c,T.type="sine",_.gain.setValueAtTime(x,t.currentTime+g),_.gain.exponentialRampToValueAtTime(.001,t.currentTime+g+v),T.start(t.currentTime+g),T.stop(t.currentTime+g+v)};i(880,0,.12,.4),i(1100,.08,.12,.35),i(1320,.16,.18,.3),i(1760,.24,.4,.25),setTimeout(()=>t.close(),1500)}catch{}},[]),En=n.useCallback(async t=>{if(A.current.active){$.current=null,nn.current=!1,Cn.current=0,le.current=null,Ne.current=null,Je(null),Ae(null),ft(),jt("success"),W("approved"),o([]),ae(!1),V.current=!1;try{u.setJSON(R.userCart,[])}catch{}try{u.removeItem("skull_pending_payment")}catch{}u.removeItem(R.refToken),u.removeItem(R.appliedCoupon),u.removeItem(R.appliedCouponOwner),u.removeItem(R.appliedCouponCatalog),u.removeItem(R.pendingAffiliateCatalog),je(null),Ee(null),Zn(null),Pa(()=>import("./StoreSyncCoordinator.S4aK5uZH.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url).then(i=>i.StoreSyncCoordinator.broadcast({type:"orders_updated",email:ce.current.email})).catch(()=>{}),d(t)}},[o,d,ft]);n.useEffect(()=>{qe.current=En},[En]),n.useEffect(()=>{const t=$.current;if(D==="pending_pix"&&t?.startsWith("TEST-PIX-")&&wn==="Expirado"){$.current=null,W("expired");return}(D==="pending_pix"||D==="expired")&&t&&b.some(i=>String(i.numeroPedido)===t)&&qe.current()},[D,b,wn]);const In=n.useCallback((t=ce.current)=>t.nome.trim()?za(t.email)?Ct(t.cpf)?!0:(l("CPF inválido.","erro"),!1):(l("Use um e-mail válido.","erro"),!1):(l("Preencha seu nome.","erro"),!1),[l]),cn=n.useCallback(()=>{if(!r)return w?.(),!1;if(!P&&O.current!==null)return!1;const t=h();if(Oa.isCheckoutProfileComplete(r))return!0;const i=()=>{Mn(Nt(ce.current.cpf||""));const c=Ca(r.telefone);vn(c.ddi),Ve(c.numero),Qe(null),Be(null),Pe(null),Fe(!0)};if(!P){O.current=t;const c=f(),g=()=>c()&&t===G.current;return It.getPolicy().then(v=>{g()&&(v?i():l("Política de afiliados indisponível. Tente novamente após atualizar a loja.","erro"))}).catch(()=>{g()&&l("Política de afiliados indisponível. Tente novamente após atualizar a loja.","erro")}).finally(()=>{g()&&(O.current=null)}),!1}return i(),!1},[r,w,P,f,l,h]),ht=n.useCallback(()=>a.some(t=>t.code!=="360"&&Aa(t,b,r)==="owned")?{ok:!1,reason:"Há um produto com acesso ativo neste carrinho. Acesse sua coleção ou remova o produto antes de continuar."}:qa.assertCheckoutReady(a,s,ce.current,st(r?.isVIP,r?.validadeAcesso)),[a,s,r,b]),Bn=!a.some(t=>Number(t.lockedPrice)>0),dn=n.useCallback(async t=>{if(!A.current.active||$.current||V.current||J.current)return;if(!z&&a.some(ne=>St({...ne,id:ne.parentCode||ne.code}))){l("Novas adesões VIP estão indisponíveis. Remova o plano do carrinho para continuar.","erro");return}if(he&&te.current!==he.nextTotal)return;const i=f(),c=++k.current,g=()=>i()&&c===k.current,v=Le.current,x=I.current,T=ce.current;if(!In(T))return;const _=ht();if(!_.ok){const ne=_.reason||"Não foi possível validar seu carrinho.";ve(ne),l(ne,"erro");return}const ee=Ue(P),ie=t?.metodoPagamento||"pix",Rn=ie==="pix"&&Bn;V.current=!0,ve(null),ae(!0),W("processing");try{if(!Rn&&!Me.isMockMode&&An.getCatalogFreshness()!=="live"){const fe=await An.waitForLiveCatalogSync(2e4);if(!g())return;if(!fe.ok)throw new Error("Não foi possível confirmar preços e disponibilidade atuais no servidor. Tente novamente em instantes.");if(fe.changed.includes("products")&&Array.isArray(fe.produtos)&&fe.produtos.length>0){const pn=fe.produtos;if(a.find(yt=>{const ot=String(yt.code||"").trim(),it=String(yt.parentCode||"").trim();return!pn.some(gn=>gn.code===ot||gn.id===ot||it&&(gn.code===it||gn.id===it)||Array.isArray(gn.variants)&&gn.variants.some(ba=>String(ba.code||"").trim()===ot))}))throw new Error("Um ou mais itens do carrinho tiveram a disponibilidade alterada no servidor. Revise o carrinho antes de continuar.");const un=Ue(P,p,pn);if(Math.abs(un.finalTotal-ee.finalTotal)>.009&&te.current!==un.finalTotal){se.current=t,pe({previousTotal:ee.finalTotal,nextTotal:un.finalTotal}),W("idle"),ae(!1),V.current=!1;return}}}const ne=p&&!P&&(!Rn||!!S),C=ne?await It.getPolicy(!0):P;if(!g())return;const H=Le.current;if(v.cart!==H.cart||v.products!==H.products||v.purchasedItems!==H.purchasedItems||v.appliedCoupon!==H.appliedCoupon||v.isVIP!==H.isVIP||v.pricingRevision!==H.pricingRevision||x!==I.current||JSON.stringify(T)!==JSON.stringify(ce.current)){W("idle"),ae(!1),V.current=!1;return}if(ne&&!C)throw new Error("Política de afiliados indisponível.");if(p!==Un.get().affiliateEnabled||z!==Un.get().vipEnabled){W("idle"),ae(!1),V.current=!1;return}const re=Ue(C);if(Math.abs(re.finalTotal-ee.finalTotal)>.009&&te.current!==re.finalTotal){se.current=t,pe({previousTotal:ee.finalTotal,nextTotal:re.finalTotal}),W("idle"),ae(!1),V.current=!1;return}te.current=null;const Xn=t?.parcelas||1;if(re.finalTotal<=0)throw new Error("Esta configuração zera o pedido. Solicite atendimento para concluir a aquisição gratuita.");const vt=ie==="cartao"?pt(re.finalTotal):re.finalTotal,kt=JSON.stringify([T.email,ie,vt,S,C?.revision,re.proportionalCart.map(fe=>fe.code),t?.card?.token]);Ne.current?.fingerprint!==kt&&typeof crypto.randomUUID=="function"&&(Ne.current={fingerprint:kt,key:crypto.randomUUID()});const L=await Ie.createPixPayment({email:T.email,nome:T.nome,cpf:T.cpf.replace(/\D/g,""),valor:vt,valorBase:re.couponBaseTotal,itens:re.proportionalCart,codigoCupom:p?S:null,descontoCupom:re.couponDiscount,affiliatePolicyRevision:C?.revision,metodoPagamento:ie,cotacaoPixSoberana:Rn,parcelas:Xn,card:t?.card,attemptKey:Ne.current?.key,refToken:p?u.getItem(R.refToken):null});if(!g()){c===k.current&&(W("idle"),ae(!1),V.current=!1);return}if(L.sucesso){if(ie==="cartao"&&L.cardPayment!==!0)throw new Error("O gateway não oferece o pagamento integrado. Atualize o gateway antes de continuar.");ue(ie==="cartao"),hn(ie==="cartao"&&t?.card?t.card.amountCents/100:null),ye(ie==="cartao"&&L.cardChallenge||null),pe(null),Lt(re);const fe=L.expiraEm?Date.parse(String(L.expiraEm)):NaN,pn=Number.isFinite(fe)&&fe>Date.now();if(be.current=pn?null:{qrCode:L.qrCode||"",qrCodeBase64:L.qrCodeBase64||""},Ze(!1),ge({qrCode:pn&&L.qrCode||"",qrCodeBase64:pn&&L.qrCodeBase64||"",id:L.idPagamento}),(L.aprovado===!0||L.delivery===void 0&&(L.statusInterno==="Pago"||L.status==="approved"))&&L.delivery!=="pending"&&!L.cardChallenge){ae(!1),V.current=!1,await qe.current(L);return}$.current=L.idPagamento,nn.current=!0,Cn.current=0,Nn.current=0,le.current=oe||null,Ae(null);const rt=L.expiraEm?Date.parse(String(L.expiraEm)):NaN,un=Number.isFinite(rt)?rt:null;Je(L.financial==="approved"&&L.delivery==="pending"?"delivery":null),ze(un),M(3),W("pending_pix"),ae(!1),V.current=!1;try{u.setJSON("skull_pending_payment",{id:L.idPagamento,qrCode:L.qrCode||"",qrCodeBase64:L.qrCodeBase64||"",email:T.email,expiresAt:un,metodoPagamento:ie,cartSignature:oe,timestamp:Date.now()})}catch{}}else{L.revisarCotacaoPix&&An.startSnapshotDeltaRevalidation(!0),Ne.current=null;try{u.removeItem("skull_pending_payment")}catch{}M(1);const fe=L.mensagem||(ie==="cartao"?"Não foi possível preparar o pagamento com cartão.":"Não foi possível gerar o pagamento via PIX.");ve(fe),W("idle"),ae(!1),V.current=!1,zt.reportIncident({tipo:ie==="cartao"?"CHECKOUT_CARTAO_ERRO":"CHECKOUT_PIX_ERRO",mensagem:fe,detalhes:{total:Vn,itensCount:a.length,metodoPagamento:ie}})}}catch(ne){if(!g()){c===k.current&&(W("idle"),ae(!1),V.current=!1);return}M(1);const C=ne instanceof Error&&/Política de afili|Esta configuração|confirmar preços e disponibilidade|disponibilidade alterada/.test(ne.message)?ne.message:t?.metodoPagamento==="cartao"?"Não conseguimos preparar o pagamento com cartão agora. Tente de novo em instantes.":"Não conseguimos gerar o PIX agora. Tente de novo em instantes.";ve(C),W("idle"),ae(!1),V.current=!1,zt.reportIncident({tipo:t?.metodoPagamento==="cartao"?"CHECKOUT_CARTAO_ERRO":"CHECKOUT_PIX_ERRO",mensagem:ne?.message||C,stack:ne?.stack,detalhes:{total:Vn,itensCount:a.length,metodoPagamento:t?.metodoPagamento}})}},[In,ht,Ue,Vn,S,l,a,f,P,he,p,z,Bn]),Zt=n.useCallback(async()=>{he&&(te.current=he.nextTotal,await dn(se.current))},[he,dn]),ea=n.useCallback(()=>{te.current=null,pe(null),M(1)},[]),na=n.useCallback(async t=>{t?.preventDefault(),t?.stopPropagation(),!X.current&&cn()&&(D==="expired"&&($.current=null,be.current=null,Ze(!1),ge(null),ze(null),u.removeItem("skull_pending_payment")),await dn())},[cn,dn,D]),Wn=n.useCallback(async(t,i={})=>{if(!Un.get().affiliateEnabled||!A.current.active||$.current||V.current||X.current)return;const c=f(),g=++I.current,v=()=>c()&&g===I.current&&!$.current&&!V.current,x=qn(t);if(!x){l("Digite um código de cupom.","erro");return}if(!P){i.silent||l("Política de afiliados indisponível. Tente novamente em instantes.","erro");return}if(!zn){i.silent||l("Adicione um produto pago ao carrinho para aplicar o código.","erro");return}if(!r&&!i.allowGuestCatalog){i.silent||l("Faça login para usar cupom de desconto.","erro");return}if(r&&qn(r.codigoAfiliado)===x){l("Cupom desativado para esta compra! Não é permitido utilizar um cupom gerado pelo seu próprio CPF/E-mail, pois viola as políticas de segurança da plataforma.","erro");return}ke("validating");try{if(!Me.isMockMode&&An.getCatalogFreshness()!=="live"){const ee=await An.waitForLiveCatalogSync(2e4);if(!v())return;if(!ee.ok){ke("idle"),i.silent||l("Não foi possível confirmar o catálogo com o servidor agora. Tente novamente em instantes.","erro");return}}const T=a.map(ee=>String(ee.code||"").trim()).filter(Boolean),_=await Ie.validateCoupon(x,r?.email,T);if(!v())return;if(_.sucesso&&_.codigoValido){if(Pn.current=null,r?.email&&(Dn.current=`${x}|${r.email.trim().toLowerCase()}`),je(x),Oe(x),de(_.nomeAfiliado||"Afiliado"),ke("valid"),u.setItem(R.appliedCoupon,x),u.setItem(R.appliedCouponOwner,_.nomeAfiliado||"Afiliado"),_.isCatalogCode&&Array.isArray(_.catalogCodes)&&_.catalogCodes.length>0){const ee={catalogId:String(_.catalogId||""),catalogCode:x,catalogTitle:String(_.catalogTitle||""),creatorName:String(_.nomeAfiliado||"Afiliado"),requiredCodes:_.catalogCodes.map(String).filter(Boolean),catalogRevision:String(_.catalogRevision||"")};Ee(ee),u.setItem(R.appliedCouponCatalog,JSON.stringify(ee))}else Ee(null),u.removeItem(R.appliedCouponCatalog);i.silent||l(`Código de ${_.nomeAfiliado||"afiliado"} aplicado!`,"sucesso")}else ke("invalid"),je(null),de(""),Ee(null),u.removeItem(R.appliedCoupon),u.removeItem(R.appliedCouponOwner),u.removeItem(R.appliedCouponCatalog),(!i.silent||/próprio|auto-indica/i.test(String(_.mensagem||"")))&&l(_.mensagem||"Código inválido ou expirado.","erro")}catch{if(!v())return;ke("invalid"),i.silent||l("Sem conexão para validar cupom.","erro")}},[r,l,zn,P,f,a]),ta=n.useCallback(async()=>{if(!Un.get().affiliateEnabled)return;const t=qn(tn),i=!!(me&&t&&t===me.catalogCode);await Wn(tn,{allowGuestCatalog:i})},[Wn,tn,me]),Tn=n.useCallback(()=>{!A.current.active||$.current||V.current||(I.current+=1,S&&(Pn.current=S),Dn.current=null,je(null),Oe(""),de(""),Ee(null),ke("idle"),u.removeItem(R.appliedCoupon),u.removeItem(R.appliedCouponOwner),u.removeItem(R.appliedCouponCatalog))},[S]);n.useEffect(()=>{if(!p||!me||!P||!zn||a.length===0||$.current||V.current||X.current)return;const t=qn(me.catalogCode);if(!t||Pn.current===t||S===t&&xe==="valid")return;const i=new Set(a.map(v=>String(v.code||"").trim()));if(!(me.codes.length>0&&me.codes.every(v=>i.has(v))))return;const g=`${t}|${oe}|${U}`;et.current!==g&&(et.current=g,Oe(t),Wn(t,{silent:!0,allowGuestCatalog:!0}))},[p,me,P,zn,a,S,xe,oe,U,Wn]),n.useEffect(()=>{if(!p||!r?.email||!S||D!=="idle"||$.current||V.current)return;const t=`${S}|${r.email.trim().toLowerCase()}`;if(Dn.current===t)return;Dn.current=t;const i=f(),c=++I.current,g=a.map(v=>String(v.code||"").trim()).filter(Boolean);Ie.validateCoupon(S,r.email,g).then(v=>{!i()||c!==I.current||(!v.sucesso||!v.codigoValido)&&(Pn.current=S,je(null),de(""),Ee(null),ke("invalid"),u.removeItem(R.appliedCoupon),u.removeItem(R.appliedCouponOwner),u.removeItem(R.appliedCouponCatalog),l(v.mensagem||"Cupom desativado para esta compra! Não é permitido utilizar um cupom gerado pelo seu próprio CPF/E-mail.","erro"))}).catch(()=>{})},[p,r?.email,S,D,a,f,l]),n.useEffect(()=>{const t=()=>{nt(lt()),Zn(xn.getPendingCatalog())};return t(),window.addEventListener("storage",t),()=>window.removeEventListener("storage",t)},[]);const aa=p&&me?{code:me.catalogCode,ownerName:me.creatorName||ln||"Afiliado",status:S===me.catalogCode&&xe==="valid"?"applied":"detected",isApplied:S===me.catalogCode&&xe==="valid",isCatalogNotice:!0,catalogTitle:me.title}:p&&Sn?{code:Sn,ownerName:S===Sn?ln:"",status:S===Sn&&xe==="valid"?"applied":"detected",isApplied:S===Sn&&xe==="valid"}:null;n.useEffect(()=>{a.length===0&&S&&Tn()},[a.length,S,Tn]),n.useEffect(()=>{if(!S||!Q||!Q.requiredCodes.length||Q.catalogCode!==S||$.current||V.current)return;const t=new Set(a.map(c=>String(c.code||"").trim()));Q.requiredCodes.filter(c=>!t.has(c)).length>0&&(Tn(),l(`O código ${S} exige o catálogo completo${Q.creatorName?` de ${Q.creatorName}`:""} e foi desativado porque um item foi removido.`,"erro"))},[a,S,Q,Tn,l]);const ra=n.useCallback(async t=>{if(!Se||Se<=Date.now()){l("Este código PIX não está disponível. Confira o pagamento novamente.","erro");return}const i=String(t||"").trim();if(!i)return;let c=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(i),c=!0)}catch{}if(!c)try{const g=document.createElement("textarea");g.value=i,g.setAttribute("readonly","true"),g.style.position="fixed",g.style.opacity="0",document.body.appendChild(g),g.select(),g.setSelectionRange(0,i.length),c=document.execCommand("copy"),g.remove()}catch{}c?(jt("success"),We(!0),en.current&&clearTimeout(en.current),en.current=setTimeout(()=>We(!1),2e3)):l("Toque no campo do código PIX para selecionar e copiar manualmente.","erro")},[l,Se]),oa=n.useCallback(async t=>{if(t?.preventDefault(),!Y?.id||J.current||!A.current.active||$.current!==Y.id)return;const i=f(),c=Y.id,g=k.current,v=()=>i()&&g===k.current&&$.current===c;J.current=!0,Re(!0);try{const x=await Ie.simulatePixPaymentTest(Y.id);if(!v())return;x.sucesso?En():l(x.mensagem||"Erro na simulação.","erro")}catch{v()&&l("Erro ao processar.","erro")}finally{i()&&g===k.current&&(J.current=!1,Re(!1))}},[Y,l,En,f]),Ln=n.useCallback(async(t=!1)=>{const i=Y?.id;if(!i||J.current||!_n.current||!A.current.active||$.current!==i||i.startsWith("TEST-PIX-")||i.startsWith("MOCK-CARD-"))return!0;const c=f(),g=k.current,v=()=>c()&&_n.current&&g===k.current&&$.current===i;J.current=!0,t||Re(!0);try{const x=await Ie.verifyPixPayment(i,{modo:t?"auto":"ativo"});if(!v())return!0;if(!x?.sucesso)throw new Error(x?.mensagem||"Não foi possível consultar o pagamento.");const T=x.financial==="approved"||x.aprovado===!0||x.finalizado===!0;if(Ze(T),Je(x.financial==="approved"&&x.delivery==="pending"?"delivery":["disputed","partial_refund"].includes(x.financial)&&x.delivery!=="available"?"review":null),x.aprovado===!0)await qe.current(x);else if(x.finalizado)$.current=x.statusInterno==="Expirado"?i:null,Ne.current=null,be.current=null,x.statusInterno==="Expirado"?u.setJSON("skull_pending_payment",{id:i,email:r?.email,expiresAt:Date.now()-1}):u.removeItem("skull_pending_payment"),ge(_=>_?{..._,qrCode:"",qrCodeBase64:""}:null),W(x.statusInterno==="Devolvido"?"reversed":x.statusInterno==="Recusado"?"rejected":"expired");else{const _=x.expiraEm?Date.parse(String(x.expiraEm)):NaN;if(Number.isFinite(_)&&(ze(_),_>Date.now()&&be.current&&!T)){const ee=be.current;be.current=null,ge({id:i,...ee})}T&&ge(ee=>ee?{...ee,qrCode:"",qrCodeBase64:""}:null),t||Ae("Ainda aguardando a confirmação. Sua coleção será atualizada após o processamento.")}return!0}catch(x){return console.error("Falha ao carregar o pagamento registrado.",x),v()&&Ae("Não foi possível consultar agora. Tente novamente em instantes."),!1}finally{c()&&g===k.current&&(J.current=!1,Re(!1))}},[Y?.id,f,r?.email]),ia=n.useCallback(async t=>{t?.preventDefault(),await Ln(!1)},[Ln]);n.useEffect(()=>{if(!j||!r?.email||!Y?.id||!["pending_pix","expired"].includes(D)||sn)return;let t=!1,i=!1,c=0,g;const v=async()=>{if(t||i||document.visibilityState==="hidden"||navigator.onLine===!1)return;i=!0;const T=await Ln(!0);i=!1,c=T?0:c+1,!t&&D==="pending_pix"&&(g=setTimeout(v,c?Math.min(6e4,1e4*2**c):1e4))},x=()=>{clearTimeout(g),v()};return document.addEventListener("visibilitychange",x),window.addEventListener("online",x),v(),()=>{t=!0,clearTimeout(g),document.removeEventListener("visibilitychange",x),window.removeEventListener("online",x)}},[j,r?.email,Y?.id,D,sn,Ln]);const sa=n.useCallback(()=>{h(),k.current+=1,X.current=!1,E.current+=1,$.current=null,nn.current=!1,Cn.current=0,le.current=null,J.current=!1,Re(!1),Ae(null),pe(null),te.current=null,V.current=!1,W("idle"),ae(!1),ze(null),M(1),ue(!1),ye(null),ge(null),ve(null),V.current=!1;try{u.removeItem("skull_pending_payment")}catch{}},[h]),bt=n.useCallback(async t=>{if(!S)return!0;const i=f(),c=I.current,g=k.current,v=()=>i()&&c===I.current&&g===k.current;W("processing");try{const x=a.map(_=>String(_.code||"").trim()).filter(Boolean),T=await Ie.validateCoupon(S,t||void 0,x);return v()?!T.sucesso||!T.codigoValido?(je(null),de(""),Ee(null),u.removeItem(R.appliedCoupon),u.removeItem(R.appliedCouponOwner),u.removeItem(R.appliedCouponCatalog),l(T.mensagem||"Cupom desativado para esta compra! Não é permitido utilizar um cupom gerado pelo seu próprio CPF/E-mail, pois viola as políticas de segurança da plataforma.","erro"),W("idle"),!1):(W("idle"),!0):!1}catch{return v()&&(l("Falha de conexão. Verifique a internet.","erro"),W("idle")),!1}},[S,l,f,a]),mn=n.useCallback(async t=>{if(!A.current.active||X.current||V.current||$.current||J.current)return;X.current=!0;const i=++E.current,c=f(),g=k.current,v=Le.current.revision,x=I.current,T=ce.current;try{if(!In(T))return;const ie=(t?.metodoPagamento||"pix")==="pix"&&Bn||(!S||xe==="valid")||await bt(T.email);if(!c()||g!==k.current)return;if(!ie||v!==Le.current.revision||x!==I.current||JSON.stringify(T)!==JSON.stringify(ce.current)){W("idle");return}ue(t?.metodoPagamento==="cartao"),ye(null),ve(null),await dn(t)}finally{c()&&i===E.current&&(X.current=!1)}},[In,bt,dn,f,Bn,S,xe]),la=n.useCallback(async()=>{if(!r){w?.();return}cn()&&await mn()},[r,w,cn,mn]),ca=n.useCallback(async t=>{if(!cn()){se.current=t;return}await mn(t)},[cn,mn]),at=n.useCallback(()=>{_e||(h(),Qe(null),Be(null),Pe(null),Fe(!1))},[_e,h]),da=n.useCallback(t=>{Mn(Nt(t)),kn&&Qe(null),Ye&&Pe(null)},[kn,Ye]),ma=n.useCallback(t=>{Ve(Pt(t,$e)),yn&&Be(null),Ye&&Pe(null)},[$e,yn,Ye]),pa=n.useCallback(t=>{vn(t),Ve(i=>Pt(i,t)),Be(null),Pe(null)},[]),ua=n.useCallback(async()=>{if(!A.current.active||K.current)return;if(!r){at(),w?.();return}if(!Ct(rn)){Qe("Informe um CPF válido para continuar.");return}if(!Ea(He,$e)){Be("Informe um WhatsApp válido para continuar.");return}h();const t=f(),i=Le.current.revision;K.current=!0,on(!0),Qe(null),Be(null),Pe(null);try{const c=await Ma.completeCheckoutProfile(r,{cpf:rn,whatsapp:He,ddi:$e});if(!t())return;if(!c?.sucesso||!c.cpf||!c.telefone){Pe(c?.mensagem||"Não foi possível concluir seu cadastro. Tente novamente.");return}const g={...ce.current,cpf:c.cpf};if(ce.current=g,bn(g),F?.({cpf:c.cpf,telefone:c.telefone}),!t())return;Fe(!1);const v=i===Le.current.revision;l(v?"Cadastro concluído com segurança. Continuando sua compra...":"Cadastro concluído com segurança. Revise seu carrinho para continuar.","sucesso"),v&&await mn(se.current)}catch{if(!t())return;Pe("Não foi possível concluir seu cadastro. Verifique sua conexão e tente novamente.")}finally{t()&&(K.current=!1,on(!1))}},[r,rn,He,$e,at,w,F,l,mn,f,h]),ga=n.useCallback(()=>{$.current||V.current||X.current||(h(),y===3&&(D!=="idle"&&(W("idle"),ae(!1)),ve(null),M(1)))},[y,D,h]),xa=n.useCallback(()=>{ve(null)},[]),fa=n.useCallback(t=>o(a.filter(i=>i.code!==t)),[a,o]),ha=n.useCallback(t=>{const i=t.map(c=>c.code);o(a.filter(c=>!i.includes(c.code)))},[a,o]);return{checkoutStep:y,status:D,isSubmitting:Te,isProfileCompletionOpen:Jn,profileCpf:rn,profileWhatsappDdi:$e,profileWhatsapp:He,profileCpfError:kn,profileWhatsappError:yn,profileCompletionError:Ye,isCompletingProfile:_e,pixData:Y,pixExpiresAt:Se,pixCountdown:wn,isVerifying:Hn,paymentCheckFeedback:Qn,pixError:Yn,clearPixError:xa,pixCopied:jn,paymentProcessing:Ge,pixTestMode:Ya,cardAvailable:B,isCardPayment:Ce,cardChargeTotal:fn,cardChallenge:Ke,cardPublicKey:Kn,couponInput:tn,setCouponInput:Oe,couponStatus:xe,setCouponStatus:ke,couponOwnerName:ln,appliedCoupon:S,couponDiscountRate:Yt,affiliateReferral:aa,itemsToRender:Xt,proportionalCart:Ut,totalOriginal:Kt,totalDiscount:Gt,vipDiscount:Jt,couponBaseTotal:Ht,couponDiscount:Qt,couponEligible:p&&zn,finalTotal:Vn,policyChange:he,handleConfirmPolicyChange:Zt,handleCancelPolicyChange:ea,handlePaymentSuccess:En,handleGeneratePix:na,handleApplyCoupon:ta,handleRemoveCoupon:Tn,handleCopyPixCode:ra,handleSimulatePixPayment:oa,handleCheckPaymentStatus:ia,handleCancelPix:sa,handleStartCheckout:la,handlePayWithPix:ca,handleBackStep:ga,handleProfileCpfChange:da,handleProfileWhatsappChange:ma,handleProfileWhatsappDdiChange:pa,handleCompleteProfile:ua,handleCloseProfileCompletion:at,removeItem:fa,removeGroup:ha,validateForm:In}}const tr=({id:a,amount:o,publicKey:s="",disabled:r=!1,defaultHolderName:b="",defaultEmail:d="",defaultDocument:F="",onToken:w,onReadyChange:l})=>{const N=Me.isMockMode,j=n.useRef(w);j.current=w;const P=n.useRef(null),p=n.useRef({number:N,expiry:N,cvv:N}),[z,U]=n.useState(""),[A,f]=n.useState(""),[I,k]=n.useState(0),[X,E]=n.useState(()=>typeof document<"u"&&document.documentElement.classList.contains("dark")?"dark":"light"),[K,G]=n.useState(!N),[O,h]=n.useState({}),J=String(F||"").replace(/\D/g,"").slice(0,14),[$,le]=n.useState(J);n.useEffect(()=>{if(typeof document>"u"||typeof MutationObserver>"u")return;const y=new MutationObserver(()=>{E(document.documentElement.classList.contains("dark")?"dark":"light")});return y.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),()=>y.disconnect()},[]),n.useEffect(()=>{le(J)},[J]),n.useEffect(()=>{let y=!0,M;if(U(""),f(""),h({}),p.current={number:N,expiry:N,cvv:N},G(!N),l(N),!N){const B=q=>{y&&(G(!1),U(q),console.error("[Cartão] Campos seguros indisponíveis."))};Ie.mountInlineCardForm({id:a,amount:o,publicKey:s,onToken:q=>y?j.current(q):void 0,onReady:()=>{y&&(G(!1),l(!0))},onError:B,onValidationError:q=>{y&&f(q)},onCardStateChange:q=>{y&&h(Ce=>({...Ce,...q}))},onFieldsValidityChange:q=>{y&&(p.current=q,q.number&&q.expiry&&q.cvv&&f(""))}}).then(q=>{y?M=q:q()}).catch(q=>B(q instanceof Error?q.message:"Não foi possível preparar o cartão."))}return()=>{y=!1,M?.(),l(!1)}},[a,o,s,N,I,X,l]),n.useEffect(()=>{const y=P.current;if(!y)return;const M=B=>{const q=ye=>y.querySelector(`#${a}-${ye}`)?.value?.trim()||"",Ce=q("document").replace(/\D/g,""),ue=q("document-type")||"CPF",fn=q("holder"),hn=q("email");if(!N){if(!p.current.number){B.preventDefault(),f("Informe um número de cartão válido.");return}if(!p.current.expiry){B.preventDefault(),f("Informe uma data de validade válida (MM/AA).");return}if(!p.current.cvv){B.preventDefault(),f("Informe o código de segurança (CVV) do cartão.");return}}if(fn.length<3){B.preventDefault(),f("Informe o nome completo impresso no cartão.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(hn)){B.preventDefault(),f("Informe um e-mail válido do titular do cartão.");return}const Ke=ue==="CNPJ"?14:11;if(Ce.length!==Ke){B.preventDefault(),f(ue==="CNPJ"?"Informe um CNPJ válido com 14 números.":"Informe um CPF válido com 11 números.");return}if(!N&&o<.5){B.preventDefault(),f("O valor mínimo para pagamento no cartão não foi atingido. Use Pix para concluir este pedido.");return}f("")};return y.addEventListener("skull:card-validate",M),()=>y.removeEventListener("skull:card-validate",M)},[a,N,o]);const oe=At(o),he=O.paymentMethodName||(N?"Visa":""),pe=(y,M,B="text",q="")=>e.jsxs("div",{className:"yp-form-group",children:[e.jsx("label",{className:"yp-label",htmlFor:`${a}-${y}`,children:M}),e.jsx("input",{id:`${a}-${y}`,className:"yp-input",type:B,defaultValue:q,autoComplete:"off",onInput:()=>{A&&f("")},required:!0})]}),se=(y,M)=>e.jsxs("div",{className:"yp-form-group",children:[e.jsx("label",{className:"yp-label",htmlFor:`${a}-${y}`,children:M}),e.jsxs("select",{id:`${a}-${y}`,className:"yp-input",onChange:()=>{A&&f("")},required:!0,children:[y==="installments"&&oe.map(B=>e.jsx("option",{value:B.installments,children:B.label},B.installments)),N&&y==="issuer"&&e.jsx("option",{value:"mock",children:"Banco de teste"}),N&&y==="document-type"&&e.jsx("option",{value:"CPF",children:"CPF"})]})]}),te=(y,M,B)=>e.jsxs("div",{className:"yp-form-group",children:[e.jsx("span",{id:`${a}-${y}-label`,className:"yp-label",children:M}),e.jsx("div",{id:`${a}-${y}`,className:"yp-input yp-secure-field",role:"group","aria-labelledby":`${a}-${y}-label`,children:N?B:null})]});return e.jsxs("form",{ref:P,id:a,className:"yp-card-section","aria-label":"Formulário de cartão de crédito",onSubmit:N?y=>{if(y.preventDefault(),r)return;const M=y.currentTarget,B=q=>M.querySelector(`#${a}-${q}`)?.value||"";j.current({amountCents:Math.round(o*100),token:"MOCK-CARD-TOKEN",paymentMethodId:"visa",issuerId:"mock",installments:Number(B("installments")||1),email:B("email"),identificationType:"CPF",identificationNumber:B("document").replace(/\D/g,"")})}:void 0,children:[he&&e.jsx("div",{className:"yp-card-brand-row",children:e.jsxs("span",{className:"yp-mp-brand-pill","data-brand":O.paymentMethodId||"card",children:[O.paymentMethodThumbnail?e.jsx("img",{src:O.paymentMethodThumbnail,alt:"",width:20,height:14}):null,e.jsx("span",{children:he.toUpperCase()})]})}),N&&e.jsx("p",{className:"ml-stage-copy",children:"Simulação local: cartão fictício. Não informe dados reais."}),!N&&K&&!z&&e.jsx("p",{className:"ml-stage-copy",role:"status","aria-live":"polite",children:"Carregando campos seguros…"}),e.jsxs("fieldset",{className:"yp-card-inputs",disabled:r,children:[te("number","Número do cartão","4111 •••• •••• 1111"),pe("holder","Nome no cartão","text",b),e.jsxs("div",{className:"yp-form-row",children:[te("expiry","Validade","12/30"),te("cvv","CVV","•••")]}),pe("email","E-mail do titular","email",d),e.jsxs("div",{className:"yp-form-row",children:[se("document-type","Tipo de documento"),e.jsxs("div",{className:"yp-form-group",children:[e.jsx("label",{className:"yp-label",htmlFor:`${a}-document`,children:"CPF ou CNPJ do titular"}),e.jsx("input",{id:`${a}-document`,className:"yp-input",type:"text",inputMode:"numeric",maxLength:14,value:$,placeholder:"Somente números",autoComplete:"off",onChange:y=>{le(y.target.value.replace(/\D/g,"").slice(0,14)),A&&f("")},required:!0})]})]}),se("issuer","Banco emissor"),se("installments","Parcelamento")]}),z&&e.jsxs("div",{className:"ml-warning",role:"alert",children:[e.jsx("span",{children:z}),e.jsx("button",{type:"button",className:"ml-link-button",onClick:()=>k(y=>y+1),children:"Tentar novamente"})]}),!z&&A&&e.jsx("div",{className:"ml-warning",role:"alert",children:e.jsx("span",{children:A})})]})},ar=({challenge:a})=>{const o=n.useRef(null),s="skull-card-authentication",r=/^https:\/\/(?:[a-z0-9-]+\.)+[a-z]{2,63}(?::443)?\//i.test(a.url)&&!/\.(?:local|localhost|internal)(?::443)?\//i.test(a.url)&&/^[A-Za-z0-9_+=/-]{16,16000}$/.test(a.creq);return n.useEffect(()=>{r&&o.current?.submit()},[a.url,a.creq,r]),r?e.jsxs("section",{"aria-label":"Autenticação do banco",children:[e.jsx("p",{className:"ml-stage-copy",children:"Confirme o pagamento com seu banco abaixo."}),e.jsx("iframe",{name:s,title:"Autenticação segura do cartão",className:"yp-bank-challenge",sandbox:"allow-forms allow-scripts allow-same-origin"}),e.jsx("form",{ref:o,action:a.url,method:"post",target:s,hidden:!0,children:e.jsx("input",{type:"hidden",name:"creq",value:a.creq})})]}):e.jsx("div",{className:"ml-warning",role:"alert",children:"Não foi possível abrir a autenticação do banco. Aguarde a confirmação antes de tentar novamente."})},rr=({summary:a,cart:o,itemsToRender:s,appliedCoupon:r,couponStatus:b,couponInput:d,couponOwnerName:F,couponDiscountRate:w,couponDiscount:l,couponEligible:N,affiliateReferral:j,removeItem:P,removeGroup:p,handleApplyCoupon:z,handleRemoveCoupon:U,setCouponInput:A,setCouponStatus:f})=>{const I=Mt();return e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"ml-card ml-cart-products","aria-labelledby":"cart-products-title",children:[e.jsxs("div",{className:"ml-card__header",children:[e.jsxs("h2",{id:"cart-products-title",className:"ml-card__title",children:[e.jsx(m,{className:"fas fa-shopping-bag",style:{color:"var(--ml-trust-green)",fontSize:13}}),"Produtos selecionados"]}),e.jsxs("span",{className:"ml-card__count",children:[o.length," ",o.length===1?"item":"itens"]})]}),e.jsx("div",{className:"ml-cart-products-list",role:"list","aria-label":"Produtos do carrinho",children:s.map((k,X)=>e.jsx("div",{role:"listitem",children:e.jsx($t,{entry:k,removeItem:P,removeGroup:p,coupon:r?{code:r,rate:w}:null})},k.type==="group"?`g-${k.data?.id||k.data?.name||X}`:`i-${k.data?.code||k.data?.id||X}`))})]}),N&&e.jsxs("section",{className:"ml-card ml-cart-coupon","aria-labelledby":"coupon-title",children:[e.jsxs("div",{className:"ml-card__header",children:[e.jsxs("h2",{id:"coupon-title",className:"ml-card__title",children:[e.jsx(m,{className:"fas fa-shield-alt",style:{color:"var(--sk-ds-accent)",fontSize:13}}),"Cupom de desconto"]}),r&&e.jsxs("span",{className:"ml-badge ml-badge--green",children:[e.jsx(m,{className:"fas fa-check",style:{fontSize:9}}),"Aplicado"]})]}),e.jsxs("div",{className:"ml-coupon",children:[j&&e.jsxs("div",{className:`ml-affiliate-referral ml-affiliate-referral--${j.status}`,children:[e.jsx("div",{className:"ml-affiliate-referral__icon",children:e.jsx(m,{className:j.isApplied?"fas fa-check":"fas fa-handshake"})}),e.jsxs("div",{className:"ml-affiliate-referral__body",children:[e.jsx("strong",{children:j.isApplied?String(j.ownerName||"Seu afiliado")+" garantiu seu desconto":j.isCatalogNotice?`Catálogo de ${j.ownerName||"Afiliado"}${j.catalogTitle?` — ${j.catalogTitle}`:""}`:"Cupom de Afiliado Disponível"}),e.jsx("p",{children:j.isCatalogNotice?j.isApplied?e.jsxs(e.Fragment,{children:["Código ",e.jsx("span",{className:"font-mono font-bold",children:j.code})," aplicado automaticamente com todos os itens do catálogo. Mantenha todos os itens no carrinho para preservar o desconto."]}):e.jsxs(e.Fragment,{children:["Código ",e.jsx("span",{className:"font-mono font-bold",children:j.code})," pronto para este catálogo. Mantenha todos os itens no carrinho e clique em Aplicar para ativar o desconto."]}):e.jsxs(e.Fragment,{children:["Você chegou por indicação. O desconto e o registro da comissão só valem se",e.jsx("strong",{children:" você mesmo digitar"})," o cupom no campo abaixo e clicar em aplicar (não aplicamos o código sozinhos — isso protege o histórico do afiliado e o seu). Código: ",e.jsx("span",{className:"font-mono font-bold",children:j.code})]})})]}),j.isApplied?e.jsx("span",{className:"ml-affiliate-referral__badge",children:"Ativado"}):e.jsx("button",{type:"button",onClick:()=>{A(j.code),f("idle")},className:"ml-button ml-button--secondary ml-affiliate-referral__button",children:"Preencher código"})]}),r&&b==="valid"?e.jsxs("div",{className:"ml-coupon__applied",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"ml-option-title",style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(m,{className:"fas fa-tag",style:{color:"var(--ml-trust-green)",fontSize:11}}),r,F&&e.jsxs("span",{style:{fontSize:11,color:"var(--ml-muted)",fontWeight:400},children:["— de ",F]})]}),e.jsxs("div",{className:"ml-option-desc",children:["Economia de ",e.jsxs("strong",{style:{color:"var(--ml-trust-green)"},children:[Z(l),I?` (${I.buyerDiscountPct}%)`:""]})," aplicada"]})]}),e.jsx("button",{type:"button",onClick:U,className:"ml-link-button",children:"Remover"})]}):e.jsxs("div",{children:[e.jsxs("div",{className:"ml-coupon__form",children:[e.jsx("input",{id:"coupon-input",type:"text",placeholder:"Insira seu código",value:d,autoComplete:"off",onFocus:k=>k.target.select(),onChange:k=>{A(k.target.value.toUpperCase()),b!=="idle"&&f("idle")},onKeyDown:k=>k.key==="Enter"&&z()}),e.jsx("button",{type:"button",onClick:z,disabled:!I||b==="validating"||!d.trim(),className:"ml-button ml-button--secondary",children:b==="validating"?e.jsx(m,{className:"fas fa-spinner fa-spin"}):"Aplicar"})]}),b==="invalid"&&e.jsxs("p",{className:"ml-warning",style:{marginTop:10},children:[e.jsx(m,{className:"fas fa-times-circle"}),"Código inválido ou expirado. Verifique e tente novamente."]})]})]})]}),a]})},or=({isCheckoutLocked:a,isSubmitting:o,handlePayWithPix:s,selectedMethod:r,onMethodChange:b,cardFormId:d,onCardReadyChange:F,finalTotal:w=119.9,itemCount:l=1,totalSaved:N=0,hasVipDiscount:j=!1,pixError:P=null,onClearError:p,cardAvailable:z=!1,cardPublicKey:U,payerName:A,payerEmail:f,payerDocument:I})=>{const k=h=>{p?.(),b(h)},X=qt(),E=pt(w,X),K=At(E),G=K.length>0?K[K.length-1]:null,O=r==="cartao"?E:w;return e.jsxs("div",{className:"ml-payment-selection",children:[e.jsxs("div",{className:"ml-payment-order-bar","aria-label":"Resumo do valor",children:[e.jsxs("div",{className:"ml-payment-order-bar__info",children:[e.jsxs("span",{children:[l," ",l===1?"item":"itens"," · ",r==="cartao"?"Total no cartão":"Total no Pix"]}),N>0&&e.jsxs("small",{className:j?"ml-payment-order-bar__save is-vip":"ml-payment-order-bar__save",children:["Economia de ",Z(N)]})]}),e.jsx("strong",{children:Z(O)})]}),e.jsxs("div",{className:"yp-method-tabs",role:"radiogroup","aria-label":"Forma de pagamento",children:[e.jsxs("div",{className:`yp-method-option ${r==="cartao"?"is-selected":""}`,onClick:h=>{z&&!h.target?.closest(".yp-card-section")&&k("cartao")},children:[e.jsxs("div",{className:"yp-method-option__header",role:"radio","aria-checked":r==="cartao","aria-disabled":!z,tabIndex:z?0:-1,onClick:()=>{z&&k("cartao")},onKeyDown:h=>{z&&h.target===h.currentTarget&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),k("cartao"))},children:[e.jsxs("div",{className:"yp-method-option__left",children:[e.jsx("div",{className:"yp-method-option__radio"}),e.jsxs("div",{children:[e.jsxs("strong",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(m,{className:"fas fa-credit-card",style:{color:De("--sk-palette-cyan-38bdf8")}}),"Cartão de crédito"]}),e.jsx("div",{className:"yp-method-sub",children:z?G&&G.installments>1?e.jsxs(e.Fragment,{children:[Z(E)," · Em até ",G.installments,"x de ",Z(G.installmentValue)," sem juros"]}):e.jsxs(e.Fragment,{children:[Z(E)," · 1x sem juros no cartão"]}):e.jsx("span",{children:"Indisponível"})})]})]}),z?e.jsx("span",{className:"yp-badge-instant",style:{background:"color-mix(in srgb, var(--sk-palette-cyan-38bdf8) 12%, transparent)",color:De("--sk-palette-cyan-38bdf8"),borderColor:"color-mix(in srgb, var(--sk-palette-cyan-38bdf8) 25%, transparent)"},children:G&&G.installments>1?`Até ${G.installments}x s/ juros`:"1x s/ juros"}):e.jsx("span",{className:"yp-method-sub",children:"Indisponível"})]}),z&&r==="cartao"&&e.jsx("div",{style:{marginTop:12},children:e.jsx(tr,{id:d,amount:E,publicKey:U,disabled:o,onReadyChange:F,onToken:h=>s({metodoPagamento:"cartao",parcelas:h.installments,card:h}),defaultHolderName:A,defaultEmail:f,defaultDocument:I})}),!z&&e.jsx("div",{style:{marginTop:12,opacity:.65},children:e.jsx("p",{className:"ml-stage-copy",children:"Cartão indisponível no momento. Tente novamente mais tarde."})})]}),e.jsxs("div",{className:`yp-method-option ${r==="pix"?"is-selected":""}`,onClick:()=>k("pix"),children:[e.jsxs("div",{className:"yp-method-option__header",role:"radio","aria-checked":r==="pix",onClick:()=>k("pix"),onKeyDown:h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),k("pix"))},tabIndex:0,children:[e.jsxs("div",{className:"yp-method-option__left",children:[e.jsx("div",{className:"yp-method-option__radio"}),e.jsxs("div",{children:[e.jsxs("strong",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(m,{className:"fab fa-pix",style:{color:De("--sk-palette-teal-10b981")}}),"Pix"]}),e.jsxs("div",{className:"yp-method-sub",children:[e.jsx("strong",{style:{color:De("--sk-palette-teal-10b981")},children:Z(w)})," à vista • Liberação imediata"]})]})]}),e.jsx("span",{className:"yp-badge-instant",children:"Melhor valor"})]}),r==="pix"&&e.jsx("div",{style:{marginTop:10},children:e.jsx("p",{className:"ml-stage-copy",style:{margin:0},children:"A confirmação do Pix é instantânea. Pague pelo app do seu banco com o QR Code ou código gerado."})})]})]}),P&&e.jsxs("div",{className:"ml-warning",role:"alert",style:{marginBottom:14},children:[e.jsx(m,{className:"fas fa-exclamation-circle",style:{marginTop:2,flexShrink:0}}),e.jsx("span",{children:P})]}),a&&e.jsxs("div",{className:"ml-warning",children:[e.jsx(m,{className:"fas fa-tools"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Checkout temporariamente bloqueado."}),e.jsx("br",{}),"Estamos realizando manutenção no sistema de pagamentos. Tente novamente em breve."]})]})]})},ir=({status:a,isSubmitting:o,isVerifying:s,isPixTestMode:r,instantAccessText:b,pixData:d,pixCountdown:F,pixError:w,pixCopied:l,isCardPayment:N,cardChallenge:j,paymentProcessing:P,paymentCheckFeedback:p,handleGeneratePix:z,handleCopyPixCode:U,handleSimulatePixPayment:A,handleCheckPaymentStatus:f,handleCancelPix:I})=>{if(a==="reversed"||P)return e.jsxs("section",{className:"ml-card",role:"status",children:[e.jsx("div",{className:"ml-card__header",children:e.jsx("h2",{className:"ml-card__title",children:a==="reversed"?"Pagamento revertido":P==="delivery"?"Pagamento confirmado. Preparando sua entrega.":"Pagamento em análise"})}),a==="reversed"&&e.jsx("button",{type:"button",className:"ml-link-button",onClick:I,children:"Voltar ao carrinho"})]});if(N&&a!=="approved")return e.jsxs("section",{className:"ml-card","aria-label":"Pagamento com cartão",children:[e.jsx("div",{className:"ml-card__header",children:e.jsx("h2",{className:"ml-card__title",children:a==="expired"?"Pagamento expirado":a==="rejected"?"Cartão recusado":"Confirmando pagamento com cartão"})}),e.jsxs("div",{className:"ml-card__body sk-stack",children:[a!=="expired"&&e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"ml-stage-copy",children:a==="rejected"?"O banco recusou esta tentativa. Confira os dados ou escolha outro meio de pagamento.":"Conclua a verificação do banco abaixo. Assim que o Mercado Pago confirmar, o acesso será liberado em Minha Coleção e por e-mail."}),j&&a==="pending_pix"&&e.jsx(ar,{challenge:j}),(r||!!d?.id?.startsWith("MOCK-CARD-"))&&e.jsxs("button",{type:"button",onClick:A,disabled:s,className:"ml-button ml-button--secondary",style:{marginTop:8},children:[s?e.jsx(m,{className:"fas fa-spinner fa-spin"}):e.jsx(m,{className:"fas fa-bolt"}),"Simular aprovação do cartão"]}),!r&&!d?.id?.startsWith("MOCK-CARD-")&&a==="pending_pix"&&f&&e.jsxs("button",{type:"button",onClick:f,disabled:s,className:"ml-button ml-button--secondary",style:{marginTop:8},children:[s?e.jsx(m,{className:"fas fa-spinner fa-spin"}):e.jsx(m,{className:"fas fa-check-circle"}),e.jsx("span",{children:s?"Verificando…":"Já concluí — verificar liberação"})]}),p&&e.jsx("p",{className:"ml-stage-copy",role:"status","aria-live":"polite",style:{marginTop:6},children:p})]}),a==="expired"||a==="rejected"?e.jsx("button",{type:"button",className:"ml-link-button",onClick:I,children:"Voltar às formas de pagamento"}):e.jsx("p",{className:"ml-stage-copy",children:"Você pode fechar esta tela; a confirmação continua no Mercado Pago."})]})]});const k=r&&/^(TEST-PIX-|MOCK-PIX-)/.test(d?.id||""),X=!!(d?.qrCodeBase64&&!k),E=!!d?.qrCode;return a==="expired"?e.jsxs("section",{className:"ml-card animate-slide-up","aria-labelledby":"pix-expired-title",children:[e.jsx("div",{className:"ml-card__header",children:e.jsxs("h2",{id:"pix-expired-title",className:"ml-card__title",children:[e.jsx(m,{className:"fas fa-clock",style:{color:De("--sk-palette-orange-f59e0b"),fontSize:13}}),"Este código PIX venceu"]})}),e.jsxs("div",{className:"ml-pix-pending",children:[e.jsxs("div",{className:"ml-warning",style:{marginBottom:14,textAlign:"left"},children:[e.jsx(m,{className:"fas fa-clock",style:{marginTop:2,flexShrink:0},"aria-hidden":!0}),e.jsx("span",{children:"O prazo deste código acabou. Se você já pagou, confira o pedido e o extrato antes de gerar outro código."})]}),e.jsxs("div",{className:"ml-pix-expired-actions",children:[f&&e.jsx("button",{type:"button",className:"ml-button ml-button--secondary",onClick:f,disabled:s,children:s?"Verificando…":"Já paguei — verificar liberação"}),e.jsxs("button",{type:"button",className:"ml-button ml-button--primary",onClick:z,disabled:o,children:[e.jsx(m,{className:"fas fa-rotate-right","aria-hidden":!0}),e.jsx("span",{children:o?"Gerando…":"Gerar novo código PIX"})]}),e.jsx("button",{type:"button",className:"ml-button ml-button--secondary",onClick:I,children:e.jsx("span",{children:"Voltar ao carrinho"})})]})]})]}):a==="pending_pix"?e.jsxs("section",{className:"ml-card animate-slide-up","aria-labelledby":"pix-pending-title",children:[e.jsxs("div",{className:"ml-card__header",children:[e.jsx("h2",{id:"pix-pending-title",className:"ml-card__title",children:E?"PIX pronto para pagar":"Preparando o pagamento Pix"}),F&&e.jsx("span",{className:"ml-badge ml-badge--orange",children:F==="Expirado"?"Expirado":"Expira em "+String(F)})]}),e.jsxs("div",{className:"ml-pix-pending",children:[E&&e.jsxs("ol",{className:"ml-pix-steps","aria-label":"Como pagar com PIX",children:[e.jsxs("li",{children:[e.jsx("span",{children:"1"}),"Abra seu banco"]}),e.jsxs("li",{children:[e.jsx("span",{children:"2"}),"Escaneie ou copie"]}),e.jsxs("li",{children:[e.jsx("span",{children:"3"}),"Liberação automática"]})]}),(X||k&&E)&&e.jsx("div",{className:"ml-pix-qr",children:X?e.jsx("img",{decoding:"async",src:`data:image/png;base64,${d?.qrCodeBase64}`,alt:"QR Code Pix"}):e.jsx(Dt,{value:d?.qrCode||""})}),E&&e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"ml-page-subtitle ml-page-subtitle--center",children:"Ou use o código copia-e-cola:"}),e.jsxs("div",{className:"ml-copy-row ml-copy-row--centered",children:[e.jsx("input",{type:"text",readOnly:!0,value:d?.qrCode||"","aria-label":"Código Pix copia e cola",onClick:K=>K.target.select(),onFocus:K=>K.target.select()}),e.jsx("button",{type:"button",onClick:()=>U(d?.qrCode||""),className:"ml-button ml-button--green ml-copy-row__btn ml-copy-row__btn--centered",style:l?{opacity:.9}:void 0,children:l?e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-check"}),e.jsx("span",{children:"Código copiado!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"far fa-copy"}),e.jsx("span",{children:"Copiar código PIX"})]})})]})]}),e.jsxs("div",{className:"ml-digital-note ml-digital-note--centered",role:"status","aria-live":"polite",children:[e.jsx("span",{className:"ml-digital-note__spin","aria-hidden":"true",children:e.jsx(m,{className:s?"fas fa-spinner fa-spin":"fas fa-bolt"})}),e.jsx("span",{className:"ml-digital-note__text",children:r?"Modo teste ativo. Nenhum link real será liberado.":E?"Você pode fechar a loja após pagar. Assim que o acesso estiver liberado, enviaremos um e-mail e o produto aparecerá em Minha Coleção.":"Preparando o código Pix no Mercado Pago."})]}),r&&e.jsxs("button",{type:"button",onClick:A,disabled:s,className:"ml-button ml-button--secondary",style:{margin:"14px auto 0",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,width:"auto",minWidth:220},children:[s?e.jsx(m,{className:"fas fa-spinner fa-spin"}):e.jsx(m,{className:"fas fa-bolt"}),"Simular pagamento teste"]}),!k&&!!d?.id&&f&&e.jsxs("button",{type:"button",onClick:f,disabled:s,className:"ml-button ml-button--secondary",style:{margin:"14px auto 0",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,width:"auto",minWidth:220},children:[s?e.jsx(m,{className:"fas fa-spinner fa-spin"}):e.jsx(m,{className:"fas fa-check-circle"}),e.jsx("span",{children:s?"Verificando…":"Já paguei — verificar liberação"})]}),p&&e.jsx("p",{className:"ml-page-subtitle ml-page-subtitle--center",role:"status","aria-live":"polite",style:{marginTop:10},children:p}),e.jsxs("div",{style:{marginTop:16,textAlign:"center",display:"grid",gap:6,justifyItems:"center"},children:[e.jsx("button",{type:"button",onClick:I,className:"ml-link-button",children:"Trocar forma de pagamento ou editar carrinho"}),e.jsx("p",{className:"ml-page-subtitle ml-page-subtitle--center",style:{margin:0,fontSize:11.5},children:"Caso já tenha pago este código no banco, aguarde a confirmação automática antes de trocar."})]})]})]}):e.jsxs("section",{className:"ml-payment-card","aria-label":"Pagamento via PIX",children:[e.jsxs("div",{className:"ml-card__header",children:[e.jsxs("h2",{id:"checkout-payment-card-title",className:"ml-card__title",children:[e.jsx(m,{className:"fab fa-pix",style:{color:"var(--ml-trust-green)",fontSize:13}}),"Pague com PIX"]}),e.jsxs("span",{className:"ml-badge ml-badge--green",children:[e.jsx(m,{className:"fas fa-shield-alt",style:{fontSize:9}}),"Seguro"]})]}),e.jsxs("div",{className:"ml-pix-box",children:[e.jsx(Ft,{}),e.jsxs("div",{className:"ml-digital-note",children:[e.jsx(m,{className:"fas fa-bolt"}),e.jsxs("span",{children:[e.jsx("strong",{children:"À vista, s/juros."})," ","Aprovação em segundos — ",b]})]}),r&&e.jsxs("div",{className:"ml-test-note",children:[e.jsx(m,{className:"fas fa-flask"}),e.jsx("span",{children:"Ambiente TEST ativo: o pagamento pode ser simulado sem gerar cobrança real."})]}),e.jsx("button",{type:"button",onClick:z,disabled:o,className:"ml-button ml-button--green",style:{width:"100%",minHeight:48,borderRadius:24,fontSize:13,fontWeight:700,margin:"14px 0 0",display:"flex",alignItems:"center",justifyContent:"center",gap:8},children:o?e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-spinner fa-spin"}),e.jsx("span",{children:"Gerando QR Code..."})]}):e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-lock",style:{fontSize:12}}),e.jsx("span",{children:"Gerar QR Code PIX"})]})}),w&&e.jsxs("div",{className:"ml-warning",style:{marginTop:12},children:[e.jsx(m,{className:"fas fa-exclamation-circle"}),w]})]})]})},sr=({checkoutStep:a,totalOriginal:o,totalDiscount:s,couponDiscount:r,appliedCoupon:b,couponOwnerName:d,finalTotal:F,isTestMode:w,vipDiscount:l=0,cardSurcharge:N=0})=>{const j=s+r;return e.jsxs("aside",{className:"ml-summary","aria-label":"Resumo da compra",children:[e.jsx("div",{className:"ml-summary__header",children:e.jsxs("h3",{className:"ml-card__title",children:[e.jsx(m,{className:"fas fa-receipt",style:{color:"var(--ml-trust-green)",fontSize:13}}),"Resumo da compra"]})}),e.jsxs("div",{className:"ml-summary__body",children:[e.jsxs("div",{className:"ml-summary__row",children:[e.jsx("span",{children:"Produto(s)"}),e.jsx(On,{value:o,size:"sm"})]}),l>0&&e.jsxs("div",{className:"ml-summary__row ml-summary__vip-row",children:[e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:5},children:[e.jsx(m,{className:"fas fa-crown",style:{color:"var(--sk-ds-premium)",fontSize:11}}),"Desconto Clube VIP"]}),e.jsxs("strong",{className:"ml-price-vip",children:["− ",Z(l)]})]}),b&&r>0&&e.jsxs("div",{className:"ml-summary__row",children:[e.jsxs("span",{children:[e.jsxs("span",{className:"ml-summary__coupon",children:[e.jsx(m,{className:"fas fa-ticket-alt",style:{marginRight:4,fontSize:9}}),b]}),d&&e.jsxs("small",{className:"ml-summary__coupon-owner",children:["Desconto aplicado por ",d]})]}),e.jsxs("strong",{className:"ml-price-green",children:["− ",Z(r)]})]}),N>0&&e.jsxs("div",{className:"ml-summary__row",children:[e.jsx("span",{children:"Acréscimo no cartão"}),e.jsx(On,{value:N,size:"sm"})]}),e.jsx("div",{className:"ml-summary__line"}),e.jsxs("div",{className:"ml-summary__row ml-summary__total",children:[e.jsx("div",{children:e.jsx("strong",{style:{fontSize:15},children:a===3?"Você paga":"Total"})}),e.jsx("div",{style:{textAlign:"right"},children:e.jsx(On,{value:F,size:"lg"})})]}),j>0&&e.jsxs("div",{className:"ml-summary__save ml-summary__save--big",children:[e.jsx(m,{className:"fas fa-piggy-bank",style:{marginRight:6}}),"Você economiza ",Z(j)," nesta compra!"]}),e.jsxs("div",{className:"ml-summary__benefits",children:[e.jsxs("div",{className:"ml-summary__benefit-item",children:[e.jsx(m,{className:"fas fa-bolt ml-summary__benefit-icon"}),e.jsx("span",{children:"Liberação instantânea após aprovação"})]}),e.jsx("div",{className:"ml-summary__benefit-item",children:w?e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-flask ml-summary__benefit-icon"}),e.jsx("span",{children:"Modo de teste — sem cobrança real"})]}):e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-layer-group ml-summary__benefit-icon"}),e.jsx("span",{children:"Disponível em Minha Coleção"})]})})]})]})]})},lr=n.memo(({cart:a,setCart:o,onNavigateToStore:s,onViewOrders:r,onPaymentApproved:b,onUserProfileUpdated:d,onLoginRequired:F,products:w=[],user:l,showNotify:N,onOpenVip:j,onOpenCommissions:P,isActive:p=!0})=>{_a("checkout",La);const{platformConfig:z,purchasedItems:U,catalogSource:A,retryLiveCatalogSync:f}=ja(),I=A==="snapshot_unconfirmed",k=A==="snapshot",X=!!(z?.checkoutLocked||I),[E,K]=n.useState(!1),G=nr({cart:a,setCart:o,products:w,user:l,purchasedItems:U,onPaymentApproved:b,onUserProfileUpdated:d,onLoginRequired:F,showNotify:N,paymentStepActive:E,isActive:p}),{checkoutStep:O,status:h,isSubmitting:J,isVerifying:$,isProfileCompletionOpen:le,profileCpf:oe,profileWhatsappDdi:he,profileWhatsapp:pe,profileCpfError:se,profileWhatsappError:te,profileCompletionError:y,isCompletingProfile:M,pixData:B,pixCountdown:q,pixError:Ce,clearPixError:ue,pixCopied:fn,paymentProcessing:hn,paymentCheckFeedback:Ke,pixTestMode:ye,cardAvailable:Ge,isCardPayment:Je,cardChargeTotal:Ne,cardChallenge:Kn,cardPublicKey:Gn,couponInput:D,setCouponInput:W,couponStatus:Te,setCouponStatus:ae,couponOwnerName:an,appliedCoupon:bn,couponDiscountRate:ce,affiliateReferral:Jn,couponDiscount:Fe,couponEligible:rn,itemsToRender:Mn,totalOriginal:$e,totalDiscount:vn,vipDiscount:He,finalTotal:Ve,handleGeneratePix:kn,handleApplyCoupon:Qe,handleRemoveCoupon:yn,handleCopyPixCode:Be,handleSimulatePixPayment:Ye,handleCheckPaymentStatus:Pe,handleCancelPix:_e,handleStartCheckout:on,handlePayWithPix:Y,handleBackStep:ge,handleProfileCpfChange:_n,handleProfileWhatsappChange:be,handleProfileWhatsappDdiChange:sn,handleCompleteProfile:Ze,handleCloseProfileCompletion:Se,removeItem:ze,removeGroup:wn}=G;n.useEffect(()=>{p&&E&&l&&!Me.isMockMode&&Ie.prewarmCheckoutSession().catch(()=>{})},[p,E,l]);const[we,Hn]=n.useState("pix"),[Re,Qn]=n.useState(!1),Ae=`inline-card-${n.useId().replace(/:/g,"")}`,Yn=qt(),ve=pt(Ve,Yn),jn=Je||E&&we==="cartao",We=Je&&Ne!==null?Ne:jn?ve:Ve,en=jn?Ta(Math.max(0,We-Ve)):0,nn=n.useRef(null);n.useEffect(()=>{E&&(nn.current?.focus({preventScroll:!0}),nn.current?.scrollIntoView?.({block:"start",behavior:"auto"}))},[E]);const Cn=()=>{if(!(we==="cartao"&&!Ge)){if(ue(),we==="cartao"){const Q=document.getElementById(Ae);if(!Q)return;const Ee=new CustomEvent("skull:card-validate",{cancelable:!0});if(!Q.dispatchEvent(Ee))return;Q.requestSubmit();return}Y({metodoPagamento:we,parcelas:1})}},Nn=ye,V=Nn?"Modo teste: o pagamento pode ser concluído sem gerar cobrança ou link real.":"O produto fica disponível na sua conta após a confirmação da compra.",qe=a.map(Q=>`${String(Q.code||Q.parentCode||"").trim()}:${String(Q.licenca?.id||Q.licenca?.nome||"")}:${Q.isRepurchase?"1":"0"}`).sort().join("|"),tn=n.useRef(qe);if(n.useEffect(()=>{tn.current!==qe&&(tn.current=qe,a.length>0&&K(!1))},[qe,a.length]),n.useEffect(()=>{!p&&h==="approved"&&(_e(),K(!1))},[p,h,_e]),h==="approved")return e.jsxs("div",{className:"store-interface ml-checkout","data-status":"approved",children:[e.jsx("div",{className:"ml-checkout-topbar",children:e.jsxs("ol",{className:"ml-checkout-steps","aria-label":"Etapas do checkout",children:[e.jsxs("li",{className:"is-done",children:[e.jsx("span",{children:"1"}),"Carrinho"]}),e.jsxs("li",{className:"is-done",children:[e.jsx("span",{children:"2"}),"Pagamento"]}),e.jsxs("li",{className:"is-done",children:[e.jsx("span",{children:"3"}),"Conclusão"]})]})}),e.jsx(Qa,{user:l,isTestMode:Nn,onNavigateToStore:()=>{_e(),K(!1),s()},onViewOrders:()=>{_e(),K(!1),r()},onOpenVip:j?()=>{_e(),K(!1),j()}:void 0,onOpenCommissions:P?()=>{_e(),K(!1),P()}:void 0}),e.jsx(mt,{cardAvailable:Ge})]});if(a.length===0&&h==="idle"&&!B)return e.jsxs("div",{className:"store-interface ml-checkout","data-cart-empty":"true",children:[e.jsxs("button",{type:"button",className:"sk-auth-back ml-desktop-only",onClick:s,"aria-label":"Voltar para a loja",children:[e.jsx(ct,{size:14,"aria-hidden":!0}),e.jsx("span",{children:"Voltar para a loja"})]}),e.jsx("div",{className:"sk-page-center w-full bg-light dark:bg-dark",children:e.jsx(wa,{onAction:s})})]});const Oe=X||h!=="idle"?"none":O===1&&!E?"single-action":O===1&&l?"payment-options":"single-action",xe=O>1?"Voltar à etapa anterior":E?"Voltar para conferir itens":"Voltar para a loja",ke=O>1?ge:E?()=>K(!1):s,ln=e.jsx(sr,{checkoutStep:O,totalOriginal:$e,totalDiscount:vn,vipDiscount:He,couponDiscount:Fe,appliedCoupon:bn,couponOwnerName:an,finalTotal:We,cardSurcharge:en,isTestMode:Nn}),de=O===3||h==="pending_pix"?3:E?2:1,S=de===2&&!J&&h==="idle",je=xe!=="Voltar para a loja";return e.jsxs("div",{className:"store-interface ml-checkout","data-mobile-dock":Oe,"data-mobile-checkout-dock":Oe,children:[je&&e.jsx("div",{className:"ml-checkout-back-bar",children:e.jsxs("button",{type:"button",className:"ml-checkout-back",disabled:J||h==="processing",onClick:ke,"aria-label":xe,children:[e.jsx(ct,{size:14,"aria-hidden":!0}),e.jsx("span",{children:xe})]})}),e.jsx("div",{className:`ml-checkout-topbar${je?" ml-checkout-topbar--with-back":""}`,children:e.jsxs("ol",{className:"ml-checkout-steps","aria-label":"Etapas do checkout",children:[e.jsx("li",{className:de===1?"is-current":de>1?"is-done":"",children:S?e.jsxs("button",{type:"button",className:"ml-checkout-step-btn",onClick:()=>K(!1),children:[e.jsx("span",{children:"1"}),"Carrinho"]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{children:"1"}),"Carrinho"]})}),e.jsxs("li",{className:de===2?"is-current":de>2?"is-done":"",children:[e.jsx("span",{children:"2"}),"Pagamento"]}),e.jsxs("li",{className:de===3?"is-current":"",children:[e.jsx("span",{children:"3"}),"Conclusão"]})]})}),e.jsx(va,{isOpen:p&&le,onClose:Se,disableBackdropClick:M,disableClose:M,ariaLabel:"Conclua seu cadastro",className:"checkout-profile-modal",children:e.jsxs("form",{className:"checkout-profile-form",noValidate:!0,onSubmit:Q=>{Q.preventDefault(),Ze()},children:[e.jsxs("header",{className:"checkout-profile-header",children:[e.jsx("div",{className:"checkout-profile-icon",children:e.jsx(m,{className:"fas fa-user-shield text-lg"})}),e.jsx("p",{className:"checkout-profile-kicker",children:"Dados do titular"}),e.jsx("h2",{className:"checkout-profile-title",children:"Conclua seu cadastro"}),e.jsx("p",{className:"checkout-profile-subtitle",children:"CPF e WhatsApp são obrigatórios para continuar com o pagamento."})]}),e.jsxs("div",{className:"checkout-profile-context",children:[e.jsx("strong",{className:"checkout-profile-context-title",children:"Por que pedimos só agora?"}),e.jsx("p",{id:"checkout-profile-help",className:"checkout-profile-context-copy",children:"O CPF identifica o titular da compra. O WhatsApp mantém um canal direto para informações sobre o pedido e suporte de acesso. Esses dados ficam vinculados somente ao seu perfil."})]}),e.jsxs("div",{className:"checkout-profile-field",children:[e.jsxs("label",{htmlFor:"checkout-profile-cpf",className:"checkout-profile-label",children:["CPF",e.jsx("span",{children:"Obrigatório"})]}),e.jsx("input",{id:"checkout-profile-cpf",name:"tax-id",type:"text",inputMode:"numeric",autoComplete:"off",value:oe,maxLength:14,required:!0,"aria-required":"true","aria-describedby":se?"checkout-profile-help checkout-cpf-error":"checkout-profile-help","aria-invalid":se?"true":"false",placeholder:"000.000.000-00",disabled:M,onChange:Q=>_n(Q.target.value),className:"checkout-profile-input font-mono"}),se&&e.jsxs("p",{id:"checkout-cpf-error",className:"mt-2 flex items-center gap-2 text-xs font-semibold sk-fg-danger",role:"alert",children:[e.jsx(m,{className:"fas fa-exclamation-circle"})," ",se]})]}),e.jsxs("div",{className:"checkout-profile-field",children:[e.jsxs("label",{htmlFor:"checkout-profile-whatsapp",className:"checkout-profile-label",children:["WhatsApp",e.jsx("span",{children:"Obrigatório"})]}),e.jsx(Na,{id:"checkout-profile-whatsapp",ddi:he,value:pe,onDdiChange:sn,onValueChange:be,disabled:M,required:!0,ariaDescribedBy:te?"checkout-profile-help checkout-whatsapp-error":"checkout-profile-help",ariaInvalid:!!te}),te&&e.jsxs("p",{id:"checkout-whatsapp-error",className:"mt-2 flex items-center gap-2 text-xs font-semibold sk-fg-danger",role:"alert",children:[e.jsx(m,{className:"fas fa-exclamation-circle"})," ",te]})]}),y&&e.jsxs("p",{className:"flex items-center gap-2 rounded-lg sk-bg-danger px-3 py-2.5 text-xs font-semibold sk-fg-danger",role:"alert",children:[e.jsx(m,{className:"fas fa-exclamation-circle"})," ",y]}),e.jsxs("div",{className:"checkout-profile-actions",children:[e.jsx("button",{type:"button",onClick:Se,disabled:M,className:"checkout-profile-secondary",children:"Voltar ao carrinho"}),e.jsx("button",{type:"submit",disabled:M,className:"checkout-profile-primary",children:M?e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-spinner fa-spin mr-2"}),"Salvando..."]}):"Salvar e continuar"})]})]})}),h==="processing"&&e.jsx("div",{className:"ml-overlay",role:"status","aria-live":"polite",children:e.jsxs("div",{className:"ml-overlay__content",children:[e.jsx("div",{className:"ml-spinner"}),e.jsx("strong",{children:jn?"Processando pagamento...":"Gerando QR Code PIX..."}),e.jsx("span",{className:"ml-overlay__sub",children:"Aguarde alguns segundos sem fechar o carrinho."})]})}),e.jsxs("main",{className:"ml-checkout__shell",role:"main","data-review":O===1&&!E?"true":void 0,children:[e.jsx("h1",{className:"sr-only",children:"Revise sua compra"}),(k||I)&&e.jsxs("div",{role:"status","aria-live":"polite",className:"mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-slate-900 dark:text-amber-100",children:[e.jsx("span",{children:I?"Não foi possível confirmar preços e disponibilidade atuais com o servidor. O pagamento permanece protegido até a reconexão.":"Confirmando preços e disponibilidade atuais com o servidor em tempo real..."}),I&&f&&e.jsx("button",{type:"button",onClick:()=>void f(),className:"rounded-lg border border-amber-600/40 bg-amber-600 px-3 py-1.5 font-semibold text-white hover:bg-amber-700",children:"Tentar novamente"})]}),e.jsxs("div",{ref:nn,tabIndex:-1,className:`ml-checkout__grid ${h==="pending_pix"||O===3?"ml-checkout__grid--centered ml-checkout__grid--pending-pix":""}`,"data-pending-pix":h==="pending_pix"||O===3?"true":"false","data-payment-stage":h==="pending_pix"||O===3?"true":"false","data-review":O===1&&!E,"data-logged":l?"true":"false",children:[!l&&E&&e.jsxs("section",{className:"ml-stage ml-identity","aria-labelledby":"checkout-identity-title","data-active":"true",children:[e.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4},children:e.jsxs("h2",{id:"checkout-identity-title",className:"ml-stage-title",style:{margin:0},children:[e.jsx("span",{className:"ml-stage-number","aria-hidden":!0,children:"1"}),"Identificação"]})}),e.jsx("p",{className:"ml-stage-copy",children:"Seus itens estão reservados no carrinho. Entre na sua conta ou crie seu cadastro rápido para liberar o pagamento e o acesso imediato aos seus produtos."}),e.jsxs("div",{className:"ml-identity__actions",style:{display:"grid",gap:10,marginTop:12},children:[e.jsxs("button",{type:"button",className:"ml-button ml-button--primary yp-btn-gold",onClick:on,disabled:X,"aria-label":"Entrar para continuar",children:[e.jsx(m,{className:"fas fa-lock","aria-hidden":!0}),e.jsx("span",{children:"ENTRAR NA MINHA CONTA"}),e.jsx(m,{className:"fas fa-arrow-right","aria-hidden":!0})]}),e.jsxs("button",{type:"button",className:"ml-button ml-button--secondary",style:{width:"100%",minHeight:44},onClick:()=>{try{u.setItem("skull_pending_auth_target_tab","carrinho")}catch{}window.dispatchEvent(new CustomEvent("skull:require-register",{detail:{targetTab:"carrinho"}}))},disabled:X,children:[e.jsx(m,{className:"fas fa-user-plus","aria-hidden":!0}),e.jsx("span",{children:"Criar conta grátis"})]})]}),e.jsxs("div",{className:"ml-stage-footnote",style:{marginTop:14},children:[e.jsx(m,{className:"fas fa-lock","aria-hidden":!0}),"Powered by • Payments Protect • Seus dados acompanham somente a sua compra e o seu perfil."]})]}),(O!==1||E)&&e.jsxs("section",{className:"ml-stage ml-main-stack","aria-labelledby":h==="pending_pix"?"pix-pending-title":O===3?"checkout-payment-card-title":"checkout-payment-title","data-active":"true",children:[h!=="pending_pix"&&O!==3&&e.jsxs("h2",{id:"checkout-payment-title",className:"ml-stage-title",children:[!l&&e.jsx("span",{className:"ml-stage-number","aria-hidden":!0,children:"2"}),"Pagamento"]}),O===1?e.jsx(or,{isCheckoutLocked:X,isSubmitting:J||h==="processing",handlePayWithPix:Y,selectedMethod:we,onMethodChange:Hn,cardFormId:Ae,onCardReadyChange:Qn,finalTotal:Ve,itemCount:a.length,totalSaved:vn+Fe,hasVipDiscount:He>0,pixError:Ce,onClearError:ue,cardAvailable:Ge,cardPublicKey:Gn,payerName:l?.nome,payerEmail:l?.email,payerDocument:l?.cpf}):e.jsx(ir,{isCardPayment:Je,cardChallenge:Kn,status:h,isSubmitting:J,isVerifying:$,isPixTestMode:ye,instantAccessText:V,pixData:B,pixCountdown:q,paymentProcessing:hn,paymentCheckFeedback:Ke,pixError:Ce,pixCopied:fn,handleGeneratePix:kn,handleCopyPixCode:Be,handleSimulatePixPayment:Ye,handleCheckPaymentStatus:Pe,handleCancelPix:_e})]}),O===1&&!E&&e.jsx("div",{className:"ml-side-stack",children:e.jsx("div",{className:"ml-side-stack__sticky",children:O===1?e.jsx(rr,{summary:ln,couponDiscountRate:ce,cart:a,itemsToRender:Mn,appliedCoupon:bn,couponStatus:Te,couponInput:D,couponOwnerName:an,couponDiscount:Fe,couponEligible:rn,affiliateReferral:Jn,removeItem:ze,removeGroup:wn,handleApplyCoupon:Qe,handleRemoveCoupon:yn,setCouponInput:W,setCouponStatus:ae}):ln})})]}),e.jsx(ka,{closeOnConfirm:!1,busy:G.isSubmitting,isOpen:p&&!!G.policyChange,onClose:G.handleCancelPolicyChange,onConfirm:()=>{G.handleConfirmPolicyChange()},title:"Confirme o total atualizado",message:"A política de afiliados foi atualizada. O total passou de "+String(Z(G.policyChange?.previousTotal||0))+" para "+String(Z(G.policyChange?.nextTotal||0))+". Confirme para continuar o pagamento.",confirmText:"Confirmar novo total",cancelText:"Revisar carrinho"})]}),e.jsx(mt,{cardAvailable:Ge}),O===1&&!E&&e.jsx(dt,{label:"Continuar para pagamento",totalLabel:Z(We),disabled:X||Te==="validating",onClick:()=>K(!0)}),O===1&&E&&!X&&h==="idle"&&(l?e.jsx(Vt,{onPix:Cn,isSubmitting:J,disabled:we==="cartao"&&(!Ge||!Re),selectedMethod:we,amount:We}):e.jsx(dt,{label:"Entrar para comprar",totalLabel:Z(We),onClick:on}))]})});lr.displayName="CartView";export{lr as CartView,sr as OrderSummary};
