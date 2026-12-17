import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Avatar, Button, Card, Checkbox, Col, Flex, Progress, Row, Segmented, Statistic, Tag, Timeline, Typography } from 'antd';
import {
    ArrowDownOutlined,
    ArrowUpOutlined,
    CalendarOutlined,
    CheckSquareOutlined,
    FileTextOutlined,
    MailOutlined,
    PhoneOutlined,
    PlusOutlined,
    TeamOutlined,
} from '@ant-design/icons';
import type { ReactNode } from 'react';
import { PageHeader } from '../components/PageHeader';
import { activityMeta, owners, priorityMeta, stageMeta, stages } from '../data/catalog';
import { formatCompactMoney, formatDateTime, fromNow, initials } from '../data/format';
import { crm, useCrm } from '../data/store';
import type { ActivityType } from '../data/types';
import styles from '../demo.module.css';

const activityIcons: Record<ActivityType, ReactNode> = {
    llamada: <PhoneOutlined />,
    correo: <MailOutlined />,
    reunion: <TeamOutlined />,
    nota: <FileTextOutlined />,
    tarea: <CheckSquareOutlined />,
};

const periods = ['Esta semana', 'Este mes', 'Trimestre'] as const;

const metricsByPeriod: Record<(typeof periods)[number], { title: string; value: number; prefix?: string; suffix?: string; precision?: number; delta: number; deltaSuffix: string }[]> = {
    'Esta semana': [
        { title: 'Ingresos cerrados', value: 312400, prefix: '$', delta: 6.2, deltaSuffix: '%' },
        { title: 'Nuevos contactos', value: 21, delta: 4.8, deltaSuffix: '%' },
        { title: 'Oportunidades abiertas', value: 42, delta: -2.1, deltaSuffix: '%' },
        { title: 'Tasa de conversión', value: 23.1, suffix: '%', precision: 1, delta: 0.6, deltaSuffix: ' pts' },
    ],
    'Este mes': [
        { title: 'Ingresos cerrados', value: 1284500, prefix: '$', delta: 12.4, deltaSuffix: '%' },
        { title: 'Nuevos contactos', value: 86, delta: 8.1, deltaSuffix: '%' },
        { title: 'Oportunidades abiertas', value: 42, delta: -3.2, deltaSuffix: '%' },
        { title: 'Tasa de conversión', value: 24.6, suffix: '%', precision: 1, delta: 1.8, deltaSuffix: ' pts' },
    ],
    Trimestre: [
        { title: 'Ingresos cerrados', value: 3912000, prefix: '$', delta: 18.9, deltaSuffix: '%' },
        { title: 'Nuevos contactos', value: 241, delta: 11.3, deltaSuffix: '%' },
        { title: 'Oportunidades abiertas', value: 42, delta: 5.4, deltaSuffix: '%' },
        { title: 'Tasa de conversión', value: 22.9, suffix: '%', precision: 1, delta: -0.4, deltaSuffix: ' pts' },
    ],
};

const goals = [
    { label: 'Ingresos trimestrales', current: 3912000, target: 5000000 },
    { label: 'Nuevos clientes', current: 38, target: 50 },
    { label: 'Reuniones realizadas', current: 112, target: 120 },
];

