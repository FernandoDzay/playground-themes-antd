import type { ConfigProviderProps } from 'antd';
import type { PanelRipple } from '../types';

type WaveConfig = NonNullable<ConfigProviderProps['wave']>;
type ShowEffect = NonNullable<WaveConfig['showEffect']>;

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/**
 * Ripple tipo Material para la prop `wave.showEffect` de `ConfigProvider`.
 *
 * - Nace en el punto del clic; si el clic viene del teclado (Enter/Espacio,
 *   `event.detail === 0`) nace en el centro.
 * - Va dentro de un contenedor con `overflow: hidden` y `border-radius: inherit`,
 *   así queda recortado al borde del botón, y con `pointer-events: none`.
 * - Elimina del DOM todo lo que crea al terminar la animación.
 * - No hace nada si el usuario prefiere movimiento reducido.
 *
 * antd solo dispara `wave` en botones con borde o relleno (no en `text`/`link`).
 */
export function createRipple(options: PanelRipple = {}): ShowEffect {
    const { color = 'currentColor', opacity = 0.25, duration = 550 } = options;

    return (target, { component, event }) => {
        if (component !== 'Button') return;
        if (typeof window === 'undefined' || window.matchMedia(REDUCED_MOTION).matches) return;

        const rect = target.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const fromKeyboard =
            !event || event.detail === 0 || (event.clientX === 0 && event.clientY === 0);
        const x = fromKeyboard ? rect.width / 2 : event.clientX - rect.left;
        const y = fromKeyboard ? rect.height / 2 : event.clientY - rect.top;
        // Radio hasta la esquina más lejana, para cubrir todo el botón.
        const radius = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y));

        const host = document.createElement('span');
        host.setAttribute('aria-hidden', 'true');
        Object.assign(host.style, {
            position: 'absolute',
            inset: '0',
            overflow: 'hidden',
            borderRadius: 'inherit',
            pointerEvents: 'none',
        } satisfies Partial<CSSStyleDeclaration>);

        const wave = document.createElement('span');
        Object.assign(wave.style, {
            position: 'absolute',
            left: `${x - radius}px`,
            top: `${y - radius}px`,
            width: `${radius * 2}px`,
            height: `${radius * 2}px`,
            borderRadius: '50%',
            background: color,
            opacity: '0',
            transform: 'scale(0)',
        } satisfies Partial<CSSStyleDeclaration>);

        host.appendChild(wave);
        target.insertBefore(host, target.firstChild);

        const remove = () => host.remove();
        const animation = wave.animate(
            [
                { transform: 'scale(0)', opacity },
                { transform: 'scale(1)', opacity: opacity * 0.6, offset: 0.6 },
                { transform: 'scale(1)', opacity: 0 },
            ],
            { duration, easing: 'cubic-bezier(0.2, 0, 0, 1)', fill: 'forwards' },
        );
        animation.onfinish = remove;
        animation.oncancel = remove;
        // Por si la animación nunca termina (pestaña en segundo plano, botón desmontado…).
        window.setTimeout(remove, duration + 200);
    };
}

/** Traduce la configuración del tema a la prop `wave` de `ConfigProvider`. */
export function getWaveConfig(ripple: PanelRipple | false): WaveConfig {
    return ripple ? { showEffect: createRipple(ripple) } : { disabled: true };
}
