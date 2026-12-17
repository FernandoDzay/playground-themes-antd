import { Breadcrumb } from 'antd';
import type { PanelBreadcrumbItem } from '../../types';
import { linkClickHandler } from './link';
import styles from './parts.module.css';

export interface HeaderBreadcrumbProps {
    items?: PanelBreadcrumbItem[];
    onNavigate: (target: string) => void;
    className?: string;
}

export function HeaderBreadcrumb({ items, onNavigate, className }: HeaderBreadcrumbProps) {
    if (!items?.length) return null;
    return (
        <Breadcrumb
            className={[styles.breadcrumb, className].filter(Boolean).join(' ')}
            items={items.map((item, index) => {
                const isLast = index === items.length - 1;
                return item.href && !isLast
                    ? { title: item.title, href: item.href, onClick: linkClickHandler(item.href, onNavigate) }
                    : { title: item.title };
            })}
        />
    );
}
