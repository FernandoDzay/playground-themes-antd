import { createContext } from 'react';
import type { LayoutId, PanelTheme, ThemeId } from './types';

export interface PanelContextValue {
    /** Id del tema activo. */
    theme: ThemeId;
    /** Id del layout activo (ya resuelta la prioridad). */
    layout: LayoutId;
    /** Modo del tema activo. */
    mode: PanelTheme['mode'];
    /** Definición completa del tema activo (útil para layouts propios). */
    themeDefinition: PanelTheme<ThemeId>;
    /** Temas disponibles, para armar un selector. */
    themes: { id: ThemeId; name: string; mode: PanelTheme['mode'] }[];
    /** Layouts disponibles, para armar un selector. */
    layouts: { id: LayoutId; name: string }[];
    setTheme: (theme: ThemeId) => void;
    /** Fija un layout explícito; tiene prioridad sobre la config y el tema. */
    setLayout: (layout: LayoutId) => void;
    /** Quita el layout explícito: vuelve al de `panel.config.ts` o al del tema. */
    resetLayout: () => void;
}

export const PanelContext = createContext<PanelContextValue | null>(null);