export function OverviewPage() {
    const [period, setPeriod] = useState<(typeof periods)[number]>('Este mes');
    const activities = useCrm((s) => s.activities);
    const tasks = useCrm((s) => s.tasks);
    const deals = useCrm((s) => s.deals);
    const contacts = useCrm((s) => s.contacts);

    const contactName = useMemo(() => new Map(contacts.map((c) => [c.id, c.name])), [contacts]);
    const byStage = useMemo(() => {
        const total = deals.reduce((sum, deal) => sum + deal.value, 0);
        return stages.map((stage) => {
            const value = deals.filter((d) => d.stage === stage).reduce((sum, d) => sum + d.value, 0);
            return { stage, value, percent: total ? Math.round((value / total) * 100) : 0 };
        });
    }, [deals]);

    return (
        <>
            <PageHeader
                title="Resumen"
                description="Así va tu equipo comercial."
                extra={<Segmented options={[...periods]} value={period} onChange={setPeriod} />}
            />

            <Row gutter={[16, 16]}>
                {metricsByPeriod[period].map((metric) => {
                    const positive = metric.delta >= 0;
                    return (
                        <Col key={metric.title} xs={24} sm={12} xl={6}>
                            <Card>
                                <Statistic
                                    title={metric.title}
                                    value={metric.value}
                                    prefix={metric.prefix}
                                    suffix={metric.suffix}
                                    precision={metric.precision}
                                />
                                <Flex gap={6} align="center" wrap>
                                    <Tag color={positive ? 'success' : 'error'} icon={positive ? <ArrowUpOutlined /> : <ArrowDownOutlined />}>
                                        {positive ? '+' : ''}
                                        {metric.delta}
                                        {metric.deltaSuffix}
                                    </Tag>
                                    <Typography.Text type="secondary">vs. periodo anterior</Typography.Text>
                                </Flex>
                            </Card>
                        </Col>
                    );
                })}

                <Col xs={24} xl={14}>
                    <Card title="Actividad reciente" extra={<Link to="/contactos">Ver contactos</Link>}>
                        <Timeline
                            items={activities.slice(0, 6).map((activity) => ({
                                key: activity.id,
                                color: activityMeta[activity.type].color,
                                icon: activityIcons[activity.type],
                                content: (
                                    <>
                                        <Typography.Text strong>{activity.title}</Typography.Text>
                                        <Typography.Text type="secondary"> · {contactName.get(activity.contactId)}</Typography.Text>
                                        <br />
                                        <Typography.Text type="secondary">
                                            {activity.description} — {activity.owner}, {fromNow(activity.date)}
                                        </Typography.Text>
                                    </>
                                ),
                            }))}
                        />
                    </Card>
                </Col>

                <Col xs={24} xl={10}>
                    <Card title="Próximas tareas" extra={<Button type="text" size="small" icon={<PlusOutlined />}>Agregar</Button>}>
                        <Flex vertical gap={12}>
                            {tasks.map((task) => (
                                <Flex key={task.id} gap={12} align="flex-start" justify="space-between">
                                    <Checkbox checked={task.done} onChange={() => crm.toggleTask(task.id)}>
                                        <Typography.Text delete={task.done} type={task.done ? 'secondary' : undefined}>
                                            {task.title}
                                        </Typography.Text>
                                        <br />
                                        <Typography.Text type="secondary">
                                            <CalendarOutlined /> {formatDateTime(task.due)} · {contactName.get(task.contactId)}
                                        </Typography.Text>
                                    </Checkbox>
                                    <Tag color={priorityMeta[task.priority].color}>{priorityMeta[task.priority].label}</Tag>
                                </Flex>
                            ))}
                        </Flex>
                    </Card>
                </Col>

                <Col xs={24} lg={12}>
                    <Card title="Avance de metas" extra={<Typography.Text type="secondary">Trimestre actual</Typography.Text>}>
                        <div className={styles.stack}>
                            {goals.map((goal) => {
                                const percent = Math.round((goal.current / goal.target) * 100);
                                const money = goal.target > 10000;
                                return (
                                    <div key={goal.label}>
                                        <Flex justify="space-between" gap={8}>
                                            <Typography.Text>{goal.label}</Typography.Text>
                                            <Typography.Text type="secondary">
                                                {money ? formatCompactMoney(goal.current) : goal.current} de{' '}
                                                {money ? formatCompactMoney(goal.target) : goal.target}
                                            </Typography.Text>
                                        </Flex>
                                        <Progress percent={percent} status={percent >= 90 ? 'success' : 'normal'} />
                                    </div>
                                );
                            })}
                            <Flex gap={16} wrap>
                                {owners.slice(0, 4).map((owner, index) => (
                                    <Flex key={owner} vertical align="center" gap={6}>
                                        <Progress type="circle" size={64} percent={[92, 76, 64, 48][index]} />
                                        <Flex gap={6} align="center">
                                            <Avatar size="small">{initials(owner)}</Avatar>
                                            <Typography.Text type="secondary">{owner.split(' ')[0]}</Typography.Text>
                                        </Flex>
                                    </Flex>
                                ))}
                            </Flex>
                        </div>
                    </Card>
                </Col>

                <Col xs={24} lg={12}>
                    <Card title="Pipeline por etapa" extra={<Link to="/oportunidades">Ver pipeline</Link>}>
                        <div className={styles.stack}>
                            {byStage.map(({ stage, value, percent }) => (
                                <div key={stage}>
                                    <Flex justify="space-between" gap={8}>
                                        <Typography.Text>{stageMeta[stage].label}</Typography.Text>
                                        <Typography.Text strong>{formatCompactMoney(value)}</Typography.Text>
                                    </Flex>
                                    <Progress percent={percent} showInfo={false} />
                                </div>
                            ))}
                        </div>
                    </Card>
                </Col>
            </Row>
        </>
    );
}
