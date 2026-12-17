import { useContext } from 'react';
import { PanelContext } from './context';

/** Tema y layout activos, listas para selectores y funciones para cambiarlos en runtime. */
export function usePanelTheme() {
    const value = useContext(PanelContext);
    if (!value) throw new Error('usePanelTheme debe usarse dentro de <PanelProvider>.');
    return value;
}
