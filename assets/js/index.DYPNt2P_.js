const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./StoreRoutes.WOIpDoWE.js","./catalogBoot.KR_NLrjR.js","./vendor-react.Bxpvzt8v.js","./index.DQIwTXE9.js","./AppProviders.DRNLbsAO.js","./PlatformCore.DX1yfujw.js","./VipCore.B6CfFjZ3.js","./CacheSystem.BlYiR7ei.js","./PublicGasCatalog.DokPnHj3.js","./CatalogTaxonomyCore.Cq-rjMRT.js","./imageConfig.XX4sFIO2.js","./UnifiedLayout.CMlheXCA.js","./navigationScroll.CsvmRQjO.js","./vendor-icons.CvEvf9UJ.js","./index.Duv19g9w.js","./SupportTicketsTracker.ChikeCoM.js","./AuthOrchestrator.TOZRmbRZ.js","./ethicalHackerShield.DtunV1P1.js","./NavigationCore.CzEB_hho.js","./mockBackend.prod-stub.Bz344fPz.js","./AuthService.But-bMPe.js","./PaymentGatewayClient.BvISiQ3m.js","./SettingsService.BD_qT9rt.js","./LegalCenterModal.DOb5skk8.js","./Modal.B767-ciR.js","./useOverlayLayer.Dd7T5TcH.js","./Header.DwGB9yTb.js","./ImageViewer.DqU2UsVZ.js","./ProductThumbCard.DH74V54o.js","./shareLink.BIyq34vc.js","./useProductImage.kx78Sc5v.js","./CatalogOrchestrator.B1BOVEYD.js","./ProductsService.ByFtRBSD.js","./OrdersService.C0003XBS.js","./AffiliateOrchestrator.CJF_QDoe.js","./HomeTab.Clx2_qOn.js","./sections.DJwdZKPN.js","./useRailCarousel.DAuG78sQ.js","./EvolutionTimelineCore.DbC7KAdS.js","./FeedbackCore.DmFLpaLg.js","./productDescription.Dh09m6pK.js","./StoreGuides.D3NgiXpO.js","./OrdersTab.B-99mVAA.js","./DownloadOrchestrator.MXTIfQSq.js","./CartView.DXfH8kqB.js","./auth.CdFZ4nU7.js","./VipTab.BPc3AQOa.js","./PresentationTab.Cv0EGnGs.js","./AuthScreen.CceXu0-r.js","./ProductDetailPage.bMVwuO7R.js","./MyCommissions.DY2Vqt9V.js","./WhatsAppInput.Cpcsakkm.js","./vendor-charts.CyZNPgGD.js","./AdminDashboard.BhrA7mN5.js","./MaintenanceScreen.CRMl8mjJ.js","./LegacyArchiveTab.C9c7BBZh.js","./StoreApp.DQKBM5ea.js","../css/styles-global.PW7qAsO1.css"])))=>i.map(i=>d[i]);
import{_ as u}from"./catalogBoot.KR_NLrjR.js";import{c as I,j as w,r as Q,d as Xe}from"./vendor-react.Bxpvzt8v.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function r(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=r(a);fetch(a.href,s)}})();const Qe=`html.theme-switching,\r
html.theme-switching *,\r
html.theme-switching *::before,\r
html.theme-switching *::after {\r
  transition: none !important;\r
}\r
\r
:root {\r
  --sk-ticker-signal: var(--sk-home-ui-accent);\r
  --sk-ticker-ink: var(--sk-home-ui-on-accent);\r
  --sk-card-hover-neon: #00b377;\r
  --sk-card-hover-shadow: 0 0 20px color-mix(in srgb, var(--sk-card-hover-neon) 48%, transparent);\r
  --sk-category-gamer: #00d084;\r
  --sk-brand-surface: color-mix(in srgb, var(--sk-brand) 4%, var(--sk-palette-neutral-000000));\r
  --sk-ds-on-accent: var(--sk-palette-neutral-ffffff);\r
  --sk-nav-surface: var(--sk-home-ui-surface);\r
  --sk-palette-green-moss: #3f5d46;\r
  --sk-palette-neutral-ffffff: #ffffff;\r
  --sk-palette-neutral-0a0a0a: #0a0a0a;\r
  --sk-palette-blue-94a3b8: #94a3b8;\r
  --sk-palette-blue-64748b: #64748b;\r
  --sk-palette-orange-f59e0b: #f59e0b;\r
  --sk-palette-orange-d6b362: #d6b362;\r
  --sk-palette-neutral-f5f5f7: #f5f5f7;\r
  --sk-palette-blue-f9fafb: #f9fafb;\r
  --sk-palette-blue-f3f4f6: #f3f4f6;\r
  --sk-palette-blue-e5e7eb: #e5e7eb;\r
  --sk-palette-blue-f1f2f4: #f1f2f4;\r
  --sk-palette-blue-d1d5db: #d1d5db;\r
  --sk-palette-blue-0f172a: #0f172a;\r
  --sk-palette-blue-374151: #374151;\r
  --sk-palette-neutral-6b7280: #6b7280;\r
  --sk-palette-neutral-9ca3af: #9ca3af;\r
  --sk-palette-teal-10b981: #10b981;\r
  --sk-palette-red-b45309: #b45309;\r
  --sk-palette-cyan-0369a1: #0369a1;\r
  --sk-palette-cyan-0284c7: #0284c7;\r
  --sk-palette-orange-d97706: #d97706;\r
  --sk-palette-red-dc2626: #dc2626;\r
  --sk-palette-neutral-000000: #000000;\r
  --sk-palette-neutral-0a0a0b: #0a0a0b;\r
  --sk-palette-neutral-101012: #101012;\r
  --sk-palette-neutral-050506: #050506;\r
  --sk-palette-neutral-f4f4f5: #f4f4f5;\r
  --sk-palette-orange-fbbf24: #fbbf24;\r
  --sk-palette-cyan-38bdf8: #38bdf8;\r
  --sk-palette-red-f87171: #f87171;\r
  --sk-palette-orange-fcd34d: #fcd34d;\r
  --sk-palette-neutral-080808: #080808;\r
  --sk-palette-teal-14b8a6: #14b8a6;\r
  --sk-palette-orange-1a1204: #1a1204;\r
  --sk-palette-orange-fde68a: #fde68a;\r
  --sk-palette-teal-021a10: #021a10;\r
  --sk-palette-blue-f8fafc: #f8fafc;\r
  --sk-palette-blue-0b0f14: #0b0f14;\r
  --sk-palette-neutral-0c0c0e: #0c0c0e;\r
  --sk-palette-indigo-060608: #060608;\r
  --sk-palette-red-ff5e22: #ff5e22;\r
  --sk-palette-red-ff8c38: #ff8c38;\r
  --sk-palette-green-00a650: #00a650;\r
  --sk-palette-red-ef4444: #ef4444;\r
  --sk-palette-red-ea580c: #ea580c;\r
  --sk-palette-red-92400e: #92400e;\r
  --sk-palette-blue-080c10: #080c10;\r
  --sk-palette-teal-050807: #050807;\r
  --sk-palette-teal-0c1110: #0c1110;\r
  --sk-palette-teal-101715: #101715;\r
  --sk-palette-teal-26342f: #26342f;\r
  --sk-palette-teal-4de1a3: #4de1a3;\r
  --sk-palette-teal-7ef0c0: #7ef0c0;\r
  --sk-palette-neutral-f3f7f5: #f3f7f5;\r
  --sk-palette-neutral-a9b5b0: #a9b5b0;\r
  --sk-palette-neutral-09090b: #09090b;\r
  --sk-palette-blue-111827: #111827;\r
  --sk-palette-blue-4b5563: #4b5563;\r
  --sk-palette-orange-8a640e: #8a640e;\r
  --sk-palette-red-3c1c06: #3c1c06;\r
  --sk-palette-red-1c0a02: #1c0a02;\r
  --sk-palette-red-2c1204: #2c1204;\r
  --sk-palette-red-ff7000: #ff7000;\r
  --sk-palette-red-ff7800: #ff7800;\r
  --sk-palette-red-221206: #221206;\r
  --sk-palette-red-0e0702: #0e0702;\r
  --sk-palette-red-ff6a00: #ff6a00;\r
  --sk-palette-red-140a03: #140a03;\r
  --sk-palette-red-080401: #080401;\r
  --sk-palette-orange-ff8700: #ff8700;\r
  --sk-palette-red-c94400: #c94400;\r
  --sk-palette-orange-ff9200: #ff9200;\r
  --sk-palette-orange-ffb347: #ffb347;\r
  --sk-palette-blue-03103c: #03103c;\r
  --sk-palette-blue-01071c: #01071c;\r
  --sk-palette-blue-0070ff: #0070ff;\r
  --sk-palette-blue-020a28: #020a28;\r
  --sk-palette-blue-010412: #010412;\r
  --sk-palette-blue-0064dc: #0064dc;\r
  --sk-palette-blue-010719: #010719;\r
  --sk-palette-blue-00030c: #00030c;\r
  --sk-palette-blue-005ac8: #005ac8;\r
  --sk-palette-blue-003a8c: #003a8c;\r
  --sk-palette-blue-0057b8: #0057b8;\r
  --sk-palette-cyan-0099cc: #0099cc;\r
  --sk-palette-cyan-4dabff: #4dabff;\r
  --sk-palette-neutral-141416: #141416;\r
  --sk-palette-neutral-e8e8e8: #e8e8e8;\r
  --sk-palette-blue-0a0f14: #0a0f14;\r
  --sk-palette-teal-059669: #059669;\r
  --sk-palette-neutral-0a0a0c: #0a0a0c;\r
  --sk-palette-rose-ff4d6d: #ff4d6d;\r
  --sk-palette-neutral-555555: #555555;\r
  --sk-palette-rose-ff3b5f: #ff3b5f;\r
  --sk-palette-neutral-0f0f11: #0f0f11;\r
  --sk-palette-neutral-888888: #888888;\r
  --sk-palette-neutral-333333: #333333;\r
  --sk-palette-neutral-f1f1f1: #f1f1f1;\r
  --sk-palette-orange-c8a700: #c8a700;\r
  --sk-palette-orange-ffd700: #ffd700;\r
  --sk-palette-blue-3483fa: #3483fa;\r
  --sk-palette-red-ff6b00: #ff6b00;\r
  --sk-palette-cyan-0078d7: #0078d7;\r
  --sk-palette-blue-14171d: #14171d;\r
  --sk-palette-blue-0b0d11: #0b0d11;\r
  --sk-palette-blue-0d0f13: #0d0f13;\r
  --sk-palette-cyan-006fc9: #006fc9;\r
  --sk-palette-cyan-008ecf: #008ecf;\r
  --sk-palette-teal-00a676: #00a676;\r
  --sk-palette-cyan-007de3: #007de3;\r
  --sk-palette-cyan-00a0df: #00a0df;\r
  --sk-palette-orange-ffaa55: #ffaa55;\r
  --sk-palette-blue-0b0d10: #0b0d10;\r
  --sk-palette-neutral-d0d0d0: #d0d0d0;\r
  --sk-palette-neutral-151518: #151518;\r
  --sk-palette-neutral-aaaaaa: #aaaaaa;\r
  --sk-palette-orange-f5a623: #f5a623;\r
  --sk-palette-neutral-cccccc: #cccccc;\r
  --sk-palette-neutral-fafafa: #fafafa;\r
  --sk-palette-blue-1e293b: #1e293b;\r
  --sk-palette-blue-e2e8f0: #e2e8f0;\r
  --sk-palette-blue-0a0d10: #0a0d10;\r
  --sk-palette-cyan-080b0d: #080b0d;\r
  --sk-palette-blue-eef2f7: #eef2f7;\r
  --sk-palette-blue-101418: #101418;\r
  --sk-palette-cyan-050708: #050708;\r
  --sk-palette-neutral-7f7f7f: #7f7f7f;\r
  --sk-palette-cyan-0b0e10: #0b0e10;\r
  --sk-palette-blue-172033: #172033;\r
  --sk-palette-teal-6ee7b7: #6ee7b7;\r
  --sk-palette-cyan-090c0e: #090c0e;\r
  --sk-palette-blue-7f8b9d: #7f8b9d;\r
  --sk-palette-neutral-5b6472: #5b6472;\r
  --sk-palette-red-c2410c: #c2410c;\r
  --sk-palette-red-fb923c: #fb923c;\r
  --sk-palette-blue-cbd5e1: #cbd5e1;\r
  --sk-palette-neutral-3a3f47: #3a3f47;\r
  --sk-palette-blue-334155: #334155;\r
  --sk-palette-green-dcfce7: #dcfce7;\r
  --sk-palette-green-f0fdf4: #f0fdf4;\r
  --sk-palette-teal-08140e: #08140e;\r
  --sk-palette-teal-06100b: #06100b;\r
  --sk-palette-teal-00e092: #00e092;\r
  --sk-palette-teal-04120c: #04120c;\r
  --sk-palette-cyan-f1f5f9: #f1f5f9;\r
  --sk-palette-blue-11141c: #11141c;\r
  --sk-palette-blue-181d26: #181d26;\r
  --sk-palette-blue-0f1218: #0f1218;\r
  --sk-palette-orange-d4af37: #d4af37;\r
  --sk-palette-orange-b89628: #b89628;\r
  --sk-palette-orange-e8c547: #e8c547;\r
  --sk-palette-orange-f3d463: #f3d463;\r
  --sk-palette-blue-0b0c10: #0b0c10;\r
  --sk-palette-blue-0d1117: #0d1117;\r
  --sk-palette-cyan-06b6d4: #06b6d4;\r
  --sk-palette-cyan-0891b2: #0891b2;\r
  --sk-palette-cyan-0e7490: #0e7490;\r
  --sk-palette-cyan-00e5ff: #00e5ff;\r
  --sk-palette-cyan-00b8d9: #00b8d9;\r
  --sk-palette-cyan-02131d: #02131d;\r
  --sk-palette-teal-00875a: #00875a;\r
  --sk-palette-neutral-050505: #050505;\r
  --sk-palette-orange-f0d78c: #f0d78c;\r
  --sk-palette-blue-475569: #475569;\r
  --sk-palette-neutral-101214: #101214;\r
  --sk-palette-cyan-22d3ee: #22d3ee;\r
  --sk-palette-blue-526175: #526175;\r
  --sk-palette-cyan-0f2d41: #0f2d41;\r
  --sk-palette-blue-8fa3b8: #8fa3b8;\r
  --sk-palette-cyan-94bedc: #94bedc;\r
  --sk-palette-blue-0a141e: #0a141e;\r
  --sk-palette-blue-06090e: #06090e;\r
  --sk-palette-orange-e0a83a: #e0a83a;\r
  --sk-palette-blue-0c1017: #0c1017;\r
  --sk-palette-cyan-67e8f9: #67e8f9;\r
  --sk-palette-blue-121823: #121823;\r
  --sk-palette-blue-0a0e15: #0a0e15;\r
  --sk-palette-blue-172030: #172030;\r
  --sk-palette-blue-0b0f17: #0b0f17;\r
  --sk-palette-blue-141a26: #141a26;\r
  --sk-palette-blue-101621: #101621;\r
  --sk-palette-blue-090d13: #090d13;\r
  --sk-palette-indigo-7c3aed: #7c3aed;\r
  --sk-palette-indigo-a78bfa: #a78bfa;\r
  --sk-palette-neutral-d0d8d3: #d0d8d3;\r
  --sk-palette-neutral-f0f0f0: #f0f0f0;\r
  --sk-palette-cyan-00a3c7: #00a3c7;\r
  --sk-palette-blue-07090d: #07090d;\r
  --sk-palette-orange-d7a53b: #d7a53b;\r
  --sk-palette-neutral-1a1a1d: #1a1a1d;\r
  --sk-palette-blue-080b12: #080b12;\r
  --sk-palette-blue-101620: #101620;\r
  --sk-palette-neutral-c0c0c0: #c0c0c0;\r
  --sk-palette-indigo-f9f9fb: #f9f9fb;\r
  --sk-palette-teal-f7faf9: #f7faf9;\r
  --sk-palette-neutral-f9faf9: #f9faf9;\r
  --sk-palette-red-ff9a4a: #ff9a4a;\r
  --sk-palette-teal-00c47c: #00c47c;\r
  --sk-palette-rose-ff5c6a: #ff5c6a;\r
  --sk-palette-neutral-1a1a1a: #1a1a1a;\r
  --sk-palette-blue-9fb3c8: #9fb3c8;\r
  --sk-palette-violet-a855f7: #a855f7;\r
  --sk-palette-blue-3b82f6: #3b82f6;\r
  --sk-palette-neutral-111111: #111111;\r
  --sk-palette-neutral-222222: #222222;\r
  --sk-palette-blue-2a2e36: #2a2e36;\r
  --sk-palette-blue-f1f3f5: #f1f3f5;\r
  --sk-palette-red-1a0a00: #1a0a00;\r
  --sk-palette-red-2d1200: #2d1200;\r
  --sk-palette-neutral-0e0e0e: #0e0e0e;\r
  --sk-palette-red-f97316: #f97316;\r
  --sk-palette-blue-06080d: #06080d;\r
  --sk-palette-blue-0d121c: #0d121c;\r
  --sk-palette-indigo-8b5cf6: #8b5cf6;\r
  --sk-palette-cyan-0088cc: #0088cc;\r
  --sk-palette-rose-e1306c: #e1306c;\r
  --sk-palette-red-ff0000: #ff0000;\r
  --sk-palette-teal-00f2ea: #00f2ea;\r
  --sk-palette-teal-050706: #050706;\r
  --sk-accent: var(--sk-home-ui-accent);\r
}\r
\r
html.dark {\r
  --sk-nav-surface: var(--sk-home-ui-surface);\r
  --sk-ds-on-accent: var(--sk-brand-on-dark-ink);\r
  --sk-accent: var(--sk-home-ui-accent);\r
}\r
\r
:root {\r
\r
  --sk-font-brand:   'Orbitron', 'Montserrat', sans-serif;\r
  --sk-font-heading: 'Montserrat', system-ui, sans-serif;\r
  --sk-font-body:    -apple-system, 'Roboto', 'Segoe UI', Arial, sans-serif;\r
  --sk-font-mono:    'Fira Code', 'Cascadia Code', monospace;\r
\r
  --sk-text-2xs: 0.6875rem;\r
  --sk-text-xs:  0.75rem;\r
  --sk-text-sm:  0.8125rem;\r
  --sk-text-ui:  0.875rem;\r
  --sk-text-md:  0.9375rem;\r
  --sk-text-lg:  1.0625rem;\r
  --sk-text-xl:  1.25rem;\r
  --sk-leading-tight: 1.18;\r
  --sk-leading-ui: 1.35;\r
  --sk-leading-copy: 1.6;\r
\r
  --sk-green:        var(--sk-accent);\r
  --sk-green-dark:   var(--sk-accent);\r
  --sk-green-light:  var(--sk-accent);\r
  --sk-green-glow:   color-mix(in srgb, var(--sk-accent) 25%, transparent);\r
  --sk-vip:          var(--sk-palette-cyan-0284c7);\r
  --sk-danger:       var(--sk-palette-red-ef4444);\r
  --sk-blue:         var(--sk-palette-cyan-0078d7);\r
  --sk-cyan:         var(--sk-palette-cyan-00a3c7);\r
  --sk-ink:          var(--sk-palette-blue-07090d);\r
  --sk-brass:        var(--sk-palette-orange-d7a53b);\r
\r
  --sk-bg-page:      var(--sk-palette-teal-050807);\r
  --sk-bg-card:      var(--sk-palette-teal-101715);\r
  --sk-bg-card-h:    var(--sk-palette-teal-101715);\r
  --sk-bg-elevated:  var(--sk-palette-teal-101715);\r
  --sk-bg-panel:     var(--sk-palette-teal-0c1110);\r
  --sk-bg-panel-h:   var(--sk-palette-teal-0c1110);\r
\r
  --sk-dark-t1:  var(--sk-palette-neutral-f3f7f5);\r
  --sk-dark-t2:  var(--sk-palette-neutral-a9b5b0);\r
  --sk-dark-t3:  color-mix(in srgb, var(--sk-palette-neutral-a9b5b0) 75%, transparent);\r
  --sk-dark-t4:  color-mix(in srgb, var(--sk-palette-neutral-a9b5b0) 50%, transparent);\r
\r
  --sk-light-t1: var(--sk-palette-blue-111827);\r
  --sk-light-t2: var(--sk-palette-blue-374151);\r
  --sk-light-t3: var(--sk-palette-neutral-6b7280);\r
  --sk-light-t4: var(--sk-palette-neutral-9ca3af);\r
\r
  --sk-border-1: var(--sk-palette-teal-26342f);\r
  --sk-border-2: var(--sk-palette-teal-26342f);\r
  --sk-border-3: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 12%, transparent);\r
  --sk-border-g: color-mix(in srgb, var(--sk-accent) 30%, transparent);\r
  --sk-border-blue: color-mix(in srgb, var(--sk-palette-cyan-0078d7) 34%, transparent);\r
  --sk-border-premium: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 10%, transparent);\r
