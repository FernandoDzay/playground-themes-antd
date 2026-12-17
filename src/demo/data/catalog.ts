import type { ActivityType, ContactStatus, DealStage, Priority } from './types';

export const owners = ['Mariana López', 'Diego Hernández', 'Sofía Ramírez', 'Andrés Castillo', 'Valeria Gómez'] as const;

export const statusMeta: Record<ContactStatus, { label: string; color: string }> = {
    lead: { label: 'Lead', color: 'cyan' },
    prospecto: { label: 'Prospecto', color: 'gold' },
    cliente: { label: 'Cliente', color: 'green' },
    inactivo: { label: 'Inactivo', color: 'default' },
};

export const stageMeta: Record<DealStage, { label: string; probability: number }> = {
    prospeccion: { label: 'Prospección', probability: 10 },
    calificacion: { label: 'Calificación', probability: 30 },
    propuesta: { label: 'Propuesta', probability: 55 },
    negociacion: { label: 'Negociación', probability: 75 },
    ganada: { label: 'Cerrada ganada', probability: 100 },
};

export const stages = Object.keys(stageMeta) as DealStage[];

// Variables de antd: Timeline toma los nombres como colores CSS literales, ajenos al tema.
export const activityMeta: Record<ActivityType, { label: string; color: string }> = {
    llamada: { label: 'Llamada', color: 'var(--ant-green-7)' },
    correo: { label: 'Correo', color: 'var(--ant-cyan-7)' },
    reunion: { label: 'Reunión', color: 'var(--ant-purple-7)' },
    nota: { label: 'Nota', color: 'var(--ant-color-text-tertiary)' },
    tarea: { label: 'Tarea', color: 'var(--ant-orange-7)' },
};

export const priorityMeta: Record<Priority, { label: string; color: string }> = {
    alta: { label: 'Alta', color: 'red' },
    media: { label: 'Media', color: 'orange' },
    baja: { label: 'Baja', color: 'default' },
};

export const sources = ['Sitio web', 'Referido', 'Evento', 'LinkedIn', 'Llamada en frío', 'Campaña de correo'];

export const industries = [
    'Tecnología',
    'Manufactura',
    'Salud',
    'Educación',
    'Logística',
    'Comercio minorista',
    'Servicios financieros',
    'Hotelería',
    'Construcción',
    'Agroindustria',
];

export const tagOptions = ['VIP', 'Renovación', 'Decisor', 'Técnico', 'Seguimiento', 'Nuevo', 'Evento 2026', 'Partner'];

export const companies = [
    'Grupo Altamira',
    'Logística del Pacífico',
    'Constructora Robles Hermanos',
    'Café Montaña Azul',
    'Clínica Bosques del Sur',
    'Textiles Monte Albán',
    'Agroindustrias del Bajío',
    'Inmobiliaria Cumbres Altas',
    'Software Quetzal',
    'Farmacias La Alameda',
    'Transportes Sierra Norte',
    'Hotel Mar de Cortés',
    'Despacho Ortega & Asociados',
    'Panificadora La Espiga',
    'Energía Solar del Desierto',
    'Distribuidora Ríos',
    'Instituto Valle Central',
    'Muebles Artesanales Tonalá',
    'Laboratorios Nueva Vida',
    'Seguros Horizonte Claro',
    'Viñedos Valle Escondido',
    'Consultora Prisma',
    'Ferretería El Tornillo',
    'Academia Lumen',
];

export const cities: { city: string; country: string; prefix: string }[] = [
    { city: 'Ciudad de México', country: 'México', prefix: '+52 55' },
    { city: 'Guadalajara', country: 'México', prefix: '+52 33' },
    { city: 'Monterrey', country: 'México', prefix: '+52 81' },
    { city: 'Puebla', country: 'México', prefix: '+52 222' },
    { city: 'Querétaro', country: 'México', prefix: '+52 442' },
    { city: 'Mérida', country: 'México', prefix: '+52 999' },
    { city: 'Bogotá', country: 'Colombia', prefix: '+57 601' },
    { city: 'Medellín', country: 'Colombia', prefix: '+57 604' },
    { city: 'Lima', country: 'Perú', prefix: '+51 1' },
    { city: 'Santiago', country: 'Chile', prefix: '+56 2' },
    { city: 'Buenos Aires', country: 'Argentina', prefix: '+54 11' },
    { city: 'Madrid', country: 'España', prefix: '+34 91' },
];

export const firstNames = [
    'Alejandro', 'Ana', 'Carlos', 'Lucía', 'Fernando', 'Gabriela', 'Javier', 'Isabel', 'Ricardo', 'Paola',
    'Miguel', 'Daniela', 'Jorge', 'Camila', 'Luis', 'Fernanda', 'Roberto', 'Natalia', 'Eduardo', 'Mónica',
    'Héctor', 'Regina', 'Arturo', 'Ximena', 'Raúl', 'Patricia', 'Emilio', 'Carolina', 'Óscar', 'Renata',
    'Tomás', 'Elena', 'Sebastián', 'Adriana', 'Pablo', 'Verónica', 'Martín', 'Julieta', 'Iván', 'Claudia',
];

export const lastNames = [
    'García', 'Martínez', 'Rodríguez', 'López', 'Hernández', 'González', 'Pérez', 'Sánchez', 'Ramírez', 'Torres',
    'Flores', 'Rivera', 'Gómez', 'Díaz', 'Cruz', 'Morales', 'Reyes', 'Gutiérrez', 'Ortiz', 'Chávez',
    'Ramos', 'Vargas', 'Castillo', 'Jiménez', 'Moreno', 'Romero', 'Herrera', 'Medina', 'Aguilar', 'Navarro',
    'Vega', 'Mendoza', 'Ríos', 'Salazar', 'Fuentes', 'Ibarra', 'Delgado', 'Cortés', 'Peña', 'Campos',
];

export const positions = [
    'Director General',
    'Directora de Compras',
    'Gerente de Operaciones',
    'Coordinadora de TI',
    'Jefe de Mantenimiento',
    'Gerente Comercial',
    'Directora Financiera',
    'Analista de Compras',
    'Gerente de Marketing',
    'Socio fundador',
    'Responsable de Logística',
    'Directora de Recursos Humanos',
];

export const priorities: Priority[] = ['alta', 'media', 'baja'];
