import { useEffect, useMemo } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router';
import { App, Badge, Button, Flex, Popover, Tooltip, Typography, theme } from 'antd';
import {
    AppstoreOutlined,
    BellOutlined,
    DashboardOutlined,
    FundProjectionScreenOutlined,
    LogoutOutlined,
    QuestionCircleOutlined,
    SettingOutlined,
    TeamOutlined,
    ThunderboltFilled,
    UserAddOutlined,
    UserOutlined,
} from '@ant-design/icons';
import { PanelLayout, usePanelTheme } from '../panel';
import type { PanelBreadcrumbItem, PanelNavItem } from '../panel';
import { useCrm } from './data/store';
import { fromNow } from './data/format';

const menuItems: PanelNavItem[] = [
    { key: 'resumen', label: 'Resumen', icon: <DashboardOutlined />, href: '/' },
    {
        key: 'clientes',
        label: 'Clientes',
        icon: <TeamOutlined />,
        children: [
            { key: 'contactos', label: 'Contactos', href: '/contactos' },
            { key: 'nuevo', label: 'Nuevo contacto', href: '/contactos/nuevo' },
        ],
    },
    { key: 'oportunidades', label: 'Oportunidades', icon: <FundProjectionScreenOutlined />, href: '/oportunidades' },
    { key: 'componentes', label: 'Componentes', icon: <AppstoreOutlined />, href: '/componentes' },
];

function useActiveKey(pathname: string) {
    if (pathname === '/') return 'resumen';
    if (pathname === '/contactos/nuevo') return 'nuevo';
    if (pathname.startsWith('/contactos')) return 'contactos';
    if (pathname.startsWith('/oportunidades')) return 'oportunidades';
    if (pathname.startsWith('/componentes')) return 'componentes';
    return undefined;
}

function useBreadcrumbs(pathname: string): PanelBreadcrumbItem[] {
    const contacts = useCrm((s) => s.contacts);
    return useMemo(() => {
        const home: PanelBreadcrumbItem = { title: 'Inicio', href: '/' };
        if (pathname === '/') return [home, { title: 'Resumen' }];
        if (pathname === '/contactos') return [home, { title: 'Contactos' }];
        if (pathname === '/contactos/nuevo')
            return [home, { title: 'Contactos', href: '/contactos' }, { title: 'Nuevo contacto' }];
        if (pathname.startsWith('/contactos/')) {
            const contact = contacts.find((c) => c.id === pathname.split('/')[2]);
            return [home, { title: 'Contactos', href: '/contactos' }, { title: contact?.name ?? 'Contacto' }];
        }
        if (pathname === '/oportunidades') return [home, { title: 'Oportunidades' }];
        if (pathname === '/componentes') return [home, { title: 'Componentes' }];
        return [home, { title: 'No encontrado' }];
    }, [pathname, contacts]);
}

function Notifications() {
    const activities = useCrm((s) => s.activities);
    const { token } = theme.useToken();
    const recent = activities.slice(0, 4);
    return (
        <Popover
            trigger="click"
            placement="bottomRight"
            title="Notificaciones"
            content={
                <Flex vertical gap={token.marginSM} style={{ width: 280 }}>
                    {recent.map((activity) => (
                        <div key={activity.id}>
                            <Typography.Text strong>{activity.title}</Typography.Text>
                            <br />
                            <Typography.Text type="secondary">
                                {activity.owner} · {fromNow(activity.date)}
                            </Typography.Text>
                        </div>
                    ))}
                </Flex>
            }
        >
            <Badge count={recent.length} size="small" offset={[-4, 4]}>
                <Button type="text" icon={<BellOutlined />} aria-label="Notificaciones" />
            </Badge>
        </Popover>
    );
}

/** Une el router de la demo con `PanelLayout`. */
export function DemoShell() {
    const location = useLocation();
    const navigate = useNavigate();
    const { message } = App.useApp();
    const activeKey = useActiveKey(location.pathname);
    const breadcrumbs = useBreadcrumbs(location.pathname);
    const panel = usePanelTheme();

    // Solo en desarrollo: permite probar setTheme/setLayout desde la consola.
    useEffect(() => {
        if (import.meta.env.DEV) Object.assign(window, { __panel: panel });
    }, [panel]);

    return (
        <PanelLayout
            logo={{ mark: <ThunderboltFilled />, text: 'Impulso CRM', href: '/' }}
            menuItems={menuItems}
            activeKey={activeKey}
            onNavigate={(target) => navigate(target)}
            breadcrumbs={breadcrumbs}
            headerActions={
                <>
                    <Tooltip title="Nuevo contacto">
                        <Button
                            type="text"
                            icon={<UserAddOutlined />}
                            aria-label="Nuevo contacto"
                            onClick={() => navigate('/contactos/nuevo')}
                        />
                    </Tooltip>
                    <Tooltip title="Ayuda">
                        <Button type="text" icon={<QuestionCircleOutlined />} aria-label="Ayuda" />
                    </Tooltip>
                    <Notifications />
                </>
            }
            userMenu={{
                name: 'Laura Méndez',
                description: 'Gerente de ventas',
                avatar: <>LM</>,
                items: [
                    { key: 'perfil', label: 'Mi perfil', icon: <UserOutlined /> },
                    { key: 'ajustes', label: 'Configuración', icon: <SettingOutlined /> },
                    { type: 'divider' },
                    { key: 'salir', label: 'Cerrar sesión', icon: <LogoutOutlined />, danger: true },
                ],
                onClick: ({ key }) => message.info(key === 'salir' ? 'Sesión cerrada (demo)' : 'Opción de ejemplo'),
            }}
        >
            <Outlet />
            <ScrollRestoration />
        </PanelLayout>
    );
}
