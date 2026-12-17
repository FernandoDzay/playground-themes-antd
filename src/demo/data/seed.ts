import './format';
import dayjs from 'dayjs';
import {
    cities,
    companies,
    firstNames,
    industries,
    lastNames,
    owners,
    positions,
    priorities,
    sources,
    stageMeta,
    stages,
    tagOptions,
} from './catalog';
import { createRandom } from './random';
import type { Activity, ActivityType, Contact, ContactStatus, Deal, Task } from './types';

const random = createRandom(2026);
const today = dayjs().startOf('day');

const strip = (text: string) =>
    text
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '');

const companyDomain = (company: string) => `${strip(company).slice(0, 18)}.com`;

const statusWeights: ContactStatus[] = ['lead', 'lead', 'prospecto', 'prospecto', 'cliente', 'cliente', 'cliente', 'inactivo'];

function createContact(index: number): Contact {
    const firstName = random.pick(firstNames);
    const lastName = `${random.pick(lastNames)} ${random.pick(lastNames)}`;
    const company = random.pick(companies);
    const place = random.pick(cities);
    const createdAt = today.subtract(random.int(5, 720), 'day');
    const lastContact = dayjs.min(today, createdAt.add(random.int(0, 300), 'day')) ?? today;
    const phone = `${place.prefix} ${random.int(1000, 9999)} ${random.int(1000, 9999)}`;
    return {
        id: `c-${String(index + 1).padStart(4, '0')}`,
        firstName,
        lastName,
        name: `${firstName} ${lastName}`,
        email: `${strip(firstName)}.${strip(lastName.split(' ')[0])}@${companyDomain(company)}`,
        phone,
        company,
        position: random.pick(positions),
        industry: random.pick(industries),
        status: random.pick(statusWeights),
        owner: random.pick(owners),
        city: place.city,
        country: place.country,
        source: random.pick(sources),
        tags: random.some(tagOptions, 3),
        value: random.int(8, 480) * 2500,
        createdAt: createdAt.toISOString(),
        lastContact: lastContact.toISOString(),
        notes: 'Interesado en ampliar el contrato el próximo trimestre. Prefiere comunicación por correo por las mañanas.',
    };
}

export const seedContacts: Contact[] = Array.from({ length: 148 }, (_, index) => createContact(index));

const dealNames = [
    'Licencias anuales',
    'Implementación CRM',
    'Renovación de soporte',
    'Capacitación del equipo',
    'Integración con ERP',
    'Plan Empresarial',
    'Consultoría de procesos',
    'Ampliación de usuarios',
    'Migración a la nube',
    'Paquete de analítica',
];

export const seedDeals: Deal[] = Array.from({ length: 34 }, (_, index) => {
    const contact = seedContacts[random.int(0, seedContacts.length - 1)];
    const stage = random.pick(stages);
    return {
        id: `d-${String(index + 1).padStart(3, '0')}`,
        title: `${random.pick(dealNames)} · ${contact.company}`,
        contactId: contact.id,
        company: contact.company,
        value: random.int(6, 160) * 5000,
        stage,
        probability: stageMeta[stage].probability,
        closeDate: today.add(random.int(-10, 90), 'day').toISOString(),
        owner: contact.owner,
    };
});

const activityTemplates: Record<ActivityType, { title: string; description: string }[]> = {
    llamada: [
        { title: 'Llamada de descubrimiento', description: 'Revisamos necesidades actuales y presupuesto aproximado.' },
        { title: 'Seguimiento telefónico', description: 'Confirmó que la propuesta está en revisión con finanzas.' },
    ],
    correo: [
        { title: 'Envío de propuesta', description: 'Se envió la propuesta comercial con tres opciones de plan.' },
        { title: 'Respuesta a dudas técnicas', description: 'Se compartió la documentación de integración.' },
    ],
    reunion: [
        { title: 'Demostración del producto', description: 'Asistieron cuatro personas del área de operaciones.' },
        { title: 'Reunión de negociación', description: 'Solicitan 10 % de descuento por pago anual.' },
    ],
    nota: [
        { title: 'Nota interna', description: 'El decisor final es la dirección financiera.' },
        { title: 'Cambio de contacto', description: 'Nuevo responsable de compras a partir del próximo mes.' },
    ],
    tarea: [
        { title: 'Tarea completada', description: 'Se actualizó la información fiscal del cliente.' },
        { title: 'Contrato firmado', description: 'Se recibió el contrato firmado y se notificó a implementación.' },
    ],
};

const activityTypes = Object.keys(activityTemplates) as ActivityType[];

export const seedActivities: Activity[] = Array.from({ length: 220 }, (_, index) => {
    const contact = seedContacts[index % seedContacts.length];
    const type = random.pick(activityTypes);
    const template = random.pick(activityTemplates[type]);
    return {
        id: `a-${index + 1}`,
        type,
        contactId: contact.id,
        title: template.title,
        description: template.description,
        date: today
            .subtract(random.int(0, 60), 'day')
            .add(random.int(8, 18), 'hour')
            .add(random.int(0, 59), 'minute')
            .toISOString(),
        owner: contact.owner,
    };
}).sort((a, b) => b.date.localeCompare(a.date));

const taskTitles = [
    'Llamar para confirmar la demo',
    'Enviar contrato revisado',
    'Preparar propuesta económica',
    'Agendar reunión con dirección',
    'Actualizar datos de facturación',
    'Dar seguimiento a la cotización',
    'Revisar requisitos técnicos',
    'Enviar caso de éxito del sector',
];

export const seedTasks: Task[] = Array.from({ length: 8 }, (_, index) => ({
    id: `t-${index + 1}`,
    title: taskTitles[index],
    due: today.add(random.int(0, 9), 'day').add(random.int(9, 17), 'hour').toISOString(),
    priority: random.pick(priorities),
    done: index === 2,
    contactId: seedContacts[random.int(0, seedContacts.length - 1)].id,
})).sort((a, b) => a.due.localeCompare(b.due));
