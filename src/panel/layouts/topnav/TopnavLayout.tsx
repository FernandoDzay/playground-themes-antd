import { useState } from 'react';
import { Button, ConfigProvider, Layout } from 'antd';
import type { ThemeConfig } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
import type { PanelLayoutProps } from '../../types';
import { usePanelTheme } from '../../usePanelTheme';
import { Brand, ContentSlot, HeaderBreadcrumb, MobileNav, NavMenu, UserMenu, partStyles, useIsMobile } from '../parts';
import styles from './topnav.module.css';

const DEFAULT_HEADER_HEIGHT = 56;

/** Sin sidebar: la navegación vive en el header. */
export function TopnavLayout(props: PanelLayoutProps) {
    const { logo, menuItems, activeKey, onNavigate, breadcrumbs, headerActions, userMenu } = props;
    const isMobile = useIsMobile();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const { themeDefinition } = usePanelTheme();

    // El menú horizontal ocupa todo el alto del header, así la barra activa queda en su borde.
    const headerHeight = themeDefinition.antd.components?.Layout?.headerHeight ?? DEFAULT_HEADER_HEIGHT;
    const menuLineHeight = typeof headerHeight === 'number' ? `${headerHeight - 1}px` : headerHeight;
    const topnavTheme: ThemeConfig = {
        components: { Menu: { horizontalLineHeight: menuLineHeight, colorSplit: 'transparent' } },
    };

    return (
        <ConfigProvider theme={topnavTheme}>
            <Layout className={styles.root}>
                <Layout.Header className={styles.header}>
                    <div className={`${partStyles.headerRow} ${styles.container}`}>
                        {isMobile && (
                            <Button
                                type="text"
                                aria-label="Abrir navegación"
                                icon={<MenuOutlined />}
                                onClick={() => setDrawerOpen(true)}
                            />
                        )}
                        <Brand logo={logo} onNavigate={onNavigate} className={styles.brand} />
                        {isMobile ? (
                            <div className={styles.spacer} />
                        ) : (
                            // antd hace que el menú herede el line-height del header; se fija aquí para que llene su alto.
                            <nav className={styles.nav} style={{ lineHeight: menuLineHeight }} aria-label="Principal">
                                <NavMenu mode="horizontal" items={menuItems} activeKey={activeKey} onNavigate={onNavigate} />
                            </nav>
                        )}
                        <div className={partStyles.headerEnd}>
                            {headerActions}
                            <UserMenu user={userMenu} showName={false} />
                        </div>
                    </div>
                </Layout.Header>

                <Layout.Content className={styles.content}>
                    <div className={styles.container}>
                        <HeaderBreadcrumb items={breadcrumbs} onNavigate={onNavigate} className={styles.breadcrumb} />
                        <ContentSlot />
                    </div>
                </Layout.Content>

                {isMobile && (
                    <MobileNav
                        open={drawerOpen}
                        onClose={() => setDrawerOpen(false)}
                        logo={logo}
                        menuItems={menuItems}
                        activeKey={activeKey}
                        onNavigate={onNavigate}
                    />
                )}
            </Layout>
        </ConfigProvider>
    );
}
