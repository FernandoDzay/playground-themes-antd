import { useSyncExternalStore } from 'react';
import { theme } from 'antd';

function subscribe(query: string) {
    return (onChange: () => void) => {
        const media = window.matchMedia(query);
        media.addEventListener('change', onChange);
        return () => media.removeEventListener('change', onChange);
    };
}

/**
 * `true` por debajo del breakpoint `lg` del tema (la navegación pasa a un drawer).
 * Es síncrono desde el primer render, así no hay parpadeo entre escritorio y móvil.
 */
export function useIsMobile() {
    const { token } = theme.useToken();
    const query = `(max-width: ${token.screenLGMin - 0.02}px)`;
    return useSyncExternalStore(
        subscribe(query),
        () => window.matchMedia(query).matches,
        () => false,
    );
}
