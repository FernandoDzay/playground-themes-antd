import { useMemo } from 'react';
import { Menu } from 'antd';
import type { MenuProps } from 'antd';
import type { PanelNavItem } from '../../types';
import { isModifiedClick } from './link';

type MenuItem = NonNullable<MenuProps['items']>[number];

export interface NavMenuProps {
    items: PanelNavItem[];
    activeKey?: string;
    onNavigate: (target: string) => void;
    mode: 'inline' | 'horizontal';
    /** Se llama después de navegar (p. ej. para cerrar el drawer móvil). */
    onAfterNavigate?: () => void;
    className?: string;
}

function findItem(items: PanelNavItem[], key: string): PanelNavItem | undefined {
    for (const item of items) {
        if (item.key === key) return item;
        const child = item.children && findItem(item.children, key);
        if (child) return child;
    }
    return undefined;
}

function ancestorsOf(items: PanelNavItem[], key: string, trail: string[] = []): string[] | undefined {
    for (const item of items) {
        if (item.key === key) return trail;
        if (item.children) {
            const found = ancestorsOf(item.children, key, [...trail, item.key]);
            if (found) return found;
        }
    }
    return undefined;
}

/** Menú de navegación compartido por todos los layouts. Los enlaces son `<a href>` reales. */
export function NavMenu({ items, activeKey, onNavigate, mode, onAfterNavigate, className }: NavMenuProps) {
    const navigate = (target: string) => {
        onNavigate(target);
        onAfterNavigate?.();
    };

    const menuItems = useMemo(() => {
        const toMenuItem = (item: PanelNavItem): MenuItem => {
            const label =
                item.href && !item.children ? (
                    // El clic del menú ya navega; aquí solo se evita la recarga
                    // y se deja abrir en otra pestaña con Ctrl/Cmd.
                    <a
                        href={item.href}
                        onClick={(event) => {
                            if (!isModifiedClick(event)) event.preventDefault();
                        }}
                    >
                        {item.label}
                    </a>
                ) : (
                    item.label
                );
            return item.children
                ? { key: item.key, icon: item.icon, label, disabled: item.disabled, children: item.children.map(toMenuItem) }
                : { key: item.key, icon: item.icon, label, disabled: item.disabled };
        };
        return items.map(toMenuItem);
    }, [items]);

    const defaultOpenKeys = useMemo(
        () => (activeKey ? (ancestorsOf(items, activeKey) ?? []) : []),
        [items, activeKey],
    );

    const handleClick: MenuProps['onClick'] = ({ key, domEvent }) => {
        if ('button' in domEvent && isModifiedClick(domEvent)) return;
        const item = findItem(items, key);
        if (item) navigate(item.href ?? item.key);
    };

    return (
        <Menu
            className={className}
            mode={mode}
            theme="light"
            items={menuItems}
            selectedKeys={activeKey ? [activeKey] : []}
            defaultOpenKeys={mode === 'inline' ? defaultOpenKeys : undefined}
            onClick={handleClick}
        />
    );
}
