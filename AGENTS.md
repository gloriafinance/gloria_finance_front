# Instrucciones para Agentes — Gloria Finance ERP

## Skills de diseño e ingeniería para agentes

Antes de implementar o revisar código, verifica las skills locales con `bash scripts/install-agent-skills.sh --check`. En un checkout nuevo, si faltan, ejecuta `bash scripts/install-agent-skills.sh` (instala las versiones oficiales fijadas para Codex y Claude Code). Si el entorno no permite la instalación, registra la limitación y usa las skills disponibles; no inventes que se ejecutaron.

- **Ponytail** (`.agents/skills/ponytail/SKILL.md`): obligatorio para tareas de código y revisión. Reutiliza patrones existentes, evita abstracciones/dependencias innecesarias y realiza la modificación completa más pequeña, con pruebas proporcionales al riesgo.
- **Frontend Design** (`.agents/skills/frontend-design/SKILL.md`) y **Hallmark** (`.agents/skills/hallmark/SKILL.md`): obligatorios en diseño, UX/UI, componentes y revisión visual. Aplica Hallmark al crear UI o realizar una auditoría/rediseño solicitado; en mantenimiento visual pequeño usa únicamente los criterios pertinentes. No rediseñes una interfaz existente sin solicitud expresa. Verifica móvil/escritorio o los tamaños nativos pertinentes con la interfaz real.
- Las reglas del repositorio, arquitectura, tokens, identidad visual y flujos aprobados prevalecen. No omitas seguridad, accesibilidad, validaciones, pruebas o requisitos para reducir código. No ejecutes hooks, generación externa de imágenes ni descargas de assets externos sin autorización específica; no introduzcas servicios/API de pago, envíos de datos privados ni dependencias de producción por usar estas skills.

Estas herramientas son de desarrollo; sus archivos locales generados se ignoran en Git. No se ejecutan en build ni deploy.


Este documento contiene las reglas y directrices obligatorias para cualquier agente de inteligencia artificial o desarrollador que interactúe con el código de **Gloria Finance ERP**.

---

## 1. Regla Mandatoria: Lectura y Uso de Skills

Antes de proponer o ejecutar cualquier cambio en el código fuente (especialmente en frontend, UI, formularios, páginas o hooks de React), **ES OBLIGATORIO CARGAR, LEER Y APLICAR ESTRICTAMENTE LAS SIGUIENTES 2 SKILLS**:

### 🎯 Skill 1: `frontend-design-system`
- **Ubicación:** [`.agents/skills/frontend-design-system/SKILL.md`](.agents/skills/frontend-design-system/SKILL.md)
- **Documentos de soporte obligatorios:**
  - [`docs/design-system.md`](docs/design-system.md) (Tokens de marca, catálogo de primitivas y ejemplos).
  - [`docs/frontend_guide.md`](docs/frontend_guide.md) (Arquitectura de pantalla, contrato de API, paginación y listados).
