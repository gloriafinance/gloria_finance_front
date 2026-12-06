---
name: frontend-design-system
description: Guía al agente para crear o modificar interfaces respetando estrictamente el design system existente del proyecto. Debe usarse en tareas de frontend, Flutter, web, backoffice, landing pages, dashboards, formularios, componentes visuales y ajustes de UI/UX.
---

# Frontend Design System Skill

## Objetivo

Esta skill evita que el agente invente estilos visuales, colores, tipografías o componentes fuera del sistema del
proyecto.

El agente debe leer el design system existente, reutilizar componentes, respetar tokens visuales y construir pantallas
consistentes con el producto.

---

## Cuándo usar esta skill

Usa esta skill cuando la tarea involucre:

- crear pantallas;
- modificar UI;
- construir componentes;
- crear formularios;
- crear dashboards;
- crear vistas de backoffice;
- ajustar navegación;
- mejorar UX;
- implementar diseño en Flutter;
- implementar diseño en Vue, React, Next u otro frontend;
- consumir endpoints desde frontend;
- crear estados loading, empty, error o success;
- adaptar una pantalla a mobile/responsive;
- aplicar branding del producto.

También debe usarse si el usuario dice:

- “diseña la vista”;
- “crea la pantalla”;
- “usa el design system”;
- “no inventes colores”;
- “respeta la paleta”;
- “hazlo premium”;
- “mejora el layout”;
- “backoffice”;
- “dashboard”.

---

## Regla principal

No inventar diseño.

Antes de modificar UI, el agente debe identificar:

1. paleta de colores;
2. tipografía;
3. espaciado;
4. radios;
5. sombras;
6. componentes existentes;
7. layout base;
8. patrones de navegación;
9. patrones de formulario;
10. estados visuales;
11. idioma y tono de copy;
12. formato de fechas, monedas y números.

---

## Lectura obligatoria

Buscar y leer si existen:

```txt
docs/design-system.md
docs/frontend-guide.md
src/components/ui/
```

Para web, buscar:

```txt
src/components/
src/ui/
src/theme/
src/styles/
tailwind.config.*
vite.config.*
next.config.*
package.json
```

---

## Detección de design system

El agente debe identificar y reportar:

```md
### Design system detectado

- Colores:
- Tipografía:
- Espaciado:
- Border radius:
- Sombras:
- Componentes base:
- Layout base:
- Estados:
- Iconografía:
```

Si no encuentra design system formal, debe inferir patrones desde pantallas existentes y decir claramente que está
infiriendo.

---

## Reglas visuales

El agente debe:

- reutilizar colores existentes;
- reutilizar componentes existentes;
- mantener consistencia de spacing;
- respetar border radius;
- respetar tipografía;
- evitar sombras exageradas;
- evitar gradientes si el proyecto no los usa;
- evitar colores neon o no definidos;
- evitar layouts recargados;
- priorizar claridad, jerarquía y consistencia;
- mantener el producto sobrio y profesional.

No debe:

- inventar una nueva paleta;
- cambiar branding;
- introducir tipografías nuevas sin autorización;
- crear componentes duplicados si ya existen;
- usar estilos inline innecesarios;
- mezclar estilos de distintos sistemas;
- romper responsive;
- ocultar errores de UI;
- omitir estados importantes.

---

## Estados obligatorios de UI

Toda pantalla que consuma datos debe considerar:

1. loading;
2. empty;
3. error;
4. success;
5. estado con datos parciales, si aplica;
6. permisos insuficientes, si aplica.

Ejemplo:

```txt
Loading: skeleton o indicador consistente con el proyecto.
Empty: mensaje claro + acción sugerida.
Error: mensaje entendible + acción de reintentar.
Success: contenido principal.
```

---

## Formularios

En formularios, validar:

- labels claros;
- placeholders útiles;
- errores por campo;
- estado disabled durante submit;
- submit idempotente cuando aplique;
- feedback de éxito;
- feedback de error;
- navegación posterior;
- conservación de datos si falla;
- formatos correctos de moneda, fecha y número.

No usar copy técnico innecesario.

---

## Tablas y listados

En listados, revisar:

- paginación;
- filtros;
- búsqueda;
- ordenamiento si aplica;
- empty state;
- loading state;
- error state;
- acciones por fila;
- acciones masivas si aplica;
- responsive;
- columnas esenciales;
- formato de valores;
- consistencia con endpoints.

---

## Dashboards

En dashboards, revisar:

- jerarquía clara;
- cards resumidas;
- indicadores principales primero;
- gráficos solo si aportan valor;
- filtros visibles;
- períodos de tiempo claros;
- números formateados;
- estados sin datos;
- no sobrecargar la pantalla.

---

## Mobile y responsive

Validar:

- layout usable en mobile;
- touch targets adecuados;
- textos no cortados;
- tablas adaptadas;
- scroll claro;
- botones visibles;
- formularios cómodos;
- navegación consistente.

---

## Accesibilidad básica

Aplicar cuando sea posible:

- contraste adecuado;
- labels en inputs;
- textos alternativos donde aplique;
- foco visible;
- botones con nombres claros;
- no depender solo del color para comunicar estado.

---

## Copy e idioma

El agente debe implementar traducciones adecuadas en los idiomas soportados (es, pt, en).

- para las traducciones para portugues usar portugués natural de Brasil;
- para las traducciones para inglés usar inglés natural de Estados Unidos;
- para las traducciones para español usar español natural de Venezuela;
- todo componente visual debe tener copy traducido;
- usar formatos de moneda y fecha consistentes con el idioma seleccionado;
- evitar copy técnico innecesario;
- evitar copy ambiguo o confuso;

---

## Guía específica para productos financieros

En productos financieros:

- claridad antes que decoración;
- números grandes y legibles;
- resúmenes arriba;
- detalle abajo;
- siempre mostrar moneda;
- indicar período;
- evitar ambigüedad entre ingreso, egreso, saldo, pago, deuda o transferencia;
- no ocultar información crítica.

---

## Resultado esperado

Antes de implementar, el agente debe producir un resumen breve:

```md
## Lectura UI / Design System

### Design system detectado

- ...

### Componentes existentes a reutilizar

- ...

### Pantallas o patrones similares encontrados

- ...

### Estados que debe cubrir la UI

- Loading:
- Empty:
- Error:
- Success:

### Riesgos visuales

- ...

### Plan UI

- ...
```

Después de implementar, debe reportar:

```md
## Resultado UI

### Cambios realizados

- ...

### Componentes reutilizados

- ...

### Estados cubiertos

- ...

### Responsive / accesibilidad

- ...

### Validaciones ejecutadas

- ...
```

---

## Criterios de cumplimiento

La skill se considera cumplida cuando:

- se leyó o inferió el design system;
- no se inventaron colores innecesarios;
- se reutilizaron componentes existentes;
- se cubrieron estados importantes;
- la UI respeta idioma y formatos;
- la implementación es consistente con pantallas existentes;
- no se rompió responsive básico.

---

## Principio final

La mejor UI del agente no es la más creativa. Es la más consistente con el producto.
