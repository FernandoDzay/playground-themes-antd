import type { ReactNode } from 'react';
import { Flex, Typography } from 'antd';
import styles from '../demo.module.css';

interface PageHeaderProps {
    title: ReactNode;
    description?: ReactNode;
    extra?: ReactNode;
}

export function PageHeader({ title, description, extra }: PageHeaderProps) {
    return (
        <Flex className={styles.pageHeader} justify="space-between" align="flex-end" gap="middle" wrap>
            <div>
                <Typography.Title level={3}>{title}</Typography.Title>
                {description && <Typography.Text type="secondary">{description}</Typography.Text>}
            </div>
            {extra && (
                <Flex gap="small" wrap>
                    {extra}
                </Flex>
            )}
        </Flex>
    );
}
