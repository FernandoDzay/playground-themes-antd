import { useMemo, useState } from 'react';
import type { Key } from 'react';
import { useNavigate } from 'react-router';
import {
    App,
    Avatar,
    Button,
    Card,
    Descriptions,
    Drawer,
    Dropdown,
    Flex,
    Input,
    Popconfirm,
    Select,
    Space,
    Table,
    Tag,
    Typography,
} from 'antd';
import type { MenuProps, TableColumnsType } from 'antd';
import {
    DeleteOutlined,
    DownloadOutlined,
    EditOutlined,
    EyeOutlined,
    MailOutlined,
    MoreOutlined,
    PhoneOutlined,
    PlusOutlined,
    ReloadOutlined,
    UserSwitchOutlined,
} from '@ant-design/icons';
import { PageHeader } from '../components/PageHeader';
import { owners, statusMeta } from '../data/catalog';
import { formatDate, formatMoney, fromNow, initials } from '../data/format';
import { crm, useCrm } from '../data/store';
import type { Contact, ContactStatus } from '../data/types';
import styles from '../demo.module.css';

const statusOptions = (Object.keys(statusMeta) as ContactStatus[]).map((value) => ({ value, label: statusMeta[value].label }));
const ownerOptions = owners.map((owner) => ({ value: owner, label: owner }));

