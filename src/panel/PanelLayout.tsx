import { useState } from 'react';
import { createPortal } from 'react-dom';
import { ConfigProvider } from 'antd';
import type { ThemeConfig } from 'antd';
import { layouts } from './layouts';
import { ContentSlotContext } from './layouts/parts';
import type { PanelLayoutProps } from './types';
import { usePanelTheme } from './usePanelTheme';

/** Ajustes de tokens comunes a todos los layouts: el fondo lo pone el cascarón (`--panel-bg`). */
const layoutTheme: ThemeConfig = {
    components: {
        Layout: { bodyBg: 'transparent' },
        Menu: { itemBg: 'transparent', subMenuItemBg: 'transparent', activeBarBorderWidth: 0 },
    },
};

/**
 * Renderiza el layout activo. El contenido se monta con un portal en un nodo estable,
 * así cambiar de layout no desmonta la página ni pierde su estado.
 */
export function PanelLayout({ children, ...props }: PanelLayoutProps) {
    const { layout } = usePanelTheme();
    const [contentNode] = useState(() => document.createElement('div'));
    const Layout = layouts[layout].component;

    return (
        <>
            <ConfigProvider theme={layoutTheme}>
                <ContentSlotContext.Provider value={contentNode}>
                    <Layout {...props} />
                </ContentSlotContext.Provider>
            </ConfigProvider>
            {createPortal(children, contentNode)}
        </>
    );
}
