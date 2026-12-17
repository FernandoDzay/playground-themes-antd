import { createContext } from 'react';

/**
 * Nodo DOM estable donde `PanelLayout` monta el contenido con un portal.
 * Así, al cambiar de layout (o pasar a móvil) el contenido no se desmonta
 * y la página conserva su estado.
 */
export const ContentSlotContext = createContext<HTMLElement | null>(null);
