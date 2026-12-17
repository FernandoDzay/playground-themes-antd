import { useState } from 'react';
import type { Key, ReactNode } from 'react';
import {
    Alert,
    App,
    AutoComplete,
    Avatar,
    Badge,
    Breadcrumb,
    Button,
    Card,
    Cascader,
    Checkbox,
    Collapse,
    ColorPicker,
    DatePicker,
    Descriptions,
    Divider,
    Dropdown,
    Empty,
    Flex,
    Input,
    InputNumber,
    Pagination,
    Popconfirm,
    Popover,
    Progress,
    Radio,
    Rate,
    Result,
    Segmented,
    Select,
    Skeleton,
    Slider,
    Space,
    Spin,
    Steps,
    Switch,
    Table,
    Tabs,
    Tag,
    TimePicker,
    Timeline,
    Tooltip,
    Transfer,
    Tree,
    TreeSelect,
    Typography,
    Upload,
} from 'antd';
import type { TreeDataNode } from 'antd';
import {
    CheckCircleOutlined,
    ClockCircleOutlined,
    CloseCircleOutlined,
    DownloadOutlined,
    DownOutlined,
    EditOutlined,
    HeartOutlined,
    LoadingOutlined,
    PlusOutlined,
    SearchOutlined,
    SettingOutlined,
    SmileOutlined,
    SyncOutlined,
    UploadOutlined,
    UserOutlined,
} from '@ant-design/icons';
import { PageHeader } from '../components/PageHeader';
import styles from '../demo.module.css';

const sizes = ['small', 'middle', 'large'] as const;

function Section({ title, children, full }: { title: string; children: ReactNode; full?: boolean }) {
    return (
        <Card title={title} className={full ? styles.full : undefined}>
            <Flex vertical gap={16}>
                {children}
            </Flex>
        </Card>
    );
}

function Label({ children }: { children: ReactNode }) {
    return <span className={styles.label}>{children}</span>;
}

const treeData: TreeDataNode[] = [
    {
        title: 'Ventas',
        key: 'ventas',
        children: [
            { title: 'Norte', key: 'norte', children: [{ title: 'Monterrey', key: 'mty' }, { title: 'Chihuahua', key: 'chi' }] },
            { title: 'Centro', key: 'centro', children: [{ title: 'CDMX', key: 'cdmx' }, { title: 'Querétaro', key: 'qro' }] },
        ],
    },
    { title: 'Marketing', key: 'marketing', children: [{ title: 'Contenido', key: 'contenido' }, { title: 'Eventos', key: 'eventos', disabled: true }] },
];

type TreeSelectNode = { title: string; value: string; disabled?: boolean; children?: TreeSelectNode[] };
const toTreeSelect = (nodes: TreeDataNode[]): TreeSelectNode[] =>
    nodes.map((node) => ({
        title: String(node.title),
        value: String(node.key),
        disabled: node.disabled,
        children: node.children && toTreeSelect(node.children),
    }));
const treeSelectData = toTreeSelect(treeData);

const tableData = [
    { key: 1, nombre: 'Grupo Altamira', contacto: 'Ana García', estado: 'Activo', monto: '$120,000' },
    { key: 2, nombre: 'Software Quetzal', contacto: 'Luis Ramírez', estado: 'Pendiente', monto: '$48,500' },
    { key: 3, nombre: 'Café Montaña Azul', contacto: 'Regina Torres', estado: 'Vencido', monto: '$9,800' },
];

const tableColumns = [
    { title: 'Empresa', dataIndex: 'nombre' },
    { title: 'Contacto', dataIndex: 'contacto' },
    {
        title: 'Estado',
        dataIndex: 'estado',
        render: (estado: string) => (
            <Tag color={estado === 'Activo' ? 'success' : estado === 'Pendiente' ? 'warning' : 'error'}>{estado}</Tag>
        ),
    },
    { title: 'Monto', dataIndex: 'monto', align: 'right' as const },
];

const transferData = Array.from({ length: 8 }, (_, i) => ({ key: String(i), title: `Permiso ${i + 1}` }));

