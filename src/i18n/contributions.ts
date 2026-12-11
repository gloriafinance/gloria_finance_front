import type { SupportedLang } from './translations';

export interface ContributionCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  filters: {
    member: string;
    memberPlaceholder: string;
    allMembers: string;
    status: string;
    allStatuses: string;
    startDate: string;
    endDate: string;
    clear: string;
    invalidRange: string;
  };
  table: {
    date: string;
    member: string;
    concept: string;
    account: string;
    amount: string;
    status: string;
    actions: string;
    view: string;
    loading: string;
    emptyTitle: string;
    emptyDescription: string;
    errorTitle: string;
    errorDescription: string;
    retry: string;
    results: string;
    refresh: string;
    page: string;
    perPage: string;
  };
  statuses: Record<string, string>;
  detail: {
    title: string;
    subtitle: string;
    member: string;
    concept: string;
    account: string;
    date: string;
    amount: string;
    status: string;
    id: string;
    receipt: string;
    viewReceipt: string;
    noReceipt: string;
    close: string;
    loading: string;
    error: string;
    retry: string;
    notFound: string;
  };
}

export const contributionCopy: Record<SupportedLang, ContributionCopy> = {
  'pt-BR': {
    eyebrow: 'Tesouraria',
    title: 'Contribuições',
    subtitle:
      'Acompanhe as contribuições registradas pelos membros, filtre por irmão, situação ou período e consulte o comprovante.',
    filters: {
      member: 'Irmão',
      memberPlaceholder: 'Selecione um irmão',
      allMembers: 'Todos os irmãos',
      status: 'Situação',
      allStatuses: 'Todas as situações',
      startDate: 'Data inicial',
      endDate: 'Data final',
      clear: 'Limpar filtros',
      invalidRange: 'A data inicial não pode ser posterior à data final.',
    },
    table: {
      date: 'Data',
      member: 'Irmão',
      concept: 'Conceito',
      account: 'Conta',
      amount: 'Valor',
      status: 'Situação',
      actions: 'Ações',
      view: 'Ver',
      loading: 'Carregando contribuições...',
      emptyTitle: 'Nenhuma contribuição encontrada',
      emptyDescription:
        'Ajuste os filtros ou aguarde novos registros de contribuições.',
      errorTitle: 'Não foi possível carregar as contribuições',
      errorDescription: 'Tente novamente em alguns instantes.',
      retry: 'Tentar novamente',
      results: 'contribuições',
      refresh: 'Atualizar',
      page: 'Página',
      perPage: 'Registros por página:',
    },
    statuses: {
      PROCESSED: 'Processada',
      PENDING_VERIFICATION: 'Pendente de verificação',
      REJECTED: 'Rejeitada',
      REFUNDED: 'Reembolsada',
    },
    detail: {
      title: 'Detalhe da contribuição',
      subtitle: 'Informações registradas e comprovante da contribuição.',
      member: 'Irmão',
      concept: 'Conceito',
      account: 'Conta de disponibilidade',
      date: 'Data',
      amount: 'Valor',
      status: 'Situação',
      id: 'Identificador',
      receipt: 'Comprovante',
      viewReceipt: 'Ver comprovante',
      noReceipt: 'Sem comprovante anexado.',
      close: 'Fechar',
      loading: 'Carregando contribuição...',
      error: 'Não foi possível carregar o detalhe da contribuição.',
      retry: 'Tentar novamente',
      notFound: 'Contribuição não encontrada.',
    },
  },
  es: {
    eyebrow: 'Tesorería',
    title: 'Contribuciones',
    subtitle:
      'Consulta las contribuciones registradas por los miembros, filtra por hermano, estado o período y revisa el comprobante.',
    filters: {
      member: 'Hermano',
      memberPlaceholder: 'Selecciona un hermano',
      allMembers: 'Todos los hermanos',
      status: 'Estado',
      allStatuses: 'Todos los estados',
      startDate: 'Fecha inicial',
      endDate: 'Fecha final',
      clear: 'Limpiar filtros',
      invalidRange: 'La fecha inicial no puede ser posterior a la fecha final.',
    },
    table: {
      date: 'Fecha',
      member: 'Hermano',
      concept: 'Concepto',
      account: 'Cuenta',
      amount: 'Monto',
      status: 'Estado',
      actions: 'Acciones',
      view: 'Ver',
      loading: 'Cargando contribuciones...',
      emptyTitle: 'No se encontraron contribuciones',
      emptyDescription:
        'Ajusta los filtros o espera nuevos registros de contribuciones.',
      errorTitle: 'No se pudieron cargar las contribuciones',
      errorDescription: 'Inténtalo de nuevo en unos instantes.',
      retry: 'Intentar de nuevo',
      results: 'contribuciones',
      refresh: 'Actualizar',
      page: 'Página',
      perPage: 'Registros por página:',
    },
    statuses: {
      PROCESSED: 'Procesada',
      PENDING_VERIFICATION: 'Pendiente de verificación',
      REJECTED: 'Rechazada',
      REFUNDED: 'Reembolsada',
    },
    detail: {
      title: 'Detalle de la contribución',
      subtitle: 'Información registrada y comprobante de la contribución.',
      member: 'Hermano',
      concept: 'Concepto',
      account: 'Cuenta de disponibilidad',
      date: 'Fecha',
      amount: 'Monto',
      status: 'Estado',
      id: 'Identificador',
      receipt: 'Comprobante',
      viewReceipt: 'Ver comprobante',
      noReceipt: 'Sin comprobante adjunto.',
      close: 'Cerrar',
      loading: 'Cargando contribución...',
      error: 'No se pudo cargar el detalle de la contribución.',
      retry: 'Intentar de nuevo',
      notFound: 'Contribución no encontrada.',
    },
  },
  en: {
    eyebrow: 'Treasury',
    title: 'Contributions',
    subtitle:
      'Track contributions recorded by members, filter by member, status or period, and review the receipt.',
    filters: {
      member: 'Member',
      memberPlaceholder: 'Select a member',
      allMembers: 'All members',
      status: 'Status',
      allStatuses: 'All statuses',
      startDate: 'Start date',
      endDate: 'End date',
      clear: 'Clear filters',
      invalidRange: 'The start date cannot be later than the end date.',
    },
    table: {
      date: 'Date',
      member: 'Member',
      concept: 'Concept',
      account: 'Account',
      amount: 'Amount',
      status: 'Status',
      actions: 'Actions',
      view: 'View',
      loading: 'Loading contributions...',
      emptyTitle: 'No contributions found',
      emptyDescription:
        'Adjust the filters or wait for new contribution records.',
      errorTitle: 'Could not load contributions',
      errorDescription: 'Please try again in a moment.',
      retry: 'Try again',
      results: 'contributions',
      refresh: 'Refresh',
      page: 'Page',
      perPage: 'Rows per page:',
    },
    statuses: {
      PROCESSED: 'Processed',
      PENDING_VERIFICATION: 'Pending verification',
      REJECTED: 'Rejected',
      REFUNDED: 'Refunded',
    },
    detail: {
      title: 'Contribution detail',
      subtitle: 'Recorded information and contribution receipt.',
      member: 'Member',
      concept: 'Concept',
      account: 'Availability account',
      date: 'Date',
      amount: 'Amount',
      status: 'Status',
      id: 'Identifier',
      receipt: 'Receipt',
      viewReceipt: 'View receipt',
      noReceipt: 'No receipt attached.',
      close: 'Close',
      loading: 'Loading contribution...',
      error: 'Could not load the contribution detail.',
      retry: 'Try again',
      notFound: 'Contribution not found.',
    },
  },
};
