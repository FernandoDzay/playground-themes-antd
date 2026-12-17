import { useState } from 'react';
import { Button, Layout, Tooltip } from 'antd';
import { MenuFoldOutlined, MenuOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import type { PanelLayoutProps } from '../../types';
import { Brand, ContentSlot, HeaderBreadcrumb, MobileNav, NavMenu, UserMenu, partStyles, useIsMobile } from '../parts';
import styles from './classic.module.css';

const SIDER_WIDTH = 248;
const SIDER_COLLAPSED_WIDTH = 64;

/** Sidebar fijo a la izquierda, colapsable, con header arriba. */
export function ClassicLayout(props: PanelLayoutProps) {
    const { logo, menuItems, activeKey, onNavigate, breadcrumbs, headerActions, userMenu } = props;
    const isMobile = useIsMobile();
    const [collapsed, setCollapsed] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const toggleLabel = isMobile ? 'Abrir navegación' : collapsed ? 'Expandir menú' : 'Colapsar menú';

    return (
        <Layout className={styles.root} hasSider={!isMobile}>
            {!isMobile && (
                <div className={styles.siderWrap}>
                    <Layout.Sider
                        className={styles.sider}
                        theme="light"
                        width={SIDER_WIDTH}
                        collapsedWidth={SIDER_COLLAPSED_WIDTH}
                        collapsible
                        collapsed={collapsed}
                        trigger={null}
                    >
                        <div className={styles.siderInner}>
                            <Brand logo={logo} collapsed={collapsed} onNavigate={onNavigate} />
                            <nav className={styles.nav} aria-label="Principal">
                                <NavMenu mode="inline" items={menuItems} activeKey={activeKey} onNavigate={onNavigate} />
                            </nav>
                        </div>
                    </Layout.Sider>
                </div>
            )}

            <Layout className={styles.main}>
                <Layout.Header className={styles.header}>
                    <div className={partStyles.headerRow}>
                        <div className={partStyles.headerStart}>
                            <Tooltip title={isMobile ? undefined : toggleLabel}>
                                <Button
                                    type="text"
                                    aria-label={toggleLabel}
                                    icon={isMobile ? <MenuOutlined /> : collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                                    onClick={() => (isMobile ? setDrawerOpen(true) : setCollapsed((value) => !value))}
                                />
                            </Tooltip>
                            {isMobile ? (
                                <Brand logo={logo} onNavigate={onNavigate} className={styles.mobileBrand} />
                            ) : (
                                <HeaderBreadcrumb items={breadcrumbs} onNavigate={onNavigate} />
                            )}
                        </div>
                        <div className={partStyles.headerEnd}>
                            {headerActions}
                            <UserMenu user={userMenu} showName={!isMobile} />
                        </div>
                    </div>
                </Layout.Header>

                <Layout.Content className={styles.content}>
                    {isMobile && (
                        <HeaderBreadcrumb items={breadcrumbs} onNavigate={onNavigate} className={styles.mobileBreadcrumb} />
                    )}
                    <ContentSlot />
                </Layout.Content>
            </Layout>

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
    );
}
