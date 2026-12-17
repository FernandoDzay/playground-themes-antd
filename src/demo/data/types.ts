export type ContactStatus = 'lead' | 'prospecto' | 'cliente' | 'inactivo';
export type DealStage = 'prospeccion' | 'calificacion' | 'propuesta' | 'negociacion' | 'ganada';
export type ActivityType = 'llamada' | 'correo' | 'reunion' | 'nota' | 'tarea';
export type Priority = 'alta' | 'media' | 'baja';

export interface Contact {
    id: string;
    firstName: string;
    lastName: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    position: string;
    industry: string;
    status: ContactStatus;
    owner: string;
    city: string;
    country: string;
    source: string;
    tags: string[];
    value: number;
    createdAt: string;
    lastContact: string;
    notes: string;
}

export interface Deal {
    id: string;
    title: string;
    contactId: string;
    company: string;
    value: number;
    stage: DealStage;
    probability: number;
    closeDate: string;
    owner: string;
}

export interface Activity {
    id: string;
    type: ActivityType;
    contactId: string;
    title: string;
    description: string;
    date: string;
    owner: string;
}

export interface Task {
    id: string;
    title: string;
    due: string;
    priority: Priority;
    done: boolean;
    contactId: string;
}
