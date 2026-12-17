import type { CSSProperties } from 'react';
import type { PanelShell } from './types';

/** Valores por defecto del cascarón; cada tema puede sobrescribir cualquiera. */
const defaults: Required<PanelShell> = {
    background: 'var(--ant-color-bg-layout)',
    siderBorder: '1px solid var(--ant-color-border-secondary)',
    headerBorder: '1px solid var(--ant-color-border-secondary)',
    headerBackdrop: 'none',
    surfaceRadius: 'var(--ant-border-radius-lg)',
    surfaceShadow: 'var(--ant-box-shadow-tertiary)',
    surfaceBorder: '1px solid var(--ant-color-border-secondary)',
    surfaceBackdrop: 'none',
    gap: '12px',
    contentPadding: '24px',
    contentMaxWidth: '1440px',
};

const varNames: Record<keyof PanelShell, string> = {
    background: '--panel-bg',
    siderBorder: '--panel-sider-border',
    headerBorder: '--panel-header-border',
    headerBackdrop: '--panel-header-backdrop',
    surfaceRadius: '--panel-surface-radius',
    surfaceShadow: '--panel-surface-shadow',
    surfaceBorder: '--panel-surface-border',
    surfaceBackdrop: '--panel-surface-backdrop',
    gap: '--panel-gap',
    contentPadding: '--panel-content-padding',
    contentMaxWidth: '--panel-content-max-width',
};

/** Convierte el cascarón del tema en variables CSS `--panel-*`. */
export function shellVars(shell: PanelShell = {}): CSSProperties {
    const merged = { ...defaults, ...shell };
    return Object.fromEntries(
        (Object.keys(varNames) as (keyof PanelShell)[]).map((key) => [varNames[key], merged[key]]),
    ) as CSSProperties;
}