\r
  --sk-r-xs:   4px;\r
  --sk-r-sm:   6px;\r
  --sk-r-md:   8px;\r
  --sk-r-lg:   12px;\r
  --sk-r-xl:   16px;\r
  --sk-r-full: 9999px;\r
\r
  --sk-control-h-sm: 34px;\r
  --sk-control-h-md: 40px;\r
  --sk-control-h-lg: 46px;\r
  --sk-card-pad: 14px;\r
  --sk-section-gap: 28px;\r
  --sk-mobile-gutter: 12px;\r
\r
  --sk-shadow-sm:    0 1px 4px color-mix(in srgb, var(--sk-palette-neutral-000000) 12%, transparent);\r
  --sk-shadow-md:    0 4px 16px color-mix(in srgb, var(--sk-palette-neutral-000000) 25%, transparent);\r
  --sk-shadow-lg:    0 8px 32px color-mix(in srgb, var(--sk-palette-neutral-000000) 45%, transparent);\r
  --sk-shadow-brand: 0 4px 20px color-mix(in srgb, var(--sk-accent) 25%, transparent);\r
  --sk-shadow-glow:  0 0 20px color-mix(in srgb, var(--sk-accent) 15%, transparent);\r
  --sk-shadow-card-premium: 0 18px 48px color-mix(in srgb, var(--sk-palette-neutral-000000) 38%, transparent), inset 0 1px 0 color-mix(in srgb, var(--sk-palette-neutral-ffffff) 5%, transparent);\r
  --sk-shadow-card-hover: 0 22px 58px color-mix(in srgb, var(--sk-palette-neutral-000000) 46%, transparent), 0 0 0 1px color-mix(in srgb, var(--sk-accent) 25%, transparent), 0 0 30px color-mix(in srgb, var(--sk-accent) 16%, transparent);\r
\r
  --sk-card-active-bd: color-mix(in srgb, var(--sk-brand) 85%, transparent);\r
  --sk-card-active-shadow:\r
    0 0 0 1px color-mix(in srgb, var(--sk-brand) 55%, transparent),\r
    0 0 16px 1px color-mix(in srgb, var(--sk-brand) 32%, transparent),\r
    0 16px 38px color-mix(in srgb, var(--sk-palette-neutral-000000) 48%, transparent);\r
\r
  --sk-t-fast:   0.06s cubic-bezier(0.16, 1, 0.3, 1);\r
  --sk-t-base:   0.10s cubic-bezier(0.16, 1, 0.3, 1);\r
  --sk-t-slow:   0.15s cubic-bezier(0.16, 1, 0.3, 1);\r
  --sk-t-spring: 0.18s cubic-bezier(0.2, 0.9, 0.3, 1);\r
\r
  --sk-t-spring-ml:   0.18s cubic-bezier(0, 0, 0.3, 1.2);\r
