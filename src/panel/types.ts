import type { ComponentType, ReactNode } from 'react';
import type { ConfigProviderProps, MenuProps, ThemeConfig } from 'antd';
import type { Locale } from 'antd/es/locale';
import type { LayoutId } from './layouts';
import type { ThemeId } from './themes';

export type { LayoutId, ThemeId };

export type PanelMode = 'light' | 'dark';

/**
 * Configuración de componentes que se pasa tal cual a `ConfigProvider`
 * (variantes, `classNames`, `styles`, etc.). `theme`, `wave` y `locale`
 * los controla el panel. `tooltip.unique` se ignora: cambiaría la estructura
 * del árbol de React al cambiar de tema y la página perdería su estado.
 */
export type PanelComponentConfig = Omit<
    ConfigProviderProps,
    | 'componentDisabled'
    | 'theme'
    | 'wave'
    | 'locale'
    | 'children'
    | 'prefixCls'
    | 'iconPrefixCls'
    | 'getPopupContainer'
    | 'getTargetContainer'
    | 'csp'
    | 'direction'
    | 'warning'
>;

export interface PanelRipple {
    /** Color del ripple. Por defecto, el color del texto del botón (`currentColor`). */
    color?: string;
    /** Opacidad inicial de la onda (0–1). Por defecto 0.25. */
    opacity?: number;
    /** Duración en ms. Por defecto 550. */
    duration?: number;
}

/**
 * Valores del "cascarón" del dashboard que antd no cubre con tokens.
 * Se exponen como variables CSS `--panel-*` en la raíz del panel y los leen los layouts.
 * Pueden referenciar variables de antd, p. ej. `var(--ant-color-border)`.
 */
export interface PanelShell {
    /** Fondo general (admite degradados o imágenes). `--panel-bg` */
    background?: string;
    /** Borde que separa el sidebar del contenido. `--panel-sider-border` */
    siderBorder?: string;
    /** Borde inferior del header. `--panel-header-border` */
    headerBorder?: string;
    /** `backdrop-filter` del header fijo. `--panel-header-backdrop` */
    headerBackdrop?: string;
    /** Radio de las superficies del layout flotante. `--panel-surface-radius` */
    surfaceRadius?: string;
    /** Sombra de las superficies del layout flotante. `--panel-surface-shadow` */
    surfaceShadow?: string;
    /** Borde de las superficies del layout flotante. `--panel-surface-border` */
    surfaceBorder?: string;
    /** `backdrop-filter` del sidebar y de las superficies flotantes (efecto vidrio). `--panel-surface-backdrop` */
    surfaceBackdrop?: string;
    /** Espacio alrededor de las superficies flotantes. `--panel-gap` */
    gap?: string;
    /** Relleno del área de contenido. `--panel-content-padding` */
    contentPadding?: string;
    /** Ancho máximo del contenido en el layout `topnav`. `--panel-content-max-width` */
    contentMaxWidth?: string;
}

export interface PanelTheme<Id extends string = string> {
    id: Id;
    /** Nombre legible, para selectores. */
    name: string;
    mode: PanelMode;
    /** Layout que se usa si nadie elige otro. */
    defaultLayout: LayoutId;
    /** Tokens globales, algoritmo y tokens por componente de antd. */
    antd: ThemeConfig;
    /** Props de `ConfigProvider` para cuando los tokens no alcanzan. */
    config?: PanelComponentConfig;
    /** Ripple de los botones, o `false` para desactivarlo. */
    ripple: PanelRipple | false;
    /** Valores del cascarón del layout. */
    shell?: PanelShell;
    /** Clase (de un CSS Module) que se aplica a la raíz del panel. */
    className?: string;
}

export interface PanelLayoutDefinition<Id extends string = string> {
    id: Id;
    name: string;
    component: ComponentType<PanelLayoutProps>;
}

export interface PanelConfig {
    theme: ThemeId;
    /** Opcional: si se omite, se usa el layout por defecto del tema. */
    layout?: LayoutId;
    locale?: Locale;
}

/* ------------------------------------------------------------------ */
/* Props comunes a todos los layouts                                   */
/* ------------------------------------------------------------------ */

export interface PanelNavItem {
    key: string;
    label: ReactNode;
    icon?: ReactNode;
    /** URL real del enlace. Si existe, se renderiza un `<a href>`. */
    href?: string;
    disabled?: boolean;
    children?: PanelNavItem[];
}

export interface PanelBreadcrumbItem {
    title: ReactNode;
    href?: string;
}

export interface PanelUserMenu {
    name: ReactNode;
    description?: ReactNode;
    /** URL de la imagen o un nodo (iniciales, ícono…). */
    avatar?: ReactNode;
    items: NonNullable<MenuProps['items']>;
    onClick?: MenuProps['onClick'];
}

export interface PanelLogo {
    /** Marca o ícono; es lo único visible con el sidebar colapsado. */
    mark: ReactNode;
    text?: ReactNode;
    href?: string;
}

export interface PanelLayoutProps {
    logo: PanelLogo;
    menuItems: PanelNavItem[];
    /** `key` del elemento activo. */
    activeKey?: string;
    /** Se llama con `href` (o `key` si no hay `href`) al elegir un enlace. */
    onNavigate: (target: string) => void;
    breadcrumbs?: PanelBreadcrumbItem[];
    headerActions?: ReactNode;
    userMenu?: PanelUserMenu;
    children?: ReactNode;
}
