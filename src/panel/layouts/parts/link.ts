import type { MouseEvent } from 'react';

/** `true` si el clic debe dejarse al navegador (nueva pestaña, ventana, descarga…). */
export function isModifiedClick(event: Pick<MouseEvent, 'button' | 'metaKey' | 'ctrlKey' | 'shiftKey' | 'altKey'>) {
    return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

/**
 * Manejador para `<a href>` internos: deja pasar clics con modificadores y,
 * en un clic normal, evita la recarga y delega en `onNavigate`.
 */
export function linkClickHandler(href: string, onNavigate: (target: string) => void) {
    return (event: MouseEvent<HTMLElement>) => {
        if (isModifiedClick(event)) return;
        event.preventDefault();
        onNavigate(href);
    };
}