\r
  --sk-t-modal:        0.15s cubic-bezier(0.16, 1, 0.3, 1);\r
}\r
\r
html:not(.dark) {\r
  --sk-bg-page:    var(--sk-palette-neutral-f5f5f7);\r
  --sk-bg-card:    var(--sk-palette-neutral-ffffff);\r
  --sk-bg-card-h:  var(--sk-palette-indigo-f9f9fb);\r
  --sk-bg-elevated:var(--sk-palette-neutral-ffffff);\r
  --sk-bg-panel:   var(--sk-palette-neutral-ffffff);\r
  --sk-bg-panel-h: var(--sk-palette-teal-f7faf9);\r
  --sk-shadow-card-premium: 0 16px 40px color-mix(in srgb, var(--sk-palette-blue-0f172a) 8%, transparent), inset 0 1px 0 color-mix(in srgb, var(--sk-palette-neutral-ffffff) 90%, transparent);\r
  --sk-shadow-card-hover: 0 20px 44px color-mix(in srgb, var(--sk-palette-blue-0f172a) 12%, transparent), 0 0 0 1px color-mix(in srgb, var(--sk-accent) 20%, transparent);\r
\r
  --sk-border-1: color-mix(in srgb, var(--sk-palette-blue-0f172a) 9%, transparent);\r
  --sk-border-2: color-mix(in srgb, var(--sk-palette-blue-0f172a) 14%, transparent);\r
  --sk-border-3: color-mix(in srgb, var(--sk-palette-blue-0f172a) 20%, transparent);\r
  --sk-card-active-bd: var(--sk-accent);\r
  --sk-card-active-shadow:\r
    0 0 0 1px color-mix(in srgb, var(--sk-accent) 62%, transparent),\r
    0 0 12px color-mix(in srgb, var(--sk-accent) 20%, transparent),\r
    0 12px 28px color-mix(in srgb, var(--sk-palette-blue-0f172a) 12%, transparent);\r
}\r
\r
.gpu-layer {\r
  will-change: transform;\r
  transform: translateZ(0);\r
}\r
\r
.contain-paint  { contain: layout paint; }\r
.contain-strict { contain: strict; }\r
\r
\r
.touch-none        { touch-action: pan-x pan-y; }\r
.touch-pan         { touch-action: pan-x pan-y; }\r
.touch-pan-x       { touch-action: pan-x pan-y; }\r
.touch-pan-y       { touch-action: pan-y; }\r
.touch-pinch-zoom  { touch-action: pan-x pan-y pinch-zoom; }\r
\r
.no-tap-highlight  { -webkit-tap-highlight-color: color-mix(in srgb, var(--sk-palette-neutral-000000) 0%, transparent); }\r
\r
.no-select {\r
  -webkit-user-select: none;\r
  user-select: none;\r
}\r
\r
.snap-x-mandatory {\r
  scroll-snap-type: x mandatory;\r
  overflow-x: auto;\r
  -webkit-overflow-scrolling: touch;\r
  scroll-behavior: auto;\r
  scrollbar-width: none;\r
}\r
.snap-x-mandatory::-webkit-scrollbar { display: none; }\r
\r
.snap-start { scroll-snap-align: start; }\r
.snap-center { scroll-snap-align: center; }\r
\r
.backface-hidden {\r
  -webkit-backface-visibility: hidden;\r
  backface-visibility: hidden;\r
}\r
\r
.sr-only {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  padding: 0;\r
  margin: -1px;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: nowrap;\r
  border: 0;\r
}\r
\r
input[type="file"].sr-only {\r
  display: none;\r
}\r
\r
:root {\r
  --sk-ds-page:        var(--sk-palette-neutral-f5f5f7);\r
  --sk-home-ui-accent: var(--sk-brand-dark);\r
  --sk-home-ui-on-accent: var(--sk-palette-neutral-ffffff);\r
  --sk-home-ui-surface: var(--sk-palette-neutral-f9faf9);\r
  --sk-home-ui-raised: var(--sk-palette-neutral-ffffff);\r
  --sk-home-ui-line: color-mix(in srgb, var(--sk-home-ui-accent) 18%, var(--sk-palette-neutral-ffffff));\r
  --sk-home-ui-text: var(--sk-palette-blue-0f172a);\r
  --sk-home-ui-muted: color-mix(in srgb, var(--sk-home-ui-accent) 65%, var(--sk-palette-blue-374151));\r
  --sk-home-ui-active: color-mix(in srgb, var(--sk-home-ui-accent) 7%, var(--sk-palette-neutral-ffffff));\r
  --sk-ds-surface:     var(--sk-palette-neutral-ffffff);\r
  --sk-ds-surface-2:   var(--sk-palette-blue-f9fafb);\r
  --sk-ds-surface-3:   var(--sk-palette-blue-f3f4f6);\r
  --sk-ds-inset:       var(--sk-palette-blue-f9fafb);\r
  --sk-ds-line:        var(--sk-palette-blue-e5e7eb);\r
  --sk-ds-line-soft:   var(--sk-palette-blue-f1f2f4);\r
  --sk-ds-line-strong: var(--sk-palette-blue-d1d5db);\r
  --sk-ds-t1: var(--sk-palette-blue-0f172a);\r
  --sk-ds-t2: var(--sk-palette-blue-374151);\r
  --sk-ds-t3: var(--sk-palette-neutral-6b7280);\r
  --sk-ds-t4: var(--sk-palette-neutral-9ca3af);\r
  --sk-ds-accent:        var(--sk-home-ui-accent);  \r
  --sk-ds-accent-strong: var(--sk-home-ui-accent);\r
  --sk-ds-accent-soft:   color-mix(in srgb, var(--sk-home-ui-accent) 10%, transparent);\r
  --sk-ds-accent-line:   color-mix(in srgb, var(--sk-home-ui-accent) 28%, transparent);\r
  --sk-ds-accent-glow:   color-mix(in srgb, var(--sk-home-ui-accent) 22%, transparent);\r
  --sk-vip:              var(--sk-palette-red-92400e);\r
  --sk-ds-premium:       var(--sk-palette-red-92400e);\r
  --sk-ds-premium-soft:  color-mix(in srgb, var(--sk-palette-orange-ffd700) 16%, transparent);\r
  --sk-ds-premium-line:  color-mix(in srgb, var(--sk-palette-orange-d97706) 42%, transparent);\r
  --sk-ds-info:          var(--sk-palette-cyan-0369a1);  \r
  --sk-ds-info-soft:     color-mix(in srgb, var(--sk-palette-cyan-0284c7) 10%, transparent);\r
  --sk-ds-info-line:     color-mix(in srgb, var(--sk-palette-cyan-0284c7) 25%, transparent);\r
  --sk-ds-warn:          var(--sk-palette-red-b45309);  \r
  --sk-ds-warn-soft:     color-mix(in srgb, var(--sk-palette-orange-d97706) 10%, transparent);\r
  --sk-ds-warn-line:     color-mix(in srgb, var(--sk-palette-orange-d97706) 25%, transparent);\r
  --sk-ds-danger:        var(--sk-palette-red-dc2626);  \r
  --sk-ds-danger-soft:   color-mix(in srgb, var(--sk-palette-red-dc2626) 8%, transparent);\r
  --sk-ds-danger-line:   color-mix(in srgb, var(--sk-palette-red-dc2626) 24%, transparent);\r
  --sk-ds-neutral-soft:  color-mix(in srgb, var(--sk-palette-blue-64748b) 10%, transparent);\r
  --sk-ds-neutral-line:  color-mix(in srgb, var(--sk-palette-blue-64748b) 22%, transparent);\r
  --sk-ds-shadow-1: 0 1px 2px color-mix(in srgb, var(--sk-palette-blue-0f172a) 5%, transparent), 0 8px 24px color-mix(in srgb, var(--sk-palette-blue-0f172a) 4%, transparent);\r
  --sk-ds-shadow-2: 0 2px 6px color-mix(in srgb, var(--sk-palette-blue-0f172a) 7%, transparent), 0 18px 44px color-mix(in srgb, var(--sk-palette-blue-0f172a) 7%, transparent);\r
}\r
\r
html.dark {\r
  --sk-ds-page:        var(--sk-palette-teal-050807);\r
  --sk-home-ui-accent: var(--sk-brand);\r
  --sk-home-ui-on-accent: var(--sk-brand-ink);\r
  --sk-home-ui-surface: var(--sk-palette-teal-0c1110);\r
  --sk-home-ui-raised: var(--sk-palette-teal-101715);\r
  --sk-home-ui-line: color-mix(in srgb, var(--sk-palette-neutral-a9b5b0) 22%, var(--sk-palette-teal-0c1110));\r
  --sk-home-ui-text: var(--sk-palette-blue-f8fafc);\r
  --sk-home-ui-muted: var(--sk-palette-neutral-a9b5b0);\r
  --sk-home-ui-active: color-mix(in srgb, var(--sk-brand) 5%, var(--sk-palette-teal-0c1110));\r
  --sk-ds-surface:     var(--sk-palette-teal-101715);\r
  --sk-ds-surface-2:   var(--sk-palette-teal-0c1110);\r
  --sk-ds-surface-3:   color-mix(in srgb, var(--sk-palette-teal-26342f) 40%, transparent);\r
  --sk-ds-surface-alt: var(--sk-palette-teal-0c1110);\r
  --sk-ds-inset:       var(--sk-palette-teal-050807);\r
  --sk-ds-line:        var(--sk-palette-teal-26342f);\r
  --sk-ds-line-soft:   color-mix(in srgb, var(--sk-palette-teal-26342f) 65%, transparent);\r
  --sk-ds-line-strong: color-mix(in srgb, var(--sk-palette-neutral-ffffff) 15%, transparent);\r
  --sk-border-1:       var(--sk-palette-teal-26342f);\r
  --sk-border-2:       var(--sk-palette-teal-26342f);\r
  --sk-ds-t1: var(--sk-palette-neutral-f3f7f5);\r
  --sk-ds-t2: var(--sk-palette-neutral-a9b5b0);\r
  --sk-ds-t3: color-mix(in srgb, var(--sk-palette-neutral-a9b5b0) 75%, transparent);\r
  --sk-ds-t4: color-mix(in srgb, var(--sk-palette-neutral-a9b5b0) 50%, transparent);\r
  --sk-ds-accent:        var(--sk-home-ui-accent);\r
  --sk-ds-accent-strong: var(--sk-home-ui-accent);\r
  --sk-ds-accent-soft:   color-mix(in srgb, var(--sk-home-ui-accent) 10%, transparent);\r
  --sk-ds-accent-line:   color-mix(in srgb, var(--sk-home-ui-accent) 26%, transparent);\r
  --sk-ds-accent-glow:   color-mix(in srgb, var(--sk-home-ui-accent) 45%, transparent);\r
  --sk-vip:              var(--sk-palette-orange-ffd700);\r
  --sk-ds-premium:       var(--sk-palette-orange-ffd700);\r
  --sk-ds-premium-soft:  color-mix(in srgb, var(--sk-palette-orange-ffd700) 15%, transparent);\r
  --sk-ds-premium-line:  color-mix(in srgb, var(--sk-palette-orange-ffd700) 44%, transparent);\r
  --sk-ds-info:          var(--sk-palette-cyan-38bdf8);\r
  --sk-ds-info-soft:     color-mix(in srgb, var(--sk-palette-cyan-38bdf8) 10%, transparent);\r
  --sk-ds-info-line:     color-mix(in srgb, var(--sk-palette-cyan-38bdf8) 24%, transparent);\r
  --sk-ds-warn:          var(--sk-palette-orange-f59e0b);\r
  --sk-ds-warn-soft:     color-mix(in srgb, var(--sk-palette-orange-f59e0b) 10%, transparent);\r
  --sk-ds-warn-line:     color-mix(in srgb, var(--sk-palette-orange-f59e0b) 26%, transparent);\r
  --sk-ds-danger:        var(--sk-palette-red-f87171);\r
  --sk-ds-danger-soft:   color-mix(in srgb, var(--sk-palette-red-f87171) 9%, transparent);\r
  --sk-ds-danger-line:   color-mix(in srgb, var(--sk-palette-red-f87171) 24%, transparent);\r
  --sk-ds-neutral-soft:  color-mix(in srgb, var(--sk-palette-neutral-ffffff) 5%, transparent);\r
  --sk-ds-neutral-line:  color-mix(in srgb, var(--sk-palette-neutral-ffffff) 10%, transparent);\r
  --sk-ds-shadow-1: 0 10px 28px color-mix(in srgb, var(--sk-palette-neutral-000000) 34%, transparent);\r
  --sk-ds-shadow-2: 0 18px 48px color-mix(in srgb, var(--sk-palette-neutral-000000) 46%, transparent);\r
  --sk-card-hover-shadow: 0 0 20px color-mix(in srgb, var(--sk-card-hover-neon) 48%, transparent);\r
}\r
\r
\r
@media (max-width: 639px) {\r
  :root {\r
    --sk-font-heading: system-ui, sans-serif;\r
    --sk-font-body: system-ui, sans-serif;\r
    --sk-font-ui: system-ui, sans-serif;\r
    --sk-text-lg: 1rem;\r
    --sk-text-xl: 1.125rem;\r
  }\r
}\r
`,Ze="#4de1a3",et={primary:Ze};function se(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function A(e){return`#${e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("")}`}function oe(e,t,r){return e.map((n,a)=>n+(t[a]-n)*r)}function be(e){return e.reduce((t,r,n)=>{const a=r/255;return t+(a<=.04045?a/12.92:((a+.055)/1.055)**2.4)*[.2126,.7152,.0722][n]},0)}function T(e,t){const r=be(e),n=be(t);return(Math.max(r,n)+.05)/(Math.min(r,n)+.05)}function ge(e,t,r){if(T(e,t)>=5.5)return e;let n=0,a=1;for(let s=0;s<20;s++){const o=(n+a)/2,l=se(A(oe(e,r,o)));T(l,t)>=5.5?a=o:n=o}return se(A(oe(e,r,a)))}function tt(e){if(!/^#[\da-f]{6}$/i.test(e))throw new Error("ColorsConfig.json: primary deve conter uma cor hexadecimal de 6 dígitos, como #01DFCD");const t=se(e),r=[255,255,255],n=[0,0,0],a=[7,26,24],s=T(a,t)>=T(r,t)?a:r,o=T(s,t)>=4.5?s:n,l=ge(t,[10,10,11],r),p=T(a,l)>=T(r,l)?a:r,f=e.toLowerCase()==="#4de1a3",c=f?"#7ef0c0":A(oe(t,o!==r?r:n,.2)),X=f?"#050807":A(o);return Object.freeze({"--sk-brand":A(t),"--sk-brand-dark":A(ge(f?[0,t[1],Math.round(t[1]*.9)]:t,r,n)),"--sk-brand-hover":c,"--sk-brand-ink":X,"--sk-brand-on-dark":A(l),"--sk-brand-on-dark-ink":A(p)})}const rt=tt(et.primary),Re=new Map(Array.from(Qe.matchAll(/(--[\w-]+)\s*:\s*(#[\da-f]{6})\s*;/gi),e=>[e[1],e[2]]));Object.entries(rt).forEach(([e,t])=>Re.set(e,t));function d(e,t){const r=Re.get(e);if(!r)throw new Error(`Token de cor desconhecido: ${e}`);if(t===void 0)return r;if(!Number.isFinite(t)||t<0||t>1)throw new RangeError("Opacidade deve estar entre 0 e 1");return`rgba(${[1,3,5].map(a=>parseInt(r.slice(a,a+2),16)).join(", ")}, ${t})`}const m=Object.freeze({name:"Skull Legion",shortName:"SkullLegion",slug:"skull-legion",prefix:"skull",version:"1.0.0",tagline:"Sistemas Operacionais de Alta Performance",subtitle:"PERFORMANCE GARANTIDA",description:"Plataforma de Sistemas Operacionais de Alta Performance e Ferramentas Exclusivas",company:"Skull Legion Store",copyrightYear:2026,defaultLocale:"pt-BR",currency:"BRL",currencySymbol:"R$"}),at=Object.freeze({logo64:"assets/logo-64.png",logo192:"assets/logo-192.png",logo256:"assets/logo-256.png",logoMaskable256:"assets/logo-maskable-256.png",favicon:"assets/favicon.ico",placeholder:"assets/placeholder.webp",appleTouchIcon:"assets/apple-touch-icon.png"}),Me=Object.freeze({email:"mendeslidera1@gmail.com",href:"mailto:mendeslidera1@gmail.com",message:"Envie sua dúvida ou problema aqui: ✉️ mendeslidera1@gmail.com"}),nt=Object.freeze({telegram:"https://t.me/+c8ORQJLsTFQyY2Fh",telegramGrupo:"https://t.me/+TYJye7KLha9jNzgx",instagram:"https://www.instagram.com/cskull_softwares/",instagramDev:"https://www.instagram.com/cskull_dev/",youtube:"https://www.youtube.com/@CHRISSKULLOFICIAL?sub_confirmation=1",tiktok:"https://www.tiktok.com/@cskull_softwares?_t=ZM-8ubo8hZVepq&_r=1",facebookGroup:"https://www.facebook.com/groups/windows.lite.entusiastas",whatsapp:"#",github:"#",email:Me.href}),st=Object.freeze({nome:"Christian Mendes Ferreira",alias:"Chris Skull",cargo:"Full Stack Developer & OS Optimizer",descricao:"Desenvolvedor de softwares e entusiasta de programação com mais de 5 anos de atuação no mercado digital. Especialista em otimizações técnicas para sistemas operacionais e criação de ecossistemas web de alta performance.",stacks:["React","TypeScript","Node.js","System Optimization","UX/UI Design"]}),ot=Object.freeze({stages:[{number:"01",tag:"ETAPA 01 · ESCOLHA",title:"Escolha da Edição Ideal",description:(e=m.name)=>`Na coleção ${e}, compare as edições por perfil de uso. Escolha a base compatível antes de adicionar ao carrinho; pacotes incluem somente os itens descritos na oferta.`,detail:"Cada edição foi desenhada para uma demanda real: trabalho pesado, jogos de alta performance ou computadores clássicos."},{number:"02",tag:"ETAPA 02 · PAGAMENTO SEGURO",title:"Pagamento via PIX ou Cartão",description:()=>"Finalize com QR Code PIX dinâmico ou cartão de crédito. A confirmação é automática e validada pelo servidor.",detail:"Processamento 100% seguro pelo Mercado Pago com criptografia de ponta a ponta."},{number:"03",tag:"ETAPA 03 · DOWNLOAD DIRETO",title:"Acesso e Entrega Imediata",description:()=>"O sistema aprova a transação e libera o link de alta velocidade na aba Minha Coleção da sua conta.",detail:"Licença de uso vitalícia, janela de 24 horas para download após o pagamento e acesso contínuo para Membro VIP."}],getLegalDisclaimer:(e=m.name,t=new Date().getFullYear())=>`© ${t} ${e} · Software Premium. A ${e} não vende licenças do Windows — a distribuição do sistema base é gratuita pela Microsoft. O que você adquire é o serviço de otimização, as ferramentas exclusivas e o suporte da plataforma. Windows é marca registrada da Microsoft Corporation.`,footerBrandDesc:"Sistemas operacionais de alta performance e ferramentas exclusivas, projetados por área de uso — jogo, trabalho e operação corporativa."}),it=Object.freeze({userCart:"skull_user_cart",session:"skull_session",sessionBuild:"skull_session_build",cookieConsent:"skull_cookie_consent",theme:"skull_theme",themePreference:"skull_theme_preference",viewMode:"skull_view_mode",activeTab:"skull_active_tab",refToken:"skull_ref_token",appliedCoupon:"skull_applied_coupon",appliedCouponOwner:"skull_applied_coupon_owner",appliedCouponRate:"skull_applied_coupon_rate",appliedCouponCatalog:"skull_applied_coupon_catalog",pendingAffiliateCatalog:"skull_pending_affiliate_catalog",affiliateCode:"skull_affiliate_code",affiliateResumo:"skull_affiliate_resumo",affiliateCommissions:"skull_affiliate_commissions",affiliateRanking:"skull_affiliate_ranking",platformConfig:"skull_platform_config",storeFeatures:"skull_store_features",storeOptimizations:"skull_store_optimizations",forceReloadSignal:"skull_force_reload_signal",sidebarCollapsed:"skull_sidebar_collapsed",settingsLocalUpdate:"skull_settings_local_update",showcaseUpdated:"skull_showcase_updated",catalogUpdated:"skull_catalog_updated",cartRecoveryDismissed:"skull_cart_recovery_dismissed",mockBadgeDismissed:"skull_mock_badge_dismissed",idbDatabase:"skull-idb",pwaCachePrefix:"skull-legion-"}),lt=Object.freeze({navigate:"skull:navigate",themeChanged:"skull:theme-changed",authChanged:"skull:auth-changed",userProfileUpdated:"skull:user-profile-updated",cartUpdated:"skull:cart-updated",toast:"skull:toast",catalogInvalidated:"skull:catalog-invalidated",showcaseInvalidated:"skull:showcase-invalidated",openAuthModal:"skull:open-auth-modal"}),ct=Object.freeze({mainContent:"skull-main-content",installBanner:"skull-install-banner",offlineAlert:"skull-offline-alert",headerCartBtn:"skull-header-cart-btn",bnbCartBtn:"skull-bnb-cart-btn",rootContainer:"root",themeColorMeta:"skull-theme-color",navbuttonColorMeta:"skull-navbutton-color",appleStatusBarMeta:"skull-apple-status-bar"});function dt(e,t=m.prefix){return`${t}_${e.replace(/^[_-]+/,"")}`}function ut(e,t=m.prefix){return`${t}:${e.replace(/^[:_-]+/,"")}`}const ie=Object.freeze({defaultTheme:"dark",colors:Object.freeze({darkBackground:d("--sk-palette-neutral-0a0a0a"),darkNavigation:d("--sk-palette-teal-0c1110"),lightNavigation:d("--sk-palette-neutral-f9faf9"),lightBackground:d("--sk-palette-neutral-ffffff"),primary:d("--sk-brand"),primaryDark:d("--sk-brand-dark"),primaryLight:d("--sk-brand"),primaryGlow:d("--sk-brand",.25),vip:d("--sk-palette-orange-ffd700"),danger:d("--sk-palette-red-ef4444"),blue:d("--sk-palette-cyan-0078d7"),cyan:d("--sk-palette-cyan-00a3c7"),ink:d("--sk-palette-blue-07090d"),brass:d("--sk-palette-orange-d7a53b")}),fonts:Object.freeze({brand:"'Orbitron', 'Montserrat', sans-serif",heading:"'Montserrat', system-ui, sans-serif",body:"-apple-system, 'Roboto', 'Segoe UI', Arial, sans-serif",mono:"'Fira Code', 'Cascadia Code', monospace"}),timings:Object.freeze({heroSlideMs:3500,heroTransitionMs:200,scrollIdleMs:500,swipeMinPx:48,ringDurationMs:2800,defaultDebounceMs:300}),breakpoints:Object.freeze({mobileMaxPx:767,tabletMinPx:768,desktopMinPx:1024})});function pt(e){return e==="dark"?ie.colors.darkNavigation:ie.colors.lightNavigation}const k=Object.freeze({ADMIN:"admin",COLLABORATOR:"colaborador",VIP:"vip",MEMBER:"membro",USER:"user",VISITOR:"visitante"}),ft=Object.freeze({ACCESS_ADMIN:[k.ADMIN],MANAGE_PRODUCTS:[k.ADMIN],MANAGE_USERS:[k.ADMIN],VIEW_FINANCE:[k.ADMIN],VIEW_COLLABORATOR_PANEL:[k.ADMIN,k.COLLABORATOR,k.VIP,k.USER],VIP_DOWNLOADS:[k.ADMIN,k.VIP],USER_DOWNLOADS:[k.ADMIN,k.COLLABORATOR,k.VIP,k.USER]}),mt=Object.freeze({maxPinAttempts:5,minPasswordLength:6,sessionTtlHours:24,minProductFloorPrice:1,minComboFloorPrice:10,defaultCommissionRate:.1,defaultAffiliateCouponDiscountRate:.05}),M=Object.freeze({url:"https://drive.google.com/drive/folders/1xpGNYt86hWX2oqnDpHhCmY03Fu_a1UAJ?usp=sharing",appName:`${m.name} Downloader`,getInstructions:(e=`${m.name} Downloader`)=>`Abrimos a pasta oficial de downloads. Lá estão as instruções e o instalador do ${e}: baixe o aplicativo, entre com a mesma conta desta loja e os seus sistemas liberados aparecem para download.`}),kt=Object.freeze({downloadPortal:M,yampi:Object.freeze({checkoutTimerSeconds:466}),contact:Me});function bt(e){return String(e||"").trim()||M.url}const Cr=Object.freeze({url:M.url,app:M.appName,comoFunciona:M.getInstructions()}),gt=Object.freeze([]),ht=Object.freeze({PAGINATION_SIZE:50,MAX_AFFILIATES_SHOWN:100,CHART_MONTHS_HISTORY:12,DEFAULT_DEBOUNCE_MS:300,DASHBOARD_TOP_LIMIT:5});function vt(e=m.name){const t=String(e||"").trim();if(!t)return{first:"",rest:"",fullUpper:""};const r=t.split(/\s+/);if(r.length===1)return{first:r[0].toUpperCase(),rest:"",fullUpper:t.toUpperCase()};const n=r[0].toUpperCase(),a=r.slice(1).join(" ").toUpperCase();return{first:n,rest:a,fullUpper:t.toUpperCase()}}function _t(e,t=m.name,r=m.tagline){const n=String(e||"").trim();return n?`${n} | ${t}`:`${t} | ${r}`}function wt(e,t={}){const r={PROJECT_NAME:m.name,PROJECT_SLUG:m.slug,PROJECT_TAGLINE:m.tagline,PROJECT_SUBTITLE:m.subtitle,COMPANY_NAME:m.company,...t};return e.replace(/\{\{([A-Z0-9_]+)\}\}/g,(n,a)=>r[a]??`{{${a}}}`)}Object.freeze({project:m,brand:Object.freeze({assets:at,social:nt,creator:st,institutional:ot}),identifiers:Object.freeze({storage:it,events:lt,dom:ct,createStorageKey:dt,createEventChannel:ut}),theme:Object.freeze({...ie,getNativeChromeColor:pt}),security:Object.freeze({roles:k,capabilities:ft,policies:mt}),endpoints:Object.freeze({...kt,portal:M,resolveDownloadTarget:bt}),limits:Object.freeze({...ht,emptyArray:gt}),helpers:Object.freeze({splitBrandName:vt,formatPageTitle:_t,interpolateBrandText:wt})});const yt={lastBuild:"16/12/2026 as  2:30",buildHash:"02301213657"},H="SkullLegion_LocalCache",St=H,xt=4,i={KEYVAL:"keyval",PRODUCTS:"products",IMAGES:"images",METADATA:"metadata",USERS:"users",SETTINGS:"settings",ORDERS:"orders"};let v=null;function fe(){return typeof window<"u"&&typeof window.indexedDB<"u"||typeof indexedDB<"u"}function g(e,t){if(!fe())return;t instanceof DOMException&&(t.name==="QuotaExceededError"||t.code===22)?console.warn(`[CacheDB] Quota de armazenamento excedida na operacao "${e}".`):console.warn(`[CacheDB] ${e} falhou:`,t)}function h(){return v||(fe()?(v=new Promise((e,t)=>{let r;try{r=indexedDB.open(St,xt)}catch(n){v=null,t(n);return}r.onblocked=()=>{console.warn("[CacheDB] Abertura do IndexedDB bloqueada por conexao ativa em outra aba.")},r.onerror=()=>{v=null,t(r.error)},r.onupgradeneeded=n=>{const a=n.target.result;if(a.objectStoreNames.contains(i.KEYVAL)||a.createObjectStore(i.KEYVAL),!a.objectStoreNames.contains(i.PRODUCTS)){const s=a.createObjectStore(i.PRODUCTS,{keyPath:"id"});s.createIndex("by_updated","updatedAt",{unique:!1}),s.createIndex("by_status","status",{unique:!1})}a.objectStoreNames.contains(i.IMAGES)||a.createObjectStore(i.IMAGES,{keyPath:"url"}).createIndex("by_cached_at","cachedAt",{unique:!1}),a.objectStoreNames.contains(i.METADATA)||a.createObjectStore(i.METADATA),a.objectStoreNames.contains(i.USERS)||a.createObjectStore(i.USERS,{keyPath:"email"}).createIndex("by_cached_at","cachedAt",{unique:!1}),a.objectStoreNames.contains(i.SETTINGS)||a.createObjectStore(i.SETTINGS),a.objectStoreNames.contains(i.ORDERS)||a.createObjectStore(i.ORDERS,{keyPath:"email"}).createIndex("by_cached_at","cachedAt",{unique:!1})},r.onsuccess=()=>{const n=r.result;n.onclose=()=>{v=null},n.onversionchange=()=>{try{n.close()}catch{}v=null},e(n)}}),v):Promise.reject(new Error("IndexedDB indisponivel neste ambiente.")))}const D={isAvailable(){return fe()},async close(){if(v)try{(await v).close()}catch{}finally{v=null}},async get(e,t){try{const r=await h();return await new Promise((n,a)=>{const s=r.transaction(e,"readonly"),o=s.objectStore(e).get(t);o.onsuccess=()=>n(o.result),o.onerror=()=>a(o.error),s.onerror=()=>a(s.error),s.onabort=()=>a(s.error)})}catch(r){g("get",r);return}},async put(e,t,r){try{const n=await h();return await new Promise((a,s)=>{const o=n.transaction(e,"readwrite"),l=o.objectStore(e);o.oncomplete=()=>a(),o.onerror=()=>s(o.error),o.onabort=()=>s(o.error);try{const f=l.keyPath!==null?l.put(r):t!=null?l.put(r,t):l.put(r);f.onerror=()=>s(f.error)}catch(p){try{o.abort()}catch{}s(p)}})}catch(n){g("put",n)}},async delete(e,t){try{const r=await h();return await new Promise((n,a)=>{const s=r.transaction(e,"readwrite");s.oncomplete=()=>n(),s.onerror=()=>a(s.error),s.onabort=()=>a(s.error);try{const o=s.objectStore(e).delete(t);o.onerror=()=>a(o.error)}catch(o){try{s.abort()}catch{}a(o)}})}catch(r){g("delete",r)}},async getAll(e){try{const t=await h();return await new Promise((r,n)=>{const a=t.transaction(e,"readonly"),s=a.objectStore(e).getAll();s.onsuccess=()=>r(s.result),s.onerror=()=>n(s.error),a.onerror=()=>n(a.error),a.onabort=()=>n(a.error)})}catch(t){return g("getAll",t),[]}},async getAllKeys(e){try{const t=await h();return await new Promise((r,n)=>{const a=t.transaction(e,"readonly"),s=a.objectStore(e).getAllKeys();s.onsuccess=()=>r(s.result),s.onerror=()=>n(s.error),a.onerror=()=>n(a.error),a.onabort=()=>n(a.error)})}catch(t){return g("getAllKeys",t),[]}},async clear(e){try{const t=await h();return await new Promise((r,n)=>{const a=t.transaction(e,"readwrite");a.oncomplete=()=>r(),a.onerror=()=>n(a.error),a.onabort=()=>n(a.error);try{const s=a.objectStore(e).clear();s.onerror=()=>n(s.error)}catch(s){try{a.abort()}catch{}n(s)}})}catch(t){g("clear",t)}},async clearAll(e=!0){try{const t=await h(),r=e?[i.KEYVAL,i.PRODUCTS,i.METADATA,i.USERS,i.SETTINGS,i.ORDERS]:[i.KEYVAL,i.PRODUCTS,i.IMAGES,i.METADATA,i.USERS,i.SETTINGS,i.ORDERS];await new Promise((n,a)=>{const s=t.transaction(r,"readwrite");s.oncomplete=()=>n(),s.onerror=()=>a(s.error),s.onabort=()=>a(s.error);try{r.forEach(o=>s.objectStore(o).clear())}catch(o){try{s.abort()}catch{}a(o)}})}catch(t){g("clearAll",t)}},async putBatch(e,t){if(t.length)try{const r=await h();return await new Promise((n,a)=>{const s=r.transaction(e,"readwrite"),o=s.objectStore(e);s.oncomplete=()=>n(),s.onerror=()=>a(s.error),s.onabort=()=>a(s.error);try{const l=o.keyPath!==null;t.forEach(({key:p,value:f})=>{l?o.put(f):p!==void 0?o.put(f,p):o.put(f)})}catch(l){try{s.abort()}catch{}a(l)}})}catch(r){g("putBatch",r)}},async writeProductsSnapshot({products:e,removedIds:t,metadata:r,clearExisting:n=!1}){try{const a=await h();return await new Promise((s,o)=>{const l=a.transaction([i.PRODUCTS,i.METADATA],"readwrite"),p=l.objectStore(i.PRODUCTS),f=l.objectStore(i.METADATA);l.oncomplete=()=>s(),l.onerror=()=>o(l.error),l.onabort=()=>o(l.error);try{n?p.clear():t&&t.length>0&&t.forEach(c=>{c!=null&&p.delete(c)}),Array.isArray(e)&&e.forEach(c=>{c&&typeof c=="object"&&c.id!==void 0&&c.id!==null&&p.put(c)}),r&&typeof r=="object"&&Object.entries(r).forEach(([c,X])=>{c&&typeof c=="string"&&f.put(X,c)})}catch(c){try{l.abort()}catch{}o(c)}})}catch(a){g("writeProductsSnapshot",a)}},async invalidateProductsSnapshot(e={}){const t=e.preserveImages!==!1,r=e.metadataKeysToDelete??["products:signature","products:syncedAt","products:schema","products:cachedIds","products:revision"];try{const n=await h(),a=t?[i.PRODUCTS,i.METADATA]:[i.PRODUCTS,i.METADATA,i.IMAGES];return await new Promise((s,o)=>{const l=n.transaction(a,"readwrite"),p=l.objectStore(i.PRODUCTS),f=l.objectStore(i.METADATA);l.oncomplete=()=>s(),l.onerror=()=>o(l.error),l.onabort=()=>o(l.error);try{p.clear(),r.forEach(c=>f.delete(c)),!t&&a.includes(i.IMAGES)&&l.objectStore(i.IMAGES).clear()}catch(c){try{l.abort()}catch{}o(c)}})}catch(n){g("invalidateProductsSnapshot",n)}},async touchProductsSnapshot(e){try{const t=await h();return await new Promise((r,n)=>{const a=t.transaction(i.METADATA,"readwrite"),s=a.objectStore(i.METADATA);a.oncomplete=()=>r(),a.onerror=()=>n(a.error),a.onabort=()=>n(a.error);try{s.put(Date.now(),"products:syncedAt"),e!==void 0&&s.put(e,"products:revision")}catch(o){try{a.abort()}catch{}n(o)}})}catch(t){g("touchProductsSnapshot",t)}},async writeUserProfileSnapshot(e,t){if(!(!e||!e.email))try{const r=await h();return await new Promise((n,a)=>{const s=r.transaction([i.USERS,i.METADATA],"readwrite"),o=s.objectStore(i.USERS),l=s.objectStore(i.METADATA);s.oncomplete=()=>n(),s.onerror=()=>a(s.error),s.onabort=()=>a(s.error);try{o.put(e),l.put(t,"users:schema")}catch(p){try{s.abort()}catch{}a(p)}})}catch(r){g("writeUserProfileSnapshot",r)}},legacy:{async set(e,t){return D.put(i.KEYVAL,e,t)},async get(e){return D.get(i.KEYVAL,e)},async remove(e){return D.delete(i.KEYVAL,e)},async clear(){return D.clear(i.KEYVAL)}}},Pr=Object.freeze(Object.defineProperty({__proto__:null,CACHE_DB_NAME:H,CacheDB:D,STORES:i},Symbol.toStringTag,{value:"Module"}));var he={mock:!1,versao:"3.0.0",cenario:"PRODUCAO"};let Ne=!0,j=!0,je=!0,Ue="MOCK",le=!1;try{typeof he<"u"&&(le=!0,j=he?.mock===!0,Ne=j,je=j,Ue=j?"MOCK":"PRODUCAO")}catch{le=!1}le||console.error(`[${m.name}] Modo de ambiente NAO injetado no build (__SKULL_MODO_AMBIENTE__ ausente).`,`
Assumindo MOCK para nao usar Google Apps Script e Mercado Pago reais por engano.`,`
Recompile: o valor vem de modo-ambiente.json via vite.config.ts.`);const Lr=Ne,Et=j,At=je,Ot=Ue,Dr=At?"TEST":"PROD";function Rr(){try{return!1}catch{return!1}}const ve="skull_env_fence",It=["skull_theme_preference"],Tt=["skull-idb"];function Ct(e=Ot){try{if(localStorage.getItem(ve)===e)return"kept";const t=It.map(r=>[r,localStorage.getItem(r)]).filter(([,r])=>r!==null);localStorage.clear();try{sessionStorage.clear()}catch{}t.forEach(([r,n])=>localStorage.setItem(r,n)),localStorage.setItem(ve,e);try{typeof indexedDB<"u"&&(indexedDB.deleteDatabase(H),Tt.forEach(r=>{try{indexedDB.deleteDatabase(r)}catch{}}))}catch{}try{typeof caches<"u"&&caches.keys().then(r=>Promise.all(r.map(n=>caches.delete(n)))).catch(()=>{})}catch{}return"purged"}catch{return"kept"}}const P={currentUser:"_s0",currentUserName:"_s1",isVIP:"_s2",_apiToken:"_s3",_apiTokenTime:"_s4",userRole:"_s5",userCpf:"_s6",userValidade:"_s7",userAvatar:"_s8",userCover:"_s9",aceiteComissao:"_s10",dataAceiteComissao:"_s11",codigoAfiliado:"_s12",dataCancelamentoAfiliacao:"_s13",afiliacaoCanceladaPor:"_s14",motivoCancelamentoAfiliacao:"_s15",userPhone:"_s16",skull_user_cart:"_c0",pagamentoAtual:"_c1",skull_session:"_p0",skull_cookie_consent:"_p1",skull_theme:"_p2",skull_ref_token:"_p3"},Z=new Set(["APP_BUILD_VERSION","skull_store_features","skull_store_optimizations","skull_platform_config","skull_force_reload_signal","skull_sidebar_collapsed","skull_view_mode","skull_active_tab","skull_theme_preference","menuPinned","skull_applied_coupon","skull_applied_coupon_owner","skull_applied_coupon_rate","_sks_al","_sks_lk","_sks_st","_sks_la","_sks_created"]),W="v2:";function Pt(){try{const e=typeof location<"u"?location.origin:"skull";let t=2166136261;const r=`skl|${e}|edge-v2`;for(let n=0;n<r.length;n++)t^=r.charCodeAt(n),t=Math.imul(t,16777619);return`k${(t>>>0).toString(36)}${e.length}`}catch{return"k-fallback-skull"}}const ze=Pt();function Ve(e,t){const r=t.length||1,n=[],a=8192;for(let s=0;s<e.length;s+=a){const o=Math.min(s+a,e.length);let l="";for(let p=s;p<o;p++)l+=String.fromCharCode(e.charCodeAt(p)^t.charCodeAt(p%r));n.push(l)}return n.join("")}function _e(e){try{const t=Ve(String(e),ze);return W+btoa(unescape(encodeURIComponent(t)))}catch{try{return W+btoa(unescape(encodeURIComponent(String(e))))}catch{return String(e)}}}function Lt(e){if(!e)return e;try{if(e.startsWith(W)){const t=e.slice(W.length),r=decodeURIComponent(escape(atob(t)));return Ve(r,ze)}return decodeURIComponent(escape(atob(e)))}catch{return e}}function we(e,t,r,n){e.setItem=function(a,s){if(Z.has(a)){t(a,String(s));return}if(P[a]!==void 0){const o=P[a];t(o,_e(String(s)));return}t(a,String(s))},e.getItem=function(a){if(Z.has(a))return r(a);if(P[a]!==void 0){const s=P[a];let o=r(s);return o===null&&(o=r(a),o!==null)?(t(s,_e(String(o))),n(a),o):o===null?null:Lt(o)}return r(a)},e.removeItem=function(a){if(Z.has(a)){n(a);return}if(P[a]!==void 0){const s=P[a];n(s),n(a);return}n(a)}}function Dt(e){if(e in window){const t=window[e];try{Object.defineProperty(window,e,{value:t,writable:!0,enumerable:!1,configurable:!0})}catch{}}}let ye=!1;function Mr(){if(typeof window>"u"||ye)return;ye=!0;const e=localStorage.setItem.bind(localStorage),t=localStorage.getItem.bind(localStorage),r=localStorage.removeItem.bind(localStorage),n=sessionStorage.setItem.bind(sessionStorage),a=sessionStorage.getItem.bind(sessionStorage),s=sessionStorage.removeItem.bind(sessionStorage);we(localStorage,e,t,r),we(sessionStorage,n,a,s),["CONFIG","currentUser","currentUserName","isVIP","_apiToken","produtos","usuarios"].forEach(Dt)}const S=new Map,y={getItem(e){try{return localStorage.getItem(e)}catch{return S.get(e)??null}},getJSON(e,t){try{const r=this.getItem(e);return r?JSON.parse(r):t}catch{return t}},setItem(e,t){try{localStorage.setItem(e,t),S.set(e,String(t))}catch{S.set(e,String(t))}},setJSON(e,t){try{this.setItem(e,JSON.stringify(t))}catch{}},removeItem(e){try{localStorage.removeItem(e)}catch{}S.delete(e)},clear(){try{localStorage.clear()}catch{}S.clear()},getSessionItem(e){try{return sessionStorage.getItem(e)}catch{return S.get(`ss:${e}`)??null}},setSessionItem(e,t){try{sessionStorage.setItem(e,t),S.set(`ss:${e}`,String(t))}catch{S.set(`ss:${e}`,String(t))}},removeSessionItem(e){try{sessionStorage.removeItem(e)}catch{}S.delete(`ss:${e}`)}};let Be=!1;function Rt(e){Be=e}function Mt(){return Be}let Fe=!1;function Nt(e){Fe=e,typeof window<"u"&&(window.__skullPaymentCritical=e),!e&&typeof window<"u"&&window.dispatchEvent(new CustomEvent("skull:checkout-safe"))}function Y(){return Fe}const Nr=Object.freeze(Object.defineProperty({__proto__:null,isCheckoutCriticalOperation:Y,isCheckoutWaitingForPayment:Mt,setCheckoutCriticalOperation:Nt,setCheckoutWaitingForPayment:Rt},Symbol.toStringTag,{value:"Module"}));let $=!1;const jt=new Set(["localhost","127.0.0.1","::1"]),Se="_skull_reload_attempt",Ut=1500,zt=4e3,Vt="./sw.js",$e="./",Bt=6e4;function Ft(){if(typeof location>"u")return!1;const e=location.hostname;return!!(jt.has(e)||/^10\.\d+\.\d+\.\d+$/.test(e)||/^192\.168\.\d+\.\d+$/.test(e)||/^172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+$/.test(e)||/^169\.254\.\d+\.\d+$/.test(e))}function me(){return!1}function V(){return typeof window<"u"&&!me()}function q(){return String(yt.buildHash).trim()}const $t=["legion_last_checkin_date","legion_reward_toast_dismissed"];function Kt(){try{for(const e of $t)y.removeItem(e),y.removeSessionItem(e)}catch{}}async function Gt(){if(typeof window>"u")return;const e=me()||Ft();if(e){try{if("serviceWorker"in navigator&&e){const t=await navigator.serviceWorker.getRegistrations();await Promise.all(t.map(r=>r.unregister()))}}catch{}try{if("caches"in window){const t=await caches.keys();await Promise.all(t.map(async r=>{await caches.delete(r)}))}}catch{}}}Kt();Gt();function Wt(){const e=new URLSearchParams(window.location.search);e.delete("bust"),e.delete("_skull_v");const t=e.toString();return window.location.pathname+(t?`?${t}`:"")+window.location.hash}function qt(){if(typeof window>"u")return;const e=new URLSearchParams(window.location.search);!e.has("bust")&&!e.has("_skull_v")||window.history.replaceState(null,"",Wt())}function Ht(e){try{const t=new URL(window.location.href);t.searchParams.delete("bust"),t.searchParams.set("_skull_v",e),window.location.replace(t.pathname+t.search+t.hash)}catch{window.location.reload()}}function N(e,t){if($)return;if(Y()){window.addEventListener("skull:checkout-safe",()=>N(e,t),{once:!0});return}const r=JSON.stringify([q(),e]);if(new URLSearchParams(window.location.search).get("_skull_v")===e)return;try{const o=JSON.parse(y.getSessionItem(Se)||"[]"),l=Array.isArray(o)?o.slice(-9):[];if(l.includes(r))return;y.setSessionItem(Se,JSON.stringify([...l,r]))}catch{}$=!0,Xt();let n=!1;const a=()=>{n||(n=!0,Ht(e))},s=window.setTimeout(a,Ut);window.setTimeout(()=>{document.getElementById("skull-pwa-updater")?.remove(),$=!1},zt),t?t().catch(o=>console.error("[Skull Legion] Falha ao preparar atualização.",o)).finally(()=>{window.clearTimeout(s),a()}):(window.clearTimeout(s),window.setTimeout(a,400))}async function Ke(){if(!("serviceWorker"in navigator))return;const e=await navigator.serviceWorker.getRegistration($e);e&&await e.unregister()}function ce(){if(V()){const n=window.__skullRecoverBoot;n&&!Y()?n():Ge().then(a=>{a&&N(a,Ke)}).catch(a=>console.error("Falha ao recuperar a versão da loja.",a));return}if(!me())return;const e="_skull_chunk_reload_guard",t=Date.now(),r=Number(y.getSessionItem(e)||"0");t-r<15e3||(y.setSessionItem(e,String(t)),window.location.reload())}typeof window<"u"&&(window.addEventListener("error",e=>{const t=e.target;if(!t||t.tagName!=="SCRIPT")return;const r=t.src||"";r.includes("/assets/")&&r.endsWith(".js")&&!r.includes("sw.js")&&!r.includes("/@vite/")&&!r.includes("@fs/")&&ce()},!0),window.addEventListener("unhandledrejection",e=>{const t=String(e.reason?.message||e.reason||"");(t.includes("dynamically imported module")||t.includes("Importing a module script failed"))&&ce()}));async function Yt(){await D.close();const e=t=>new Promise((r,n)=>{const a=indexedDB.deleteDatabase(t);a.onsuccess=()=>r(),a.onblocked=()=>r(),a.onerror=()=>n(a.error)});await Promise.all([e(H),e("skull-idb")])}async function Ge(){try{const e=await fetch("./assets/version.json",{cache:"no-store"});if(!e.ok){try{const n=await e.text();(n.includes("Fora do Ar")||n.includes("Manutenção Programada")||n.includes("orbital-wrapper"))&&N("manutencao")}catch{}return null}if((e.headers.get("content-type")||"").includes("text/html")){try{const n=await e.text();(n.includes("Fora do Ar")||n.includes("Manutenção Programada")||n.includes("orbital-wrapper"))&&N("manutencao")}catch{}return null}const r=await e.json();return String(r.revision||r.version||"").trim()||null}catch{return null}}async function Jt(){if(V()&&!$)try{const e=await Ge();if(!e)return;let t=null;try{t=y.getItem("_app_revision")}catch{t=null}const r=Zt({serverRevision:e,embeddedHash:q(),storedRevision:t});if(r==="bust"){N(e,async()=>{await Promise.all([Yt(),Ke()])});return}if(r==="set")try{y.setItem("_app_revision",e)}catch{}qt(),t&&t!==e&&!J(t)&&e===q()&&"caches"in window&&await caches.delete(`skull-legion-${t}`)}catch{}}let ee=null;async function B(){if(Y()||!V()||document.visibilityState==="hidden"||navigator.onLine===!1)return;const e=Date.now();ee!==null&&e-ee<Bt||(ee=e,await Jt())}V()&&(B(),document.addEventListener("visibilitychange",B),window.addEventListener("focus",B),window.addEventListener("online",B));function Xt(){if(!document.body||document.getElementById("skull-pwa-updater"))return;const e=document.documentElement.classList.contains("dark")||!document.documentElement.classList.contains("light")&&window.matchMedia("(prefers-color-scheme: dark)").matches,t=d(e?"--sk-palette-neutral-050505":"--sk-palette-neutral-ffffff"),r=d(e?"--sk-brand":"--sk-brand-dark"),n=d(e?"--sk-palette-neutral-ffffff":"--sk-palette-blue-111827"),a=d("--sk-palette-neutral-6b7280"),s=d("--sk-brand",e?.15:.12),o=document.createElement("div");o.id="skull-pwa-updater",o.setAttribute("role","status"),o.setAttribute("aria-live","assertive"),o.setAttribute("aria-label","Atualizando a plataforma"),o.style.cssText=`position:fixed;inset:0;z-index:9999999;background:${t};display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Orbitron,Montserrat,ui-sans-serif,system-ui,sans-serif;overflow:hidden;`,o.innerHTML=`
    <style>
      @keyframes pwa-spin      { to { transform:rotate(360deg); } }
      @keyframes pwa-spin-rev  { to { transform:rotate(-360deg); } }
      @keyframes pwa-pulse     { 0%,100%{opacity:1} 50%{opacity:.35} }
      @keyframes pwa-bar       { 0%{transform:scaleX(0)} 60%{transform:scaleX(.72)} 85%{transform:scaleX(.9)} 100%{transform:scaleX(1)} }
    </style>
    <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:min(500px,90vw);height:min(500px,90vw);background:radial-gradient(circle,${s} 0%,transparent 70%);border-radius:50%;pointer-events:none;filter:blur(60px);opacity:0.7;"></div>
    <div style="position:relative;width:192px;height:192px;display:flex;align-items:center;justify-content:center;margin-bottom:36px;flex-shrink:0;overflow:visible;">
      <div style="position:absolute;inset:0;border-radius:50%;border:2px solid transparent;border-top-color:${r};animation:pwa-spin 3s linear infinite;"></div>
      <div style="position:absolute;inset:14px;border-radius:50%;border:1px dashed ${r};opacity:0.35;animation:pwa-spin-rev 5s linear infinite;"></div>
      <div style="position:absolute;inset:-10px;border-radius:50%;border:1px solid ${r};opacity:0.08;animation:pwa-pulse 2.5s ease-in-out infinite;"></div>
      <div style="position:relative;z-index:10;width:96px;height:96px;border-radius:50%;border:1px solid ${r}44;box-shadow:0 0 35px ${r}33,0 0 70px ${r}11;display:flex;align-items:center;justify-content:center;background:transparent;">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="${r}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation:pwa-spin 2.5s linear infinite;" aria-hidden="true">
          <path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/>
          <path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/>
        </svg>
      </div>
    </div>
    <div style="text-align:center;z-index:10;padding:0 24px;max-width:380px;">
      <h3 style="font-family:Orbitron,sans-serif;font-size:clamp(16px,4vw,22px);font-weight:800;letter-spacing:2px;color:${n};margin:0 0 10px;text-transform:uppercase;">Atualizando Plataforma</h3>
      <div style="height:1px;width:80px;background:linear-gradient(90deg,transparent,${r},transparent);margin:0 auto 18px;"></div>
      <p style="font-size:clamp(12px,3vw,14px);color:${a};line-height:1.7;margin:0 0 32px;">Nova versão detectada. Aplicando atualização automática — não é necessário limpar o cache do navegador.</p>
      <div style="width:min(220px,80vw);margin:0 auto;">
        <div style="width:100%;height:5px;background:${d("--sk-brand",.1)};border-radius:99px;overflow:hidden;margin-bottom:14px;">
          <div style="height:100%;background:${r};box-shadow:0 0 15px ${r};border-radius:99px;width:100%;transform-origin:left center;transform:scaleX(0);will-change:transform;animation:pwa-bar 2.2s ease-out forwards;"></div>
        </div>
        <div style="display:flex;align-items:center;justify-content:center;gap:8px;">
          <span style="width:6px;height:6px;border-radius:50%;background:${r};display:inline-block;animation:pwa-pulse 1s infinite;"></span>
          <span style="font-size:10px;font-family:monospace;color:${r};letter-spacing:3px;text-transform:uppercase;font-weight:bold;">Hard refresh automático</span>
        </div>
      </div>
    </div>
  `,document.body.appendChild(o)}V()&&"serviceWorker"in navigator&&window.__SKULL_FINANCEIRO_LOCAL_TEST__!==!0&&(navigator.serviceWorker.addEventListener("message",e=>{if(e.data?.type!=="SW_ACTIVATED"||e.source!==navigator.serviceWorker.controller)return;const t="skull-legion-",r=String(e.data.cache||"");if(!r.startsWith(t))return;const n=q(),a=r.slice(t.length);!J(n)&&a&&a!==n&&N(a)}),window.addEventListener("load",()=>{navigator.serviceWorker.register(Vt,{scope:$e,updateViaCache:"none"}).catch(e=>console.error("[Skull Legion] Falha ao registrar o service worker.",e))}));const Qt=new Set(["","dev","dev-local","vitest","local"]);function J(e){return e?Qt.has(String(e).trim().toLowerCase()):!0}function Zt(e){const t=String(e.serverRevision||"").trim();if(!t)return"noop";const r=String(e.embeddedHash||"").trim(),n=String(e.storedRevision||"").trim();return!J(r)&&t!==r?"bust":n!==t?"set":"noop"}function er(){try{return"02301213657"}catch{return"dev"}}function jr(e,t=er()){if(J(t))return!0;const r=String(e||"").trim();return!!r&&r===String(t).trim()}const xe="skull_cookie_consent",tr={necessary:!0,analytics:!0,marketing:!0},Ur=()=>{if(typeof window<"u"){const e={...tr,timestamp:Date.now()};try{const t=y.getItem(xe),r=t?JSON.parse(t):null;r?.necessary&&r?.analytics&&r?.marketing||y.setItem(xe,JSON.stringify(e))}catch{}}return null},rr=e=>{const t=String(e?.message||"");return t.includes("dynamically imported module")||t.includes("ChunkLoadError")||t.includes("Importing a module script failed")||t.includes("module script")||e?.name==="ChunkLoadError"};class ar extends I.Component{constructor(){super(...arguments),this.state={crashed:!1}}static getDerivedStateFromError(){return{crashed:!0}}componentDidCatch(t,r){console.error("[Skull Legion] Falha de renderização",t,r.componentStack),rr(t)&&ce()}render(){return this.state.crashed?w.jsxs("div",{style:{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"12px",backgroundColor:d("--sk-palette-neutral-080808"),color:d("--sk-palette-blue-e5e7eb"),fontFamily:"Montserrat, sans-serif",padding:"24px",textAlign:"center"},children:[w.jsx("div",{style:{fontSize:"28px"},children:"⚠️"}),w.jsx("h1",{style:{fontSize:"16px",fontWeight:700,margin:0},children:"Algo deu errado ao exibir a plataforma."}),w.jsx("p",{style:{fontSize:"12px",color:d("--sk-palette-neutral-9ca3af"),maxWidth:"360px",margin:0},children:"Estamos tentando recuperar a interface automaticamente. Confira sua conexão; se o problema persistir, tente novamente."}),w.jsx("button",{onClick:()=>window.location.reload(),style:{marginTop:"8px",padding:"10px 24px",borderRadius:"var(--sk-r-sm, 6px)",border:"1px solid color-mix(in srgb, var(--sk-palette-neutral-ffffff) 15%, transparent)",backgroundColor:"color-mix(in srgb, var(--sk-palette-neutral-ffffff) 6%, transparent)",color:"var(--sk-palette-neutral-ffffff)",fontSize:"12px",fontWeight:700,cursor:"pointer",letterSpacing:"0.08em",textTransform:"uppercase"},children:"Recarregar"})]}):this.props.children??null}}const Ee="skull-site-loading-style",nr=`
