import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import {
    App,
    Avatar,
    Button,
    Card,
    Col,
    Descriptions,
    Dropdown,
    Empty,
    Flex,
    Input,
    Result,
    Row,
    Space,
    Statistic,
    Table,
    Tabs,
    Tag,
    Timeline,
    Typography,
} from 'antd';
import type { ReactNode } from 'react';
import {
    CheckSquareOutlined,
    DeleteOutlined,
    EditOutlined,
    FileTextOutlined,
    MailOutlined,
    MoreOutlined,
    PhoneOutlined,
    ShareAltOutlined,
    TeamOutlined,
} from '@ant-design/icons';
import { activityMeta, stageMeta, statusMeta } from '../data/catalog';
import { formatDate, formatDateTime, formatMoney, fromNow, initials } from '../data/format';
import { crm, useCrm } from '../data/store';
import type { ActivityType, Deal } from '../data/types';

const activityIcons: Record<ActivityType, ReactNode> = {
    llamada: <PhoneOutlined />,
    correo: <MailOutlined />,
    reunion: <TeamOutlined />,
    nota: <FileTextOutlined />,
    tarea: <CheckSquareOutlined />,
};

export function ContactDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { modal, message } = App.useApp();
    const contacts = useCrm((s) => s.contacts);
    const allActivities = useCrm((s) => s.activities);
    const allDeals = useCrm((s) => s.deals);
    const [note, setNote] = useState('');

    const contact = contacts.find((c) => c.id === id);
    const activities = useMemo(() => allActivities.filter((a) => a.contactId === id), [allActivities, id]);
    const deals = useMemo(() => allDeals.filter((d) => d.contactId === id), [allDeals, id]);

    if (!contact) {
        return (
            <Result
                status="404"
                title="Contacto no encontrado"
                subTitle="Puede que haya sido eliminado o que el enlace sea incorrecto."
                extra={
                    <Button type="primary" onClick={() => navigate('/contactos')}>
                        Volver a contactos
                    </Button>
                }
            />
        );
    }

    const remove = () =>
        modal.confirm({
            title: `¿Eliminar a ${contact.name}?`,
            content: 'Esta acción no se puede deshacer.',
            okText: 'Eliminar',
            okButtonProps: { danger: true },
            cancelText: 'Cancelar',
            onOk: () => {
                crm.removeContacts([contact.id]);
                message.success('Contacto eliminado');
                navigate('/contactos');
            },
        });

    const pipelineValue = deals.reduce((sum, deal) => sum + deal.value, 0);

    return (
        <Flex vertical gap={16}>
            <Card>
                <Flex gap={20} wrap align="center" justify="space-between">
                    <Flex gap={16} align="center">
                        <Avatar size={64}>{initials(contact.name)}</Avatar>
                        <div>
                            <Space align="center" wrap size={8}>
                                <Typography.Title level={3}>{contact.name}</Typography.Title>
                                <Tag color={statusMeta[contact.status].color}>{statusMeta[contact.status].label}</Tag>
                            </Space>
                            <Typography.Paragraph type="secondary">
                                {contact.position} en {contact.company} · {contact.city}, {contact.country}
                            </Typography.Paragraph>
                            <Space wrap size={[4, 4]}>
                                {contact.tags.map((tag) => (
                                    <Tag key={tag}>{tag}</Tag>
                                ))}
                            </Space>
                        </div>
                    </Flex>
                    <Flex gap={8} wrap>
                        <Button icon={<PhoneOutlined />} href={`tel:${contact.phone.replace(/\s/g, '')}`}>
                            Llamar
                        </Button>
                        <Button icon={<MailOutlined />} href={`mailto:${contact.email}`}>
                            Enviar correo
                        </Button>
                        <Button type="primary" icon={<EditOutlined />} onClick={() => message.info('Edición de ejemplo')}>
                            Editar
                        </Button>
                        <Dropdown
                            trigger={['click']}
                            menu={{
                                items: [
                                    { key: 'compartir', label: 'Compartir ficha', icon: <ShareAltOutlined /> },
                                    { type: 'divider' },
                                    { key: 'eliminar', label: 'Eliminar', icon: <DeleteOutlined />, danger: true, onClick: remove },
                                ],
                            }}
                        >
                            <Button icon={<MoreOutlined />} aria-label="Más acciones" />
                        </Dropdown>
                    </Flex>
                </Flex>
            </Card>

            <Row gutter={[16, 16]}>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic title="Valor potencial" value={contact.value} prefix="$" />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic title="En oportunidades" value={pipelineValue} prefix="$" />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic title="Último contacto" value={fromNow(contact.lastContact)} />
                    </Card>
                </Col>
            </Row>

            <Card>
                <Tabs
                    items={[
                        {
                            key: 'datos',
                            label: 'Datos',
                            children: (
                                <Descriptions
                                    bordered
                                    column={{ xs: 1, md: 2 }}
                                    items={[
                                        { key: 'email', label: 'Correo', children: contact.email },
                                        { key: 'phone', label: 'Teléfono', children: contact.phone },
                                        { key: 'company', label: 'Empresa', children: contact.company },
                                        { key: 'position', label: 'Cargo', children: contact.position },
                                        { key: 'industry', label: 'Industria', children: contact.industry },
                                        { key: 'source', label: 'Origen', children: contact.source },
                                        { key: 'owner', label: 'Responsable', children: contact.owner },
                                        { key: 'created', label: 'Fecha de alta', children: formatDate(contact.createdAt) },
                                        { key: 'notes', label: 'Notas', span: 'filled', children: contact.notes },
                                    ]}
                                />
                            ),
                        },
                        {
                            key: 'actividad',
                            label: `Actividad (${activities.length})`,
                            children: activities.length ? (
                                <Timeline
                                    items={activities.map((activity) => ({
                                        key: activity.id,
                                        color: activityMeta[activity.type].color,
                                        icon: activityIcons[activity.type],
                                        title: formatDateTime(activity.date),
                                        content: (
                                            <>
                                                <Typography.Text strong>{activity.title}</Typography.Text>
                                                <br />
                                                <Typography.Text type="secondary">
                                                    {activity.description} — {activity.owner}
                                                </Typography.Text>
                                            </>
                                        ),
                                    }))}
                                />
                            ) : (
                                <Empty description="Sin actividad registrada" />
                            ),
                        },
                        {
                            key: 'oportunidades',
                            label: `Oportunidades (${deals.length})`,
                            children: (
                                <Table<Deal>
                                    rowKey="id"
                                    size="middle"
                                    pagination={false}
                                    dataSource={deals}
                                    locale={{ emptyText: <Empty description="Sin oportunidades" /> }}
                                    columns={[
                                        { title: 'Oportunidad', dataIndex: 'title' },
                                        { title: 'Etapa', dataIndex: 'stage', render: (stage: Deal['stage']) => <Tag>{stageMeta[stage].label}</Tag> },
                                        { title: 'Valor', dataIndex: 'value', align: 'right', render: formatMoney },
                                        { title: 'Cierre', dataIndex: 'closeDate', render: formatDate },
                                    ]}
                                    scroll={{ x: 'max-content' }}
                                />
                            ),
                        },
                        {
                            key: 'notas',
                            label: 'Notas',
                            children: (
                                <Flex vertical gap={12}>
                                    <Input.TextArea
                                        rows={4}
                                        value={note}
                                        onChange={(event) => setNote(event.target.value)}
                                        placeholder="Escribe una nota interna…"
                                        showCount
                                        maxLength={500}
                                        aria-label="Nueva nota"
                                    />
                                    <Flex justify="end">
                                        <Button
                                            type="primary"
                                            disabled={!note.trim()}
                                            onClick={() => {
                                                message.success('Nota guardada');
                                                setNote('');
                                            }}
                                        >
                                            Guardar nota
                                        </Button>
                                    </Flex>
                                </Flex>
                            ),
                        },
                    ]}
                />
            </Card>
        </Flex>
    );
}