- **Mandatos clave de UI/UX:**
  1. **Cero etiquetas nativas sueltas:** Queda terminantemente prohibido usar `<button>`, `<input>`, `<select>`, `<textarea>` o `<span>` con clases de Tailwind inventadas o ad-hoc. **Todo debe consumir las primitivas de `src/components/ui/`** (`<Button>`, `<Badge>`, `<FormField>`, `<Input>`, `<Select>`, `<Textarea>`, `<Checkbox>`, `<Switch>`, `<MoneyInput>`, `<SearchInput>`).
  2. **Doble estándar de listados:**
     - Vistas **financieras y contables** (`/records`, `/purchases`, `/commitments`): Usar **`DataTable`** (tablas de alta densidad, toolbar superior, paginador acoplado y números monoespaciados `font-mono tabular-nums`).
     - Vistas **no financieras y de personas** (`/members`, `/patrimony`, `/schedule`): Usar **Grid de Cards** (`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`) con avatares, pastillas de estado y botones compactos.
  3. **Contrato de API y Paginación unificada:** Toda pantalla con listado paginado debe respetar el contrato de Gloria Finance API (`count`, `nextPag`, `results`) y utilizar el mismo componente de paginación que `/records` (`DataTable.Pagination` / `Pagination.tsx`) con indicador de rango (`Mostrando X a Y de N`), selector de filas por página (`10, 20, 50, 100`) y botones numéricos.
  4. **Rigor Financiero Multimoneda:** Jamás sumar balances de cuentas con símbolos de divisas diferentes en un total consolidado (como *Disponibilidade Total*). Utilizar siempre `resolveCurrencySymbol()` e `isSameCurrency()` de `src/lib/formatters.ts`.
  5. **Fechas para API:** Normalizar siempre los filtros de fecha a formato estricto `YYYY-MM-DD` mediante `formatToApiDate()` de `src/lib/formatters.ts`.
  6. **Estados obligatorios:** Toda pantalla debe gestionar explícitamente los estados `loading` (skeletons/spinners), `empty` ([`EmptyState`](src/components/ui/EmptyState.tsx)), `error` y `success`.
  7. **Patrón Único para Pies de Modales (`Modal.Footer`):** Todo modal debe finalizar invariablemente con `<Modal.Footer>` (con fondo contrastado `bg-slate-50/80 dark:bg-slate-800/40`, borde superior y padding `px-6 py-4`). Queda estrictamente prohibido meter botones de acción en `div` sueltos dentro del scroll de `Modal.Body`. Todos los botones en `Modal.Footer` deben usar unificadamente `size="md"` (`variant="outline"` para Cancelar/Cerrar, `variant="primary"` para Guardar/Confirmar). Si el formulario está encapsulado en un subcomponente, conectarlo usando `id="..."` y `<Button type="submit" form="...">`.

---

### ⚛️ Skill 2: `react-no-use-effect`
- **Ubicación:** [`.agents/skills/react-no-use-effect/SKILL.md`](.agents/skills/react-no-use-effect/SKILL.md)
- **Mandatos clave de React y Arquitectura:**
  1. **Prohibido el uso directo de `useEffect`:** No utilizar `useEffect` en componentes o hooks para derivar estado, sincronizar variables o disparar peticiones de datos.
  2. **Regla 1 (Estado Derivado Inline):** Si un valor se calcula a partir de props o de otro estado (filtros, totales, subtotales, agrupaciones), calcularlo inline o con `useMemo`. Jamás sincronizarlo con `useEffect(() => setX(calc(y)), [y])`.
  3. **Regla 2 (Data Fetching con React Query):** Todo fetching y mutación contra la API debe usar **TanStack React Query** (`useQuery`, `useMutation`), beneficiándose del caché, reintentos y desduplicación.
  4. **Regla 3 (Lógica en Event Handlers):** Si una acción ocurre por interacción del usuario (clic, submit, anulación), la lógica debe ejecutarse directamente en el event handler (`onClick`, `onSubmit`), no activando una bandera para que un efecto la procese.
  5. **Regla 4 (Único Escape Hatch Autorizado):** Para sincronización legítima con sistemas externos del navegador en el montaje (ej. listeners de DOM o inicializaciones únicas), usar exclusivamente `useMountEffect` desde [`src/hooks/use-mount-effect.ts`](src/hooks/use-mount-effect.ts).
  6. **Regla 5 (Reinicio con `key`):** Para reiniciar el estado local de un componente ante un cambio de entidad o ID, usar la prop `key` de React en el padre en lugar de coreografías de reseteo con dependencias.

---

## 2. Flujo de Trabajo Mandatorio Antes de Escribir Código

Cuando el usuario solicite crear una nueva vista, modificar una pantalla o refactorizar un módulo:

1. **Lectura previa:** Cargar y verificar las dos skills mencionadas arriba (`frontend-design-system` y `react-no-use-effect`).
2. **Revisión del Design System:** Consultar [`docs/design-system.md`](docs/design-system.md) y [`docs/frontend_guide.md`](docs/frontend_guide.md) para identificar las primitivas aplicables de `src/components/ui/` o consultar la ruta interactiva `/ui-kit`.
3. **Composición limpia:** Mantener las páginas (`src/pages/`) como orquestadores limpios de ruta y estado de React Query; delegar la presentación visual a componentes (`src/components/`).
4. **Validación técnica obligatoria:** Antes de finalizar y entregar la respuesta, ejecutar:
   ```bash
   npx tsc --noEmit && npm run build
   ```
   **Criterio de éxito:** Cero errores de TypeScript y build en verde.
