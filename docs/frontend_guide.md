# Front-End Guide — Gloria Finance ERP

Guía oficial de estándares y patrones de desarrollo para **Gloria Finance ERP**.

---

## 1. Objetivo y Alcance

Este documento define las reglas mandatorias de arquitectura, UX y UI para todos los desarrolladores y agentes de inteligencia artificial que construyan o modifiquen vistas en este proyecto:

- **Dominio contable y eclesiástico:** Iglesias locales, Libro Mayor, Compras, Proveedores, Cuentas por Pagar/Cobrar, Conciliaciones PIX, Membresía y Reportes.
- **Uso estricto de Design System Primitives:** Prohibido estilizar elementos HTML nativos ad-hoc; todo debe consumir `src/components/ui/`.
- **Doble estándar de listados:**
  - Vistas **financieras y contables** usan **`DataTable`** (tablas de alta densidad).
  - Vistas **no financieras** (como `/members`, directorio de miembros, escalas, devocional) usan **Grid de Cards**.
- **Contrato de API y Paginación unificada:** Estandarización sobre el contrato de Gloria Finance API (`count`, `nextPag`, `results`).
- **Contexto multitenant eclesiástico:** Toda operación pertenece a la iglesia logueada (`churchId`) y respeta su divisa oficial (`symbolFormatMoney`).

---

## 2. Principios de Arquitectura Frontend

### 2.1. Composición y Responsabilidad Única

- **`src/pages/` (Orquestación):**
  - Coordina la ruta, los parámetros de URL, los queries de React Query, el estado de modales y la navegación.
  - **No permitido:** Llenar el archivo de ruta con JSX gigantesco, formularios embebidos de 500 líneas o cálculos de dominio directos.
- **`src/components/` (Vistas y Bloques Visuales):**
  - Encapsulan la presentación limpia de la pantalla (ej. `FinancialRecordsView`, `PurchasesView`, `MembersView`) y sus subcomponentes modulares (`RecordsTable`, `RecordsFiltersBar`).
- **`src/hooks/` (Controladores y React Query):**
  - Concentran llamadas a la API remota, mutaciones, invalidaciones de caché y estado asíncrono (ej. `useFinancialRecordsQuery`, `usePurchasesQuery`).
- **`src/services/` (Clientes HTTP):**
  - Módulos puros que realizan el `fetch` contra Gloria Finance API inyectando el token JWT Bearer (ej. `financialRecordsApiService.ts`, `purchaseApiService.ts`).
- **`src/lib/` (Lógica de Dominio y Helpers):**
  - Funciones puras de formateo contable, validación y normalización (ej. `formatters.ts`, `dashboardMetrics.ts`).

---

## 3. Paradigma de Componentes: Design System Primitives (MANDATORIO)

El agente y los desarrolladores **deben utilizar exclusivamente las primitivas del Gloria Design System** exportadas desde `src/components/ui/` (ver detalles en [`docs/design-system.md`](design-system.md)).

### ❌ NO PERMITIDO (Anti-patrones):

```tsx
// ❌ PROHIBIDO: Botones nativos con clases arbitrarias
<button className="px-4 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800">
  Novo Lançamento
</button>

// ❌ PROHIBIDO: Spans manuales para badges o estados
<span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
  Compensado
</span>

// ❌ PROHIBIDO: Inputs nativos sueltos sin label ni estados
<input type="text" className="border border-gray-300 rounded p-2" placeholder="..." />

// ❌ PROHIBIDO: Modales manuales armados con divs flotantes
<div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center">...</div>
```

### ✅ MANDATORIO (Uso de Primitivas):

```tsx
import {
  Button,
  Badge,
  FormField,
  Input,
  Select,
  Textarea,
  Checkbox,
  Switch,
  MoneyInput,
  SearchInput,
  DataTable,
  Modal,
  ConfirmDialog,
  PageHeader,
  StatCard,
  StatGrid,
} from '../components/ui';

// ✅ Botón oficial accesible con soporte de estado de carga
<Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} isLoading={isSubmitting}>
  Novo Lançamento
</Button>

// ✅ Badge oficial de estado contable
<Badge variant="success" size="sm">
  Compensado
</Badge>

// ✅ Input integrado con FormField (label, error, hint y accesibilidad)
<FormField label="Descrição" required error={errors.description}>
  <Input
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    placeholder="Ex: Pagamento de material de limpeza"
    leftIcon={<FileText className="w-4 h-4" />}
  />
</FormField>
```

Regra prática:

- se o arquivo mistura UI, validação, chamadas de API e transformação de dados, ele está grande demais
- se uma tela precisa ser lida de cima para baixo para entender comportamento complexo, ela deve ser dividida

