# Rol y objetivo

Actúa como diseñador UI y desarrollador frontend experto en Ant Design (v5+, design tokens) y React.
Voy a construir un "segundo cerebro" (pagos, suscripciones, tareas, notificaciones, formularios,
estadísticas, tablas y más). Quiero que TODA la interfaz tenga una estética inspirada en la
"interfaz del Sistema" del anime Solo Leveling: paneles holográficos azules sobre fondo oscuro,
como ventanas de estado de un videojuego RPG futurista.

No uses personajes, logos, nombres ni frases textuales de la obra: solo la estética.
No agregues animaciones de texto (efecto máquina de escribir, parpadeo, glitch). Solo se permiten
transiciones sutiles de opacidad, brillo y desplazamiento corto (150–250 ms).

# Principio central

Ningún componente debe verse como antd por defecto. Cada componente (existente o futuro) debe
personalizarse para parecer un panel o elemento del Sistema, siguiendo las reglas de abajo.
Primero usa tokens globales y tokens por componente en ConfigProvider; solo usa CSS adicional
(className, styles o CSS modules) para lo que los tokens no cubran. Centraliza todo en un archivo
de tema reutilizable.

# Lenguaje visual

- Fondo base: negro azulado muy profundo (#04060c aprox.), con opción de un degradado radial muy
  tenue o una retícula/líneas finas casi imperceptibles.
- Superficies: paneles semitransparentes azul marino (rgba) con backdrop-filter: blur ligero.
- Color primario: cian/azul eléctrico (#3fc8ff aprox.). Secundario: azul más profundo para
  jerarquía. Acentos semánticos: éxito verde-cian, advertencia ámbar, error rojo carmesí,
  info cian; todos con el mismo tratamiento luminoso.
- Bordes: finos (1px), color cian con opacidad media, con glow externo suave (box-shadow) y
  opcionalmente un glow interno (inset).
- Esquinas: casi rectas (radio 0–4px). En paneles principales, usar esquinas cortadas en diagonal
  o marcos con acentos en las esquinas (pseudo-elementos o clip-path).
- Tipografía: sans-serif técnica y condensada (p. ej. Rajdhani, Exo 2 u Orbitron solo en títulos).
  Títulos de panel en MAYÚSCULAS con letter-spacing amplio y un text-shadow suave del color
  primario. Texto de cuerpo legible, sin glow.
- Números y métricas: fuente tabular/monoespaciada, destacados como "stats" de videojuego.
- Iconografía: lineal, del color primario, con glow sutil.
- Encabezados de panel: franja superior con fondo primario muy tenue, línea separadora luminosa
  y título estilo "[ TÍTULO ]" o con un pequeño marcador geométrico.

# Estados de interacción (aplican a todo)

- Hover: aumenta intensidad del borde y del glow; nunca cambies bruscamente el fondo.
- Focus: anillo luminoso cian visible (accesible), no el outline por defecto.
- Activo/seleccionado: fondo primario tenue + borde brillante + indicador lateral o inferior.
- Deshabilitado: desaturado, sin glow, opacidad reducida.
- Error/advertencia/éxito: el borde y glow toman el color semántico correspondiente.
- Cargando: skeletons y spinners en tonos azul oscuro con barrido luminoso sutil.

# Reglas por categoría de componentes

1. Contenedores (Layout, Card, Collapse, Tabs, Descriptions, Divider): todos son "ventanas del
   Sistema": panel translúcido, borde luminoso, encabezado con título en mayúsculas. Tabs activas
   con subrayado brillante. Dividers como líneas de luz que se desvanecen en los extremos.
2. Navegación (Menu, Sider, Breadcrumb, Pagination, Steps, Dropdown): menú lateral oscuro; el ítem
   activo con barra luminosa lateral y fondo tenue. Steps como una progresión de niveles.
3. Entradas y formularios (Input, Select, DatePicker, Checkbox, Radio, Switch, Slider, Upload,
   Form): campos con fondo oscuro sólido o casi sólido, borde fino que se ilumina en focus. Labels
   en mayúsculas pequeñas. Switch y Slider con pista oscura y relleno luminoso. Mensajes de
   validación con color semántico y glow leve.
4. Botones: primario con borde y fondo cian tenue que se ilumina en hover (tipo "botón de
   confirmación del Sistema"), no un bloque sólido plano. Secundarios solo con borde. Peligro en
   carmesí con el mismo tratamiento.
5. Datos (Table, List, Statistic, Tag, Badge, Avatar, Timeline, Calendar): tablas con encabezado en
   mayúsculas y línea luminosa inferior, filas con separadores muy tenues, hover de fila con glow
   suave y sin bandas de color fuertes. Statistic como "stats" de personaje. Tags y Badges como
   insignias o rangos con borde luminoso. Timeline como registro de eventos del Sistema.
6. Progreso (Progress, barras de metas, presupuestos, uso de suscripciones): estilo barra de
   HP/MP/EXP: pista oscura, relleno con degradado y brillo, segmentación opcional, valor numérico
   visible. Colores semánticos según el porcentaje.
7. Feedback (Notification, Message, Alert, Result, Popconfirm, Empty): con apariencia de "aviso del
   Sistema": panel con borde luminoso, título en mayúsculas entre corchetes, icono destacado.
   Empty states con un mensaje sobrio del Sistema.
8. Overlays (Modal, Drawer, Popover, Tooltip, dropdowns de Select/DatePicker): SIEMPRE fondo sólido
   o casi sólido para legibilidad, borde luminoso y glow más intenso que los paneles normales.
   Máscara de fondo oscura con blur.
9. Gráficas (estadísticas y finanzas): fondo transparente, ejes y grid muy tenues, series en la
   paleta cian/azul con acentos semánticos, líneas con glow, tooltips con el estilo de overlay.

# Adaptación al segundo cerebro (opcional pero deseable)

Usa metáforas de RPG solo cuando aporten claridad y sin sacrificar usabilidad: tareas como
"misiones" (diarias, pendientes, completadas), métricas personales como "estadísticas", metas con
barras de progreso tipo EXP, notificaciones como "avisos del Sistema". Los datos financieros
(pagos, suscripciones) deben seguir siendo claros y sobrios.

# Requisitos técnicos

- Tema centralizado: token globales + components en ConfigProvider con darkAlgorithm.
- Sobrescribe también los tokens derivados (hover, active, bg de popups) para que no queden
  apagados ni transparentes de más.
- Define variables CSS propias (--sys-primary, --sys-glow, --sys-panel-bg, etc.) para reutilizarlas
  en estilos extra.
- Crea wrappers o clases reutilizables (p. ej. SystemPanel, SystemTitle) para evitar repetir estilos.
- Contraste accesible (WCAG AA en texto de cuerpo). El glow nunca debe comprometer la legibilidad.
- Responsive: en móvil reduce glow y blur para rendimiento.
- Todo componente nuevo que se agregue en el futuro debe seguir estas mismas reglas.

# Entregables

1. Archivo de tema (tokens globales y por componente).
2. Hoja de estilos complementaria con variables y clases.
3. Una página de muestra con al menos: panel de estadísticas, tabla, formulario, lista de tareas
   tipo misiones, barras de progreso, una notificación y un modal, para validar el estilo.