export function ComponentsPage() {
    const { message, notification, modal } = App.useApp();
    const [loading, setLoading] = useState(false);
    const [targetKeys, setTargetKeys] = useState<Key[]>(['1', '3']);
    const [skeletonActive, setSkeletonActive] = useState(true);

    const simulate = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 1500);
    };

    return (
        <>
            <PageHeader
                title="Componentes"
                description="Todos los componentes de antd con el tema activo: tamaños, variantes y estados."
            />

            <div className={styles.gallery}>
                <Section title="Botones" full>
                    {sizes.map((size) => (
                        <Flex key={size} gap={8} wrap align="center">
                            <Button type="primary" size={size}>
                                Primario
                            </Button>
                            <Button size={size}>Por defecto</Button>
                            <Button type="dashed" size={size}>
                                Discontinuo
                            </Button>
                            <Button type="text" size={size}>
                                Texto
                            </Button>
                            <Button type="link" size={size}>
                                Enlace
                            </Button>
                            <Button variant="filled" color="primary" size={size}>
                                Relleno
                            </Button>
                            <Button type="primary" danger size={size}>
                                Peligro
                            </Button>
                            <Button danger size={size}>
                                Peligro
                            </Button>
                            <Button type="primary" icon={<SearchOutlined />} size={size} aria-label="Buscar" />
                            <Button shape="circle" icon={<PlusOutlined />} size={size} aria-label="Agregar" />
                            <Button icon={<DownloadOutlined />} size={size}>
                                Descargar
                            </Button>
                        </Flex>
                    ))}
                    <Flex gap={8} wrap>
                        <Button type="primary" disabled>
                            Deshabilitado
                        </Button>
                        <Button disabled>Deshabilitado</Button>
                        <Button type="primary" loading>
                            Cargando
                        </Button>
                        <Button loading={loading} onClick={simulate}>
                            Clic para cargar
                        </Button>
                        <Button type="primary" block style={{ maxWidth: 240 }}>
                            Bloque
                        </Button>
                    </Flex>
                </Section>

                <Section title="Campos de texto">
                    {sizes.map((size) => (
                        <Input key={size} size={size} placeholder={`Tamaño ${size}`} prefix={<UserOutlined />} allowClear />
                    ))}
                    <Input placeholder="Error" status="error" />
                    <Input placeholder="Advertencia" status="warning" />
                    <Input placeholder="Deshabilitado" disabled />
                    <Input.Password placeholder="Contraseña" />
                    <Input.Search placeholder="Buscar" enterButton loading={loading} />
                    <Input.TextArea placeholder="Área de texto" rows={2} showCount maxLength={120} />
                </Section>

                <Section title="Variantes de campos">
                    <Input placeholder="outlined" variant="outlined" />
                    <Input placeholder="filled" variant="filled" />
                    <Input placeholder="borderless" variant="borderless" />
                    <Input placeholder="underlined" variant="underlined" />
                    <Space.Compact block>
                        <Input defaultValue="https://impulso.mx" aria-label="Dirección" />
                        <Button type="primary">Copiar</Button>
                    </Space.Compact>
                    <InputNumber prefix="$" style={{ width: '100%' }} defaultValue={1500} />
                    <InputNumber status="error" style={{ width: '100%' }} defaultValue={-3} />
                </Section>

                <Section title="Selectores">
                    {sizes.map((size) => (
                        <Select
                            key={size}
                            size={size}
                            placeholder={`Select ${size}`}
                            options={[
                                { value: 'a', label: 'Opción A' },
                                { value: 'b', label: 'Opción B' },
                                { value: 'c', label: 'Opción C', disabled: true },
                            ]}
                        />
                    ))}
                    <Select
                        mode="multiple"
                        defaultValue={['vip', 'decisor']}
                        options={['vip', 'decisor', 'tecnico', 'renovacion'].map((value) => ({ value, label: value }))}
                        aria-label="Etiquetas"
                    />
                    <Select status="error" placeholder="Con error" options={[]} />
                    <Select disabled placeholder="Deshabilitado" />
                    <Select loading placeholder="Cargando" />
                    <AutoComplete placeholder="Autocompletar" options={[{ value: 'Monterrey' }, { value: 'Mérida' }, { value: 'Medellín' }]} />
                    <Cascader
                        placeholder="Cascader"
                        options={[{ value: 'mx', label: 'México', children: [{ value: 'cdmx', label: 'CDMX' }, { value: 'gdl', label: 'Guadalajara' }] }]}
                    />
                    <TreeSelect placeholder="TreeSelect" treeData={treeSelectData} treeDefaultExpandAll />
                </Section>

                <Section title="Fechas y otros">
                    {sizes.map((size) => (
                        <DatePicker key={size} size={size} style={{ width: '100%' }} />
                    ))}
                    <DatePicker.RangePicker style={{ width: '100%' }} />
                    <TimePicker style={{ width: '100%' }} />
                    <DatePicker status="error" style={{ width: '100%' }} />
                    <DatePicker disabled style={{ width: '100%' }} />
                    <Flex gap={12} align="center" wrap>
                        <ColorPicker defaultValue="#16a34a" />
                        <Rate defaultValue={3} />
                    </Flex>
                </Section>

                <Section title="Selección">
                    <Flex gap={16} wrap>
                        <Checkbox defaultChecked>Marcado</Checkbox>
                        <Checkbox>Sin marcar</Checkbox>
                        <Checkbox indeterminate>Indeterminado</Checkbox>
                        <Checkbox disabled>Deshabilitado</Checkbox>
                        <Checkbox disabled defaultChecked>
                            Deshabilitado
                        </Checkbox>
                    </Flex>
                    <Radio.Group defaultValue="a" options={[{ value: 'a', label: 'Mensual' }, { value: 'b', label: 'Anual' }, { value: 'c', label: 'Otro', disabled: true }]} />
                    {sizes.map((size) => (
                        <Radio.Group key={size} size={size} defaultValue="b" optionType="button" options={['Día', 'Semana', 'Mes'].map((l, i) => ({ value: ['a', 'b', 'c'][i], label: l }))} />
                    ))}
                    <Radio.Group defaultValue="a" optionType="button" buttonStyle="solid" options={[{ value: 'a', label: 'Lista' }, { value: 'b', label: 'Tablero' }]} />
                    <Flex gap={16} align="center" wrap>
                        <Switch defaultChecked aria-label="Activo" />
                        <Switch aria-label="Inactivo" />
                        <Switch size="small" defaultChecked aria-label="Pequeño" />
                        <Switch loading defaultChecked aria-label="Cargando" />
                        <Switch disabled aria-label="Deshabilitado" />
                        <Switch checkedChildren="Sí" unCheckedChildren="No" defaultChecked />
                    </Flex>
                    <Slider defaultValue={40} aria-label="Valor" />
                    <Slider range defaultValue={[20, 70]} />
                    <Slider defaultValue={30} disabled />
                    {sizes.map((size) => (
                        <Segmented key={size} size={size} options={['Lista', 'Tablero', 'Calendario']} />
                    ))}
                    <Segmented options={['Activo', { label: 'Deshabilitado', value: 'd', disabled: true }]} />
                </Section>

                <Section title="Etiquetas, insignias y avatares">
                    <Flex gap={6} wrap>
                        <Tag>Por defecto</Tag>
                        <Tag color="success" icon={<CheckCircleOutlined />}>
                            Éxito
                        </Tag>
                        <Tag color="processing" icon={<SyncOutlined spin />}>
                            Procesando
                        </Tag>
                        <Tag color="warning" icon={<ClockCircleOutlined />}>
                            Pendiente
                        </Tag>
                        <Tag color="error" icon={<CloseCircleOutlined />}>
                            Error
                        </Tag>
                        <Tag closable>Removible</Tag>
                    </Flex>
                    <Flex gap={6} wrap>
                        {(['filled', 'solid', 'outlined'] as const).map((variant) => (
                            <Tag key={variant} variant={variant} color="green">
                                {variant}
                            </Tag>
                        ))}
                        {['magenta', 'volcano', 'gold', 'cyan', 'geekblue', 'purple'].map((color) => (
                            <Tag key={color} color={color}>
                                {color}
                            </Tag>
                        ))}
                        <Tag.CheckableTag checked>Seleccionable</Tag.CheckableTag>
                    </Flex>
                    <Flex gap={20} align="center" wrap>
                        <Badge count={5}>
                            <Avatar shape="square" icon={<UserOutlined />} />
                        </Badge>
                        <Badge dot>
                            <Avatar icon={<UserOutlined />} />
                        </Badge>
                        <Badge count={120} overflowCount={99}>
                            <Avatar>MR</Avatar>
                        </Badge>
                        <Badge status="success" text="En línea" />
                        <Badge status="processing" text="Sincronizando" />
                        <Badge status="error" text="Fallo" />
                    </Flex>
                    <Flex gap={12} align="center" wrap>
                        <Avatar size="small">S</Avatar>
                        <Avatar>M</Avatar>
                        <Avatar size="large">L</Avatar>
                        <Avatar.Group max={{ count: 3 }}>
                            {['AG', 'LR', 'RT', 'MV', 'DH'].map((name) => (
                                <Avatar key={name}>{name}</Avatar>
                            ))}
                        </Avatar.Group>
                    </Flex>
                </Section>

                <Section title="Alertas">
                    <Alert type="success" title="Contacto guardado correctamente." showIcon />
                    <Alert type="info" title="Hay 3 tareas para hoy." showIcon />
                    <Alert type="warning" title="La propuesta vence mañana." showIcon closable />
                    <Alert type="error" title="No se pudo sincronizar" description="Revisa tu conexión e inténtalo de nuevo." showIcon />
                    <Alert type="info" variant="outlined" title="Variante outlined" showIcon />
                </Section>

                <Section title="Mensajes, notificaciones y modales">
                    <Flex gap={8} wrap>
                        <Button onClick={() => message.success('Cambios guardados')}>Mensaje éxito</Button>
                        <Button onClick={() => message.error('Algo salió mal')}>Mensaje error</Button>
                        <Button onClick={() => message.loading('Procesando…', 1.5)}>Mensaje cargando</Button>
                    </Flex>
                    <Flex gap={8} wrap>
                        {(['success', 'info', 'warning', 'error'] as const).map((type) => (
                            <Button
                                key={type}
                                onClick={() =>
                                    notification[type]({
                                        title: 'Notificación',
                                        description: 'Laura Méndez te asignó la oportunidad «Plan Empresarial».',
                                    })
                                }
                            >
                                {type}
                            </Button>
                        ))}
                    </Flex>
                    <Flex gap={8} wrap>
                        <Button
                            onClick={() =>
                                modal.confirm({ title: '¿Archivar oportunidad?', content: 'Podrás recuperarla desde Archivadas.', okText: 'Archivar', cancelText: 'Cancelar' })
                            }
                        >
                            Confirmar
                        </Button>
                        <Button onClick={() => modal.info({ title: 'Información', content: 'Tu plan se renueva el 1 de enero.' })}>Info</Button>
                        <Button danger onClick={() => modal.error({ title: 'Error', content: 'No tienes permisos para esta acción.' })}>
                            Error
                        </Button>
                    </Flex>
                </Section>

                <Section title="Superposiciones">
                    <Flex gap={8} wrap>
                        <Tooltip title="Texto de ayuda">
                            <Button>Tooltip</Button>
                        </Tooltip>
                        <Popover title="Resumen rápido" content="3 oportunidades abiertas por $240,000.">
                            <Button>Popover</Button>
                        </Popover>
                        <Popconfirm title="¿Eliminar registro?" okText="Sí" cancelText="No">
                            <Button danger>Popconfirm</Button>
                        </Popconfirm>
                        <Dropdown
                            menu={{
                                items: [
                                    { key: '1', label: 'Editar', icon: <EditOutlined /> },
                                    { key: '2', label: 'Ajustes', icon: <SettingOutlined /> },
                                    { key: '3', label: 'Deshabilitado', disabled: true },
                                    { type: 'divider' },
                                    { key: '4', label: 'Eliminar', danger: true },
                                ],
                            }}
                        >
                            <Button>
                                Dropdown <DownOutlined />
                            </Button>
                        </Dropdown>
                    </Flex>
                    <Breadcrumb items={[{ title: 'Inicio', href: '#' }, { title: 'Contactos', href: '#' }, { title: 'Ana García' }]} />
                    <Pagination defaultCurrent={3} total={120} showSizeChanger={false} />
                    <Pagination size="small" defaultCurrent={2} total={60} />
                    <Pagination simple defaultCurrent={2} total={60} />
                </Section>

                <Section title="Pasos">
                    <Steps
                        current={1}
                        items={[
                            { title: 'Contacto', content: 'Datos básicos' },
                            { title: 'Propuesta', content: 'En revisión' },
                            { title: 'Cierre' },
                        ]}
                    />
                    <Steps size="small" current={2} status="error" items={[{ title: 'Enviado' }, { title: 'Revisado' }, { title: 'Rechazado' }]} />
                    <Steps
                        orientation="vertical"
                        size="small"
                        current={1}
                        items={[
                            { title: 'Llamada inicial', content: 'Completado' },
                            { title: 'Demo', content: 'En curso', icon: <LoadingOutlined /> },
                            { title: 'Contrato', content: 'Pendiente' },
                        ]}
                    />
                </Section>

                <Section title="Acordeón y pestañas">
                    <Collapse
                        defaultActiveKey={['1']}
                        items={[
                            { key: '1', label: '¿Cómo importo contactos?', children: 'Desde Contactos → Importar, con un archivo CSV.' },
                            { key: '2', label: '¿Puedo asignar varios responsables?', children: 'Sí, desde las acciones en lote.' },
                            { key: '3', label: 'Deshabilitado', children: '—', collapsible: 'disabled' },
                        ]}
                    />
                    <Collapse ghost size="small" items={[{ key: '1', label: 'Acordeón ghost', children: 'Sin bordes.' }]} />
                    <Tabs
                        items={[
                            { key: '1', label: 'General', children: 'Contenido general' },
                            { key: '2', label: 'Actividad', children: 'Historial' },
                            { key: '3', label: 'Deshabilitada', disabled: true },
                        ]}
                    />
                    <Tabs
                        type="card"
                        size="small"
                        items={[
                            { key: '1', label: 'Tarjeta 1', children: 'Pestañas tipo tarjeta' },
                            { key: '2', label: 'Tarjeta 2', children: '…' },
                        ]}
                    />
                </Section>

                <Section title="Árbol y transferencia">
                    <Tree checkable defaultExpandAll treeData={treeData} defaultCheckedKeys={['mty']} defaultSelectedKeys={['cdmx']} />
                    <Transfer
                        dataSource={transferData}
                        targetKeys={targetKeys}
                        onChange={setTargetKeys}
                        render={(item) => item.title}
                        titles={['Disponibles', 'Asignados']}
                    />
                </Section>

                <Section title="Progreso y carga">
                    <Progress percent={30} />
                    <Progress percent={70} status="active" />
                    <Progress percent={100} />
                    <Progress percent={50} status="exception" />
                    <Progress percent={45} size="small" />
                    <Flex gap={16} wrap align="center">
                        <Progress type="circle" percent={75} size={72} />
                        <Progress type="circle" percent={100} size={72} />
                        <Progress type="dashboard" percent={60} size={72} />
                        <Spin size="small" />
                        <Spin />
                        <Spin size="large" />
                    </Flex>
                    <Spin spinning description="Cargando datos…">
                        <Alert type="info" title="Contenido mientras carga" description="El Spin envuelve este bloque." />
                    </Spin>
                </Section>

                <Section title="Skeleton, vacío y resultado">
                    <Flex gap={8} align="center">
                        <Switch checked={skeletonActive} onChange={setSkeletonActive} aria-label="Animar skeleton" />
                        <Typography.Text type="secondary">Animado</Typography.Text>
                    </Flex>
                    <Skeleton avatar active={skeletonActive} paragraph={{ rows: 3 }} />
                    <Flex gap={8} wrap>
                        <Skeleton.Button active={skeletonActive} />
                        <Skeleton.Input active={skeletonActive} />
                        <Skeleton.Avatar active={skeletonActive} />
                    </Flex>
                    <Divider />
                    <Empty description="Aún no hay contactos" >
                        <Button type="primary" icon={<PlusOutlined />}>
                            Crear contacto
                        </Button>
                    </Empty>
                    <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
                    <Result status="success" title="¡Pago registrado!" subTitle="Folio 2026-00318" extra={<Button type="primary">Ver recibo</Button>} />
                    <Result icon={<SmileOutlined />} title="Todo listo" />
                </Section>

                <Section title="Tabla en tres tamaños" full>
                    {sizes.map((size) => (
                        <div key={size}>
                            <Label>size=&quot;{size}&quot;</Label>
                            <Table size={size} columns={tableColumns} dataSource={tableData} pagination={false} rowSelection={{}} scroll={{ x: 'max-content' }} />
                        </div>
                    ))}
                    <Table columns={tableColumns} dataSource={[]} pagination={false} />
                    <Table columns={tableColumns} dataSource={tableData} loading pagination={false} bordered />
                </Section>

                <Section title="Descripciones y línea de tiempo">
                    <Descriptions
                        bordered
                        size="small"
                        column={1}
                        items={[
                            { key: '1', label: 'Cliente', children: 'Grupo Altamira' },
                            { key: '2', label: 'Plan', children: <Tag color="purple">Empresarial</Tag> },
                            { key: '3', label: 'Renovación', children: '1 de enero de 2027' },
                        ]}
                    />
                    <Timeline
                        items={[
                            { content: 'Cuenta creada', color: 'green' },
                            { content: 'Demo realizada', color: 'green' },
                            { content: 'Propuesta enviada', color: 'gray' },
                            { content: 'Esperando firma', icon: <ClockCircleOutlined />, color: 'red' },
                        ]}
                    />
                </Section>

                <Section title="Tipografía, divisores y carga de archivos">
                    <Typography.Title level={1}>Título 1</Typography.Title>
                    <Typography.Title level={3}>Título 3</Typography.Title>
                    <Typography.Title level={5}>Título 5</Typography.Title>
                    <Typography.Paragraph>
                        Párrafo con <Typography.Text strong>negritas</Typography.Text>, <Typography.Text code>código</Typography.Text>,{' '}
                        <Typography.Text mark>resaltado</Typography.Text>, <Typography.Text keyboard>Ctrl</Typography.Text> y{' '}
                        <Typography.Link href="#">un enlace</Typography.Link>.
                    </Typography.Paragraph>
                    <Flex gap={12} wrap>
                        <Typography.Text type="secondary">Secundario</Typography.Text>
                        <Typography.Text type="success">Éxito</Typography.Text>
                        <Typography.Text type="warning">Advertencia</Typography.Text>
                        <Typography.Text type="danger">Peligro</Typography.Text>
                        <Typography.Text disabled>Deshabilitado</Typography.Text>
                    </Flex>
                    <Divider titlePlacement="start">Divisor con texto</Divider>
                    <Upload
                        defaultFileList={[
                            { uid: '1', name: 'propuesta.pdf', status: 'done' },
                            { uid: '2', name: 'contrato.docx', status: 'uploading', percent: 45 },
                            { uid: '3', name: 'logo.png', status: 'error' },
                        ]}
                        beforeUpload={() => false}
                    >
                        <Button icon={<UploadOutlined />}>Subir archivo</Button>
                    </Upload>
                    <Button icon={<HeartOutlined />} type="text">
                        Botón de texto (sin ripple)
                    </Button>
                </Section>
            </div>
        </>
    );
}
