import { useCallback, useContext } from 'react';
import { ContentSlotContext } from './contentSlotContext';
import styles from './parts.module.css';

/** Marca dónde va el contenido de la página dentro de un layout. */
export function ContentSlot({ className }: { className?: string }) {
    const node = useContext(ContentSlotContext);
    const attach = useCallback(
        (element: HTMLDivElement | null) => {
            if (element && node && node.parentElement !== element) element.appendChild(node);
        },
        [node],
    );
    return <div ref={attach} className={[styles.slot, className].filter(Boolean).join(' ')} />;
}
