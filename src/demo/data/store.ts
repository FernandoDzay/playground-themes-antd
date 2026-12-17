import { useSyncExternalStore } from 'react';
import { seedActivities, seedContacts, seedDeals, seedTasks } from './seed';
import type { Activity, Contact, Deal, Task } from './types';

/** Almacén mínimo en memoria para que la demo se sienta real (crear, editar y borrar). */
interface State {
    contacts: Contact[];
    deals: Deal[];
    activities: Activity[];
    tasks: Task[];
}

let state: State = { contacts: seedContacts, deals: seedDeals, activities: seedActivities, tasks: seedTasks };
const listeners = new Set<() => void>();

function setState(update: (current: State) => Partial<State>) {
    state = { ...state, ...update(state) };
    listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function useCrm<T>(selector: (state: State) => T): T {
    return useSyncExternalStore(subscribe, () => selector(state));
}

export const crm = {
    addContact(contact: Contact) {
        setState((s) => ({ contacts: [contact, ...s.contacts] }));
    },
    updateContacts(ids: string[], patch: Partial<Contact>) {
        const set = new Set(ids);
        setState((s) => ({ contacts: s.contacts.map((c) => (set.has(c.id) ? { ...c, ...patch } : c)) }));
    },
    removeContacts(ids: string[]) {
        const set = new Set(ids);
        setState((s) => ({ contacts: s.contacts.filter((c) => !set.has(c.id)) }));
    },
    addDeal(deal: Deal) {
        setState((s) => ({ deals: [deal, ...s.deals] }));
    },
    updateDeal(id: string, patch: Partial<Deal>) {
        setState((s) => ({ deals: s.deals.map((d) => (d.id === id ? { ...d, ...patch } : d)) }));
    },
    toggleTask(id: string) {
        setState((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) }));
    },
};
