import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import {
    App,
    Avatar,
    Badge,
    Button,
    Card,
    Col,
    DatePicker,
    Dropdown,
    Flex,
    Form,
    Input,
    InputNumber,
    Modal,
    Progress,
    Row,
    Select,
    Slider,
    Statistic,
    Tooltip,
    Typography,
} from 'antd';
import type { Dayjs } from 'dayjs';
import { CalendarOutlined, MoreOutlined, PlusOutlined, SwapOutlined } from '@ant-design/icons';
import { PageHeader } from '../components/PageHeader';
import { owners, stageMeta, stages } from '../data/catalog';
import { formatCompactMoney, formatDate, formatMoney, initials } from '../data/format';
import { crm, useCrm } from '../data/store';
import type { Deal, DealStage } from '../data/types';
import styles from '../demo.module.css';

interface DealFormValues {
    title: string;
    contactId: string;
    value: number;
    stage: DealStage;
    closeDate: Dayjs;
    probability: number;
    owner: string;
    notes?: string;
}

function DealCard({ deal }: { deal: Deal }) {
    const navigate = useNavigate();
    const { message } = App.useApp();
    return (
        <Card size="small" hoverable>
            <Flex vertical gap={8}>
                <Flex justify="space-between" align="flex-start" gap={8}>
                    <Typography.Link className={styles.truncate} onClick={() => navigate(`/contactos/${deal.contactId}`)}>
                        {deal.title.split(' · ')[0]}
                    </Typography.Link>
                    <Dropdown
                        trigger={['click']}
                        menu={{
                            items: [
                                {
                                    key: 'mover',
                                    label: 'Mover a',
                                    icon: <SwapOutlined />,
                                    children: stages
                                        .filter((stage) => stage !== deal.stage)
                                        .map((stage) => ({
                                            key: stage,
                                            label: stageMeta[stage].label,
                                            onClick: () => {
                                                crm.updateDeal(deal.id, { stage, probability: stageMeta[stage].probability });
                                                message.success(`Movida a ${stageMeta[stage].label}`);
                                            },
                                        })),
                                },
                            ],
                        }}
                    >
                        <Button type="text" size="small" icon={<MoreOutlined />} aria-label={`Acciones de ${deal.title}`} />
                    </Dropdown>
                </Flex>
                <Typography.Text type="secondary" className={styles.truncate}>
                    {deal.company}
                </Typography.Text>
                <Typography.Text strong>{formatMoney(deal.value)}</Typography.Text>
                <Progress percent={deal.probability} size="small" />
                <Flex justify="space-between" align="center">
                    <Typography.Text type="secondary">
                        <CalendarOutlined /> {formatDate(deal.closeDate)}
                    </Typography.Text>
                    <Tooltip title={deal.owner}>
                        <Avatar size="small">{initials(deal.owner)}</Avatar>
                    </Tooltip>
                </Flex>
            </Flex>
        </Card>
    );
}

