import React, { useState } from 'react';
import {
  Palette,
  Sparkles,
  Plus,
  Download,
  Trash2,
  Calendar,
  Building2,
  Layers,
  Filter,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Receipt,
  FileText,
  Search,
  ExternalLink,
  Sliders,
  ChevronDown,
} from 'lucide-react';
import {
  PageHeader,
  PageHeaderAction,
  Button,
  Badge,
  Input,
  Select,
  Textarea,
  Checkbox,
  Switch,
  FormField,
  MoneyInput,
  StatCard,
  StatGrid,
  UnderlineTabs,
  DataTable,
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Modal,
  ModalSize,
  ConfirmDialog,
  EmptyState,
  LoadingState,
} from '../components/ui';

export const UiKitPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'forms' | 'buttons' | 'tables' | 'modals'>('all');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [modalDemoSize, setModalDemoSize] = useState<ModalSize>('md');
  const [isDangerDialogOpen, setIsDangerDialogOpen] = useState(false);
  const [isWarningDialogOpen, setIsWarningDialogOpen] = useState(false);
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
  const [isDialogLoading, setIsDialogLoading] = useState(false);

  // Form states for live testing
  const [sampleText, setSampleText] = useState('Dízimo Congregacional');
  const [sampleSelect, setSampleSelect] = useState('INCOME');
  const [sampleMoney, setSampleMoney] = useState('1500,00');
  const [sampleMoneyNum, setSampleMoneyNum] = useState(1500);
  const [sampleCheckbox, setSampleCheckbox] = useState(true);
  const [sampleSwitch, setSampleSwitch] = useState(true);
  const [sampleTextarea, setSampleTextarea] = useState('Observaciones del asiento contable auditado.');

  // Table states
  const [tablePage, setTablePage] = useState(1);
  const [tablePerPage, setTablePerPage] = useState(5);

  const sampleTableData = [
    {
      id: '1',
      date: '04/11/2026',
      concept: 'Dízimos Regulares Culto Domingo',
      type: 'INCOME',
      account: 'Conta Principal / Asaas',
      amount: '+R$ 1.250,00',
      status: 'confirmed',
    },
    {
      id: '2',
      date: '03/11/2026',
      concept: 'Compra de Projetor Multimídia',
      type: 'OUTGO',
      account: 'Tesouro Principal',
      amount: '-R$ 890,00',
      status: 'confirmed',
    },
    {
      id: '3',
      date: '02/11/2026',
      concept: 'Ofertas Missionárias Especiais',
      type: 'INCOME',
      account: 'Conta Principal / Asaas',
      amount: '+R$ 450,00',
      status: 'pending',
    },
    {
      id: '4',
      date: '01/11/2026',
      concept: 'Pagamento de Energia Elétrica',
      type: 'OUTGO',
      account: 'Conta Operacional',
      amount: '-R$ 340,50',
      status: 'canceled',
    },
  ];

  return (
    <div className="space-y-8 font-sans pb-16">
      {/* 1. Header */}
      <PageHeader
        eyebrow="GLORIA FINANCE ERP · DESIGN SYSTEM"
        title="Catálogo de Componentes UI (GDS)"
        subtitle="Biblioteca oficial de tokens, átomos, moléculas y organismos para la construcción consistente de interfaces."
        icon={<Palette className="w-5 h-5 text-[#462371] dark:text-purple-300" />}
        actions={
          <PageHeaderAction
            variant="primary"
            icon={<Sparkles className="w-4 h-4 text-[#FF9E01]" />}
            onClick={() => setIsDemoModalOpen(true)}
          >
            Probar Modal GDS
          </PageHeaderAction>
        }
      />

      {/* 2. Navigation Tabs */}
      <UnderlineTabs<'all' | 'forms' | 'buttons' | 'tables' | 'modals'>
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'all', label: 'Todos los Componentes' },
          { id: 'forms', label: 'Formularios & Inputs' },
          { id: 'buttons', label: 'Botones & Badges' },
          { id: 'tables', label: 'Tablas & KPIs' },
          { id: 'modals', label: 'Modales & Diálogos' },
        ]}
      />

      {/* 3. Brand Tokens & Color Palette */}
      {(activeTab === 'all' || activeTab === 'buttons') && (
        <section className="space-y-3">
          <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#462371]" />
            1. Tokens de Color Oficiales
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-[#462371] text-white shadow-sm space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-purple-200">Primary / Base</span>
              <p className="font-black text-sm">Roxo Glória</p>
              <code className="text-xs font-mono font-bold text-amber-300">#462371</code>
            </div>

            <div className="p-4 rounded-2xl bg-[#321856] text-white shadow-sm space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-purple-200">Primary Dark</span>
              <p className="font-black text-sm">Hover & Emphasis</p>
              <code className="text-xs font-mono font-bold text-purple-300">#321856</code>
            </div>

            <div className="p-4 rounded-2xl bg-[#3bd501] text-slate-950 shadow-sm space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-950/70">Accent / Green</span>
              <p className="font-black text-sm">Verde Esperança</p>
              <code className="text-xs font-mono font-bold text-emerald-950">#3bd501</code>
            </div>

            <div className="p-4 rounded-2xl bg-[#FF9E01] text-[#321856] shadow-sm space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#321856]/70">Accent / Orange</span>
              <p className="font-black text-sm">Laranja Glória</p>
              <code className="text-xs font-mono font-bold text-[#321856]">#FF9E01</code>
            </div>
          </div>
        </section>
      )}

      {/* 4. Buttons Section */}
      {(activeTab === 'all' || activeTab === 'buttons') && (
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-5">
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
              2. Botones & Variantes (`Button`)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Variantes estandarizadas con alturas uniformes, estados hover/active y halo de foco de marca.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="md" icon={<Plus className="w-4 h-4" />}>
              Primary Button
            </Button>
            <Button variant="secondary" size="md">
              Secondary
            </Button>
            <Button variant="outline" size="md" icon={<Download className="w-4 h-4" />}>
              Outline
            </Button>
            <Button
              variant="outline"
              size="md"
              icon={<Download className="w-4 h-4" />}
              rightIcon={<ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
            >
              Exportar
            </Button>
            <Button variant="ghost" size="md">
              Ghost Button
            </Button>
            <Button variant="danger" size="md" icon={<Trash2 className="w-4 h-4" />}>
              Danger Action
            </Button>
            <Button variant="success" size="md" icon={<CheckCircle2 className="w-4 h-4" />}>
              Success Action
            </Button>
            <Button variant="primary" size="md" isLoading={true}>
              Cargando...
            </Button>
            <Button variant="primary" size="md" disabled={true}>
              Disabled
            </Button>
          </div>

          {/* Sizes */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold text-slate-400 mr-2">Tamaños:</span>
            <Button variant="primary" size="xs">Size XS</Button>
            <Button variant="primary" size="sm">Size SM</Button>
            <Button variant="primary" size="md">Size MD (Default)</Button>
            <Button variant="primary" size="lg">Size LG</Button>
          </div>
        </section>
      )}

      {/* 5. Badges & Status Pills */}
      {(activeTab === 'all' || activeTab === 'buttons') && (
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
              3. Badges & Estados Financieros (`Badge`)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Pastillas semánticas con bordes definidos y alineación geométrica consistente.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="purple">Roxo Glória</Badge>
            <Badge variant="success">Compensado / Éxito</Badge>
            <Badge variant="warning">Pendente / Revisión</Badge>
            <Badge variant="danger">Vencido / Error</Badge>
            <Badge variant="info">Auditoría / Info</Badge>
            <Badge variant="neutral">Cancelado / Neutro</Badge>
            <Badge variant="outline">Esboço / Outline</Badge>
          </div>
        </section>
      )}

      {/* 6. Form Controls */}
      {(activeTab === 'all' || activeTab === 'forms') && (
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-6">
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
              4. Primitivas de Formulario (`FormField`, `Input`, `Select`, `MoneyInput`)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Controles con alturas alineadas (`h-10`), dark mode nativo y validación visual.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Input with Icon & Clear */}
            <FormField
              label="Concepto Contable"
              required
              hint="Texto descriptivo para trazabilidad bancaria"
            >
              <Input
                value={sampleText}
                onChange={(e) => setSampleText(e.target.value)}
                leftIcon={<Layers className="w-4 h-4 text-[#462371] dark:text-purple-400" />}
                clearable
                onClear={() => setSampleText('')}
                placeholder="Ej: Dízimos regulares..."
              />
            </FormField>

            {/* Select Primitive */}
            <FormField
              label="Tipo de Movimiento"
              required
              tooltip="Categorización según el plan contable oficial"
            >
              <Select
                value={sampleSelect}
                onChange={(e) => setSampleSelect(e.target.value)}
                leftIcon={<Filter className="w-4 h-4 text-[#462371] dark:text-purple-400" />}
              >
                <option value="INCOME">Entrada (Receita)</option>
                <option value="OUTGO">Saída (Despesa)</option>
                <option value="PURCHASE">Compra de Ativos</option>
                <option value="TRANSFER">Transferência Interna</option>
              </Select>
            </FormField>

            {/* MoneyInput */}
            <FormField label="Valor Monetario" required tooltip="Formato numérico con máscara fiat">
              <MoneyInput
                value={sampleMoney}
                onChange={(formatted, num) => {
                  setSampleMoney(formatted);
                  setSampleMoneyNum(num);
                }}
                currencySymbol="R$"
              />
            </FormField>

            {/* Date Input */}
            <FormField label="Fecha del Asiento" required>
              <Input
                type="date"
                defaultValue="2026-11-04"
                leftIcon={<Calendar className="w-4 h-4 text-[#462371] dark:text-purple-400" />}
              />
            </FormField>

            {/* Input with Error State */}
            <FormField
              label="Campo con Error de Validación"
              required
              error="El importe supera el límite autorizado para la cuenta."
            >
              <Input
                hasError
                defaultValue="Valor inválido"
                leftIcon={<AlertTriangle className="w-4 h-4 text-rose-500" />}
              />
            </FormField>

            {/* Checkbox and Switch */}
            <div className="space-y-4 pt-1">
              <Checkbox
                checked={sampleCheckbox}
                onChange={(e) => setSampleCheckbox(e.target.checked)}
                label="Conciliación Automática"
                description="Verificar contra extracto bancario Asaas"
              />

              <Switch
                checked={sampleSwitch}
                onChange={setSampleSwitch}
                label="Notificar por Gloria AI"
                description="Enviar alerta instantánea al tesorero"
              />
            </div>
          </div>

          {/* Textarea */}
          <FormField label="Notas y Justificación Contable">
            <Textarea
              rows={3}
              value={sampleTextarea}
              onChange={(e) => setSampleTextarea(e.target.value)}
              placeholder="Detalles adicionales del movimiento..."
            />
          </FormField>
        </section>
      )}

      {/* 7. KPIs and StatGrid */}
      {(activeTab === 'all' || activeTab === 'tables') && (
        <section className="space-y-3">
          <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
            5. Tarjetas de KPI Financiero (`StatCard`, `StatGrid`)
          </h3>
          <StatGrid columns={3}>
            <StatCard
              label="Receitas Filtradas"
              value="+R$ 2.117,89"
              variant="emerald"
              icon={<TrendingUpIcon className="w-4 h-4 text-emerald-600" />}
            />
            <StatCard
              label="Despesas Filtradas"
              value="-R$ 2.405,19"
              variant="amber"
              icon={<TrendingDownIcon className="w-4 h-4 text-[#FF9E01]" />}
            />
            <StatCard
              label="Saldo Filtrado"
              value="-R$ 287,30"
              variant="purple"
              icon={<BalanceIcon className="w-4 h-4 text-[#462371]" />}
            />
          </StatGrid>
        </section>
      )}

      {/* 8. DataTable with Integrated Docked Pagination */}
      {(activeTab === 'all' || activeTab === 'tables') && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                6. Tabla de Datos Unificada (`DataTable`)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tarjeta única con barra de herramientas, filas estilizadas y paginación acoplada en el pie.
              </p>
            </div>
            <Badge variant="purple">Docked Pagination</Badge>
          </div>

          <DataTable
            toolbar={
              <>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-slate-800 dark:text-slate-100">
                    Últimos Asientos Conciliados
                  </span>
                  <Badge variant="neutral">4 registros</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="xs" icon={<Download className="w-3.5 h-3.5" />}>
                    Exportar
                  </Button>
                </div>
              </>
            }
            pagination={
              <DataTable.Pagination
                currentPage={tablePage}
                totalPages={3}
                totalItems={12}
                itemsPerPage={tablePerPage}
                onPageChange={setTablePage}
                onItemsPerPageChange={setTablePerPage}
              />
            }
          >
            <Table>
              <TableHeader>
                <tr>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Concepto / Asiento</TableHead>
                  <TableHead>Cuenta de Disponibilidad</TableHead>
                  <TableHead align="right">Monto</TableHead>
                  <TableHead align="center">Estado</TableHead>
                  <TableHead align="center">Acciones</TableHead>
                </tr>
              </TableHeader>
              <TableBody>
                {sampleTableData.map((row) => (
                  <TableRow key={row.id} isCanceled={row.status === 'canceled'}>
                    <TableCell nowrap className="font-mono text-slate-600 dark:text-slate-400 font-medium">
                      {row.date}
                    </TableCell>
                    <TableCell className="font-bold text-slate-800 dark:text-slate-200">
                      {row.concept}
                    </TableCell>
                    <TableCell nowrap className="text-slate-600 dark:text-slate-300">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#462371]" />
                        <span>{row.account}</span>
                      </div>
                    </TableCell>
                    <TableCell align="right" nowrap className="font-mono font-black text-xs">
                      <span className={row.type === 'INCOME' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}>
                        {row.amount}
                      </span>
                    </TableCell>
                    <TableCell align="center" nowrap>
                      {row.status === 'confirmed' ? (
                        <Badge variant="success">Compensado</Badge>
                      ) : row.status === 'pending' ? (
                        <Badge variant="warning">Pendente</Badge>
                      ) : (
                        <Badge variant="neutral">Cancelado</Badge>
                      )}
                    </TableCell>
                    <TableCell align="center" nowrap>
                      <Button variant="outline" size="xs" icon={<FileText className="w-3.5 h-3.5" />}>
                        Ver
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </DataTable>
        </section>
      )}

      {/* 7. Empty State Demo */}
      {(activeTab === 'all' || activeTab === 'tables') && (
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
          <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
            7. Estado Vacío Estándar (`EmptyState`)
          </h3>
          <EmptyState
            icon={<Receipt className="w-6 h-6" />}
            title="Nenhum lançamento encontrado"
            description="Tente ajustar os filtros de data, tipo de conta ou termo de pesquisa para visualizar outros registros."
            action={
              <Button variant="outline" size="sm" icon={<Plus className="w-3.5 h-3.5" />}>
                Limpar Filtros
              </Button>
            }
          />
        </section>
      )}

      {/* 8. Loading State Demo */}
      {(activeTab === 'all' || activeTab === 'tables') && (
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
          <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
            8. Estado de Carga Estándar (`LoadingState`)
          </h3>
          <LoadingState
            title="Cargando información..."
            description="Indicador oficial para consultas a la API mientras no hay datos para renderizar."
          />
        </section>
      )}

      {/* 9. Modals and Dialogs Section */}
      {(activeTab === 'all' || activeTab === 'modals') && (
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#462371]" />
                9. Modales de Contenido & Diálogos de Confirmación (`Modal`, `ConfirmDialog`)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Arquitectura diferenciada: `Modal` para formularios y vistas extensas; `ConfirmDialog` para confirmaciones atómicas.
              </p>
            </div>
            <Badge variant="purple">Accesibles · Escape to Close · Backdrop Blur</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1: Modal de Formulario */}
            <div className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-3 flex flex-col justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">Modal Compuesto</span>
                <h4 className="font-bold text-slate-900 dark:text-white text-xs">Formulario Completo (`size="lg"`)</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Header, Body con scroll y Footer fijo con botones de acción.
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                icon={<Sparkles className="w-3.5 h-3.5 text-[#FF9E01]" />}
                onClick={() => {
                  setModalDemoSize('lg');
                  setIsDemoModalOpen(true);
                }}
              >
                Abrir Modal Form
              </Button>
            </div>

            {/* Card 2: ConfirmDialog Danger */}
            <div className="p-4 rounded-2xl border border-rose-200/60 dark:border-rose-900/40 bg-rose-50/30 dark:bg-rose-950/20 space-y-3 flex flex-col justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">Acción Destructiva</span>
                <h4 className="font-bold text-slate-900 dark:text-white text-xs">Diálogo de Peligro (`danger`)</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Para anular asientos, excluir proveedores o descartar borradores.
                </p>
              </div>
              <Button
                variant="danger"
                size="sm"
                icon={<Trash2 className="w-3.5 h-3.5" />}
                onClick={() => setIsDangerDialogOpen(true)}
              >
                Probar Peligro
              </Button>
            </div>

            {/* Card 3: ConfirmDialog Warning */}
            <div className="p-4 rounded-2xl border border-[#FF9E01]/40 bg-[#FF9E01]/5 dark:bg-[#FF9E01]/10 space-y-3 flex flex-col justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF9E01]">Acción Sensible</span>
                <h4 className="font-bold text-slate-900 dark:text-white text-xs">Diálogo de Advertencia (`warning`)</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Para cambios sin conciliar, permisos elevados o advertencias fiscales.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-[#FF9E01] text-[#9e6200] dark:text-[#ffb333] hover:bg-[#FF9E01]/10"
                icon={<AlertCircle className="w-3.5 h-3.5 text-[#FF9E01]" />}
                onClick={() => setIsWarningDialogOpen(true)}
              >
                Probar Advertencia
              </Button>
            </div>

            {/* Card 4: ConfirmDialog Success */}
            <div className="p-4 rounded-2xl border border-[#3bd501]/40 bg-[#3bd501]/5 dark:bg-[#3bd501]/10 space-y-3 flex flex-col justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Confirmación Positiva</span>
                <h4 className="font-bold text-slate-900 dark:text-white text-xs">Diálogo de Aprobación (`success`)</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Para autorizaciones de pago, aprobación de compras o conciliación.
                </p>
              </div>
              <Button
                variant="success"
                size="sm"
                icon={<CheckCircle2 className="w-3.5 h-3.5" />}
                onClick={() => setIsSuccessDialogOpen(true)}
              >
                Probar Aprobación
              </Button>
            </div>
          </div>

          {/* Modal Sizes Scale Playground */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              Prueba de Escala de Tamaños (`ModalSize`):
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {(['sm', 'md', 'lg', 'xl', '2xl', 'full'] as ModalSize[]).map((sz) => (
                <Button
                  key={sz}
                  variant="outline"
                  size="xs"
                  onClick={() => {
                    setModalDemoSize(sz);
                    setIsDemoModalOpen(true);
                  }}
                >
                  Size: {sz.toUpperCase()}
                </Button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Demo Modal Instance */}
      <Modal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        size={modalDemoSize}
      >
        <Modal.Header
          title={`Modal Estandarizado (Tamaño: ${modalDemoSize.toUpperCase()})`}
          subtitle="Componente Modal con soporte de formulario, accesibilidad y modo oscuro"
          icon={<Sparkles className="w-5 h-5 text-[#FF9E01]" />}
          onClose={() => setIsDemoModalOpen(false)}
        />
        <Modal.Body className="space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Este modal implementa los estándares del **Gloria Design System**:
          </p>
          <ul className="list-disc list-inside text-xs text-slate-500 dark:text-slate-400 space-y-1">
            <li>Cierre automático con tecla <kbd className="font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded border border-slate-300 dark:border-slate-700">ESC</kbd>.</li>
            <li>Backdrop blur suave y animación de escala.</li>
            <li>Slots desacoplados: Modal.Header, Modal.Body y Modal.Footer.</li>
            <li>Integración perfecta con FormField, Input y Select.</li>
          </ul>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <FormField label="Campo de Prueba en Modal" required>
              <Input defaultValue="Lançamento #9c3ed9a6" />
            </FormField>
            <FormField label="Cuenta Bancaria">
              <Select defaultValue="asaas">
                <option value="asaas">Conta Principal / Asaas</option>
                <option value="caixa">Tesouro Principal</option>
              </Select>
            </FormField>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline" size="md" onClick={() => setIsDemoModalOpen(false)}>
            Cancelar
          </Button>
          <Button variant="primary" size="md" onClick={() => setIsDemoModalOpen(false)}>
            Guardar Cambios
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Danger ConfirmDialog Instance */}
      <ConfirmDialog
        isOpen={isDangerDialogOpen}
        onClose={() => setIsDangerDialogOpen(false)}
        variant="danger"
        title="Tem certeza que deseja cancelar este lançamento?"
        description="Esta ação atualizará o status contábil para CANCELADO e recalculará o saldo de disponibilidade da conta bancária imediatamente."
        confirmText="Sim, Cancelar Lançamento"
        cancelText="Voltar"
        isLoading={isDialogLoading}
        onConfirm={async () => {
          setIsDialogLoading(true);
          await new Promise((r) => setTimeout(r, 600));
          setIsDialogLoading(false);
          setIsDangerDialogOpen(false);
        }}
      >
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs space-y-1">
          <p className="font-bold text-slate-900 dark:text-white truncate">
            Compra de agua mineral para cultos
          </p>
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[11px] font-mono">
            <span>30/10/2026</span>
            <span className="font-bold text-rose-600 dark:text-rose-400">-R$ 13,79</span>
          </div>
        </div>
      </ConfirmDialog>

      {/* Warning ConfirmDialog Instance */}
      <ConfirmDialog
        isOpen={isWarningDialogOpen}
        onClose={() => setIsWarningDialogOpen(false)}
        variant="warning"
        title="Aviso de Auditoria: Período Contábil Aberto"
        description="Existem lançamentos sem comprovante fiscal anexado neste exercício. Prosseguir pode sinalizar inconformidade na conciliação bancária."
        confirmText="Prosseguir Mesmo Assim"
        cancelText="Revisar Comprovantes"
        onConfirm={() => setIsWarningDialogOpen(false)}
      />

      {/* Success ConfirmDialog Instance */}
      <ConfirmDialog
        isOpen={isSuccessDialogOpen}
        onClose={() => setIsSuccessDialogOpen(false)}
        variant="success"
        title="Aprovar Pagamento de Fornecedor?"
        description="A ordem de pagamento no valor de R$ 3.450,00 será autorizada para liquidação automática via API bancária Asaas."
        confirmText="Autorizar Pagamento"
        cancelText="Cancelar"
        onConfirm={() => setIsSuccessDialogOpen(false)}
      />
    </div>
  );
};

const TrendingUpIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);

const TrendingDownIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
    <polyline points="16 17 22 17 22 11" />
  </svg>
);

const BalanceIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="3" x2="12" y2="21" />
    <line x1="3" y1="12" x2="21" y2="12" />
  </svg>
);
