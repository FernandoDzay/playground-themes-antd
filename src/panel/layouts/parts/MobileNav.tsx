import { Drawer } from 'antd';
import type { PanelLayoutProps } from '../../types';
import { Brand } from './Brand';
import { NavMenu } from './NavMenu';
import styles from './parts.module.css';

export interface MobileNavProps extends Pick<PanelLayoutProps, 'logo' | 'menuItems' | 'activeKey' | 'onNavigate'> {
    open: boolean;
    onClose: () => void;
}

/** Navegación en drawer para pantallas pequeñas. */
export function MobileNav({ open, onClose, logo, menuItems, activeKey, onNavigate }: MobileNavProps) {
    return (
        <Drawer
            open={open}
            onClose={onClose}
            placement="left"
            size={288}
            title={<Brand logo={logo} onNavigate={(target) => (onNavigate(target), onClose())} className={styles.drawerBrand} />}
            styles={{ body: { padding: 8 }, header: { paddingBlock: 0 } }}
        >
            <NavMenu
                mode="inline"
                items={menuItems}
                activeKey={activeKey}
                onNavigate={onNavigate}
                onAfterNavigate={onClose}
            />
        </Drawer>
    );
}