export function DealsPage() {
    const deals = useCrm((s) => s.deals);
    const contacts = useCrm((s) => s.contacts);
    const { message } = App.useApp();
    const [open, setOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [form] = Form.useForm<DealFormValues>();

    const totals = useMemo(() => {
        const open = deals.filter((d) => d.stage !== 'ganada');
        return {
            pipeline: open.reduce((sum, d) => sum + d.value, 0),
            weighted: open.reduce((sum, d) => sum + (d.value * d.probability) / 100, 0),
            won: deals.filter((d) => d.stage === 'ganada').reduce((sum, d) => sum + d.value, 0),
            count: open.length,
        };
    }, [deals]);

    const contactOptions = useMemo(
        () => contacts.map((c) => ({ value: c.id, label: `${c.name} · ${c.company}` })),
        [contacts],
    );

    const submit = async () => {
        const values = await form.validateFields();
        setSaving(true);
        // Simula la llamada al servidor para mostrar el estado de carga.
        await new Promise((resolve) => setTimeout(resolve, 600));
        const contact = contacts.find((c) => c.id === values.contactId);
        crm.addDeal({
            id: `d-${Date.now()}`,
            title: `${values.title} · ${contact?.company ?? ''}`,
            contactId: values.contactId,
            company: contact?.company ?? '',
            value: values.value,
            stage: values.stage,
            probability: values.probability,
            closeDate: values.closeDate.toISOString(),
            owner: values.owner,
        });
        setSaving(false);
        setOpen(false);
        form.resetFields();
        message.success('Oportunidad creada');
    };

    return (
        <>
            <PageHeader
                title="Oportunidades"
                description="Pipeline de ventas por etapa."
                extra={
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>
                        Nueva oportunidad
                    </Button>
                }
            />

            <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
                <Col xs={12} lg={6}>
                    <Card>
                        <Statistic title="Pipeline abierto" value={formatCompactMoney(totals.pipeline)} />
                    </Card>
                </Col>
                <Col xs={12} lg={6}>
                    <Card>
                        <Statistic title="Pronóstico ponderado" value={formatCompactMoney(totals.weighted)} />
                    </Card>
                </Col>
                <Col xs={12} lg={6}>
                    <Card>
                        <Statistic title="Ganado" value={formatCompactMoney(totals.won)} />
                    </Card>
                </Col>
                <Col xs={12} lg={6}>
                    <Card>
                        <Statistic title="Oportunidades abiertas" value={totals.count} />
                    </Card>
                </Col>
            </Row>

            <div className={styles.pipeline}>
                {stages.map((stage) => {
                    const items = deals.filter((d) => d.stage === stage);
                    const total = items.reduce((sum, d) => sum + d.value, 0);
                    return (
                        <section key={stage} className={styles.column} aria-label={stageMeta[stage].label}>
                            <Flex className={styles.columnHeader} justify="space-between" align="center">
                                <Flex gap={8} align="center">
                                    <Typography.Text strong>{stageMeta[stage].label}</Typography.Text>
                                    <Badge count={items.length} showZero color="var(--ant-color-text-tertiary)" />
                                </Flex>
                                <Typography.Text type="secondary">{formatCompactMoney(total)}</Typography.Text>
                            </Flex>
                            {items.map((deal) => (
                                <DealCard key={deal.id} deal={deal} />
                            ))}
                        </section>
                    );
                })}
            </div>

            <Modal
                title="Nueva oportunidad"
                open={open}
                onCancel={() => setOpen(false)}
                onOk={submit}
                okText="Crear oportunidad"
                cancelText="Cancelar"
                confirmLoading={saving}
                forceRender
            >
                <Form<DealFormValues>
                    form={form}
                    layout="vertical"
                    initialValues={{ stage: 'prospeccion', probability: 10, owner: owners[0] }}
                    onValuesChange={(changed: Partial<DealFormValues>) => {
                        if (changed.stage) form.setFieldValue('probability', stageMeta[changed.stage].probability);
                    }}
                >
                    <Form.Item name="title" label="Nombre" rules={[{ required: true, message: 'Ponle un nombre' }]}>
                        <Input placeholder="Ej. Licencias anuales 2027" />
                    </Form.Item>
                    <Form.Item name="contactId" label="Contacto" rules={[{ required: true, message: 'Elige un contacto' }]}>
                        <Select
                            showSearch={{ optionFilterProp: 'label' }}
                            placeholder="Busca por nombre o empresa"
                            options={contactOptions}
                        />
                    </Form.Item>
                    <Row gutter={12}>
                        <Col xs={24} sm={12}>
                            <Form.Item name="value" label="Valor" rules={[{ required: true, message: 'Indica el valor' }]}>
                                <InputNumber<number> style={{ width: '100%' }} prefix="$" min={0} step={5000} placeholder="0" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} sm={12}>
                            <Form.Item name="closeDate" label="Cierre estimado" rules={[{ required: true, message: 'Elige una fecha' }]}>
                                <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} sm={12}>
                            <Form.Item name="stage" label="Etapa" rules={[{ required: true }]}>
                                <Select options={stages.map((s) => ({ value: s, label: stageMeta[s].label }))} />
                            </Form.Item>
                        </Col>
                        <Col xs={24} sm={12}>
                            <Form.Item name="owner" label="Responsable">
                                <Select options={owners.map((o) => ({ value: o, label: o }))} />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item name="probability" label="Probabilidad (%)">
                        <Slider />
                    </Form.Item>
                    <Form.Item name="notes" label="Notas">
                        <Input.TextArea rows={3} />
                    </Form.Item>
                </Form>
            </Modal>
        </>
    );
}
