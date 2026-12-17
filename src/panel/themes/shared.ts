/**
 * Utilidades para escribir temas sin repetir código.
 * Ningún tema depende de otro: todos dependen, como mucho, de este archivo.
 */
import type { ThemeConfig } from 'antd';

type Components = NonNullable<ThemeConfig['components']>;

export interface ControlStateTokens {
    /** Borde al pasar el ratón. */
    hoverBorderColor: string;
    /** Borde con foco. */
    activeBorderColor: string;
    /** Anillo de foco (`box-shadow` completo), p. ej. `0 0 0 3px rgba(...)`. */
    activeShadow: string;
    /** Color del anillo para los selectores (antd lo compone con `controlOutlineWidth`). */
    activeOutlineColor: string;
    /** Anillo de foco en estado de error. */
    errorActiveShadow?: string;
    /** Anillo de foco en estado de advertencia. */
    warningActiveShadow?: string;
    /** Fondo al pasar el ratón (variante `filled`). */
    hoverBg?: string;
    /** Fondo con foco (variante `filled`). */
    activeBg?: string;
}

/**
 * Aplica los mismos estados hover/foco a todos los campos de formulario
 * (Input, InputNumber, DatePicker, Mentions y Select; Cascader y TreeSelect
 * usan los de Select), que antd configura por separado.
 */
export function controlStates(states: ControlStateTokens): Components {
    const { activeOutlineColor, ...inputLike } = states;
    const selectLike = {
        hoverBorderColor: states.hoverBorderColor,
        activeBorderColor: states.activeBorderColor,
        activeOutlineColor,
    };
    return {
        Input: inputLike,
        InputNumber: inputLike,
        DatePicker: inputLike,
        Mentions: inputLike,
        Select: selectLike,
    };
}

/** Une varios bloques de tokens por componente (los últimos ganan, componente a componente). */
export function mergeComponents(...blocks: Components[]): Components {
    const result: Record<string, Record<string, unknown>> = {};
    for (const block of blocks) {
        for (const [name, tokens] of Object.entries(block)) {
            result[name] = { ...result[name], ...(tokens as Record<string, unknown>) };
        }
    }
    return result as Components;
}

/** Pila de fuentes del sistema, para añadir detrás de una tipografía propia. */
export const systemFontStack =
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'";

export const monoFontStack = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace";