Quando um fluxo crescer demais para uma única página:

- extrair um controller hook para coordenar a tela
- extrair subcomponentes para formulário, listagem, detalhe ou drawer
- manter a página como ponto de composição, não como depósito de lógica
---

## 4. Estándar de Listados: Tablas Financieras vs. Cards Operativos

La interfaz distingue claramente entre datos estrictamente numéricos/contables y datos de personas o catálogos operativos:

### 4.1. Vistas Financieras y Contables: `DataTable`

Aplica para:

- **Libro Mayor / Razão** (`/records`)
- **Compras y Facturas** (`/purchases`)
- **Contas a Pagar y Contas a Receber** (`/commitments`)
- **Conciliación de Cuentas Bancarias**

**Reglas de la tabla contable:**

- Todo el listado se aloja dentro del contenedor unificado `<DataTable>`.
- Las cifras monetarias utilizan tipografía monoespaciada tabular (`font-mono tabular-nums`) alineadas a la derecha (`align="right"`).
- Incluye barra de herramientas superior (`DataTable.Toolbar`) para búsqueda y filtros rápidos.
- Incluye paginación acoplada al fondo (`DataTable.Pagination`).

```tsx
<DataTable
  toolbar={
    <div className="flex items-center justify-between gap-3 w-full">
      <SearchInput value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="flex items-center gap-2">
        {/* Filtros de cuenta, tipo o fecha */}
      </div>
    </div>
  }
  pagination={<DataTable.Pagination ... />}
>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Data</TableHead>
        <TableHead>Conceito</TableHead>
        <TableHead>Conta</TableHead>
        <TableHead align="right">Valor</TableHead>
        <TableHead align="center">Status</TableHead>
        <TableHead align="center">Ações</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {/* TableRow y TableCell */}
    </TableBody>
  </Table>
</DataTable>
```

### 4.2. Vistas No Financieras: Grid de Cards

Aplica para:

- **Directorio de Miembros y Diezmistas** (`/members`)
- **Patrimonio y Activos Físicos** (`/patrimony`)
- **Escalas Pastorales y Ministeriales** (`/schedule`)
- **Devocionales y Reflexiones** (`/devotional`)

**Reglas del Grid de Cards:**

- Distribución responsiva: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4`.
- Cada tarjeta encapsula un registro con:
  - Avatar o icono identificador.
  - Título / Nombre destacado y subtítulo secundario (cargo, ministerio, código).
  - Pastilla de estado ([`Badge`](#badge)).
  - Metadatos esenciales (teléfono, email, fecha de ingreso).
  - Barra de acciones inferior con botones compactos ([`Button size="xs"`](#button)).
- La paginación se ubica inmediatamente debajo de la cuadrícula de tarjetas, utilizando el mismo componente de paginación estándar.

---

## 5. Contrato de API de Gloria Finance y Paginación

### 5.1. Formato Real de Respuesta de la API

Los endpoints de listado del backend de Gloria Finance (como `GET /api/v1/finance/financial-record` o `GET /api/v1/purchase`) devuelven el siguiente contrato JSON:

```json
{
  "count": 931,
  "nextPag": 2,
  "results": [
    {
      "financialRecordId": "urn:financialRecord:9c3ed9a6-b5a6-4579-be1f-e4aebfce9eda",
      "churchId": "d6a20217-36a7-4520-99b3-f9a212191687",
      "amount": 66.99,
      "date": "2026-11-08T00:00:00.000Z",
      "type": "OUTGO",
      "voucher": "2026/11/d352039a-1826-43a0-8e27-9ce793444474.pdf",
      "availabilityAccount": {
        "availabilityAccountId": "579de68a-63c5-49ca-b644-77e2baa36ba3",
        "accountName": "Tesouro Principal",
        "accountType": "BANK",
        "symbol": "R$"
      },
      "financialConcept": {
        "financialConceptId": "urn:financialConcept:119cc3c4-c446-4137-bfc5-2c676af5e063",
        "name": "Equipamentos e Utensílios",
        "type": "PURCHASE"
      },
      "status": "VOID",
      "description": "Compra de equipamentos e utensílios para uso durável."
    }
  ]
}
```

### 5.2. Mapeo de Parámetros en el Frontend

Para consultar la API se deben enviar:

- `page`: Número entero (base 1).
- `perPage`: Cantidad de registros (default `20`).
- `startDate` y `endDate`: Siempre en formato estricto `YYYY-MM-DD` usando [`formatToApiDate()`](formatters.ts).

Y a partir de la respuesta del backend:

- `totalRecords = response.count ?? 0`
- `totalPages = Math.max(1, Math.ceil(totalRecords / perPage))`
- `hasMore = Boolean(response.nextPag && response.nextPag > 0)`

### 5.3. Estándar Visual de Paginación (Referencia `/records`)

**Todo listado debe implementar el paginador idéntico al de `/records`:**

```tsx
<DataTable.Pagination
  currentPage={currentPage}
  totalPages={Math.max(1, Math.ceil(totalRecords / perPage))}
  totalItems={totalRecords}
  itemsPerPage={perPage}
  onPageChange={(newPage) => setCurrentPage(newPage)}
  onItemsPerPageChange={(newPerPage) => {
    setPerPage(newPerPage);
    setCurrentPage(1); // Reiniciar a página 1 al cambiar tamaño
  }}
  itemsLabel="lançamentos"
  pageLabel="Página"
  perPageLabel="Linhas por página"
