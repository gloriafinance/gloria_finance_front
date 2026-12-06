# Gloria Finance Design System (GDS)

> **Documento Oficial de Arquitectura Visual y Componentes**  
> **Ubicación:** `docs/design-system.md`  
> **Versión:** 1.0 (Noviembre 2026)  
> **Estado:** Activo & En Producción  
> **Showcase Interactivo:** [`/ui-kit`](file:///Users/angelbejarano/Develop/gloria_finance/gloria_finance_erp/src/pages/UiKitPage.tsx)

---

## 1. Misión y Filosofía de Diseño

El **Gloria Design System (GDS)** es el sistema de diseño unificado del ERP financiero eclesiástico **Gloria Finance**. Su propósito es ofrecer una interfaz intuitiva, moderna, confiable y de alta densidad para secretarios, pastores y tesoreros de iglesias.

### Principios Rectores

1. **Rigor y Veracidad Financiera (Truth in Numbers):**
   - La interfaz jamás debe inducir a engaño al usuario.
   - **Regla multimoneda:** Las cifras consolidadas (como *Disponibilidade Total*) suman **únicamente** cuentas de la misma divisa base de la iglesia logueada (`R$`, `$`, etc.).
   - Las cifras numéricas y monetarias siempre utilizan tipografía monoespaciada tabular (`font-mono tabular-nums`).
2. **Componentización Estricta (No Reinventar la Rueda):**
   - Toda interacción, formulario, botón o modal debe construirse a partir de las primitivas de `src/components/ui/`.
   - Queda terminantemente prohibido utilizar etiquetas nativas sueltas como `<button>`, `<input>` o `<select>` con clases ad-hoc.
3. **Modo Oscuro de Primera Clase (Dark Mode Nativo):**
   - Todos los componentes incorporan variantes `dark:` nativas de Tailwind CSS.
   - Se eliminan las sobrescrituras globales forzadas en favor del encapsulamiento por componente.
4. **Ergonomía y Jerarquía Visual:**
   - Densidad de información equilibrada (tarjetas KPI de alto impacto seguidas de tablas de datos y filtros inmediatos).
   - Uso de bordes suaves (`border-slate-200/80` / `dark:border-slate-800`), sombras sutiles (`shadow-2xs`) y radios armónicos (`rounded-xl` y `rounded-2xl`).

---

## 2. Tokens de Diseño y Marca

### 2.1. Paleta de Colores Oficial

| Token / Rol | Valor Hex | Clase Tailwind | Uso Principal |
| :--- | :--- | :--- | :--- |
| **Primary (Roxo Glória)** | `#462371` | `bg-[#462371]` / `text-[#462371]` | Botones principales, identidad de marca, navegación activa, headers |
| **Primary Dark** | `#321856` | `hover:bg-[#321856]` | Estados hover, focus rings de marca, énfasis |
| **Primary Soft** | `#f5f0fa` | `bg-purple-50` / `dark:bg-purple-950/60` | Fondos de badges violetas, pills activas, stat cards |
| **Success / Receitas** | `#3bd501` | `bg-[#3bd501]` / `text-[#3bd501]` | Ingresos, balance positivo, conciliaciones, estados confirmados |
| **Success Soft** | `#eafbe5` | `bg-[#3bd501]/15` | Fondos de badges de ingresos, indicadores de balance |
| **Warning / Pendiente** | `#FF9E01` | `bg-[#FF9E01]` / `text-[#FF9E01]` | Compromisos pendientes, advertencias, roles y llamados de atención |
| **Warning Soft** | `#fff5e6` | `bg-[#FF9E01]/15` | Fondos de badges de compromisos por vencer |
| **Danger / Despesas** | `#e11d48` | `bg-rose-600` / `text-rose-600` | Egresos, anulaciones, eliminación de datos, errores |
| **Info / Auditoría** | `#0284c7` | `bg-blue-600` / `text-blue-600` | Acciones informativas, comprobantes, links de ayuda |
| **Superficie Clara** | `#ffffff` | `bg-white` | Contenedores, tarjetas, modales en modo claro |
| **Superficie Oscura** | `#0f172a` | `dark:bg-slate-900` | Contenedores, tarjetas, modales en modo oscuro |
| **Bordes** | `slate-200/80` | `border-slate-200/80` / `dark:border-slate-800` | Separadores de filas, contornos de tarjetas e inputs |
| **Canvas / Workspace** | `#f4f5f9` | `bg-canvas` / `dark:bg-canvas-dark` | Fondo del área donde se cargan las vistas; hace resaltar las tarjetas blancas |

### 2.1.1. Contraste del Layout (Sidebar, Header y Canvas)

El armazón de la aplicación usa **superficies blancas para la navegación** y un **canvas tintado para el workspace**, de modo que el contenido siempre "flote" sobre el fondo:

- **Sidebar:** `bg-white dark:bg-slate-900` con `border-r border-slate-200/80`, ítem activo en píldora sólida `bg-[#462371] text-white`.
- **Header:** `bg-white dark:bg-slate-900` con `border-b border-slate-200/80`; el título del módulo y los iconos de acento usan el roxo `#462371`, y el CTA principal es `bg-[#462371]`.
- **Canvas (Outlet):** `bg-canvas dark:bg-canvas-dark`, sobre el que se apoyan `PageHeader`, `StatCard`, `DataTable` y demás contenedores `bg-white`.
- **Regla:** nunca usar el canvas tintado dentro de tarjetas ni tarjetas tintadas sobre el canvas; la elevación se comunica con blanco + borde + `shadow-xs`.
- **Botones en modo oscuro:** toda superficie interactiva debe quedar **un nivel por encima** de la tarjeta que la contiene (`#334155` sobre tarjetas `#111827`, hover `#475569`, borde `#475569`). Las variantes semánticas (`success`, `danger`, `warning`, `primary`) conservan siempre su color de marca y **no deben sobrescribirse** con reglas globales de tabla.

### 2.2. Tipografía

- **Familia tipográfica general:** `font-sans` (`'Poppins', sans-serif`).
- **Cifras financieras y códigos contables:** `font-mono tabular-nums` (para alineación vertical de números en tablas y KPIs).
- **Pesos estándar:**
  - `font-normal` (400): Textos descriptivos, subtítulos secundarios.
  - `font-medium` (500): Elementos interactivos secundarios.
  - `font-semibold` (600): Labels de inputs, cabeceras de tablas.
  - `font-bold` (700): Títulos de tarjetas, cifras monetarias, botones y badges.
  - `font-black` (900): Indicadores obligatorios (`*`).

### 2.3. Radios de Borde (Border Radius)

- **`rounded-lg` (8px):** Botones pequeños (`size="xs"`), inputs compactos.
- **`rounded-xl` (12px):** Inputs estándar, botones medianos, filas de tarjetas.
- **`rounded-2xl` (16px):** Tarjetas de KPI ([`StatCard`](#statcard--statgrid)), modales ([`Modal`](#modal)), tablas maestras ([`DataTable`](#datatable)).
- **`rounded-full` (9999px):** Badges de estado ([`Badge`](#badge)), avatares y botones pill.

---

## 3. Catálogo de Primitivas (`src/components/ui/`)

Todos los componentes del sistema se importan centralizadamente desde `src/components/ui`:

```typescript
import {
  Button,
  Badge,
  Input,
  Select,
  Textarea,
  Checkbox,
  Switch,
  FormField,
  MoneyInput,
  SearchInput,
  StatCard,
  StatGrid,
  DataTable,
  Table,
  Pagination,
  Modal,
  ConfirmDialog,
  EmptyState,
  LoadingState,
  PageHeader,
  PageHeaderAction,
  UnderlineTabs,
} from '../components/ui'; // o '@/components/ui'
```

---

### 3.1. Acciones y Feedback

#### `Button`
Botón estándar y multi-variante con soporte de carga, iconos y focus rings accesibles.

```tsx
<Button
  variant="primary"       // 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'outline' | 'ghost'
  size="md"              // 'xs' | 'sm' | 'md' | 'lg'
  icon={<Plus className="w-4 h-4" />}
  iconPosition="left"    // 'left' | 'right'
  rightIcon={<ChevronDown className="w-3.5 h-3.5" />} // Icono accesorio a la derecha (ideal para menús y dropdowns)
  isLoading={false}      // Reemplaza el contenido con un spinner animado y deshabilita el click
  fullWidth={false}
  onClick={() => {}}
>
  Novo Lançamento
</Button>
```

> [!IMPORTANT]
> **Regla para Botones de Cancelación / Descarte en Formularios y Modales:**
> Los botones de "Cancelar", "Voltar" o "Fechar" en pies de modales, formularios y diálogos **deben usar siempre `variant="outline"`** (con fondo contrastado, borde definido `border-slate-300 dark:border-slate-700` y sombra sutil `shadow-2xs`). Jamás usar `variant="ghost"`, ya que carece de contenedor y borde en estado de reposo y se confunde visualmente con un label plano. La variante `ghost` queda reservada para iconos contextuales (ej. botón de cierre 'X' o acciones en encabezados como "Ver todos").

> **Regla para Acciones en Listados:**
> En tablas y grids de listado, la acción principal de la fila/card (por ejemplo **Pagar** en Cuentas por Pagar, **Recibir** o **Ativar**) debe usar **`variant="success"`** (verde). Las acciones secundarias (Ver, Editar, Detalles) usan `outline` o `ghost`; las destructivas usan `danger`. Las acciones de creación o de nivel de página (Novo, Registrar, Nuevo proveedor) conservan `variant="primary"`.

#### `Badge`
Pastilla semántica para estados contables, tipos de movimiento o etiquetas.

```tsx
<Badge variant="success" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
  Compensado
</Badge>

<Badge variant="danger" size="xs">
  Cancelado
</Badge>

<Badge variant="purple" size="md">
  Tesouro Principal
</Badge>
```
*Variantes:* `'purple'` | `'success'` | `'warning'` | `'danger'` | `'info'` | `'neutral'` | `'outline'`.

#### `LoadingState`
Indicador estándar para consultas en curso. Evita pantallas en blanco y comunica explícitamente que se está llamando a la API.

```tsx
<LoadingState
  title="Cargando perfil de la iglesia..."
  description="Estamos consultando los datos de la iglesia en Gloria Finance."
  compact={false}
/>
```

> **Regla para estados de carga:**
> Toda vista que consulte la API debe mostrar `LoadingState` mientras no exista información para renderizar. Si ya hay datos en pantalla y la consulta se está refrescando, usar un indicador inline con `Loader2` y el texto “Actualizando información...”. No usar skeletons blancos sin contraste sobre el canvas.

#### `EmptyState`
Pantalla para cuando una tabla, búsqueda o listado no contiene registros.

```tsx
<EmptyState
  icon={<Receipt className="w-8 h-8 text-slate-400" />}
  title="Nenhum registro encontrado"
  description="Não foram encontrados lançamentos contábeis para o período e filtros selecionados."
  action={{
    label: "Limpar Filtros",
    onClick: handleResetFilters,
    variant: "outline",
  }}
  secondaryAction={{
    label: "Novo Lançamento",
    onClick: handleOpenAddModal,
  }}
  compact={false}
/>
```

#### `ConfirmDialog` / `Dialog`
Diálogo modal para confirmar acciones críticas (anular asientos, eliminar proveedores, pagar cuentas).

```tsx
<ConfirmDialog
  isOpen={isCancelOpen}
  onClose={() => setIsCancelOpen(false)}
  onConfirm={async () => {
    await handleCancelRecord(recordId);
  }}
  title="Anular Lançamento Contábil"
  description="Tem certeza de que deseja anular este lançamento? Esta operação gerará um estorno rastreável no Livro Caixa."
  confirmText="Sim, Anular"
  cancelText="Voltar"
  variant="danger"       // 'danger' | 'warning' | 'primary' | 'success' | 'info'
  isLoading={isCanceling}
/>
```

---

### 3.2. Formularios y Entradas de Datos

#### `FormField`
Envoltura obligatoria para inputs, selects y textareas. Garantiza alineación, labels en mayúsculas, indicador de requerido, mensajes de error y tooltips explicativos.

```tsx
<FormField
  label="Conta de Disponibilidade"
  required
  error={errors.accountId}
  hint="Selecione o banco ou caixa de onde sairá o recurso."
  tooltip="Contas bancárias ativas e conciliadas no módulo de tesouraria."
>
  <Select value={accountId} onChange={(e) => setAccountId(e.target.value)}>
    <option value="">Selecione...</option>
    <option value="acc-1">Conta Principal / Asaas</option>
  </Select>
</FormField>
```

#### `Input`
Campo de texto estándar con soporte de iconos izquierdo/derecho, botón de limpieza rápida y estados de error.

```tsx
<Input
  type="text"
  sizeVariant="md"       // 'sm' | 'md' | 'lg'
  placeholder="Digite a descrição..."
  leftIcon={<Search className="w-4 h-4" />}
  clearable
  onClear={() => setSearch('')}
  hasError={Boolean(errors.concept)}
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
```

#### `Select`
Selector estilizado con chevron integrado y compatibilidad para iconos a la izquierda.

```tsx
<Select
  sizeVariant="md"
  leftIcon={<Building2 className="w-4 h-4" />}
  hasError={Boolean(errors.supplierId)}
  value={selectedSupplier}
  onChange={(e) => setSelectedSupplier(e.target.value)}
>
  <option value="ALL">Todos os Fornecedores</option>
  {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
</Select>
```

#### `Textarea`
Área de texto estilizada para notas, observaciones o justificaciones pastorales.

```tsx
<Textarea
  rows={3}
  placeholder="Observações contábeis..."
  hasError={Boolean(errors.notes)}
  value={notes}
  onChange={(e) => setNotes(e.target.value)}
/>
```

#### `Checkbox`
Casilla de verificación accesible con soporte para etiqueta y descripción secundaria.

```tsx
<Checkbox
  checked={affectsCashFlow}
  onChange={(e) => setAffectsCashFlow(e.target.checked)}
  label="Afeta o Fluxo de Caixa"
  description="Marque se este movimento impacta a disponibilidade imediata da igreja."
/>
```

#### `Switch`
Interruptor deslizante animado para configuraciones, permisos de usuario y opciones booleanas.

```tsx
<Switch
  checked={isEnabled}
  onChange={setIsEnabled}
  label="Integração Automática Asaas"
  description="Sincronizar cobranças e conciliações PIX a cada 5 minutos."
/>
```

#### `MoneyInput`
Entrada monetaria especializada con máscara de tipeo natural (de derecha a izquierda), soporte de divisas (`R$`, `$`, `€`, `Bs`) y cálculo preciso de mantisas sin redondeos inesperados.

```tsx
<MoneyInput
  value={amountString}          // e.g. "1.500,00"
  onAmountChange={(floatVal) => setAmountNumber(floatVal)} // Devuelve número flotante: 1500
  currencySymbol="R$"
  locale="pt-BR"
  hasError={amountNumber <= 0}
/>
```

#### `SearchInput`
Input optimizado para filtros de búsqueda con debounce visual y botón de limpieza automática.

```tsx
<SearchInput
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  onClear={() => setSearchTerm('')}
  placeholder="Buscar por conceito, notas ou membro..."
/>
```

---

### 3.3. Estructura, Datos y KPIs

#### `PageHeader`
Encabezado estándar para todas las vistas del ERP.

```tsx
<PageHeader
  eyebrow="Tesouraria & Contabilidade"
  title="Livro Caixa / Razão Financeiro"
  subtitle="Entradas, saídas e transferências com rastreabilidade contábil oficial."
  count="Outubro 2026 · R$"
  actions={
    <>
      <PageHeaderAction variant="outline" icon={<RefreshCw className="w-4 h-4" />} onClick={refetch}>
        Atualizar
      </PageHeaderAction>
      <PageHeaderAction variant="outline" icon={<Download className="w-4 h-4" />} onClick={handleExport}>
        Exportar CSV
      </PageHeaderAction>
      <PageHeaderAction variant="primary" icon={<Plus className="w-4 h-4" />} onClick={openAddModal}>
        Novo Lançamento
      </PageHeaderAction>
    </>
  }
/>
```

> **Regla de cabeceras:** todas las vistas deben usar `PageHeader`. Las acciones del header deben construirse con `PageHeaderAction`, que fija `size="md"` y evita diferencias de tamaño entre vistas. Los iconos deben usar `w-4 h-4`.

#### `StatCard` & `StatGrid`
Cuadrícula y tarjetas de indicadores clave (KPI) con variantes temáticas, soporte de porcentajes de tendencia, subtítulos explicativos y footers informativos.

```tsx
<StatGrid columns={4}>
  <StatCard
    label="Disponibilidade Total"
    value="R$ 10.254,69"
    variant="purple"
    icon={<Wallet className="w-5 h-5" />}
    subtitle="5 contas na tesouraria (R$)"
    footer="Saldo em R$ (+2 em outras moedas)"
  />

  <StatCard
    label="Receitas do Período"
    value="+R$ 2.117,89"
    variant="emerald"
    icon={<ArrowUpRight className="w-5 h-5" />}
    trend={{
      value: "14.2%",
      isPositive: true,
      label: "vs. mês anterior (R$ 1.854,00)",
    }}
    footer="Dízimos, ofertas e doações"
  />

  <StatCard
    label="Despesas Operacionais"
    value="-R$ 2.405,19"
    variant="rose"
    icon={<ArrowDownRight className="w-5 h-5" />}
    trend={{
      value: "8.5%",
      isPositive: false,
      label: "Comprometimento: 113%",
    }}
    footer="Contas de consumo e fornecedores"
  />

  <StatCard
    label="Saldo Líquido Filtrado"
    value="-R$ 287,30"
    variant="rose"
    icon={<Scale className="w-5 h-5" />}
    subtitle="Déficit no período"
    footer="Resultado consolidado"
  />
</StatGrid>
```
*Variantes:* `'purple'` | `'emerald'` | `'rose'` | `'amber'` | `'blue'` | `'slate'`.

#### `DataTable` y `Table`
Contenedor modular de tablas con barra de herramientas, paginación acoplada y diseño responsivo.

```tsx
<DataTable
  toolbar={
    <div className="flex items-center justify-between gap-3 w-full">
      <SearchInput value={query} onChange={(e) => setQuery(e.target.value)} />
      <Button variant="outline" size="sm" icon={<Filter className="w-3.5 h-3.5" />}>
        Filtros Avançados
      </Button>
    </div>
  }
  pagination={
    <DataTable.Pagination
      currentPage={page}
      totalPages={Math.ceil(total / perPage)}
      totalItems={total}
      perPage={perPage}
      onPageChange={setPage}
      onPerPageChange={setPerPage}
    />
  }
>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Data</TableHead>
        <TableHead>Conceito</TableHead>
        <TableHead>Tipo</TableHead>
        <TableHead>Conta</TableHead>
        <TableHead align="right">Valor</TableHead>
        <TableHead align="center">Ações</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {records.map((r) => (
        <TableRow key={r.id}>
          <TableCell className="font-mono text-xs">{r.date}</TableCell>
          <TableCell className="font-bold">{r.concept}</TableCell>
          <TableCell><Badge variant="success">Receita</Badge></TableCell>
          <TableCell className="text-xs text-slate-500">{r.accountName}</TableCell>
          <TableCell align="right" className="font-mono font-bold text-emerald-600">
            {r.amount}
          </TableCell>
          <TableCell align="center">
            <Button variant="ghost" size="xs">Ver</Button>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</DataTable>
```

#### `UnderlineTabs`
Navegación horizontal fluida con indicador activo inferior y soporte de conteos numéricos.

> **Regla de tabs:** todas las tabs de página deben usar `UnderlineTabs`. No se permiten tabs tipo píldora, segmented controls ni cards de navegación hechos a mano. Los iconos deben usar `w-4 h-4`.

```tsx
<UnderlineTabs
  tabs={[
    { id: 'payables', label: 'Contas a Pagar', count: 5, icon: <Receipt className="w-4 h-4" /> },
    { id: 'receivables', label: 'Contas a Receber', count: 2, icon: <Wallet className="w-4 h-4" /> },
    { id: 'suppliers', label: 'Fornecedores', count: 18, icon: <Users className="w-4 h-4" /> },
  ]}
  activeTab={activeTab}
  onChange={setActiveTab}
/>
```

---

### 3.4. Modales y Overlays Compuestos

#### `Modal`
Estructura compuesta para formularios y diálogos complejos. Controla cierre con ESC, backdrop blur, bloqueo de scroll y diversos anchos.

```tsx
<Modal
  isOpen={isOpen}
  onClose={onClose}
  size="lg" // 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | 'full'
>
  <Modal.Header
    title="Novo Lançamento Contábil"
    subtitle="Preencha os dados oficiais do movimento de caixa ou banco."
    icon={<Receipt className="w-5 h-5 text-[#462371]" />}
    onClose={onClose}
  />
  <Modal.Body>
    <div className="space-y-4">
      {/* Campos de formulario con FormField */}
    </div>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="outline" size="md" onClick={onClose} disabled={isSubmitting}>
      Cancelar
    </Button>
    <Button variant="primary" size="md" type="submit" isLoading={isSubmitting}>
      Salvar Lançamento
    </Button>
  </Modal.Footer>
</Modal>
```

> [!IMPORTANT]
> **Patrón Único y Obligatorio para Pies de Modales (`Modal.Footer`):**
> 1. **Contenedor Oficial:** Todo modal debe cerrar con `<Modal.Footer>` acoplado en la base del modal, fuera de `Modal.Body`. Queda terminantemente prohibido colocar botones de acción en `div` sueltos al final de `Modal.Body`.
> 2. **Tamaño Estándar Unificado:** Todos los botones dentro de `<Modal.Footer>` deben usar obligatoriamente **`size="md"`** (altura 42px, `px-4 py-2.5 text-xs font-bold rounded-xl`). Jamás usar `size="sm"` en modales.
> 3. **Variantes:** El botón de cancelar o cerrar debe ser **`variant="outline"`** (jamás `ghost`); el botón de confirmación o guardado debe ser **`variant="primary"`** (o semántico como `danger` para eliminar).
> 4. **Formularios con pestañas o subcomponentes:** Cuando el formulario esté dividido en subcomponentes dentro de `Modal.Body`, asignar un `id` al `<form id="...">` y vincular el botón del footer mediante `form="..."` (`<Button type="submit" form="form-id" ...>`).

---

## 4. Estándares Financieros y Manejo de Divisas

**Regla fija para reportes:** todos los importes y resultados negativos deben mostrarse en rojo (`text-rose-600 dark:text-rose-400`) en tarjetas, tablas, proyecciones y detalles. Utiliza `negativeAmountClass(amount)` de `src/lib/formatters.ts` para aplicar esta regla según el valor numérico mostrado. El cero y los valores positivos conservan su estilo habitual; el signo debe permanecer visible.

El módulo [`src/lib/formatters.ts`](file:///Users/angelbejarano/Develop/gloria_finance/gloria_finance_erp/src/lib/formatters.ts) proporciona los métodos obligatorios para formateo contable:

### 4.1. Resolución y Normalización de Símbolos

```typescript
import { resolveCurrencySymbol, isSameCurrency, formatCurrency } from '../lib/formatters';

// Resuelve a símbolo visual estándar ("R$", "$", "€", "Bs")
const symbol = resolveCurrencySymbol(church.currency || church.symbolFormatMoney); // -> "R$"

// Compara si dos divisas son equivalentes (e.g. "R$" y "BRL" -> true, "$" y "R$" -> false)
const match = isSameCurrency(account.symbol, church.currency);
```

### 4.2. Regla Fundamental de "Disponibilidade Total"

> [!IMPORTANT]
> **Nunca sumes balances de cuentas con divisas distintas.**
> Siempre debes filtrar las cuentas que correspondan a la moneda base de la iglesia logueada antes de calcular totales consolidados:

```typescript
const defaultSymbol = resolveCurrencySymbol(church.currency || church.symbolFormatMoney || 'R$');

const defaultAccounts = availabilityAccounts.filter((a) =>
  isSameCurrency(a.symbol || defaultSymbol, defaultSymbol)
);

const totalBalance = defaultAccounts.reduce((sum, a) => sum + (a.balance || 0), 0);
```

### 4.3. Normalización de Fechas para la API

> [!NOTE]
> La API de Gloria Finance exige parámetros de fecha en formato estricto `YYYY-MM-DD` (sin timestamps ISO `T00:00:00.000Z`).

Utiliza siempre [`formatToApiDate`](file:///Users/angelbejarano/Develop/gloria_finance/gloria_finance_erp/src/lib/formatters.ts):

```typescript
import { formatToApiDate } from '../lib/formatters';

const cleanStart = formatToApiDate(filters.startDate); // "2026-11-01"
const cleanEnd = formatToApiDate(filters.endDate);     // "2026-11-30"
```

---

## 5. Reglas Estrictas para Desarrolladores y Agentes

Para mantener la integridad visual y la calidad del código, se deben acatar las siguientes reglas:

1. **Cero etiquetas de formulario nativas sueltas:**
   - ❌ `<button className="px-3 py-1 bg-purple-700 text-white rounded">`
   - ✅ `<Button variant="primary" size="sm">`
   - ❌ `<input type="text" className="border rounded p-2" />`
   - ✅ `<FormField label="..."><Input ... /></FormField>`
2. **Cero modales creados ad-hoc con `fixed inset-0`:**
   - ❌ Armar un `div` con `fixed inset-0 z-50 bg-black/50` en cada vista.
   - ✅ Utilizar `<Modal>` con `Modal.Header`, `Modal.Body` y `Modal.Footer`, o `<ConfirmDialog>` para confirmaciones.
3. **No utilizar `useEffect` innecesarios para estado derivado o UI:**
   - Respetar la skill [`react-no-use-effect`](file:///Users/angelbejarano/Develop/gloria_finance/gloria_finance_erp/.agents/skills/react-no-use-effect/SKILL.md). Calcular estados con `useMemo` o en los handlers de eventos.
4. **Respetar el modo oscuro en todos los nuevos componentes:**
   - Siempre acompañar cada fondo claro con su contraparte oscura (`bg-white dark:bg-slate-900`, `text-slate-900 dark:text-white`, `border-slate-200/80 dark:border-slate-800`).
5. **Revisar el UI Kit interactivo:**
   - Antes de crear una nueva variante visual, consulta [`/ui-kit`](file:///Users/angelbejarano/Develop/gloria_finance/gloria_finance_erp/src/pages/UiKitPage.tsx) para verificar los componentes disponibles.

---

## 6. Showcase Interactivo en Vivo

El proyecto cuenta con un catálogo interactivo completo del Design System montado en [`src/pages/UiKitPage.tsx`](file:///Users/angelbejarano/Develop/gloria_finance/gloria_finance_erp/src/pages/UiKitPage.tsx), accesible en la ruta:

```
http://localhost:3000/ui-kit
```

En este catálogo se pueden probar en tiempo real:
- Todas las variantes y tamaños de `Button` y `Badge`.
- Controles de formulario interactivos con validación de error (`Input`, `Select`, `Textarea`, `Checkbox`, `Switch`, `MoneyInput`, `SearchInput`).
- Modales interactivos en todos sus tamaños (`sm` a `full`).
- Diálogos de confirmación (`ConfirmDialog`) con simulación de llamadas asíncronas.
- Tablas orquestadas con filtros y paginación en vivo (`DataTable`).
- Tarjetas de KPI (`StatCard`) con comparativas de tendencia mensual.