export function ContactsPage() {
    const navigate = useNavigate();
    const { modal, message } = App.useApp();
    const contacts = useCrm((s) => s.contacts);

    const [search, setSearch] = useState('');
    const [statuses, setStatuses] = useState<ContactStatus[]>([]);
    const [owner, setOwner] = useState<string>();
    const [selectedKeys, setSelectedKeys] = useState<Key[]>([]);
    const [preview, setPreview] = useState<Contact | null>(null);

    const filtered = useMemo(() => {
        const query = search.trim().toLowerCase();
        return contacts.filter(
            (c) =>
                (!query || [c.name, c.email, c.company].some((field) => field.toLowerCase().includes(query))) &&
                (!statuses.length || statuses.includes(c.status)) &&
                (!owner || c.owner === owner),
        );
    }, [contacts, search, statuses, owner]);

    const hasFilters = Boolean(search || statuses.length || owner);

    const confirmDelete = (contact: Contact) => {
        modal.confirm({
            title: `¿Eliminar a ${contact.name}?`,
            content: 'Se borrarán también sus notas y actividades. Esta acción no se puede deshacer.',
            okText: 'Eliminar',
            okButtonProps: { danger: true },
            cancelText: 'Cancelar',
            onOk: () => {
                crm.removeContacts([contact.id]);
                setSelectedKeys((keys) => keys.filter((key) => key !== contact.id));
                if (preview?.id === contact.id) setPreview(null);
                message.success('Contacto eliminado');
            },
        });
    };

    const rowActions = (contact: Contact): MenuProps['items'] => [
        { key: 'ver', label: 'Ver detalle', icon: <EyeOutlined />, onClick: () => navigate(`/contactos/${contact.id}`) },
        { key: 'rapida', label: 'Vista rápida', icon: <EyeOutlined />, onClick: () => setPreview(contact) },
        { key: 'editar', label: 'Editar', icon: <EditOutlined />, onClick: () => message.info('Edición de ejemplo') },
        { type: 'divider' },
        { key: 'eliminar', label: 'Eliminar', icon: <DeleteOutlined />, danger: true, onClick: () => confirmDelete(contact) },
    ];

    const columns: TableColumnsType<Contact> = [
        {
            title: 'Contacto',
            dataIndex: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
            render: (_, contact) => (
                <Flex gap={10} align="center">
                    <Avatar>{initials(contact.name)}</Avatar>
                    <div style={{ minWidth: 0 }}>
                        <Typography.Link onClick={() => setPreview(contact)}>{contact.name}</Typography.Link>
                        <br />
                        <Typography.Text type="secondary">{contact.email}</Typography.Text>
                    </div>
                </Flex>
            ),
        },
        {
            title: 'Empresa',
            dataIndex: 'company',
            sorter: (a, b) => a.company.localeCompare(b.company),
            responsive: ['md'],
            render: (_, contact) => (
                <>
                    {contact.company}
                    <br />
                    <Typography.Text type="secondary">{contact.position}</Typography.Text>
                </>
            ),
        },
        {
            title: 'Estado',
            dataIndex: 'status',
            render: (status: ContactStatus) => <Tag color={statusMeta[status].color}>{statusMeta[status].label}</Tag>,
        },
        { title: 'Responsable', dataIndex: 'owner', responsive: ['xxl'] },
        {
            title: 'Valor potencial',
            dataIndex: 'value',
            align: 'right',
            sorter: (a, b) => a.value - b.value,
            responsive: ['sm'],
            render: (value: number) => formatMoney(value),
        },
        {
            title: 'Último contacto',
            dataIndex: 'lastContact',
            defaultSortOrder: 'descend',
            sorter: (a, b) => a.lastContact.localeCompare(b.lastContact),
            responsive: ['xl'],
            render: (iso: string) => fromNow(iso),
        },
        {
            title: <span className={styles.srOnly}>Acciones</span>,
            key: 'acciones',
            width: 56,
            align: 'center',
            render: (_, contact) => (
                <Dropdown menu={{ items: rowActions(contact) }} trigger={['click']} placement="bottomRight">
                    <Button type="text" icon={<MoreOutlined />} aria-label={`Acciones para ${contact.name}`} />
                </Dropdown>
            ),
        },
    ];

    const bulkStatus: MenuProps['items'] = statusOptions.map((option) => ({
        key: option.value,
        label: option.label,
        onClick: () => {
            crm.updateContacts(selectedKeys as string[], { status: option.value });
            message.success(`${selectedKeys.length} contactos marcados como ${option.label.toLowerCase()}`);
        },
    }));

    const bulkOwner: MenuProps['items'] = owners.map((name) => ({
        key: name,
        label: name,
        onClick: () => {
            crm.updateContacts(selectedKeys as string[], { owner: name });
            message.success(`${selectedKeys.length} contactos asignados a ${name}`);
        },
    }));

    return (
        <>
            <PageHeader
                title="Contactos"
                description={`${contacts.length} personas en tu cartera`}
                extra={
                    <>
                        <Button icon={<DownloadOutlined />} onClick={() => message.success('Exportación iniciada')}>
                            Exportar
                        </Button>
                        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/contactos/nuevo')}>
                            Nuevo contacto
                        </Button>
                    </>
                }
            />

            <Card>
                <Flex gap={12} wrap justify="space-between" align="center" style={{ marginBottom: 16 }}>
                    <Flex gap={8} wrap style={{ flex: 1 }}>
                        <Input.Search
                            placeholder="Buscar por nombre, correo o empresa"
                            allowClear
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            style={{ width: 300, maxWidth: '100%' }}
                            aria-label="Buscar contactos"
                        />
                        <Select
                            mode="multiple"
                            placeholder="Estado"
                            options={statusOptions}
                            value={statuses}
                            onChange={setStatuses}
                            allowClear
                            maxTagCount="responsive"
                            style={{ minWidth: 180 }}
                            aria-label="Filtrar por estado"
                        />
                        <Select
                            placeholder="Responsable"
                            options={ownerOptions}
                            value={owner}
                            onChange={setOwner}
                            allowClear
                            style={{ minWidth: 180 }}
                            aria-label="Filtrar por responsable"
                        />
                        {hasFilters && (
                            <Button
                                type="text"
                                icon={<ReloadOutlined />}
                                onClick={() => {
                                    setSearch('');
                                    setStatuses([]);
                                    setOwner(undefined);
                                }}
                            >
                                Limpiar
                            </Button>
                        )}
                    </Flex>
                </Flex>

                {selectedKeys.length > 0 && (
                    <Flex gap={8} wrap align="center" style={{ marginBottom: 16 }}>
                        <Typography.Text strong>{selectedKeys.length} seleccionados</Typography.Text>
                        <Dropdown menu={{ items: bulkStatus }} trigger={['click']}>
                            <Button size="small">Cambiar estado</Button>
                        </Dropdown>
                        <Dropdown menu={{ items: bulkOwner }} trigger={['click']}>
                            <Button size="small" icon={<UserSwitchOutlined />}>
                                Asignar
                            </Button>
                        </Dropdown>
                        <Button size="small" icon={<MailOutlined />} onClick={() => message.success('Correo masivo en cola')}>
                            Enviar correo
                        </Button>
                        <Popconfirm
                            title="Eliminar contactos"
                            description={`¿Eliminar ${selectedKeys.length} contactos seleccionados?`}
                            okText="Eliminar"
                            cancelText="Cancelar"
                            okButtonProps={{ danger: true }}
                            onConfirm={() => {
                                crm.removeContacts(selectedKeys as string[]);
                                message.success(`${selectedKeys.length} contactos eliminados`);
                                setSelectedKeys([]);
                            }}
                        >
                            <Button size="small" danger icon={<DeleteOutlined />}>
                                Eliminar
                            </Button>
                        </Popconfirm>
                        <Button size="small" type="link" onClick={() => setSelectedKeys([])}>
                            Deseleccionar
                        </Button>
                    </Flex>
                )}

                <Table<Contact>
                    rowKey="id"
                    columns={columns}
                    dataSource={filtered}
                    rowSelection={{ selectedRowKeys: selectedKeys, onChange: setSelectedKeys }}
                    pagination={{
                        defaultPageSize: 10,
                        showSizeChanger: true,
                        pageSizeOptions: [10, 20, 50],
                        showTotal: (total, [from, to]) => `${from}–${to} de ${total}`,
                    }}
                    scroll={{ x: 'max-content' }}
                />
            </Card>

            <Drawer
                open={Boolean(preview)}
                onClose={() => setPreview(null)}
                title="Vista rápida"
                size={420}
                extra={
                    preview && (
                        <Button type="primary" size="small" onClick={() => navigate(`/contactos/${preview.id}`)}>
                            Abrir ficha
                        </Button>
                    )
                }
            >
                {preview && (
                    <Flex vertical gap={20}>
                        <Flex gap={14} align="center">
                            <Avatar size={56}>{initials(preview.name)}</Avatar>
                            <div>
                                <Typography.Title level={4}>{preview.name}</Typography.Title>
                                <Typography.Text type="secondary">
                                    {preview.position} · {preview.company}
                                </Typography.Text>
                            </div>
                        </Flex>
                        <Space wrap>
                            <Tag color={statusMeta[preview.status].color}>{statusMeta[preview.status].label}</Tag>
                            {preview.tags.map((tag) => (
                                <Tag key={tag}>{tag}</Tag>
                            ))}
                        </Space>
                        <Flex gap={8}>
                            <Button icon={<PhoneOutlined />} href={`tel:${preview.phone.replace(/\s/g, '')}`}>
                                Llamar
                            </Button>
                            <Button icon={<MailOutlined />} href={`mailto:${preview.email}`}>
                                Correo
                            </Button>
                            <Button danger icon={<DeleteOutlined />} onClick={() => confirmDelete(preview)}>
                                Eliminar
                            </Button>
                        </Flex>
                        <Descriptions
                            column={1}
                            size="small"
                            items={[
                                { key: 'email', label: 'Correo', children: preview.email },
                                { key: 'phone', label: 'Teléfono', children: preview.phone },
                                { key: 'city', label: 'Ubicación', children: `${preview.city}, ${preview.country}` },
                                { key: 'owner', label: 'Responsable', children: preview.owner },
                                { key: 'value', label: 'Valor potencial', children: formatMoney(preview.value) },
                                { key: 'source', label: 'Origen', children: preview.source },
                                { key: 'created', label: 'Alta', children: formatDate(preview.createdAt) },
                            ]}
                        />
                    </Flex>
                )}
            </Drawer>
        </>
    );
}
