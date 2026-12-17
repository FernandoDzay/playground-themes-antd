import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { StyleProvider } from '@ant-design/cssinjs';
import { App, ConfigProvider, theme as antdTheme } from 'antd';
// Primero: declara el orden de las capas CSS y carga el reset de antd.
import './styles/layers.css';
import { PanelContext } from './context';
import type { PanelContextValue } from './context';
import { getWaveConfig } from './effects/ripple';
import { layoutList, layouts } from './layouts';
import { panelConfig } from './panel.config';
import { shellVars } from './shell';
import { themeList, themes } from './themes';
import type { LayoutId, PanelMode, ThemeId } from './types';
import styles from './PanelProvider.module.css';

export interface PanelProviderProps {
    /** Tema inicial. Si cambia, el panel lo refleja. Por defecto, el de `panel.config.ts`. */
    theme?: ThemeId;
    /** Layout explícito. Tiene prioridad sobre `panel.config.ts` y sobre el del tema. */
    layout?: LayoutId;
    children?: ReactNode;
}

export function PanelProvider({ theme: themeProp, layout: layoutProp, children }: PanelProviderProps) {
    const [themeId, setThemeId] = useState<ThemeId>(themeProp ?? panelConfig.theme);
    const [explicitLayout, setExplicitLayout] = useState<LayoutId | undefined>(layoutProp);

    // Sincroniza el estado cuando cambian las props (patrón "ajustar estado al cambiar props").
    const [prevThemeProp, setPrevThemeProp] = useState(themeProp);
    if (prevThemeProp !== themeProp) {
        setPrevThemeProp(themeProp);
        setThemeId(themeProp ?? panelConfig.theme);
    }
    const [prevLayoutProp, setPrevLayoutProp] = useState(layoutProp);
    if (prevLayoutProp !== layoutProp) {
        setPrevLayoutProp(layoutProp);
        setExplicitLayout(layoutProp);
    }

    const definition = themes[themeId];
    // Prioridad: explícito (prop o setLayout) → panel.config.ts → tema.
    const layoutId: LayoutId = explicitLayout ?? panelConfig.layout ?? definition.defaultLayout;

    const wave = useMemo(() => getWaveConfig(definition.ripple), [definition]);
    const config = definition.config;

    const contextValue = useMemo<PanelContextValue>(
        () => ({
            theme: themeId,
            layout: layoutId,
            mode: definition.mode,
            themeDefinition: definition,
            themes: themeList,
            layouts: layoutList,
            setTheme: setThemeId,
            setLayout: setExplicitLayout,
            resetLayout: () => setExplicitLayout(undefined),
        }),
        [themeId, layoutId, definition],
    );

    if (import.meta.env.DEV && !layouts[layoutId]) {
        console.error(`[panel] El layout "${layoutId}" no está registrado.`);
    }

    return (
        // `layer`: los estilos de antd van en `@layer antd`, por debajo de las utilidades
        // (Tailwind) y del CSS sin capa. El orden está en `styles/layers.css`.
        <StyleProvider layer>
            <ConfigProvider
                {...config}
                // ConfigProvider añade proveedores internos solo si estas props existen. Se fijan
                // siempre para que cambiar de tema no altere el árbol ni desmonte la página.
                componentSize={config?.componentSize ?? 'middle'}
                componentDisabled={false}
                tooltip={{ ...config?.tooltip, unique: false }}
                theme={definition.antd}
                locale={panelConfig.locale}
                wave={wave}
            >
                <App
                    className={[styles.root, definition.className].filter(Boolean).join(' ')}
                    style={shellVars(definition.shell)}
                >
                    <DocumentSync theme={themeId} mode={definition.mode} />
                    <PanelContext.Provider value={contextValue}>{children}</PanelContext.Provider>
                </App>
            </ConfigProvider>
        </StyleProvider>
    );
}

/**
 * Ajusta `color-scheme` y el fondo del documento (rebote del scroll, barras nativas) y marca
 * `<html>` con `data-panel-theme` y `data-panel-mode`. Van en `<html>` y no en la raíz del
 * panel porque `App` de antd no pasa atributos `data-*` al DOM, y así también alcanzan a los
 * overlays que antd monta en `<body>` (la variante `dark:` de Tailwind los usa).
 */
function DocumentSync({ theme, mode }: { theme: ThemeId; mode: PanelMode }) {
    const { token } = antdTheme.useToken();
    useEffect(() => {
        const root = document.documentElement;
        root.dataset.panelTheme = theme;
        root.dataset.panelMode = mode;
        root.style.colorScheme = mode;
        root.style.backgroundColor = token.colorBgLayout;
    }, [theme, mode, token.colorBgLayout]);
    return null;
}