@keyframes sk-site-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.sk-site-loading {
  width: 100%;
  display: grid;
  place-items: center;
  padding: 24px;
  box-sizing: border-box;
  font-family: var(--sk-font-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
}
.sk-site-loading--boot {
  min-height: 100vh;
  background: var(--sk-ds-bg, rgb(248 250 252));
  color: var(--sk-ds-t1, rgb(15 23 42));
}
.sk-site-loading--boot[data-theme="dark"],
html.dark .sk-site-loading--boot {
  background: var(--sk-ds-bg, rgb(12 17 16));
  color: var(--sk-ds-t1, rgb(243 247 245));
}
.sk-site-loading--catalog {
  min-height: clamp(260px, 44vh, 420px);
  background: transparent;
}
.sk-site-loading__card {
  display: grid;
  justify-items: center;
  gap: 12px;
  width: min(320px, 100%);
  padding: 26px 22px;
  border-radius: 16px;
  border: 1px solid var(--sk-ds-line, rgb(226 232 240));
  background: var(--sk-ds-surface, rgb(255 255 255));
  box-shadow: 0 12px 32px rgb(15 23 42 / 0.08);
  text-align: center;
  color: var(--sk-ds-t1, rgb(15 23 42));
}
.sk-site-loading[data-theme="dark"] .sk-site-loading__card,
html.dark .sk-site-loading__card {
  border-color: var(--sk-palette-teal-26342f, rgb(38 52 47));
  background: var(--sk-palette-teal-101715, rgb(16 23 21));
  box-shadow: 0 16px 36px rgb(0 0 0 / 0.36);
  color: var(--sk-palette-neutral-f3f7f5, rgb(243 247 245));
}
.sk-site-spinner {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 3px solid color-mix(in srgb, var(--sk-ds-accent, rgb(0 179 119)) 20%, transparent);
  border-top-color: var(--sk-ds-accent, rgb(0 179 119));
  animation: sk-site-spin 0.75s linear infinite !important;
  transform-origin: 50% 50% !important;
  will-change: transform;
  box-sizing: border-box;
  flex-shrink: 0;
}
.sk-site-loading__title {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: -0.01em;
}
.sk-site-loading__sub {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.5;
  color: var(--sk-ds-t2, rgb(100 116 139));
}
.sk-site-loading[data-theme="dark"] .sk-site-loading__sub,
html.dark .sk-site-loading__sub {
  color: var(--sk-palette-neutral-a9b5b0, rgb(169 181 176));
}
`;function Ae(){if(typeof document<"u"){if(document.documentElement.classList.contains("dark"))return"dark";if(document.documentElement.classList.contains("light"))return"light"}return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}function sr(){if(typeof document>"u"||document.getElementById(Ee))return;const e=document.createElement("style");e.id=Ee,e.textContent=nr,document.head.appendChild(e)}const We=Q.memo(({variant:e="boot",title:t,subtitle:r,testId:n,ariaLabel:a})=>{const[s,o]=Q.useState(Ae);Q.useEffect(()=>{if(sr(),typeof document>"u"||typeof MutationObserver>"u")return;const f=()=>o(Ae());f();const c=new MutationObserver(f);return c.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),()=>c.disconnect()},[]);const l=t||(e==="boot"?"Carregando a loja...":"Preparando o catálogo..."),p=r||(e==="boot"?"Aguarde um instante enquanto sincronizamos a plataforma.":"Carregando sistemas, preços e condições atualizadas.");return w.jsx("div",{className:`sk-site-loading sk-site-loading--${e}`,"data-theme":s,"data-testid":n||(e==="boot"?"site-boot-loading":"catalog-boot-stage"),role:"status","aria-live":"polite","aria-busy":"true","aria-label":a||l,children:w.jsxs("div",{className:"sk-site-loading__card",children:[w.jsx("div",{className:"sk-site-spinner ml-spinner","aria-hidden":"true"}),w.jsx("strong",{className:"sk-site-loading__title",children:l}),w.jsx("p",{className:"sk-site-loading__sub",children:p})]})})});We.displayName="SiteLoadingStage";const qe=180,or=140,ir=25e3,lr=8e3;let Oe=!1,ke=0,He=0,te=null,re=null,K=null,ae=null,de=!1;const G=new Set,C=new Set,Ie=new Map,U=new Set;let b=!1;const E=(e=typeof navigator<"u"?navigator.connection:void 0)=>{if(!e)return!1;if(e.saveData)return!0;const t=String(e.effectiveType||"");return t==="slow-2g"||t==="2g"},Ye=(e=typeof navigator<"u"?navigator:void 0)=>{if(!e)return!1;const t=Number(e.deviceMemory||0),r=Number(e.hardwareConcurrency||0);return t>0&&t<=2||r>0&&r<=2},cr=(e=typeof navigator<"u"?navigator:void 0)=>{if(!e)return!1;const t=Number(e.deviceMemory||0),r=Number(e.hardwareConcurrency||0);return t>0&&t<=4||r>0&&r<=4},dr=()=>{try{const e=navigator?.scheduling;if(e&&typeof e.isInputPending=="function")return!!e.isInputPending({includeContinuous:!0})}catch{}return!1},ur=(e=Date.now())=>!!(typeof document<"u"&&document.visibilityState==="hidden"||e-ke<qe||e-He<or||dr()),pr=e=>{if(typeof document>"u"||document.visibilityState!=="hidden"){e();return}const t=()=>{document.visibilityState==="visible"&&(document.removeEventListener("visibilitychange",t),e())};document.addEventListener("visibilitychange",t)},Te=()=>{ke=Date.now()},ue=()=>{He=Date.now()};let O=null,R=null;const pe=()=>{ue()},Ce=()=>{const e=document.querySelector("[data-main-scroll-container]");!e||e===O||(O&&O.removeEventListener("scroll",pe),O=e,e.addEventListener("scroll",pe,{passive:!0}),R?.disconnect(),R=null)},fr=()=>{if(te||typeof window>"u")return;const e={passive:!0,capture:!0},t=["pointerdown","touchstart","keydown"],r=["wheel","touchmove"];t.forEach(a=>window.addEventListener(a,Te,e)),r.forEach(a=>window.addEventListener(a,ue,e));const n=()=>{document.visibilityState==="hidden"&&(ke=Date.now())};document.addEventListener("visibilitychange",n),Ce(),!O&&document.body&&(R=new MutationObserver(()=>Ce()),R.observe(document.body,{childList:!0,subtree:!0})),te=()=>{t.forEach(a=>window.removeEventListener(a,Te,e)),r.forEach(a=>window.removeEventListener(a,ue,e)),document.removeEventListener("visibilitychange",n),R?.disconnect(),R=null,O&&(O.removeEventListener("scroll",pe),O=null),te=null}},mr=(e,t=4e3)=>{const r=window;return typeof r.requestIdleCallback=="function"?r.requestIdleCallback(e,{timeout:t}):window.setTimeout(()=>{e({timeRemaining:()=>12,didTimeout:!0})},1200)},kr=async()=>{const e=globalThis.scheduler;if(e&&typeof e.yield=="function")try{await e.yield();return}catch{}await new Promise(t=>setTimeout(t,0))},x=(e,t=4e3)=>{mr(n=>{pr(()=>{if(ur()||b){setTimeout(()=>x(e,t),qe);return}try{e()}catch{}})},t)},Je=(e,t)=>U.has(e)?Promise.resolve(void 0):(U.add(e),t().catch(()=>{U.delete(e)})),Pe=[{id:"StoreRoutes",load:()=>u(()=>import("./StoreRoutes.WOIpDoWE.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34]),import.meta.url)},{id:"HomeTab",load:()=>u(()=>import("./HomeTab.Clx2_qOn.js"),__vite__mapDeps([35,1,2,12,5,6,7,8,9,10,4,36,28,14,13,29,30,16,17,31,32,19,33,21,20,22,37,38,39,40,41,15]),import.meta.url)},{id:"OrdersTab",load:()=>u(()=>import("./OrdersTab.B-99mVAA.js"),__vite__mapDeps([42,2,16,1,6,8,9,10,17,7,5,36,14,13,30,41,15,43,32,19,33,21,20,29]),import.meta.url)},{id:"CartView",load:()=>u(()=>import("./CartView.DXfH8kqB.js"),__vite__mapDeps([44,1,2,24,14,10,13,25,45,4,5,6,7,8,9,31,32,19,33,21,20,17,22,16,34,30]),import.meta.url)},{id:"VipTab",load:()=>u(()=>import("./VipTab.BPc3AQOa.js"),__vite__mapDeps([46,2,14,10,13,6,1]),import.meta.url)},{id:"PresentationTab",load:()=>u(()=>import("./PresentationTab.Cv0EGnGs.js"),__vite__mapDeps([47,2,10,14,13,27,25,1]),import.meta.url)},{id:"AuthScreen",load:()=>u(()=>import("./AuthScreen.CceXu0-r.js"),__vite__mapDeps([48,2,6,8,1,9,10,16,17,7,5,19,20,21,22,14,13,45,23,24,25]),import.meta.url)},{id:"ProductDetailPage",load:()=>u(()=>import("./ProductDetailPage.bMVwuO7R.js"),__vite__mapDeps([49,2,12,37,25,28,6,4,5,1,7,8,9,10,14,13,29,30,16,17,31,32,19,33,21,20,22,40,39]),import.meta.url)}],br=[{id:"MyCommissions",load:()=>u(()=>import("./MyCommissions.DY2Vqt9V.js"),__vite__mapDeps([50,2,36,14,10,13,8,1,6,9,16,17,7,5,34,19,20,21,22,51,29,24,25,52]),import.meta.url)}],ne=e=>{if(E()||b)return;const t=[...e],r=()=>{if(b||E())return;const n=t.shift();n&&Je(n.id,n.load).then(()=>kr()).finally(()=>x(r))};x(r)},Le=()=>{if(b=!1,Ye()){ne(Pe.slice(0,2));return}ne(Pe);const e=window.setTimeout(()=>{C.delete(e),b||ne(br)},ir);C.add(e)},_=e=>(e.getAttribute("title")||e.getAttribute("aria-label")||e.textContent||"").toLowerCase().replace(/\s+/g," ").trim(),De=[{id:"CartView",match:e=>{const t=e.closest('button, a, [role="button"], .unified-nav-pill, .bnb-item, .sidebar-item')||e,r=_(t);return/carrinho|cart/.test(r)||!!t.closest('[data-tab="carrinho"]')},load:()=>u(()=>import("./CartView.DXfH8kqB.js"),__vite__mapDeps([44,1,2,24,14,10,13,25,45,4,5,6,7,8,9,31,32,19,33,21,20,17,22,16,34,30]),import.meta.url)},{id:"OrdersTab",match:e=>{const t=e.closest('button, a, [role="button"], .unified-nav-pill, .bnb-item, .sidebar-item')||e,r=_(t);return/pedido|download|compras|coleção|colecao/.test(r)},load:()=>u(()=>import("./OrdersTab.B-99mVAA.js"),__vite__mapDeps([42,2,16,1,6,8,9,10,17,7,5,36,14,13,30,41,15,43,32,19,33,21,20,29]),import.meta.url)},{id:"VipTab",match:e=>{const t=e.closest('button, a, [role="button"], .unified-nav-pill, .bnb-item, .sidebar-item')||e,r=_(t);return/\bvip\b|clube vip|assinante|benefícios|beneficios/.test(r)},load:()=>u(()=>import("./VipTab.BPc3AQOa.js"),__vite__mapDeps([46,2,14,10,13,6,1]),import.meta.url)},{id:"AdminDashboard",match:e=>{const t=e.closest('button, a, [role="button"], .unified-nav-pill, .bnb-item, .sidebar-item')||e,r=_(t);return/painel admin|administra/.test(r)},load:()=>u(()=>import("./AdminDashboard.BhrA7mN5.js"),__vite__mapDeps([53,1,2,11,12,10,13,14,15,5,6,7,8,9,16,17,18,19,20,21,22,23,24,25,26,54,4]),import.meta.url)},{id:"LegacyArchiveTab",match:e=>{const t=e.closest('button, a, [role="button"], .unified-nav-pill, .bnb-item, .sidebar-item')||e,r=_(t);return/legado|acervo/.test(r)},load:()=>u(()=>import("./LegacyArchiveTab.C9c7BBZh.js"),__vite__mapDeps([55,1,2,14,10,13,37,38,9,6]),import.meta.url)},{id:"PresentationTab",match:e=>{const t=e.closest('button, a, [role="button"], .unified-nav-pill, .bnb-item, .sidebar-item')||e,r=_(t);return/\bsobre\b|apresenta/.test(r)},load:()=>u(()=>import("./PresentationTab.Cv0EGnGs.js"),__vite__mapDeps([47,2,10,14,13,27,25,1]),import.meta.url)},{id:"HomeTab",match:e=>{const t=e.closest('button, a, [role="button"], .unified-nav-pill, .bnb-item, .sidebar-item')||e,r=_(t);return/início|inicio|catálogo|catalogo/.test(r)},load:()=>u(()=>import("./HomeTab.Clx2_qOn.js"),__vite__mapDeps([35,1,2,12,5,6,7,8,9,10,4,36,28,14,13,29,30,16,17,31,32,19,33,21,20,22,37,38,39,40,41,15]),import.meta.url)},{id:"PresentationTab",match:e=>{const t=e.closest('button, a, [role="button"], .unified-nav-pill, .bnb-item, .sidebar-item, .home-icp-quiz-shortcut')||e,r=_(t);return/quiz|assistente|sistema ideal|encontrar sistema|diagnostico|diagnóstico/.test(r)||!!t.id?.includes("quiz")||!!t.closest(".home-icp-quiz-shortcut")},load:()=>u(()=>import("./PresentationTab.Cv0EGnGs.js"),__vite__mapDeps([47,2,10,14,13,27,25,1]),import.meta.url)},{id:"MyCommissions",match:e=>{const t=e.closest('button, a, [role="button"], .unified-nav-pill, .bnb-item, .sidebar-item')||e;return/colaborador|comiss|afiliad/.test(_(t))},load:()=>u(()=>import("./MyCommissions.DY2Vqt9V.js"),__vite__mapDeps([50,2,36,14,10,13,8,1,6,9,16,17,7,5,34,19,20,21,22,51,29,24,25,52]),import.meta.url)},{id:"AuthScreen",match:e=>{const t=e.closest('button, a, [role="button"]')||e;return/entrar|login|criar conta|cadastre/.test(_(t))},load:()=>u(()=>import("./AuthScreen.CceXu0-r.js"),__vite__mapDeps([48,2,6,8,1,9,10,16,17,7,5,19,20,21,22,14,13,45,23,24,25]),import.meta.url)},{id:"ProductDetailPage",match:e=>!!e.closest(".ml-product-card, .skull-product-card, [data-product-card], .home-icp-grid > *, .home-uni-card"),load:()=>Promise.all([u(()=>import("./ProductDetailPage.bMVwuO7R.js"),__vite__mapDeps([49,2,12,37,25,28,6,4,5,1,7,8,9,10,14,13,29,30,16,17,31,32,19,33,21,20,22,40,39]),import.meta.url),u(()=>import("./CatalogOrchestrator.B1BOVEYD.js"),__vite__mapDeps([31,1,32,7,2,19,8,6,9,10,33,21,20,17,22,5]),import.meta.url).then(e=>e.CatalogOrchestrator.carregarDescricoes()).catch(()=>{})])}],gr=e=>{if(E()||b)return;const t=Date.now(),r=Ie.get(e.id)||0;t-r<lr||(Ie.set(e.id,t),Je(e.id,e.load))},hr='button, a, [role="button"], .unified-nav-pill, .bnb-item, .sidebar-item, .home-icp-quiz-shortcut, .ml-product-card, .skull-product-card, [data-product-card], .home-uni-card',L=e=>{if(E())return;if(U.size>=De.length){K?.();return}const t=e.target;if(!(t instanceof Element))return;const r=t.closest(hr);if(r){for(const n of De)if(!U.has(n.id))try{if(n.match(r)){gr(n);break}}catch{}}},vr=()=>{K||typeof document>"u"||(document.addEventListener("pointerover",L,{passive:!0,capture:!0}),document.addEventListener("pointerdown",L,{passive:!0,capture:!0}),document.addEventListener("focusin",L,{passive:!0,capture:!0}),K=()=>{document.removeEventListener("pointerover",L,!0),document.removeEventListener("pointerdown",L,!0),document.removeEventListener("focusin",L,!0),K=null})},_r=e=>{e.hasAttribute("decoding")||e.setAttribute("decoding","async")},wr=e=>{for(de=!1;G.size>0;){const t=G.values().next().value;if(!t)break;G.delete(t),t.isConnected&&_r(t)}},F=e=>{e.hasAttribute("decoding")||(G.add(e),!de&&(de=!0,x(()=>wr(),800)))},yr=()=>{ae||(document.querySelectorAll("img").forEach(e=>F(e)),ae=new MutationObserver(e=>{for(const t of e)t.addedNodes.forEach(r=>{if(r instanceof HTMLImageElement)F(r);else if(r instanceof Element){r.tagName==="IMG"&&F(r);const n=r.querySelectorAll?.("img");n&&n.length&&n.length<=40&&n.forEach(a=>F(a))}})}),ae.observe(document.body,{childList:!0,subtree:!0}))},Sr=()=>{if(re||typeof navigator>"u")return;const e=navigator.connection;if(!e||typeof e.addEventListener!="function")return;const t=()=>{E()&&(b=!0,C.forEach(r=>window.clearTimeout(r)),C.clear())};e.addEventListener("change",t),re=()=>{try{e.removeEventListener?.("change",t)}catch{}re=null}},xr=()=>{if(!(Oe||typeof window>"u"||typeof document>"u")){Oe=!0;try{document.documentElement.dataset.skullPerf="ready",document.documentElement.dataset.perfTier=cr()?"low":"high",fr(),Sr();const e=()=>{if(b||E()||Ye())return;const n=window.setTimeout(()=>{C.delete(n),!(b||E())&&x(()=>{b||E()||(u(()=>import("./CatalogOrchestrator.B1BOVEYD.js"),__vite__mapDeps([31,1,32,7,2,19,8,6,9,10,33,21,20,17,22,5]),import.meta.url).then(a=>a.CatalogOrchestrator.carregarDescricoes()).catch(()=>{}),x(()=>{b||E()||u(()=>import("./FeedbackCore.DmFLpaLg.js"),__vite__mapDeps([39,1,5,6,2,7,8,9,10]),import.meta.url).then(a=>a.FeedbackCore.getAllReviews()).catch(()=>{})},6e3))},4e3)},2200);C.add(n)},t=()=>{if(b)return;if(document.documentElement.dataset.catalogSource==="live"){try{Le()}catch{}try{e()}catch{}return}let n=!1;const a=()=>{n||b||(n=!0,s.disconnect(),window.clearTimeout(o),x(()=>{try{Le()}catch{}try{e()}catch{}}))},s=new MutationObserver(()=>{document.documentElement.dataset.catalogSource==="live"&&a()});s.observe(document.documentElement,{attributes:!0,attributeFilter:["data-catalog-source"]});const o=window.setTimeout(a,8e3);C.add(o)},r=()=>{try{yr()}catch{}try{vr()}catch{}t()};document.readyState==="complete"?x(r):window.addEventListener("load",()=>x(r),{once:!0})}catch{}}};Ct();!Et&&typeof window<"u"&&u(()=>import("./PublicGasCatalog.DokPnHj3.js").then(e=>e.Y),__vite__mapDeps([8,1,6,2,9,10]),import.meta.url).then(e=>e.prewarmStoreBootstrap()).catch(e=>console.error("[Catálogo] Falha ao iniciar consulta online.",e));const Er=u(()=>import("./StoreApp.DQKBM5ea.js"),__vite__mapDeps([56,1,2,12,3,8,6,9,10,5,7,16,17,19,20,21,22,4,43,32,33,31,29,57]),import.meta.url).then(e=>({default:e.App})),Ar=I.lazy(()=>Er),z=document.getElementById("root");z&&z.setAttribute("aria-label",`${m.name} — Loja de Sistemas`);const Or=Xe.createRoot(z);Or.render(I.createElement(ar,null,I.createElement(I.Suspense,{fallback:I.createElement(We,{variant:"boot"})},I.createElement(Ar))));requestAnimationFrame(()=>{z&&z.removeAttribute("aria-busy")});xr();export{Rt as A,at as B,D as C,ct as D,kt as E,Nt as F,ar as G,Pr as H,Et as I,Nr as J,m as P,it as S,Cr as a,gt as b,T as c,jr as d,i as e,yt as f,Mr as g,er as h,Rr as i,At as j,Mt as k,be as l,Ur as m,ht as n,E as o,Ye as p,B as q,pt as r,y as s,d as t,Dr as u,Ot as v,Lr as w,nt as x,vt as y,We as z};
