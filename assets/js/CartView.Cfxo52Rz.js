const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./StoreSyncCoordinator.MGFN4MNr.js","./CacheSystem.HE4qIMpJ.js","./catalogBoot.COD1ER5H.js","./index.CzM2y3zf.js","./vendor-react.Bxpvzt8v.js"])))=>i.map(i=>d[i]);
import{j as e,r as n}from"./vendor-react.Bxpvzt8v.js";import{M as ya,C as _a}from"./Modal.BVQbZYcj.js";import{F as m,c as wa,u as ja,V as Ca}from"./index.DbAJKwX6.js";import{a as Na}from"./AppProviders.CUYtbNw0.js";import{s as Pa,W as Sa}from"./WhatsAppInput.CErI2kq2.js";import{t as De,s as u,S as R,A as _t,F as wt}from"./index.CzM2y3zf.js";import{_ as za}from"./catalogBoot.COD1ER5H.js";import{f as ee,u as Ia,w as jt,v as Ea,a as Ct,e as Nt,x as Pt,d as Ta,B as Ra,r as Aa}from"./VipCore.bwvQ8PCO.js";import{s as qa,P as Oa}from"./CatalogTaxonomyCore.CwrDakpU.js";import{CatalogOrchestrator as Mn}from"./CatalogOrchestrator.DMCataNa.js";import{C as Ee,F as Ma,r as ct,I as St,w as Da,f as Fa,k as gt,S as zt,l as At,B as qt}from"./PublicGasCatalog.BQ-1_hUK.js";import{U as Va,a as Ba}from"./AuthOrchestrator.DystO4r1.js";import{u as Ot,f as Me,F as Jn}from"./PlatformCore.BsMf6fQB.js";import{u as Mt,a as hn,C as It,A as Et}from"./AffiliateOrchestrator.BGakgmHK.js";import"./mockBackend.prod-stub.Bz344fPz.js";import{w as $a,F as Wa}from"./imageConfig.BVIvtvtX.js";import"./AuthService.Dal5I_N2.js";import{u as La}from"./useProductImage.DPbi9qqg.js";import"./SettingsService.DWdzb5Rt.js";import{b5 as Xa,bu as Tt,h as Ua,A as mt,G as Ka}from"./vendor-icons.CfuAtMH4.js";import"./useOverlayLayer.Dd7T5TcH.js";import"./ProductsService.ClT5HPHL.js";import"./CacheSystem.HE4qIMpJ.js";import"./OrdersService.DJ1oeYiC.js";import"./PaymentGatewayClient.KVqFx3rn.js";import"./ethicalHackerShield.Cu-R54Qi.js";const Ja=`/* skull-style-rev:checkout:mxjzom7d */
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
}`,Ga=a=>{const o=ee(a),s=o.match(/^R\$\s*([\d.]+),(\d{2})$/);return s?{amount:`R$ ${s[1]}`,cents:s[2]}:{amount:o,cents:""}},Fn=({value:a,size:o="md",previous:s=!1,className:r=""})=>{const b=Ga(a),d=ee(a);return e.jsxs("span",{className:`ml-money ml-money--${o} ${s?"ml-price-old":""} ${r}`,role:"img","aria-label":d,children:[e.jsx("span",{className:"sr-only",children:d}),e.jsx("span",{"aria-hidden":"true",children:b.amount}),b.cents&&e.jsx("span",{className:"ml-money__cents","aria-hidden":"true",children:`,${b.cents}`})]})},Dt=n.memo(({value:a})=>{const o=a.split("").reduce((r,b)=>r+b.charCodeAt(0),0),s=(r,b,d,F)=>{const j=r-d,l=b-F;return j<0||j>4||l<0||l>4?!1:j===0||j===4||l===0||l===4||j===2&&l===2};return e.jsx("div",{className:"ml-test-qr","aria-label":"QR Code PIX de teste",role:"img",children:Array.from({length:169}).map((r,b)=>{const d=b%13,F=Math.floor(b/13),j=s(d,F,0,0)||s(d,F,8,0)||s(d,F,0,8)||(o+d*17+F*31+d*F*7)%5===0;return e.jsx("span",{className:j?"is-active":void 0},b)})})});Dt.displayName="TestPixQr";const Ft=n.memo(()=>e.jsxs("div",{className:"ml-pix-hero-banner",children:[e.jsx("div",{className:"ml-pix-hero-banner__icon",children:e.jsx(m,{className:"fab fa-pix text-2xl sk-fg-accent"})}),e.jsxs("div",{children:[e.jsx("span",{className:"ml-pix-hero-banner__tag",children:"APROVAÇÃO INSTANTÂNEA • 24/7"}),e.jsx("h4",{className:"ml-pix-hero-banner__title font-orbitron",children:"Pagamento via PIX com Liberação Imediata"}),e.jsx("p",{className:"ml-pix-hero-banner__sub",children:"Gere o QR Code com liquidação bancária em segundos. Seu acesso é ativado automaticamente."})]})]}));Ft.displayName="PixVisualBox";const Vt=n.memo(({entry:a,removeItem:o,removeGroup:s,coupon:r})=>{const b=a.type==="group",d=a.data,{src:F,onError:j}=La({imagemCapaUrl:d.imagemCapaUrl||d.image,imagem:d.imagem,imagensAdicionais:d.imagensAdicionais}),l=F||Wa,N=Number(b?d.finalPrice||0:d.preco||0),C=r?.code&&r.rate>0?Number((N*(r.rate/100)).toFixed(2)):0,P=String(d.name||d.nome||"Produto").trim()||"Produto",g=String(d.meta||"").trim();return e.jsxs("article",{className:"ml-item",children:[e.jsx("div",{className:"ml-item__image",children:e.jsx("img",{decoding:"async",src:l,alt:P,width:56,height:56,loading:"lazy",referrerPolicy:"no-referrer",onError:j})}),e.jsxs("div",{className:"ml-item__main",children:[b&&e.jsxs("span",{className:"ml-badge ml-badge--orange",children:[e.jsx(m,{className:"fas fa-box-open",style:{fontSize:9}}),"Combo"]}),e.jsx("h3",{className:"ml-item__name",children:P}),g&&e.jsx("p",{className:"ml-item__meta",children:g}),b&&Array.isArray(d.items)&&d.items.length>0&&e.jsx("ul",{className:"ml-item__sublist",children:d.items.map(I=>{const U=d.totalPrice>0?I.preco/d.totalPrice:0,A=d.discount*U,f=I.preco-A,T=String(I.nome||"Produto").trim();return e.jsxs("li",{className:"ml-item__sub",children:[e.jsx("span",{className:"ml-item__sub-name",children:T}),e.jsxs("span",{className:"ml-item__sub-price",children:[d.discount>0&&e.jsx("span",{className:"ml-price-old",children:ee(I.preco)}),e.jsx("span",{className:"ml-price-green",children:ee(f)})]})]},I.code||T)})}),C>0&&e.jsxs("p",{className:"ml-item__coupon-note",children:[e.jsx(m,{className:"fas fa-ticket-alt"})," Cupom ",r.code,": − ",ee(C)]})]}),e.jsxs("div",{className:"ml-item__side",children:[e.jsxs("div",{className:"ml-item__pricing",children:[b&&d.discount>0&&e.jsx(Fn,{value:d.totalPrice,size:"sm",previous:!0}),e.jsx(Fn,{value:b?d.finalPrice:d.preco,size:"md"})]}),e.jsxs("button",{type:"button",className:"ml-remove",onClick:()=>b?s(d.items):o(d.code),"aria-label":"Remover "+String(P)+" do carrinho",children:[e.jsx(m,{className:"fas fa-trash-alt","aria-hidden":!0}),e.jsx("span",{className:"ml-remove__label",children:"Remover"})]})]})]})});Vt.displayName="CartItemRow";const pt=n.memo(({label:a,onClick:o,disabled:s,totalLabel:r})=>e.jsxs("div",{className:"ml-mobile-cta-bar","data-mobile-checkout-dock":"single-action",role:"region","aria-label":"Ação principal do checkout",children:[r&&e.jsxs("div",{className:"ml-mobile-cta-bar__meta",children:[e.jsx("span",{children:"Total"}),e.jsx("strong",{children:r})]}),e.jsxs("button",{type:"button",onClick:o,disabled:s,className:"ml-button ml-button--primary",children:[e.jsx(m,{className:"fas fa-lock",style:{fontSize:13}}),e.jsx("span",{children:a})]})]}));pt.displayName="MobileCtaBar";const Bt=n.memo(({onPix:a,isSubmitting:o,disabled:s=!1,selectedMethod:r="pix",amount:b})=>{const d=typeof b=="number"&&Number.isFinite(b)?ee(b):"";return e.jsxs("div",{className:"ml-mobile-cta-bar ml-mobile-payment-cta","data-mobile-checkout-dock":"payment-options",role:"region","aria-label":"Finalizar pagamento",children:[d&&e.jsxs("div",{className:"ml-mobile-cta-bar__meta",children:[e.jsx("span",{children:"Total"}),e.jsx("strong",{children:d})]}),e.jsx("button",{type:"button",onClick:a,disabled:o||s,id:"mobile-cta-pix","aria-label":r==="cartao"?"Concluir pagamento (Pagar no Cartão)":"Gerar pagamento (Pagar com PIX)",className:"ml-button ml-button--primary",children:o?e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-spinner fa-spin"}),e.jsx("span",{children:r==="cartao"?"Processando...":"Gerando PIX..."})]}):r==="cartao"?e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-lock",style:{fontSize:13}}),e.jsx("span",{children:"Pagar com cartão"})]}):e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fab fa-pix",style:{fontSize:14}}),e.jsx("span",{children:"Gerar PIX"})]})})]})});Bt.displayName="MobilePaymentCtaBar";function $t(a,o){const s=String(a||"").trim();return!s||o&&s===o?!0:/\s/.test(s)?!1:/^[A-Za-z0-9]+(?:[_-][A-Za-z0-9]+)+$/.test(s)&&s.length<=24}function Ha(a,o){const s=[o?.nome,a.name,a.nome,o?.nomeBase].map(r=>String(r||"").trim()).filter(Boolean);for(const r of s)if(!$t(r,a.code))return r;return"Produto"}function Qa(a){if(!a)return"";const o=String(a.baseWindows||"").trim();if(o)return`Baseado em ${o}`;const s=String(a.versao||"").trim();if(s)return`Versão ${s}`;const r=String(a.edicao||"").trim();return r&&!$t(r,a.code)?r:""}function Ya(a,o){return o.find(s=>s.id===a.parentCode||s.code===a.code||(s.variants||[]).some(r=>r.code===a.code))}const Za=n.memo(({onNavigateToStore:a,onBack:o})=>e.jsx("header",{className:"yp-header",role:"banner",children:e.jsxs("div",{className:"yp-header__inner",children:[e.jsxs("div",{className:"yp-header__navigation",children:[o&&e.jsxs("button",{type:"button",className:"yp-header__back",onClick:o,"aria-label":"Voltar",children:[e.jsx(mt,{size:16}),e.jsx("span",{children:"Voltar"})]}),e.jsx("button",{type:"button",onClick:a,className:"yp-header__brand","aria-label":"Voltar à loja Skull Legion",children:e.jsx(wa,{})})]}),e.jsxs("div",{className:"yp-header__secure",children:[e.jsx(Ka,{size:16,"aria-hidden":"true"}),e.jsx("div",{className:"yp-header__secure-text",children:e.jsx("strong",{children:"PAGAMENTO"})})]})]})}));Za.displayName="YampiHeader";const er=[{id:"visa",name:"Visa",logo:"assets/payments/visa.svg"},{id:"mastercard",name:"Mastercard",logo:"assets/payments/mastercard.svg"},{id:"hipercard",name:"Hipercard",logo:"assets/payments/hipercard.svg"},{id:"mercadopago",name:"Mercado Pago",logo:"assets/payments/mercadopago.svg"},{id:"pix",name:"PIX",logo:"assets/payments/pix.svg"}],ut=n.memo(({cardAvailable:a=!1})=>e.jsxs("footer",{className:"yp-footer",role:"contentinfo",children:[e.jsxs("div",{className:"yp-footer__brands","aria-label":"Bandeiras e formas de pagamento aceitas",children:[er.filter(o=>a||o.id==="pix").map(o=>e.jsx("div",{className:"yp-footer__brand-badge",children:e.jsx("img",{src:$a(o.logo),alt:o.name,className:"yp-footer__brand-img",width:"40",height:"26",loading:"lazy"})},o.id)),a&&e.jsx("div",{className:"yp-footer__brand-badge yp-footer__brand-badge--more","aria-label":"E outras bandeiras aceitas",children:e.jsx("span",{"aria-hidden":"true",children:"+"})})]}),e.jsxs("div",{className:"yp-footer__trust",children:[e.jsx(m,{className:"fas fa-lock","aria-hidden":!0}),e.jsx("span",{children:"Checkout criptografado • Ambiente seguro"})]})]}));ut.displayName="YampiFooter";const Wt=n.memo(({onOpenDownloads:a,onOpenVip:o,isVip:s})=>e.jsxs("section",{className:"post-purchase-next","data-testid":"post-purchase-next","aria-label":"Próximos passos",children:[e.jsx("h3",{className:"post-purchase-next-title",children:"Pedido confirmado — próximos passos"}),e.jsx("p",{className:"post-purchase-next-sub",children:"Seus produtos estão disponíveis na sua conta."}),e.jsxs("div",{className:"post-purchase-next-grid",children:[e.jsxs("button",{type:"button",className:"post-purchase-next-card",onClick:a,children:[e.jsx(Xa,{size:18}),e.jsxs("span",{children:[e.jsx("strong",{children:"Minha Coleção"}),e.jsx("em",{children:"Acesse os arquivos e sistemas adquiridos"})]}),e.jsx(Tt,{size:14})]}),!s&&o&&e.jsxs("button",{type:"button",className:"post-purchase-next-card post-purchase-next-card--vip",onClick:o,children:[e.jsx(Ua,{size:18}),e.jsxs("span",{children:[e.jsx("strong",{children:"Clube VIP"}),e.jsx("em",{children:"Descontos e benefícios contínuos"})]}),e.jsx(Tt,{size:14})]})]})]}));Wt.displayName="PostPurchaseNextSteps";const nr=({user:a,isTestMode:o,onNavigateToStore:s,onViewOrders:r,onOpenVip:b,onOpenCommissions:d})=>{const F=Ot(),j=a,l=j?.nome?j.nome.trim().split(" ")[0]:"",N=j?.cpf?j.cpf.replace(/\D/g,"").substring(0,3)+".***.***-**":"",C=async()=>{const P=()=>{if(d)d();else{window.dispatchEvent(new CustomEvent("skull:navigate",{detail:{tab:"commissions"}})),window.dispatchEvent(new CustomEvent("store-navigate-tab",{detail:{tab:"commissions"}}));try{const g=new URL(window.location.href);g.searchParams.set("tab","commissions"),window.history.pushState({},"",g.toString())}catch{window.location.href="?tab=commissions"}}};if(!j){P();return}try{const g=await Ee.acceptAffiliateTerms({emailUsuario:j.email,whatsapp:j.telefone||"00000000000",chavePix:j.cpf||"00000000000"});g?.sucesso&&g?.codigoAfiliado&&u.setItem(R.affiliateCode,g.codigoAfiliado)}catch{}finally{P()}};return e.jsx("div",{className:"ml-approved",children:e.jsxs("section",{className:"ml-approved__card","aria-labelledby":"checkout-approved-title",children:[e.jsx("div",{className:"ml-approved__icon",children:e.jsx(m,{className:"fas fa-check"})}),e.jsx("h2",{id:"checkout-approved-title",children:l?String(l)+", pagamento aprovado!":"Pagamento aprovado!"}),e.jsx("p",{children:o?"Pagamento de teste aprovado localmente. Nenhuma cobrança, venda ou liberação real foi criada.":"Sua compra foi concluída. O produto foi liberado instantaneamente e já está disponível em Minha Coleção."}),!o&&e.jsx("div",{style:{display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap",marginTop:18,padding:"14px 0",borderTop:"1px solid var(--ml-border)",borderBottom:"1px solid var(--ml-border)"},children:[{icon:"fa-download",text:"Acesso imediato",color:"var(--ml-trust-green)"},{icon:"fa-headset",text:"Suporte disponível",color:De("--sk-palette-violet-a855f7")},{icon:"fa-shield-alt",text:"Compra segura",color:De("--sk-palette-blue-3b82f6")}].map(({icon:P,text:g,color:I})=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:5,minWidth:70},children:[e.jsx("div",{style:{width:36,height:36,borderRadius:"50%",backgroundColor:`${I}18`,border:`1px solid ${I}25`,display:"grid",placeItems:"center",color:I},children:e.jsx(m,{className:`fas ${P}`,style:{fontSize:14}})}),e.jsx("span",{style:{fontSize:11,color:"var(--ml-muted)",fontWeight:600},children:g})]},g))}),j?.senhaIsCpf&&e.jsxs("div",{className:"ml-warning",style:{color:De("--sk-palette-red-92400e"),backgroundColor:"color-mix(in srgb, var(--sk-palette-orange-fbbf24) 12%, transparent)",borderColor:"color-mix(in srgb, var(--sk-palette-orange-fbbf24) 35%, transparent)",marginTop:18,textAlign:"left"},children:[e.jsx(m,{className:"fas fa-key",style:{color:De("--sk-palette-orange-f59e0b"),marginTop:2}}),e.jsxs("div",{children:[e.jsx("strong",{children:"Senha gerada automaticamente"}),e.jsxs("p",{style:{margin:"6px 0 0",fontSize:13,lineHeight:1.45},children:["Sua senha atual é o ",e.jsx("strong",{children:"CPF completo"})," utilizado na compra",N&&e.jsxs("span",{style:{fontFamily:"monospace",fontWeight:700},children:[" (",N,")"]}),". Recomendamos que você"," ",e.jsx("button",{type:"button",onClick:()=>window.location.href="?tab=perfil",className:"ml-link-button",children:"altere sua senha"})," ","em Minha Conta o quanto antes."]})]})]}),e.jsxs("div",{className:"ml-approved__actions",children:[e.jsxs("button",{type:"button",onClick:r,className:"ml-button ml-button--primary",children:[e.jsx(m,{className:"fas fa-download",style:{fontSize:13}}),e.jsx("span",{children:o?"Ver Minha Coleção":"Ir para Minha Coleção"})]}),e.jsxs("button",{type:"button",onClick:s,className:"ml-button ml-button--secondary",children:[e.jsx(m,{className:"fas fa-arrow-left",style:{fontSize:12}}),e.jsx("span",{children:"Continuar na loja"})]})]}),e.jsx(Wt,{onOpenDownloads:r,onOpenVip:F.vipEnabled?b||(()=>{window.location.href="?tab=vip"}):void 0,isVip:!!j?.isVIP}),F.affiliateEnabled&&e.jsxs("div",{className:"ml-approved__affiliate animate-slide-up",style:{animationDelay:"0.3s"},children:[e.jsxs("h3",{className:"ml-card__title",style:{marginBottom:10,justifyContent:"flex-start"},children:[e.jsx(m,{className:"fas fa-hand-holding-usd",style:{color:"var(--ml-trust-green)",fontSize:14}}),"Transforme sua compra em renda extra"]}),e.jsx("p",{style:{textAlign:"left",fontSize:13.5,lineHeight:1.55,color:"var(--ml-muted)",marginBottom:14},children:"Agora que você utiliza nossos sistemas, pode recomendá-los para colegas e ganhar comissão real por cada venda."}),e.jsxs("button",{type:"button",onClick:C,className:"ml-button ml-button--secondary",style:{width:"100%"},children:["Ativar minha conta de afiliado",e.jsx(m,{className:"fas fa-chevron-right",style:{fontSize:11}})]})]})]})})},tr=Me.pixTestMode,Dn=a=>String(a||"").trim().toUpperCase(),ar=a=>(a||[]).map(o=>`${String(o.code||o.parentCode||"").trim()}:${String(o.licenca?.id||o.licenca?.nome||"")}:${o.isRepurchase?"1":"0"}`).filter(Boolean).sort().join("|"),rr=[],dt=()=>{try{return Dn(u.getItem(R.refToken))}catch{return""}};function Rt(){try{const a=u.getItem(R.appliedCouponCatalog);if(!a)return null;const o=JSON.parse(a);return!o||typeof o.catalogCode!="string"||!Array.isArray(o.requiredCodes)?null:{catalogId:String(o.catalogId||""),catalogCode:o.catalogCode.trim().toUpperCase(),catalogTitle:String(o.catalogTitle||""),creatorName:String(o.creatorName||""),requiredCodes:o.requiredCodes.map(String).filter(Boolean),catalogRevision:String(o.catalogRevision||"")}}catch{return null}}function or({cart:a,setCart:o,products:s,user:r,purchasedItems:b=rr,onPaymentApproved:d,onUserProfileUpdated:F,onLoginRequired:j,showNotify:l,paymentStepActive:N=!1,isActive:C=!0}){const P=Mt(),{affiliateEnabled:g,vipEnabled:I}=Ot(),U=`${r?.uid||""}:${r?.email||""}`,A=n.useRef({identity:U,active:!0});A.current.identity!==U&&(A.current.active=!1,A.current={identity:U,active:!0});const f=n.useCallback(()=>{const t=A.current;return()=>t.active&&A.current===t},[]);n.useEffect(()=>{A.current={identity:U,active:!0};const t=A.current;return()=>{t.active=!1}},[U]),n.useEffect(()=>()=>{y.current+=1,Q.current=!1},[C]);const T=n.useRef(0),y=n.useRef(0),X=n.useRef(!1),E=n.useRef(0),K=n.useRef(!1),J=n.useRef(0),O=n.useRef(null),h=n.useCallback(()=>(O.current=null,J.current+=1,J.current),[]),Q=n.useRef(!1),V=n.useRef(null),ce=n.useRef(null),ie=n.useMemo(()=>ar(a),[a]),[be,ge]=n.useState(null),le=n.useRef(void 0),te=n.useRef(null),[w,M]=n.useState(1),[W,q]=n.useState(()=>Me.isMockMode),[Ne,de]=n.useState(!1),[bn,vn]=n.useState(null),[Je,ve]=n.useState(null),[Ge,He]=n.useState(null),ke=n.useRef(null),[Gn,Hn]=n.useState("");n.useEffect(()=>{let t=!0;return(async()=>{try{const i=await Ee.paymentCapabilities?.({allowRemote:!!N});t&&i&&(i.publicKey||N||Me.isMockMode)&&(q(i.cartao===!0),Hn(i.publicKey||""))}catch{t&&!Me.isMockMode&&Me.pixTestMode&&q(!1)}})(),()=>{t=!1}},[N]);const[D,L]=n.useState("idle"),[Te,ae]=n.useState(!1),[on,kn]=n.useState({nome:r?.nome||"",email:r?.email||"",cpf:r?.cpf||""}),me=n.useRef(on);n.useEffect(()=>{me.current=on},[on]);const[Qn,Fe]=n.useState(!1),[sn,Vn]=n.useState(""),[Ve,yn]=n.useState("+55"),[Qe,Be]=n.useState(""),[_n,Ye]=n.useState(null),[wn,$e]=n.useState(null),[Ze,Pe]=n.useState(null),[we,ln]=n.useState(!1),[Z,xe]=n.useState(null),jn=n.useRef(C);jn.current=C;const fe=n.useRef(null),[cn,en]=n.useState(!1),[Se,ze]=n.useState(null),[Cn,je]=n.useState(""),[Yn,Re]=n.useState(!1),[Zn,Ae]=n.useState(null),[et,ye]=n.useState(null),[Nn,We]=n.useState(!1),nn=n.useRef(null),tn=n.useRef(!1),Pn=n.useRef(0),Sn=n.useRef(0),B=n.useRef(!1);n.useEffect(()=>(hn.setPixPending(!!(Te||Z&&D==="pending_pix")),()=>hn.setPixPending(!1)),[Z,Te,D]);const qe=n.useRef(()=>{}),[an,Oe]=n.useState(()=>u.getItem(R.appliedCoupon)||hn.getPendingCatalog()?.catalogCode||""),[he,_e]=n.useState(()=>u.getItem(R.appliedCoupon)?"valid":"idle"),[dn,pe]=n.useState(()=>u.getItem(R.appliedCouponOwner)||""),[S,Ce]=n.useState(()=>u.getItem(R.appliedCoupon)),[Y,Ie]=n.useState(Rt),[ue,nt]=n.useState(()=>hn.getPendingCatalog()),zn=n.useRef(null),tt=n.useRef(null),Bn=n.useRef(null),[In,at]=n.useState(dt),Lt=Ma(s,r),Xt=Ia(),$n=JSON.stringify([Lt,r?.planoVip,Xt]),rt=ct(r?.isVIP,r?.validadeAcesso),Le=n.useRef({cart:a,products:s,purchasedItems:b,appliedCoupon:S,isVIP:rt,pricingRevision:$n,policyRevision:P?.revision,revision:0}),Xe=Le.current;(Xe.cart!==a||Xe.products!==s||Xe.purchasedItems!==b||Xe.appliedCoupon!==S||Xe.isVIP!==rt||Xe.pricingRevision!==$n||Xe.policyRevision!==P?.revision)&&(Le.current={cart:a,products:s,purchasedItems:b,appliedCoupon:S,isVIP:rt,pricingRevision:$n,policyRevision:P?.revision,revision:Xe.revision+1});const xt=n.useRef(U);n.useEffect(()=>{xt.current!==U&&(xt.current=U,h(),T.current+=1,y.current+=1,X.current=!1,E.current+=1,K.current=!1,Q.current=!1,V.current=null,ce.current=null,B.current=!1,ae(!1),Re(!1),ln(!1),Ae(null),en(!1),fe.current=null,de(!1),ve(null),xe(null),ze(null),ye(null),L("idle"),ge(null),te.current=null,le.current=void 0,Fe(!1))},[U,h]),n.useEffect(()=>{const t=()=>{if(Z&&D==="pending_pix"||B.current)return;T.current+=1,(D==="approved"||D==="expired")&&(de(!1),ve(null),xe(null),ze(null),L("idle"));const i=u.getItem(R.appliedCoupon),c=hn.getPendingCatalog();zn.current=null,tt.current=null,Ce(i),Oe(i||c?.catalogCode||""),pe(u.getItem(R.appliedCouponOwner)||""),Ie(Rt()),nt(c),_e(i?"valid":"idle"),at(dt())};return window.addEventListener(It,t),()=>window.removeEventListener(It,t)},[Z,D]);const Ue=n.useCallback((t,i=g,c=s)=>{const x=ct(r?.isVIP,r?.validadeAcesso),v=k=>c.find(H=>H.code===k.code)||c.find(H=>(H.variants||[]).some(re=>re.code===k.code))||c.find(H=>H.id===k.parentCode),p=(k,H)=>{if(k.isRepurchase||Number(k.lockedPrice)>0)return Number(k.preco)||0;if(k.licenca&&typeof k.preco=="number"&&k.preco>0){if(k.licenca.precoPix!==void 0){const gn=Number(k.licenca.precoPromocao),rn=gn>0&&gn<k.licenca.precoPix?gn:k.licenca.precoPix;return H?Math.min(k.licenca.precosVip?.[Ra()]??rn,rn):rn}return H&&k.licenca.precoVip?k.licenca.precoVip:k.licenca.precoPromocao&&k.licenca.precoPromocao<k.preco?k.licenca.precoPromocao:k.preco}const re=v(k),On=re?Oa.price({...re,code:k.code},H):0;return On>0?On:Number(k.preco)||0},z=a.map(k=>({...k,preco:p(k,!1),precoVip:p(k,x)})),_=qa(z,t,i&&!!S&&!!t),G=z.map(k=>{const H=Ya(k,s),re=k.licenca?`Plano: ${k.licenca.nome}${k.licenca.tempoUso?" ("+k.licenca.tempoUso+")":""}`:"";return{type:"item",data:{...k,nome:Ha(k,H),imagem:H?.imagemCapaUrl||H?.imagem||k.imagem,meta:re||Qa(H)}}}),se=a.map((k,H)=>({...k,preco:_.items[H].paidCents/100})),qn=_.paidCents/100,ne=(_.paidCents+_.couponDiscountCents)/100;return{itemsToRender:G,proportionalCart:se,totalOriginal:_.publicCents/100,totalDiscount:_.vipDiscountCents/100,vipDiscount:_.vipDiscountCents/100,couponBaseTotal:ne,couponDiscount:_.couponDiscountCents/100,couponDiscountRate:ne>0?Number((_.couponDiscountCents/ne).toFixed(2)):0,finalTotal:qn,couponEligible:_.couponEligible}},[a,s,S,r?.isVIP,r?.validadeAcesso,$n,g]),[ft,Ut]=n.useState(null),Wn=n.useMemo(()=>Ue(P),[Ue,P]);n.useEffect(()=>{if(!(g||V.current||B.current)){if(T.current+=1,S){const t=Ue(P,!0).finalTotal;Math.abs(t-Wn.finalTotal)>.009&&ge({previousTotal:t,nextTotal:Wn.finalTotal})}Ce(null),Oe(""),pe(""),_e("idle"),at(""),u.removeItem(R.appliedCoupon),u.removeItem(R.appliedCouponOwner),u.removeItem(R.refToken)}},[g,S,Ue,P,Wn.finalTotal,D]);const{itemsToRender:Kt,proportionalCart:Jt,totalOriginal:Gt,totalDiscount:Ht,vipDiscount:Qt,couponBaseTotal:Yt,couponDiscount:Zt,couponDiscountRate:ea,finalTotal:Ln,couponEligible:En}=Z&&ft?ft:Wn;n.useEffect(()=>{if(r){const t={nome:r.nome,email:r.email,cpf:r.cpf||""};me.current=t,kn(t)}},[r?.nome,r?.email,r?.cpf]),n.useEffect(()=>{if(a.length===0||!r)return;let t="";try{t=u.getSessionItem("skull_checkout_express")||(u.getSessionItem("skull_vip_express")==="1"?"vip":"")}catch{t=""}if(!t)return;const i=a.length===1&&St({code:a[0].code,nome:a[0].nome,id:a[0].parentCode||a[0].code}),c=a.every(v=>v.isRepurchase);if(t==="vip"&&!i||t==="repurchase"&&!c)return;!!(r.cpf&&String(r.cpf).replace(/\D/g,"").length>=11)&&w===1&&D==="idle"&&M(3);try{u.removeSessionItem("skull_checkout_express"),u.removeSessionItem("skull_vip_express")}catch{}},[a,r?.email,r?.cpf]),n.useEffect(()=>{if(!(!r?.email||D!=="idle"||Z||V.current||B.current))try{const t=u.getJSON("skull_pending_payment",null);if(!t?.id||!t?.email||String(t.email).trim().toLowerCase()!==String(r.email).trim().toLowerCase())return;if(t.cartSignature&&ie&&t.cartSignature!==ie){u.removeItem("skull_pending_payment");return}const c=typeof t.expiresAt=="number"&&Number.isFinite(t.expiresAt)&&t.expiresAt<=Date.now();fe.current={qrCode:String(t.qrCode||""),qrCodeBase64:String(t.qrCodeBase64||"")},V.current=String(t.id),ce.current=t.cartSignature||ie||null,de(t.metodoPagamento==="cartao"),xe({id:String(t.id),qrCode:"",qrCodeBase64:""}),ze(typeof t.expiresAt=="number"?t.expiresAt:null),M(3),en(!1),L(c?"expired":"pending_pix"),c&&(fe.current=null,u.setJSON("skull_pending_payment",{...t,qrCode:"",qrCodeBase64:""}))}catch{}},[r?.email,D,Z,ie]),n.useEffect(()=>{if(!(D!=="pending_pix"||!V.current)&&ie){if(!ce.current){ce.current=ie;return}if(ce.current!==ie){ce.current=null,V.current=null,ke.current=null,y.current+=1,Q.current=!1,B.current=!1,Re(!1),ge(null),te.current=null,L("idle"),ae(!1),ze(null),M(1),de(!1),ve(null),xe(null),ye(null);try{u.removeItem("skull_pending_payment")}catch{}}}},[D,ie]),n.useEffect(()=>{if(!Se){je("");return}const t=()=>{const c=Se-Date.now();if(c<=0){if(je("Expirado"),D==="pending_pix"&&!Ne&&!cn){L("expired"),fe.current=null,xe(z=>z?{...z,qrCode:"",qrCodeBase64:""}:null);const p=u.getJSON("skull_pending_payment",null);p&&u.setJSON("skull_pending_payment",{...p,qrCode:"",qrCodeBase64:""})}return}const x=Math.floor(c/6e4),v=Math.floor(c%6e4/1e3);je(`${String(x).padStart(2,"0")}:${String(v).padStart(2,"0")}`)};t();const i=setInterval(t,1e3);return()=>clearInterval(i)},[Se,D,Ne,cn]);const ht=C&&(Te||D==="pending_pix");n.useEffect(()=>(_t(ht),wt(Te||!!Je),()=>{_t(!1),wt(!1)}),[ht,Te,Je]),n.useEffect(()=>()=>{nn.current&&clearTimeout(nn.current)},[]);const bt=n.useCallback(()=>{try{const t=new AudioContext,i=(c,x,v,p=.3)=>{const z=t.createOscillator(),_=t.createGain();z.connect(_),_.connect(t.destination),z.frequency.value=c,z.type="sine",_.gain.setValueAtTime(p,t.currentTime+x),_.gain.exponentialRampToValueAtTime(.001,t.currentTime+x+v),z.start(t.currentTime+x),z.stop(t.currentTime+x+v)};i(880,0,.12,.4),i(1100,.08,.12,.35),i(1320,.16,.18,.3),i(1760,.24,.4,.25),setTimeout(()=>t.close(),1500)}catch{}},[]),Tn=n.useCallback(async t=>{if(A.current.active){V.current=null,tn.current=!1,Pn.current=0,ce.current=null,ke.current=null,u.removeItem("skull_payment_attempt"),He(null),Ae(null),bt(),jt("success"),L("approved"),o([]),ae(!1),B.current=!1;try{u.setJSON(R.userCart,[])}catch{}try{u.removeItem("skull_pending_payment")}catch{}u.removeItem(R.refToken),u.removeItem(R.appliedCoupon),u.removeItem(R.appliedCouponOwner),u.removeItem(R.appliedCouponCatalog),u.removeItem(R.pendingAffiliateCatalog),Ce(null),Ie(null),nt(null),za(()=>import("./StoreSyncCoordinator.MGFN4MNr.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url).then(i=>i.StoreSyncCoordinator.broadcast({type:"orders_updated",email:me.current.email})).catch(()=>{}),d(t)}},[o,d,bt]);n.useEffect(()=>{qe.current=Tn},[Tn]),n.useEffect(()=>{const t=V.current;if(D==="pending_pix"&&t?.startsWith("TEST-PIX-")&&Cn==="Expirado"){V.current=null,L("expired");return}(D==="pending_pix"||D==="expired")&&t&&b.some(i=>String(i.numeroPedido)===t)&&qe.current()},[D,b,Cn]);const Rn=n.useCallback((t=me.current)=>t.nome.trim()?Ea(t.email)?Ct(t.cpf)?!0:(l("CPF inválido.","erro"),!1):(l("Use um e-mail válido.","erro"),!1):(l("Preencha seu nome.","erro"),!1),[l]),mn=n.useCallback(()=>{if(!r)return j?.(),!1;if(!P&&O.current!==null)return!1;const t=h();if(Va.isCheckoutProfileComplete(r))return!0;const i=()=>{Vn(Nt(me.current.cpf||""));const c=Pa(r.telefone);yn(c.ddi),Be(c.numero),Ye(null),$e(null),Pe(null),Fe(!0)};if(!P){O.current=t;const c=f(),x=()=>c()&&t===J.current;return Et.getPolicy().then(v=>{x()&&(v?i():l("Política de afiliados indisponível. Tente novamente após atualizar a loja.","erro"))}).catch(()=>{x()&&l("Política de afiliados indisponível. Tente novamente após atualizar a loja.","erro")}).finally(()=>{x()&&(O.current=null)}),!1}return i(),!1},[r,j,P,f,l,h]),vt=n.useCallback(()=>a.some(t=>t.code!=="360"&&Da(t,b,r)==="owned")?{ok:!1,reason:"Há um produto com acesso ativo neste carrinho. Acesse sua coleção ou remova o produto antes de continuar."}:Fa.assertCheckoutReady(a,s,me.current,ct(r?.isVIP,r?.validadeAcesso)),[a,s,r,b]),Xn=!a.some(t=>Number(t.lockedPrice)>0),pn=n.useCallback(async t=>{if(!A.current.active||V.current||B.current||Q.current)return;if(!I&&a.some(ne=>St({...ne,id:ne.parentCode||ne.code}))){l("Novas adesões VIP estão indisponíveis. Remova o plano do carrinho para continuar.","erro");return}if(be&&te.current!==be.nextTotal)return;const i=f(),c=++y.current,x=()=>i()&&c===y.current,v=Le.current,p=T.current,z=me.current;if(!Rn(z))return;const _=vt();if(!_.ok){const ne=_.reason||"Não foi possível validar seu carrinho.";ye(ne),l(ne,"erro");return}const G=Ue(P),se=t?.metodoPagamento||"pix",qn=se==="pix"&&Xn;B.current=!0,ye(null),ae(!0),L("processing");try{if(!qn&&!Me.isMockMode&&Mn.getCatalogFreshness()!=="live"){const oe=await Mn.waitForLiveCatalogSync(2e4);if(!x())return;if(!oe.ok)throw new Error("Não foi possível confirmar preços e disponibilidade atuais no servidor. Tente novamente em instantes.");if(oe.changed.includes("products")&&Array.isArray(oe.produtos)&&oe.produtos.length>0){const Ke=oe.produtos;if(a.find(yt=>{const st=String(yt.code||"").trim(),lt=String(yt.parentCode||"").trim();return!Ke.some(fn=>fn.code===st||fn.id===st||lt&&(fn.code===lt||fn.id===lt)||Array.isArray(fn.variants)&&fn.variants.some(ka=>String(ka.code||"").trim()===st))}))throw new Error("Um ou mais itens do carrinho tiveram a disponibilidade alterada no servidor. Revise o carrinho antes de continuar.");const xn=Ue(P,g,Ke);if(Math.abs(xn.finalTotal-G.finalTotal)>.009&&te.current!==xn.finalTotal){le.current=t,ge({previousTotal:G.finalTotal,nextTotal:xn.finalTotal}),L("idle"),ae(!1),B.current=!1;return}}}const ne=g&&!P&&(!qn||!!S),k=ne?await Et.getPolicy(!0):P;if(!x())return;const H=Le.current;if(v.cart!==H.cart||v.products!==H.products||v.purchasedItems!==H.purchasedItems||v.appliedCoupon!==H.appliedCoupon||v.isVIP!==H.isVIP||v.pricingRevision!==H.pricingRevision||p!==T.current||JSON.stringify(z)!==JSON.stringify(me.current)){L("idle"),ae(!1),B.current=!1;return}if(ne&&!k)throw new Error("Política de afiliados indisponível.");if(g!==Jn.get().affiliateEnabled||I!==Jn.get().vipEnabled){L("idle"),ae(!1),B.current=!1;return}const re=Ue(k);if(Math.abs(re.finalTotal-G.finalTotal)>.009&&te.current!==re.finalTotal){le.current=t,ge({previousTotal:G.finalTotal,nextTotal:re.finalTotal}),L("idle"),ae(!1),B.current=!1;return}te.current=null;const On=t?.parcelas||1;if(re.finalTotal<=0)throw new Error("Esta configuração zera o pedido. Solicite atendimento para concluir a aquisição gratuita.");const gn=se==="cartao"?gt(re.finalTotal):re.finalTotal,rn=JSON.stringify([z.email,se,gn,S,k?.revision,re.proportionalCart.map(oe=>[oe.code,oe.licenca]),On]);if(ke.current?.fingerprint!==rn){const oe=u.getJSON("skull_payment_attempt",null);ke.current=oe?.fingerprint===rn&&typeof oe.key=="string"?oe:{fingerprint:rn,key:typeof crypto.randomUUID=="function"?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),Ke=>Ke.toString(16).padStart(2,"0")).join("")},u.setJSON("skull_payment_attempt",ke.current)}const $=await Ee.createPixPayment({email:z.email,nome:z.nome,cpf:z.cpf.replace(/\D/g,""),valor:gn,valorBase:re.couponBaseTotal,itens:re.proportionalCart,codigoCupom:g?S:null,descontoCupom:re.couponDiscount,affiliatePolicyRevision:k?.revision,metodoPagamento:se,cotacaoPixSoberana:qn,parcelas:On,card:t?.card,attemptKey:ke.current?.key,refToken:g?u.getItem(R.refToken):null});if(!x()){c===y.current&&(L("idle"),ae(!1),B.current=!1);return}if($.sucesso){if(se==="cartao"&&$.cardPayment!==!0)throw new Error("O gateway não oferece o pagamento integrado. Atualize o gateway antes de continuar.");de(se==="cartao"),vn(se==="cartao"&&t?.card?t.card.amountCents/100:null),ve(se==="cartao"&&$.cardChallenge||null),ge(null),Ut(re);const oe=$.expiraEm?Date.parse(String($.expiraEm)):NaN,Ke=Number.isFinite(oe)&&oe>Date.now();if(fe.current=Ke?null:{qrCode:$.qrCode||"",qrCodeBase64:$.qrCodeBase64||""},en(!1),xe({qrCode:Ke&&$.qrCode||"",qrCodeBase64:Ke&&$.qrCodeBase64||"",id:$.idPagamento}),($.aprovado===!0||$.delivery===void 0&&($.statusInterno==="Pago"||$.status==="approved"))&&$.delivery!=="pending"&&!$.cardChallenge){ae(!1),B.current=!1,await qe.current($);return}V.current=$.idPagamento,tn.current=!0,Pn.current=0,Sn.current=0,ce.current=ie||null,Ae(null);const it=$.expiraEm?Date.parse(String($.expiraEm)):NaN,xn=Number.isFinite(it)?it:null;He($.financial==="approved"&&$.delivery==="pending"?"delivery":null),ze(xn),M(3),L("pending_pix"),ae(!1),B.current=!1;try{u.setJSON("skull_pending_payment",{id:$.idPagamento,qrCode:$.qrCode||"",qrCodeBase64:$.qrCodeBase64||"",email:z.email,expiresAt:xn,metodoPagamento:se,cartSignature:ie,timestamp:Date.now()})}catch{}}else{$.revisarCotacaoPix&&Mn.startSnapshotDeltaRevalidation(!0),$.finalizado===!0&&(ke.current=null,u.removeItem("skull_payment_attempt"));try{u.removeItem("skull_pending_payment")}catch{}M(1);const oe=$.mensagem||(se==="cartao"?"Não foi possível preparar o pagamento com cartão.":"Não foi possível gerar o pagamento via PIX.");ye(oe),L("idle"),ae(!1),B.current=!1,zt.reportIncident({tipo:se==="cartao"?"CHECKOUT_CARTAO_ERRO":"CHECKOUT_PIX_ERRO",mensagem:oe,detalhes:{total:Ln,itensCount:a.length,metodoPagamento:se}})}}catch(ne){if(!x()){c===y.current&&(L("idle"),ae(!1),B.current=!1);return}M(1);const k=ne instanceof Error&&/Política de afili|Esta configuração|confirmar preços e disponibilidade|disponibilidade alterada/.test(ne.message)?ne.message:t?.metodoPagamento==="cartao"?"Não conseguimos preparar o pagamento com cartão agora. Tente de novo em instantes.":"Não conseguimos gerar o PIX agora. Tente de novo em instantes.";ye(k),L("idle"),ae(!1),B.current=!1,zt.reportIncident({tipo:t?.metodoPagamento==="cartao"?"CHECKOUT_CARTAO_ERRO":"CHECKOUT_PIX_ERRO",mensagem:ne?.message||k,stack:ne?.stack,detalhes:{total:Ln,itensCount:a.length,metodoPagamento:t?.metodoPagamento}})}},[Rn,vt,Ue,Ln,S,l,a,f,P,be,g,I,Xn]),na=n.useCallback(async()=>{be&&(te.current=be.nextTotal,await pn(le.current))},[be,pn]),ta=n.useCallback(()=>{te.current=null,ge(null),M(1)},[]),aa=n.useCallback(async t=>{t?.preventDefault(),t?.stopPropagation(),!X.current&&mn()&&(D==="expired"&&(ke.current=null,u.removeItem("skull_payment_attempt"),V.current=null,fe.current=null,en(!1),xe(null),ze(null),u.removeItem("skull_pending_payment")),await pn())},[mn,pn,D]),Un=n.useCallback(async(t,i={})=>{if(!Jn.get().affiliateEnabled||!A.current.active||V.current||B.current||X.current)return;const c=f(),x=++T.current,v=()=>c()&&x===T.current&&!V.current&&!B.current,p=Dn(t);if(!p){l("Digite um código de cupom.","erro");return}if(!P){i.silent||l("Política de afiliados indisponível. Tente novamente em instantes.","erro");return}if(!En){i.silent||l("Adicione um produto pago ao carrinho para aplicar o código.","erro");return}if(!r&&!i.allowGuestCatalog){i.silent||l("Faça login para usar cupom de desconto.","erro");return}if(r&&Dn(r.codigoAfiliado)===p){l("Cupom desativado para esta compra! Não é permitido utilizar um cupom gerado pelo seu próprio CPF/E-mail, pois viola as políticas de segurança da plataforma.","erro");return}_e("validating");try{if(!Me.isMockMode&&Mn.getCatalogFreshness()!=="live"){const G=await Mn.waitForLiveCatalogSync(2e4);if(!v())return;if(!G.ok){_e("idle"),i.silent||l("Não foi possível confirmar o catálogo com o servidor agora. Tente novamente em instantes.","erro");return}}const z=a.map(G=>String(G.code||"").trim()).filter(Boolean),_=await Ee.validateCoupon(p,r?.email,z);if(!v())return;if(_.sucesso&&_.codigoValido){if(zn.current=null,r?.email&&(Bn.current=`${p}|${r.email.trim().toLowerCase()}`),Ce(p),Oe(p),pe(_.nomeAfiliado||"Afiliado"),_e("valid"),u.setItem(R.appliedCoupon,p),u.setItem(R.appliedCouponOwner,_.nomeAfiliado||"Afiliado"),_.isCatalogCode&&Array.isArray(_.catalogCodes)&&_.catalogCodes.length>0){const G={catalogId:String(_.catalogId||""),catalogCode:p,catalogTitle:String(_.catalogTitle||""),creatorName:String(_.nomeAfiliado||"Afiliado"),requiredCodes:_.catalogCodes.map(String).filter(Boolean),catalogRevision:String(_.catalogRevision||"")};Ie(G),u.setItem(R.appliedCouponCatalog,JSON.stringify(G))}else Ie(null),u.removeItem(R.appliedCouponCatalog);i.silent||l(`Código de ${_.nomeAfiliado||"afiliado"} aplicado!`,"sucesso")}else _e("invalid"),Ce(null),pe(""),Ie(null),u.removeItem(R.appliedCoupon),u.removeItem(R.appliedCouponOwner),u.removeItem(R.appliedCouponCatalog),(!i.silent||/próprio|auto-indica/i.test(String(_.mensagem||"")))&&l(_.mensagem||"Código inválido ou expirado.","erro")}catch{if(!v())return;_e("invalid"),i.silent||l("Sem conexão para validar cupom.","erro")}},[r,l,En,P,f,a]),ra=n.useCallback(async()=>{if(!Jn.get().affiliateEnabled)return;const t=Dn(an),i=!!(ue&&t&&t===ue.catalogCode);await Un(an,{allowGuestCatalog:i})},[Un,an,ue]),An=n.useCallback(()=>{!A.current.active||V.current||B.current||(T.current+=1,S&&(zn.current=S),Bn.current=null,Ce(null),Oe(""),pe(""),Ie(null),_e("idle"),u.removeItem(R.appliedCoupon),u.removeItem(R.appliedCouponOwner),u.removeItem(R.appliedCouponCatalog))},[S]);n.useEffect(()=>{if(!g||!ue||!P||!En||a.length===0||V.current||B.current||X.current)return;const t=Dn(ue.catalogCode);if(!t||zn.current===t||S===t&&he==="valid")return;const i=new Set(a.map(v=>String(v.code||"").trim()));if(!(ue.codes.length>0&&ue.codes.every(v=>i.has(v))))return;const x=`${t}|${ie}|${U}`;tt.current!==x&&(tt.current=x,Oe(t),Un(t,{silent:!0,allowGuestCatalog:!0}))},[g,ue,P,En,a,S,he,ie,U,Un]),n.useEffect(()=>{if(!g||!r?.email||!S||D!=="idle"||V.current||B.current)return;const t=`${S}|${r.email.trim().toLowerCase()}`;if(Bn.current===t)return;Bn.current=t;const i=f(),c=++T.current,x=a.map(v=>String(v.code||"").trim()).filter(Boolean);Ee.validateCoupon(S,r.email,x).then(v=>{!i()||c!==T.current||(!v.sucesso||!v.codigoValido)&&(zn.current=S,Ce(null),pe(""),Ie(null),_e("invalid"),u.removeItem(R.appliedCoupon),u.removeItem(R.appliedCouponOwner),u.removeItem(R.appliedCouponCatalog),l(v.mensagem||"Cupom desativado para esta compra! Não é permitido utilizar um cupom gerado pelo seu próprio CPF/E-mail.","erro"))}).catch(()=>{})},[g,r?.email,S,D,a,f,l]),n.useEffect(()=>{const t=()=>{at(dt()),nt(hn.getPendingCatalog())};return t(),window.addEventListener("storage",t),()=>window.removeEventListener("storage",t)},[]);const oa=g&&ue?{code:ue.catalogCode,ownerName:ue.creatorName||dn||"Afiliado",status:S===ue.catalogCode&&he==="valid"?"applied":"detected",isApplied:S===ue.catalogCode&&he==="valid",isCatalogNotice:!0,catalogTitle:ue.title}:g&&In?{code:In,ownerName:S===In?dn:"",status:S===In&&he==="valid"?"applied":"detected",isApplied:S===In&&he==="valid"}:null;n.useEffect(()=>{a.length===0&&S&&An()},[a.length,S,An]),n.useEffect(()=>{if(!S||!Y||!Y.requiredCodes.length||Y.catalogCode!==S||V.current||B.current)return;const t=new Set(a.map(c=>String(c.code||"").trim()));Y.requiredCodes.filter(c=>!t.has(c)).length>0&&(An(),l(`O código ${S} exige o catálogo completo${Y.creatorName?` de ${Y.creatorName}`:""} e foi desativado porque um item foi removido.`,"erro"))},[a,S,Y,An,l]);const ia=n.useCallback(async t=>{if(!Se||Se<=Date.now()){l("Este código PIX não está disponível. Confira o pagamento novamente.","erro");return}const i=String(t||"").trim();if(!i)return;let c=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(i),c=!0)}catch{}if(!c)try{const x=document.createElement("textarea");x.value=i,x.setAttribute("readonly","true"),x.style.position="fixed",x.style.opacity="0",document.body.appendChild(x),x.select(),x.setSelectionRange(0,i.length),c=document.execCommand("copy"),x.remove()}catch{}c?(jt("success"),We(!0),nn.current&&clearTimeout(nn.current),nn.current=setTimeout(()=>We(!1),2e3)):l("Toque no campo do código PIX para selecionar e copiar manualmente.","erro")},[l,Se]),sa=n.useCallback(async t=>{if(t?.preventDefault(),!Z?.id||Q.current||!A.current.active||V.current!==Z.id)return;const i=f(),c=Z.id,x=y.current,v=()=>i()&&x===y.current&&V.current===c;Q.current=!0,Re(!0);try{const p=await Ee.simulatePixPaymentTest(Z.id);if(!v())return;p.sucesso?Tn():l(p.mensagem||"Erro na simulação.","erro")}catch{v()&&l("Erro ao processar.","erro")}finally{i()&&x===y.current&&(Q.current=!1,Re(!1))}},[Z,l,Tn,f]),Kn=n.useCallback(async(t=!1)=>{const i=Z?.id;if(!i||Q.current||!jn.current||!A.current.active||V.current!==i||i.startsWith("TEST-PIX-")||i.startsWith("MOCK-CARD-"))return!0;const c=f(),x=y.current,v=()=>c()&&jn.current&&x===y.current&&V.current===i;Q.current=!0,t||Re(!0);try{const p=await Ee.verifyPixPayment(i,{modo:t?"auto":"ativo"});if(!v())return!0;if(!p?.sucesso)throw new Error(p?.mensagem||"Não foi possível consultar o pagamento.");const z=p.financial==="approved"||p.aprovado===!0||p.finalizado===!0;if(en(z),He(p.financial==="approved"&&p.delivery==="pending"?"delivery":["disputed","partial_refund"].includes(p.financial)&&p.delivery!=="available"?"review":null),p.aprovado===!0)await qe.current(p);else if(p.finalizado)V.current=p.statusInterno==="Expirado"?i:null,ke.current=null,u.removeItem("skull_payment_attempt"),fe.current=null,p.statusInterno==="Expirado"?u.setJSON("skull_pending_payment",{id:i,email:r?.email,expiresAt:Date.now()-1}):u.removeItem("skull_pending_payment"),xe(_=>_?{..._,qrCode:"",qrCodeBase64:""}:null),L(p.statusInterno==="Devolvido"?"reversed":p.statusInterno==="Recusado"?"rejected":"expired");else{p.cardPayment&&p.cardChallenge&&!z&&(de(!0),ve(G=>G?.url===p.cardChallenge?.url&&G?.creq===p.cardChallenge?.creq?G:p.cardChallenge||null));const _=p.expiraEm?Date.parse(String(p.expiraEm)):NaN;if(Number.isFinite(_)&&(ze(_),_>Date.now()&&p.qrCode&&!z&&(fe.current={qrCode:p.qrCode,qrCodeBase64:p.qrCodeBase64||""}),_>Date.now()&&fe.current&&!z)){const G=fe.current;fe.current=null,xe({id:i,...G})}z&&xe(G=>G?{...G,qrCode:"",qrCodeBase64:""}:null),t||Ae("Ainda aguardando a confirmação. Sua coleção será atualizada após o processamento.")}return!0}catch(p){return console.error("Falha ao carregar o pagamento registrado.",p),v()&&Ae("Não foi possível consultar agora. Tente novamente em instantes."),!1}finally{c()&&x===y.current&&(Q.current=!1,Re(!1))}},[Z?.id,f,r?.email]),la=n.useCallback(async t=>{t?.preventDefault(),await Kn(!1)},[Kn]);n.useEffect(()=>{if(!C||!r?.email||!Z?.id||!["pending_pix","expired"].includes(D)||cn)return;let t=!1,i=!1,c=0,x;const v=async()=>{if(t||i||document.visibilityState==="hidden"||navigator.onLine===!1)return;i=!0;const z=await Kn(!0);i=!1,c=z?0:c+1,!t&&D==="pending_pix"&&(x=setTimeout(v,c?Math.min(6e4,1e4*2**c):1e4))},p=()=>{clearTimeout(x),v()};return document.addEventListener("visibilitychange",p),window.addEventListener("online",p),v(),()=>{t=!0,clearTimeout(x),document.removeEventListener("visibilitychange",p),window.removeEventListener("online",p)}},[C,r?.email,Z?.id,D,cn,Kn]);const ca=n.useCallback(()=>{h(),y.current+=1,X.current=!1,E.current+=1,V.current=null,tn.current=!1,Pn.current=0,ce.current=null,Q.current=!1,Re(!1),Ae(null),ge(null),te.current=null,B.current=!1,L("idle"),ae(!1),ze(null),M(1),de(!1),ve(null),xe(null),ye(null),B.current=!1;try{u.removeItem("skull_pending_payment")}catch{}},[h]),kt=n.useCallback(async t=>{if(!S)return!0;const i=f(),c=T.current,x=y.current,v=()=>i()&&c===T.current&&x===y.current;L("processing");try{const p=a.map(_=>String(_.code||"").trim()).filter(Boolean),z=await Ee.validateCoupon(S,t||void 0,p);return v()?!z.sucesso||!z.codigoValido?(Ce(null),pe(""),Ie(null),u.removeItem(R.appliedCoupon),u.removeItem(R.appliedCouponOwner),u.removeItem(R.appliedCouponCatalog),l(z.mensagem||"Cupom desativado para esta compra! Não é permitido utilizar um cupom gerado pelo seu próprio CPF/E-mail, pois viola as políticas de segurança da plataforma.","erro"),L("idle"),!1):(L("idle"),!0):!1}catch{return v()&&(l("Falha de conexão. Verifique a internet.","erro"),L("idle")),!1}},[S,l,f,a]),un=n.useCallback(async t=>{if(!A.current.active||X.current||B.current||V.current||Q.current)return;X.current=!0;const i=++E.current,c=f(),x=y.current,v=Le.current.revision,p=T.current,z=me.current;try{if(!Rn(z))return;const se=(t?.metodoPagamento||"pix")==="pix"&&Xn||(!S||he==="valid")||await kt(z.email);if(!c()||x!==y.current)return;if(!se||v!==Le.current.revision||p!==T.current||JSON.stringify(z)!==JSON.stringify(me.current)){L("idle");return}de(t?.metodoPagamento==="cartao"),ve(null),ye(null),await pn(t)}finally{c()&&i===E.current&&(X.current=!1)}},[Rn,kt,pn,f,Xn,S,he]),da=n.useCallback(async()=>{if(!r){j?.();return}mn()&&await un()},[r,j,mn,un]),ma=n.useCallback(async t=>{if(!mn()){le.current=t;return}await un(t)},[mn,un]),ot=n.useCallback(()=>{we||(h(),Ye(null),$e(null),Pe(null),Fe(!1))},[we,h]),pa=n.useCallback(t=>{Vn(Nt(t)),_n&&Ye(null),Ze&&Pe(null)},[_n,Ze]),ua=n.useCallback(t=>{Be(Pt(t,Ve)),wn&&$e(null),Ze&&Pe(null)},[Ve,wn,Ze]),ga=n.useCallback(t=>{yn(t),Be(i=>Pt(i,t)),$e(null),Pe(null)},[]),xa=n.useCallback(async()=>{if(!A.current.active||K.current)return;if(!r){ot(),j?.();return}if(!Ct(sn)){Ye("Informe um CPF válido para continuar.");return}if(!Ta(Qe,Ve)){$e("Informe um WhatsApp válido para continuar.");return}h();const t=f(),i=Le.current.revision;K.current=!0,ln(!0),Ye(null),$e(null),Pe(null);try{const c=await Ba.completeCheckoutProfile(r,{cpf:sn,whatsapp:Qe,ddi:Ve});if(!t())return;if(!c?.sucesso||!c.cpf||!c.telefone){Pe(c?.mensagem||"Não foi possível concluir seu cadastro. Tente novamente.");return}const x={...me.current,cpf:c.cpf};if(me.current=x,kn(x),F?.({cpf:c.cpf,telefone:c.telefone}),!t())return;Fe(!1);const v=i===Le.current.revision;l(v?"Cadastro concluído com segurança. Continuando sua compra...":"Cadastro concluído com segurança. Revise seu carrinho para continuar.","sucesso"),v&&await un(le.current)}catch{if(!t())return;Pe("Não foi possível concluir seu cadastro. Verifique sua conexão e tente novamente.")}finally{t()&&(K.current=!1,ln(!1))}},[r,sn,Qe,Ve,ot,j,F,l,un,f,h]),fa=n.useCallback(()=>{V.current||B.current||X.current||(h(),w===3&&(D!=="idle"&&(L("idle"),ae(!1)),ye(null),M(1)))},[w,D,h]),ha=n.useCallback(()=>{ye(null)},[]),ba=n.useCallback(t=>o(a.filter(i=>i.code!==t)),[a,o]),va=n.useCallback(t=>{const i=t.map(c=>c.code);o(a.filter(c=>!i.includes(c.code)))},[a,o]);return{checkoutStep:w,status:D,isSubmitting:Te,isProfileCompletionOpen:Qn,profileCpf:sn,profileWhatsappDdi:Ve,profileWhatsapp:Qe,profileCpfError:_n,profileWhatsappError:wn,profileCompletionError:Ze,isCompletingProfile:we,pixData:Z,pixExpiresAt:Se,pixCountdown:Cn,isVerifying:Yn,paymentCheckFeedback:Zn,pixError:et,clearPixError:ha,pixCopied:Nn,paymentProcessing:Ge,pixTestMode:tr,cardAvailable:W,isCardPayment:Ne,cardChargeTotal:bn,cardChallenge:Je,cardPublicKey:Gn,couponInput:an,setCouponInput:Oe,couponStatus:he,setCouponStatus:_e,couponOwnerName:dn,appliedCoupon:S,couponDiscountRate:ea,affiliateReferral:oa,itemsToRender:Kt,proportionalCart:Jt,totalOriginal:Gt,totalDiscount:Ht,vipDiscount:Qt,couponBaseTotal:Yt,couponDiscount:Zt,couponEligible:g&&En,finalTotal:Ln,policyChange:be,handleConfirmPolicyChange:na,handleCancelPolicyChange:ta,handlePaymentSuccess:Tn,handleGeneratePix:aa,handleApplyCoupon:ra,handleRemoveCoupon:An,handleCopyPixCode:ia,handleSimulatePixPayment:sa,handleCheckPaymentStatus:la,handleCancelPix:ca,handleStartCheckout:da,handlePayWithPix:ma,handleBackStep:fa,handleProfileCpfChange:pa,handleProfileWhatsappChange:ua,handleProfileWhatsappDdiChange:ga,handleCompleteProfile:xa,handleCloseProfileCompletion:ot,removeItem:ba,removeGroup:va,validateForm:Rn}}const ir=({id:a,amount:o,publicKey:s="",disabled:r=!1,defaultHolderName:b="",defaultEmail:d="",defaultDocument:F="",onToken:j,onReadyChange:l})=>{const N=Me.isMockMode,C=n.useRef(j);C.current=j;const P=n.useRef(null),g=n.useRef({number:N,expiry:N,cvv:N}),[I,U]=n.useState(""),[A,f]=n.useState(""),[T,y]=n.useState(0),[X,E]=n.useState(()=>typeof document<"u"&&document.documentElement.classList.contains("dark")?"dark":"light"),[K,J]=n.useState(!N),[O,h]=n.useState({}),Q=String(F||"").replace(/\D/g,"").slice(0,14),[V,ce]=n.useState(Q);n.useEffect(()=>{if(typeof document>"u"||typeof MutationObserver>"u")return;const w=new MutationObserver(()=>{E(document.documentElement.classList.contains("dark")?"dark":"light")});return w.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),()=>w.disconnect()},[]),n.useEffect(()=>{ce(Q)},[Q]),n.useEffect(()=>{let w=!0,M;if(U(""),f(""),h({}),g.current={number:N,expiry:N,cvv:N},J(!N),l(N),!N){const W=q=>{w&&(J(!1),U(q),console.error("[Cartão] Campos seguros indisponíveis."))};Ee.mountInlineCardForm({id:a,amount:o,publicKey:s,onToken:q=>w?C.current(q):void 0,onReady:()=>{w&&(J(!1),l(!0))},onError:W,onValidationError:q=>{w&&f(q)},onCardStateChange:q=>{w&&h(Ne=>({...Ne,...q}))},onFieldsValidityChange:q=>{w&&(g.current=q,q.number&&q.expiry&&q.cvv&&f(""))}}).then(q=>{w?M=q:q()}).catch(q=>W(q instanceof Error?q.message:"Não foi possível preparar o cartão."))}return()=>{w=!1,M?.(),l(!1)}},[a,o,s,N,T,X,l]),n.useEffect(()=>{const w=P.current;if(!w)return;const M=W=>{const q=ve=>w.querySelector(`#${a}-${ve}`)?.value?.trim()||"",Ne=q("document").replace(/\D/g,""),de=q("document-type")||"CPF",bn=q("holder"),vn=q("email");if(!N){if(!g.current.number){W.preventDefault(),f("Informe um número de cartão válido.");return}if(!g.current.expiry){W.preventDefault(),f("Informe uma data de validade válida (MM/AA).");return}if(!g.current.cvv){W.preventDefault(),f("Informe o código de segurança (CVV) do cartão.");return}}if(bn.length<3){W.preventDefault(),f("Informe o nome completo impresso no cartão.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vn)){W.preventDefault(),f("Informe um e-mail válido do titular do cartão.");return}const Je=de==="CNPJ"?14:11;if(Ne.length!==Je){W.preventDefault(),f(de==="CNPJ"?"Informe um CNPJ válido com 14 números.":"Informe um CPF válido com 11 números.");return}if(!N&&o<.5){W.preventDefault(),f("O valor mínimo para pagamento no cartão não foi atingido. Use Pix para concluir este pedido.");return}f("")};return w.addEventListener("skull:card-validate",M),()=>w.removeEventListener("skull:card-validate",M)},[a,N,o]);const ie=At(o),be=O.paymentMethodName||(N?"Visa":""),ge=(w,M,W="text",q="")=>e.jsxs("div",{className:"yp-form-group",children:[e.jsx("label",{className:"yp-label",htmlFor:`${a}-${w}`,children:M}),e.jsx("input",{id:`${a}-${w}`,className:"yp-input",type:W,defaultValue:q,autoComplete:"off",onInput:()=>{A&&f("")},required:!0})]}),le=(w,M)=>e.jsxs("div",{className:"yp-form-group",children:[e.jsx("label",{className:"yp-label",htmlFor:`${a}-${w}`,children:M}),e.jsxs("select",{id:`${a}-${w}`,className:"yp-input",onChange:()=>{A&&f("")},required:!0,children:[w==="installments"&&ie.map(W=>e.jsx("option",{value:W.installments,children:W.label},W.installments)),N&&w==="issuer"&&e.jsx("option",{value:"mock",children:"Banco de teste"}),N&&w==="document-type"&&e.jsx("option",{value:"CPF",children:"CPF"})]})]}),te=(w,M,W)=>e.jsxs("div",{className:"yp-form-group",children:[e.jsx("span",{id:`${a}-${w}-label`,className:"yp-label",children:M}),e.jsx("div",{id:`${a}-${w}`,className:"yp-input yp-secure-field",role:"group","aria-labelledby":`${a}-${w}-label`,children:N?W:null})]});return e.jsxs("form",{ref:P,id:a,className:"yp-card-section","aria-label":"Formulário de cartão de crédito",onSubmit:N?w=>{if(w.preventDefault(),r)return;const M=w.currentTarget,W=q=>M.querySelector(`#${a}-${q}`)?.value||"";C.current({amountCents:Math.round(o*100),token:"MOCK-CARD-TOKEN",paymentMethodId:"visa",issuerId:"mock",installments:Number(W("installments")||1),email:W("email"),identificationType:"CPF",identificationNumber:W("document").replace(/\D/g,"")})}:void 0,children:[be&&e.jsx("div",{className:"yp-card-brand-row",children:e.jsxs("span",{className:"yp-mp-brand-pill","data-brand":O.paymentMethodId||"card",children:[O.paymentMethodThumbnail?e.jsx("img",{src:O.paymentMethodThumbnail,alt:"",width:20,height:14}):null,e.jsx("span",{children:be.toUpperCase()})]})}),N&&e.jsx("p",{className:"ml-stage-copy",children:"Simulação local: cartão fictício. Não informe dados reais."}),!N&&K&&!I&&e.jsx("p",{className:"ml-stage-copy",role:"status","aria-live":"polite",children:"Carregando campos seguros…"}),e.jsxs("fieldset",{className:"yp-card-inputs",disabled:r,children:[te("number","Número do cartão","4111 •••• •••• 1111"),ge("holder","Nome no cartão","text",b),e.jsxs("div",{className:"yp-form-row",children:[te("expiry","Validade","12/30"),te("cvv","CVV","•••")]}),ge("email","E-mail do titular","email",d),e.jsxs("div",{className:"yp-form-row",children:[le("document-type","Tipo de documento"),e.jsxs("div",{className:"yp-form-group",children:[e.jsx("label",{className:"yp-label",htmlFor:`${a}-document`,children:"CPF ou CNPJ do titular"}),e.jsx("input",{id:`${a}-document`,className:"yp-input",type:"text",inputMode:"numeric",maxLength:14,value:V,placeholder:"Somente números",autoComplete:"off",onChange:w=>{ce(w.target.value.replace(/\D/g,"").slice(0,14)),A&&f("")},required:!0})]})]}),le("issuer","Banco emissor"),le("installments","Parcelamento")]}),I&&e.jsxs("div",{className:"ml-warning",role:"alert",children:[e.jsx("span",{children:I}),e.jsx("button",{type:"button",className:"ml-link-button",onClick:()=>y(w=>w+1),children:"Tentar novamente"})]}),!I&&A&&e.jsx("div",{className:"ml-warning",role:"alert",children:e.jsx("span",{children:A})})]})},sr=({challenge:a})=>{const o=n.useRef(null),s="skull-card-authentication",r=/^https:\/\/(?:[a-z0-9-]+\.)+[a-z]{2,63}(?::443)?\//i.test(a.url)&&!/\.(?:local|localhost|internal)(?::443)?\//i.test(a.url)&&/^[A-Za-z0-9_+=/-]{16,16000}$/.test(a.creq);return n.useEffect(()=>{r&&o.current?.submit()},[a.url,a.creq,r]),r?e.jsxs("section",{"aria-label":"Autenticação do banco",children:[e.jsx("p",{className:"ml-stage-copy",children:"Confirme o pagamento com seu banco abaixo."}),e.jsx("iframe",{name:s,title:"Autenticação segura do cartão",className:"yp-bank-challenge",sandbox:"allow-forms allow-scripts allow-same-origin"}),e.jsx("form",{ref:o,action:a.url,method:"post",target:s,hidden:!0,children:e.jsx("input",{type:"hidden",name:"creq",value:a.creq})})]}):e.jsx("div",{className:"ml-warning",role:"alert",children:"Não foi possível abrir a autenticação do banco. Aguarde a confirmação antes de tentar novamente."})},lr=({summary:a,cart:o,itemsToRender:s,appliedCoupon:r,couponStatus:b,couponInput:d,couponOwnerName:F,couponDiscountRate:j,couponDiscount:l,couponEligible:N,affiliateReferral:C,removeItem:P,removeGroup:g,handleApplyCoupon:I,handleRemoveCoupon:U,setCouponInput:A,setCouponStatus:f})=>{const T=Mt();return e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"ml-card ml-cart-products","aria-labelledby":"cart-products-title",children:[e.jsxs("div",{className:"ml-card__header",children:[e.jsxs("h2",{id:"cart-products-title",className:"ml-card__title",children:[e.jsx(m,{className:"fas fa-shopping-bag",style:{color:"var(--ml-trust-green)",fontSize:13}}),"Produtos selecionados"]}),e.jsxs("span",{className:"ml-card__count",children:[o.length," ",o.length===1?"item":"itens"]})]}),e.jsx("div",{className:"ml-cart-products-list",role:"list","aria-label":"Produtos do carrinho",children:s.map((y,X)=>e.jsx("div",{role:"listitem",children:e.jsx(Vt,{entry:y,removeItem:P,removeGroup:g,coupon:r?{code:r,rate:j}:null})},y.type==="group"?`g-${y.data?.id||y.data?.name||X}`:`i-${y.data?.code||y.data?.id||X}`))})]}),N&&e.jsxs("section",{className:"ml-card ml-cart-coupon","aria-labelledby":"coupon-title",children:[e.jsxs("div",{className:"ml-card__header",children:[e.jsxs("h2",{id:"coupon-title",className:"ml-card__title",children:[e.jsx(m,{className:"fas fa-shield-alt",style:{color:"var(--sk-ds-accent)",fontSize:13}}),"Cupom de desconto"]}),r&&e.jsxs("span",{className:"ml-badge ml-badge--green",children:[e.jsx(m,{className:"fas fa-check",style:{fontSize:9}}),"Aplicado"]})]}),e.jsxs("div",{className:"ml-coupon",children:[C&&e.jsxs("div",{className:`ml-affiliate-referral ml-affiliate-referral--${C.status}`,children:[e.jsx("div",{className:"ml-affiliate-referral__icon",children:e.jsx(m,{className:C.isApplied?"fas fa-check":"fas fa-handshake"})}),e.jsxs("div",{className:"ml-affiliate-referral__body",children:[e.jsx("strong",{children:C.isApplied?String(C.ownerName||"Seu afiliado")+" garantiu seu desconto":C.isCatalogNotice?`Catálogo de ${C.ownerName||"Afiliado"}${C.catalogTitle?` — ${C.catalogTitle}`:""}`:"Cupom de Afiliado Disponível"}),e.jsx("p",{children:C.isCatalogNotice?C.isApplied?e.jsxs(e.Fragment,{children:["Código ",e.jsx("span",{className:"font-mono font-bold",children:C.code})," aplicado automaticamente com todos os itens do catálogo. Mantenha todos os itens no carrinho para preservar o desconto."]}):e.jsxs(e.Fragment,{children:["Código ",e.jsx("span",{className:"font-mono font-bold",children:C.code})," pronto para este catálogo. Mantenha todos os itens no carrinho e clique em Aplicar para ativar o desconto."]}):e.jsxs(e.Fragment,{children:["Você chegou por indicação. O desconto e o registro da comissão só valem se",e.jsx("strong",{children:" você mesmo digitar"})," o cupom no campo abaixo e clicar em aplicar (não aplicamos o código sozinhos — isso protege o histórico do afiliado e o seu). Código: ",e.jsx("span",{className:"font-mono font-bold",children:C.code})]})})]}),C.isApplied?e.jsx("span",{className:"ml-affiliate-referral__badge",children:"Ativado"}):e.jsx("button",{type:"button",onClick:()=>{A(C.code),f("idle")},className:"ml-button ml-button--secondary ml-affiliate-referral__button",children:"Preencher código"})]}),r&&b==="valid"?e.jsxs("div",{className:"ml-coupon__applied",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"ml-option-title",style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(m,{className:"fas fa-tag",style:{color:"var(--ml-trust-green)",fontSize:11}}),r,F&&e.jsxs("span",{style:{fontSize:11,color:"var(--ml-muted)",fontWeight:400},children:["— de ",F]})]}),e.jsxs("div",{className:"ml-option-desc",children:["Economia de ",e.jsxs("strong",{style:{color:"var(--ml-trust-green)"},children:[ee(l),T?` (${T.buyerDiscountPct}%)`:""]})," aplicada"]})]}),e.jsx("button",{type:"button",onClick:U,className:"ml-link-button",children:"Remover"})]}):e.jsxs("div",{children:[e.jsxs("div",{className:"ml-coupon__form",children:[e.jsx("input",{id:"coupon-input",type:"text",placeholder:"Insira seu código",value:d,autoComplete:"off",onFocus:y=>y.target.select(),onChange:y=>{A(y.target.value.toUpperCase()),b!=="idle"&&f("idle")},onKeyDown:y=>y.key==="Enter"&&I()}),e.jsx("button",{type:"button",onClick:I,disabled:!T||b==="validating"||!d.trim(),className:"ml-button ml-button--secondary",children:b==="validating"?e.jsx(m,{className:"fas fa-spinner fa-spin"}):"Aplicar"})]}),b==="invalid"&&e.jsxs("p",{className:"ml-warning",style:{marginTop:10},children:[e.jsx(m,{className:"fas fa-times-circle"}),"Código inválido ou expirado. Verifique e tente novamente."]})]})]})]}),a]})},cr=({isCheckoutLocked:a,isSubmitting:o,handlePayWithPix:s,selectedMethod:r,onMethodChange:b,cardFormId:d,onCardReadyChange:F,finalTotal:j=119.9,itemCount:l=1,totalSaved:N=0,hasVipDiscount:C=!1,pixError:P=null,onClearError:g,cardAvailable:I=!1,cardPublicKey:U,payerName:A,payerEmail:f,payerDocument:T})=>{const y=h=>{g?.(),b(h)},X=qt(),E=gt(j,X),K=At(E),J=K.length>0?K[K.length-1]:null,O=r==="cartao"?E:j;return e.jsxs("div",{className:"ml-payment-selection",children:[e.jsxs("div",{className:"ml-payment-order-bar","aria-label":"Resumo do valor",children:[e.jsxs("div",{className:"ml-payment-order-bar__info",children:[e.jsxs("span",{children:[l," ",l===1?"item":"itens"," · ",r==="cartao"?"Total no cartão":"Total no Pix"]}),N>0&&e.jsxs("small",{className:C?"ml-payment-order-bar__save is-vip":"ml-payment-order-bar__save",children:["Economia de ",ee(N)]})]}),e.jsx("strong",{children:ee(O)})]}),e.jsxs("div",{className:"yp-method-tabs",role:"radiogroup","aria-label":"Forma de pagamento",children:[e.jsxs("div",{className:`yp-method-option ${r==="cartao"?"is-selected":""}`,onClick:h=>{I&&!h.target?.closest(".yp-card-section")&&y("cartao")},children:[e.jsxs("div",{className:"yp-method-option__header",role:"radio","aria-checked":r==="cartao","aria-disabled":!I,tabIndex:I?0:-1,onClick:()=>{I&&y("cartao")},onKeyDown:h=>{I&&h.target===h.currentTarget&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),y("cartao"))},children:[e.jsxs("div",{className:"yp-method-option__left",children:[e.jsx("div",{className:"yp-method-option__radio"}),e.jsxs("div",{children:[e.jsxs("strong",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(m,{className:"fas fa-credit-card",style:{color:De("--sk-palette-cyan-38bdf8")}}),"Cartão de crédito"]}),e.jsx("div",{className:"yp-method-sub",children:I?J&&J.installments>1?e.jsxs(e.Fragment,{children:[ee(E)," · Em até ",J.installments,"x de ",ee(J.installmentValue)," sem juros"]}):e.jsxs(e.Fragment,{children:[ee(E)," · 1x sem juros no cartão"]}):e.jsx("span",{children:"Indisponível"})})]})]}),I?e.jsx("span",{className:"yp-badge-instant",style:{background:"color-mix(in srgb, var(--sk-palette-cyan-38bdf8) 12%, transparent)",color:De("--sk-palette-cyan-38bdf8"),borderColor:"color-mix(in srgb, var(--sk-palette-cyan-38bdf8) 25%, transparent)"},children:J&&J.installments>1?`Até ${J.installments}x s/ juros`:"1x s/ juros"}):e.jsx("span",{className:"yp-method-sub",children:"Indisponível"})]}),I&&r==="cartao"&&e.jsx("div",{style:{marginTop:12},children:e.jsx(ir,{id:d,amount:E,publicKey:U,disabled:o,onReadyChange:F,onToken:h=>s({metodoPagamento:"cartao",parcelas:h.installments,card:h}),defaultHolderName:A,defaultEmail:f,defaultDocument:T})}),!I&&e.jsx("div",{style:{marginTop:12,opacity:.65},children:e.jsx("p",{className:"ml-stage-copy",children:"Cartão indisponível no momento. Tente novamente mais tarde."})})]}),e.jsxs("div",{className:`yp-method-option ${r==="pix"?"is-selected":""}`,onClick:()=>y("pix"),children:[e.jsxs("div",{className:"yp-method-option__header",role:"radio","aria-checked":r==="pix",onClick:()=>y("pix"),onKeyDown:h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),y("pix"))},tabIndex:0,children:[e.jsxs("div",{className:"yp-method-option__left",children:[e.jsx("div",{className:"yp-method-option__radio"}),e.jsxs("div",{children:[e.jsxs("strong",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(m,{className:"fab fa-pix",style:{color:De("--sk-palette-teal-10b981")}}),"Pix"]}),e.jsxs("div",{className:"yp-method-sub",children:[e.jsx("strong",{style:{color:De("--sk-palette-teal-10b981")},children:ee(j)})," à vista • Liberação imediata"]})]})]}),e.jsx("span",{className:"yp-badge-instant",children:"Melhor valor"})]}),r==="pix"&&e.jsx("div",{style:{marginTop:10},children:e.jsx("p",{className:"ml-stage-copy",style:{margin:0},children:"A confirmação do Pix é instantânea. Pague pelo app do seu banco com o QR Code ou código gerado."})})]})]}),P&&e.jsxs("div",{className:"ml-warning",role:"alert",style:{marginBottom:14},children:[e.jsx(m,{className:"fas fa-exclamation-circle",style:{marginTop:2,flexShrink:0}}),e.jsx("span",{children:P})]}),a&&e.jsxs("div",{className:"ml-warning",children:[e.jsx(m,{className:"fas fa-tools"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Checkout temporariamente bloqueado."}),e.jsx("br",{}),"Estamos realizando manutenção no sistema de pagamentos. Tente novamente em breve."]})]})]})},dr=({status:a,isSubmitting:o,isVerifying:s,isPixTestMode:r,instantAccessText:b,pixData:d,pixCountdown:F,pixError:j,pixCopied:l,isCardPayment:N,cardChallenge:C,paymentProcessing:P,paymentCheckFeedback:g,handleGeneratePix:I,handleCopyPixCode:U,handleSimulatePixPayment:A,handleCheckPaymentStatus:f,handleCancelPix:T})=>{if(a==="reversed"||P)return e.jsxs("section",{className:"ml-card",role:"status",children:[e.jsx("div",{className:"ml-card__header",children:e.jsx("h2",{className:"ml-card__title",children:a==="reversed"?"Pagamento revertido":P==="delivery"?"Pagamento confirmado. Preparando sua entrega.":"Pagamento em análise"})}),a==="reversed"&&e.jsx("button",{type:"button",className:"ml-link-button",onClick:T,children:"Voltar ao carrinho"})]});if(N&&a!=="approved")return e.jsxs("section",{className:"ml-card","aria-label":"Pagamento com cartão",children:[e.jsx("div",{className:"ml-card__header",children:e.jsx("h2",{className:"ml-card__title",children:a==="expired"?"Pagamento expirado":a==="rejected"?"Cartão recusado":"Confirmando pagamento com cartão"})}),e.jsxs("div",{className:"ml-card__body sk-stack",children:[a!=="expired"&&e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"ml-stage-copy",children:a==="rejected"?"O banco recusou esta tentativa. Confira os dados ou escolha outro meio de pagamento.":"Conclua a verificação do banco abaixo. Assim que o Mercado Pago confirmar, o acesso será liberado em Minha Coleção e por e-mail."}),C&&a==="pending_pix"&&e.jsx(sr,{challenge:C}),(r||!!d?.id?.startsWith("MOCK-CARD-"))&&e.jsxs("button",{type:"button",onClick:A,disabled:s,className:"ml-button ml-button--secondary",style:{marginTop:8},children:[s?e.jsx(m,{className:"fas fa-spinner fa-spin"}):e.jsx(m,{className:"fas fa-bolt"}),"Simular aprovação do cartão"]}),!r&&!d?.id?.startsWith("MOCK-CARD-")&&a==="pending_pix"&&f&&e.jsxs("button",{type:"button",onClick:f,disabled:s,className:"ml-button ml-button--secondary",style:{marginTop:8},children:[s?e.jsx(m,{className:"fas fa-spinner fa-spin"}):e.jsx(m,{className:"fas fa-check-circle"}),e.jsx("span",{children:s?"Verificando…":"Já concluí — verificar liberação"})]}),g&&e.jsx("p",{className:"ml-stage-copy",role:"status","aria-live":"polite",style:{marginTop:6},children:g})]}),a==="expired"||a==="rejected"?e.jsx("button",{type:"button",className:"ml-link-button",onClick:T,children:"Voltar às formas de pagamento"}):e.jsx("p",{className:"ml-stage-copy",children:"Você pode fechar esta tela; a confirmação continua no Mercado Pago."})]})]});const y=r&&/^(TEST-PIX-|MOCK-PIX-)/.test(d?.id||""),X=!!(d?.qrCodeBase64&&!y),E=!!d?.qrCode;return a==="expired"?e.jsxs("section",{className:"ml-card animate-slide-up","aria-labelledby":"pix-expired-title",children:[e.jsx("div",{className:"ml-card__header",children:e.jsxs("h2",{id:"pix-expired-title",className:"ml-card__title",children:[e.jsx(m,{className:"fas fa-clock",style:{color:De("--sk-palette-orange-f59e0b"),fontSize:13}}),"Este código PIX venceu"]})}),e.jsxs("div",{className:"ml-pix-pending",children:[e.jsxs("div",{className:"ml-warning",style:{marginBottom:14,textAlign:"left"},children:[e.jsx(m,{className:"fas fa-clock",style:{marginTop:2,flexShrink:0},"aria-hidden":!0}),e.jsx("span",{children:"O prazo deste código acabou. Se você já pagou, confira o pedido e o extrato antes de gerar outro código."})]}),e.jsxs("div",{className:"ml-pix-expired-actions",children:[f&&e.jsx("button",{type:"button",className:"ml-button ml-button--secondary",onClick:f,disabled:s,children:s?"Verificando…":"Já paguei — verificar liberação"}),e.jsxs("button",{type:"button",className:"ml-button ml-button--primary",onClick:I,disabled:o,children:[e.jsx(m,{className:"fas fa-rotate-right","aria-hidden":!0}),e.jsx("span",{children:o?"Gerando…":"Gerar novo código PIX"})]}),e.jsx("button",{type:"button",className:"ml-button ml-button--secondary",onClick:T,children:e.jsx("span",{children:"Voltar ao carrinho"})})]})]})]}):a==="pending_pix"?e.jsxs("section",{className:"ml-card animate-slide-up","aria-labelledby":"pix-pending-title",children:[e.jsxs("div",{className:"ml-card__header",children:[e.jsx("h2",{id:"pix-pending-title",className:"ml-card__title",children:E?"PIX pronto para pagar":"Preparando o pagamento Pix"}),F&&e.jsx("span",{className:"ml-badge ml-badge--orange",children:F==="Expirado"?"Expirado":"Expira em "+String(F)})]}),e.jsxs("div",{className:"ml-pix-pending",children:[E&&e.jsxs("ol",{className:"ml-pix-steps","aria-label":"Como pagar com PIX",children:[e.jsxs("li",{children:[e.jsx("span",{children:"1"}),"Abra seu banco"]}),e.jsxs("li",{children:[e.jsx("span",{children:"2"}),"Escaneie ou copie"]}),e.jsxs("li",{children:[e.jsx("span",{children:"3"}),"Liberação automática"]})]}),(X||y&&E)&&e.jsx("div",{className:"ml-pix-qr",children:X?e.jsx("img",{decoding:"async",src:`data:image/png;base64,${d?.qrCodeBase64}`,alt:"QR Code Pix"}):e.jsx(Dt,{value:d?.qrCode||""})}),E&&e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"ml-page-subtitle ml-page-subtitle--center",children:"Ou use o código copia-e-cola:"}),e.jsxs("div",{className:"ml-copy-row ml-copy-row--centered",children:[e.jsx("input",{type:"text",readOnly:!0,value:d?.qrCode||"","aria-label":"Código Pix copia e cola",onClick:K=>K.target.select(),onFocus:K=>K.target.select()}),e.jsx("button",{type:"button",onClick:()=>U(d?.qrCode||""),className:"ml-button ml-button--green ml-copy-row__btn ml-copy-row__btn--centered",style:l?{opacity:.9}:void 0,children:l?e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-check"}),e.jsx("span",{children:"Código copiado!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"far fa-copy"}),e.jsx("span",{children:"Copiar código PIX"})]})})]})]}),e.jsxs("div",{className:"ml-digital-note ml-digital-note--centered",role:"status","aria-live":"polite",children:[e.jsx("span",{className:"ml-digital-note__spin","aria-hidden":"true",children:e.jsx(m,{className:s?"fas fa-spinner fa-spin":"fas fa-bolt"})}),e.jsx("span",{className:"ml-digital-note__text",children:r?"Modo teste ativo. Nenhum link real será liberado.":E?"Você pode fechar a loja após pagar. Assim que o acesso estiver liberado, enviaremos um e-mail e o produto aparecerá em Minha Coleção.":"Preparando o código Pix no Mercado Pago."})]}),r&&e.jsxs("button",{type:"button",onClick:A,disabled:s,className:"ml-button ml-button--secondary",style:{margin:"14px auto 0",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,width:"auto",minWidth:220},children:[s?e.jsx(m,{className:"fas fa-spinner fa-spin"}):e.jsx(m,{className:"fas fa-bolt"}),"Simular pagamento teste"]}),!y&&!!d?.id&&f&&e.jsxs("button",{type:"button",onClick:f,disabled:s,className:"ml-button ml-button--secondary",style:{margin:"14px auto 0",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,width:"auto",minWidth:220},children:[s?e.jsx(m,{className:"fas fa-spinner fa-spin"}):e.jsx(m,{className:"fas fa-check-circle"}),e.jsx("span",{children:s?"Verificando…":"Já paguei — verificar liberação"})]}),g&&e.jsx("p",{className:"ml-page-subtitle ml-page-subtitle--center",role:"status","aria-live":"polite",style:{marginTop:10},children:g}),e.jsxs("div",{style:{marginTop:16,textAlign:"center",display:"grid",gap:6,justifyItems:"center"},children:[e.jsx("button",{type:"button",onClick:T,className:"ml-link-button",children:"Trocar forma de pagamento ou editar carrinho"}),e.jsx("p",{className:"ml-page-subtitle ml-page-subtitle--center",style:{margin:0,fontSize:11.5},children:"Caso já tenha pago este código no banco, aguarde a confirmação automática antes de trocar."})]})]})]}):e.jsxs("section",{className:"ml-payment-card","aria-label":"Pagamento via PIX",children:[e.jsxs("div",{className:"ml-card__header",children:[e.jsxs("h2",{id:"checkout-payment-card-title",className:"ml-card__title",children:[e.jsx(m,{className:"fab fa-pix",style:{color:"var(--ml-trust-green)",fontSize:13}}),"Pague com PIX"]}),e.jsxs("span",{className:"ml-badge ml-badge--green",children:[e.jsx(m,{className:"fas fa-shield-alt",style:{fontSize:9}}),"Seguro"]})]}),e.jsxs("div",{className:"ml-pix-box",children:[e.jsx(Ft,{}),e.jsxs("div",{className:"ml-digital-note",children:[e.jsx(m,{className:"fas fa-bolt"}),e.jsxs("span",{children:[e.jsx("strong",{children:"À vista, s/juros."})," ","Aprovação em segundos — ",b]})]}),r&&e.jsxs("div",{className:"ml-test-note",children:[e.jsx(m,{className:"fas fa-flask"}),e.jsx("span",{children:"Ambiente TEST ativo: o pagamento pode ser simulado sem gerar cobrança real."})]}),e.jsx("button",{type:"button",onClick:I,disabled:o,className:"ml-button ml-button--green",style:{width:"100%",minHeight:48,borderRadius:24,fontSize:13,fontWeight:700,margin:"14px 0 0",display:"flex",alignItems:"center",justifyContent:"center",gap:8},children:o?e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-spinner fa-spin"}),e.jsx("span",{children:"Gerando QR Code..."})]}):e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-lock",style:{fontSize:12}}),e.jsx("span",{children:"Gerar QR Code PIX"})]})}),j&&e.jsxs("div",{className:"ml-warning",style:{marginTop:12},children:[e.jsx(m,{className:"fas fa-exclamation-circle"}),j]})]})]})},mr=({checkoutStep:a,totalOriginal:o,totalDiscount:s,couponDiscount:r,appliedCoupon:b,couponOwnerName:d,finalTotal:F,isTestMode:j,vipDiscount:l=0,cardSurcharge:N=0})=>{const C=s+r;return e.jsxs("aside",{className:"ml-summary","aria-label":"Resumo da compra",children:[e.jsx("div",{className:"ml-summary__header",children:e.jsxs("h3",{className:"ml-card__title",children:[e.jsx(m,{className:"fas fa-receipt",style:{color:"var(--ml-trust-green)",fontSize:13}}),"Resumo da compra"]})}),e.jsxs("div",{className:"ml-summary__body",children:[e.jsxs("div",{className:"ml-summary__row",children:[e.jsx("span",{children:"Produto(s)"}),e.jsx(Fn,{value:o,size:"sm"})]}),l>0&&e.jsxs("div",{className:"ml-summary__row ml-summary__vip-row",children:[e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:5},children:[e.jsx(m,{className:"fas fa-crown",style:{color:"var(--sk-ds-premium)",fontSize:11}}),"Desconto Clube VIP"]}),e.jsxs("strong",{className:"ml-price-vip",children:["− ",ee(l)]})]}),b&&r>0&&e.jsxs("div",{className:"ml-summary__row",children:[e.jsxs("span",{children:[e.jsxs("span",{className:"ml-summary__coupon",children:[e.jsx(m,{className:"fas fa-ticket-alt",style:{marginRight:4,fontSize:9}}),b]}),d&&e.jsxs("small",{className:"ml-summary__coupon-owner",children:["Desconto aplicado por ",d]})]}),e.jsxs("strong",{className:"ml-price-green",children:["− ",ee(r)]})]}),N>0&&e.jsxs("div",{className:"ml-summary__row",children:[e.jsx("span",{children:"Acréscimo no cartão"}),e.jsx(Fn,{value:N,size:"sm"})]}),e.jsx("div",{className:"ml-summary__line"}),e.jsxs("div",{className:"ml-summary__row ml-summary__total",children:[e.jsx("div",{children:e.jsx("strong",{style:{fontSize:15},children:a===3?"Você paga":"Total"})}),e.jsx("div",{style:{textAlign:"right"},children:e.jsx(Fn,{value:F,size:"lg"})})]}),C>0&&e.jsxs("div",{className:"ml-summary__save ml-summary__save--big",children:[e.jsx(m,{className:"fas fa-piggy-bank",style:{marginRight:6}}),"Você economiza ",ee(C)," nesta compra!"]}),e.jsxs("div",{className:"ml-summary__benefits",children:[e.jsxs("div",{className:"ml-summary__benefit-item",children:[e.jsx(m,{className:"fas fa-bolt ml-summary__benefit-icon"}),e.jsx("span",{children:"Liberação instantânea após aprovação"})]}),e.jsx("div",{className:"ml-summary__benefit-item",children:j?e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-flask ml-summary__benefit-icon"}),e.jsx("span",{children:"Modo de teste — sem cobrança real"})]}):e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-layer-group ml-summary__benefit-icon"}),e.jsx("span",{children:"Disponível em Minha Coleção"})]})})]})]})]})},pr=n.memo(({cart:a,setCart:o,onNavigateToStore:s,onViewOrders:r,onPaymentApproved:b,onUserProfileUpdated:d,onLoginRequired:F,products:j=[],user:l,showNotify:N,onOpenVip:C,onOpenCommissions:P,isActive:g=!0})=>{ja("checkout",Ja);const{platformConfig:I,purchasedItems:U,catalogSource:A,retryLiveCatalogSync:f}=Na(),T=A==="snapshot_unconfirmed",y=A==="snapshot",X=!!(I?.checkoutLocked||T),[E,K]=n.useState(!1),J=or({cart:a,setCart:o,products:j,user:l,purchasedItems:U,onPaymentApproved:b,onUserProfileUpdated:d,onLoginRequired:F,showNotify:N,paymentStepActive:E,isActive:g}),{checkoutStep:O,status:h,isSubmitting:Q,isVerifying:V,isProfileCompletionOpen:ce,profileCpf:ie,profileWhatsappDdi:be,profileWhatsapp:ge,profileCpfError:le,profileWhatsappError:te,profileCompletionError:w,isCompletingProfile:M,pixData:W,pixCountdown:q,pixError:Ne,clearPixError:de,pixCopied:bn,paymentProcessing:vn,paymentCheckFeedback:Je,pixTestMode:ve,cardAvailable:Ge,isCardPayment:He,cardChargeTotal:ke,cardChallenge:Gn,cardPublicKey:Hn,couponInput:D,setCouponInput:L,couponStatus:Te,setCouponStatus:ae,couponOwnerName:on,appliedCoupon:kn,couponDiscountRate:me,affiliateReferral:Qn,couponDiscount:Fe,couponEligible:sn,itemsToRender:Vn,totalOriginal:Ve,totalDiscount:yn,vipDiscount:Qe,finalTotal:Be,handleGeneratePix:_n,handleApplyCoupon:Ye,handleRemoveCoupon:wn,handleCopyPixCode:$e,handleSimulatePixPayment:Ze,handleCheckPaymentStatus:Pe,handleCancelPix:we,handleStartCheckout:ln,handlePayWithPix:Z,handleBackStep:xe,handleProfileCpfChange:jn,handleProfileWhatsappChange:fe,handleProfileWhatsappDdiChange:cn,handleCompleteProfile:en,handleCloseProfileCompletion:Se,removeItem:ze,removeGroup:Cn}=J;n.useEffect(()=>{g&&E&&l&&!Me.isMockMode&&Ee.prewarmCheckoutSession().catch(()=>{})},[g,E,l]);const[je,Yn]=n.useState("pix"),[Re,Zn]=n.useState(!1),Ae=`inline-card-${n.useId().replace(/:/g,"")}`,et=qt(),ye=gt(Be,et),Nn=He||E&&je==="cartao",We=He&&ke!==null?ke:Nn?ye:Be,nn=Nn?Aa(Math.max(0,We-Be)):0,tn=n.useRef(null);n.useEffect(()=>{E&&(tn.current?.focus({preventScroll:!0}),tn.current?.scrollIntoView?.({block:"start",behavior:"auto"}))},[E]);const Pn=()=>{if(!(je==="cartao"&&!Ge)){if(de(),je==="cartao"){const Y=document.getElementById(Ae);if(!Y)return;const Ie=new CustomEvent("skull:card-validate",{cancelable:!0});if(!Y.dispatchEvent(Ie))return;Y.requestSubmit();return}Z({metodoPagamento:je,parcelas:1})}},Sn=ve,B=Sn?"Modo teste: o pagamento pode ser concluído sem gerar cobrança ou link real.":"O produto fica disponível na sua conta após a confirmação da compra.",qe=a.map(Y=>`${String(Y.code||Y.parentCode||"").trim()}:${String(Y.licenca?.id||Y.licenca?.nome||"")}:${Y.isRepurchase?"1":"0"}`).sort().join("|"),an=n.useRef(qe);if(n.useEffect(()=>{an.current!==qe&&(an.current=qe,a.length>0&&K(!1))},[qe,a.length]),n.useEffect(()=>{!g&&h==="approved"&&(we(),K(!1))},[g,h,we]),h==="approved")return e.jsxs("div",{className:"store-interface ml-checkout","data-status":"approved",children:[e.jsx("div",{className:"ml-checkout-topbar",children:e.jsxs("ol",{className:"ml-checkout-steps","aria-label":"Etapas do checkout",children:[e.jsxs("li",{className:"is-done",children:[e.jsx("span",{children:"1"}),"Carrinho"]}),e.jsxs("li",{className:"is-done",children:[e.jsx("span",{children:"2"}),"Pagamento"]}),e.jsxs("li",{className:"is-done",children:[e.jsx("span",{children:"3"}),"Conclusão"]})]})}),e.jsx(nr,{user:l,isTestMode:Sn,onNavigateToStore:()=>{we(),K(!1),s()},onViewOrders:()=>{we(),K(!1),r()},onOpenVip:C?()=>{we(),K(!1),C()}:void 0,onOpenCommissions:P?()=>{we(),K(!1),P()}:void 0}),e.jsx(ut,{cardAvailable:Ge})]});if(a.length===0&&h==="idle"&&!W)return e.jsxs("div",{className:"store-interface ml-checkout","data-cart-empty":"true",children:[e.jsxs("button",{type:"button",className:"sk-auth-back ml-desktop-only",onClick:s,"aria-label":"Voltar para a loja",children:[e.jsx(mt,{size:14,"aria-hidden":!0}),e.jsx("span",{children:"Voltar para a loja"})]}),e.jsx("div",{className:"sk-page-center w-full bg-light dark:bg-dark",children:e.jsx(Ca,{onAction:s})})]});const Oe=X||h!=="idle"?"none":O===1&&!E?"single-action":O===1&&l?"payment-options":"single-action",he=O>1?"Voltar à etapa anterior":E?"Voltar para conferir itens":"Voltar para a loja",_e=O>1?xe:E?()=>K(!1):s,dn=e.jsx(mr,{checkoutStep:O,totalOriginal:Ve,totalDiscount:yn,vipDiscount:Qe,couponDiscount:Fe,appliedCoupon:kn,couponOwnerName:on,finalTotal:We,cardSurcharge:nn,isTestMode:Sn}),pe=O===3||h==="pending_pix"?3:E?2:1,S=pe===2&&!Q&&h==="idle",Ce=he!=="Voltar para a loja";return e.jsxs("div",{className:"store-interface ml-checkout","data-mobile-dock":Oe,"data-mobile-checkout-dock":Oe,children:[Ce&&e.jsx("div",{className:"ml-checkout-back-bar",children:e.jsxs("button",{type:"button",className:"ml-checkout-back",disabled:Q||h==="processing",onClick:_e,"aria-label":he,children:[e.jsx(mt,{size:14,"aria-hidden":!0}),e.jsx("span",{children:he})]})}),e.jsx("div",{className:`ml-checkout-topbar${Ce?" ml-checkout-topbar--with-back":""}`,children:e.jsxs("ol",{className:"ml-checkout-steps","aria-label":"Etapas do checkout",children:[e.jsx("li",{className:pe===1?"is-current":pe>1?"is-done":"",children:S?e.jsxs("button",{type:"button",className:"ml-checkout-step-btn",onClick:()=>K(!1),children:[e.jsx("span",{children:"1"}),"Carrinho"]}):e.jsxs(e.Fragment,{children:[e.jsx("span",{children:"1"}),"Carrinho"]})}),e.jsxs("li",{className:pe===2?"is-current":pe>2?"is-done":"",children:[e.jsx("span",{children:"2"}),"Pagamento"]}),e.jsxs("li",{className:pe===3?"is-current":"",children:[e.jsx("span",{children:"3"}),"Conclusão"]})]})}),e.jsx(ya,{isOpen:g&&ce,onClose:Se,disableBackdropClick:M,disableClose:M,ariaLabel:"Conclua seu cadastro",className:"checkout-profile-modal",children:e.jsxs("form",{className:"checkout-profile-form",noValidate:!0,onSubmit:Y=>{Y.preventDefault(),en()},children:[e.jsxs("header",{className:"checkout-profile-header",children:[e.jsx("div",{className:"checkout-profile-icon",children:e.jsx(m,{className:"fas fa-user-shield text-lg"})}),e.jsx("p",{className:"checkout-profile-kicker",children:"Dados do titular"}),e.jsx("h2",{className:"checkout-profile-title",children:"Conclua seu cadastro"}),e.jsx("p",{className:"checkout-profile-subtitle",children:"CPF e WhatsApp são obrigatórios para continuar com o pagamento."})]}),e.jsxs("div",{className:"checkout-profile-context",children:[e.jsx("strong",{className:"checkout-profile-context-title",children:"Por que pedimos só agora?"}),e.jsx("p",{id:"checkout-profile-help",className:"checkout-profile-context-copy",children:"O CPF identifica o titular da compra. O WhatsApp mantém um canal direto para informações sobre o pedido e suporte de acesso. Esses dados ficam vinculados somente ao seu perfil."})]}),e.jsxs("div",{className:"checkout-profile-field",children:[e.jsxs("label",{htmlFor:"checkout-profile-cpf",className:"checkout-profile-label",children:["CPF",e.jsx("span",{children:"Obrigatório"})]}),e.jsx("input",{id:"checkout-profile-cpf",name:"tax-id",type:"text",inputMode:"numeric",autoComplete:"off",value:ie,maxLength:14,required:!0,"aria-required":"true","aria-describedby":le?"checkout-profile-help checkout-cpf-error":"checkout-profile-help","aria-invalid":le?"true":"false",placeholder:"000.000.000-00",disabled:M,onChange:Y=>jn(Y.target.value),className:"checkout-profile-input font-mono"}),le&&e.jsxs("p",{id:"checkout-cpf-error",className:"mt-2 flex items-center gap-2 text-xs font-semibold sk-fg-danger",role:"alert",children:[e.jsx(m,{className:"fas fa-exclamation-circle"})," ",le]})]}),e.jsxs("div",{className:"checkout-profile-field",children:[e.jsxs("label",{htmlFor:"checkout-profile-whatsapp",className:"checkout-profile-label",children:["WhatsApp",e.jsx("span",{children:"Obrigatório"})]}),e.jsx(Sa,{id:"checkout-profile-whatsapp",ddi:be,value:ge,onDdiChange:cn,onValueChange:fe,disabled:M,required:!0,ariaDescribedBy:te?"checkout-profile-help checkout-whatsapp-error":"checkout-profile-help",ariaInvalid:!!te}),te&&e.jsxs("p",{id:"checkout-whatsapp-error",className:"mt-2 flex items-center gap-2 text-xs font-semibold sk-fg-danger",role:"alert",children:[e.jsx(m,{className:"fas fa-exclamation-circle"})," ",te]})]}),w&&e.jsxs("p",{className:"flex items-center gap-2 rounded-lg sk-bg-danger px-3 py-2.5 text-xs font-semibold sk-fg-danger",role:"alert",children:[e.jsx(m,{className:"fas fa-exclamation-circle"})," ",w]}),e.jsxs("div",{className:"checkout-profile-actions",children:[e.jsx("button",{type:"button",onClick:Se,disabled:M,className:"checkout-profile-secondary",children:"Voltar ao carrinho"}),e.jsx("button",{type:"submit",disabled:M,className:"checkout-profile-primary",children:M?e.jsxs(e.Fragment,{children:[e.jsx(m,{className:"fas fa-spinner fa-spin mr-2"}),"Salvando..."]}):"Salvar e continuar"})]})]})}),h==="processing"&&e.jsx("div",{className:"ml-overlay",role:"status","aria-live":"polite",children:e.jsxs("div",{className:"ml-overlay__content",children:[e.jsx("div",{className:"ml-spinner"}),e.jsx("strong",{children:Nn?"Processando pagamento...":"Gerando QR Code PIX..."}),e.jsx("span",{className:"ml-overlay__sub",children:"Aguarde alguns segundos sem fechar o carrinho."})]})}),e.jsxs("main",{className:"ml-checkout__shell",role:"main","data-review":O===1&&!E?"true":void 0,children:[e.jsx("h1",{className:"sr-only",children:"Revise sua compra"}),(y||T)&&e.jsxs("div",{role:"status","aria-live":"polite",className:"mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-slate-900 dark:text-amber-100",children:[e.jsx("span",{children:T?"Não foi possível confirmar preços e disponibilidade atuais com o servidor. O pagamento permanece protegido até a reconexão.":"Confirmando preços e disponibilidade atuais com o servidor em tempo real..."}),T&&f&&e.jsx("button",{type:"button",onClick:()=>void f(),className:"rounded-lg border border-amber-600/40 bg-amber-600 px-3 py-1.5 font-semibold text-white hover:bg-amber-700",children:"Tentar novamente"})]}),e.jsxs("div",{ref:tn,tabIndex:-1,className:`ml-checkout__grid ${h==="pending_pix"||O===3?"ml-checkout__grid--centered ml-checkout__grid--pending-pix":""}`,"data-pending-pix":h==="pending_pix"||O===3?"true":"false","data-payment-stage":h==="pending_pix"||O===3?"true":"false","data-review":O===1&&!E,"data-logged":l?"true":"false",children:[!l&&E&&e.jsxs("section",{className:"ml-stage ml-identity","aria-labelledby":"checkout-identity-title","data-active":"true",children:[e.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4},children:e.jsxs("h2",{id:"checkout-identity-title",className:"ml-stage-title",style:{margin:0},children:[e.jsx("span",{className:"ml-stage-number","aria-hidden":!0,children:"1"}),"Identificação"]})}),e.jsx("p",{className:"ml-stage-copy",children:"Seus itens estão reservados no carrinho. Entre na sua conta ou crie seu cadastro rápido para liberar o pagamento e o acesso imediato aos seus produtos."}),e.jsxs("div",{className:"ml-identity__actions",style:{display:"grid",gap:10,marginTop:12},children:[e.jsxs("button",{type:"button",className:"ml-button ml-button--primary yp-btn-gold",onClick:ln,disabled:X,"aria-label":"Entrar para continuar",children:[e.jsx(m,{className:"fas fa-lock","aria-hidden":!0}),e.jsx("span",{children:"ENTRAR NA MINHA CONTA"}),e.jsx(m,{className:"fas fa-arrow-right","aria-hidden":!0})]}),e.jsxs("button",{type:"button",className:"ml-button ml-button--secondary",style:{width:"100%",minHeight:44},onClick:()=>{try{u.setItem("skull_pending_auth_target_tab","carrinho")}catch{}window.dispatchEvent(new CustomEvent("skull:require-register",{detail:{targetTab:"carrinho"}}))},disabled:X,children:[e.jsx(m,{className:"fas fa-user-plus","aria-hidden":!0}),e.jsx("span",{children:"Criar conta grátis"})]})]}),e.jsxs("div",{className:"ml-stage-footnote",style:{marginTop:14},children:[e.jsx(m,{className:"fas fa-lock","aria-hidden":!0}),"Powered by • Payments Protect • Seus dados acompanham somente a sua compra e o seu perfil."]})]}),(O!==1||E)&&e.jsxs("section",{className:"ml-stage ml-main-stack","aria-labelledby":h==="pending_pix"?"pix-pending-title":O===3?"checkout-payment-card-title":"checkout-payment-title","data-active":"true",children:[h!=="pending_pix"&&O!==3&&e.jsxs("h2",{id:"checkout-payment-title",className:"ml-stage-title",children:[!l&&e.jsx("span",{className:"ml-stage-number","aria-hidden":!0,children:"2"}),"Pagamento"]}),O===1?e.jsx(cr,{isCheckoutLocked:X,isSubmitting:Q||h==="processing",handlePayWithPix:Z,selectedMethod:je,onMethodChange:Yn,cardFormId:Ae,onCardReadyChange:Zn,finalTotal:Be,itemCount:a.length,totalSaved:yn+Fe,hasVipDiscount:Qe>0,pixError:Ne,onClearError:de,cardAvailable:Ge,cardPublicKey:Hn,payerName:l?.nome,payerEmail:l?.email,payerDocument:l?.cpf}):e.jsx(dr,{isCardPayment:He,cardChallenge:Gn,status:h,isSubmitting:Q,isVerifying:V,isPixTestMode:ve,instantAccessText:B,pixData:W,pixCountdown:q,paymentProcessing:vn,paymentCheckFeedback:Je,pixError:Ne,pixCopied:bn,handleGeneratePix:_n,handleCopyPixCode:$e,handleSimulatePixPayment:Ze,handleCheckPaymentStatus:Pe,handleCancelPix:we})]}),O===1&&!E&&e.jsx("div",{className:"ml-side-stack",children:e.jsx("div",{className:"ml-side-stack__sticky",children:O===1?e.jsx(lr,{summary:dn,couponDiscountRate:me,cart:a,itemsToRender:Vn,appliedCoupon:kn,couponStatus:Te,couponInput:D,couponOwnerName:on,couponDiscount:Fe,couponEligible:sn,affiliateReferral:Qn,removeItem:ze,removeGroup:Cn,handleApplyCoupon:Ye,handleRemoveCoupon:wn,setCouponInput:L,setCouponStatus:ae}):dn})})]}),e.jsx(_a,{closeOnConfirm:!1,busy:J.isSubmitting,isOpen:g&&!!J.policyChange,onClose:J.handleCancelPolicyChange,onConfirm:()=>{J.handleConfirmPolicyChange()},title:"Confirme o total atualizado",message:"A política de afiliados foi atualizada. O total passou de "+String(ee(J.policyChange?.previousTotal||0))+" para "+String(ee(J.policyChange?.nextTotal||0))+". Confirme para continuar o pagamento.",confirmText:"Confirmar novo total",cancelText:"Revisar carrinho"})]}),e.jsx(ut,{cardAvailable:Ge}),O===1&&!E&&e.jsx(pt,{label:"Continuar para pagamento",totalLabel:ee(We),disabled:X||Te==="validating",onClick:()=>K(!0)}),O===1&&E&&!X&&h==="idle"&&(l?e.jsx(Bt,{onPix:Pn,isSubmitting:Q,disabled:je==="cartao"&&(!Ge||!Re),selectedMethod:je,amount:We}):e.jsx(pt,{label:"Entrar para comprar",totalLabel:ee(We),onClick:ln}))]})});pr.displayName="CartView";export{pr as CartView,mr as OrderSummary};
