import type { PanelLogo } from '../../types';
import { linkClickHandler } from './link';
import styles from './parts.module.css';

export interface BrandProps {
    logo: PanelLogo;
    collapsed?: boolean;
    onNavigate: (target: string) => void;
    className?: string;
}

export function Brand({ logo, collapsed, onNavigate, className }: BrandProps) {
    const classes = [styles.brand, collapsed && styles.brandCollapsed, className].filter(Boolean).join(' ');
    const content = (
        <>
            <span className={styles.mark} aria-hidden={logo.text ? true : undefined}>
                {logo.mark}
            </span>
            {!collapsed && logo.text && <span className={styles.brandText}>{logo.text}</span>}
        </>
    );

    if (!logo.href) return <div className={classes}>{content}</div>;
    return (
        <a
            className={classes}
            href={logo.href}
            onClick={linkClickHandler(logo.href, onNavigate)}
            aria-label={collapsed && typeof logo.text === 'string' ? logo.text : undefined}
        >
            {content}
        </a>
    );
}
