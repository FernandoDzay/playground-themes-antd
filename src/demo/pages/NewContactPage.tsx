import { useNavigate } from 'react-router';
import {
    App,
    AutoComplete,
    Button,
    Card,
    Checkbox,
    Col,
    DatePicker,
    Flex,
    Form,
    Input,
    InputNumber,
    Radio,
    Row,
    Select,
    Slider,
    Space,
    Switch,
    Upload,
} from 'antd';
import type { Dayjs } from 'dayjs';
import { InboxOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { PageHeader } from '../components/PageHeader';
import { cities, companies, industries, owners, sources, statusMeta, tagOptions } from '../data/catalog';
import { crm } from '../data/store';
import type { ContactStatus } from '../data/types';

interface FormValues {
    firstName: string;
    lastName: string;
    email: string;
    phonePrefix: string;
    phone: string;
    birthday?: Dayjs;
    gender?: string;
    company: string;
    position?: string;
    industry?: string;
    size?: string;
    website?: string;
    city?: string;
    status: ContactStatus;
    owner: string;
    tags?: string[];
    source?: string;
    value?: number;
    probability?: number;
    followUp?: Dayjs;
    channels?: string[];
    marketing?: boolean;
    newsletter?: boolean;
    notes?: string;
    terms?: boolean;
}

const prefixes = [...new Set(cities.map((c) => c.prefix.split(' ')[0]))].map((value) => ({ value, label: value }));

export function NewContactPage() {
    const [form] = Form.useForm<FormValues>();
    const navigate = useNavigate();
    const { message } = App.useApp();

    const onFinish = (values: FormValues) => {
        const id = `c-${Date.now()}`;
        const now = new Date().toISOString();
        const place = cities.find((c) => c.city === values.city);
        crm.addContact({
            id,
            firstName: values.firstName,
            lastName: values.lastName,
            name: `${values.firstName} ${values.lastName}`,
            email: values.email,
            phone: `${values.phonePrefix} ${values.phone}`,
            company: values.company,
            position: values.position ?? '—',
            industry: values.industry ?? '—',
            status: values.status,
            owner: values.owner,
            city: values.city ?? '—',
            country: place?.country ?? '—',
            source: values.source ?? '—',
            tags: values.tags ?? [],
            value: values.value ?? 0,
            createdAt: now,
            lastContact: now,
            notes: values.notes ?? '',
        });
        message.success('Contacto creado');
        navigate(`/contactos/${id}`);
    };

    return (
        <>
            <PageHeader title="Nuevo contacto" description="Los campos marcados son obligatorios." />
            <Form<FormValues>
                form={form}
                layout="vertical"
                onFinish={onFinish}
                onFinishFailed={() => message.error('Revisa los campos marcados')}
                scrollToFirstError
                initialValues={{ phonePrefix: '+52', status: 'lead', owner: owners[0], probability: 30, channels: ['correo'], marketing: true }}
            >
                <Flex vertical gap={16}>
                    <Card title="Datos personales">
                        <Row gutter={16}>
                            <Col xs={24} md={12}>
                                <Form.Item name="firstName" label="Nombre" rules={[{ required: true, message: 'Escribe el nombre' }]}>
                                    <Input placeholder="Ej. Ana" autoComplete="given-name" />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item name="lastName" label="Apellidos" rules={[{ required: true, message: 'Escribe los apellidos' }]}>
                                    <Input placeholder="Ej. García Torres" autoComplete="family-name" />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="email"
                                    label="Correo electrónico"
                                    rules={[
                                        { required: true, message: 'Escribe el correo' },
                                        { type: 'email', message: 'El correo no es válido' },
                                    ]}
                                >
                                    <Input prefix={<MailOutlined />} placeholder="ana@empresa.com" autoComplete="email" />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item label="Teléfono" required>
                                    <Space.Compact block>
                                        <Form.Item name="phonePrefix" noStyle>
                                            <Select options={prefixes} style={{ width: 96 }} aria-label="Prefijo" />
                                        </Form.Item>
                                        <Form.Item
                                            name="phone"
                                            noStyle
                                            rules={[
                                                { required: true, message: 'Escribe el teléfono' },
                                                { pattern: /^[\d\s-]{7,15}$/, message: 'Solo dígitos, de 7 a 15' },
                                            ]}
                                        >
                                            <Input prefix={<PhoneOutlined />} placeholder="55 1234 5678" autoComplete="tel-national" />
                                        </Form.Item>
                                    </Space.Compact>
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item name="birthday" label="Fecha de nacimiento">
                                    <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" placeholder="DD/MM/AAAA" />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item name="gender" label="Tratamiento">
                                    <Radio.Group
                                        options={[
                                            { value: 'sra', label: 'Sra.' },
                                            { value: 'sr', label: 'Sr.' },
                                            { value: 'otro', label: 'Prefiere no indicar' },
                                        ]}
                                    />
                                </Form.Item>
                            </Col>
                        </Row>
                    </Card>

                    <Card title="Empresa">
                        <Row gutter={16}>
                            <Col xs={24} md={12}>
                                <Form.Item name="company" label="Empresa" rules={[{ required: true, message: 'Indica la empresa' }]}>
                                    <AutoComplete
                                        options={companies.map((value) => ({ value }))}
                                        placeholder="Empieza a escribir…"
                                        showSearch={{
                                            filterOption: (input, option) =>
                                                (option?.value ?? '').toLowerCase().includes(input.toLowerCase()),
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item name="position" label="Cargo">
                                    <Input placeholder="Ej. Directora de Compras" />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item name="industry" label="Industria">
                                    <Select placeholder="Selecciona" options={industries.map((value) => ({ value, label: value }))} showSearch />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item name="city" label="Ciudad">
                                    <Select
                                        placeholder="Selecciona"
                                        showSearch
                                        options={cities.map((c) => ({ value: c.city, label: `${c.city}, ${c.country}` }))}
                                    />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item name="size" label="Tamaño de la empresa">
                                    <Radio.Group
                                        optionType="button"
                                        options={[
                                            { value: '1-10', label: '1–10' },
                                            { value: '11-50', label: '11–50' },
                                            { value: '51-200', label: '51–200' },
                                            { value: '200+', label: '200+' },
                                        ]}
                                    />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item name="website" label="Sitio web" rules={[{ type: 'url', message: 'Escribe una URL completa (https://…)' }]}>
                                    <Input placeholder="https://empresa.com" />
                                </Form.Item>
                            </Col>
                        </Row>
                    </Card>

                    <Card title="Información comercial">
                        <Row gutter={16}>
                            <Col xs={24} md={8}>
                                <Form.Item name="status" label="Estado" rules={[{ required: true }]}>
                                    <Select
                                        options={(Object.keys(statusMeta) as ContactStatus[]).map((value) => ({ value, label: statusMeta[value].label }))}
                                    />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={8}>
                                <Form.Item name="owner" label="Responsable" rules={[{ required: true }]}>
                                    <Select options={owners.map((value) => ({ value, label: value }))} />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={8}>
                                <Form.Item name="source" label="Origen">
                                    <Select placeholder="Selecciona" options={sources.map((value) => ({ value, label: value }))} />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item name="tags" label="Etiquetas">
                                    <Select
                                        mode="multiple"
                                        placeholder="Agrega etiquetas"
                                        options={tagOptions.map((value) => ({ value, label: value }))}
                                        allowClear
                                    />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item
                                    name="value"
                                    label="Valor potencial"
                                    rules={[{ type: 'number', min: 0, message: 'Debe ser un monto positivo' }]}
                                >
                                    <InputNumber<number>
                                        style={{ width: '100%' }}
                                        prefix="$"
                                        suffix="MXN"
                                        step={1000}
                                        formatter={(value) => `${value ?? ''}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                        parser={(value) => Number((value ?? '').replace(/[^\d.]/g, ''))}
                                        placeholder="0"
                                    />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item name="probability" label="Probabilidad de cierre (%)">
                                    <Slider marks={{ 0: '0', 50: '50', 100: '100' }} />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item name="followUp" label="Próximo seguimiento" rules={[{ required: true, message: 'Elige una fecha' }]}>
                                    <DatePicker showTime={{ format: 'HH:mm' }} format="DD/MM/YYYY HH:mm" style={{ width: '100%' }} />
                                </Form.Item>
                            </Col>
                        </Row>
                    </Card>

                    <Card title="Preferencias y notas">
                        <Row gutter={16}>
                            <Col xs={24} md={12}>
                                <Form.Item name="channels" label="Canales de contacto preferidos">
                                    <Checkbox.Group
                                        options={[
                                            { value: 'correo', label: 'Correo' },
                                            { value: 'telefono', label: 'Teléfono' },
                                            { value: 'whatsapp', label: 'WhatsApp' },
                                            { value: 'presencial', label: 'Presencial' },
                                        ]}
                                    />
                                </Form.Item>
                            </Col>
                            <Col xs={12} md={6}>
                                <Form.Item name="marketing" label="Comunicaciones de marketing" valuePropName="checked">
                                    <Switch />
                                </Form.Item>
                            </Col>
                            <Col xs={12} md={6}>
                                <Form.Item name="newsletter" label="Boletín mensual" valuePropName="checked">
                                    <Switch />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item name="notes" label="Notas">
                                    <Input.TextArea rows={4} showCount maxLength={500} placeholder="Contexto, necesidades, próximos pasos…" />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Archivos adjuntos" name="files" valuePropName="fileList" getValueFromEvent={(event) => event?.fileList}>
                                    <Upload.Dragger multiple beforeUpload={() => false} accept=".pdf,.doc,.docx,.png,.jpg">
                                        {/* Clases documentadas por antd para el contenido del Dragger. */}
                                        <p className="ant-upload-drag-icon">
                                            <InboxOutlined />
                                        </p>
                                        <p className="ant-upload-text">Haz clic o arrastra archivos aquí</p>
                                        <p className="ant-upload-hint">PDF, Word o imágenes, hasta 10 MB cada uno.</p>
                                    </Upload.Dragger>
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item
                                    name="terms"
                                    valuePropName="checked"
                                    rules={[
                                        {
                                            validator: (_, value) =>
                                                value ? Promise.resolve() : Promise.reject(new Error('Necesitamos el consentimiento')),
                                        },
                                    ]}
                                >
                                    <Checkbox>El contacto aceptó el aviso de privacidad</Checkbox>
                                </Form.Item>
                            </Col>
                        </Row>
                    </Card>

                    <Flex gap={8} justify="end">
                        <Button onClick={() => navigate('/contactos')}>Cancelar</Button>
                        <Button onClick={() => form.resetFields()}>Limpiar</Button>
                        <Button type="primary" htmlType="submit">
                            Guardar contacto
                        </Button>
                    </Flex>
                </Flex>
            </Form>
        </>
    );
}