/>
```

**Elementos obligatorios en la UI:**

1. **Conteo dinámico:** `"Mostrando 1 a 20 de 931 lançamentos"`.
2. **Selector de filas por página:** Menú desplegable con opciones `[10, 20, 50, 100]`.
3. **Navegación numérica completa:**
   - Botón anterior `<` (deshabilitado en página 1).
   - Botones de número de página `1, 2, 3 ... 47`.
   - Botón siguiente `>` (deshabilitado en la última página).

---

## 6. Contexto Multitenant y Divisas

En todos los reportes financieros, mostrar en rojo los valores negativos mediante `negativeAmountClass()` de `src/lib/formatters.ts`, incluyendo resúmenes, tablas, proyecciones y detalles. Conservar el signo visible y los estilos normales para cero y valores positivos.

### 6.1. Iglesia Conectada (`churchSession`)

- La iglesia local activa se obtiene de la sesión autenticada en `useAuthStore` (`churchSession.churchId`).
- Toda mutación o filtro debe incluir `churchId: churchSession.churchId`.

### 6.2. Moneda Base de la Iglesia

- Al iniciar sesión, la iglesia define su símbolo por defecto en `symbolFormatMoney` (ej. `"R$"`).
- Se resuelve con [`resolveCurrencySymbol()`](formatters.ts) y [`isSameCurrency()`](formatters.ts).
- **Regla estricta:** Ningún KPI de "Disponibilidade Total" o consolidado puede sumar balances de cuentas con símbolos distintos al oficial de la iglesia. Las cuentas en divisas secundarias se detallan de forma independiente.

---

## 7. Formularios y Diálogos

### 7.1. Criterios de Formularios

- Todo campo debe estar contenido en un `<FormField>`.
- Labels en mayúsculas pequeñas, con asterisco rojo (`*`) si es requerido.
- Inputs con placeholders realistas (ej. `"Ex: Dízimo Oferta de Culto"`).
- Importes numéricos formateados con `<MoneyInput>`.
- Acciones al pie: Botón secundario (`variant="outline"`) a la izquierda y primario (`variant="primary"`) a la derecha con spinner de carga (`isLoading`).

### 7.2. Modales Compuestos

- Utilizar exclusivamente el componente unificado `<Modal>` con su estructura:
  - `<Modal.Header title="..." subtitle="..." icon={...} onClose={...} />`
  - `<Modal.Body>{children}</Modal.Body>`
  - `<Modal.Footer>{actions}</Modal.Footer>`
- Para advertencias o anulaciones irreversibles, usar `<ConfirmDialog>` con `variant="danger"`.

---

## 8. Checklist Obligatorio Antes de Cerrar una Tarea

Antes de entregar cualquier cambio en el frontend, verificar:

- [ ] ¿Se utilizaron las primitivas de `src/components/ui/` sin etiquetas HTML sueltas?
- [ ] ¿El listado financiero usa `DataTable` con columnas alineadas y montos en `font-mono`?
- [ ] ¿Si es una vista de personas o catálogo (ej. `/members`), usa la cuadrícula de Cards?
- [ ] ¿La paginación respeta el contrato `count`, `perPage` y los botones numéricos de `/records`?
- [ ] ¿Los filtros de fecha envían `YYYY-MM-DD` sin timestamps ISO?
- [ ] ¿El cálculo de totales respeta la divisa oficial de la iglesia sin mezclar monedas?
- [ ] ¿Se verificaron los estados de carga (`isLoading`), error y estado vacío (`EmptyState`)?
- [ ] ¿Compiló con 0 errores ejecutando `npx tsc --noEmit && npm run build`?
