const n=`/* skull-style-rev:auth:mxpoyquu */
.sk-auth-page {
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 32px 16px 80px;
  background: var(--sk-ds-page);
}
.sk-profile-overlay {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--sk-ds-scrim);
  backdrop-filter: blur(4px);
}
.sk-profile-scroll {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  overflow-y: auto;
}
.sk-auth-scroll { width: 100%; max-width: 400px; }
.sk-auth-card { width: 100%; padding: 32px; display: flex; flex-direction: column; gap: 22px; border: 1px solid var(--sk-ds-line); border-radius: 14px; background: var(--sk-ds-surface); text-align: center; }
.sk-auth-back {
  position: fixed;
  bottom: 16px;
  left: 16px;
  top: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px;
  height: 28px;
  border: 1px solid var(--sk-ds-line);
  border-radius: var(--sk-r-md, 8px);
  color: var(--sk-ds-t3);
  background: color-mix(in srgb, var(--sk-ds-surface) 75%, transparent);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  z-index: 50;
  transition: transform 0.15s ease, opacity 0.15s ease, background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
  box-shadow: none;
}
.sk-auth-back:hover {
  color: var(--sk-ds-t1);
  border-color: var(--sk-ds-line-strong);
  background: var(--sk-ds-surface);
}
.sk-auth-back:focus-visible { outline: 2px solid var(--sk-ds-accent); outline-offset: 2px; }

@media (max-width: 768px) {
  .sk-auth-page {
    padding-top: 24px;
    padding-bottom: calc(52px + env(safe-area-inset-bottom, 0px));
  }
  .sk-auth-back {
    bottom: calc(10px + env(safe-area-inset-bottom, 0px));
    left: 12px;
    top: auto;
    height: 28px;
    padding: 4px 9px;
    font-size: 11px;
    border-radius: var(--sk-r-md, 8px);
    background: color-mix(in srgb, var(--sk-ds-surface) 85%, transparent);
  }
}
@media (max-width: 480px) {
  .sk-auth-card { padding: 24px 18px; }
}
.sk-auth-card > .sk-auth-foot { flex-direction: row; justify-content: center; flex-wrap: wrap; gap: 4px; margin: 0; }

.sk-auth-head { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.sk-auth-head .sk-title { margin: 0; }
.sk-auth-head .sk-lead { margin: 0; max-width: 30ch; }
.sk-auth-brand {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}
.sk-auth-brand .sk-brand {
  justify-content: center;
}
.sk-auth-brand .sk-brand__logo {
  width: 40px;
  height: 40px;
}
.sk-auth-brand .sk-brand__name {
  font-size: var(--sk-text-lg);
}

.sk-auth-body { display: flex; flex-direction: column; gap: 14px; }

.sk-auth-link {
  background: none;
  border: 0;
  padding: 0;
  color: var(--sk-ds-t3);
  font-size: var(--sk-text-xs);
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
  border-radius: var(--sk-r-sm, 6px);
}
.sk-auth-link:hover { color: var(--sk-ds-accent); }
.sk-auth-link:focus-visible {
  outline: 2px solid var(--sk-ds-accent);
  outline-offset: 2px;
}
@media (max-width: 639px) {
  .sk-auth-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding-block: 8px;
  }
}

.sk-auth-row {
  display: flex;
  align-items: center;
  flex-direction: row;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.sk-auth-remember { display: inline-flex; align-items: center; gap: 8px; }
.sk-auth-checkbox {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  margin: 0;
  accent-color: var(--sk-ds-accent);
  cursor: pointer;
}

.sk-auth-foot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.sk-auth-card .sk-input:focus,
.sk-auth-card .sk-input:focus-visible,
.sk-auth-card .sk-input-icon:focus-within {
  outline: none !important;
  box-shadow: none !important;
  border-color: var(--sk-ds-accent) !important;
}

.sk-otp {
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 8px;
  margin: 8px 0 12px;
}
.sk-otp__caixa {
  width: 44px;
  height: 52px;
  text-align: center;
  font-size: var(--sk-text-md);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  border-radius: var(--sk-r-lg);
  border: 1px solid var(--sk-ds-line);
  background: var(--sk-ds-inset);
  color: var(--sk-ds-t1);
}
.sk-otp__caixa:focus {
  outline: 2px solid var(--sk-ds-accent);
  outline-offset: 1px;
}
.sk-otp__estado {
  text-align: center;
  font-size: var(--sk-text-sm);
  color: var(--sk-ds-t3);
  margin: 0 0 12px;
}
.sk-otp__estado--expirado { color: var(--sk-ds-danger); }
.sk-otp__email { overflow-wrap: anywhere; }
.sk-otp__mock {
  text-align: center;
  font-size: var(--sk-text-sm);
  font-weight: 700;
  color: var(--sk-ds-accent);
  margin: 0 0 8px;
}
.sk-otp__acoes {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}
@media (max-width: 639px) {
  .sk-otp { gap: 6px; }
  .sk-otp__caixa { width: 40px; height: 48px; }
}

.sk-profile {
  width: 100%;
  max-width: 440px;
  margin: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  border-radius: 20px;
  box-shadow: 0 24px 64px -12px color-mix(in srgb, var(--sk-palette-neutral-000000) 75%, transparent), 0 0 0 1px color-mix(in srgb, var(--sk-palette-neutral-ffffff) 8%, transparent);
}
html:not(.dark) .sk-profile {
  box-shadow: 0 20px 48px -8px color-mix(in srgb, var(--sk-palette-neutral-000000) 16%, transparent), 0 0 0 1px color-mix(in srgb, var(--sk-palette-neutral-000000) 8%, transparent);
}
.sk-profile--recorte { max-width: 520px; }
.sk-profile__top {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.sk-profile__who { display: flex; align-items: center; gap: 14px; min-width: 0; }
.sk-profile__id { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.sk-profile__name {
  margin: 0;
  font-family: var(--sk-font-heading);
  font-size: var(--sk-text-lg);
  font-weight: 900;
  line-height: 1.2;
  letter-spacing: 0.02em;
  color: var(--sk-ds-t1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sk-profile__tags { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.sk-profile__close {
  cursor: pointer;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--sk-r-sm, 6px);
  border: 1px solid var(--sk-ds-line, color-mix(in srgb, var(--sk-palette-neutral-ffffff) 8%, transparent));
  background: var(--sk-ds-card, color-mix(in srgb, var(--sk-palette-neutral-ffffff) 4%, transparent));
  color: var(--sk-ds-t2, color-mix(in srgb, var(--sk-palette-neutral-ffffff) 60%, transparent));
  transition: transform 0.2s ease, opacity 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}
.sk-profile__close:hover {
  color: var(--sk-ds-t1, var(--sk-palette-neutral-ffffff));
  background: var(--sk-ds-elevated, color-mix(in srgb, var(--sk-palette-neutral-ffffff) 8%, transparent));
  border-color: var(--sk-ds-line-strong, color-mix(in srgb, var(--sk-palette-neutral-ffffff) 16%, transparent));
  transform: scale(1.05);
}
.sk-profile__avatar-sm {
  width: 44px;
  height: 44px;
  font-size: var(--sk-text-md);
  font-weight: 800;
}
.sk-profile__body { display: flex; flex-direction: column; gap: 16px; }

.sk-profile__foto {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 8px 0 2px;
}
.sk-profile__avatar-lg {
  width: 124px;
  height: 124px;
  padding: 0;
  font-size: var(--sk-text-xl);
  cursor: pointer;
  position: relative;
  transition: transform var(--sk-t-base), opacity var(--sk-t-base), background-color var(--sk-t-base), border-color var(--sk-t-base), color var(--sk-t-base), box-shadow var(--sk-t-base);
}
.sk-profile__avatar-lg:hover,
.sk-profile__avatar-lg:focus-visible {
  outline: none;
  transform: translateY(-2px);
}
.sk-profile__avatar-lg:active { transform: scale(0.98); }
.sk-profile__avatar-hint {
  position: absolute;
  right: -3px;
  bottom: -3px;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--sk-ds-accent);
  color: var(--sk-ds-on-accent);
  border: 2.5px solid var(--sk-ds-surface, var(--sk-palette-blue-0f172a));
  box-shadow: none;
  transition: transform 0.2s ease;
}
.sk-profile__avatar-lg:hover .sk-profile__avatar-hint { transform: scale(1.08); }
.sk-profile__foto-acoes {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}
.sk-profile__dica {
  margin: 0;
  max-width: 38ch;
  text-align: center;
  font-size: var(--sk-text-xs);
  line-height: 1.5;
  letter-spacing: 0.01em;
  color: var(--sk-ds-t3);
}

.sk-profile__campos { display: flex; flex-direction: column; gap: 14px; }
.sk-profile__valor {
  display: flex;
  align-items: center;
  min-height: var(--sk-control-h-md);
  font-weight: 600;
  cursor: default;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sk-profile__valor--vazio { color: var(--sk-ds-t3); font-weight: 500; }

.sk-profile__foot {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 16px;
  border-top: 1px solid var(--sk-ds-line);
}
.sk-profile__foot .sk-btn {
  border-radius: var(--sk-r-sm, 6px);
  font-weight: 700;
  letter-spacing: 0.03em;
  padding: 9px 18px;
}
.sk-profile__spin { animation: sk-profile-spin 0.8s linear infinite; }
@keyframes sk-profile-spin { to { transform: rotate(360deg); } }
.sk-profile__recorte {
  position: relative;
  width: 100%;
  height: min(60vh, 380px);
  border-radius: var(--sk-r-lg);
  overflow: hidden;
  border: 1px solid var(--sk-ds-line);
  background: var(--sk-palette-blue-0b0f14);
}
.sk-profile__zoom-valor {
  font-family: var(--sk-font-heading);
  color: var(--sk-ds-accent);
  font-variant-numeric: tabular-nums;
}
@media (max-width: 480px) {
  .sk-profile { padding: 16px; }
  .sk-profile__foot .sk-btn { flex: 1 1 0; }
  .sk-profile__avatar-lg { width: 108px; height: 108px; }
}`;export{n as a};
