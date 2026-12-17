import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { App, ConfigProvider, theme as antdTheme } from 'antd';
import 'antd/dist/reset.css';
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
                data-panel-theme={themeId}
                data-panel-mode={definition.mode}
            >
                <DocumentSync mode={definition.mode} />
                <PanelContext.Provider value={contextValue}>{children}</PanelContext.Provider>
            </App>
        </ConfigProvider>
    );
}

/** Ajusta `color-scheme` y el fondo del documento (rebote del scroll, barras nativas). */
function DocumentSync({ mode }: { mode: PanelMode }) {
    const { token } = antdTheme.useToken();
    useEffect(() => {
        const root = document.documentElement;
        root.style.colorScheme = mode;
        root.style.backgroundColor = token.colorBgLayout;
    }, [mode, token.colorBgLayout]);
    return null;
}
