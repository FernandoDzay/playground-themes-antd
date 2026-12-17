import { Avatar, Button, Dropdown } from 'antd';
import type { PanelUserMenu } from '../../types';
import styles from './parts.module.css';

export interface UserMenuProps {
    user?: PanelUserMenu;
    /** Muestra el nombre junto al avatar. */
    showName?: boolean;
}

export function UserMenu({ user, showName = true }: UserMenuProps) {
    if (!user) return null;
    const avatar =
        typeof user.avatar === 'string' ? (
            <Avatar size="small" src={user.avatar} alt="" />
        ) : (
            <Avatar size="small">{user.avatar}</Avatar>
        );

    return (
        <Dropdown menu={{ items: user.items, onClick: user.onClick }} trigger={['click']} placement="bottomRight">
            <Button
                type="text"
                className={styles.userButton}
                aria-label={typeof user.name === 'string' && !showName ? `Menú de ${user.name}` : undefined}
            >
                {avatar}
                {showName && (
                    <span className={styles.userName}>
                        <span>{user.name}</span>
                        {user.description && <span className={styles.userDescription}>{user.description}</span>}
                    </span>
                )}
            </Button>
        </Dropdown>
    );
}
