export type SupportedLang = "pt-BR" | "es" | "en";

type CategoryExplanation = {
  title: string;
  description: string;
  simple: string;
  example: string;
};

/**
 * Copy for the public member registration page reached from the invitation
 * link (`/member-registration/:token`). It is intentionally isolated from the
 * authenticated ERP copy so the page can pick its own language.
 */
export interface MemberRegistrationCopy {
  brandTagline: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  churchFallback: string;
  language: string;
  requiredNote: string;
  loading: string;
  photoSectionTitle: string;
  photoAdd: string;
  photoChange: string;
  photoHint: string;
  photoRequired: string;
  photoTooLarge: string;
  photoInvalidType: string;
  photoProcessError: string;
  personalSectionTitle: string;
  fullName: string;
  fullNamePlaceholder: string;
  fullNameRequired: string;
  phone: string;
  phonePlaceholder: string;
  phoneRequired: string;
  email: string;
  emailPlaceholder: string;
  emailInvalid: string;
  cpf: string;
  document: string;
  cpfPlaceholder: string;
  documentPlaceholder: string;
  birthdate: string;
  birthdateFuture: string;
  conversionDate: string;
  conversionDateRequired: string;
  conversionDateFuture: string;
  gender: string;
  genderPlaceholder: string;
  genderMale: string;
  genderFemale: string;
  genderNotInformed: string;
  addressTitle: string;
  addressOptional: string;
  addressStreet: string;
  addressNumber: string;
  addressComplement: string;
  addressDistrict: string;
  addressCity: string;
  addressState: string;
  addressZipCode: string;
  lgpdLabel: string;
  lgpdRequired: string;
  submit: string;
  submitting: string;
  submitErrorTitle: string;
  submitErrorGeneric: string;
  submitErrorDuplicate: string;
  submitErrorPhoto: string;
  submitErrorToken: string;
  submitErrorNetwork: string;
  successTitle: string;
  successMessage: string;
  successHint: string;
  invalidTitle: string;
  invalidMessage: string;
  loadErrorTitle: string;
  loadErrorMessage: string;
  retry: string;
  secureNote: string;
}

export interface Translations {
  common: {
    refresh: string;
    newRecord: string;
    update: string;
    actions: string;
    save: string;
    cancel: string;
    close: string;
    loading: string;
    search: string;
    all: string;
    filter: string;
    status: string;
    date: string;
    amount: string;
    concept: string;
    category: string;
    account: string;
    currency: string;
    monthOpen: string;
    monthClosed: string;
    mainHeadquarters: string;
  };
  login: {
    language: string;
    heroEyebrow: string;
    heroTitle: string;
    heroDescription: string;
    featureAccounting: string;
    featureMulticurrency: string;
    featureIntegrations: string;
    scriptureQuote: string;
    scriptureReference: string;
    securityNote: string;
    taxIdLabel: string;
    themeLight: string;
    themeDark: string;
    portalLabel: string;
    title: string;
    apiDescription: string;
    email: string;
    emailPlaceholder: string;
    password: string;
    passwordPlaceholder: string;
    forgotPassword: string;
    showPassword: string;
    hidePassword: string;
    submit: string;
    submitting: string;
    emptyEmail: string;
    emptyPassword: string;
    invalidCredentials: string;
    serverError: string;
    tryAgain: string;
    connectionError: string;
    success: string;
    contactPrompt: string;
    contactAdministrator: string;
    copyright: string;
    developedBy: string;
    rightsReserved: string;
    recoveryTitle: string;
    recoveryInstructions: string;
    recoveryInstructionsSuffix: string;
    recoveryHelp: string;
    understood: string;
  };
  header: {
    executiveDashboard: string;
    notifications: string;
    alertsTitle: string;
    realTime: string;
    noOverdue: string;
    pendingCommitmentsTitle: string;
    pendingCommitmentsDesc: string;
    septemberAuditDesc: string;
    lightMode: string;
    darkMode: string;
    gloriaAi: string;
    aiTitle: string;
  };
  sidebar: {
    treasuryAccounting: string;
    financialReports: string;
    administrationMembers: string;
    systemGovernance: string;
    dashboard: string;
    records: string;
    contributions: string;
    commitments: string;
    purchases: string;
    recurringPayments: string;
    incomeStatement: string;
    cashFlow: string;
    members: string;
    patrimony: string;
    schedule: string;
    devotional: string;
    roles: string;
    settings: string;
    financialConfiguration: string;
    logout: string;
    collapseSidebar: string;
    expandSidebar: string;
  };
  financialConfiguration: {
    administration: string;
    configurationTitle: string;
    configurationSubtitle: string;
    conceptsTab: string;
    costCentersTab: string;
    costCenterListTitle: string;
    costCenterListSubtitle: string;
    costCenterCode: string;
    costCenterActive: string;
    costCenterInactive: string;
    costCenterEdit: string;
    costCenterNew: string;
    costCenterCreateTitle: string;
    costCenterCreateSubtitle: string;
    costCenterCreateAction: string;
    costCenterCreateSuccess: string;
    costCenterCreateError: string;
    costCenterCodePlaceholder: string;
    costCenterCodeHint: string;
    costCenterCodeRequired: string;
    costCenterCodeDuplicate: string;
    costCenterEditTitle: string;
    costCenterEditSubtitle: string;
    costCenterName: string;
    costCenterNamePlaceholder: string;
    costCenterNameRequired: string;
    costCenterDescription: string;
    costCenterResponsibleName: string;
    costCenterResponsibleMember: string;
    costCenterResponsiblePlaceholder: string;
    costCenterResponsibleRequired: string;
    costCenterNoMembers: string;
    costCenterLoadingMembers: string;
    costCenterMembersErrorTitle: string;
    costCenterMembersErrorDescription: string;
    costCenterMembersRetry: string;
    costCenterCategoryLabel: string;
    costCenterCategoryExampleLabel: string;
    costCenterUpdateError: string;
    costCenterCategoryOperationsExamples: string;
    costCenterCategoryMinistriesExamples: string;
    costCenterCategorySpecialProjects: string;
    costCenterCategorySpecialProjectsExamples: string;
    costCenterCategoryAdministration: string;
    costCenterCategoryAdministrationExamples: string;
    costCenterCategoryInfrastructure: string;
    costCenterCategoryInfrastructureExamples: string;
    costCenterCategoryMissionsEvangelism: string;
    costCenterCategoryMissionsEvangelismExamples: string;
    costCenterCategorySocialAction: string;
    costCenterCategorySocialActionExamples: string;
    costCenterCategoryEvents: string;
    costCenterCategoryEventsExamples: string;
    costCenterCategoryCommunicationTechnology: string;
    costCenterCategoryCommunicationTechnologyExamples: string;
    costCenterLoading: string;
    costCenterErrorTitle: string;
    costCenterErrorDescription: string;
    costCenterEmptyTitle: string;
    costCenterEmptyDescription: string;
    costCenterRetry: string;
    costCenterCategoryOperations: string;
    costCenterCategoryMinistries: string;
    costCenterNoDescription: string;
    costCenterResponsible: string;
    costCenterNoResponsible: string;
    costCenterEmail: string;
    costCenterPhone: string;
    costCenterCreatedAt: string;
    accountsTab: string;
    accountsTitle: string;
    accountsSubtitle: string;
    accountsLoading: string;
    accountsErrorTitle: string;
    accountsErrorDescription: string;
    accountsEmptyTitle: string;
    accountsEmptyDescription: string;
    accountsRetry: string;
    accountsBalance: string;
    accountsBank: string;
    accountsCash: string;
    accountsInvestment: string;
    accountsWallet: string;
    accountsAgency: string;
    accountsNumber: string;
    accountsLastMove: string;
    accountsActive: string;
    accountsInactive: string;
    accountsCountUnit: string;
    accountsAsaasTitle: string;
    accountsAsaasDescription: string;
    accountsAsaasConnected: string;
    accountsAsaasDisconnected: string;
    accountsAsaasConnect: string;
    accountsAsaasConnectedAction: string;
    accountsEdit: string;
    accountsEditTitle: string;
    accountsEditSubtitle: string;
    accountsNameLabel: string;
    accountsNamePlaceholder: string;
    accountsNameRequired: string;
    accountsUpdateSuccess: string;
    accountsUpdateError: string;
    accountsDelete: string;
    accountsDeleteTitle: string;
    accountsDeleteDescription: string;
    accountsDeleteConfirm: string;
    accountsDeleteSuccess: string;
    accountsDeleteError: string;
    accountsDeleteHasMovements: string;
    accountsNew: string;
    accountsCreateTitle: string;
    accountsCreateSubtitle: string;
    accountsCreateAction: string;
    accountsCreateSuccess: string;
    accountsCreateError: string;
    accountsBalanceField: string;
    accountsTypeLabel: string;
    accountsTypePlaceholder: string;
    accountsTypeRequired: string;
    accountsBankAccountLabel: string;
    accountsBankAccountPlaceholder: string;
    accountsBankAccountRequired: string;
    accountsBankAccountEmpty: string;
    accountsBankSectionTitle: string;
    accountsBankSectionHint: string;
    accountsBankNameLabel: string;
    accountsBankNamePlaceholder: string;
    accountsBankNameRequired: string;
    accountsBankCodeLabel: string;
    accountsBankCodePlaceholder: string;
    accountsBankCodeRequired: string;
    accountsBankAgencyLabel: string;
    accountsBankAgencyPlaceholder: string;
    accountsBankAgencyRequired: string;
    accountsBankNumberLabel: string;
    accountsBankNumberPlaceholder: string;
    accountsBankNumberRequired: string;
    accountsBankDigitLabel: string;
    accountsBankDigitPlaceholder: string;
    accountsBankDigitRequired: string;
    accountsBankTypeLabel: string;
    accountsBankTypeCurrent: string;
    accountsBankTypeSavings: string;
    accountsBankTypePayment: string;
    accountsBankTypeSalary: string;
    accountsBankIdMissing: string;
    accountsBankSelectionLabel: string;
    accountsBankSelectionPlaceholder: string;
    accountsBankSelectionRequired: string;
    accountsBankOther: string;
    accountsBankTagLabel: string;
    accountsBankTagPlaceholder: string;
    accountsBankTagRequired: string;
    accountsCurrencyLabel: string;
    currencyReal: string;
    currencyBolivar: string;
    currencyDollar: string;
    currencySonic: string;
    currencyBitcoin: string;
    currencyTether: string;
    currencyGrams: string;
    monthsTab: string;
    monthsTitle: string;
    monthsSubtitle: string;
    fiscalYear: string;
    financialMonth: string;
    monthStatus: string;
    monthAudit: string;
    monthAction: string;
    monthOpen: string;
    monthClosed: string;
    closeMonth: string;
    reopenMonth: string;
    monthsLoading: string;
    monthsErrorTitle: string;
    monthsErrorDescription: string;
    monthsEmptyTitle: string;
    monthsEmptyDescription: string;
    monthClosedSuccess: string;
    monthReopenedSuccess: string;
    monthUpdateError: string;
    conceptCatalog: string;
    conceptSubtitle: string;
    newConcept: string;
    loadingConcepts: string;
    conceptsError: string;
    conceptsRetryDescription: string;
    retry: string;
    conceptsEmpty: string;
    conceptsEmptyDescription: string;
    conceptsNoFilterResults: string;
    conceptsNoFilterDescription: string;
    conceptName: string;
    conceptType: string;
    pix: string;
    viewPix: string;
    pixDetailsTitle: string;
    pixQrCodeLabel: string;
    pixQrCodeUnavailable: string;
    pixIdentifierLabel: string;
    pixCopyPasteLabel: string;
    createStaticPix: string;
    creatingStaticPix: string;
    createStaticPixError: string;
    createStaticPixConfirmTitle: string;
    createStaticPixConfirmDescription: string;
    copyPixCode: string;
    pixCodeCopied: string;
    pixCopyError: string;
    statementCategory: string;
    cashFlow: string;
    result: string;
    balance: string;
    operational: string;
    active: string;
    inactive: string;
    income: string;
    outgo: string;
    purchase: string;
    transfer: string;
    reversal: string;
    filterByType: string;
    filterByCategory: string;
    allConceptTypes: string;
    allCategories: string;
    searchByName: string;
    nameSearchPlaceholder: string;
    clearNameSearch: string;
    newConceptTitle: string;
    newConceptSubtitle: string;
    defaultDescription: string;
    name: string;
    code: string;
    namePlaceholder: string;
    codePlaceholder: string;
    type: string;
    officialCategory: string;
    costCenter: string;
    general: string;
    createConcept: string;
    editConcept: string;
    editConceptTitle: string;
    editConceptSubtitle: string;
    description: string;
    descriptionPlaceholder: string;
    saveChanges: string;
    saveConceptError: string;
    missingChurch: string;
    categoryRevenue: string;
    categoryOpex: string;
    categoryCapex: string;
    categoryMinistryTransfers: string;
    categoryCogs: string;
    categoryOther: string;
    guideButton: string;
    guideTitle: string;
    guideIntro: string;
    categoryGuideTitle: string;
    indicatorGuideTitle: string;
    indicatorGuideIntro: string;
    categoryGuide: {
      REVENUE: CategoryExplanation;
      OPEX: CategoryExplanation;
      CAPEX: CategoryExplanation;
      MINISTRY_TRANSFERS: CategoryExplanation;
      COGS: CategoryExplanation;
      OTHER: CategoryExplanation;
    };
    indicatorGuide: {
      cashFlow: { title: string; description: string };
      result: { title: string; description: string };
      balance: { title: string; description: string };
      operational: { title: string; description: string };
    };
  };
  memberRegistration: MemberRegistrationCopy;
  members: {
    eyebrow: string;
    title: string;
    subtitle: string;
    refresh: string;
    searchPlaceholder: string;
    statusFilterLabel: string;
    allStatuses: string;
    statusApproved: string;
    statusPending: string;
    statusInactive: string;
    statusUnknown: string;
    treasurer: string;
    memberSince: string;
    birthdate: string;
    dni: string;
    noDni: string;
    noEmail: string;
    noPhone: string;
    noAddress: string;
    emptyTitle: string;
    emptyDescription: string;
    emptyFilteredTitle: string;
    emptyFilteredDescription: string;
    clearFilters: string;
    errorTitle: string;
    errorDescription: string;
    retry: string;
    loading: string;
    showing: string;
    of: string;
    paginationItems: string;
    paginationPage: string;
    paginationPerPage: string;
    directoryTab: string;
    pendingTab: string;
    pendingSubtitle: string;
    pendingSearchPlaceholder: string;
    pendingEmptyTitle: string;
    pendingEmptyDescription: string;
    pendingErrorTitle: string;
    pendingErrorDescription: string;
    pendingLoading: string;
    pendingRegisteredAt: string;
    pendingPaginationItems: string;
    pendingPaginationPerPage: string;
    pendingPartialResults: string;
    approve: string;
    reject: string;
    approveTitle: string;
    approveDescription: string;
    approveConfirm: string;
    rejectTitle: string;
    rejectDescription: string;
    rejectConfirm: string;
    approveSuccess: string;
    rejectSuccess: string;
    approveError: string;
    rejectError: string;
    partialResults: string;
    edit: string;
    editTitle: string;
    fullName: string;
    fullNamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    documentPlaceholder: string;
    conversionDate: string;
    baptismDate: string;
    statusLabel: string;
    treasurerDescription: string;
    saveChanges: string;
    updateSuccess: string;
    updateError: string;
    errNameRequired: string;
    errEmailRequired: string;
    errEmailInvalid: string;
    errPhoneRequired: string;
    errDniRequired: string;
    errStatusRequired: string;
    viewDetails: string;
    pendingDetailTitle: string;
    pendingDetailSubtitle: string;
    detailPersonalData: string;
    detailAddressData: string;
    detailMembershipData: string;
    detailConsentData: string;
    detailNoData: string;
    gender: string;
    genderMale: string;
    genderFemale: string;
    genderNotInformed: string;
    addressStreet: string;
    addressNumber: string;
    addressComplement: string;
    addressDistrict: string;
    addressCity: string;
    addressState: string;
    addressZipCode: string;
    lgpdConsentAccepted: string;
    lgpdConsentRejected: string;
    lgpdConsentAt: string;
    lgpdConsentSource: string;
    registrationLink: string;
    registrationLinkTitle: string;
    registrationLinkSubtitle: string;
    registrationLinkDescription: string;
    registrationLinkLabel: string;
    registrationLinkCopy: string;
    registrationLinkCopied: string;
    registrationLinkCopyError: string;
    registrationLinkHint: string;
    registrationLinkErrorTitle: string;
    registrationLinkErrorDescription: string;
    registrationLinkRetry: string;
    registrationLinkLoading: string;
    registrationLinkWhatsApp: string;
    registrationLinkWhatsAppMessage: string;
  };
  schedule: {
    eyebrow: string;
    title: string;
    subtitle: string;
    newEvent: string;
    refresh: string;
    filterType: string;
    filterStatus: string;
    filterVisibility: string;
    allTypes: string;
    allStatuses: string;
    allVisibilities: string;
    clearFilters: string;
    loading: string;
    errorTitle: string;
    errorDescription: string;
    retry: string;
    emptyTitle: string;
    emptyDescription: string;
    emptyFilteredTitle: string;
    emptyFilteredDescription: string;
    showing: string;
    of: string;
    paginationItems: string;
    paginationPage: string;
    paginationPerPage: string;
    location: string;
    director: string;
    preacher: string;
    visibility: string;
    departments: string;
    participants: string;
    noTeams: string;
    noLocation: string;
    visibilityPublic: string;
    visibilityInternal: string;
    typeSundayService: string;
    typeBibleStudy: string;
    typeYouthMeeting: string;
    typeWomenMeeting: string;
    typeMenMeeting: string;
    typeChildrenMeeting: string;
    typePrayerVigil: string;
    typeRehearsal: string;
    typeCell: string;
    typeMinistryMeeting: string;
    typeSpecialEvent: string;
    typeOther: string;
    statusDraft: string;
    statusPublished: string;
    statusSuspended: string;
    statusCancelled: string;
    statusCompleted: string;
    createTitle: string;
    editTitle: string;
    createSubtitle: string;
    saveEvent: string;
    saveAndPublish: string;
    createAndPublishSuccess: string;
    updateAndPublishSuccess: string;
    editEvent: string;
    statusReadOnlyHint: string;
    sectionEvent: string;
    sectionSchedule: string;
    sectionPeople: string;
    sectionRoster: string;
    fieldType: string;
    fieldTitle: string;
    titlePlaceholder: string;
    fieldDescription: string;
    descriptionPlaceholder: string;
    fieldStartsAt: string;
    fieldEndsAt: string;
    fieldLocationName: string;
    locationPlaceholder: string;
    fieldStatus: string;
    changeStatus: string;
    newStatus: string;
    statusUpdated: string;
    statusUpdateError: string;
    actionPublish: string;
    actionSuspend: string;
    actionCancel: string;
    actionComplete: string;
    confirmCancelTitle: string;
    confirmCancelDescription: string;
    confirmCancelAction: string;
    confirmCompleteTitle: string;
    confirmCompleteDescription: string;
    confirmCompleteAction: string;
    memberPlaceholder: string;
    memberSearchPlaceholder: string;
    memberEmptyText: string;
    nameLabel: string;
    namePlaceholder: string;
    addMember: string;
    add: string;
    person: string;
    personPlaceholder: string;
    responsibility: string;
    responsibilityPlaceholder: string;
    responsibilityOptions: string[];
    responsibilityHint: string;
    detail: string;
    useResponsibility: string;
    addResponsible: string;
    noAssignments: string;
    errPersonRequired: string;
    errResponsibilityRequired: string;
    errDateRequired: string;
    dateLabel: string;
    useAsGuest: string;
    removeParticipant: string;
    noParticipants: string;
    catalogLoading: string;
    errTitleRequired: string;
    errStartsAtRequired: string;
    errEndsAtRequired: string;
    errEndsAtBeforeStart: string;
    errLocationRequired: string;
    errDirectorRequired: string;
    createSuccess: string;
    updateSuccess: string;
    saveError: string;
  };
  departments: {
    settingsTab: string;
    title: string;
    subtitle: string;
    newDepartment: string;
    editDepartment: string;
    searchPlaceholder: string;
    filterStatus: string;
    allStatuses: string;
    statusActive: string;
    statusInactive: string;
    leaders: string;
    noLeaders: string;
    noDescription: string;
    edit: string;
    deactivate: string;
    activate: string;
    emptyTitle: string;
    emptyDescription: string;
    noResultsTitle: string;
    noResultsDescription: string;
    clearFilters: string;
    errorTitle: string;
    errorDescription: string;
    retry: string;
    refresh: string;
    loading: string;
    showing: string;
    of: string;
    paginationItems: string;
    paginationPage: string;
    paginationPerPage: string;
    name: string;
    namePlaceholder: string;
    description: string;
    descriptionPlaceholder: string;
    activeLabel: string;
    activeDescription: string;
    leadersSection: string;
    leadersSectionDescription: string;
    addLeader: string;
    removeLeader: string;
    member: string;
    memberPlaceholder: string;
    role: string;
    rolePlaceholder: string;
    currentLeader: string;
    createSuccess: string;
    updateSuccess: string;
    statusSuccess: string;
    statusError: string;
    createError: string;
    updateError: string;
    errNameRequired: string;
    errLeaderMemberRequired: string;
    errLeaderRoleRequired: string;
    errDuplicateLeader: string;
    confirmDeactivateTitle: string;
    confirmDeactivateDescription: string;
    confirmDeactivate: string;
    confirmActivateTitle: string;
    confirmActivateDescription: string;
    confirmActivate: string;
    noMembers: string;
    loadingMembers: string;
  };
  settingsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    churchTab: string;
    whatsappTab: string;
    telegramTitle: string;
    telegramConnected: string;
    telegramDisconnected: string;
    telegramConnectedDescription: string;
    telegramDisconnectedDescription: string;
    telegramConnectButton: string;
    telegramErrorFallback: string;
    telegramRetry: string;
    telegramModalTitle: string;
    telegramModalSubtitle: string;
    telegramModalDescription: string;
    telegramModalLinkLabel: string;
    telegramModalHint: string;
    telegramModalOpenButton: string;
    telegramModalCopied: string;
    telegramModalCopyError: string;
    telegramModalCopyButton: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    totalAvailability: string;
    accountsInTreasury: string;
    periodIncome: string;
    periodIncomeDesc: string;
    noIncome: string;
    periodExpense: string;
    operatingRatio: string;
    noExpense: string;
    surplusDeficit: string;
    accumulatedSurplus: string;
    operatingDeficit: string;
    availabilityAccountsTitle: string;
    availabilityAccountsSubtitle: string;
    banksTotal: string;
    cashTotal: string;
    receivablesTitle: string;
    receivablesSubtitle: string;
    pendingCount: string;
    totalPending: string;
    collectedLiquidated: string;
    viewAllReceivables: string;
    payablesTitle: string;
    payablesSubtitle: string;
    totalToSettle: string;
    managePayables: string;
    noPayables: string;
    noReceivables: string;
    ledgerTitle: string;
    ledgerSubtitle: string;
    viewFullLedger: string;
    noLedgerRecords: string;
    dueOn: string;
    debtor: string;
    bankAccount: string;
    cashFund: string;
    investment: string;
    digitalWallet: string;
    bookBalance: string;
    dreButton: string;
    cashFlowButton: string;
    ledgerButton: string;
  };
  records: {
    title: string;
    subtitle: string;
    quickStats: {
      filteredIncome: string;
      filteredExpense: string;
      netResult: string;
      totalRecords: string;
    };
    filters: {
      searchPlaceholder: string;
      allTypes: string;
      income: string;
      outgo: string;
      purchase: string;
      reversal: string;
      transfer: string;
      allAccounts: string;
      allConcepts: string;
      conceptFilterPlaceholder: string;
      startDate: string;
      endDate: string;
      clearFilters: string;
      activeFilters: string;
    };
    table: {
      date: string;
      concept: string;
      type: string;
      account: string;
      amount: string;
      status: string;
      actions: string;
      contributor: string;
      noData: string;
      viewVoucher: string;
      cancelRecord: string;
      compensated: string;
      pending: string;
      void: string;
      viewMore: string;
      viewLess: string;
      installmentBadge: string;
      tagRevenue: string;
      tagOpex: string;
      tagCapex: string;
      tagCogs: string;
      tagMinistryTransfers: string;
      tagOther: string;
      tagAccountsPayable: string;
      tagAccountsReceivable: string;
      tagRecurringPayment: string;
      tagPurchase: string;
      tagSupplier: string;
      tagFinancialRecord: string;
      tagTransfer: string;
    };
    pagination: {
      showing: string;
      to: string;
      of: string;
      results: string;
      rowsPerPage: string;
      previous: string;
      next: string;
      page: string;
    };
    cancelModal: {
      title: string;
      description: string;
      confirm: string;
      cancel: string;
      canceling: string;
      error: string;
    };
    export: string;
    exportCsv: string;
    exportCsvSubtitle: string;
    exporting: string;
    exportAsCsv: string;
    exportAsPdf: string;
    exportPdfSubtitle: string;
    exportSuccess: string;
    exportError: string;
  };
  dre: {
    eyebrow: string;
    title: string;
    subtitle: string;
    period: string;
    month: string;
    year: string;
    print: string;
    multiCurrencyNote: string;
    concept: string;
    value: string;
    grossRevenue: string;
    netRevenue: string;
    directCosts: string;
    grossProfit: string;
    operationalExpenses: string;
    ministryTransfers: string;
    operationalResult: string;
    extraordinaryResults: string;
    capexInvestments: string;
    netResult: string;
    sourceNote: string;
    noDataTitle: string;
    noDataDescription: string;
    errorTitle: string;
    errorDescription: string;
    errorForbidden: string;
    errorUnauthorized: string;
    retry: string;
    loading: string;
    emailPdf: string;
    emailingPdf: string;
    pdfEmailSuccess: string;
    pdfEmailError: string;
    pdfEmailForbidden: string;
  };
  conceptSelect: {
    selectPlaceholder: string;
    allConcepts: string;
    searchPlaceholder: string;
    noResults: string;
    typeExpense: string;
    typePurchase: string;
    typeTransfer: string;
    typeIncome: string;
  };
  purchases: {
    title: string;
    subtitle: string;
    newPurchase: string;
    tabPurchases: string;
    tabSuppliers: string;
    tabCash: string;
    tabCredit: string;
    suppliers: {
      title: string;
      subtitle: string;
      newSupplier: string;
      searchPlaceholder: string;
      allTypes: string;
      name: string;
      type: string;
      dni: string;
      phone: string;
      email: string;
      location: string;
      actions: string;
      view: string;
      newPurchase: string;
      noSuppliers: string;
      registeredOn: string;
      loadingSuppliers: string;
      errorLoadingSuppliers: string;
      retry: string;
      countRegistered: string;
      modal: {
        title: string;
        name: string;
        dni: string;
        type: string;
        phone: string;
        email: string;
        address: string;
        street: string;
        number: string;
        city: string;
        state: string;
        zipCode: string;
        cancel: string;
        save: string;
        saving: string;
        successCreated: string;
        phoneRequired: string;
        addressRequired: string;
        errorCreating: string;
      };
      types: {
        supplier: string;
        technology: string;
        financial: string;
        logistics: string;
        consulting: string;
        maintenance: string;
        individual: string;
      };
    };
    searchPlaceholder: string;
    allCostCenters: string;
    startDate: string;
    endDate: string;
    clearFilters: string;
    table: {
      date: string;
      description: string;
      tax: string;
      total: string;
      actions: string;
      viewDetail: string;
      noPurchases: string;
      purchaseNumber: string;
    };
    detail: {
      title: string;
      date: string;
      description: string;
      tax: string;
      total: string;
      itemsTitle: string;
      product: string;
      quantity: string;
      unitPrice: string;
      totalPrice: string;
      invoiceTitle: string;
      noInvoice: string;
      viewInvoice: string;
      downloadInvoice: string;
      close: string;
    };
    modal: {
      title: string;
      ocrNotice: string;
      ocrButton: string;
      ocrReading: string;
      ocrSuccess: string;
      ocrError: string;
      financialConcept: string;
      costCenter: string;
      availabilityAccount: string;
      supplier: string;
      selectSupplier: string;
      purchaseDate: string;
      description: string;
      descriptionPlaceholder: string;
      total: string;
      tax: string;
      taxDocument: string;
      taxDocType: string;
      taxDocNumber: string;
      taxDocDate: string;
      docInvoice: string;
      docReceipt: string;
      docContract: string;
      docOther: string;
      installments: string;
      addInstallment: string;
      installmentNumber: string;
      dueDate: string;
      amount: string;
      itemsTitle: string;
      addItem: string;
      productName: string;
      invoiceFile: string;
      invoiceFileHelper: string;
      invoiceAttached: string;
      cancel: string;
      save: string;
      saving: string;
      errConcept: string;
      errCostCenter: string;
      errAccount: string;
      errSupplier: string;
      errDate: string;
      errDescription: string;
      errTotal: string;
      errItemsRequired: string;
      errInstallmentsMismatch: string;
      successCashCreated: string;
      successCreditCreated: string;
    };
  };
  addRecord: {
    title: string;
    subtitle: string;
    date: string;
    concept: string;
    conceptPlaceholder: string;
    costCenter: string;
    selectCostCenter: string;
    optional: string;
    description: string;
    descriptionPlaceholder: string;
    account: string;
    selectAccount: string;
    amount: string;
    voucherTitle: string;
    voucherHelper: string;
    voucherAttached: string;
    voucherClickOrDrag: string;
    voucherFormats: string;
    voucherPreview: string;
    cancel: string;
    save: string;
    saving: string;
    errDateRequired: string;
    errConceptRequired: string;
    errAccountRequired: string;
    errAmountPositive: string;
    errCostCenterRequired: string;
    errCatalogUnavailable: string;
    errDescriptionRequired: string;
    errVoucherRequired: string;
    errFileSize: string;
    errFileType: string;
    errGenericSave: string;
    successCreated: string;
  };
  commitments: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabPayables: string;
    tabReceivables: string;
    newPayable: string;
    kpiPendingPayables: string;
    kpiPendingPayablesFooter: string;
    kpiPaidPayables: string;
    kpiPaidPayablesSubtitle: string;
    kpiPaidPayablesFooter: string;
    kpiReceivables: string;
    kpiReceivablesPendingSub: string;
    kpiReceivablesFooter: string;
    kpiInstallments: string;
    kpiInstallmentsSub: string;
    kpiInstallmentsFooter: string;
    receivables: {
      searchPlaceholder: string;
      allStatuses: string;
      allTypes: string;
      clearFilters: string;
      colDebtor: string;
      colDescriptionConcept: string;
      colInstallments: string;
      colPaid: string;
      colPending: string;
      colTotal: string;
      colStatus: string;
      colActions: string;
      viewDetails: string;
      installmentsCount: string;
      createdLabel: string;
      emptyTitle: string;
      emptyDescription: string;
      emptyFilteredDescription: string;
      errorTitle: string;
      errorDescription: string;
      retry: string;
      paginationItemsLabel: string;
      paginationPageLabel: string;
      paginationPerPageLabel: string;
      statuses: {
        PENDING: string;
        PAID: string;
        PENDING_ACCEPTANCE: string;
        DENIED: string;
        PARTIAL_PAYMENT: string;
      };
      types: {
        CONTRIBUTION: string;
        SERVICE: string;
        INTERINSTITUTIONAL: string;
        RENTAL: string;
        LOAN: string;
        FINANCIAL: string;
        LEGAL: string;
      };
      debtorTypes: {
        MEMBER: string;
        EXTERNAL: string;
      };
      detailModalSubtitle: string;
      generalInfo: string;
      debtorInfo: string;
      dniLabel: string;
      phoneLabel: string;
      emailLabel: string;
      conceptLabel: string;
      createdAtLabel: string;
      updatedAtLabel: string;
      createdByLabel: string;
      descriptionLabel: string;
      totalAmountLabel: string;
      paidAmountLabel: string;
      pendingAmountLabel: string;
      installmentsTitle: string;
      colInstallmentNum: string;
      colDueDate: string;
      colPaymentDate: string;
      noInstallments: string;
      selectInstallment: string;
      paymentAmount: string;
      selectedPending: string;
      paymentAccount: string;
      selectPaymentAccount: string;
      paymentVoucher: string;
      voucherRequired: string;
      invalidVoucher: string;
      invalidPaymentAmount: string;
      paymentError: string;
      confirmPayment: string;
      registerPayment: string;
      backToInstallments: string;
      noPaymentAccounts: string;
      kpiCommittedLabel: string;
      kpiCommittedSub: string;
      kpiCommittedFooterAll: string;
      kpiCommittedFooterFiltered: string;
      kpiCollectedLabel: string;
      kpiCollectedSub: string;
      kpiCollectedFooter: string;
      kpiPendingLabel: string;
      kpiPendingSub: string;
      kpiPendingFooter: string;
      kpiInstallmentsLabel: string;
      kpiInstallmentsSub: string;
      kpiInstallmentsFooter: string;
      kpiPartialNote: string;
      newReceivable: string;
      form: {
        modalTitle: string;
        modalSubtitle: string;
        sectionGeneral: string;
        typeLabel: string;
        conceptLabel: string;
        conceptPlaceholder: string;
        conceptHintIncome: string;
        conceptHintLoan: string;
        accountLabel: string;
        accountPlaceholder: string;
        descriptionLabel: string;
        descriptionPlaceholder: string;
        sectionDebtor: string;
        debtorTypeLabel: string;
        memberSearchPlaceholder: string;
        memberSelectLabel: string;
        memberSelectPlaceholder: string;
        membersLoading: string;
        membersEmpty: string;
        dniLabelBrazil: string;
        dniLabelOther: string;
        dniPlaceholderBrazil: string;
        dniPlaceholderOther: string;
        debtorNameLabel: string;
        debtorNamePlaceholder: string;
        debtorPhoneLabel: string;
        debtorPhonePlaceholder: string;
        debtorEmailLabel: string;
        debtorEmailPlaceholder: string;
        debtorAddressLabel: string;
        debtorAddressPlaceholder: string;
        sectionInstallments: string;
        modeSingle: string;
        modeMultiple: string;
        amountLabel: string;
        dueDateLabel: string;
        totalAmountLabel: string;
        installmentCountLabel: string;
        firstDueDateLabel: string;
        generateButton: string;
        addInstallmentButton: string;
        removeInstallment: string;
        submitButton: string;
        submittingButton: string;
        successCreated: string;
        errTypeRequired: string;
        errDescriptionRequired: string;
        errConceptRequired: string;
        errAccountRequired: string;
        errDebtorDniRequired: string;
        errDebtorNameRequired: string;
        errDebtorPhoneRequired: string;
        errDebtorEmailRequired: string;
        errDebtorAddressRequired: string;
        errInstallmentsRequired: string;
        errInstallmentInvalid: string;
        errGenericSubmit: string;
      };
    };
    payables: {
      searchPlaceholder: string;
      allStatuses: string;
      clearFilters: string;
      colSupplier: string;
      colDescriptionDocument: string;
      colInstallments: string;
      colDueDate: string;
      colPaid: string;
      colPending: string;
      colTotal: string;
      colStatus: string;
      colActions: string;
      viewDetails: string;
      installmentsCount: string;
      emptyTitle: string;
      emptyDescription: string;
      emptyFilteredDescription: string;
      errorTitle: string;
      errorDescription: string;
      retry: string;
      paginationItemsLabel: string;
      paginationPageLabel: string;
      paginationPerPageLabel: string;
      statuses: {
        PENDING: string;
        PARTIAL: string;
        PAID: string;
        OVERDUE: string;
      };
      documentTypes: {
        INVOICE: string;
        RECEIPT: string;
        CONTRACT: string;
        OTHER: string;
      };
      detailModalSubtitle: string;
      generalInfo: string;
      supplierInfo: string;
      supplierName: string;
      supplierDni: string;
      supplierPhone: string;
      supplierEmail: string;
      taxDocumentInfo: string;
      taxDocumentType: string;
      taxDocumentNumber: string;
      taxDocumentDate: string;
      noDocument: string;
      costCenterLabel: string;
      conceptLabel: string;
      createdAtLabel: string;
      updatedAtLabel: string;
      createdByLabel: string;
      descriptionLabel: string;
      totalAmountLabel: string;
      paidAmountLabel: string;
      pendingAmountLabel: string;
      installmentsTitle: string;
      colInstallmentNum: string;
      colPaymentDate: string;
      noInstallments: string;
      kpiPendingLabel: string;
      kpiPendingFooter: string;
      kpiPaidLabel: string;
      kpiPaidFooter: string;
      kpiAccountsLabel: string;
      kpiAccountsSub: string;
      kpiAccountsFooter: string;
      kpiInstallmentsLabel: string;
      kpiInstallmentsSub: string;
      kpiInstallmentsFooter: string;
      demoSessionTitle: string;
      demoSessionDescription: string;
      goToLogin: string;
      form: {
        modalTitle: string;
        modalSubtitle: string;
        sectionGeneral: string;
        supplierLabel: string;
        supplierPlaceholder: string;
        supplierSearchPlaceholder: string;
        suppliersEmpty: string;
        suppliersLoading: string;
        descriptionLabel: string;
        descriptionPlaceholder: string;
        documentSection: string;
        documentTypeLabel: string;
        documentNumberLabel: string;
        documentNumberPlaceholder: string;
        documentDateLabel: string;
        taxStatusLabel: string;
        taxStatuses: {
          TAXED: string;
          EXEMPT: string;
          SUBSTITUTION: string;
          NOT_APPLICABLE: string;
        };
        sectionInstallments: string;
        modeSingle: string;
        modeMultiple: string;
        amountLabel: string;
        dueDateLabel: string;
        totalAmountLabel: string;
        installmentCountLabel: string;
        firstDueDateLabel: string;
        generateButton: string;
        addInstallmentButton: string;
        removeInstallment: string;
        submitButton: string;
        submittingButton: string;
        successCreated: string;
        errSupplierRequired: string;
        errDescriptionRequired: string;
        errDocumentNumberRequired: string;
        errDocumentDateRequired: string;
        errInstallmentsRequired: string;
        errInstallmentInvalid: string;
        errGenericSubmit: string;
      };
      payButton: string;
      paymentModalTitle: string;
      paymentModalSubtitle: string;
      selectInstallments: string;
      selectAllInstallments: string;
      clearSelection: string;
      paymentAmount: string;
      selectedPending: string;
      paymentAccount: string;
      selectPaymentAccount: string;
      paymentVoucher: string;
      paymentVoucherHelper: string;
      voucherRequired: string;
      cashPaymentTitle: string;
      cashPaymentDescription: string;
      selectCostCenter: string;
      submitPayment: string;
      submittingPayment: string;
      successPaid: string;
      noPaymentAccounts: string;
      errPaymentAmount: string;
      errAccountRequired: string;
      errCostCenterRequired: string;
      errPaymentGeneric: string;
    };
  };
  recurringPayments: {
    eyebrow: string;
    title: string;
    subtitle: string;
    newPayment: string;
    summaryTotal: string;
    summaryActive: string;
    summaryInactive: string;
    summaryFixedMonthly: string;
    searchPlaceholder: string;
    allStatuses: string;
    allTypes: string;
    clearFilters: string;
    statusActive: string;
    statusInactive: string;
    typeFixed: string;
    typeVariable: string;
    variableAmount: string;
    colName: string;
    dueDay: string;
    dayPrefix: string;
    edit: string;
    activate: string;
    deactivate: string;
    copyPix: string;
    emptyTitle: string;
    emptyDescription: string;
    emptyCta: string;
    noResultsTitle: string;
    noResultsDescription: string;
    errorTitle: string;
    errorDescription: string;
    retry: string;
    typeLabel: string;
    statusLabel: string;
    tabMonth: string;
    tabConfiguration: string;
    monthEyebrow: string;
    monthTitle: string;
    monthSubtitle: string;
    monthRefresh: string;
    monthPrev: string;
    monthNext: string;
    monthCompetenceLabel: string;
    monthPending: string;
    monthPaid: string;
    monthFixedPending: string;
    monthVariablePending: string;
    monthEmptyTitle: string;
    monthEmptyDescription: string;
    monthEmptyCta: string;
    monthNoAsaasTitle: string;
    monthNoAsaasDescription: string;
    monthNoAsaasBadge: string;
    monthNoAccountBadge: string;
    monthErrorTitle: string;
    monthErrorDescription: string;
    monthRetry: string;
    monthStatusPending: string;
    monthStatusUpcoming: string;
    monthStatusProcessing: string;
    monthStatusBlocked: string;
    monthStatusFailed: string;
    monthStatusPaid: string;
    monthStatusInactive: string;
    monthStatusUnknown: string;
    monthPayAction: string;
    monthRetryAction: string;
    monthRefreshStatusAction: string;
    monthDetailsAction: string;
    monthDetailPeriod: string;
    monthDetailMethod: string;
    monthDetailAccount: string;
    monthDetailCommitment: string;
    monthDetailPaymentDate: string;
    monthDetailSettlement: string;
    monthDetailProcessing: string;
    monthDetailBlocked: string;
    monthDetailFailed: string;
    monthDetailPaidInactive: string;
    monthDetailNoAmount: string;
    monthSettlementReconciled: string;
    monthSettlementManual: string;
    monthSettlementUnknown: string;
    monthMethodPix: string;
    monthMethodPixQr: string;
    monthMethodBill: string;
    monthMethodManual: string;
    monthToastRefreshed: string;
    monthToastError: string;
    toastCreated: string;
    toastUpdated: string;
    toastActivated: string;
    toastDeactivated: string;
    toastPixCopied: string;
    toastPixCopyError: string;
    toastUpdateError: string;
    paginationItems: string;
    paginationPage: string;
    paginationPerPage: string;
    pixKeyTypes: {
      CPF: string;
      CNPJ: string;
      EMAIL: string;
      PHONE: string;
      EVP: string;
    };
    form: {
      formCreateTitle: string;
      formEditTitle: string;
      formSubtitle: string;
      sectionBasic: string;
      sectionRecurrence: string;
      sectionPix: string;
      optional: string;
      nameLabel: string;
      namePlaceholder: string;
      conceptLabel: string;
      conceptPlaceholder: string;
      costCenterLabel: string;
      costCenterPlaceholder: string;
      amountLabel: string;
      dayOfMonthLabel: string;
      dayOfMonthPlaceholder: string;
      statusActiveDescription: string;
      statusInactiveDescription: string;
      createStatusNote: string;
      pixEnableLabel: string;
      pixEnableDescription: string;
      pixKeyTypeLabel: string;
      pixKeyTypePlaceholder: string;
      pixKeyLabel: string;
      pixKeyPlaceholder: string;
      pixHint: string;
      submitCreate: string;
      submitEdit: string;
      submitting: string;
      validationName: string;
      validationConcept: string;
      validationCostCenter: string;
      validationAmount: string;
      validationDay: string;
      validationPixType: string;
      validationPixKey: string;
      errorConceptInvalid: string;
      errorCostCenterInvalid: string;
      errorInProgress: string;
      errorPayloadInvalid: string;
      errorForbidden: string;
      errorGeneric: string;
    };
    execution: {
      accountTitle: string;
      accountSubtitle: string;
      accountLabel: string;
      accountPlaceholder: string;
      continueAction: string;
      backAction: string;
      accountRequired: string;
      methodTitle: string;
      methodSubtitle: string;
      methodLabel: string;
      methodPixConfigured: string;
      methodPixQr: string;
      methodBill: string;
      methodPixConfiguredDescription: string;
      methodPixQrDescription: string;
      methodBillDescription: string;
      pixQrScreenTitle: string;
      pixEntryHeading: string;
      pixScanTitle: string;
      pixScanDescription: string;
      pixPasteCardTitle: string;
      pixPasteCardDescription: string;
      billEntryHeading: string;
      billScanTitle: string;
      billScanDescription: string;
      billLineCardTitle: string;
      billLineCardDescription: string;
      pixConfiguredNote: string;
      amountFromConfig: string;
      pixEntryTitle: string;
      pixEntrySubtitle: string;
      pixEntryHelp: string;
      pixCameraAction: string;
      pixPasteAction: string;
      pixPasteTitle: string;
      pixPayloadLabel: string;
      pixPayloadPlaceholder: string;
      pixPayloadRequired: string;
      pixDecodeAction: string;
      pixDecodeInvalid: string;
      pixDecodeUnavailable: string;
      pixDecodeGeneric: string;
      pixConfirmTitle: string;
      pixDestinationLabel: string;
      pixSendNote: string;
      pixConfirmAction: string;
      billEntryTitle: string;
      billEntrySubtitle: string;
      billEntryHelp: string;
      billCameraAction: string;
      billTypeAction: string;
      billLineLabel: string;
      billLinePlaceholder: string;
      billLineRequired: string;
      billPasteAction: string;
      billSimulateAction: string;
      billInvalid: string;
      billUnavailable: string;
      billGeneric: string;
      billReviewTitle: string;
      billReviewSubtitle: string;
      billBeneficiary: string;
      billDocument: string;
      billValue: string;
      billOriginalValue: string;
      billDueDate: string;
      billBank: string;
      billFee: string;
      billDiscount: string;
      billInterest: string;
      billFine: string;
      billMinDate: string;
      billValueChange: string;
      billYes: string;
      billNo: string;
      billConfiguredValue: string;
      billDifference: string;
      billPayAction: string;
      cameraTitle: string;
      cameraInstruction: string;
      cameraUnsupported: string;
      cameraPermission: string;
      cameraFallback: string;
      cameraStarting: string;
      cameraUnavailableTitle: string;
      resultSentTitle: string;
      resultSentDescription: string;
      resultSentNote: string;
      resultPaidTitle: string;
      resultPaidDescription: string;
      resultAlreadyPaidTitle: string;
      resultAlreadyPaidDescription: string;
      resultBlockedTitle: string;
      resultBlockedDescription: string;
      resultFailedTitle: string;
      resultFailedDescription: string;
      resultUnknownTitle: string;
      resultUnknownDescription: string;
      resultRefreshAction: string;
      resultRetryAction: string;
      errorBankUnavailable: string;
      errorAccountUnavailable: string;
      errorPayload: string;
      errorClosedMonth: string;
      errorGeneric: string;
      fieldCompetence: string;
      fieldAmount: string;
      fieldMethod: string;
      fieldAccount: string;
      fieldStatus: string;
      clipboardError: string;
    };
    manual: {
      action: string;
      title: string;
      accountStepTitle: string;
      accountStepInstruction: string;
      continueAction: string;
      backAction: string;
      accountTypeBank: string;
      accountTypeWallet: string;
      accountTypeCash: string;
      accountTypeOther: string;
      asaasAccountType: string;
      noAccountsTitle: string;
      asaasSection: string;
      manualSection: string;
      paymentDetails: string;
      subtitle: string;
      fixedAmountNote: string;
      paymentDateLabel: string;
      accountLabel: string;
      accountPlaceholder: string;
      accountHint: string;
      voucherLabel: string;
      voucherHint: string;
      noMethodNote: string;
      submit: string;
      submitting: string;
      success: string;
      processing: string;
      processingShort: string;
      alreadyRegistered: string;
      noAccountsDescription: string;
      validationDate: string;
      validationAccount: string;
      validationVoucher: string;
      errorVoucher: string;
      errorAccount: string;
      errorBankNotManual: string;
      errorAmount: string;
      errorInProgress: string;
      errorGeneric: string;
      errorForbidden: string;
      cancelRecordAction: string;
      cancelRecordTitle: string;
      cancelRecordDescription: string;
      cancelRecordConfirm: string;
      cancelRecordCancel: string;
      cancelRecordSuccess: string;
      cancelRecordError: string;
    };
  };
}

export const translations: Record<SupportedLang, Translations> = {
  "pt-BR": {
    dre: {
      eyebrow: "Relatórios Financeiros",
      title: "DRE — Demonstrativo de Resultados do Exercício",
      subtitle:
        "Resultados oficiais do período, por moeda, com base no relatório financeiro da Gloria.",
      period: "Período",
      month: "Mês",
      year: "Ano",
      print: "Imprimir DRE",
      multiCurrencyNote:
        "Cada moeda é apresentada separadamente; os valores não são somados.",
      concept: "Conta",
      value: "Valor",
      grossRevenue: "Receita Bruta",
      netRevenue: "Receita Líquida",
      directCosts: "Custos Diretos",
      grossProfit: "Resultado Bruto",
      operationalExpenses: "Despesas Operacionais",
      ministryTransfers: "Repasses Ministeriais",
      operationalResult: "Resultado Operacional",
      extraordinaryResults: "Resultados Extraordinários",
      capexInvestments: "Investimentos CAPEX",
      netResult: "Resultado Líquido",
      sourceNote: "Fonte: relatório financeiro oficial da Gloria Finance.",
      noDataTitle: "Sem DRE para este período",
      noDataDescription:
        "Não há lançamentos que componham o DRE no mês selecionado.",
      errorTitle: "Não foi possível carregar o DRE",
      errorDescription:
        "Tente novamente. Se o problema persistir, verifique sua conexão.",
      errorForbidden: "Você não tem permissão para visualizar este relatório.",
      errorUnauthorized: "Sua sessão expirou. Entre novamente.",
      retry: "Tentar novamente",
      loading: "Carregando DRE...",
      emailPdf: "Receber PDF por e-mail",
      emailingPdf: "Enviando PDF...",
      pdfEmailSuccess: "O PDF será enviado para o e-mail da sua conta.",
      pdfEmailError: "Não foi possível enviar o PDF. Tente novamente.",
      pdfEmailForbidden: "Você não tem permissão para enviar este PDF.",
    },
    common: {
      refresh: "Atualizar",
      newRecord: "Novo Lançamento",
      update: "Atualizar",
      actions: "Ações",
      save: "Salvar",
      cancel: "Cancelar",
      close: "Fechar",
      loading: "Carregando...",
      search: "Pesquisar...",
      all: "Todos",
      filter: "Filtrar",
      status: "Status",
      date: "Data",
      amount: "Valor",
      concept: "Conceito",
      category: "Categoria",
      account: "Conta",
      currency: "Moeda",
      monthOpen: "Mês Aberto",
      monthClosed: "Mês Fechado",
      mainHeadquarters: "Sede Principal",
    },
    login: {
      language: "Idioma",
      heroEyebrow: "Sistema ERP Pastoral & Mordomia",
      heroTitle: "Finanças transparentes para a obra do Reino.",
      heroDescription: "Plataforma contábil e operacional conectada à API oficial da Gloria Finance. Controle de tesouraria, contas a pagar, conciliação bancária e pagamentos Asaas.",
      featureAccounting: "Livro-razão, DRE contábil e fluxo de caixa em tempo real",
      featureMulticurrency: "Multimoeda nativa (BRL, CLP, USD) e idioma por igreja",
      featureIntegrations: "Integração bancária Asaas e renovação automática do token",
      scriptureQuote: "Ora, além disso, o que se requer dos despenseiros é que cada um deles seja encontrado fiel.",
      scriptureReference: "— 1 Coríntios 4:2",
      securityNote: "API oficial Gloria Finance · SSL 256-bit",
      taxIdLabel: "CNPJ",
      themeLight: "Modo claro",
      themeDark: "Modo escuro",
      portalLabel: "Portal de acesso administrativo",
      title: "Iniciar sessão",
      apiDescription: "Autenticação direta com",
      email: "E-mail",
      emailPlaceholder: "exemplo@igreja.com",
      password: "Senha",
      passwordPlaceholder: "Sua senha de acesso",
      forgotPassword: "Esqueceu sua senha?",
      showPassword: "Mostrar senha",
      hidePassword: "Ocultar senha",
      submit: "Entrar no sistema ERP",
      submitting: "Autenticando com a API...",
      emptyEmail: "Informe seu e-mail de acesso.",
      emptyPassword: "Informe sua senha de acesso.",
      invalidCredentials: "Usuário ou senha incorretos na Gloria Finance API.",
      serverError: "Erro do servidor",
      tryAgain: "Tente novamente.",
      connectionError: "Não foi possível conectar à Gloria Finance API. Verifique sua conexão.",
      success: "Conexão com a Gloria Finance API realizada com sucesso!",
      contactPrompt: "Precisa cadastrar um usuário ou uma igreja?",
      contactAdministrator: "Fale com o administrador",
      copyright: "Direitos autorais",
      developedBy: "Desenvolvido por",
      rightsReserved: "Gloria Finance ERP · Todos os direitos reservados",
      recoveryTitle: "Recuperação de senha e acesso",
      recoveryInstructions: "Por segurança, a redefinição de senha é feita pelo endpoint oficial",
      recoveryInstructionsSuffix: "ou pelo administrador da sua igreja.",
      recoveryHelp: "Para recuperar o acesso ou cadastrar uma igreja, entre em contato com o administrador da sua organização.",
      understood: "Entendi",
    },
    header: {
      executiveDashboard: "Painel Executivo",
      notifications: "Notificações",
      alertsTitle: "Alertas de Tesouraria",
      realTime: "Em tempo real",
      noOverdue: "Você não possui obrigações vencidas.",
      pendingCommitmentsTitle: "Compromissos Pendentes",
      pendingCommitmentsDesc:
        "Você possui faturas pendentes de liquidação este mês.",
      septemberAuditDesc: "Fechamento contábil auditado e aprovado.",
      lightMode: "Mudar para modo claro",
      darkMode: "Mudar para modo escuro",
      gloriaAi: "Glória AI",
      aiTitle: "Assistente de mordomia eclesiástica",
    },
    sidebar: {
      treasuryAccounting: "Tesouraria & Contabilidade",
      financialReports: "Relatórios Financeiros",
      administrationMembers: "Administração & Membresia",
      systemGovernance: "Sistema & Governança",
      dashboard: "Painel Executivo",
      records: "Livro Caixa / Razão",
      contributions: "Contribuições",
      commitments: "Contas a Pagar / Receber",
      purchases: "Compras",
      recurringPayments: "Pagamentos Recorrentes",
      incomeStatement: "Demonstrativo DRE",
      cashFlow: "Fluxo de Caixa",
      members: "Membros",
      patrimony: "Patrimônio & Ativos",
      schedule: "Agenda & Escalas",
      devotional: "Devocional Pastoral",
      roles: "Perfis & Permissões",
      settings: "Configurações",
      financialConfiguration: "Configuração Financeira",
      logout: "Sair da Conta",
      collapseSidebar: "Recolher menu lateral",
      expandSidebar: "Expandir menu lateral",
    },
    financialConfiguration: {
      administration: "Administração Financeira",
      configurationTitle: "Configuração Financeira",
      configurationSubtitle: "Conceitos contábeis, centros de custo, contas do tesouro e fechamento de meses",
      conceptsTab: "Conceitos Financeiros",
      costCentersTab: "Centros de Custo",
      costCenterListTitle: "Centros de Custo",
      costCenterListSubtitle: "Departamentos e ministérios cadastrados para a igreja.",
      costCenterCode: "Código",
      costCenterActive: "Ativo",
      costCenterInactive: "Inativo",
      costCenterEdit: "Editar",
      costCenterNew: "Novo centro de custo",
      costCenterCreateTitle: "Novo centro de custo",
      costCenterCreateSubtitle: "Registre um departamento ou ministério para classificar os lançamentos.",
      costCenterCreateAction: "Registrar centro de custo",
      costCenterCreateSuccess: "Centro de custo registrado com sucesso.",
      costCenterCreateError: "Não foi possível registrar o centro de custo.",
      costCenterCodePlaceholder: "Ex.: CC-001",
      costCenterCodeHint: "Código único do centro de custo dentro da igreja.",
      costCenterCodeRequired: "Informe o código do centro de custo.",
      costCenterCodeDuplicate: "Já existe um centro de custo com este código.",
      costCenterEditTitle: "Editar centro de custo",
      costCenterEditSubtitle: "Atualize as informações do centro de custo.",
      costCenterName: "Nome",
      costCenterNamePlaceholder: "Ex.: Ministério de Louvor",
      costCenterNameRequired: "Informe o nome do centro de custo.",
      costCenterDescription: "Descrição",
      costCenterResponsibleName: "Nome do responsável",
      costCenterResponsibleMember: "Responsável (membro)",
      costCenterResponsiblePlaceholder: "Busque um membro...",
      costCenterResponsibleRequired: "Selecione o membro responsável.",
      costCenterNoMembers: "Nenhum membro disponível.",
      costCenterLoadingMembers: "Carregando membros...",
      costCenterMembersErrorTitle: "Não foi possível carregar os membros",
      costCenterMembersErrorDescription: "Sem a lista de membros não é possível escolher um responsável. Verifique a conexão e tente novamente.",
      costCenterMembersRetry: "Tentar novamente",
      costCenterCategoryLabel: "Categoria",
      costCenterCategoryExampleLabel: "Exemplos",
      costCenterUpdateError: "Não foi possível atualizar o centro de custo.",
      costCenterCategoryAdministration: "Administração",
      costCenterCategoryAdministrationExamples: "Secretaria, Tesouraria, Contabilidade",
      costCenterCategoryInfrastructure: "Infraestrutura",
      costCenterCategoryInfrastructureExamples: "Manutenção, Templo, Segurança",
      costCenterCategoryMissionsEvangelism: "Missões e evangelismo",
      costCenterCategoryMissionsEvangelismExamples: "Missões nacionais, Evangelismo",
      costCenterCategorySocialAction: "Ação social",
      costCenterCategorySocialActionExamples: "Assistência social, Cestas básicas",
      costCenterCategoryEvents: "Eventos",
      costCenterCategoryEventsExamples: "Congressos, Conferências, Retiros",
      costCenterCategoryCommunicationTechnology: "Comunicação e tecnologia",
      costCenterCategoryCommunicationTechnologyExamples: "Mídia, Transmissão, Informática",
      costCenterCategoryOperationsExamples: "Rotina diária, serviços e funcionamento da igreja",
      costCenterCategoryMinistriesExamples: "Louvor, Infantil, Jovens, Mulheres",
      costCenterCategorySpecialProjects: "Projetos especiais",
      costCenterCategorySpecialProjectsExamples: "Construção, Expansão, Reforma",
      costCenterLoading: "Carregando centros de custo...",
      costCenterErrorTitle: "Não foi possível carregar os centros de custo",
      costCenterErrorDescription: "Confira a conexão e tente carregar novamente.",
      costCenterEmptyTitle: "Nenhum centro de custo cadastrado",
      costCenterEmptyDescription: "Quando houver centros de custo para esta igreja, eles aparecerão aqui.",
      costCenterRetry: "Tentar novamente",
      costCenterCategoryOperations: "Operações",
      costCenterCategoryMinistries: "Ministérios",
      costCenterNoDescription: "Descrição não informada.",
      costCenterResponsible: "Responsável",
      costCenterNoResponsible: "Responsável não informado",
      costCenterEmail: "E-mail",
      costCenterPhone: "Telefone",
      costCenterCreatedAt: "Criado em",
      accountsTab: "Contas do Tesouro",
      accountsTitle: "Contas do Tesouro",
      accountsSubtitle: "Contas de disponibilidade da igreja, com o saldo de cada uma na sua moeda.",
      accountsLoading: "Carregando contas do tesouro...",
      accountsErrorTitle: "Não foi possível carregar as contas do tesouro",
      accountsErrorDescription: "Confira a conexão e tente carregar novamente.",
      accountsEmptyTitle: "Nenhuma conta do tesouro cadastrada",
      accountsEmptyDescription: "Quando houver contas de disponibilidade para esta igreja, elas aparecerão aqui.",
      accountsRetry: "Tentar novamente",
      accountsBalance: "Saldo disponível",
      accountsBank: "Conta bancária",
      accountsCash: "Caixa",
      accountsInvestment: "Investimento",
      accountsWallet: "Carteira digital",
      accountsAgency: "Agência",
      accountsNumber: "Conta",
      accountsLastMove: "Última movimentação",
      accountsActive: "Ativa",
      accountsInactive: "Inativa",
      accountsCountUnit: "contas",
      accountsAsaasTitle: "Gateway bancário Asaas / PIX automatizado",
      accountsAsaasDescription: "Sincronização de cobranças bancárias, PIX e conciliação de contas a receber.",
      accountsAsaasConnected: "Conectado ao Asaas",
      accountsAsaasDisconnected: "Desconectado",
      accountsAsaasConnect: "Conectar Asaas",
      accountsAsaasConnectedAction: "Conta conectada",
      accountsEdit: "Editar",
      accountsEditTitle: "Editar conta do tesouro",
      accountsEditSubtitle: "Atualize o nome e o status da conta.",
      accountsNameLabel: "Nome da conta",
      accountsNamePlaceholder: "Ex.: Conta corrente principal",
      accountsNameRequired: "Informe o nome da conta.",
      accountsUpdateSuccess: "Conta atualizada com sucesso.",
      accountsUpdateError: "Não foi possível atualizar a conta.",
      accountsDelete: "Excluir",
      accountsDeleteTitle: "Excluir conta de disponibilidade",
      accountsDeleteDescription:
        "Tem certeza de que deseja excluir a conta \"{name}\"? Esta ação não pode ser desfeita.",
      accountsDeleteConfirm: "Excluir conta",
      accountsDeleteSuccess: "Conta excluída com sucesso.",
      accountsDeleteError: "Não foi possível excluir a conta. Tente novamente.",
      accountsDeleteHasMovements:
        "Não é possível excluir uma conta com movimentações ou extratos vinculados.",
      accountsNew: "Nova conta",
      accountsCreateTitle: "Nova conta de disponibilidade",
      accountsCreateSubtitle: "Registre uma conta da tesouraria com moeda, saldo inicial e tipo.",
      accountsCreateAction: "Registrar conta",
      accountsCreateSuccess: "Conta registrada com sucesso.",
      accountsCreateError: "Não foi possível registrar a conta.",
      accountsBalanceField: "Saldo",
      accountsTypeLabel: "Tipo",
      accountsTypePlaceholder: "Selecione o tipo",
      accountsTypeRequired: "Selecione o tipo da conta.",
      accountsBankAccountLabel: "Conta bancária",
      accountsBankAccountPlaceholder: "Selecione a conta bancária",
      accountsBankAccountRequired: "Selecione a conta bancária.",
      accountsBankAccountEmpty: "Nenhuma conta bancária cadastrada.",
      accountsBankSectionTitle: "Dados do banco",
      accountsBankSectionHint:
        "O banco será cadastrado e usado como origem desta conta de tesouraria.",
      accountsBankNameLabel: "Nome do banco",
      accountsBankNamePlaceholder: "Ex.: Banco do Brasil",
      accountsBankNameRequired: "Informe o nome do banco.",
      accountsBankCodeLabel: "Código do banco",
      accountsBankCodePlaceholder: "Ex.: 001",
      accountsBankCodeRequired: "Informe o código do banco.",
      accountsBankAgencyLabel: "Agência",
      accountsBankAgencyPlaceholder: "Ex.: 1234",
      accountsBankAgencyRequired: "Informe a agência.",
      accountsBankNumberLabel: "Conta",
      accountsBankNumberPlaceholder: "Ex.: 123456",
      accountsBankNumberRequired: "Informe o número da conta.",
      accountsBankDigitLabel: "Dígito",
      accountsBankDigitPlaceholder: "Ex.: 7",
      accountsBankDigitRequired: "Informe o dígito.",
      accountsBankTypeLabel: "Tipo de conta bancária",
      accountsBankTypeCurrent: "Conta corrente",
      accountsBankTypeSavings: "Poupança",
      accountsBankTypePayment: "Conta de pagamento",
      accountsBankTypeSalary: "Conta salário",
      accountsBankIdMissing:
        "O banco foi registrado, mas a API não retornou o ID. Atualize a API e tente novamente.",
      accountsBankSelectionLabel: "Banco",
      accountsBankSelectionPlaceholder: "Selecione o banco",
      accountsBankSelectionRequired: "Selecione o banco.",
      accountsBankOther: "Outro banco",
      accountsBankTagLabel: "Tag",
      accountsBankTagPlaceholder: "Ex.: Conta principal",
      accountsBankTagRequired: "Informe uma tag para o banco.",
      accountsCurrencyLabel: "Moeda",
      currencyReal: "Real",
      currencyBolivar: "Bolívar",
      currencyDollar: "Dólar",
      currencySonic: "Sonic",
      currencyBitcoin: "Bitcoin",
      currencyTether: "Tether",
      currencyGrams: "Gramas",
      monthsTab: "Meses Financeiros",
      monthsTitle: "Meses financeiros e fechamento contábil",
      monthsSubtitle: "Abra ou feche períodos para proteger os lançamentos contábeis.",
      fiscalYear: "Ano fiscal",
      financialMonth: "Mês financeiro",
      monthStatus: "Status do mês",
      monthAudit: "Fechamento / auditoria",
      monthAction: "Ação",
      monthOpen: "Aberto",
      monthClosed: "Fechado",
      closeMonth: "Fechar mês",
      reopenMonth: "Reabrir mês",
      monthsLoading: "Carregando meses financeiros...",
      monthsErrorTitle: "Não foi possível carregar os meses",
      monthsErrorDescription: "Confira a conexão e tente carregar os meses novamente.",
      monthsEmptyTitle: "Nenhum mês financeiro encontrado",
      monthsEmptyDescription: "Os períodos financeiros desta igreja aparecerão aqui.",
      monthClosedSuccess: "Mês financeiro fechado com sucesso.",
      monthReopenedSuccess: "Mês financeiro reaberto com sucesso.",
      monthUpdateError: "Não foi possível atualizar o mês financeiro.",
      conceptCatalog: "Catálogo de Conceitos Financeiros (Plano de Contas)",
      conceptSubtitle: "Classificação contábil e efeito de cada conceito financeiro.",
      newConcept: "Novo Conceito",
      loadingConcepts: "Carregando conceitos financeiros...",
      conceptsError: "Não foi possível carregar os conceitos",
      conceptsRetryDescription: "Tente carregar as informações novamente.",
      retry: "Tentar novamente",
      conceptsEmpty: "Não há conceitos financeiros",
      conceptsEmptyDescription: "Os conceitos configurados para esta igreja aparecerão aqui.",
      conceptsNoFilterResults: "Nenhum conceito corresponde aos filtros",
      conceptsNoFilterDescription: "Altere ou remova os filtros para ver outros conceitos.",
      conceptName: "Nome do Conceito",
      conceptType: "Tipo",
      pix: "Pix",
      viewPix: "Ver Pix",
      pixDetailsTitle: "Pix configurado no conceito",
      pixQrCodeLabel: "QR Code Pix",
      pixQrCodeUnavailable: "Este conceito não possui uma imagem de QR Code Pix.",
      pixIdentifierLabel: "Identificador Pix",
      pixCopyPasteLabel: "Código Pix copia e cola",
      createStaticPix: "Gerar Pix",
      creatingStaticPix: "Gerando Pix...",
      createStaticPixError: "Não foi possível gerar o Pix deste conceito. Tente novamente.",
      createStaticPixConfirmTitle: "Gerar Pix estático?",
      createStaticPixConfirmDescription: "Será criado um QR Code Pix estático para este conceito de entrada. Deseja continuar?",
      copyPixCode: "Copiar código Pix",
      pixCodeCopied: "Código Pix copiado.",
      pixCopyError: "Não foi possível copiar o código Pix.",
      statementCategory: "Categoria Contábil DRE",
      cashFlow: "Fluxo de Caixa",
      result: "DRE",
      balance: "Balanço",
      operational: "Operacional",
      active: "Ativo",
      inactive: "Inativo",
      income: "Entrada",
      outgo: "Saída",
      purchase: "Compra / Ativo",
      transfer: "Transferência",
      reversal: "Estorno",
      filterByType: "Filtrar por tipo",
      filterByCategory: "Filtrar por categoria",
      allConceptTypes: "Todos os tipos",
      allCategories: "Todas as categorias",
      searchByName: "Buscar por nome",
      nameSearchPlaceholder: "Digite o nome do conceito...",
      clearNameSearch: "Limpar busca por nome",
      newConceptTitle: "Novo Conceito Financeiro",
      newConceptSubtitle: "Informe os dados e os indicadores contábeis do conceito.",
      defaultDescription: "Conceito contábil configurado pela administração",
      name: "Nome",
      code: "Código",
      namePlaceholder: "Ex.: Dízimo para Missões Especiais",
      codePlaceholder: "REC-009",
      type: "Tipo",
      officialCategory: "Categoria DRE Oficial",
      costCenter: "Centro de Custo",
      general: "Geral",
      createConcept: "Criar Conceito",
      editConcept: "Editar",
      editConceptTitle: "Editar Conceito Financeiro",
      editConceptSubtitle: "Atualize os dados e os indicadores contábeis do conceito.",
      description: "Descrição",
      descriptionPlaceholder: "Descreva o uso deste conceito financeiro",
      saveChanges: "Salvar alterações",
      saveConceptError: "Não foi possível salvar o conceito. Tente novamente.",
      missingChurch: "Selecione a igreja ativa e tente novamente.",
      categoryRevenue: "REVENUE — Receitas operacionais e dízimos",
      categoryOpex: "OPEX — Despesas operacionais recorrentes",
      categoryCapex: "CAPEX — Investimentos em ativos e longo prazo",
      categoryMinistryTransfers: "MINISTRY_TRANSFERS — Repasses ministeriais",
      categoryCogs: "COGS — Custos diretos de eventos",
      categoryOther: "OTHER — Outros",
      guideButton: "Entenda as categorias e os indicadores",
      guideTitle: "Entenda os conceitos financeiros",
      guideIntro: "As categorias e os indicadores mostram como cada conceito aparece nos relatórios financeiros.",
      categoryGuideTitle: "Categorias do demonstrativo",
      indicatorGuideTitle: "Entenda os indicadores",
      indicatorGuideIntro: "Esses indicadores determinam como o conceito será refletido nos relatórios financeiros. Eles podem ser ajustados conforme necessário para casos específicos.",
      categoryGuide: {
        REVENUE: { title: "REVENUE · Entradas operacionais e doações recorrentes", description: "Valores que a igreja recebe no período, como dízimos, ofertas e doações.", simple: "Em termos simples: é o dinheiro que entrou.", example: "Exemplo: contribuição mensal dos membros." },
        OPEX: { title: "OPEX · Despesas operacionais do dia a dia", description: "Gastos do funcionamento normal da igreja no dia a dia.", simple: "Em termos simples: custos para manter tudo em operação.", example: "Exemplo: água, luz, internet, limpeza e equipe administrativa." },
        CAPEX: { title: "CAPEX · Investimentos e gastos de capital de longo prazo", description: "Gastos para melhorar ou adquirir bens de uso duradouro.", simple: "Em termos simples: investimento de longo prazo, não gasto do dia a dia.", example: "Exemplo: reforma, compra de equipamento de som ou projetor." },
        MINISTRY_TRANSFERS: { title: "MINISTRY_TRANSFERS · Repasses para ministérios", description: "Valores repassados pela igreja a ministérios, departamentos ou projetos internos.", simple: "Em termos simples: dinheiro destinado a outra área da igreja.", example: "Exemplo: repasse de recursos para um ministério." },
        COGS: { title: "COGS · Custos diretos para entregar serviços ou projetos", description: "Gastos diretamente ligados a uma ação, projeto ou evento específico.", simple: "Em termos simples: sem esse gasto, aquela atividade não acontece.", example: "Exemplo: compra de materiais para um evento social." },
        OTHER: { title: "OTHER · Receitas ou despesas extraordinárias", description: "Movimentos fora da rotina principal, que não se encaixam nas categorias anteriores.", simple: "Em termos simples: casos pontuais.", example: "Exemplo: venda de um bem antigo ou recebimento de reembolso." },
      },
      indicatorGuide: {
        cashFlow: { title: "Impacta o fluxo de caixa", description: "Marque quando o lançamento altera o saldo disponível após o pagamento ou recebimento." },
        result: { title: "Impacta o resultado (DRE)", description: "Use quando o valor deve compor a Demonstração do Resultado, afetando lucro ou prejuízo." },
        balance: { title: "Movimento patrimonial (fora do DRE)", description: "Selecione para movimentos que ajustam ativos, passivos ou saldos patrimoniais, mesmo quando não compõem o DRE." },
        operational: { title: "Evento operacional recorrente", description: "Habilite para compromissos rotineiros do dia a dia da igreja, ligados às operações principais." },
      },
    },
    memberRegistration: {
      brandTagline: "Gestão que serve à igreja",
      eyebrow: "Cadastro de membros",
      title: "Cadastro de membro",
      subtitle:
        "Preencha seus dados para que a secretaria da igreja possa revisar e confirmar seu cadastro.",
      churchFallback: "Igreja",
      language: "Idioma",
      requiredNote: "Os campos com * são obrigatórios.",
      loading: "Carregando o cadastro...",
      photoSectionTitle: "Foto de perfil",
      photoAdd: "Adicionar foto",
      photoChange: "Trocar foto",
      photoHint:
        "Use uma foto nítida do seu rosto. Ela ajuda a igreja a identificar você.",
      photoRequired: "A foto de perfil é obrigatória.",
      photoTooLarge: "A foto deve ter no máximo 25 MB.",
      photoInvalidType:
        "Formato não aceito. Envie uma imagem JPEG, PNG ou WebP.",
      photoProcessError:
        "Não foi possível preparar a foto. Tente novamente.",
      personalSectionTitle: "Dados pessoais",
      fullName: "Nome completo",
      fullNamePlaceholder: "Nome e sobrenome",
      fullNameRequired: "Informe seu nome completo.",
      phone: "Telefone",
      phonePlaceholder: "Ex.: (11) 91234-5678",
      phoneRequired: "Informe seu telefone.",
      email: "E-mail",
      emailPlaceholder: "voce@email.com",
      emailInvalid: "Informe um e-mail válido.",
      cpf: "CPF",
      document: "Documento",
      cpfPlaceholder: "000.000.000-00",
      documentPlaceholder: "Número do documento",
      birthdate: "Data de nascimento",
      birthdateFuture: "A data de nascimento não pode ser futura.",
      conversionDate: "Data de conversão",
      conversionDateRequired: "Informe a data de conversão.",
      conversionDateFuture: "A data de conversão não pode ser futura.",
      gender: "Sexo",
      genderPlaceholder: "Selecione",
      genderMale: "Masculino",
      genderFemale: "Feminino",
      genderNotInformed: "Prefiro não informar",
      addressTitle: "Endereço",
      addressOptional: "(opcional)",
      addressStreet: "Rua",
      addressNumber: "Número",
      addressComplement: "Complemento",
      addressDistrict: "Bairro",
      addressCity: "Cidade",
      addressState: "Estado",
      addressZipCode: "CEP",
      lgpdLabel:
        "Autorizo a igreja a armazenar meus dados e minha foto para fins administrativos internos relacionados à gestão de membros.",
      lgpdRequired:
        "É necessário aceitar o tratamento dos dados para continuar.",
      submit: "Enviar meu cadastro",
      submitting: "Enviando cadastro...",
      submitErrorTitle: "Não foi possível enviar",
      submitErrorGeneric:
        "Algo deu errado ao enviar seu cadastro. Tente novamente.",
      submitErrorDuplicate:
        "Já existe um membro com este CPF/documento ou e-mail nesta igreja. Fale com a secretaria.",
      submitErrorPhoto:
        "Não foi possível enviar sua foto. Verifique o formato e o tamanho e tente novamente.",
      submitErrorToken:
        "Este link não é mais válido. Peça um novo link à igreja.",
      submitErrorNetwork:
        "Sem conexão com o servidor. Verifique sua internet e tente novamente.",
      successTitle: "Cadastro enviado",
      successMessage:
        "Seus dados foram recebidos e ficarão pendentes de revisão pela secretaria da igreja.",
      successHint:
        "Você pode fechar esta página. Se precisar corrigir algo, use o mesmo link novamente.",
      invalidTitle: "Link inválido ou expirado",
      invalidMessage:
        "Este link de cadastro não está mais disponível. Peça um novo link à secretaria da igreja.",
      loadErrorTitle: "Não foi possível carregar",
      loadErrorMessage: "Verifique sua conexão e tente novamente.",
      retry: "Tentar novamente",
      secureNote: "Seus dados são enviados com segurança para a igreja.",
    },
    members: {
      eyebrow: "Secretaria & Membresia",
      title: "Membros da Igreja",
      subtitle:
        "Diretório de membros registrados, situação cadastral e dados de contato.",
      refresh: "Atualizar",
      searchPlaceholder: "Buscar por nome, e-mail, telefone ou documento...",
      statusFilterLabel: "Filtrar por situação",
      allStatuses: "Todas as situações",
      statusApproved: "Ativo",
      statusPending: "Pendente",
      statusInactive: "Inativo",
      statusUnknown: "Sem situação",
      treasurer: "Tesouraria",
      memberSince: "Membro desde",
      birthdate: "Nascimento",
      dni: "Documento",
      noDni: "Documento não informado",
      noEmail: "E-mail não informado",
      noPhone: "Telefone não informado",
      noAddress: "Endereço não informado",
      emptyTitle: "Nenhum membro cadastrado",
      emptyDescription:
        "Quando a igreja registrar membros, eles aparecerão aqui.",
      emptyFilteredTitle: "Nenhum membro encontrado",
      emptyFilteredDescription:
        "Ajuste a busca ou os filtros para encontrar outros membros.",
      clearFilters: "Limpar filtros",
      errorTitle: "Não foi possível carregar os membros",
      errorDescription: "Verifique a conexão e tente novamente.",
      retry: "Tentar novamente",
      loading: "Carregando membros...",
      showing: "Mostrando",
      of: "de",
      paginationItems: "membros",
      paginationPage: "Página",
      paginationPerPage: "Membros por página:",
      directoryTab: "Diretório",
      pendingTab: "Pendentes",
      pendingSubtitle:
        "Cadastros feitos pelo link de registro que aguardam revisão.",
      pendingSearchPlaceholder:
        "Buscar por nome, e-mail, telefone ou documento...",
      pendingEmptyTitle: "Nenhum cadastro pendente",
      pendingEmptyDescription:
        "Quando alguém se cadastrar pelo link de registro, aparecerá aqui para revisão.",
      pendingErrorTitle: "Não foi possível carregar os cadastros pendentes",
      pendingErrorDescription: "Verifique a conexão e tente novamente.",
      pendingLoading: "Carregando cadastros pendentes...",
      pendingRegisteredAt: "Registrado em",
      pendingPaginationItems: "cadastros",
      pendingPaginationPerPage: "Cadastros por página:",
      pendingPartialResults:
        "A busca considera apenas os primeiros 2.000 cadastros pendentes.",
      approve: "Aprovar",
      reject: "Rejeitar",
      approveTitle: "Aprovar cadastro",
      approveDescription:
        "O cadastro pendente será aprovado e o membro passará a fazer parte do diretório da igreja.",
      approveConfirm: "Aprovar membro",
      rejectTitle: "Rejeitar cadastro",
      rejectDescription:
        "O cadastro pendente será removido permanentemente. Esta ação não pode ser desfeita.",
      rejectConfirm: "Rejeitar membro",
      approveSuccess: "Cadastro aprovado com sucesso.",
      rejectSuccess: "Cadastro rejeitado e removido.",
      approveError: "Não foi possível aprovar o cadastro.",
      rejectError: "Não foi possível rejeitar o cadastro.",
      partialResults:
        "A busca considera apenas os primeiros 2.000 membros do cadastro.",
      edit: "Editar",
      editTitle: "Editar membro",
      fullName: "Nome completo",
      fullNamePlaceholder: "Ex: João da Silva",
      email: "E-mail",
      emailPlaceholder: "membro@email.com",
      phone: "Telefone",
      phonePlaceholder: "+55 11 91234-5678",
      documentPlaceholder: "CPF ou documento",
      conversionDate: "Data de conversão",
      baptismDate: "Data de batismo",
      statusLabel: "Situação",
      treasurerDescription: "Membro responsável pela tesouraria",
      saveChanges: "Salvar alterações",
      updateSuccess: "Membro atualizado com sucesso.",
      updateError: "Não foi possível atualizar o membro.",
      errNameRequired: "Informe o nome completo.",
      errEmailRequired: "Informe o e-mail.",
      errEmailInvalid: "Informe um e-mail válido.",
      errPhoneRequired: "Informe o telefone.",
      errDniRequired: "Informe o documento.",
      errStatusRequired: "Selecione a situação.",
      viewDetails: "Ver detalhes",
      pendingDetailTitle: "Detalhes do cadastro",
      pendingDetailSubtitle: "Revise os dados antes de aprovar ou rejeitar.",
      detailPersonalData: "Dados pessoais",
      detailAddressData: "Endereço",
      detailMembershipData: "Vínculo e datas",
      detailConsentData: "Consentimento LGPD",
      detailNoData: "Não informado",
      gender: "Sexo",
      genderMale: "Masculino",
      genderFemale: "Feminino",
      genderNotInformed: "Prefiro não informar",
      addressStreet: "Rua",
      addressNumber: "Número",
      addressComplement: "Complemento",
      addressDistrict: "Bairro",
      addressCity: "Cidade",
      addressState: "Estado",
      addressZipCode: "CEP",
      lgpdConsentAccepted: "Consentimento aceito",
      lgpdConsentRejected: "Consentimento não aceito",
      lgpdConsentAt: "Aceito em",
      lgpdConsentSource: "Origem",
      registrationLink: "Gerar link de registro",
      registrationLinkTitle: "Link de registro de membros",
      registrationLinkSubtitle: "Compartilhe este link com os irmãos da igreja",
      registrationLinkDescription:
        "Qualquer pessoa com este link poderá preencher o formulário de cadastro de membros da igreja.",
      registrationLinkLabel: "Link de registro",
      registrationLinkCopy: "Copiar link",
      registrationLinkCopied: "Link copiado",
      registrationLinkCopyError:
        "Não foi possível copiar o link. Selecione-o e copie manualmente.",
      registrationLinkHint:
        "O link é exclusivo da igreja. Compartilhe apenas com quem deseja convidar.",
      registrationLinkErrorTitle: "Não foi possível gerar o link",
      registrationLinkErrorDescription:
        "Verifique a conexão e tente novamente.",
      registrationLinkRetry: "Tentar novamente",
      registrationLinkLoading: "Gerando link de registro...",
      registrationLinkWhatsApp: "Compartilhar no WhatsApp",
      registrationLinkWhatsAppMessage:
        "Olá! Compartilho o link para você se cadastrar como membro da igreja",
    },
    schedule: {
      eyebrow: "Planejamento Operativo",
      title: "Agenda & Escalas Ministeriais",
      subtitle:
        "Programação de cultos, eventos e escalas de participantes por departamento.",
      newEvent: "Programar evento",
      refresh: "Atualizar",
      filterType: "Tipo de evento",
      filterStatus: "Situação",
      filterVisibility: "Visibilidade",
      allTypes: "Todos os tipos",
      allStatuses: "Todas as situações",
      allVisibilities: "Todas as visibilidades",
      clearFilters: "Limpar filtros",
      loading: "Carregando eventos...",
      errorTitle: "Não foi possível carregar os eventos",
      errorDescription: "Verifique a conexão e tente novamente.",
      retry: "Tentar novamente",
      emptyTitle: "Nenhum evento programado",
      emptyDescription:
        "Quando a igreja programar cultos ou atividades, eles aparecerão aqui.",
      emptyFilteredTitle: "Nenhum evento encontrado",
      emptyFilteredDescription:
        "Ajuste os filtros para encontrar outros eventos.",
      showing: "Mostrando",
      of: "de",
      paginationItems: "eventos",
      paginationPage: "Página",
      paginationPerPage: "Eventos por página:",
      location: "Local",
      director: "Direção",
      preacher: "Pregação",
      visibility: "Visibilidade",
      departments: "Departamentos",
      participants: "participantes",
      noTeams: "Sem departamentos escalados",
      noLocation: "Local não informado",
      visibilityPublic: "Pública",
      visibilityInternal: "Somente líderes",
      typeSundayService: "Culto / Reuniões",
      typeBibleStudy: "Estudo bíblico",
      typeYouthMeeting: "Reunião de jovens",
      typeWomenMeeting: "Reunião de mulheres",
      typeMenMeeting: "Reunião de homens",
      typeChildrenMeeting: "Reunião de crianças",
      typePrayerVigil: "Vigília de oração",
      typeRehearsal: "Ensaio",
      typeCell: "Célula",
      typeMinistryMeeting: "Reunião de ministério",
      typeSpecialEvent: "Evento especial",
      typeOther: "Outro",
      statusDraft: "Rascunho",
      statusPublished: "Publicado",
      statusSuspended: "Suspenso",
      statusCancelled: "Cancelado",
      statusCompleted: "Concluído",
      createTitle: "Programar culto ou evento",
      editTitle: "Editar evento",
      createSubtitle: "Preencha os dados do culto, reunião ou atividade.",
      saveEvent: "Salvar evento",
      saveAndPublish: "Salvar e publicar",
      createAndPublishSuccess: "Evento criado e publicado com sucesso.",
      updateAndPublishSuccess: "Evento atualizado e publicado com sucesso.",
      editEvent: "Editar",
      statusReadOnlyHint:
        "A mudança de situação é feita pelas ações do evento.",
      sectionEvent: "Dados do evento",
      sectionSchedule: "Data e hora",
      sectionPeople: "Direção e pregação",
      sectionRoster: "Equipe e responsáveis",
      fieldType: "Tipo de evento",
      fieldTitle: "Título",
      titlePlaceholder: "Ex: Culto dominical de Santa Ceia",
      fieldDescription: "Descrição",
      descriptionPlaceholder: "Notas ou detalhes do evento...",
      fieldStartsAt: "Início",
      fieldEndsAt: "Fim",
      fieldLocationName: "Local / Endereço",
      locationPlaceholder: "Ex: Templo principal, Rua 1...",
      fieldStatus: "Situação",
      changeStatus: "Mudar situação",
      newStatus: "Nova situação",
      statusUpdated: "Situação atualizada com sucesso.",
      statusUpdateError: "Não foi possível atualizar a situação.",
      actionPublish: "Publicar",
      actionSuspend: "Suspender",
      actionCancel: "Cancelar evento",
      actionComplete: "Concluir",
      confirmCancelTitle: "Cancelar evento",
      confirmCancelDescription:
        "O evento será cancelado e não poderá ser reativado. Deseja continuar?",
      confirmCancelAction: "Cancelar evento",
      confirmCompleteTitle: "Concluir evento",
      confirmCompleteDescription:
        "O evento será marcado como concluído. Deseja continuar?",
      confirmCompleteAction: "Concluir evento",
      memberPlaceholder: "Buscar membro...",
      memberSearchPlaceholder: "Buscar por nome, documento ou e-mail...",
      memberEmptyText: "Nenhum membro encontrado.",
      nameLabel: "Nome do convidado ou responsável",
      namePlaceholder: "Digite o nome",
      addMember: "Adicionar membro",
      add: "Adicionar",
      person: "Pessoa",
      personPlaceholder: "Buscar membro ou digitar convidado...",
      responsibility: "Responsabilidade",
      responsibilityPlaceholder: "Ex: Louvor, Som, Recepção",
      responsibilityOptions: [
        "Louvor & Adoração",
        "Som e Multimídia",
        "Recepção & Boas-vindas",
      ],
      responsibilityHint:
        "Selecione uma opção ou escreva uma responsabilidade personalizada.",
      detail: "Função",
      useResponsibility: "Usar responsabilidade",
      addResponsible: "Adicionar responsável",
      noAssignments: "Ainda não há responsáveis escalados.",
      errPersonRequired: "Informe a pessoa.",
      errResponsibilityRequired: "Informe a responsabilidade.",
      errDateRequired: "Selecione a data.",
      dateLabel: "Data",
      useAsGuest: "Usar como convidado",
      removeParticipant: "Remover participante",
      noParticipants: "Sem participantes escalados.",
      catalogLoading: "Carregando...",
      errTitleRequired: "Informe o título do evento.",
      errStartsAtRequired: "Informe a data e hora de início.",
      errEndsAtRequired: "Informe a data e hora de término.",
      errEndsAtBeforeStart: "O término deve ser depois do início.",
      errLocationRequired: "Informe o local.",
      errDirectorRequired: "Informe o responsável pela direção.",
      createSuccess: "Evento programado com sucesso.",
      updateSuccess: "Evento atualizado com sucesso.",
      saveError: "Não foi possível salvar o evento.",
    },
    departments: {
      settingsTab: "Departamentos",
      title: "Departamentos da Igreja",
      subtitle:
        "Estrutura ministerial, líderes e situação de cada departamento.",
      newDepartment: "Novo departamento",
      editDepartment: "Editar departamento",
      searchPlaceholder: "Buscar por nome do departamento...",
      filterStatus: "Filtrar por situação",
      allStatuses: "Todas as situações",
      statusActive: "Ativo",
      statusInactive: "Inativo",
      leaders: "Líderes",
      noLeaders: "Sem líderes designados",
      noDescription: "Sem descrição",
      edit: "Editar",
      deactivate: "Desativar",
      activate: "Ativar",
      emptyTitle: "Nenhum departamento cadastrado",
      emptyDescription:
        "Crie a estrutura de departamentos da igreja. Os líderes podem ser designados depois.",
      noResultsTitle: "Nenhum departamento encontrado",
      noResultsDescription: "Ajuste a busca ou os filtros.",
      clearFilters: "Limpar filtros",
      errorTitle: "Não foi possível carregar os departamentos",
      errorDescription: "Verifique a conexão e tente novamente.",
      retry: "Tentar novamente",
      refresh: "Atualizar",
      loading: "Carregando departamentos...",
      showing: "Mostrando",
      of: "de",
      paginationItems: "departamentos",
      paginationPage: "Página",
      paginationPerPage: "Departamentos por página:",
      name: "Nome",
      namePlaceholder: "Ex: Louvor e Adoração",
      description: "Descrição",
      descriptionPlaceholder: "Descreva a função do departamento...",
      activeLabel: "Departamento ativo",
      activeDescription:
        "Departamentos inativos não aparecem no formulário de eventos.",
      leadersSection: "Líderes do departamento",
      leadersSectionDescription:
        "Designar membros da igreja e o papel de cada um. É opcional.",
      addLeader: "Adicionar líder",
      removeLeader: "Remover",
      member: "Membro",
      memberPlaceholder: "Selecione um membro",
      role: "Função",
      rolePlaceholder: "Ex: Líder, Co-líder, Músico",
      currentLeader: "Líder atual",
      createSuccess: "Departamento criado com sucesso.",
      updateSuccess: "Departamento atualizado com sucesso.",
      statusSuccess: "Situação do departamento atualizada.",
      statusError: "Não foi possível atualizar a situação.",
      createError: "Não foi possível criar o departamento.",
      updateError: "Não foi possível atualizar o departamento.",
      errNameRequired: "Informe o nome do departamento.",
      errLeaderMemberRequired: "Selecione o membro líder.",
      errLeaderRoleRequired: "Informe a função do líder.",
      errDuplicateLeader: "O mesmo membro não pode ser líder duas vezes.",
      confirmDeactivateTitle: "Desativar departamento",
      confirmDeactivateDescription:
        "O departamento deixará de aparecer no formulário de eventos, mas os eventos existentes serão mantidos.",
      confirmDeactivate: "Desativar",
      confirmActivateTitle: "Ativar departamento",
      confirmActivateDescription:
        "O departamento voltará a aparecer no formulário de eventos.",
      confirmActivate: "Ativar",
      noMembers: "Nenhum membro aprovado encontrado.",
      loadingMembers: "Carregando membros...",
    },
    settingsPage: {
      eyebrow: "Administração do Sistema",
      title: "Configurações da Gloria Finance",
      subtitle: "Perfil da igreja, departamentos e integração com WhatsApp",
      churchTab: "Perfil da Igreja",
      whatsappTab: "Integração WhatsApp",
      telegramTitle: "Telegram Bot",
      telegramConnected: "Conectado",
      telegramDisconnected: "Não conectado",
      telegramConnectedDescription:
        "Seu usuário já está vinculado ao chatbot de Telegram da plataforma (@GlóriaAssistance).",
      telegramDisconnectedDescription:
        "Conecte seu usuário ao chatbot de Telegram da Gloria Finance para interagir diretamente com a plataforma.",
      telegramConnectButton: "Conectar Telegram",
      telegramErrorFallback:
        "Não foi possível gerar o link de conexão com o Telegram.",
      telegramRetry: "Tentar novamente",
      telegramModalTitle: "Conectar ao Telegram",
      telegramModalSubtitle: "Vinculação do usuário com @GlóriaAssistance",
      telegramModalDescription:
        "Seu link temporário de uso único está pronto. Clique no botão abaixo para abrir o Telegram em uma nova aba e concluir a vinculação.",
      telegramModalLinkLabel: "Link direto do bot",
      telegramModalHint:
        "Este token é temporário e de uso único. Após clicar em Iniciar (/start) no Telegram, seu usuário ficará vinculado.",
      telegramModalOpenButton: "Abrir no Telegram",
      telegramModalCopied: "Link copiado para a área de transferência.",
      telegramModalCopyError: "Não foi possível copiar o link automaticamente.",
      telegramModalCopyButton: "Copiar link",
    },
    dashboard: {
      title: "Painel Executivo de Tesouraria",
      subtitle:
        "Disponibilidade líquida, demonstrativo de resultados eclesiásticos (DRE) e gestão de contas",
      totalAvailability: "Disponibilidade Total",
      accountsInTreasury: "contas na tesouraria",
      periodIncome: "Receitas do Período",
      periodIncomeDesc: "Entradas operacionais confirmadas",
      noIncome: "Sem receitas registradas no período",
      periodExpense: "Despesas do Período",
      operatingRatio: "Índice operacional",
      noExpense: "Sem despesas registradas no período",
      surplusDeficit: "Superávit / Déficit",
      accumulatedSurplus: "Superávit acumulado",
      operatingDeficit: "Déficit operacional",
      availabilityAccountsTitle: "Contas de Disponibilidade & Conciliação",
      availabilityAccountsSubtitle:
        "Contas bancárias oficiais, fundos fixos e carteiras registradas na tesouraria",
      banksTotal: "Bancos",
      cashTotal: "Caixa / Fundos",
      receivablesTitle: "Contas a Receber & Empréstimos",
      receivablesSubtitle:
        "Aportes comprometidos, votos eclesiásticos e empréstimos",
      pendingCount: "pendentes",
      totalPending: "Total Pendente",
      collectedLiquidated: "Recebido / Liquidado",
      viewAllReceivables: "Ver Todas as Contas a Receber",
      payablesTitle: "Obrigações & Faturas a Pagar",
      payablesSubtitle: "Compromissos com fornecedores e serviços básicos",
      totalToSettle: "Total a liquidar",
      managePayables: "Gerenciar Contas a Pagar",
      noPayables:
        "Não há obrigações nem faturas a pagar pendentes na tesouraria.",
      noReceivables: "Sem registros de empréstimos a receber.",
      ledgerTitle: "Últimos Lançamentos do Livro Caixa",
      ledgerSubtitle: "Movimentações confirmadas no exercício contábil atual",
      viewFullLedger: "Ver Livro Caixa Completo",
      noLedgerRecords: "Não há lançamentos registrados no Livro Caixa.",
      dueOn: "Vence",
      debtor: "Devedor",
      bankAccount: "Conta Bancária",
      cashFund: "Fundo Fixo / Caixa",
      investment: "Investimento / Poupança",
      digitalWallet: "Carteira Digital",
      bookBalance: "Saldo",
      dreButton: "Demonstrativo DRE",
      cashFlowButton: "Fluxo de Caixa",
      ledgerButton: "Livro Caixa",
    },
    records: {
      title: "Livro Caixa / Razão Financeiro",
      subtitle:
        "Entradas, saídas e transferências com rastreabilidade contábil oficial",
      quickStats: {
        filteredIncome: "Receitas Filtradas",
        filteredExpense: "Despesas Filtradas",
        netResult: "Saldo Filtrado",
        totalRecords: "Total de Lançamentos",
      },
      filters: {
        searchPlaceholder: "Buscar por conceito, notas ou membro...",
        allTypes: "Todos os Tipos",
        income: "Entrada (Receita)",
        outgo: "Saída (Despesa)",
        purchase: "Compra",
        reversal: "Estorno",
        transfer: "Transferência",
        allAccounts: "Todas as Contas",
        allConcepts: "Todos os Conceitos",
        conceptFilterPlaceholder: "Filtrar por conceito...",
        startDate: "Data Inicial",
        endDate: "Data Final",
        clearFilters: "Limpar Filtros",
        activeFilters: "Filtros Ativos",
      },
      table: {
        date: "Data",
        concept: "Conceito / Descrição",
        type: "Tipo de Movimento",
        account: "Conta de Disponibilidade",
        amount: "Valor",
        status: "Status",
        actions: "Ações",
        contributor: "Contribuinte / Aportante",
        noData:
          "Nenhum lançamento financeiro encontrado para os filtros selecionados.",
        viewVoucher: "Ver Comprovante",
        cancelRecord: "Cancelar / Estornar",
        compensated: "Compensado",
        pending: "Pendente",
        void: "Cancelado",
        viewMore: "Ver mais",
        viewLess: "Ver menos",
        installmentBadge: "Parcela",
        tagRevenue: "Receita",
        tagOpex: "Despesas operacionais",
        tagCapex: "Investimentos",
        tagCogs: "Custo dos produtos vendidos",
        tagMinistryTransfers: "Transferências ministeriais",
        tagOther: "Outros",
        tagAccountsPayable: "Contas a pagar",
        tagAccountsReceivable: "Contas a receber",
        tagRecurringPayment: "Pagamento recorrente",
        tagPurchase: "Compra",
        tagSupplier: "Fornecedor",
        tagFinancialRecord: "Lançamento financeiro",
        tagTransfer: "Transferência",
      },
      pagination: {
        showing: "Mostrando",
        to: "a",
        of: "de",
        results: "registros",
        rowsPerPage: "Registros por página:",
        previous: "Anterior",
        next: "Próxima",
        page: "Página",
      },
      cancelModal: {
        title: "Cancelar Lançamento Financeiro",
        description:
          "Tem certeza que deseja cancelar este registro? Esta operação enviará a anulação diretamente para a API contábil.",
        confirm: "Sim, Cancelar",
        cancel: "Voltar",
        canceling: "Cancelando...",
        error:
          "Não foi possível cancelar o lançamento. Verifique sua conexão e tente novamente.",
      },
      export: "Exportar",
      exportCsv: "Exportar CSV",
      exportCsvSubtitle: "Planilha estruturada (.csv)",
      exporting: "Exportando...",
      exportAsCsv: "Exportar como CSV",
      exportAsPdf: "Exportar como PDF",
      exportPdfSubtitle: "Documento para impressão (.pdf)",
      exportSuccess: "Exportação concluída com sucesso!",
      exportError: "Erro ao exportar registros.",
    },
    conceptSelect: {
      selectPlaceholder: "Selecione o conceito financeiro...",
      allConcepts: "Todos os conceitos",
      searchPlaceholder: "Buscar conceito por nome, código ou descrição...",
      noResults: "Nenhum conceito encontrado.",
      typeExpense: "Despesa",
      typePurchase: "Compra",
      typeTransfer: "Transf.",
      typeIncome: "Receita",
    },
    purchases: {
      title: "Compras",
      subtitle: "Gestão de compras, faturas fiscais e fornecedores da igreja",
      newPurchase: "Nova Compra",
      tabPurchases: "Compras",
      tabSuppliers: "Fornecedores",
      tabCash: "Compra à Vista",
      tabCredit: "Compra a Prazo (Crédito)",
      suppliers: {
        title: "Diretório de Fornecedores",
        subtitle:
          "Cadastro e gestão de empresas, prestadores e fornecedores eclesiásticos",
        newSupplier: "Novo Fornecedor",
        searchPlaceholder: "Buscar por nome, CNPJ/CPF ou email...",
        allTypes: "Todos os tipos",
        name: "Nome do Fornecedor",
        type: "Tipo / Categoria",
        dni: "CNPJ / CPF",
        phone: "Telefone",
        email: "E-mail",
        location: "Localização",
        actions: "Ações",
        view: "Ver Detalhes",
        newPurchase: "Nova Compra",
        noSuppliers: "Nenhum fornecedor encontrado.",
        registeredOn: "Cadastrado em",
        loadingSuppliers: "Carregando fornecedores...",
        errorLoadingSuppliers: "Erro ao carregar lista de fornecedores da API.",
        retry: "Tentar novamente",
        countRegistered: "fornecedores cadastrados",
        modal: {
          title: "Cadastrar Novo Fornecedor",
          name: "Nome da Empresa / Razão Social",
          dni: "CNPJ / CPF / Documento Fiscal",
          type: "Tipo de Fornecedor",
          phone: "Telefone de Contato",
          email: "E-mail Comercial",
          address: "Endereço",
          street: "Logradouro / Rua",
          number: "Número",
          city: "Cidade",
          state: "Estado / Província",
          zipCode: "CEP",
          cancel: "Cancelar",
          save: "Salvar Fornecedor",
          saving: "Salvando...",
          successCreated: "Fornecedor cadastrado com sucesso!",
          phoneRequired: "Informe o telefone de contato.",
          addressRequired: "Preencha todos os campos do endereço.",
          errorCreating: "Erro ao cadastrar fornecedor na API.",
        },
        types: {
          supplier: "Fornecedor Geral",
          technology: "Tecnologia & TI",
          financial: "Serviços Financeiros",
          logistics: "Logística & Transporte",
          consulting: "Consultoria & Assessoria",
          maintenance: "Manutenção & Obras",
          individual: "Pessoa Física",
        },
      },
      searchPlaceholder: "Buscar compras por descrição ou ID...",
      allCostCenters: "Todos os Centros de Custo",
      startDate: "Data Inicial",
      endDate: "Data Final",
      clearFilters: "Limpar Filtros",
      table: {
        date: "Data",
        description: "Descrição",
        tax: "Imposto",
        total: "Valor Total",
        actions: "Ações",
        viewDetail: "Visualizar Compra",
        noPurchases: "Nenhuma compra para mostrar.",
        purchaseNumber: "Compra",
      },
      detail: {
        title: "Detalhes da Compra",
        date: "Data da Compra",
        description: "Descrição",
        tax: "Imposto",
        total: "Valor Total",
        itemsTitle: "Itens da Compra",
        product: "Produto / Serviço",
        quantity: "Quantidade",
        unitPrice: "Valor Unitário",
        totalPrice: "Valor Total",
        invoiceTitle: "Fatura / Comprovante Anexo",
        noInvoice: "Nenhuma fatura anexada a esta compra.",
        viewInvoice: "Abrir Documento",
        downloadInvoice: "Baixar Fatura",
        close: "Fechar",
      },
      modal: {
        title: "Registrar Nova Compra",
        ocrNotice:
          "Você pode carregar o PDF da fatura para preenchimento inteligente automático.",
        ocrButton: "Ler Fatura (OCR)",
        ocrReading: "Lendo documento com IA...",
        ocrSuccess: "Dados da fatura extraídos com sucesso!",
        ocrError: "Não foi possível extrair dados automaticamente do PDF.",
        financialConcept: "Conceito Financeiro",
        costCenter: "Centro de Custo",
        availabilityAccount: "Conta de Disponibilidade",
        supplier: "Fornecedor",
        selectSupplier: "Selecione o fornecedor...",
        purchaseDate: "Data da Compra",
        description: "Descrição da Compra",
        descriptionPlaceholder:
          "Ex: Aquisição de equipamentos para transmissão de culto",
        total: "Valor Total da Fatura",
        tax: "Imposto / Retenção",
        taxDocument: "Documento Fiscal",
        taxDocType: "Tipo de Documento",
        taxDocNumber: "Número da Nota / Fatura",
        taxDocDate: "Data de Emissão",
        docInvoice: "Nota Fiscal / Fatura",
        docReceipt: "Recibo",
        docContract: "Contrato",
        docOther: "Outro Documento",
        installments: "Parcelas e Vencimentos",
        addInstallment: "Adicionar Parcela",
        installmentNumber: "Parcela",
        dueDate: "Vencimento",
        amount: "Valor da Parcela",
        itemsTitle: "Itens da Compra",
        addItem: "Adicionar Item",
        productName: "Nome do Produto / Serviço",
        invoiceFile: "Arquivo da Fatura / Comprovante (PDF ou Imagem)",
        invoiceFileHelper:
          "Obrigatório para prestação de contas (PDF, JPG, PNG até 10 MB)",
        invoiceAttached: "Fatura anexada",
        cancel: "Cancelar",
        save: "Registrar Compra",
        saving: "Registrando...",
        errConcept: "O conceito financeiro é obrigatório.",
        errCostCenter: "O centro de custo é obrigatório.",
        errAccount:
          "A conta de disponibilidade é obrigatória para compras à vista.",
        errSupplier: "O fornecedor é obrigatório para compras a prazo.",
        errDate: "A data da compra é obrigatória.",
        errDescription: "A descrição da compra é obrigatória.",
        errTotal: "O valor total deve ser maior que zero.",
        errItemsRequired: "Adicione pelo menos um item à compra.",
        errInstallmentsMismatch:
          "A soma das parcelas deve ser igual ao valor total da compra.",
        successCashCreated: "Compra à vista registrada com sucesso!",
        successCreditCreated:
          "Compra a prazo registrada com contas a pagar vinculadas!",
      },
    },
    addRecord: {
      title: "Novo Lançamento Financeiro",
      subtitle:
        "Registre receitas ou despesas com conciliação contábil em tempo real",
      date: "Data",
      concept: "Conceito",
      conceptPlaceholder: "Selecione o conceito financeiro...",
      costCenter: "Centro de custo",
      selectCostCenter: "Selecione o centro de custo...",
      optional: "Opcional",
      description: "Descrição",
      descriptionPlaceholder: "Descrição detalhada do lançamento",
      account: "Conta de disponibilidade",
      selectAccount: "Selecione a conta de disponibilidade...",
      amount: "Valor",
      voucherTitle: "Comprovante do movimento bancário",
      voucherHelper:
        "Obrigatório para movimentações de contas bancárias (PDF, JPG ou PNG até 10 MB)",
      voucherAttached: "Comprovante anexado",
      voucherClickOrDrag: "Clique ou arraste o comprovante aqui",
      voucherFormats: "PDF, JPG, PNG até 10 MB",
      voucherPreview: "Pré-visualização",
      cancel: "Cancelar",
      save: "Salvar",
      saving: "Salvando...",
      errDateRequired: "A data é obrigatória.",
      errConceptRequired: "Selecione um conceito financeiro.",
      errAccountRequired: "Selecione uma conta de disponibilidade.",
      errAmountPositive: "Informe um valor maior que zero.",
      errCostCenterRequired: "Selecione um centro de custo ativo.",
      errCatalogUnavailable: "Os cadastros financeiros ativos não estão disponíveis.",
      errDescriptionRequired: "A descrição é obrigatória.",
      errVoucherRequired:
        "O comprovante bancário é obrigatório para contas bancárias.",
      errFileSize: "O arquivo selecionado excede o limite máximo de 10 MB.",
      errFileType:
        "Formato não suportado. Envie arquivos PDF, JPG, PNG ou WEBP.",
      errGenericSave: "Não foi possível salvar o lançamento. Tente novamente.",
      successCreated: "Lançamento registrado com sucesso!",
    },
    commitments: {
      eyebrow: "MÓDULO DE COMPROMISSOS · TESOURARIA",
      title: "Contas a Pagar & Receber",
      subtitle:
        "Gestão completa de obrigações com fornecedores, parcelas e contas a receber da igreja.",
      tabPayables: "Contas a Pagar",
      tabReceivables: "Contas a Receber",
      newPayable: "Nova Conta a Pagar",
      kpiPendingPayables: "Total a Pagar Pendente",
      kpiPendingPayablesFooter: "Obrigações a vencer",
      kpiPaidPayables: "Amortizado / Pago",
      kpiPaidPayablesSubtitle: "Liquidado na tesouraria",
      kpiPaidPayablesFooter: "Pagamentos confirmados",
      kpiReceivables: "Total a Receber Pendente",
      kpiReceivablesPendingSub: "compromissos pendentes",
      kpiReceivablesFooter: "Recebimentos previstos",
      kpiInstallments: "Parcelas em Curso",
      kpiInstallmentsSub: "Parcelas pendentes de pagamento",
      kpiInstallmentsFooter: "Cronograma de parcelas",
      receivables: {
        searchPlaceholder:
          "Buscar por devedor, CPF/CNPJ, descrição ou conceito...",
        allStatuses: "Todos os status",
        allTypes: "Todos os tipos",
        clearFilters: "Limpar Filtros",
        colDebtor: "Devedor / Origem",
        colDescriptionConcept: "Descrição & Conceito",
        colInstallments: "Parcelas",
        colPaid: "Recebido",
        colPending: "Pendente",
        colTotal: "Total",
        colStatus: "Status",
        colActions: "Ações",
        viewDetails: "Visualizar",
        installmentsCount: "parcelas",
        createdLabel: "Criado em",
        emptyTitle: "Nenhuma conta a receber encontrada",
        emptyDescription:
          "Não há contas a receber registradas para esta igreja no momento.",
        emptyFilteredDescription:
          "Nenhum registro corresponde aos filtros selecionados.",
        errorTitle: "Não foi possível carregar as contas a receber",
        errorDescription:
          "Ocorreu um erro ao consultar o servidor do Gloria Finance.",
        retry: "Tentar novamente",
        paginationItemsLabel: "contas a receber",
        paginationPageLabel: "Página",
        paginationPerPageLabel: "Linhas por página:",
        statuses: {
          PENDING: "Pendente",
          PAID: "Liquidado",
          PENDING_ACCEPTANCE: "Aguardando Aceite",
          DENIED: "Recusado",
          PARTIAL_PAYMENT: "Pagamento Parcial",
        },
        types: {
          CONTRIBUTION: "Contribuição",
          SERVICE: "Serviço",
          INTERINSTITUTIONAL: "Interinstitucional",
          RENTAL: "Aluguel",
          LOAN: "Empréstimo",
          FINANCIAL: "Financeiro",
          LEGAL: "Jurídico",
        },
        debtorTypes: {
          MEMBER: "Membro",
          EXTERNAL: "Externo",
        },
        detailModalSubtitle: "Detalhes da Conta a Receber · Gloria Finance ERP",
        generalInfo: "Informações Gerais",
        debtorInfo: "Dados do Devedor",
        dniLabel: "Documento",
        phoneLabel: "Telefone",
        emailLabel: "E-mail",
        conceptLabel: "Conceito Financeiro",
        createdAtLabel: "Criado em",
        updatedAtLabel: "Atualizado em",
        createdByLabel: "Registrado por",
        descriptionLabel: "Descrição",
        totalAmountLabel: "Valor Total",
        paidAmountLabel: "Total Recebido",
        pendingAmountLabel: "Saldo Pendente",
        installmentsTitle: "Cronograma de Parcelas",
        colInstallmentNum: "Parcela",
        colDueDate: "Vencimento",
        colPaymentDate: "Data de Recebimento",
        noInstallments: "Nenhuma parcela vinculada a esta conta a receber.",
        selectInstallment: "Selecionar parcela",
        paymentAmount: "Valor do pagamento",
        selectedPending: "Total pendente selecionado",
        paymentAccount: "Conta de disponibilidade",
        selectPaymentAccount: "Selecione uma conta",
        paymentVoucher: "Comprovante",
        voucherRequired: "O comprovante é obrigatório para esta conta.",
        invalidVoucher: "Selecione um PDF ou imagem de até 10 MB.",
        invalidPaymentAmount:
          "Informe um valor maior que zero e até o total selecionado.",
        paymentError: "Não foi possível registrar o pagamento.",
        confirmPayment: "Confirmar pagamento",
        registerPayment: "Registrar pagamento",
        backToInstallments: "Voltar às parcelas",
        noPaymentAccounts: "Nenhuma conta ativa na mesma moeda disponível.",
        kpiCommittedLabel: "Total Comprometido",
        kpiCommittedSub: "contas filtradas",
        kpiCommittedFooterAll: "Todos os registros da igreja",
        kpiCommittedFooterFiltered: "Resumo conforme filtros aplicados",
        kpiCollectedLabel: "Total Recebido",
        kpiCollectedSub: "do total comprometido",
        kpiCollectedFooter: "Valores já liquidados",
        kpiPendingLabel: "Saldo a Receber",
        kpiPendingSub: "contas em aberto",
        kpiPendingFooter: "Valores pendentes de entrada",
        kpiInstallmentsLabel: "Parcelas Pendentes",
        kpiInstallmentsSub: "parcelas quitadas",
        kpiInstallmentsFooter: "Cronograma filtrado",
        kpiPartialNote: "parcial",
        newReceivable: "Nova Conta a Receber",
        form: {
          modalTitle: "Nova Conta a Receber",
          modalSubtitle:
            "Registre empréstimos, contribuições, aluguéis ou valores futuros a receber.",
          sectionGeneral: "Dados Gerais & Classificação",
          typeLabel: "Tipo de Conta a Receber",
          conceptLabel: "Conceito Financeiro",
          conceptPlaceholder: "Selecione o conceito financeiro...",
          conceptHintIncome:
            "Exibindo conceitos de receita para recebimentos futuros.",
          conceptHintLoan:
            "Para empréstimos concedidos, exibindo conceitos de saída.",
          accountLabel: "Conta de Disponibilidade",
          accountPlaceholder: "Selecione a conta de disponibilidade...",
          descriptionLabel: "Descrição",
          descriptionPlaceholder:
            "Ex: Empréstimo para inscrição no evento ou oferta mensal",
          sectionDebtor: "Dados do Devedor / Pagador",
          debtorTypeLabel: "Tipo de Devedor",
          memberSearchPlaceholder: "Filtrar membro por nome ou documento...",
          memberSelectLabel: "Selecionar Membro",
          memberSelectPlaceholder: "Selecione um membro da igreja...",
          membersLoading: "Carregando membros...",
          membersEmpty: "Nenhum membro encontrado.",
          dniLabelBrazil: "CNPJ ou CPF",
          dniLabelOther: "Documento de Identidade",
          dniPlaceholderBrazil: "000.000.000-00 ou 00.000.000/0000-00",
          dniPlaceholderOther: "Número do documento de identidade",
          debtorNameLabel: "Nome Completo / Razão Social",
          debtorNamePlaceholder: "Nome completo do devedor",
          debtorPhoneLabel: "Telefone",
          debtorPhonePlaceholder: "(11) 99999-9999",
          debtorEmailLabel: "E-mail",
          debtorEmailPlaceholder: "email@exemplo.com",
          debtorAddressLabel: "Endereço",
          debtorAddressPlaceholder: "Rua, número, bairro, cidade",
          sectionInstallments: "Cronograma de Parcelas",
          modeSingle: "Parcela Única",
          modeMultiple: "Parcelado",
          amountLabel: "Valor",
          dueDateLabel: "Data de Vencimento",
          totalAmountLabel: "Valor Total",
          installmentCountLabel: "Nº de Parcelas",
          firstDueDateLabel: "1º Vencimento",
          generateButton: "Gerar Parcelas",
          addInstallmentButton: "Adicionar Parcela",
          removeInstallment: "Remover",
          submitButton: "Salvar Conta a Receber",
          submittingButton: "Salvando...",
          successCreated: "Conta a receber registrada com sucesso!",
          errTypeRequired: "Selecione o tipo de conta a receber.",
          errDescriptionRequired: "Informe uma descrição.",
          errConceptRequired: "Selecione o conceito financeiro.",
          errAccountRequired: "Selecione a conta de disponibilidade.",
          errDebtorDniRequired: "Informe o documento do devedor.",
          errDebtorNameRequired: "Informe o nome do devedor.",
          errDebtorPhoneRequired: "Informe o telefone do devedor.",
          errDebtorEmailRequired: "Informe um e-mail válido para o devedor.",
          errDebtorAddressRequired: "Informe o endereço do devedor.",
          errInstallmentsRequired: "Adicione pelo menos uma parcela.",
          errInstallmentInvalid:
            "Todas as parcelas devem ter valor maior que zero e data de vencimento válida.",
          errGenericSubmit:
            "Não foi possível registrar a conta a receber. Tente novamente.",
        },
      },
      payables: {
        searchPlaceholder:
          "Buscar por fornecedor, documento, descrição ou conceito...",
        allStatuses: "Todos os status",
        clearFilters: "Limpar Filtros",
        colSupplier: "Fornecedor",
        colDescriptionDocument: "Descrição & Documento",
        colInstallments: "Parcelas",
        colDueDate: "Vencimento",
        colPaid: "Pago",
        colPending: "Pendente",
        colTotal: "Total",
        colStatus: "Status",
        colActions: "Ações",
        viewDetails: "Visualizar",
        installmentsCount: "parcelas",
        emptyTitle: "Nenhuma conta a pagar encontrada",
        emptyDescription:
          "Não há contas a pagar registradas para esta igreja no momento.",
        emptyFilteredDescription:
          "Nenhum registro corresponde aos filtros selecionados.",
        errorTitle: "Não foi possível carregar as contas a pagar",
        errorDescription:
          "Ocorreu um erro ao consultar o servidor do Gloria Finance.",
        retry: "Tentar novamente",
        paginationItemsLabel: "contas a pagar",
        paginationPageLabel: "Página",
        paginationPerPageLabel: "Linhas por página:",
        statuses: {
          PENDING: "Pendente",
          PARTIAL: "Pagamento Parcial",
          PAID: "Liquidado",
          OVERDUE: "Vencido",
        },
        documentTypes: {
          INVOICE: "Nota Fiscal / Fatura",
          RECEIPT: "Recibo",
          CONTRACT: "Contrato",
          OTHER: "Outro documento",
        },
        detailModalSubtitle: "Detalhes da Conta a Pagar · Gloria Finance ERP",
        generalInfo: "Informações Gerais",
        supplierInfo: "Dados do Fornecedor",
        supplierName: "Fornecedor",
        supplierDni: "Documento",
        supplierPhone: "Telefone",
        supplierEmail: "E-mail",
        taxDocumentInfo: "Documento Fiscal",
        taxDocumentType: "Tipo",
        taxDocumentNumber: "Número",
        taxDocumentDate: "Emissão",
        noDocument: "Sem documento fiscal",
        costCenterLabel: "Centro de Custo",
        conceptLabel: "Conceito Financeiro",
        createdAtLabel: "Criado em",
        updatedAtLabel: "Atualizado em",
        createdByLabel: "Registrado por",
        descriptionLabel: "Descrição",
        totalAmountLabel: "Valor Total",
        paidAmountLabel: "Total Pago",
        pendingAmountLabel: "Saldo Pendente",
        installmentsTitle: "Cronograma de Parcelas",
        colInstallmentNum: "Parcela",
        colPaymentDate: "Data de Pagamento",
        noInstallments: "Nenhuma parcela vinculada a esta conta a pagar.",
        kpiPendingLabel: "Total a Pagar Pendente",
        kpiPendingFooter: "Obrigações em aberto",
        kpiPaidLabel: "Total Pago",
        kpiPaidFooter: "Pagamentos confirmados",
        kpiAccountsLabel: "Contas em Aberto",
        kpiAccountsSub: "contas pendentes",
        kpiAccountsFooter: "Contas a pagar em andamento",
        kpiInstallmentsLabel: "Parcelas Pendentes",
        kpiInstallmentsSub: "parcelas quitadas",
        kpiInstallmentsFooter: "Cronograma filtrado",
        demoSessionTitle: "Sessão de demonstração",
        demoSessionDescription:
          "Sua sessão atual é de demonstração e não possui token da Gloria Finance API. Entre com sua conta real para consultar as contas a pagar.",
        goToLogin: "Entrar com minha conta",
        form: {
          modalTitle: "Nova Conta a Pagar",
          modalSubtitle:
            "Registre obrigações com fornecedores, documento fiscal e cronograma de parcelas.",
          sectionGeneral: "Dados Gerais",
          supplierLabel: "Fornecedor",
          supplierPlaceholder: "Selecione um fornecedor...",
          supplierSearchPlaceholder:
            "Buscar fornecedor por nome ou documento...",
          suppliersEmpty:
            "Nenhum fornecedor encontrado. Cadastre um fornecedor em Compras.",
          suppliersLoading: "Carregando fornecedores...",
          descriptionLabel: "Descrição",
          descriptionPlaceholder:
            "Ex: Fatura mensal de energia elétrica do templo",
          documentSection: "Documento Fiscal",
          documentTypeLabel: "Tipo de documento",
          documentNumberLabel: "Número do documento",
          documentNumberPlaceholder: "NF-89214 / FAC-2026",
          documentDateLabel: "Data de emissão",
          taxStatusLabel: "Situação tributária",
          taxStatuses: {
            TAXED: "Tributado",
            EXEMPT: "Isento",
            SUBSTITUTION: "Substituição tributária",
            NOT_APPLICABLE: "Não aplicável",
          },
          sectionInstallments: "Cronograma de Parcelas",
          modeSingle: "Parcela única",
          modeMultiple: "Parcelado",
          amountLabel: "Valor",
          dueDateLabel: "Vencimento",
          totalAmountLabel: "Valor total",
          installmentCountLabel: "Nº de parcelas",
          firstDueDateLabel: "1º vencimento",
          generateButton: "Gerar parcelas",
          addInstallmentButton: "Adicionar parcela",
          removeInstallment: "Remover",
          submitButton: "Salvar conta a pagar",
          submittingButton: "Salvando...",
          successCreated: "Conta a pagar registrada com sucesso!",
          errSupplierRequired: "Selecione um fornecedor.",
          errDescriptionRequired: "Informe uma descrição.",
          errDocumentNumberRequired: "Informe o número do documento fiscal.",
          errDocumentDateRequired: "Informe a data de emissão do documento.",
          errInstallmentsRequired: "Adicione pelo menos uma parcela.",
          errInstallmentInvalid:
            "Todas as parcelas devem ter valor maior que zero e vencimento válido.",
          errGenericSubmit:
            "Não foi possível registrar a conta a pagar. Tente novamente.",
        },
        payButton: "Pagar",
        paymentModalTitle: "Registrar Pagamento",
        paymentModalSubtitle: "Liquidação de cuotas · Gloria Finance ERP",
        selectInstallments: "Selecione as parcelas a pagar",
        selectAllInstallments: "Selecionar todas",
        clearSelection: "Limpar seleção",
        paymentAmount: "Valor do pagamento",
        selectedPending: "Total pendente selecionado",
        paymentAccount: "Conta de disponibilidade",
        selectPaymentAccount: "Selecione uma conta",
        paymentVoucher: "Comprovante",
        paymentVoucherHelper: "Anexe o comprovante do pagamento, se aplicável.",
        voucherRequired: "O comprovante é obrigatório para esta conta.",
        cashPaymentTitle: "Pagamento em dinheiro / caixa",
        cashPaymentDescription:
          "Não requer comprovante de transferência bancária.",
        selectCostCenter: "Selecione um centro de custo",
        submitPayment: "Confirmar pagamento",
        submittingPayment: "Registrando...",
        successPaid: "Pagamento registrado com sucesso!",
        noPaymentAccounts: "Nenhuma conta ativa disponível na mesma moeda.",
        errPaymentAmount:
          "Informe um valor maior que zero e até o total pendente selecionado.",
        errAccountRequired: "Selecione uma conta de disponibilidade.",
        errCostCenterRequired: "Selecione um centro de custo.",
        errPaymentGeneric:
          "Não foi possível registrar o pagamento. Tente novamente.",
      },
    },
    recurringPayments: {
      eyebrow: "Tesouraria & Contabilidade",
      title: "Pagamentos recorrentes",
      subtitle:
        "Compromissos mensais fixos e variáveis configurados uma única vez",
      newPayment: "Novo pagamento recorrente",
      summaryTotal: "Recorrências",
      summaryActive: "Ativas",
      summaryInactive: "Inativas",
      summaryFixedMonthly: "Fixo ativo / mês",
      searchPlaceholder: "Buscar por nome...",
      allStatuses: "Todos os status",
      allTypes: "Todos os tipos",
      clearFilters: "Limpar filtros",
      statusActive: "Ativo",
      statusInactive: "Inativo",
      typeFixed: "Fixo",
      typeVariable: "Variável",
      variableAmount: "Valor variável",
      colName: "Nome / Conceito / Centro de custo",
      dueDay: "Vencimento",
      dayPrefix: "Dia",
      edit: "Editar",
      activate: "Ativar",
      deactivate: "Desativar",
      copyPix: "Copiar chave Pix",
      emptyTitle: "Nenhum pagamento recorrente",
      emptyDescription:
        "Configure o primeiro compromisso mensal para não recriá-lo a cada mês.",
      emptyCta: "Criar o primeiro pagamento recorrente",
      noResultsTitle: "Nenhum resultado",
      noResultsDescription:
        "Ajuste a busca ou os filtros para encontrar a recorrência.",
      errorTitle: "Não foi possível carregar os pagamentos recorrentes",
      errorDescription: "Verifique sua conexão e tente novamente.",
      retry: "Tentar novamente",
      typeLabel: "Tipo",
      statusLabel: "Situação",
      tabMonth: "Mês",
      tabConfiguration: "Configuração",
      monthEyebrow: "Tesouraria & Contabilidade",
      monthTitle: "Pagamentos do mês",
      monthSubtitle:
        "Compromissos da competência, com Pix, boleto ou registro manual.",
      monthRefresh: "Atualizar",
      monthPrev: "Mês anterior",
      monthNext: "Próximo mês",
      monthCompetenceLabel: "Competência",
      monthPending: "Pendentes",
      monthPaid: "Pagos",
      monthFixedPending: "Fixo pendente",
      monthVariablePending: "Variáveis pendentes",
      monthEmptyTitle: "Nenhum compromisso neste mês",
      monthEmptyDescription:
        "Configure um pagamento recorrente para vê-lo nesta competência.",
      monthEmptyCta: "Ir para configuração",
      monthNoAsaasTitle: "Conta Asaas não conectada",
      monthNoAsaasDescription:
        "Os compromissos aparecem. Registre o pagamento manualmente com data, conta e comprovante; se não houver conta de disponibilidade, crie uma em Configurações.",
      monthNoAsaasBadge: "Sem Asaas",
      monthNoAccountBadge: "Sem conta",
      monthErrorTitle: "Não foi possível carregar o mês",
      monthErrorDescription: "Verifique sua conexão e tente novamente.",
      monthRetry: "Tentar novamente",
      monthStatusPending: "Pendente",
      monthStatusUpcoming: "A vencer",
      monthStatusProcessing: "Processando",
      monthStatusBlocked: "Bloqueado",
      monthStatusFailed: "Falhou",
      monthStatusPaid: "Pago",
      monthStatusInactive: "Inativo",
      monthStatusUnknown: "Estado não reconhecido",
      monthPayAction: "Pagar",
      monthRetryAction: "Tentar novamente",
      monthRefreshStatusAction: "Atualizar status",
      monthDetailsAction: "Detalhes",
      monthDetailPeriod: "Competência",
      monthDetailMethod: "Método",
      monthDetailAccount: "Conta",
      monthDetailCommitment: "Compromisso",
      monthDetailPaymentDate: "Data do pagamento",
      monthDetailSettlement: "Liquidação",
      monthDetailProcessing:
        "O banco ainda está processando. Você pode atualizar o status; não inicie outro pagamento.",
      monthDetailBlocked:
        "O banco ainda está resolvendo a operação. Atualize o status; não tente novamente.",
      monthDetailFailed:
        "O banco recusou a operação. Você pode tentar novamente como uma execução nova.",
      monthDetailPaidInactive:
        "A competência foi paga; a recorrência está inativa e não gera novos meses.",
      monthDetailNoAmount: "Valor variável",
      monthSettlementReconciled: "Liquidado pelo banco",
      monthSettlementManual: "Registro manual",
      monthSettlementUnknown: "Liquidação não reconhecida",
      monthMethodPix: "Pix",
      monthMethodPixQr: "QR Code Pix",
      monthMethodBill: "Boleto",
      monthMethodManual: "Manual",
      monthToastRefreshed: "Status atualizado.",
      monthToastError: "Não foi possível atualizar o status.",
      toastCreated: "Pagamento recorrente criado com sucesso.",
      toastUpdated: "Pagamento recorrente atualizado com sucesso.",
      toastActivated: "Pagamento recorrente ativado.",
      toastDeactivated: "Pagamento recorrente desativado.",
      toastPixCopied: "Chave Pix copiada.",
      toastPixCopyError: "Não foi possível copiar a chave Pix.",
      toastUpdateError:
        "Não foi possível atualizar o pagamento recorrente. Tente novamente.",
      paginationItems: "registros",
      paginationPage: "Página",
      paginationPerPage: "Registros por página:",
      pixKeyTypes: {
        CPF: "CPF",
        CNPJ: "CNPJ",
        EMAIL: "E-mail",
        PHONE: "Telefone",
        EVP: "Chave aleatória",
      },
      form: {
        formCreateTitle: "Novo pagamento recorrente",
        formEditTitle: "Editar pagamento recorrente",
        formSubtitle:
          "O compromisso é configurado uma única vez; o pagamento é registrado a cada mês.",
        sectionBasic: "1 · Informações básicas",
        sectionRecurrence: "2 · Configuração da recorrência",
        sectionPix: "3 · Pix reutilizável",
        optional: "Opcional",
        nameLabel: "Nome",
        namePlaceholder: "Ex.: Aluguel do templo",
        conceptLabel: "Conceito financeiro",
        conceptPlaceholder: "Selecione um conceito de despesa...",
        costCenterLabel: "Centro de custo",
        costCenterPlaceholder: "Selecione o centro de custo...",
        amountLabel: "Valor mensal",
        dayOfMonthLabel: "Dia de vencimento",
        dayOfMonthPlaceholder: "Selecione o dia",
        statusActiveDescription:
          "Entra em todos os meses como pagamento a fazer.",
        statusInactiveDescription:
          "Pausa a recorrência e ela deixa de entrar nos próximos meses.",
        createStatusNote:
          "A recorrência é criada ativa. Para pausá-la depois, use Desativar na listagem.",
        pixEnableLabel: "Configurar destino Pix",
        pixEnableDescription:
          "O destino fica salvo para reutilizar na execução do pagamento.",
        pixKeyTypeLabel: "Tipo de chave",
        pixKeyTypePlaceholder: "Selecione o tipo",
        pixKeyLabel: "Chave Pix",
        pixKeyPlaceholder: "Informe a chave Pix",
        pixHint: "O destino Pix é opcional e não define a forma de pagamento.",
        submitCreate: "Criar pagamento recorrente",
        submitEdit: "Salvar alterações",
        submitting: "Salvando...",
        validationName: "Informe o nome da recorrência.",
        validationConcept: "Selecione o conceito financeiro.",
        validationCostCenter: "Selecione o centro de custo.",
        validationAmount: "Informe um valor maior que zero.",
        validationDay: "Selecione o dia de vencimento.",
        validationPixType: "Selecione o tipo de chave Pix.",
        validationPixKey: "Informe a chave Pix.",
        errorConceptInvalid: "O conceito deve ser uma despesa ativa da igreja.",
        errorCostCenterInvalid: "O centro de custo não pertence à igreja.",
        errorInProgress:
          "Esta recorrência tem um pagamento em andamento e não pode ser alterada agora.",
        errorPayloadInvalid: "Revise os dados informados e tente novamente.",
        errorForbidden: "Você não tem permissão para esta operação.",
        errorGeneric:
          "Não foi possível salvar o pagamento recorrente. Tente novamente.",
      },
      execution: {
        accountTitle: "Escolha a conta",
        accountSubtitle:
          "O débito sai da conta Asaas selecionada. Se houver mais de uma, escolha qual usar.",
        accountLabel: "Conta de disponibilidade",
        accountPlaceholder: "Selecione a conta",
        continueAction: "Continuar",
        backAction: "Voltar",
        accountRequired: "Selecione a conta de disponibilidade.",
        methodTitle: "Como deseja pagar?",
        methodSubtitle:
          "O método vale só para esta competência; a recorrência não muda.",
        methodPixConfiguredDescription:
          "Use a chave Pix configurada nesta recorrência.",
        methodPixQrDescription:
          "Escaneie o QR Code ou cole o código Pix copia e cola.",
        methodBillDescription:
          "Leia o código de barras ou informe a linha digitável.",
        pixQrScreenTitle: "QR Code Pix",
        pixEntryHeading: "Como deseja informar o Pix?",
        pixScanTitle: "Escanear QR Code",
        pixScanDescription: "Use a câmera para ler o código Pix.",
        pixPasteCardTitle: "Pix copia e cola",
        pixPasteCardDescription: "Cole o código Pix recebido do beneficiário.",
        billEntryHeading: "Como deseja informar o boleto?",
        billScanTitle: "Escanear código de barras",
        billScanDescription: "Use a câmera para ler o código do boleto.",
        billLineCardTitle: "Informar linha digitável",
        billLineCardDescription: "Digite ou cole a linha do boleto.",
        methodLabel: "Método",
        methodPixConfigured: "Pix configurado",
        methodPixQr: "QR Code Pix",
        methodBill: "Boleto",
        amountFromConfig: "Valor definido na configuração",
        pixConfiguredNote: "Chave Pix configurada",
        pixEntryTitle: "QR Code Pix",
        pixEntrySubtitle: "Escolha como informar o código Pix.",
        pixEntryHelp:
          "Você pode ler o QR Code com a câmera ou colar o código Pix copia e cola.",
        pixCameraAction: "Ler com a câmera",
        pixPasteAction: "Colar código Pix",
        pixPasteTitle: "Colar código Pix",
        pixPayloadLabel: "Código Pix copia e cola",
        pixPayloadPlaceholder: "Cole o código Pix copia e cola...",
        pixPayloadRequired: "Informe o código Pix copia e cola.",
        pixDecodeAction: "Conferir código Pix",
        pixDecodeInvalid: "Não foi possível conferir este código Pix.",
        pixDecodeUnavailable:
          "Não foi possível conferir o código Pix agora. Tente novamente.",
        pixDecodeGeneric: "Não foi possível ler o código Pix.",
        pixConfirmTitle: "Confirmar pagamento via Pix",
        pixDestinationLabel: "Destino del Pix",
        pixSendNote:
          "Após confirmar, o pagamento será enviado para processamento bancário.",
        pixConfirmAction: "Confirmar Pix",
        billEntryTitle: "Boleto",
        billEntrySubtitle: "Escolha como informar o boleto.",
        billEntryHelp:
          "Leia o código de barras com a câmera ou digite a linha digitável. Vamos conferir o boleto antes de pagar.",
        billCameraAction: "Ler com a câmera",
        billTypeAction: "Informar linha digitável",
        billLineLabel: "Linha digitável ou código de barras",
        billLinePlaceholder: "Digite ou cole a linha do boleto...",
        billLineRequired: "Informe a linha do boleto.",
        billPasteAction: "Colar linha digitável",
        billSimulateAction: "Conferir boleto",
        billInvalid: "Não foi possível conferir este boleto.",
        billUnavailable:
          "Não foi possível conferir o boleto agora. Tente novamente.",
        billGeneric: "Não foi possível conferir o boleto.",
        billReviewTitle: "Revisar boleto",
        billReviewSubtitle: "Confira os dados do boleto antes de pagar.",
        billBeneficiary: "Beneficiário",
        billDocument: "Documento",
        billValue: "Valor do boleto",
        billOriginalValue: "Valor original",
        billDueDate: "Vencimento",
        billBank: "Banco",
        billFee: "Tarifa",
        billDiscount: "Desconto",
        billInterest: "Juros",
        billFine: "Multa",
        billMinDate: "Data mínima",
        billValueChange: "Permite alterar valor",
        billYes: "Sim",
        billNo: "Não",
        billConfiguredValue: "Valor configurado",
        billDifference:
          "O valor do boleto difere do valor configurado. O banco cobra o valor do boleto.",
        billPayAction: "Pagar boleto",
        cameraTitle: "Ler com a câmera",
        cameraInstruction: "Enquadre o código na área indicada.",
        cameraUnsupported:
          "Seu navegador não consegue usar a câmera. Use o código copia e cola ou digite a linha.",
        cameraPermission:
          "Não foi possível acessar a câmera. Use o código copia e cola ou digite a linha.",
        cameraFallback:
          "Não foi possível iniciar a câmera. Use o código copia e cola ou digite a linha.",
        cameraStarting: "Abrindo a câmera...",
        cameraUnavailableTitle: "Câmera indisponível",
        resultSentTitle: "Pagamento enviado",
        resultSentDescription:
          "O pagamento foi enviado ao banco e estamos aguardando a confirmação.",
        resultSentNote:
          "Enquanto o banco processa, você pode atualizar o status. Não inicie outro pagamento.",
        resultPaidTitle: "Pagamento confirmado",
        resultPaidDescription:
          "O banco confirmou o pagamento desta competência.",
        resultAlreadyPaidTitle: "Competência já paga",
        resultAlreadyPaidDescription:
          "Esta competência já tinha um pagamento registrado; nada foi cobrado novamente.",
        resultBlockedTitle: "Pagamento bloqueado",
        resultBlockedDescription:
          "O banco ainda está processando ou aguardando resolução. Não tente novamente.",
        resultFailedTitle: "Pagamento não concluído",
        resultFailedDescription:
          "O banco recusou a operação. Você pode tentar novamente como uma execução nova.",
        resultUnknownTitle: "Estado não reconhecido",
        resultUnknownDescription:
          "Não foi possível interpretar o estado devolvido pelo banco. Consulte o detalhe da competência.",
        resultRefreshAction: "Atualizar status",
        resultRetryAction: "Tentar novamente",
        errorBankUnavailable:
          "A igreja não tem uma conta Asaas ativa para pagar.",
        errorAccountUnavailable:
          "A conta de disponibilidade selecionada não está disponível para esta igreja.",
        errorPayload: "Revise os dados do pagamento e tente novamente.",
        errorClosedMonth:
          "O mês financeiro está fechado e não permite pagamentos.",
        errorGeneric: "Não foi possível executar o pagamento. Tente novamente.",
        fieldCompetence: "Competência",
        fieldAmount: "Valor",
        fieldMethod: "Método",
        fieldAccount: "Conta",
        fieldStatus: "Status",
        clipboardError: "Não foi possível acessar a área de transferência.",
      },
      manual: {
        action: "Registrar pagamento",
        title: "Registrar pagamento",
        accountStepTitle: "De qual conta será feito o pagamento?",
        accountStepInstruction:
          "Escolha a conta de disponibilidade que será usada para pagar esta recorrência.",
        continueAction: "Continuar",
        backAction: "Voltar",
        accountTypeBank: "Banco",
        accountTypeWallet: "Carteira digital",
        accountTypeCash: "Dinheiro",
        accountTypeOther: "Conta de disponibilidade",
        asaasAccountType: "Conta conectada à Glória",
        noAccountsTitle: "Nenhuma conta de disponibilidade",
        asaasSection: "Pagar pelo Asaas",
        manualSection: "Registrar pagamento manual",
        paymentDetails: "Dados do pagamento",
        subtitle:
          "Registre o pagamento que já aconteceu fora do banco. A Glória não executa nada; guarda o histórico com comprovante.",
        fixedAmountNote: "Valor definido na configuração da recorrência",
        paymentDateLabel: "Data do pagamento",
        accountLabel: "Conta utilizada",
        accountPlaceholder: "Selecione a conta",
        accountHint:
          "Escolha a conta de onde saiu o dinheiro. Caixa não exige comprovante; banco e carteira exigem.",
        voucherLabel: "Comprovante",
        voucherHint: "Anexe o comprovante do pagamento (PDF ou imagem).",
        noMethodNote:
          "O método externo não é registrado: o comprovante é a prova do pagamento.",
        submit: "Registrar pagamento",
        submitting: "Registrando...",
        success: "Pagamento registrado com sucesso.",
        processing: "Registro enviado. Aguardando compensação...",
        processingShort: "Processando...",
        alreadyRegistered: "Este pagamento já estava registrado.",
        noAccountsDescription:
          "Não há conta de disponibilidade manual. Crie uma em Configurações para registrar o pagamento.",
        validationDate: "Informe a data do pagamento.",
        validationAccount: "Selecione a conta utilizada.",
        validationVoucher: "Anexe o comprovante do pagamento.",
        errorVoucher: "O comprovante é obrigatório para esta conta.",
        errorAccount:
          "A conta selecionada não está disponível para esta igreja.",
        errorBankNotManual:
          "A conta bancária conectada ao Asaas não pode ser usada no registro manual.",
        errorAmount: "Revise o valor do pagamento.",
        errorInProgress: "Esta recorrência tem um pagamento em andamento.",
        errorGeneric:
          "Não foi possível registrar o pagamento. Tente novamente.",
        errorForbidden: "Você não tem permissão para registrar este pagamento.",
        cancelRecordAction: "Cancelar registro",
        cancelRecordTitle: "Cancelar registro manual",
        cancelRecordDescription:
          "O registro será anulado e a competência voltará a ficar pendente.",
        cancelRecordConfirm: "Cancelar registro",
        cancelRecordCancel: "Manter registro",
        cancelRecordSuccess: "Registro manual cancelado.",
        cancelRecordError:
          "Não foi possível cancelar o registro. Tente novamente.",
      },
    },
  },
  es: {
    dre: {
      eyebrow: "Informes Financieros",
      title: "DRE — Estado de Resultados",
      subtitle:
        "Resultados oficiales del período, por moneda, según el reporte financiero de Gloria.",
      period: "Período",
      month: "Mes",
      year: "Año",
      print: "Imprimir DRE",
      multiCurrencyNote:
        "Cada moneda se muestra por separado; los valores no se suman.",
      concept: "Cuenta",
      value: "Valor",
      grossRevenue: "Ingresos Brutos",
      netRevenue: "Ingresos Netos",
      directCosts: "Costos Directos",
      grossProfit: "Resultado Bruto",
      operationalExpenses: "Gastos Operativos",
      ministryTransfers: "Transferencias Ministeriales",
      operationalResult: "Resultado Operativo",
      extraordinaryResults: "Resultados Extraordinarios",
      capexInvestments: "Inversiones CAPEX",
      netResult: "Resultado Neto",
      sourceNote: "Fuente: reporte financiero oficial de Gloria Finance.",
      noDataTitle: "Sin DRE para este período",
      noDataDescription:
        "No hay registros que compongan el DRE en el mes seleccionado.",
      errorTitle: "No se pudo cargar el DRE",
      errorDescription:
        "Intenta de nuevo. Si el problema persiste, verifica tu conexión.",
      errorForbidden: "No tienes permiso para ver este informe.",
      errorUnauthorized: "Tu sesión expiró. Vuelve a iniciar sesión.",
      retry: "Reintentar",
      loading: "Cargando DRE...",
      emailPdf: "Recibir PDF por e-mail",
      emailingPdf: "Enviando PDF...",
      pdfEmailSuccess: "El PDF se enviará al correo de tu cuenta.",
      pdfEmailError: "No se pudo enviar el PDF. Intenta de nuevo.",
      pdfEmailForbidden: "No tienes permiso para enviar este PDF.",
    },
    common: {
      refresh: "Actualizar",
      newRecord: "Nuevo Asiento",
      update: "Actualizar",
      actions: "Acciones",
      save: "Guardar",
      cancel: "Cancelar",
      close: "Cerrar",
      loading: "Cargando...",
      search: "Buscar...",
      all: "Todos",
      filter: "Filtrar",
      status: "Estado",
      date: "Fecha",
      amount: "Monto",
      concept: "Concepto",
      category: "Categoría",
      account: "Cuenta",
      currency: "Moneda",
      monthOpen: "Mes Abierto",
      monthClosed: "Mes Cerrado",
      mainHeadquarters: "Sede Principal",
    },
    login: {
      language: "Idioma",
      heroEyebrow: "Sistema ERP Pastoral y Mayordomía",
      heroTitle: "Finanzas transparentes para la obra del Reino.",
      heroDescription: "Plataforma contable y operativa conectada con la API oficial de Gloria Finance. Control de tesorería, cuentas por pagar, conciliación bancaria y pagos Asaas.",
      featureAccounting: "Libro mayor, DRE contable y flujo de caja en tiempo real",
      featureMulticurrency: "Multimoneda nativa (BRL, CLP, USD) e idioma por iglesia",
      featureIntegrations: "Integración bancaria Asaas y renovación automática del token",
      scriptureQuote: "Ahora bien, se requiere de los administradores, que cada uno sea hallado fiel.",
      scriptureReference: "— 1 Corintios 4:2",
      securityNote: "API oficial Gloria Finance · SSL 256-bit",
      taxIdLabel: "CNPJ",
      themeLight: "Modo claro",
      themeDark: "Modo oscuro",
      portalLabel: "Portal de acceso administrativo",
      title: "Iniciar sesión",
      apiDescription: "Autenticación directa con",
      email: "Correo electrónico",
      emailPlaceholder: "ejemplo@iglesia.com",
      password: "Contraseña",
      passwordPlaceholder: "Tu contraseña de acceso",
      forgotPassword: "¿Olvidaste tu contraseña?",
      showPassword: "Mostrar contraseña",
      hidePassword: "Ocultar contraseña",
      submit: "Entrar al sistema ERP",
      submitting: "Autenticando con la API...",
      emptyEmail: "Ingresa tu correo electrónico.",
      emptyPassword: "Ingresa tu contraseña.",
      invalidCredentials: "Usuario o contraseña incorrectos en Gloria Finance API.",
      serverError: "Error del servidor",
      tryAgain: "Inténtalo de nuevo.",
      connectionError: "No se pudo conectar con Gloria Finance API. Revisa tu conexión.",
      success: "¡Conexión exitosa con Gloria Finance API!",
      contactPrompt: "¿Necesitas dar de alta un usuario o una sede?",
      contactAdministrator: "Contacta al administrador",
      copyright: "Derechos de autor",
      developedBy: "Desarrollado por",
      rightsReserved: "Gloria Finance ERP · Todos los derechos reservados",
      recoveryTitle: "Recuperación de contraseña y acceso",
      recoveryInstructions: "Por seguridad, el restablecimiento de contraseña se realiza mediante el endpoint oficial",
      recoveryInstructionsSuffix: "o a través del administrador de tu iglesia.",
      recoveryHelp: "Para recuperar el acceso o registrar una sede, contacta al administrador de tu organización.",
      understood: "Entendido",
    },
    header: {
      executiveDashboard: "Panel Ejecutivo",
      notifications: "Notificaciones",
      alertsTitle: "Alertas de Tesorería",
      realTime: "En tiempo real",
      noOverdue: "No tienes obligaciones vencidas.",
      pendingCommitmentsTitle: "Compromisos Pendientes",
      pendingCommitmentsDesc:
        "Tienes facturas pendientes de liquidar este mes.",
      septemberAuditDesc: "Cierre de mes contable auditado y aprobado.",
      lightMode: "Cambiar a modo claro",
      darkMode: "Cambiar a modo oscuro",
      gloriaAi: "Gloria AI",
      aiTitle: "Asistente de mayordomía eclesiástica",
    },
    sidebar: {
      treasuryAccounting: "Tesorería & Contabilidad",
      financialReports: "Reportes Financieros",
      administrationMembers: "Administración & Membresía",
      systemGovernance: "Sistema & Gobernanza",
      dashboard: "Panel Ejecutivo",
      records: "Libro Mayor / Asientos",
      contributions: "Contribuciones",
      commitments: "Cuentas por Pagar / Cobrar",
      purchases: "Compras",
      recurringPayments: "Pagos Recurrentes",
      incomeStatement: "Demostrativo DRE",
      cashFlow: "Flujo de Caja",
      members: "Miembros & Diezmantes",
      patrimony: "Patrimonio & Activos",
      schedule: "Agenda & Calendario",
      devotional: "Devocional Pastoral",
      roles: "Roles & Permisos",
      settings: "Configuraciones",
      financialConfiguration: "Configuración Financiera",
      logout: "Cerrar Sesión",
      collapseSidebar: "Contraer menú lateral",
      expandSidebar: "Expandir menú lateral",
    },
    financialConfiguration: {
      administration: "Administración Financiera",
      configurationTitle: "Configuración Financiera",
      configurationSubtitle: "Conceptos contables, centros de costo, cuentas de tesorería y cierre de meses",
      conceptsTab: "Conceptos Financieros",
      costCentersTab: "Centros de Costo",
      costCenterListTitle: "Centros de Costo",
      costCenterListSubtitle: "Departamentos y ministerios registrados para la iglesia.",
      costCenterCode: "Código",
      costCenterActive: "Activo",
      costCenterInactive: "Inactivo",
      costCenterEdit: "Editar",
      costCenterNew: "Nuevo centro de costo",
      costCenterCreateTitle: "Nuevo centro de costo",
      costCenterCreateSubtitle: "Registra un departamento o ministerio para clasificar los movimientos.",
      costCenterCreateAction: "Registrar centro de costo",
      costCenterCreateSuccess: "Centro de costo registrado correctamente.",
      costCenterCreateError: "No se pudo registrar el centro de costo.",
      costCenterCodePlaceholder: "Ej.: CC-001",
      costCenterCodeHint: "Código único del centro de costo dentro de la iglesia.",
      costCenterCodeRequired: "Ingresa el código del centro de costo.",
      costCenterCodeDuplicate: "Ya existe un centro de costo con este código.",
      costCenterEditTitle: "Editar centro de costo",
      costCenterEditSubtitle: "Actualiza la información del centro de costo.",
      costCenterName: "Nombre",
      costCenterNamePlaceholder: "Ej.: Ministerio de Alabanza",
      costCenterNameRequired: "Ingresa el nombre del centro de costo.",
      costCenterDescription: "Descripción",
      costCenterResponsibleName: "Nombre del responsable",
      costCenterResponsibleMember: "Responsable (miembro)",
      costCenterResponsiblePlaceholder: "Busca un miembro...",
      costCenterResponsibleRequired: "Selecciona el miembro responsable.",
      costCenterNoMembers: "No hay miembros disponibles.",
      costCenterLoadingMembers: "Cargando miembros...",
      costCenterMembersErrorTitle: "No se pudieron cargar los miembros",
      costCenterMembersErrorDescription: "Sin la lista de miembros no es posible elegir un responsable. Verifica la conexión e inténtalo de nuevo.",
      costCenterMembersRetry: "Reintentar",
      costCenterCategoryLabel: "Categoría",
      costCenterCategoryExampleLabel: "Ejemplos",
      costCenterUpdateError: "No se pudo actualizar el centro de costo.",
      costCenterCategoryAdministration: "Administración",
      costCenterCategoryAdministrationExamples: "Secretaría, Tesorería, Contabilidad",
      costCenterCategoryInfrastructure: "Infraestructura",
      costCenterCategoryInfrastructureExamples: "Mantenimiento, Templo, Seguridad",
      costCenterCategoryMissionsEvangelism: "Misiones y evangelismo",
      costCenterCategoryMissionsEvangelismExamples: "Misiones nacionales, Evangelismo",
      costCenterCategorySocialAction: "Acción social",
      costCenterCategorySocialActionExamples: "Asistencia social, Canastas básicas",
      costCenterCategoryEvents: "Eventos",
      costCenterCategoryEventsExamples: "Congresos, Conferencias, Retiros",
      costCenterCategoryCommunicationTechnology: "Comunicación y tecnología",
      costCenterCategoryCommunicationTechnologyExamples: "Medios, Transmisión, Informática",
      costCenterCategoryOperationsExamples: "Rutina diaria, servicios y funcionamiento de la iglesia",
      costCenterCategoryMinistriesExamples: "Alabanza, Infantil, Jóvenes, Mujeres",
      costCenterCategorySpecialProjects: "Proyectos especiales",
      costCenterCategorySpecialProjectsExamples: "Construcción, Expansión, Remodelación",
      costCenterLoading: "Cargando centros de costo...",
      costCenterErrorTitle: "No se pudieron cargar los centros de costo",
      costCenterErrorDescription: "Verifica la conexión e inténtalo de nuevo.",
      costCenterEmptyTitle: "No hay centros de costo registrados",
      costCenterEmptyDescription: "Cuando haya centros de costo para esta iglesia, aparecerán aquí.",
      costCenterRetry: "Reintentar",
      costCenterCategoryOperations: "Operaciones",
      costCenterCategoryMinistries: "Ministerios",
      costCenterNoDescription: "Descripción no registrada.",
      costCenterResponsible: "Responsable",
      costCenterNoResponsible: "Responsable no registrado",
      costCenterEmail: "Correo",
      costCenterPhone: "Teléfono",
      costCenterCreatedAt: "Creado el",
      accountsTab: "Cuentas de Tesorería",
      accountsTitle: "Cuentas de Tesorería",
      accountsSubtitle: "Cuentas de disponibilidad de la iglesia, con el saldo de cada una en su moneda.",
      accountsLoading: "Cargando cuentas de tesorería...",
      accountsErrorTitle: "No se pudieron cargar las cuentas de tesorería",
      accountsErrorDescription: "Verifica la conexión e inténtalo de nuevo.",
      accountsEmptyTitle: "No hay cuentas de tesorería registradas",
      accountsEmptyDescription: "Cuando haya cuentas de disponibilidad para esta iglesia, aparecerán aquí.",
      accountsRetry: "Reintentar",
      accountsBalance: "Saldo disponible",
      accountsBank: "Cuenta bancaria",
      accountsCash: "Caja",
      accountsInvestment: "Inversión",
      accountsWallet: "Billetera digital",
      accountsAgency: "Agencia",
      accountsNumber: "Cuenta",
      accountsLastMove: "Último movimiento",
      accountsActive: "Activa",
      accountsInactive: "Inactiva",
      accountsCountUnit: "cuentas",
      accountsAsaasTitle: "Pasarela bancaria Asaas / PIX automatizada",
      accountsAsaasDescription: "Sincronización de cobranzas bancarias, PIX y conciliación de cuentas por cobrar.",
      accountsAsaasConnected: "Conectado a Asaas",
      accountsAsaasDisconnected: "Desconectado",
      accountsAsaasConnect: "Conectar Asaas",
      accountsAsaasConnectedAction: "Cuenta conectada",
      accountsEdit: "Editar",
      accountsEditTitle: "Editar cuenta de tesorería",
      accountsEditSubtitle: "Actualiza el nombre y el estado de la cuenta.",
      accountsNameLabel: "Nombre de la cuenta",
      accountsNamePlaceholder: "Ej.: Cuenta corriente principal",
      accountsNameRequired: "Ingresa el nombre de la cuenta.",
      accountsUpdateSuccess: "Cuenta actualizada correctamente.",
      accountsUpdateError: "No se pudo actualizar la cuenta.",
      accountsDelete: "Eliminar",
      accountsDeleteTitle: "Eliminar cuenta de disponibilidad",
      accountsDeleteDescription:
        "¿Seguro que deseas eliminar la cuenta \"{name}\"? Esta acción no se puede deshacer.",
      accountsDeleteConfirm: "Eliminar cuenta",
      accountsDeleteSuccess: "Cuenta eliminada correctamente.",
      accountsDeleteError: "No se pudo eliminar la cuenta. Inténtalo de nuevo.",
      accountsDeleteHasMovements:
        "No se puede eliminar una cuenta con movimientos o extractos asociados.",
      accountsNew: "Nueva cuenta",
      accountsCreateTitle: "Nueva cuenta de disponibilidad",
      accountsCreateSubtitle: "Registra una cuenta de tesorería con moneda, saldo inicial y tipo.",
      accountsCreateAction: "Registrar cuenta",
      accountsCreateSuccess: "Cuenta registrada correctamente.",
      accountsCreateError: "No se pudo registrar la cuenta.",
      accountsBalanceField: "Saldo",
      accountsTypeLabel: "Tipo",
      accountsTypePlaceholder: "Selecciona el tipo",
      accountsTypeRequired: "Selecciona el tipo de cuenta.",
      accountsBankAccountLabel: "Cuenta bancaria",
      accountsBankAccountPlaceholder: "Selecciona la cuenta bancaria",
      accountsBankAccountRequired: "Selecciona la cuenta bancaria.",
      accountsBankAccountEmpty: "No hay cuentas bancarias registradas.",
      accountsBankSectionTitle: "Datos del banco",
      accountsBankSectionHint:
        "El banco se registrará y se usará como origen de esta cuenta de tesorería.",
      accountsBankNameLabel: "Nombre del banco",
      accountsBankNamePlaceholder: "Ej.: Banco de Brasil",
      accountsBankNameRequired: "Ingresa el nombre del banco.",
      accountsBankCodeLabel: "Código del banco",
      accountsBankCodePlaceholder: "Ej.: 001",
      accountsBankCodeRequired: "Ingresa el código del banco.",
      accountsBankAgencyLabel: "Agencia",
      accountsBankAgencyPlaceholder: "Ej.: 1234",
      accountsBankAgencyRequired: "Ingresa la agencia.",
      accountsBankNumberLabel: "Cuenta",
      accountsBankNumberPlaceholder: "Ej.: 123456",
      accountsBankNumberRequired: "Ingresa el número de cuenta.",
      accountsBankDigitLabel: "Dígito",
      accountsBankDigitPlaceholder: "Ej.: 7",
      accountsBankDigitRequired: "Ingresa el dígito.",
      accountsBankTypeLabel: "Tipo de cuenta bancaria",
      accountsBankTypeCurrent: "Cuenta corriente",
      accountsBankTypeSavings: "Ahorro",
      accountsBankTypePayment: "Cuenta de pago",
      accountsBankTypeSalary: "Cuenta salario",
      accountsBankIdMissing:
        "El banco se registró, pero la API no devolvió el ID. Actualiza la API e inténtalo de nuevo.",
      accountsBankSelectionLabel: "Banco",
      accountsBankSelectionPlaceholder: "Selecciona el banco",
      accountsBankSelectionRequired: "Selecciona el banco.",
      accountsBankOther: "Otro banco",
      accountsBankTagLabel: "Tag",
      accountsBankTagPlaceholder: "Ej.: Cuenta principal",
      accountsBankTagRequired: "Ingresa una tag para el banco.",
      accountsCurrencyLabel: "Moneda",
      currencyReal: "Real",
      currencyBolivar: "Bolívar",
      currencyDollar: "Dólar",
      currencySonic: "Sonic",
      currencyBitcoin: "Bitcoin",
      currencyTether: "Tether",
      currencyGrams: "Gramos",
      monthsTab: "Meses Financieros",
      monthsTitle: "Meses financieros y cierre contable",
      monthsSubtitle: "Abre o cierra períodos para proteger los registros contables.",
      fiscalYear: "Año fiscal",
      financialMonth: "Mes financiero",
      monthStatus: "Estado del mes",
      monthAudit: "Cierre / auditoría",
      monthAction: "Acción",
      monthOpen: "Abierto",
      monthClosed: "Cerrado",
      closeMonth: "Cerrar mes",
      reopenMonth: "Reabrir mes",
      monthsLoading: "Cargando meses financieros...",
      monthsErrorTitle: "No se pudieron cargar los meses",
      monthsErrorDescription: "Revisa la conexión e intenta cargar los meses nuevamente.",
      monthsEmptyTitle: "No se encontraron meses financieros",
      monthsEmptyDescription: "Los períodos financieros de esta iglesia aparecerán aquí.",
      monthClosedSuccess: "Mes financiero cerrado correctamente.",
      monthReopenedSuccess: "Mes financiero reabierto correctamente.",
      monthUpdateError: "No se pudo actualizar el mes financiero.",
      conceptCatalog: "Catálogo de Conceptos Financieros (Plan de Cuentas)",
      conceptSubtitle: "Clasificación contable y efecto de cada concepto financiero.",
      newConcept: "Nuevo Concepto",
      loadingConcepts: "Cargando conceptos financieros...",
      conceptsError: "No se pudieron cargar los conceptos",
      conceptsRetryDescription: "Intenta cargar la información nuevamente.",
      retry: "Reintentar",
      conceptsEmpty: "No hay conceptos financieros",
      conceptsEmptyDescription: "Los conceptos configurados para esta iglesia aparecerán aquí.",
      conceptsNoFilterResults: "Ningún concepto coincide con los filtros",
      conceptsNoFilterDescription: "Cambia o quita los filtros para ver otros conceptos.",
      conceptName: "Nombre del Concepto",
      conceptType: "Tipo",
      pix: "Pix",
      viewPix: "Ver Pix",
      pixDetailsTitle: "Pix configurado en el concepto",
      pixQrCodeLabel: "QR Code Pix",
      pixQrCodeUnavailable: "Este concepto no tiene una imagen de QR Code Pix.",
      pixIdentifierLabel: "Identificador Pix",
      pixCopyPasteLabel: "Código Pix copia y pega",
      createStaticPix: "Crear Pix",
      creatingStaticPix: "Creando Pix...",
      createStaticPixError: "No se pudo crear el Pix de este concepto. Inténtalo de nuevo.",
      createStaticPixConfirmTitle: "¿Generar el Pix estático?",
      createStaticPixConfirmDescription: "Se creará un QR Code Pix estático para este concepto de ingreso. ¿Deseas continuar?",
      copyPixCode: "Copiar código Pix",
      pixCodeCopied: "Código Pix copiado.",
      pixCopyError: "No se pudo copiar el código Pix.",
      statementCategory: "Categoría Contable DRE",
      cashFlow: "Flujo de Caja",
      result: "DRE",
      balance: "Balance",
      operational: "Operativo",
      active: "Activo",
      inactive: "Inactivo",
      income: "Entrada",
      outgo: "Salida",
      purchase: "Compra / Activo",
      transfer: "Transferencia",
      reversal: "Reverso",
      filterByType: "Filtrar por tipo",
      filterByCategory: "Filtrar por categoría",
      allConceptTypes: "Todos los tipos",
      allCategories: "Todas las categorías",
      searchByName: "Buscar por nombre",
      nameSearchPlaceholder: "Escribe el nombre del concepto...",
      clearNameSearch: "Limpiar búsqueda por nombre",
      newConceptTitle: "Nuevo Concepto Financiero",
      newConceptSubtitle: "Completa los datos y los indicadores contables del concepto.",
      defaultDescription: "Concepto contable configurado por la administración",
      name: "Nombre",
      code: "Código",
      namePlaceholder: "Ej.: Diezmo para Misiones Especiales",
      codePlaceholder: "ING-009",
      type: "Tipo",
      officialCategory: "Categoría DRE Oficial",
      costCenter: "Centro de Costo",
      general: "General",
      createConcept: "Crear Concepto",
      editConcept: "Editar",
      editConceptTitle: "Editar Concepto Financiero",
      editConceptSubtitle: "Actualiza los datos y los indicadores contables del concepto.",
      description: "Descripción",
      descriptionPlaceholder: "Describe el uso de este concepto financiero",
      saveChanges: "Guardar cambios",
      saveConceptError: "No se pudo guardar el concepto. Intenta de nuevo.",
      missingChurch: "No se encontró la iglesia activa. Intenta de nuevo.",
      categoryRevenue: "REVENUE — Ingresos operativos y diezmos",
      categoryOpex: "OPEX — Gastos operativos recurrentes",
      categoryCapex: "CAPEX — Inversión en activos y largo plazo",
      categoryMinistryTransfers: "MINISTRY_TRANSFERS — Transferencias ministeriales",
      categoryCogs: "COGS — Costos directos de eventos",
      categoryOther: "OTHER — Otros",
      guideButton: "Entender categorías e indicadores",
      guideTitle: "Entender los conceptos financieros",
      guideIntro: "Las categorías y los indicadores muestran cómo aparece cada concepto en los reportes financieros.",
      categoryGuideTitle: "Categorías del estado de resultados",
      indicatorGuideTitle: "Entender los indicadores",
      indicatorGuideIntro: "Estos indicadores determinan cómo se refleja el concepto en los reportes financieros. Se pueden ajustar según sea necesario para casos específicos.",
      categoryGuide: {
        REVENUE: { title: "REVENUE · Ingresos operativos y donaciones recurrentes", description: "Valores que recibe la iglesia durante el período, como diezmos, ofrendas y donaciones.", simple: "En pocas palabras: es el dinero que ingresó.", example: "Ejemplo: aporte mensual de los miembros." },
        OPEX: { title: "OPEX · Gastos operativos del día a día", description: "Gastos del funcionamiento habitual de la iglesia.", simple: "En pocas palabras: costos para mantener todo en funcionamiento.", example: "Ejemplo: agua, electricidad, internet, limpieza y equipo administrativo." },
        CAPEX: { title: "CAPEX · Inversiones y gastos de capital a largo plazo", description: "Gastos para mejorar o adquirir bienes de uso duradero.", simple: "En pocas palabras: inversión a largo plazo, no un gasto cotidiano.", example: "Ejemplo: remodelación o compra de equipos de sonido o proyectores." },
        MINISTRY_TRANSFERS: { title: "MINISTRY_TRANSFERS · Transferencias a ministerios", description: "Recursos que la iglesia transfiere a ministerios, departamentos o proyectos internos.", simple: "En pocas palabras: dinero destinado a otra área de la iglesia.", example: "Ejemplo: transferencia de recursos a un ministerio." },
        COGS: { title: "COGS · Costos directos de servicios o proyectos", description: "Gastos directamente relacionados con una actividad, proyecto o evento específico.", simple: "En pocas palabras: sin ese gasto, la actividad no se realiza.", example: "Ejemplo: compra de materiales para un evento social." },
        OTHER: { title: "OTHER · Ingresos o gastos extraordinarios", description: "Movimientos fuera de la rutina principal que no encajan en las categorías anteriores.", simple: "En pocas palabras: casos puntuales.", example: "Ejemplo: venta de un bien antiguo o recepción de un reembolso." },
      },
      indicatorGuide: {
        cashFlow: { title: "Afecta el flujo de caja", description: "Márcalo cuando el movimiento cambie el saldo disponible después del pago o cobro." },
        result: { title: "Afecta el resultado (DRE)", description: "Úsalo cuando el valor deba incluirse en el estado de resultados y afecte ganancias o pérdidas." },
        balance: { title: "Movimiento patrimonial (fuera del DRE)", description: "Selecciónalo para movimientos que ajusten activos, pasivos o saldos patrimoniales, aunque no formen parte del DRE." },
        operational: { title: "Evento operativo recurrente", description: "Actívalo para compromisos rutinarios del día a día de la iglesia, vinculados con sus operaciones principales." },
      },
    },
    memberRegistration: {
      brandTagline: "Gestión al servicio de la iglesia",
      eyebrow: "Registro de miembros",
      title: "Registro de miembro",
      subtitle:
        "Completa tus datos para que la secretaría de la iglesia pueda revisar y confirmar tu registro.",
      churchFallback: "Iglesia",
      language: "Idioma",
      requiredNote: "Los campos con * son obligatorios.",
      loading: "Cargando el registro...",
      photoSectionTitle: "Foto de perfil",
      photoAdd: "Agregar foto",
      photoChange: "Cambiar foto",
      photoHint:
        "Usa una foto nítida de tu rostro. Ayuda a la iglesia a identificarte.",
      photoRequired: "La foto de perfil es obligatoria.",
      photoTooLarge: "La foto debe pesar como máximo 25 MB.",
      photoInvalidType:
        "Formato no admitido. Envía una imagen JPEG, PNG o WebP.",
      photoProcessError: "No pudimos preparar la foto. Inténtalo de nuevo.",
      personalSectionTitle: "Datos personales",
      fullName: "Nombre completo",
      fullNamePlaceholder: "Nombre y apellido",
      fullNameRequired: "Ingresa tu nombre completo.",
      phone: "Teléfono",
      phonePlaceholder: "Ej.: +58 412 1234567",
      phoneRequired: "Ingresa tu teléfono.",
      email: "Correo electrónico",
      emailPlaceholder: "tu@correo.com",
      emailInvalid: "Ingresa un correo electrónico válido.",
      cpf: "CPF",
      document: "Documento",
      cpfPlaceholder: "000.000.000-00",
      documentPlaceholder: "Número de documento",
      birthdate: "Fecha de nacimiento",
      birthdateFuture: "La fecha de nacimiento no puede ser futura.",
      conversionDate: "Fecha de conversión",
      conversionDateRequired: "Ingresa la fecha de conversión.",
      conversionDateFuture: "La fecha de conversión no puede ser futura.",
      gender: "Sexo",
      genderPlaceholder: "Selecciona",
      genderMale: "Masculino",
      genderFemale: "Femenino",
      genderNotInformed: "Prefiero no informar",
      addressTitle: "Dirección",
      addressOptional: "(opcional)",
      addressStreet: "Calle",
      addressNumber: "Número",
      addressComplement: "Complemento",
      addressDistrict: "Urbanización / Barrio",
      addressCity: "Ciudad",
      addressState: "Estado",
      addressZipCode: "Código postal",
      lgpdLabel:
        "Autorizo a la iglesia a almacenar mis datos y mi foto para fines administrativos internos relacionados con la gestión de miembros.",
      lgpdRequired:
        "Debes aceptar el tratamiento de los datos para continuar.",
      submit: "Enviar mi registro",
      submitting: "Enviando registro...",
      submitErrorTitle: "No pudimos enviar",
      submitErrorGeneric:
        "Algo salió mal al enviar tu registro. Inténtalo de nuevo.",
      submitErrorDuplicate:
        "Ya existe un miembro con este documento o correo en esta iglesia. Habla con la secretaría.",
      submitErrorPhoto:
        "No pudimos enviar tu foto. Revisa el formato y el tamaño e inténtalo de nuevo.",
      submitErrorToken:
        "Este enlace ya no es válido. Pide uno nuevo a la iglesia.",
      submitErrorNetwork:
        "Sin conexión con el servidor. Revisa tu internet e inténtalo de nuevo.",
      successTitle: "Registro enviado",
      successMessage:
        "Recibimos tus datos y quedarán pendientes de revisión por la secretaría de la iglesia.",
      successHint:
        "Puedes cerrar esta página. Si necesitas corregir algo, usa el mismo enlace otra vez.",
      invalidTitle: "Enlace inválido o vencido",
      invalidMessage:
        "Este enlace de registro ya no está disponible. Pide uno nuevo a la secretaría de la iglesia.",
      loadErrorTitle: "No pudimos cargar",
      loadErrorMessage: "Revisa tu conexión e inténtalo de nuevo.",
      retry: "Reintentar",
      secureNote: "Tus datos se envían de forma segura a la iglesia.",
    },
    members: {
      eyebrow: "Secretaría & Membresía",
      title: "Miembros de la Iglesia",
      subtitle:
        "Directorio de miembros registrados, situación y datos de contacto.",
      refresh: "Actualizar",
      searchPlaceholder: "Buscar por nombre, correo, teléfono o documento...",
      statusFilterLabel: "Filtrar por situación",
      allStatuses: "Todas las situaciones",
      statusApproved: "Activo",
      statusPending: "Pendiente",
      statusInactive: "Inactivo",
      statusUnknown: "Sin situación",
      treasurer: "Tesorería",
      memberSince: "Miembro desde",
      birthdate: "Nacimiento",
      dni: "Documento",
      noDni: "Documento no registrado",
      noEmail: "Correo no registrado",
      noPhone: "Teléfono no registrado",
      noAddress: "Dirección no registrada",
      emptyTitle: "No hay miembros registrados",
      emptyDescription:
        "Cuando la iglesia registre miembros, aparecerán aquí.",
      emptyFilteredTitle: "No se encontraron miembros",
      emptyFilteredDescription:
        "Ajusta la búsqueda o los filtros para encontrar otros miembros.",
      clearFilters: "Limpiar filtros",
      errorTitle: "No se pudieron cargar los miembros",
      errorDescription: "Verifica la conexión e inténtalo de nuevo.",
      retry: "Reintentar",
      loading: "Cargando miembros...",
      showing: "Mostrando",
      of: "de",
      paginationItems: "miembros",
      paginationPage: "Página",
      paginationPerPage: "Miembros por página:",
      directoryTab: "Directorio",
      pendingTab: "Pendientes",
      pendingSubtitle:
        "Registros hechos por el link de invitación que esperan revisión.",
      pendingSearchPlaceholder:
        "Buscar por nombre, correo, teléfono o documento...",
      pendingEmptyTitle: "No hay registros pendientes",
      pendingEmptyDescription:
        "Cuando alguien se registre por el link de invitación, aparecerá aquí para revisión.",
      pendingErrorTitle: "No se pudieron cargar los registros pendientes",
      pendingErrorDescription: "Verifica la conexión e inténtalo de nuevo.",
      pendingLoading: "Cargando registros pendientes...",
      pendingRegisteredAt: "Registrado el",
      pendingPaginationItems: "registros",
      pendingPaginationPerPage: "Registros por página:",
      pendingPartialResults:
        "La búsqueda considera solo los primeros 2.000 registros pendientes.",
      approve: "Aprobar",
      reject: "Rechazar",
      approveTitle: "Aprobar registro",
      approveDescription:
        "El registro pendiente será aprobado y el miembro pasará a formar parte del directorio de la iglesia.",
      approveConfirm: "Aprobar miembro",
      rejectTitle: "Rechazar registro",
      rejectDescription:
        "El registro pendiente será eliminado permanentemente. Esta acción no se puede deshacer.",
      rejectConfirm: "Rechazar miembro",
      approveSuccess: "Registro aprobado correctamente.",
      rejectSuccess: "Registro rechazado y eliminado.",
      approveError: "No se pudo aprobar el registro.",
      rejectError: "No se pudo rechazar el registro.",
      partialResults:
        "La búsqueda considera solo los primeros 2.000 miembros del registro.",
      edit: "Editar",
      editTitle: "Editar miembro",
      fullName: "Nombre completo",
      fullNamePlaceholder: "Ej: Andrés Morales",
      email: "Correo electrónico",
      emailPlaceholder: "miembro@correo.com",
      phone: "Teléfono",
      phonePlaceholder: "+58 412 1234567",
      documentPlaceholder: "Cédula o documento",
      conversionDate: "Fecha de conversión",
      baptismDate: "Fecha de bautismo",
      statusLabel: "Situación",
      treasurerDescription: "Miembro responsable de la tesorería",
      saveChanges: "Guardar cambios",
      updateSuccess: "Miembro actualizado correctamente.",
      updateError: "No se pudo actualizar el miembro.",
      errNameRequired: "Ingresa el nombre completo.",
      errEmailRequired: "Ingresa el correo electrónico.",
      errEmailInvalid: "Ingresa un correo válido.",
      errPhoneRequired: "Ingresa el teléfono.",
      errDniRequired: "Ingresa el documento.",
      errStatusRequired: "Selecciona la situación.",
      viewDetails: "Ver detalles",
      pendingDetailTitle: "Detalles del registro",
      pendingDetailSubtitle: "Revisa los datos antes de aprobar o rechazar.",
      detailPersonalData: "Datos personales",
      detailAddressData: "Dirección",
      detailMembershipData: "Vínculo y fechas",
      detailConsentData: "Consentimiento LGPD",
      detailNoData: "No informado",
      gender: "Sexo",
      genderMale: "Masculino",
      genderFemale: "Femenino",
      genderNotInformed: "Prefiero no informar",
      addressStreet: "Calle",
      addressNumber: "Número",
      addressComplement: "Complemento",
      addressDistrict: "Urbanización / Barrio",
      addressCity: "Ciudad",
      addressState: "Estado",
      addressZipCode: "Código postal",
      lgpdConsentAccepted: "Consentimiento aceptado",
      lgpdConsentRejected: "Consentimiento no aceptado",
      lgpdConsentAt: "Aceptado el",
      lgpdConsentSource: "Origen",
      registrationLink: "Generar link de registro",
      registrationLinkTitle: "Link de registro de miembros",
      registrationLinkSubtitle:
        "Comparte este enlace con los hermanos de la iglesia",
      registrationLinkDescription:
        "Cualquier persona con este enlace podrá completar el formulario de registro de miembros de la iglesia.",
      registrationLinkLabel: "Enlace de registro",
      registrationLinkCopy: "Copiar link",
      registrationLinkCopied: "Link copiado",
      registrationLinkCopyError:
        "No se pudo copiar el link. Selecciónalo y cópialo manualmente.",
      registrationLinkHint:
        "El link es exclusivo de la iglesia. Compártelo solo con quienes deseas invitar.",
      registrationLinkErrorTitle: "No se pudo generar el link",
      registrationLinkErrorDescription:
        "Verifica la conexión e inténtalo de nuevo.",
      registrationLinkRetry: "Reintentar",
      registrationLinkLoading: "Generando link de registro...",
      registrationLinkWhatsApp: "Compartir por WhatsApp",
      registrationLinkWhatsAppMessage:
        "¡Hola! Te comparto el link para registrarte como miembro de la iglesia",
    },
    schedule: {
      eyebrow: "Planificación Operativa",
      title: "Agenda & Escalas Ministeriales",
      subtitle:
        "Programación de cultos, eventos y escalas de participantes por departamento.",
      newEvent: "Programar evento",
      refresh: "Actualizar",
      filterType: "Tipo de evento",
      filterStatus: "Estado",
      filterVisibility: "Visibilidad",
      allTypes: "Todos los tipos",
      allStatuses: "Todos los estados",
      allVisibilities: "Todas las visibilidades",
      clearFilters: "Limpiar filtros",
      loading: "Cargando eventos...",
      errorTitle: "No se pudieron cargar los eventos",
      errorDescription: "Verifica la conexión e inténtalo de nuevo.",
      retry: "Reintentar",
      emptyTitle: "No hay eventos programados",
      emptyDescription:
        "Cuando la iglesia programe cultos o actividades, aparecerán aquí.",
      emptyFilteredTitle: "No se encontraron eventos",
      emptyFilteredDescription:
        "Ajusta los filtros para encontrar otros eventos.",
      showing: "Mostrando",
      of: "de",
      paginationItems: "eventos",
      paginationPage: "Página",
      paginationPerPage: "Eventos por página:",
      location: "Ubicación",
      director: "Dirección",
      preacher: "Predicación",
      visibility: "Visibilidad",
      departments: "Departamentos",
      participants: "participantes",
      noTeams: "Sin departamentos asignados",
      noLocation: "Ubicación no registrada",
      visibilityPublic: "Pública",
      visibilityInternal: "Solo líderes",
      typeSundayService: "Culto / Reuniones",
      typeBibleStudy: "Estudio bíblico",
      typeYouthMeeting: "Reunión de jóvenes",
      typeWomenMeeting: "Reunión de mujeres",
      typeMenMeeting: "Reunión de hombres",
      typeChildrenMeeting: "Reunión de niños",
      typePrayerVigil: "Vigilia de oración",
      typeRehearsal: "Ensayo",
      typeCell: "Célula",
      typeMinistryMeeting: "Reunión de ministerio",
      typeSpecialEvent: "Evento especial",
      typeOther: "Otro",
      statusDraft: "Borrador",
      statusPublished: "Publicado",
      statusSuspended: "Suspendido",
      statusCancelled: "Cancelado",
      statusCompleted: "Completado",
      createTitle: "Programar culto o evento",
      editTitle: "Editar evento",
      createSubtitle: "Completa los datos del culto, reunión o actividad.",
      saveEvent: "Guardar evento",
      saveAndPublish: "Guardar y publicar",
      createAndPublishSuccess: "Evento creado y publicado correctamente.",
      updateAndPublishSuccess: "Evento actualizado y publicado correctamente.",
      editEvent: "Editar",
      statusReadOnlyHint:
        "El cambio de estado se realiza desde las acciones del evento.",
      sectionEvent: "Datos del evento",
      sectionSchedule: "Fecha y hora",
      sectionPeople: "Dirección y predicación",
      sectionRoster: "Equipo y responsables",
      fieldType: "Tipo de evento",
      fieldTitle: "Título",
      titlePlaceholder: "Ej: Culto dominical de Santa Cena",
      fieldDescription: "Descripción",
      descriptionPlaceholder: "Notas o detalles del evento...",
      fieldStartsAt: "Inicio",
      fieldEndsAt: "Fin",
      fieldLocationName: "Local / Dirección",
      locationPlaceholder: "Ej: Templo principal, Calle 1...",
      fieldStatus: "Estado",
      changeStatus: "Cambiar estado",
      newStatus: "Nuevo estado",
      statusUpdated: "Estado actualizado correctamente.",
      statusUpdateError: "No se pudo actualizar el estado.",
      actionPublish: "Publicar",
      actionSuspend: "Suspender",
      actionCancel: "Cancelar evento",
      actionComplete: "Completar",
      confirmCancelTitle: "Cancelar evento",
      confirmCancelDescription:
        "El evento será cancelado y no podrá reactivarse. ¿Deseas continuar?",
      confirmCancelAction: "Cancelar evento",
      confirmCompleteTitle: "Completar evento",
      confirmCompleteDescription:
        "El evento se marcará como completado. ¿Deseas continuar?",
      confirmCompleteAction: "Completar evento",
      memberPlaceholder: "Buscar miembro...",
      memberSearchPlaceholder: "Buscar por nombre, documento o correo...",
      memberEmptyText: "No se encontraron miembros.",
      nameLabel: "Nombre del invitado o responsable",
      namePlaceholder: "Escribe el nombre",
      addMember: "Agregar miembro",
      add: "Agregar",
      person: "Persona",
      personPlaceholder: "Buscar miembro o escribir invitado...",
      responsibility: "Responsabilidad",
      responsibilityPlaceholder: "Ej: Alabanza, Sonido, Ujieres",
      responsibilityOptions: [
        "Alabanza & Adoración",
        "Sonido y Multimedia",
        "Ujieres & Bienvenida",
      ],
      responsibilityHint:
        "Selecciona una opción o escribe una responsabilidad personalizada.",
      detail: "Rol",
      useResponsibility: "Usar responsabilidad",
      addResponsible: "Agregar responsable",
      noAssignments: "Aún no hay responsables asignados.",
      errPersonRequired: "Indica la persona.",
      errResponsibilityRequired: "Indica la responsabilidad.",
      errDateRequired: "Selecciona la fecha.",
      dateLabel: "Fecha",
      useAsGuest: "Usar como invitado",
      removeParticipant: "Quitar participante",
      noParticipants: "Sin participantes asignados.",
      catalogLoading: "Cargando...",
      errTitleRequired: "Indica el título del evento.",
      errStartsAtRequired: "Indica la fecha y hora de inicio.",
      errEndsAtRequired: "Indica la fecha y hora de fin.",
      errEndsAtBeforeStart: "El fin debe ser posterior al inicio.",
      errLocationRequired: "Indica la ubicación.",
      errDirectorRequired: "Indica el responsable de la dirección.",
      createSuccess: "Evento programado correctamente.",
      updateSuccess: "Evento actualizado correctamente.",
      saveError: "No se pudo guardar el evento.",
    },
    departments: {
      settingsTab: "Departamentos",
      title: "Departamentos de la Iglesia",
      subtitle:
        "Estructura ministerial, líderes y situación de cada departamento.",
      newDepartment: "Nuevo departamento",
      editDepartment: "Editar departamento",
      searchPlaceholder: "Buscar por nombre del departamento...",
      filterStatus: "Filtrar por situación",
      allStatuses: "Todas las situaciones",
      statusActive: "Activo",
      statusInactive: "Inactivo",
      leaders: "Líderes",
      noLeaders: "Sin líderes asignados",
      noDescription: "Sin descripción",
      edit: "Editar",
      deactivate: "Desactivar",
      activate: "Activar",
      emptyTitle: "No hay departamentos registrados",
      emptyDescription:
        "Crea la estructura de departamentos de la iglesia. Los líderes se pueden asignar después.",
      noResultsTitle: "No se encontraron departamentos",
      noResultsDescription: "Ajusta la búsqueda o los filtros.",
      clearFilters: "Limpiar filtros",
      errorTitle: "No se pudieron cargar los departamentos",
      errorDescription: "Verifica la conexión e inténtalo de nuevo.",
      retry: "Reintentar",
      refresh: "Actualizar",
      loading: "Cargando departamentos...",
      showing: "Mostrando",
      of: "de",
      paginationItems: "departamentos",
      paginationPage: "Página",
      paginationPerPage: "Departamentos por página:",
      name: "Nombre",
      namePlaceholder: "Ej: Alabanza y Adoración",
      description: "Descripción",
      descriptionPlaceholder: "Describe la función del departamento...",
      activeLabel: "Departamento activo",
      activeDescription:
        "Los departamentos inactivos no aparecen en el formulario de eventos.",
      leadersSection: "Líderes del departamento",
      leadersSectionDescription:
        "Asigna miembros de la iglesia y el rol de cada uno. Es opcional.",
      addLeader: "Agregar líder",
      removeLeader: "Quitar",
      member: "Miembro",
      memberPlaceholder: "Selecciona un miembro",
      role: "Rol",
      rolePlaceholder: "Ej: Líder, Co-líder, Músico",
      currentLeader: "Líder actual",
      createSuccess: "Departamento creado correctamente.",
      updateSuccess: "Departamento actualizado correctamente.",
      statusSuccess: "Situación del departamento actualizada.",
      statusError: "No se pudo actualizar la situación.",
      createError: "No se pudo crear el departamento.",
      updateError: "No se pudo actualizar el departamento.",
      errNameRequired: "Ingresa el nombre del departamento.",
      errLeaderMemberRequired: "Selecciona el miembro líder.",
      errLeaderRoleRequired: "Ingresa el rol del líder.",
      errDuplicateLeader: "El mismo miembro no puede ser líder dos veces.",
      confirmDeactivateTitle: "Desactivar departamento",
      confirmDeactivateDescription:
        "El departamento dejará de aparecer en el formulario de eventos, pero los eventos existentes se mantendrán.",
      confirmDeactivate: "Desactivar",
      confirmActivateTitle: "Activar departamento",
      confirmActivateDescription:
        "El departamento volverá a aparecer en el formulario de eventos.",
      confirmActivate: "Activar",
      noMembers: "No se encontraron miembros aprobados.",
      loadingMembers: "Cargando miembros...",
    },
    settingsPage: {
      eyebrow: "Administración del Sistema",
      title: "Configuraciones de Gloria Finance",
      subtitle:
        "Perfil de la iglesia, departamentos e integración con WhatsApp",
      churchTab: "Perfil de la Iglesia",
      whatsappTab: "Integración WhatsApp",
      telegramTitle: "Telegram Bot",
      telegramConnected: "Conectado",
      telegramDisconnected: "No conectado",
      telegramConnectedDescription:
        "Tu usuario ya está vinculado con el chatbot de Telegram de la plataforma (@GlóriaAssistance).",
      telegramDisconnectedDescription:
        "Conecta tu usuario con el chatbot de Telegram de Gloria Finance para interactuar directamente desde el chat.",
      telegramConnectButton: "Conectar Telegram",
      telegramErrorFallback:
        "No se pudo generar el enlace de conexión con Telegram.",
      telegramRetry: "Reintentar",
      telegramModalTitle: "Conectar Telegram",
      telegramModalSubtitle: "Vinculación de usuario con @GlóriaAssistance",
      telegramModalDescription:
        "Tu enlace temporal de un solo uso está listo. Haz clic en el botón de abajo para abrir Telegram en una nueva pestaña y completar la vinculación.",
      telegramModalLinkLabel: "Enlace directo del bot",
      telegramModalHint:
        "Este token es temporal y de un solo uso. Al presionar Iniciar (/start) en Telegram, tu usuario quedará vinculado.",
      telegramModalOpenButton: "Abrir en Telegram",
      telegramModalCopied: "Enlace copiado al portapapeles.",
      telegramModalCopyError: "No se pudo copiar el enlace automáticamente.",
      telegramModalCopyButton: "Copiar enlace",
    },
    dashboard: {
      title: "Panel Ejecutivo de Tesorería",
      subtitle:
        "Disponibilidad líquida, estado de resultados (DRE) y cuentas de tesorería",
      totalAvailability: "Disponibilidad Total",
      accountsInTreasury: "cuentas en tesorería",
      periodIncome: "Ingresos del Período",
      periodIncomeDesc: "Entradas operativas confirmadas",
      noIncome: "Sin ingresos registrados en el período",
      periodExpense: "Egresos del Período",
      operatingRatio: "Ratio operativo",
      noExpense: "Sin egresos registrados en el período",
      surplusDeficit: "Superávit / Déficit",
      accumulatedSurplus: "Superávit acumulado",
      operatingDeficit: "Déficit operativo",
      availabilityAccountsTitle: "Cuentas de Disponibilidad & Conciliación",
      availabilityAccountsSubtitle:
        "Cuentas bancarias oficiales, fondos fijos y billeteras registradas en la tesorería",
      banksTotal: "Bancos",
      cashTotal: "Caja / Fondos",
      receivablesTitle: "Cuentas por Cobrar & Empréstimos",
      receivablesSubtitle:
        "Aportes comprometidos, votos eclesiales y préstamos",
      pendingCount: "pendientes",
      totalPending: "Total Pendiente",
      collectedLiquidated: "Cobrado / Liquidado",
      viewAllReceivables: "Ver Todas las Cuentas por Cobrar",
      payablesTitle: "Obligaciones & Facturas por Pagar",
      payablesSubtitle: "Compromisos con proveedores y servicios básicos",
      totalToSettle: "Total por liquidar",
      managePayables: "Gestionar Cuentas por Pagar",
      noPayables:
        "No hay obligaciones ni facturas por pagar pendientes en la tesorería.",
      noReceivables: "Sin registros de préstamos por cobrar.",
      ledgerTitle: "Últimos Asientos del Libro Mayor",
      ledgerSubtitle: "Movimientos confirmados en el ejercicio contable actual",
      viewFullLedger: "Ver Todo el Libro Mayor",
      noLedgerRecords: "No hay asientos registrados en el Libro Mayor.",
      dueOn: "Vence",
      debtor: "Deudor",
      bankAccount: "Cuenta Bancaria",
      cashFund: "Fondo Fijo / Caja",
      investment: "Inversión / Ahorro",
      digitalWallet: "Billetera Digital",
      bookBalance: "Saldo",
      dreButton: "Demostrativo DRE",
      cashFlowButton: "Flujo de Caja",
      ledgerButton: "Libro Mayor",
    },
    records: {
      title: "Libro Mayor / Registros Financieros",
      subtitle:
        "Entradas, salidas y transferencias con trazabilidad contable oficial",
      quickStats: {
        filteredIncome: "Ingresos Filtrados",
        filteredExpense: "Egresos Filtrados",
        netResult: "Saldo Filtrado",
        totalRecords: "Total de Asientos",
      },
      filters: {
        searchPlaceholder: "Buscar por concepto, notas o aportante...",
        allTypes: "Todos los Tipos",
        income: "Entrada (Ingreso)",
        outgo: "Salida (Egreso)",
        purchase: "Compra",
        reversal: "Estorno / Anulación",
        transfer: "Transferencia",
        allAccounts: "Todas las Cuentas",
        allConcepts: "Todos los Conceptos",
        conceptFilterPlaceholder: "Filtrar por concepto...",
        startDate: "Fecha Desde",
        endDate: "Fecha Hasta",
        clearFilters: "Limpiar Filtros",
        activeFilters: "Filtros Activos",
      },
      table: {
        date: "Fecha",
        concept: "Concepto / Descripción",
        type: "Tipo de Movimiento",
        account: "Cuenta de Disponibilidad",
        amount: "Monto",
        status: "Estado",
        actions: "Acciones",
        contributor: "Aportante / Miembro",
        noData:
          "No hay asientos contables registrados para los filtros seleccionados.",
        viewVoucher: "Ver Comprobante",
        cancelRecord: "Cancelar / Anular",
        compensated: "Compensado",
        pending: "Pendiente",
        void: "Anulado",
        viewMore: "Ver más",
        viewLess: "Ver menos",
        installmentBadge: "Cuota",
        tagRevenue: "Ingreso",
        tagOpex: "Gastos operativos",
        tagCapex: "Inversiones",
        tagCogs: "Costo de ventas",
        tagMinistryTransfers: "Transferencias ministeriales",
        tagOther: "Otros",
        tagAccountsPayable: "Cuentas por pagar",
        tagAccountsReceivable: "Cuentas por cobrar",
        tagRecurringPayment: "Pago recurrente",
        tagPurchase: "Compra",
        tagSupplier: "Proveedor",
        tagFinancialRecord: "Registro financiero",
        tagTransfer: "Transferencia",
      },
      pagination: {
        showing: "Mostrando",
        to: "a",
        of: "de",
        results: "registros",
        rowsPerPage: "Registros por página:",
        previous: "Anterior",
        next: "Siguiente",
        page: "Página",
      },
      cancelModal: {
        title: "Cancelar Asiento Contable",
        description:
          "¿Estás seguro de que deseas cancelar este registro? La operación se registrará de inmediato en la API contable.",
        confirm: "Sí, Cancelar Asiento",
        cancel: "Volver",
        canceling: "Cancelando...",
        error:
          "No se pudo anular el registro. Verifique la conexión e intente de nuevo.",
      },
      export: "Exportar",
      exportCsv: "Exportar CSV",
      exportCsvSubtitle: "Planilla estructurada (.csv)",
      exporting: "Exportando...",
      exportAsCsv: "Exportar como CSV",
      exportAsPdf: "Exportar como PDF",
      exportPdfSubtitle: "Documento para impresión (.pdf)",
      exportSuccess: "¡Exportación completada con éxito!",
      exportError: "Error al exportar registros.",
    },
    conceptSelect: {
      selectPlaceholder: "Seleccione el concepto financiero...",
      allConcepts: "Todos los conceptos",
      searchPlaceholder: "Buscar concepto por nombre, código o descripción...",
      noResults: "No se encontraron conceptos.",
      typeExpense: "Egreso",
      typePurchase: "Compra",
      typeTransfer: "Transf.",
      typeIncome: "Ingreso",
    },
    purchases: {
      title: "Compras",
      subtitle:
        "Gestión de compras, facturas fiscales y proveedores de la iglesia",
      newPurchase: "Nueva Compra",
      tabPurchases: "Compras",
      tabSuppliers: "Proveedores",
      tabCash: "Compra al Contado",
      tabCredit: "Compra a Crédito",
      suppliers: {
        title: "Directorio de Proveedores",
        subtitle:
          "Registro y control de proveedores, empresas de suministros y servicios eclesiásticos",
        newSupplier: "Nuevo Proveedor",
        searchPlaceholder: "Buscar por nombre, RUT/CNPJ o correo...",
        allTypes: "Todos los tipos",
        name: "Nombre del Proveedor",
        type: "Tipo / Categoría",
        dni: "RUT / DNI / CNPJ",
        phone: "Teléfono",
        email: "Correo Electrónico",
        location: "Ubicación",
        actions: "Acciones",
        view: "Ver Detalles",
        newPurchase: "Nueva Compra",
        noSuppliers: "No se encontraron proveedores.",
        registeredOn: "Registrado el",
        loadingSuppliers: "Cargando proveedores...",
        errorLoadingSuppliers:
          "Error al cargar la lista de proveedores desde la API.",
        retry: "Reintentar",
        countRegistered: "proveedores registrados",
        modal: {
          title: "Registrar Nuevo Proveedor",
          name: "Nombre de la Empresa o Proveedor",
          dni: "RUT / CNPJ / Identificación Tributaria",
          type: "Tipo de Proveedor",
          phone: "Teléfono de Contacto",
          email: "Correo Electrónico",
          address: "Dirección",
          street: "Calle / Avenida",
          number: "Número",
          city: "Ciudad",
          state: "Estado / Región",
          zipCode: "Código Postal",
          cancel: "Cancelar",
          save: "Guardar Proveedor",
          saving: "Guardando...",
          successCreated: "¡Proveedor registrado exitosamente!",
          phoneRequired: "Por favor ingresa el teléfono de contacto.",
          addressRequired:
            "Por favor completa todos los campos de la dirección.",
          errorCreating: "Error al registrar el proveedor en la API.",
        },
        types: {
          supplier: "Proveedor General",
          technology: "Tecnología & TI",
          financial: "Servicios Financieros",
          logistics: "Logística & Transporte",
          consulting: "Consultoría & Asesoría",
          maintenance: "Mantenimiento & Obras",
          individual: "Persona Natural",
        },
      },
      searchPlaceholder: "Buscar compras por descripción o ID...",
      allCostCenters: "Todos los Centros de Costo",
      startDate: "Fecha Inicial",
      endDate: "Fecha Final",
      clearFilters: "Limpiar Filtros",
      table: {
        date: "Fecha",
        description: "Descripción",
        tax: "Impuesto",
        total: "Valor Total",
        actions: "Acciones",
        viewDetail: "Visualizar Compra",
        noPurchases: "No hay compras para mostrar.",
        purchaseNumber: "Compra",
      },
      detail: {
        title: "Detalles de la Compra",
        date: "Fecha de Compra",
        description: "Descripción",
        tax: "Impuesto",
        total: "Valor Total",
        itemsTitle: "Ítems de la Compra",
        product: "Producto / Servicio",
        quantity: "Cantidad",
        unitPrice: "Precio Unitario",
        totalPrice: "Valor Total",
        invoiceTitle: "Factura / Comprobante Adjunto",
        noInvoice: "No hay factura adjunta para esta compra.",
        viewInvoice: "Abrir Documento",
        downloadInvoice: "Descargar Factura",
        close: "Cerrar",
      },
      modal: {
        title: "Registrar Nueva Compra",
        ocrNotice:
          "Puedes cargar el PDF de la factura para autocompletar los datos de manera inteligente.",
        ocrButton: "Leer Factura (OCR)",
        ocrReading: "Leyendo documento con IA...",
        ocrSuccess: "¡Datos de la factura extraídos con éxito!",
        ocrError: "No se pudieron extraer datos automáticamente del PDF.",
        financialConcept: "Concepto Financiero",
        costCenter: "Centro de Costo",
        availabilityAccount: "Cuenta de Disponibilidad",
        supplier: "Proveedor",
        selectSupplier: "Selecciona el proveedor...",
        purchaseDate: "Fecha de la Compra",
        description: "Descripción de la Compra",
        descriptionPlaceholder:
          "Ej: Adquisición de microfonía para el templo principal",
        total: "Monto Total de la Factura",
        tax: "Impuesto / Retención",
        taxDocument: "Documento Tributario",
        taxDocType: "Tipo de Documento",
        taxDocNumber: "Número de Factura / Boleta",
        taxDocDate: "Fecha de Emisión",
        docInvoice: "Factura",
        docReceipt: "Recibo",
        docContract: "Contrato",
        docOther: "Otro Documento",
        installments: "Cuotas y Vencimientos",
        addInstallment: "Agregar Cuota",
        installmentNumber: "Cuota",
        dueDate: "Vencimiento",
        amount: "Monto de la Cuota",
        itemsTitle: "Ítems de la Compra",
        addItem: "Agregar Ítem",
        productName: "Nombre del Producto / Servicio",
        invoiceFile: "Archivo de Factura / Comprobante (PDF o Imagen)",
        invoiceFileHelper:
          "Obligatorio para auditoría eclesiástica (PDF, JPG, PNG hasta 10 MB)",
        invoiceAttached: "Factura adjunta",
        cancel: "Cancelar",
        save: "Registrar Compra",
        saving: "Registrando...",
        errConcept: "El concepto financiero es obligatorio.",
        errCostCenter: "El centro de costo es obligatorio.",
        errAccount:
          "La cuenta de disponibilidad es obligatoria para compras al contado.",
        errSupplier: "El proveedor es obligatorio para compras a crédito.",
        errDate: "La fecha de compra es obligatoria.",
        errDescription: "La descripción de la compra es obligatoria.",
        errTotal: "El monto total debe ser mayor a cero.",
        errItemsRequired: "Agrega al menos un ítem a la compra.",
        errInstallmentsMismatch:
          "La suma de las cuotas debe ser igual al monto total de la compra.",
        successCashCreated: "¡Compra al contado registrada con éxito!",
        successCreditCreated:
          "¡Compra a crédito registrada con cuenta por pagar vinculada!",
      },
    },
    addRecord: {
      title: "Nuevo Asiento Contable",
      subtitle:
        "Registre ingresos o egresos con conciliación contable en tiempo real",
      date: "Fecha",
      concept: "Concepto",
      conceptPlaceholder: "Seleccione el concepto financiero...",
      costCenter: "Centro de costo",
      selectCostCenter: "Seleccione el centro de costo...",
      optional: "Opcional",
      description: "Descripción",
      descriptionPlaceholder: "Descripción detallada del registro",
      account: "Cuenta de disponibilidad",
      selectAccount: "Seleccione la cuenta de disponibilidad...",
      amount: "Monto",
      voucherTitle: "Comprobante del movimiento bancario",
      voucherHelper:
        "Obligatorio para movimientos de cuentas bancarias (PDF, JPG o PNG hasta 10 MB)",
      voucherAttached: "Comprobante adjunto",
      voucherClickOrDrag: "Haga clic o arrastre el comprobante aquí",
      voucherFormats: "PDF, JPG, PNG hasta 10 MB",
      voucherPreview: "Vista previa",
      cancel: "Cancelar",
      save: "Guardar",
      saving: "Guardando...",
      errDateRequired: "La fecha es obligatoria.",
      errConceptRequired: "Seleccione un concepto financiero.",
      errAccountRequired: "Seleccione una cuenta de disponibilidad.",
      errAmountPositive: "Ingrese un monto mayor a cero.",
      errCostCenterRequired: "Seleccione un centro de costo activo.",
      errCatalogUnavailable: "Los catálogos financieros activos no están disponibles.",
      errDescriptionRequired: "La descripción es obligatoria.",
      errVoucherRequired:
        "El comprobante bancario es obligatorio para cuentas bancarias.",
      errFileSize: "El archivo seleccionado supera el límite de 10 MB.",
      errFileType: "Formato no soportado. Suba archivos PDF, JPG, PNG o WEBP.",
      errGenericSave: "No se pudo guardar el registro. Inténtelo de nuevo.",
      successCreated: "¡Registro contable creado con éxito!",
    },
    commitments: {
      eyebrow: "MÓDULO DE COMPROMISOS · TESORERÍA",
      title: "Cuentas por Pagar & Cobrar",
      subtitle:
        "Gestión completa de obligaciones con proveedores, cuotas y cuentas por cobrar de la iglesia.",
      tabPayables: "Cuentas por Pagar",
      tabReceivables: "Cuentas por Cobrar",
      newPayable: "Nueva Cuenta por Pagar",
      kpiPendingPayables: "Total por Pagar Pendiente",
      kpiPendingPayablesFooter: "Obligaciones por vencer",
      kpiPaidPayables: "Amortizado / Pagado",
      kpiPaidPayablesSubtitle: "Liquidado en tesorería",
      kpiPaidPayablesFooter: "Pagos confirmados",
      kpiReceivables: "Por Cobrar Pendiente",
      kpiReceivablesPendingSub: "compromisos pendientes",
      kpiReceivablesFooter: "Cobranzas programadas",
      kpiInstallments: "Cuotas en Curso",
      kpiInstallmentsSub: "Cuotas pendientes de pago",
      kpiInstallmentsFooter: "Cronograma de cuotas",
      receivables: {
        searchPlaceholder:
          "Buscar por deudor, documento, descripción o concepto...",
        allStatuses: "Todos los estados",
        allTypes: "Todos los tipos",
        clearFilters: "Limpiar Filtros",
        colDebtor: "Deudor / Origen",
        colDescriptionConcept: "Descripción & Concepto",
        colInstallments: "Cuotas",
        colPaid: "Cobrado",
        colPending: "Pendiente",
        colTotal: "Total",
        colStatus: "Estado",
        colActions: "Acciones",
        viewDetails: "Ver detalle",
        installmentsCount: "cuotas",
        createdLabel: "Creado el",
        emptyTitle: "No hay cuentas por cobrar para mostrar",
        emptyDescription:
          "No hay cuentas por cobrar registradas para esta iglesia en este momento.",
        emptyFilteredDescription:
          "No se encontraron cuentas por cobrar con los filtros seleccionados.",
        errorTitle: "No se pudieron cargar las cuentas por cobrar",
        errorDescription:
          "Ocurrió un error al consultar el servidor de Gloria Finance.",
        retry: "Reintentar",
        paginationItemsLabel: "cuentas por cobrar",
        paginationPageLabel: "Página",
        paginationPerPageLabel: "Filas por página:",
        statuses: {
          PENDING: "Pendiente",
          PAID: "Cobrado",
          PENDING_ACCEPTANCE: "Pendiente de Aceptación",
          DENIED: "Rechazado",
          PARTIAL_PAYMENT: "Pago Parcial",
        },
        types: {
          CONTRIBUTION: "Contribución",
          SERVICE: "Servicio",
          INTERINSTITUTIONAL: "Interinstitucional",
          RENTAL: "Alquiler",
          LOAN: "Préstamo",
          FINANCIAL: "Financiero",
          LEGAL: "Legal",
        },
        debtorTypes: {
          MEMBER: "Miembro",
          EXTERNAL: "Externo",
        },
        detailModalSubtitle:
          "Detalle de Cuenta por Cobrar · Gloria Finance ERP",
        generalInfo: "Información General",
        debtorInfo: "Datos del Deudor",
        dniLabel: "Documento",
        phoneLabel: "Teléfono",
        emailLabel: "Correo",
        conceptLabel: "Concepto Financiero",
        createdAtLabel: "Creado el",
        updatedAtLabel: "Actualizado el",
        createdByLabel: "Registrado por",
        descriptionLabel: "Descripción",
        totalAmountLabel: "Monto Total",
        paidAmountLabel: "Total Cobrado",
        pendingAmountLabel: "Saldo Pendiente",
        installmentsTitle: "Cronograma de Cuotas",
        colInstallmentNum: "Cuota",
        colDueDate: "Vencimiento",
        colPaymentDate: "Fecha de Cobro",
        noInstallments: "Esta cuenta por cobrar no tiene cuotas registradas.",
        selectInstallment: "Seleccionar cuota",
        paymentAmount: "Monto del pago",
        selectedPending: "Total pendiente seleccionado",
        paymentAccount: "Cuenta de disponibilidad",
        selectPaymentAccount: "Seleccione una cuenta",
        paymentVoucher: "Comprobante",
        voucherRequired: "El comprobante es obligatorio para esta cuenta.",
        invalidVoucher: "Seleccione un PDF o imagen de hasta 10 MB.",
        invalidPaymentAmount:
          "Indique un monto mayor que cero y hasta el total seleccionado.",
        paymentError: "No se pudo registrar el pago.",
        confirmPayment: "Confirmar pago",
        registerPayment: "Registrar pago",
        backToInstallments: "Volver a las cuotas",
        noPaymentAccounts:
          "No hay cuentas activas disponibles en la misma divisa.",
        kpiCommittedLabel: "Total Comprometido",
        kpiCommittedSub: "cuentas filtradas",
        kpiCommittedFooterAll: "Todos los registros de la iglesia",
        kpiCommittedFooterFiltered: "Resumen según filtros aplicados",
        kpiCollectedLabel: "Total Cobrado",
        kpiCollectedSub: "del total comprometido",
        kpiCollectedFooter: "Valores ya liquidados",
        kpiPendingLabel: "Saldo por Cobrar",
        kpiPendingSub: "cuentas abiertas",
        kpiPendingFooter: "Valores pendientes de cobro",
        kpiInstallmentsLabel: "Cuotas Pendientes",
        kpiInstallmentsSub: "cuotas pagadas",
        kpiInstallmentsFooter: "Cronograma filtrado",
        kpiPartialNote: "parcial",
        newReceivable: "Nueva Cuenta por Cobrar",
        form: {
          modalTitle: "Nueva Cuenta por Cobrar",
          modalSubtitle:
            "Registre préstamos, contribuciones, alquileres u otros compromisos por cobrar.",
          sectionGeneral: "Datos Generales & Clasificación",
          typeLabel: "Tipo de Cuenta por Cobrar",
          conceptLabel: "Concepto Financiero",
          conceptPlaceholder: "Seleccione el concepto financiero...",
          conceptHintIncome:
            "Mostrando conceptos de ingreso para cobros futuros.",
          conceptHintLoan:
            "Para préstamos otorgados, mostrando conceptos de salida.",
          accountLabel: "Cuenta de Disponibilidad",
          accountPlaceholder: "Seleccione la cuenta de disponibilidad...",
          descriptionLabel: "Descripción",
          descriptionPlaceholder:
            "Ej: Préstamo para inscripción o aporte comprometido mensual",
          sectionDebtor: "Datos del Deudor / Pagador",
          debtorTypeLabel: "Tipo de Deudor",
          memberSearchPlaceholder: "Filtrar miembro por nombre o documento...",
          memberSelectLabel: "Seleccionar Miembro",
          memberSelectPlaceholder: "Seleccione un miembro de la iglesia...",
          membersLoading: "Cargando miembros...",
          membersEmpty: "No se encontraron miembros.",
          dniLabelBrazil: "CNPJ o CPF",
          dniLabelOther: "Documento de Identidad",
          dniPlaceholderBrazil: "000.000.000-00 o 00.000.000/0000-00",
          dniPlaceholderOther: "Número de documento de identidad",
          debtorNameLabel: "Nombre Completo / Razón Social",
          debtorNamePlaceholder: "Nombre completo del deudor",
          debtorPhoneLabel: "Teléfono",
          debtorPhonePlaceholder: "+58 412 000 0000",
          debtorEmailLabel: "Correo Electrónico",
          debtorEmailPlaceholder: "correo@ejemplo.com",
          debtorAddressLabel: "Dirección",
          debtorAddressPlaceholder: "Calle, número, ciudad",
          sectionInstallments: "Cronograma de Cuotas",
          modeSingle: "Cuota Única",
          modeMultiple: "En Cuotas",
          amountLabel: "Monto",
          dueDateLabel: "Fecha de Vencimiento",
          totalAmountLabel: "Monto Total",
          installmentCountLabel: "N° de Cuotas",
          firstDueDateLabel: "1er Vencimiento",
          generateButton: "Generar Cuotas",
          addInstallmentButton: "Agregar Cuota",
          removeInstallment: "Quitar",
          submitButton: "Guardar Cuenta por Cobrar",
          submittingButton: "Guardando...",
          successCreated: "¡Cuenta por cobrar registrada con éxito!",
          errTypeRequired: "Seleccione el tipo de cuenta por cobrar.",
          errDescriptionRequired: "Ingrese una descripción.",
          errConceptRequired: "Seleccione un concepto financiero.",
          errAccountRequired: "Seleccione una cuenta de disponibilidad.",
          errDebtorDniRequired: "Ingrese el documento del deudor.",
          errDebtorNameRequired: "Ingrese el nombre del deudor.",
          errDebtorPhoneRequired: "Ingrese el teléfono del deudor.",
          errDebtorEmailRequired: "Ingrese un correo válido del deudor.",
          errDebtorAddressRequired: "Ingrese la dirección del deudor.",
          errInstallmentsRequired: "Agregue al menos una cuota.",
          errInstallmentInvalid:
            "Todas las cuotas deben tener monto mayor a cero y fecha de vencimiento válida.",
          errGenericSubmit:
            "No se pudo registrar la cuenta por cobrar. Intente nuevamente.",
        },
      },
      payables: {
        searchPlaceholder:
          "Buscar por proveedor, documento, descripción o concepto...",
        allStatuses: "Todos los estados",
        clearFilters: "Limpiar Filtros",
        colSupplier: "Proveedor",
        colDescriptionDocument: "Descripción & Documento",
        colInstallments: "Cuotas",
        colDueDate: "Vencimiento",
        colPaid: "Pagado",
        colPending: "Pendiente",
        colTotal: "Total",
        colStatus: "Estado",
        colActions: "Acciones",
        viewDetails: "Ver detalle",
        installmentsCount: "cuotas",
        emptyTitle: "No hay cuentas por pagar para mostrar",
        emptyDescription:
          "No hay cuentas por pagar registradas para esta iglesia en este momento.",
        emptyFilteredDescription:
          "No se encontraron cuentas por pagar con los filtros seleccionados.",
        errorTitle: "No se pudieron cargar las cuentas por pagar",
        errorDescription:
          "Ocurrió un error al consultar el servidor de Gloria Finance.",
        retry: "Reintentar",
        paginationItemsLabel: "cuentas por pagar",
        paginationPageLabel: "Página",
        paginationPerPageLabel: "Filas por página:",
        statuses: {
          PENDING: "Pendiente",
          PARTIAL: "Pago Parcial",
          PAID: "Pagado",
          OVERDUE: "Vencido",
        },
        documentTypes: {
          INVOICE: "Nota Fiscal / Factura",
          RECEIPT: "Recibo",
          CONTRACT: "Contrato",
          OTHER: "Otro documento",
        },
        detailModalSubtitle: "Detalle de Cuenta por Pagar · Gloria Finance ERP",
        generalInfo: "Información General",
        supplierInfo: "Datos del Proveedor",
        supplierName: "Proveedor",
        supplierDni: "Documento",
        supplierPhone: "Teléfono",
        supplierEmail: "Correo",
        taxDocumentInfo: "Documento Fiscal",
        taxDocumentType: "Tipo",
        taxDocumentNumber: "Número",
        taxDocumentDate: "Emisión",
        noDocument: "Sin documento fiscal",
        costCenterLabel: "Centro de Costo",
        conceptLabel: "Concepto Financiero",
        createdAtLabel: "Creado el",
        updatedAtLabel: "Actualizado el",
        createdByLabel: "Registrado por",
        descriptionLabel: "Descripción",
        totalAmountLabel: "Monto Total",
        paidAmountLabel: "Total Pagado",
        pendingAmountLabel: "Saldo Pendiente",
        installmentsTitle: "Cronograma de Cuotas",
        colInstallmentNum: "Cuota",
        colPaymentDate: "Fecha de Pago",
        noInstallments: "Esta cuenta por pagar no tiene cuotas registradas.",
        kpiPendingLabel: "Total por Pagar Pendiente",
        kpiPendingFooter: "Obligaciones en curso",
        kpiPaidLabel: "Total Pagado",
        kpiPaidFooter: "Pagos confirmados",
        kpiAccountsLabel: "Cuentas Abiertas",
        kpiAccountsSub: "cuentas pendientes",
        kpiAccountsFooter: "Cuentas por pagar en curso",
        kpiInstallmentsLabel: "Cuotas Pendientes",
        kpiInstallmentsSub: "cuotas pagadas",
        kpiInstallmentsFooter: "Cronograma filtrado",
        demoSessionTitle: "Sesión de demostración",
        demoSessionDescription:
          "Tu sesión actual es de demostración y no tiene token de Gloria Finance API. Inicia sesión con tu cuenta real para consultar las cuentas por pagar.",
        goToLogin: "Iniciar sesión",
        form: {
          modalTitle: "Nueva Cuenta por Pagar",
          modalSubtitle:
            "Registra obligaciones con proveedores, documento fiscal y cronograma de cuotas.",
          sectionGeneral: "Datos Generales",
          supplierLabel: "Proveedor",
          supplierPlaceholder: "Seleccione un proveedor...",
          supplierSearchPlaceholder:
            "Buscar proveedor por nombre o documento...",
          suppliersEmpty:
            "No se encontraron proveedores. Regístralo primero en Compras.",
          suppliersLoading: "Cargando proveedores...",
          descriptionLabel: "Descripción",
          descriptionPlaceholder:
            "Ej: Factura mensual de energía eléctrica del templo",
          documentSection: "Documento Fiscal",
          documentTypeLabel: "Tipo de documento",
          documentNumberLabel: "Número de documento",
          documentNumberPlaceholder: "NF-89214 / FAC-2026",
          documentDateLabel: "Fecha de emisión",
          taxStatusLabel: "Situación tributaria",
          taxStatuses: {
            TAXED: "Tributado",
            EXEMPT: "Exento",
            SUBSTITUTION: "Sustitución tributaria",
            NOT_APPLICABLE: "No aplica",
          },
          sectionInstallments: "Cronograma de Cuotas",
          modeSingle: "Cuota única",
          modeMultiple: "En cuotas",
          amountLabel: "Monto",
          dueDateLabel: "Vencimiento",
          totalAmountLabel: "Monto total",
          installmentCountLabel: "N° de cuotas",
          firstDueDateLabel: "1er vencimiento",
          generateButton: "Generar cuotas",
          addInstallmentButton: "Agregar cuota",
          removeInstallment: "Quitar",
          submitButton: "Guardar cuenta por pagar",
          submittingButton: "Guardando...",
          successCreated: "¡Cuenta por pagar registrada con éxito!",
          errSupplierRequired: "Seleccione un proveedor.",
          errDescriptionRequired: "Ingrese una descripción.",
          errDocumentNumberRequired: "Ingrese el número del documento fiscal.",
          errDocumentDateRequired: "Ingrese la fecha de emisión del documento.",
          errInstallmentsRequired: "Agregue al menos una cuota.",
          errInstallmentInvalid:
            "Todas las cuotas deben tener monto mayor a cero y vencimiento válido.",
          errGenericSubmit:
            "No se pudo registrar la cuenta por pagar. Intente nuevamente.",
        },
        payButton: "Pagar",
        paymentModalTitle: "Registrar Pago",
        paymentModalSubtitle: "Liquidación de cuotas · Gloria Finance ERP",
        selectInstallments: "Seleccione las cuotas a pagar",
        selectAllInstallments: "Seleccionar todas",
        clearSelection: "Limpiar selección",
        paymentAmount: "Monto del pago",
        selectedPending: "Total pendiente seleccionado",
        paymentAccount: "Cuenta de disponibilidad",
        selectPaymentAccount: "Seleccione una cuenta",
        paymentVoucher: "Comprobante",
        paymentVoucherHelper: "Adjunta el comprobante del pago, si aplica.",
        voucherRequired: "El comprobante es obligatorio para esta cuenta.",
        cashPaymentTitle: "Pago en efectivo / caja",
        cashPaymentDescription:
          "No requiere comprobante de transferencia bancaria.",
        selectCostCenter: "Seleccione un centro de costo",
        submitPayment: "Confirmar pago",
        submittingPayment: "Registrando...",
        successPaid: "¡Pago registrado con éxito!",
        noPaymentAccounts:
          "No hay cuentas activas disponibles en la misma divisa.",
        errPaymentAmount:
          "Indique un monto mayor que cero y hasta el total pendiente seleccionado.",
        errAccountRequired: "Seleccione una cuenta de disponibilidad.",
        errCostCenterRequired: "Seleccione un centro de costo.",
        errPaymentGeneric: "No se pudo registrar el pago. Intente nuevamente.",
      },
    },
    recurringPayments: {
      eyebrow: "Tesorería & Contabilidad",
      title: "Pagos recurrentes",
      subtitle:
        "Compromisos mensuales fijos y variables configurados una sola vez",
      newPayment: "Nuevo pago recurrente",
      summaryTotal: "Recurrencias",
      summaryActive: "Activas",
      summaryInactive: "Inactivas",
      summaryFixedMonthly: "Fijo activo / mes",
      searchPlaceholder: "Buscar por nombre...",
      allStatuses: "Todos los estados",
      allTypes: "Todos los tipos",
      clearFilters: "Limpiar filtros",
      statusActive: "Activo",
      statusInactive: "Inactivo",
      typeFixed: "Fijo",
      typeVariable: "Variable",
      variableAmount: "Monto variable",
      colName: "Nombre / Concepto / Centro de costo",
      dueDay: "Vencimiento",
      dayPrefix: "Día",
      edit: "Editar",
      activate: "Activar",
      deactivate: "Desactivar",
      copyPix: "Copiar clave Pix",
      emptyTitle: "No hay pagos recurrentes",
      emptyDescription:
        "Configura el primer compromiso mensual para no recrearlo cada mes.",
      emptyCta: "Crear el primer pago recurrente",
      noResultsTitle: "Sin resultados",
      noResultsDescription:
        "Ajusta la búsqueda o los filtros para encontrar la recurrencia.",
      errorTitle: "No se pudieron cargar los pagos recurrentes",
      errorDescription: "Verifica tu conexión e intenta de nuevo.",
      retry: "Reintentar",
      typeLabel: "Tipo",
      statusLabel: "Situación",
      tabMonth: "Mes",
      tabConfiguration: "Configuración",
      monthEyebrow: "Tesorería & Contabilidad",
      monthTitle: "Pagos del mes",
      monthSubtitle:
        "Compromisos de la competencia, con Pix, boleto o registro manual.",
      monthRefresh: "Actualizar",
      monthPrev: "Mes anterior",
      monthNext: "Mes siguiente",
      monthCompetenceLabel: "Competencia",
      monthPending: "Pendientes",
      monthPaid: "Pagados",
      monthFixedPending: "Fijo pendiente",
      monthVariablePending: "Variables pendientes",
      monthEmptyTitle: "No hay compromisos este mes",
      monthEmptyDescription:
        "Configura un pago recurrente para verlo en esta competencia.",
      monthEmptyCta: "Ir a configuración",
      monthNoAsaasTitle: "Cuenta Asaas no conectada",
      monthNoAsaasDescription:
        "Los compromisos aparecen. Registra el pago manualmente con fecha, cuenta y comprobante; si no hay cuenta de disponibilidad, crea una en Configuración.",
      monthNoAsaasBadge: "Sin Asaas",
      monthNoAccountBadge: "Sin cuenta",
      monthErrorTitle: "No se pudo cargar el mes",
      monthErrorDescription: "Verifica tu conexión e intenta de nuevo.",
      monthRetry: "Reintentar",
      monthStatusPending: "Pendiente",
      monthStatusUpcoming: "Por vencer",
      monthStatusProcessing: "Procesando",
      monthStatusBlocked: "Bloqueado",
      monthStatusFailed: "Falló",
      monthStatusPaid: "Pagado",
      monthStatusInactive: "Inactivo",
      monthStatusUnknown: "Estado no reconocido",
      monthPayAction: "Pagar",
      monthRetryAction: "Reintentar",
      monthRefreshStatusAction: "Actualizar estado",
      monthDetailsAction: "Detalles",
      monthDetailPeriod: "Competencia",
      monthDetailMethod: "Método",
      monthDetailAccount: "Cuenta",
      monthDetailCommitment: "Compromiso",
      monthDetailPaymentDate: "Fecha del pago",
      monthDetailSettlement: "Liquidación",
      monthDetailProcessing:
        "El banco aún está procesando. Puedes actualizar el estado; no inicies otro pago.",
      monthDetailBlocked:
        "El banco aún está resolviendo la operación. Actualiza el estado; no reintentes.",
      monthDetailFailed:
        "El banco rechazó la operación. Puedes reintentar como una ejecución nueva.",
      monthDetailPaidInactive:
        "La competencia fue pagada; la recurrencia está inactiva y no genera nuevos meses.",
      monthDetailNoAmount: "Monto variable",
      monthSettlementReconciled: "Liquidado por el banco",
      monthSettlementManual: "Registro manual",
      monthSettlementUnknown: "Liquidación no reconocida",
      monthMethodPix: "Pix",
      monthMethodPixQr: "QR Code Pix",
      monthMethodBill: "Boleto",
      monthMethodManual: "Manual",
      monthToastRefreshed: "Estado actualizado.",
      monthToastError: "No se pudo actualizar el estado.",
      toastCreated: "Pago recurrente creado con éxito.",
      toastUpdated: "Pago recurrente actualizado con éxito.",
      toastActivated: "Pago recurrente activado.",
      toastDeactivated: "Pago recurrente desactivado.",
      toastPixCopied: "Clave Pix copiada.",
      toastPixCopyError: "No se pudo copiar la clave Pix.",
      toastUpdateError:
        "No se pudo actualizar el pago recurrente. Intenta de nuevo.",
      paginationItems: "registros",
      paginationPage: "Página",
      paginationPerPage: "Registros por página:",
      pixKeyTypes: {
        CPF: "CPF",
        CNPJ: "CNPJ",
        EMAIL: "Correo",
        PHONE: "Teléfono",
        EVP: "Clave aleatoria",
      },
      form: {
        formCreateTitle: "Nuevo pago recurrente",
        formEditTitle: "Editar pago recurrente",
        formSubtitle:
          "El compromiso se configura una sola vez; el pago se registra cada mes.",
        sectionBasic: "1 · Información básica",
        sectionRecurrence: "2 · Configuración de la recurrencia",
        sectionPix: "3 · Pix reutilizable",
        optional: "Opcional",
        nameLabel: "Nombre",
        namePlaceholder: "Ej.: Alquiler del templo",
        conceptLabel: "Concepto financiero",
        conceptPlaceholder: "Selecciona un concepto de gasto...",
        costCenterLabel: "Centro de costo",
        costCenterPlaceholder: "Selecciona el centro de costo...",
        amountLabel: "Monto mensual",
        dayOfMonthLabel: "Día de vencimiento",
        dayOfMonthPlaceholder: "Selecciona el día",
        statusActiveDescription:
          "Entra en todos los meses como pago por hacer.",
        statusInactiveDescription:
          "Pausa la recurrencia y deja de entrar en los próximos meses.",
        createStatusNote:
          "La recurrencia se crea activa. Para pausarla después, usa Desactivar en el listado.",
        pixEnableLabel: "Configurar destino Pix",
        pixEnableDescription:
          "El destino queda guardado para reutilizarlo al ejecutar el pago.",
        pixKeyTypeLabel: "Tipo de clave",
        pixKeyTypePlaceholder: "Selecciona el tipo",
        pixKeyLabel: "Clave Pix",
        pixKeyPlaceholder: "Ingresa la clave Pix",
        pixHint: "El destino Pix es opcional y no define la forma de pago.",
        submitCreate: "Crear pago recurrente",
        submitEdit: "Guardar cambios",
        submitting: "Guardando...",
        validationName: "Ingresa el nombre de la recurrencia.",
        validationConcept: "Selecciona el concepto financiero.",
        validationCostCenter: "Selecciona el centro de costo.",
        validationAmount: "Ingresa un monto mayor que cero.",
        validationDay: "Selecciona el día de vencimiento.",
        validationPixType: "Selecciona el tipo de clave Pix.",
        validationPixKey: "Ingresa la clave Pix.",
        errorConceptInvalid:
          "El concepto debe ser un gasto activo de la iglesia.",
        errorCostCenterInvalid: "El centro de costo no pertenece a la iglesia.",
        errorInProgress:
          "Esta recurrencia tiene un pago en curso y no se puede modificar ahora.",
        errorPayloadInvalid: "Revisa los datos ingresados e intenta de nuevo.",
        errorForbidden: "No tienes permiso para esta operación.",
        errorGeneric:
          "No se pudo guardar el pago recurrente. Intenta de nuevo.",
      },
      execution: {
        accountTitle: "Elige la cuenta",
        accountSubtitle:
          "El débito sale de la cuenta Asaas seleccionada. Si hay más de una, elige cuál usar.",
        accountLabel: "Cuenta de disponibilidad",
        accountPlaceholder: "Selecciona la cuenta",
        continueAction: "Continuar",
        backAction: "Volver",
        accountRequired: "Selecciona la cuenta de disponibilidad.",
        methodTitle: "¿Cómo deseas pagar?",
        methodSubtitle:
          "El método vale solo para esta competencia; la recurrencia no cambia.",
        methodPixConfiguredDescription:
          "Usa la clave Pix configurada en esta recurrencia.",
        methodPixQrDescription:
          "Escanea el QR Code o pega el código Pix copia y pega.",
        methodBillDescription:
          "Lee el código de barras o ingresa la línea del boleto.",
        pixQrScreenTitle: "QR Code Pix",
        pixEntryHeading: "¿Cómo deseas informar el Pix?",
        pixScanTitle: "Escanear QR Code",
        pixScanDescription: "Usa la cámara para leer el código Pix.",
        pixPasteCardTitle: "Pix copia y pega",
        pixPasteCardDescription:
          "Pega el código Pix recibido del beneficiario.",
        billEntryHeading: "¿Cómo deseas informar el boleto?",
        billScanTitle: "Escanear código de barras",
        billScanDescription: "Usa la cámara para leer el código del boleto.",
        billLineCardTitle: "Ingresar línea del boleto",
        billLineCardDescription: "Digita o pega la línea del boleto.",
        methodLabel: "Método",
        methodPixConfigured: "Pix configurado",
        methodPixQr: "QR Code Pix",
        methodBill: "Boleto",
        amountFromConfig: "Monto definido en la configuración",
        pixConfiguredNote: "Clave Pix configurada",
        pixEntryTitle: "QR Code Pix",
        pixEntrySubtitle: "Elige cómo informar el código Pix.",
        pixEntryHelp:
          "Puedes leer el QR Code con la cámara o pegar el código Pix copia y pega.",
        pixCameraAction: "Leer con la cámara",
        pixPasteAction: "Pegar código Pix",
        pixPasteTitle: "Pegar código Pix",
        pixPayloadLabel: "Código Pix copia y pega",
        pixPayloadPlaceholder: "Pega el código Pix copia y pega...",
        pixPayloadRequired: "Ingresa el código Pix copia y pega.",
        pixDecodeAction: "Conferir código Pix",
        pixDecodeInvalid: "No se pudo conferir este código Pix.",
        pixDecodeUnavailable:
          "No se pudo conferir el código Pix ahora. Intenta de nuevo.",
        pixDecodeGeneric: "No se pudo leer el código Pix.",
        pixConfirmTitle: "Confirmar pago vía Pix",
        pixDestinationLabel: "Destino del Pix",
        pixSendNote:
          "Después de confirmar, el pago se enviará al procesamiento bancario.",
        pixConfirmAction: "Confirmar Pix",
        billEntryTitle: "Boleto",
        billEntrySubtitle: "Elige cómo informar el boleto de esta competencia.",
        billEntryHelp:
          "Lee el código de barras con la cámara o digita la línea del boleto. Vamos a conferir el boleto antes de pagar.",
        billCameraAction: "Leer con la cámara",
        billTypeAction: "Informar línea del boleto",
        billLineLabel: "Línea del boleto o código de barras",
        billLinePlaceholder: "Digita o pega la línea del boleto...",
        billLineRequired: "Ingresa la línea del boleto.",
        billPasteAction: "Pegar línea del boleto",
        billSimulateAction: "Conferir boleto",
        billInvalid: "No se pudo conferir este boleto.",
        billUnavailable:
          "No se pudo conferir el boleto ahora. Intenta de nuevo.",
        billGeneric: "No se pudo conferir el boleto.",
        billReviewTitle: "Revisar boleto",
        billReviewSubtitle: "Revisa los datos del boleto antes de pagar.",
        billBeneficiary: "Beneficiario",
        billDocument: "Documento",
        billValue: "Monto del boleto",
        billOriginalValue: "Monto original",
        billDueDate: "Vencimiento",
        billBank: "Banco",
        billFee: "Tarifa",
        billDiscount: "Descuento",
        billInterest: "Intereses",
        billFine: "Multa",
        billMinDate: "Fecha mínima",
        billValueChange: "Permite cambiar monto",
        billYes: "Sí",
        billNo: "No",
        billConfiguredValue: "Monto configurado",
        billDifference:
          "El monto del boleto difiere del configurado. El banco cobra el monto del boleto.",
        billPayAction: "Pagar boleto",
        cameraTitle: "Leer con la cámara",
        cameraInstruction: "Encuadra el código en el área indicada.",
        cameraUnsupported:
          "Tu navegador no puede usar la cámara. Usa el código copia y pega o digita la línea.",
        cameraPermission:
          "No se pudo acceder a la cámara. Usa el código copia y pega o digita la línea.",
        cameraFallback:
          "No se pudo iniciar la cámara. Usa el código copia y pega o digita la línea.",
        cameraStarting: "Abriendo la cámara...",
        cameraUnavailableTitle: "Cámara no disponible",
        resultSentTitle: "Pago enviado",
        resultSentDescription:
          "El pago fue enviado al banco y estamos esperando la confirmación.",
        resultSentNote:
          "Mientras el banco procesa, puedes actualizar el estado. No inicies otro pago.",
        resultPaidTitle: "Pago confirmado",
        resultPaidDescription: "El banco confirmó el pago de esta competencia.",
        resultAlreadyPaidTitle: "Competencia ya pagada",
        resultAlreadyPaidDescription:
          "Esta competencia ya tenía un pago registrado; no se cobró nuevamente.",
        resultBlockedTitle: "Pago bloqueado",
        resultBlockedDescription:
          "El banco aún está procesando o esperando resolución. No reintentes.",
        resultFailedTitle: "Pago no completado",
        resultFailedDescription:
          "El banco rechazó la operación. Puedes reintentar como una ejecución nueva.",
        resultUnknownTitle: "Estado no reconocido",
        resultUnknownDescription:
          "No se pudo interpretar el estado devuelto por el banco. Consulta el detalle de la competencia.",
        resultRefreshAction: "Actualizar estado",
        resultRetryAction: "Reintentar",
        errorBankUnavailable:
          "La iglesia no tiene una cuenta Asaas activa para pagar.",
        errorAccountUnavailable:
          "La cuenta de disponibilidad seleccionada no está disponible para esta iglesia.",
        errorPayload: "Revisa los datos del pago e intenta de nuevo.",
        errorClosedMonth: "El mes financiero está cerrado y no permite pagos.",
        errorGeneric: "No se pudo ejecutar el pago. Intenta de nuevo.",
        fieldCompetence: "Competencia",
        fieldAmount: "Monto",
        fieldMethod: "Método",
        fieldAccount: "Cuenta",
        fieldStatus: "Estado",
        clipboardError: "No se pudo acceder al portapapeles.",
      },
      manual: {
        action: "Registrar pago",
        title: "Registrar pago",
        accountStepTitle: "¿De qué cuenta se hará el pago?",
        accountStepInstruction:
          "Elige la cuenta de disponibilidad que se usará para pagar esta recurrencia.",
        continueAction: "Continuar",
        backAction: "Volver",
        accountTypeBank: "Banco",
        accountTypeWallet: "Billetera digital",
        accountTypeCash: "Efectivo",
        accountTypeOther: "Cuenta de disponibilidad",
        asaasAccountType: "Cuenta conectada a Gloria",
        noAccountsTitle: "No hay cuentas de disponibilidad",
        asaasSection: "Pagar con Asaas",
        manualSection: "Registrar pago manual",
        paymentDetails: "Datos del pago",
        subtitle:
          "Registra el pago que ya ocurrió fuera del banco. Gloria no ejecuta nada; guarda el historial con comprobante.",
        fixedAmountNote: "Monto definido en la configuración de la recurrencia",
        paymentDateLabel: "Fecha del pago",
        accountLabel: "Cuenta utilizada",
        accountPlaceholder: "Selecciona la cuenta",
        accountHint:
          "Elige la cuenta de donde salió el dinero. Caja no exige comprobante; banco y billetera sí.",
        voucherLabel: "Comprobante",
        voucherHint: "Adjunta el comprobante del pago (PDF o imagen).",
        noMethodNote:
          "El método externo no se registra: el comprobante es la prueba del pago.",
        submit: "Registrar pago",
        submitting: "Registrando...",
        success: "Pago registrado con éxito.",
        processing: "Registro enviado. Esperando compensación...",
        processingShort: "Procesando...",
        alreadyRegistered: "Este pago ya estaba registrado.",
        noAccountsDescription:
          "No hay cuenta de disponibilidad manual. Crea una en Configuración para registrar el pago.",
        validationDate: "Ingresa la fecha del pago.",
        validationAccount: "Selecciona la cuenta utilizada.",
        validationVoucher: "Adjunta el comprobante del pago.",
        errorVoucher: "El comprobante es obligatorio para esta cuenta.",
        errorAccount:
          "La cuenta seleccionada no está disponible para esta iglesia.",
        errorBankNotManual:
          "La cuenta bancaria conectada a Asaas no se puede usar en el registro manual.",
        errorAmount: "Revisa el monto del pago.",
        errorInProgress: "Esta recurrencia tiene un pago en curso.",
        errorGeneric: "No se pudo registrar el pago. Intenta de nuevo.",
        errorForbidden: "No tienes permiso para registrar este pago.",
        cancelRecordAction: "Cancelar registro",
        cancelRecordTitle: "Cancelar registro manual",
        cancelRecordDescription:
          "El registro se anulará y la competencia volverá a quedar pendiente.",
        cancelRecordConfirm: "Cancelar registro",
        cancelRecordCancel: "Mantener registro",
        cancelRecordSuccess: "Registro manual cancelado.",
        cancelRecordError: "No se pudo cancelar el registro. Intenta de nuevo.",
      },
    },
  },
  en: {
    dre: {
      eyebrow: "Financial Reports",
      title: "DRE — Income Statement",
      subtitle:
        "Official results for the period, per currency, from the Gloria financial report.",
      period: "Period",
      month: "Month",
      year: "Year",
      print: "Print DRE",
      multiCurrencyNote:
        "Each currency is shown separately; values are not added together.",
      concept: "Account",
      value: "Amount",
      grossRevenue: "Gross Revenue",
      netRevenue: "Net Revenue",
      directCosts: "Direct Costs",
      grossProfit: "Gross Profit",
      operationalExpenses: "Operating Expenses",
      ministryTransfers: "Ministry Transfers",
      operationalResult: "Operating Result",
      extraordinaryResults: "Extraordinary Results",
      capexInvestments: "CAPEX Investments",
      netResult: "Net Result",
      sourceNote: "Source: official Gloria Finance financial report.",
      noDataTitle: "No DRE for this period",
      noDataDescription:
        "There are no entries composing the DRE for the selected month.",
      errorTitle: "Could not load the DRE",
      errorDescription:
        "Try again. If the problem persists, check your connection.",
      errorForbidden: "You do not have permission to view this report.",
      errorUnauthorized: "Your session expired. Please sign in again.",
      retry: "Try again",
      loading: "Loading DRE...",
      emailPdf: "Receive PDF by e-mail",
      emailingPdf: "Sending PDF...",
      pdfEmailSuccess: "The PDF will be sent to your account e-mail.",
      pdfEmailError: "Could not send the PDF. Try again.",
      pdfEmailForbidden: "You do not have permission to send this PDF.",
    },
    common: {
      refresh: "Refresh",
      newRecord: "New Entry",
      update: "Update",
      actions: "Actions",
      save: "Save",
      cancel: "Cancel",
      close: "Close",
      loading: "Loading...",
      search: "Search...",
      all: "All",
      filter: "Filter",
      status: "Status",
      date: "Date",
      amount: "Amount",
      concept: "Concept",
      category: "Category",
      account: "Account",
      currency: "Currency",
      monthOpen: "Open Month",
      monthClosed: "Closed Month",
      mainHeadquarters: "Main Headquarters",
    },
    login: {
      language: "Language",
      heroEyebrow: "Pastoral ERP & Stewardship System",
      heroTitle: "Transparent finances for the work of the Kingdom.",
      heroDescription: "Accounting and operations platform connected to the official Gloria Finance API. Treasury control, accounts payable, bank reconciliation, and Asaas payments.",
      featureAccounting: "General ledger, accounting DRE, and real-time cash flow",
      featureMulticurrency: "Native multi-currency (BRL, CLP, USD) and language by church",
      featureIntegrations: "Asaas banking integration and automatic token renewal",
      scriptureQuote: "Moreover, it is required of stewards that they be found faithful.",
      scriptureReference: "— 1 Corinthians 4:2",
      securityNote: "Official Gloria Finance API · SSL 256-bit",
      taxIdLabel: "CNPJ",
      themeLight: "Light mode",
      themeDark: "Dark mode",
      portalLabel: "Administrative access portal",
      title: "Sign in",
      apiDescription: "Direct authentication with",
      email: "Email address",
      emailPlaceholder: "example@church.com",
      password: "Password",
      passwordPlaceholder: "Your password",
      forgotPassword: "Forgot your password?",
      showPassword: "Show password",
      hidePassword: "Hide password",
      submit: "Enter the ERP system",
      submitting: "Authenticating with the API...",
      emptyEmail: "Enter your email address.",
      emptyPassword: "Enter your password.",
      invalidCredentials: "Incorrect username or password for Gloria Finance API.",
      serverError: "Server error",
      tryAgain: "Please try again.",
      connectionError: "Could not connect to Gloria Finance API. Check your connection.",
      success: "Connected to Gloria Finance API successfully!",
      contactPrompt: "Need to register a user or church?",
      contactAdministrator: "Contact the administrator",
      copyright: "Copyright",
      developedBy: "Developed by",
      rightsReserved: "Gloria Finance ERP · All rights reserved",
      recoveryTitle: "Password and access recovery",
      recoveryInstructions: "For security, password resets are handled through the official endpoint",
      recoveryInstructionsSuffix: "or by your church administrator.",
      recoveryHelp: "To recover access or register a church, contact your organization's administrator.",
      understood: "Got it",
    },
    header: {
      executiveDashboard: "Executive Dashboard",
      notifications: "Notifications",
      alertsTitle: "Treasury Alerts",
      realTime: "Real-time",
      noOverdue: "You have no overdue obligations.",
      pendingCommitmentsTitle: "Pending Commitments",
      pendingCommitmentsDesc: "You have bills due for payment this month.",
      septemberAuditDesc: "Monthly accounting closure audited and approved.",
      lightMode: "Switch to light mode",
      darkMode: "Switch to dark mode",
      gloriaAi: "Gloria AI",
      aiTitle: "Church stewardship assistant",
    },
    sidebar: {
      treasuryAccounting: "Treasury & Accounting",
      financialReports: "Financial Reports",
      administrationMembers: "Administration & Members",
      systemGovernance: "System & Governance",
      dashboard: "Executive Dashboard",
      records: "General Ledger / Entries",
      contributions: "Contributions",
      commitments: "Accounts Payable & Receivable",
      purchases: "Purchases",
      recurringPayments: "Recurring Payments",
      incomeStatement: "Income Statement (P&L)",
      cashFlow: "Cash Flow",
      members: "Members & Donors",
      patrimony: "Assets & Property",
      schedule: "Schedule & Calendar",
      devotional: "Pastoral Devotional",
      roles: "Roles & Permissions",
      settings: "Settings",
      financialConfiguration: "Financial Configuration",
      logout: "Log Out",
      collapseSidebar: "Collapse sidebar",
      expandSidebar: "Expand sidebar",
    },
    financialConfiguration: {
      administration: "Financial Administration",
      configurationTitle: "Financial Configuration",
      configurationSubtitle: "Accounting concepts, cost centers, treasury accounts, and month closing",
      conceptsTab: "Financial Concepts",
      costCentersTab: "Cost Centers",
      costCenterListTitle: "Cost Centers",
      costCenterListSubtitle: "Departments and ministries registered for the church.",
      costCenterCode: "Code",
      costCenterActive: "Active",
      costCenterInactive: "Inactive",
      costCenterEdit: "Edit",
      costCenterNew: "New cost center",
      costCenterCreateTitle: "New cost center",
      costCenterCreateSubtitle: "Register a department or ministry to classify transactions.",
      costCenterCreateAction: "Register cost center",
      costCenterCreateSuccess: "Cost center registered successfully.",
      costCenterCreateError: "Could not register the cost center.",
      costCenterCodePlaceholder: "e.g. CC-001",
      costCenterCodeHint: "Unique cost center code within the church.",
      costCenterCodeRequired: "Enter the cost center code.",
      costCenterCodeDuplicate: "A cost center with this code already exists.",
      costCenterEditTitle: "Edit cost center",
      costCenterEditSubtitle: "Update the cost center information.",
      costCenterName: "Name",
      costCenterNamePlaceholder: "e.g. Worship Ministry",
      costCenterNameRequired: "Enter the cost center name.",
      costCenterDescription: "Description",
      costCenterResponsibleName: "Responsible person's name",
      costCenterResponsibleMember: "Responsible (member)",
      costCenterResponsiblePlaceholder: "Search for a member...",
      costCenterResponsibleRequired: "Select the responsible member.",
      costCenterNoMembers: "No members available.",
      costCenterLoadingMembers: "Loading members...",
      costCenterMembersErrorTitle: "Could not load members",
      costCenterMembersErrorDescription: "Without the member list you cannot choose a responsible member. Check your connection and try again.",
      costCenterMembersRetry: "Try again",
      costCenterCategoryLabel: "Category",
      costCenterCategoryExampleLabel: "Examples",
      costCenterUpdateError: "Could not update the cost center.",
      costCenterCategoryAdministration: "Administration",
      costCenterCategoryAdministrationExamples: "Office, Treasury, Accounting",
      costCenterCategoryInfrastructure: "Infrastructure",
      costCenterCategoryInfrastructureExamples: "Maintenance, Temple, Security",
      costCenterCategoryMissionsEvangelism: "Missions and evangelism",
      costCenterCategoryMissionsEvangelismExamples: "National missions, Evangelism",
      costCenterCategorySocialAction: "Social action",
      costCenterCategorySocialActionExamples: "Social assistance, Food baskets",
      costCenterCategoryEvents: "Events",
      costCenterCategoryEventsExamples: "Congresses, Conferences, Retreats",
      costCenterCategoryCommunicationTechnology: "Communication and technology",
      costCenterCategoryCommunicationTechnologyExamples: "Media, Broadcasting, IT",
      costCenterCategoryOperationsExamples: "Daily routines, services, and church operations",
      costCenterCategoryMinistriesExamples: "Worship, Children, Youth, Women",
      costCenterCategorySpecialProjects: "Special projects",
      costCenterCategorySpecialProjectsExamples: "Construction, Expansion, Renovation",
      costCenterLoading: "Loading cost centers...",
      costCenterErrorTitle: "Could not load cost centers",
      costCenterErrorDescription: "Check your connection and try again.",
      costCenterEmptyTitle: "No cost centers registered",
      costCenterEmptyDescription: "Cost centers for this church will appear here.",
      costCenterRetry: "Try again",
      costCenterCategoryOperations: "Operations",
      costCenterCategoryMinistries: "Ministries",
      costCenterNoDescription: "No description provided.",
      costCenterResponsible: "Responsible",
      costCenterNoResponsible: "No responsible person registered",
      costCenterEmail: "Email",
      costCenterPhone: "Phone",
      costCenterCreatedAt: "Created",
      accountsTab: "Treasury Accounts",
      accountsTitle: "Treasury Accounts",
      accountsSubtitle: "Church availability accounts, with each balance shown in its own currency.",
      accountsLoading: "Loading treasury accounts...",
      accountsErrorTitle: "Could not load treasury accounts",
      accountsErrorDescription: "Check your connection and try again.",
      accountsEmptyTitle: "No treasury accounts registered",
      accountsEmptyDescription: "Availability accounts for this church will appear here.",
      accountsRetry: "Try again",
      accountsBalance: "Available balance",
      accountsBank: "Bank account",
      accountsCash: "Cash",
      accountsInvestment: "Investment",
      accountsWallet: "Digital wallet",
      accountsAgency: "Branch",
      accountsNumber: "Account",
      accountsLastMove: "Last movement",
      accountsActive: "Active",
      accountsInactive: "Inactive",
      accountsCountUnit: "accounts",
      accountsAsaasTitle: "Asaas banking gateway / automated PIX",
      accountsAsaasDescription: "Bank collection sync, PIX, and accounts receivable reconciliation.",
      accountsAsaasConnected: "Connected to Asaas",
      accountsAsaasDisconnected: "Disconnected",
      accountsAsaasConnect: "Connect Asaas",
      accountsAsaasConnectedAction: "Account connected",
      accountsEdit: "Edit",
      accountsEditTitle: "Edit treasury account",
      accountsEditSubtitle: "Update the account name and status.",
      accountsNameLabel: "Account name",
      accountsNamePlaceholder: "e.g. Main checking account",
      accountsNameRequired: "Enter the account name.",
      accountsUpdateSuccess: "Account updated successfully.",
      accountsUpdateError: "Could not update the account.",
      accountsDelete: "Delete",
      accountsDeleteTitle: "Delete availability account",
      accountsDeleteDescription:
        "Are you sure you want to delete the account \"{name}\"? This action cannot be undone.",
      accountsDeleteConfirm: "Delete account",
      accountsDeleteSuccess: "Account deleted successfully.",
      accountsDeleteError: "Could not delete the account. Please try again.",
      accountsDeleteHasMovements:
        "An account with associated movements or statements cannot be deleted.",
      accountsNew: "New account",
      accountsCreateTitle: "New treasury account",
      accountsCreateSubtitle: "Register a treasury account with its currency, opening balance and type.",
      accountsCreateAction: "Register account",
      accountsCreateSuccess: "Account registered successfully.",
      accountsCreateError: "Could not register the account.",
      accountsBalanceField: "Balance",
      accountsTypeLabel: "Type",
      accountsTypePlaceholder: "Select the type",
      accountsTypeRequired: "Select the account type.",
      accountsBankAccountLabel: "Bank account",
      accountsBankAccountPlaceholder: "Select the bank account",
      accountsBankAccountRequired: "Select the bank account.",
      accountsBankAccountEmpty: "No bank accounts registered.",
      accountsBankSectionTitle: "Bank details",
      accountsBankSectionHint:
        "The bank will be registered and used as the source of this treasury account.",
      accountsBankNameLabel: "Bank name",
      accountsBankNamePlaceholder: "e.g. Bank of Brazil",
      accountsBankNameRequired: "Enter the bank name.",
      accountsBankCodeLabel: "Bank code",
      accountsBankCodePlaceholder: "e.g. 001",
      accountsBankCodeRequired: "Enter the bank code.",
      accountsBankAgencyLabel: "Agency",
      accountsBankAgencyPlaceholder: "e.g. 1234",
      accountsBankAgencyRequired: "Enter the agency.",
      accountsBankNumberLabel: "Account",
      accountsBankNumberPlaceholder: "e.g. 123456",
      accountsBankNumberRequired: "Enter the account number.",
      accountsBankDigitLabel: "Digit",
      accountsBankDigitPlaceholder: "e.g. 7",
      accountsBankDigitRequired: "Enter the check digit.",
      accountsBankTypeLabel: "Bank account type",
      accountsBankTypeCurrent: "Checking account",
      accountsBankTypeSavings: "Savings account",
      accountsBankTypePayment: "Payment account",
      accountsBankTypeSalary: "Salary account",
      accountsBankIdMissing:
        "The bank was registered, but the API did not return the ID. Update the API and try again.",
      accountsBankSelectionLabel: "Bank",
      accountsBankSelectionPlaceholder: "Select the bank",
      accountsBankSelectionRequired: "Select the bank.",
      accountsBankOther: "Other bank",
      accountsBankTagLabel: "Tag",
      accountsBankTagPlaceholder: "e.g. Main account",
      accountsBankTagRequired: "Enter a tag for the bank.",
      accountsCurrencyLabel: "Currency",
      currencyReal: "Real",
      currencyBolivar: "Bolívar",
      currencyDollar: "Dollar",
      currencySonic: "Sonic",
      currencyBitcoin: "Bitcoin",
      currencyTether: "Tether",
      currencyGrams: "Grams",
      monthsTab: "Financial Months",
      monthsTitle: "Financial months and period closing",
      monthsSubtitle: "Open or close periods to protect accounting entries.",
      fiscalYear: "Fiscal year",
      financialMonth: "Financial month",
      monthStatus: "Month status",
      monthAudit: "Closing / audit",
      monthAction: "Action",
      monthOpen: "Open",
      monthClosed: "Closed",
      closeMonth: "Close month",
      reopenMonth: "Reopen month",
      monthsLoading: "Loading financial months...",
      monthsErrorTitle: "Could not load financial months",
      monthsErrorDescription: "Check the connection and try loading the months again.",
      monthsEmptyTitle: "No financial months found",
      monthsEmptyDescription: "This church's financial periods will appear here.",
      monthClosedSuccess: "Financial month closed successfully.",
      monthReopenedSuccess: "Financial month reopened successfully.",
      monthUpdateError: "Could not update the financial month.",
      conceptCatalog: "Financial Concepts Catalog (Chart of Accounts)",
      conceptSubtitle: "Accounting classification and effect of each financial concept.",
      newConcept: "New Concept",
      loadingConcepts: "Loading financial concepts...",
      conceptsError: "Could not load concepts",
      conceptsRetryDescription: "Try loading the information again.",
      retry: "Try again",
      conceptsEmpty: "No financial concepts",
      conceptsEmptyDescription: "Concepts configured for this church will appear here.",
      conceptsNoFilterResults: "No concepts match these filters",
      conceptsNoFilterDescription: "Change or clear the filters to see other concepts.",
      conceptName: "Concept Name",
      conceptType: "Type",
      pix: "Pix",
      viewPix: "View Pix",
      pixDetailsTitle: "Pix configured for this concept",
      pixQrCodeLabel: "Pix QR Code",
      pixQrCodeUnavailable: "This concept does not have a Pix QR Code image.",
      pixIdentifierLabel: "Pix identifier",
      pixCopyPasteLabel: "Pix copy-and-paste code",
      createStaticPix: "Create Pix",
      creatingStaticPix: "Creating Pix...",
      createStaticPixError: "Could not create Pix for this concept. Try again.",
      createStaticPixConfirmTitle: "Generate a static Pix?",
      createStaticPixConfirmDescription: "A static Pix QR Code will be created for this income concept. Do you want to continue?",
      copyPixCode: "Copy Pix code",
      pixCodeCopied: "Pix code copied.",
      pixCopyError: "Could not copy the Pix code.",
      statementCategory: "Income Statement Category",
      cashFlow: "Cash Flow",
      result: "Income Statement",
      balance: "Balance Sheet",
      operational: "Operational",
      active: "Active",
      inactive: "Inactive",
      income: "Income",
      outgo: "Expense",
      purchase: "Purchase / Asset",
      transfer: "Transfer",
      reversal: "Reversal",
      filterByType: "Filter by type",
      filterByCategory: "Filter by category",
      allConceptTypes: "All types",
      allCategories: "All categories",
      searchByName: "Search by name",
      nameSearchPlaceholder: "Enter a concept name...",
      clearNameSearch: "Clear name search",
      newConceptTitle: "New Financial Concept",
      newConceptSubtitle: "Enter the concept details and accounting indicators.",
      defaultDescription: "Accounting concept configured by the administration",
      name: "Name",
      code: "Code",
      namePlaceholder: "e.g., Tithe for Special Missions",
      codePlaceholder: "INC-009",
      type: "Type",
      officialCategory: "Official Income Statement Category",
      costCenter: "Cost Center",
      general: "General",
      createConcept: "Create Concept",
      editConcept: "Edit",
      editConceptTitle: "Edit Financial Concept",
      editConceptSubtitle: "Update the concept details and accounting indicators.",
      description: "Description",
      descriptionPlaceholder: "Describe how this financial concept is used",
      saveChanges: "Save changes",
      saveConceptError: "Could not save the concept. Try again.",
      missingChurch: "The active church could not be found. Try again.",
      categoryRevenue: "REVENUE — Operating income and tithes",
      categoryOpex: "OPEX — Recurring operating expenses",
      categoryCapex: "CAPEX — Long-term asset investments",
      categoryMinistryTransfers: "MINISTRY_TRANSFERS — Ministry transfers",
      categoryCogs: "COGS — Direct event costs",
      categoryOther: "OTHER — Other",
      guideButton: "Understand categories and indicators",
      guideTitle: "Understanding financial concepts",
      guideIntro: "Categories and indicators show how each concept appears in financial reports.",
      categoryGuideTitle: "Income statement categories",
      indicatorGuideTitle: "Understanding the indicators",
      indicatorGuideIntro: "These indicators determine how a concept is reflected in financial reports. They can be adjusted for specific cases.",
      categoryGuide: {
        REVENUE: { title: "REVENUE · Operating income and recurring donations", description: "Amounts the church receives during the period, such as tithes, offerings, and donations.", simple: "Simply put: money coming in.", example: "Example: members’ monthly contributions." },
        OPEX: { title: "OPEX · Day-to-day operating expenses", description: "Costs of the church’s normal day-to-day operations.", simple: "Simply put: costs to keep everything running.", example: "Example: water, electricity, internet, cleaning, and administrative staff." },
        CAPEX: { title: "CAPEX · Long-term capital investments and expenses", description: "Costs to improve or acquire durable assets.", simple: "Simply put: a long-term investment, not a day-to-day expense.", example: "Example: renovation or buying sound equipment or a projector." },
        MINISTRY_TRANSFERS: { title: "MINISTRY_TRANSFERS · Transfers to ministries", description: "Funds transferred by the church to ministries, departments, or internal projects.", simple: "Simply put: money allocated to another area of the church.", example: "Example: transferring funds to a ministry." },
        COGS: { title: "COGS · Direct costs to deliver services or projects", description: "Costs directly tied to a specific activity, project, or event.", simple: "Simply put: without this cost, the activity would not happen.", example: "Example: buying supplies for a community event." },
        OTHER: { title: "OTHER · Unusual income or expenses", description: "Transactions outside the main routine that do not fit the categories above.", simple: "Simply put: one-off cases.", example: "Example: selling an old asset or receiving a refund." },
      },
      indicatorGuide: {
        cashFlow: { title: "Affects cash flow", description: "Select when the transaction changes the available balance after payment or receipt." },
        result: { title: "Affects income statement", description: "Use when the amount belongs in the income statement and affects profit or loss." },
        balance: { title: "Balance sheet movement (outside income statement)", description: "Select for transactions that adjust assets, liabilities, or equity balances, even when they are not part of the income statement." },
        operational: { title: "Recurring operational event", description: "Enable for routine church commitments tied to its core operations." },
      },
    },
    memberRegistration: {
      brandTagline: "Management in service of the church",
      eyebrow: "Member registration",
      title: "Member registration",
      subtitle:
        "Fill in your details so the church office can review and confirm your registration.",
      churchFallback: "Church",
      language: "Language",
      requiredNote: "Fields marked with * are required.",
      loading: "Loading registration...",
      photoSectionTitle: "Profile photo",
      photoAdd: "Add photo",
      photoChange: "Change photo",
      photoHint:
        "Use a clear photo of your face. It helps the church identify you.",
      photoRequired: "Profile photo is required.",
      photoTooLarge: "Photo must be 25 MB or smaller.",
      photoInvalidType:
        "Unsupported format. Upload a JPEG, PNG, or WebP image.",
      photoProcessError: "We could not process the photo. Please try again.",
      personalSectionTitle: "Personal details",
      fullName: "Full name",
      fullNamePlaceholder: "First and last name",
      fullNameRequired: "Enter your full name.",
      phone: "Phone",
      phonePlaceholder: "e.g. +1 555 123 4567",
      phoneRequired: "Enter your phone number.",
      email: "Email",
      emailPlaceholder: "you@email.com",
      emailInvalid: "Enter a valid email address.",
      cpf: "CPF",
      document: "Document",
      cpfPlaceholder: "000.000.000-00",
      documentPlaceholder: "Document number",
      birthdate: "Date of birth",
      birthdateFuture: "Date of birth cannot be in the future.",
      conversionDate: "Conversion date",
      conversionDateRequired: "Enter the conversion date.",
      conversionDateFuture: "Conversion date cannot be in the future.",
      gender: "Gender",
      genderPlaceholder: "Select",
      genderMale: "Male",
      genderFemale: "Female",
      genderNotInformed: "Prefer not to say",
      addressTitle: "Address",
      addressOptional: "(optional)",
      addressStreet: "Street",
      addressNumber: "Number",
      addressComplement: "Complement",
      addressDistrict: "Neighborhood",
      addressCity: "City",
      addressState: "State",
      addressZipCode: "ZIP code",
      lgpdLabel:
        "I authorize the church to store my data and photo for internal administrative purposes related to member management.",
      lgpdRequired:
        "You must accept the data processing to continue.",
      submit: "Submit my registration",
      submitting: "Submitting registration...",
      submitErrorTitle: "We could not submit",
      submitErrorGeneric:
        "Something went wrong while submitting your registration. Please try again.",
      submitErrorDuplicate:
        "A member with this document or email already exists in this church. Please contact the church office.",
      submitErrorPhoto:
        "We could not upload your photo. Check the format and size, then try again.",
      submitErrorToken:
        "This link is no longer valid. Ask the church for a new one.",
      submitErrorNetwork:
        "No connection to the server. Check your internet and try again.",
      successTitle: "Registration submitted",
      successMessage:
        "We received your details. They will stay pending review by the church office.",
      successHint:
        "You can close this page. If you need to fix something, use the same link again.",
      invalidTitle: "Invalid or expired link",
      invalidMessage:
        "This registration link is no longer available. Ask the church office for a new one.",
      loadErrorTitle: "We could not load",
      loadErrorMessage: "Check your connection and try again.",
      retry: "Try again",
      secureNote: "Your data is sent securely to the church.",
    },
    members: {
      eyebrow: "Secretariat & Membership",
      title: "Church Members",
      subtitle:
        "Directory of registered members, membership status and contact details.",
      refresh: "Refresh",
      searchPlaceholder: "Search by name, email, phone or ID...",
      statusFilterLabel: "Filter by status",
      allStatuses: "All statuses",
      statusApproved: "Active",
      statusPending: "Pending review",
      statusInactive: "Inactive",
      statusUnknown: "No status",
      treasurer: "Treasurer",
      memberSince: "Member since",
      birthdate: "Birthdate",
      dni: "ID",
      noDni: "No ID on file",
      noEmail: "No email on file",
      noPhone: "No phone on file",
      noAddress: "No address on file",
      emptyTitle: "No members registered",
      emptyDescription:
        "Members will appear here once the church registers them.",
      emptyFilteredTitle: "No members found",
      emptyFilteredDescription:
        "Adjust the search or filters to find other members.",
      clearFilters: "Clear filters",
      errorTitle: "Could not load members",
      errorDescription: "Check your connection and try again.",
      retry: "Try again",
      loading: "Loading members...",
      showing: "Showing",
      of: "of",
      paginationItems: "members",
      paginationPage: "Page",
      paginationPerPage: "Members per page:",
      directoryTab: "Directory",
      pendingTab: "Pending",
      pendingSubtitle:
        "Registrations made through the invitation link that are awaiting review.",
      pendingSearchPlaceholder: "Search by name, email, phone or ID...",
      pendingEmptyTitle: "No pending registrations",
      pendingEmptyDescription:
        "When someone registers through the invitation link, they will appear here for review.",
      pendingErrorTitle: "Could not load pending registrations",
      pendingErrorDescription: "Check your connection and try again.",
      pendingLoading: "Loading pending registrations...",
      pendingRegisteredAt: "Registered on",
      pendingPaginationItems: "registrations",
      pendingPaginationPerPage: "Registrations per page:",
      pendingPartialResults:
        "Search covers only the first 2,000 pending registrations.",
      approve: "Approve",
      reject: "Reject",
      approveTitle: "Approve registration",
      approveDescription:
        "The pending registration will be approved and the member will join the church directory.",
      approveConfirm: "Approve member",
      rejectTitle: "Reject registration",
      rejectDescription:
        "The pending registration will be permanently deleted. This action cannot be undone.",
      rejectConfirm: "Reject member",
      approveSuccess: "Registration approved successfully.",
      rejectSuccess: "Registration rejected and deleted.",
      approveError: "Could not approve the registration.",
      rejectError: "Could not reject the registration.",
      partialResults:
        "Search covers only the first 2,000 registered members.",
      edit: "Edit",
      editTitle: "Edit member",
      fullName: "Full name",
      fullNamePlaceholder: "e.g. Andrew Morales",
      email: "Email",
      emailPlaceholder: "member@email.com",
      phone: "Phone",
      phonePlaceholder: "+1 555 123 4567",
      documentPlaceholder: "ID or document number",
      conversionDate: "Conversion date",
      baptismDate: "Baptism date",
      statusLabel: "Status",
      treasurerDescription: "Member responsible for the treasury",
      saveChanges: "Save changes",
      updateSuccess: "Member updated successfully.",
      updateError: "Could not update the member.",
      errNameRequired: "Enter the full name.",
      errEmailRequired: "Enter the email address.",
      errEmailInvalid: "Enter a valid email address.",
      errPhoneRequired: "Enter the phone number.",
      errDniRequired: "Enter the document number.",
      errStatusRequired: "Select a status.",
      viewDetails: "View details",
      pendingDetailTitle: "Registration details",
      pendingDetailSubtitle: "Review the data before approving or rejecting.",
      detailPersonalData: "Personal details",
      detailAddressData: "Address",
      detailMembershipData: "Membership and dates",
      detailConsentData: "LGPD consent",
      detailNoData: "Not provided",
      gender: "Gender",
      genderMale: "Male",
      genderFemale: "Female",
      genderNotInformed: "Prefer not to say",
      addressStreet: "Street",
      addressNumber: "Number",
      addressComplement: "Complement",
      addressDistrict: "Neighborhood",
      addressCity: "City",
      addressState: "State",
      addressZipCode: "ZIP code",
      lgpdConsentAccepted: "Consent accepted",
      lgpdConsentRejected: "Consent not accepted",
      lgpdConsentAt: "Accepted on",
      lgpdConsentSource: "Source",
      registrationLink: "Generate registration link",
      registrationLinkTitle: "Member registration link",
      registrationLinkSubtitle: "Share this link with the church members",
      registrationLinkDescription:
        "Anyone with this link can complete the church member registration form.",
      registrationLinkLabel: "Registration link",
      registrationLinkCopy: "Copy link",
      registrationLinkCopied: "Link copied",
      registrationLinkCopyError:
        "Could not copy the link. Select it and copy it manually.",
      registrationLinkHint:
        "This link belongs to the church. Share it only with the people you want to invite.",
      registrationLinkErrorTitle: "Could not generate the link",
      registrationLinkErrorDescription: "Check your connection and try again.",
      registrationLinkRetry: "Try again",
      registrationLinkLoading: "Generating registration link...",
      registrationLinkWhatsApp: "Share on WhatsApp",
      registrationLinkWhatsAppMessage:
        "Hi! Here is the link to register as a church member",
    },
    schedule: {
      eyebrow: "Operations Planning",
      title: "Schedule & Ministry Rotas",
      subtitle:
        "Plan services, events and participant rotas by department.",
      newEvent: "Schedule event",
      refresh: "Refresh",
      filterType: "Event type",
      filterStatus: "Status",
      filterVisibility: "Visibility",
      allTypes: "All types",
      allStatuses: "All statuses",
      allVisibilities: "All visibilities",
      clearFilters: "Clear filters",
      loading: "Loading events...",
      errorTitle: "Could not load events",
      errorDescription: "Check your connection and try again.",
      retry: "Try again",
      emptyTitle: "No events scheduled",
      emptyDescription:
        "Scheduled services and activities will appear here.",
      emptyFilteredTitle: "No events found",
      emptyFilteredDescription:
        "Adjust the filters to find other events.",
      showing: "Showing",
      of: "of",
      paginationItems: "events",
      paginationPage: "Page",
      paginationPerPage: "Events per page:",
      location: "Location",
      director: "Director",
      preacher: "Preacher",
      visibility: "Visibility",
      departments: "Departments",
      participants: "participants",
      noTeams: "No departments assigned",
      noLocation: "No location provided",
      visibilityPublic: "Public",
      visibilityInternal: "Leaders only",
      typeSundayService: "Service / Meetings",
      typeBibleStudy: "Bible study",
      typeYouthMeeting: "Youth meeting",
      typeWomenMeeting: "Women's meeting",
      typeMenMeeting: "Men's meeting",
      typeChildrenMeeting: "Children's meeting",
      typePrayerVigil: "Prayer vigil",
      typeRehearsal: "Rehearsal",
      typeCell: "Cell group",
      typeMinistryMeeting: "Ministry meeting",
      typeSpecialEvent: "Special event",
      typeOther: "Other",
      statusDraft: "Draft",
      statusPublished: "Published",
      statusSuspended: "Suspended",
      statusCancelled: "Cancelled",
      statusCompleted: "Completed",
      createTitle: "Schedule service or event",
      editTitle: "Edit event",
      createSubtitle: "Fill in the details for the service, meeting or activity.",
      saveEvent: "Save event",
      saveAndPublish: "Save and publish",
      createAndPublishSuccess: "Event created and published successfully.",
      updateAndPublishSuccess: "Event updated and published successfully.",
      editEvent: "Edit",
      statusReadOnlyHint: "Status is changed from the event actions.",
      sectionEvent: "Event details",
      sectionSchedule: "Date and time",
      sectionPeople: "Director and preacher",
      sectionRoster: "Team and responsibilities",
      fieldType: "Event type",
      fieldTitle: "Title",
      titlePlaceholder: "E.g. Sunday Communion Service",
      fieldDescription: "Description",
      descriptionPlaceholder: "Notes or details about the event...",
      fieldStartsAt: "Start",
      fieldEndsAt: "End",
      fieldLocationName: "Location / Address",
      locationPlaceholder: "E.g. Main sanctuary, 123 Main St...",
      fieldStatus: "Status",
      changeStatus: "Change status",
      newStatus: "New status",
      statusUpdated: "Status updated successfully.",
      statusUpdateError: "Could not update the status.",
      actionPublish: "Publish",
      actionSuspend: "Suspend",
      actionCancel: "Cancel event",
      actionComplete: "Complete",
      confirmCancelTitle: "Cancel event",
      confirmCancelDescription:
        "The event will be cancelled and cannot be reactivated. Do you want to continue?",
      confirmCancelAction: "Cancel event",
      confirmCompleteTitle: "Complete event",
      confirmCompleteDescription:
        "The event will be marked as completed. Do you want to continue?",
      confirmCompleteAction: "Complete event",
      memberPlaceholder: "Search member...",
      memberSearchPlaceholder: "Search by name, ID or email...",
      memberEmptyText: "No members found.",
      nameLabel: "Guest or responsible name",
      namePlaceholder: "Enter the name",
      addMember: "Add member",
      add: "Add",
      person: "Person",
      personPlaceholder: "Search member or type a guest...",
      responsibility: "Responsibility",
      responsibilityPlaceholder: "E.g. Worship, Sound, Ushers",
      responsibilityOptions: [
        "Worship & Adoration",
        "Sound & Multimedia",
        "Ushers & Welcome",
      ],
      responsibilityHint:
        "Select an option or type a custom responsibility.",
      detail: "Role",
      useResponsibility: "Use responsibility",
      addResponsible: "Add person in charge",
      noAssignments: "No people assigned yet.",
      errPersonRequired: "Enter the person.",
      errResponsibilityRequired: "Enter the responsibility.",
      errDateRequired: "Select the date.",
      dateLabel: "Date",
      useAsGuest: "Use as guest",
      removeParticipant: "Remove participant",
      noParticipants: "No participants assigned.",
      catalogLoading: "Loading...",
      errTitleRequired: "Enter the event title.",
      errStartsAtRequired: "Enter the start date and time.",
      errEndsAtRequired: "Enter the end date and time.",
      errEndsAtBeforeStart: "The end must be after the start.",
      errLocationRequired: "Enter the location.",
      errDirectorRequired: "Enter the person in charge.",
      createSuccess: "Event scheduled successfully.",
      updateSuccess: "Event updated successfully.",
      saveError: "Could not save the event.",
    },
    departments: {
      settingsTab: "Departments",
      title: "Church Departments",
      subtitle:
        "Ministry structure, leaders and status for each department.",
      newDepartment: "New department",
      editDepartment: "Edit department",
      searchPlaceholder: "Search by department name...",
      filterStatus: "Filter by status",
      allStatuses: "All statuses",
      statusActive: "Active",
      statusInactive: "Inactive",
      leaders: "Leaders",
      noLeaders: "No leaders assigned",
      noDescription: "No description",
      edit: "Edit",
      deactivate: "Deactivate",
      activate: "Activate",
      emptyTitle: "No departments registered",
      emptyDescription:
        "Create the church department structure. Leaders can be assigned later.",
      noResultsTitle: "No departments found",
      noResultsDescription: "Adjust the search or filters.",
      clearFilters: "Clear filters",
      errorTitle: "Could not load departments",
      errorDescription: "Check your connection and try again.",
      retry: "Try again",
      refresh: "Refresh",
      loading: "Loading departments...",
      showing: "Showing",
      of: "of",
      paginationItems: "departments",
      paginationPage: "Page",
      paginationPerPage: "Departments per page:",
      name: "Name",
      namePlaceholder: "e.g. Worship and Praise",
      description: "Description",
      descriptionPlaceholder: "Describe the department's role...",
      activeLabel: "Active department",
      activeDescription:
        "Inactive departments do not appear in the event form.",
      leadersSection: "Department leaders",
      leadersSectionDescription:
        "Assign church members and each one's role. This is optional.",
      addLeader: "Add leader",
      removeLeader: "Remove",
      member: "Member",
      memberPlaceholder: "Select a member",
      role: "Role",
      rolePlaceholder: "e.g. Leader, Co-leader, Musician",
      currentLeader: "Current leader",
      createSuccess: "Department created successfully.",
      updateSuccess: "Department updated successfully.",
      statusSuccess: "Department status updated.",
      statusError: "Could not update the status.",
      createError: "Could not create the department.",
      updateError: "Could not update the department.",
      errNameRequired: "Enter the department name.",
      errLeaderMemberRequired: "Select the leader member.",
      errLeaderRoleRequired: "Enter the leader role.",
      errDuplicateLeader: "The same member cannot be a leader twice.",
      confirmDeactivateTitle: "Deactivate department",
      confirmDeactivateDescription:
        "The department will no longer appear in the event form, but existing events will be kept.",
      confirmDeactivate: "Deactivate",
      confirmActivateTitle: "Activate department",
      confirmActivateDescription:
        "The department will appear again in the event form.",
      confirmActivate: "Activate",
      noMembers: "No approved members found.",
      loadingMembers: "Loading members...",
    },
    settingsPage: {
      eyebrow: "System Administration",
      title: "Gloria Finance Settings",
      subtitle: "Church profile, departments and WhatsApp integration",
      churchTab: "Church Profile",
      whatsappTab: "WhatsApp Integration",
      telegramTitle: "Telegram Bot",
      telegramConnected: "Connected",
      telegramDisconnected: "Not connected",
      telegramConnectedDescription:
        "Your user is already linked to the platform Telegram chatbot (@GlóriaAssistance).",
      telegramDisconnectedDescription:
        "Connect your user to the Gloria Finance Telegram chatbot to interact directly from chat.",
      telegramConnectButton: "Connect Telegram",
      telegramErrorFallback:
        "Could not generate the Telegram connection link.",
      telegramRetry: "Retry",
      telegramModalTitle: "Connect Telegram",
      telegramModalSubtitle: "Link user with @GlóriaAssistance",
      telegramModalDescription:
        "Your temporary single-use link is ready. Click the button below to open Telegram in a new tab and finish linking your account.",
      telegramModalLinkLabel: "Direct bot link",
      telegramModalHint:
        "This token is temporary and single-use. Once you press Start (/start) in Telegram, your user will be linked.",
      telegramModalOpenButton: "Open in Telegram",
      telegramModalCopied: "Link copied to clipboard.",
      telegramModalCopyError: "Could not copy the link automatically.",
      telegramModalCopyButton: "Copy link",
    },
    dashboard: {
      title: "Executive Treasury Dashboard",
      subtitle:
        "Liquid availability, statement of activities, and treasury account management",
      totalAvailability: "Total Availability",
      accountsInTreasury: "accounts in treasury",
      periodIncome: "Period Income",
      periodIncomeDesc: "Confirmed operating revenue",
      noIncome: "No revenue recorded in this period",
      periodExpense: "Period Expenses",
      operatingRatio: "Operating ratio",
      noExpense: "No expenses recorded in this period",
      surplusDeficit: "Net Surplus / Deficit",
      accumulatedSurplus: "Accumulated surplus",
      operatingDeficit: "Operating deficit",
      availabilityAccountsTitle: "Availability Accounts & Reconciliation",
      availabilityAccountsSubtitle:
        "Official bank accounts, petty cash funds, and wallets in treasury",
      banksTotal: "Banks",
      cashTotal: "Cash / Funds",
      receivablesTitle: "Accounts Receivable & Loans",
      receivablesSubtitle: "Pledged contributions, commitments, and loans",
      pendingCount: "pending",
      totalPending: "Total Pending",
      collectedLiquidated: "Collected / Settled",
      viewAllReceivables: "View All Receivables",
      payablesTitle: "Accounts Payable & Obligations",
      payablesSubtitle: "Vendor commitments and utility bills",
      totalToSettle: "Total to Settle",
      managePayables: "Manage Accounts Payable",
      noPayables: "No pending obligations or bills in treasury.",
      noReceivables: "No receivable loans recorded.",
      ledgerTitle: "Recent General Ledger Entries",
      ledgerSubtitle: "Confirmed transactions in the current accounting period",
      viewFullLedger: "View Full Ledger",
      noLedgerRecords: "No entries recorded in the General Ledger.",
      dueOn: "Due",
      debtor: "Debtor",
      bankAccount: "Bank Account",
      cashFund: "Petty Cash / Fund",
      investment: "Savings / Investment",
      digitalWallet: "Digital Wallet",
      bookBalance: "Balance",
      dreButton: "Income Statement",
      cashFlowButton: "Cash Flow",
      ledgerButton: "General Ledger",
    },
    records: {
      title: "General Ledger / Financial Records",
      subtitle:
        "Income, expense, and transfers with official accounting audit trails",
      quickStats: {
        filteredIncome: "Filtered Income",
        filteredExpense: "Filtered Expenses",
        netResult: "Filtered Net",
        totalRecords: "Total Records",
      },
      filters: {
        searchPlaceholder: "Search by concept, notes, or donor...",
        allTypes: "All Types",
        income: "Income (Inflow)",
        outgo: "Outgo (Expense)",
        purchase: "Purchase",
        reversal: "Reversal",
        transfer: "Transfer",
        allAccounts: "All Accounts",
        allConcepts: "All Concepts",
        conceptFilterPlaceholder: "Filter by concept...",
        startDate: "Start Date",
        endDate: "End Date",
        clearFilters: "Clear Filters",
        activeFilters: "Active Filters",
      },
      table: {
        date: "Date",
        concept: "Concept / Description",
        type: "Transaction Type",
        account: "Availability Account",
        amount: "Amount",
        status: "Status",
        actions: "Actions",
        contributor: "Contributor / Donor",
        noData: "No financial records match the selected filters.",
        viewVoucher: "View Voucher",
        cancelRecord: "Cancel / Void",
        compensated: "Cleared",
        pending: "Pending",
        void: "Voided",
        viewMore: "View more",
        viewLess: "View less",
        installmentBadge: "Installment",
        tagRevenue: "Revenue",
        tagOpex: "Operating expenses",
        tagCapex: "Capital expenditures",
        tagCogs: "Cost of goods sold",
        tagMinistryTransfers: "Ministry transfers",
        tagOther: "Other",
        tagAccountsPayable: "Accounts payable",
        tagAccountsReceivable: "Accounts receivable",
        tagRecurringPayment: "Recurring payment",
        tagPurchase: "Purchase",
        tagSupplier: "Supplier",
        tagFinancialRecord: "Financial record",
        tagTransfer: "Transfer",
      },
      pagination: {
        showing: "Showing",
        to: "to",
        of: "of",
        results: "records",
        rowsPerPage: "Records per page:",
        previous: "Previous",
        next: "Next",
        page: "Page",
      },
      cancelModal: {
        title: "Cancel Financial Entry",
        description:
          "Are you sure you want to cancel this entry? This void operation will be processed directly with the accounting API.",
        confirm: "Yes, Cancel Entry",
        cancel: "Go Back",
        canceling: "Canceling...",
        error:
          "Could not cancel the entry. Check your connection and try again.",
      },
      export: "Export",
      exportCsv: "Export CSV",
      exportCsvSubtitle: "Structured spreadsheet (.csv)",
      exporting: "Exporting...",
      exportAsCsv: "Export as CSV",
      exportAsPdf: "Export as PDF",
      exportPdfSubtitle: "Print document (.pdf)",
      exportSuccess: "Export completed successfully!",
      exportError: "Error exporting records.",
    },
    conceptSelect: {
      selectPlaceholder: "Select financial concept...",
      allConcepts: "All concepts",
      searchPlaceholder: "Search concept by name, code or description...",
      noResults: "No concepts found.",
      typeExpense: "Expense",
      typePurchase: "Purchase",
      typeTransfer: "Transfer",
      typeIncome: "Income",
    },
    purchases: {
      title: "Purchases",
      subtitle: "Purchases management, tax invoices, and church suppliers",
      newPurchase: "New Purchase",
      tabPurchases: "Purchases",
      tabSuppliers: "Suppliers",
      tabCash: "Cash Purchase",
      tabCredit: "Credit Purchase",
      suppliers: {
        title: "Suppliers Directory",
        subtitle:
          "Directory and management of vendors, contractors, and church suppliers",
        newSupplier: "New Supplier",
        searchPlaceholder: "Search by company name, tax ID, or email...",
        allTypes: "All Types",
        name: "Supplier Name",
        type: "Type / Category",
        dni: "Tax ID / DNI",
        phone: "Phone",
        email: "Email",
        location: "Location",
        actions: "Actions",
        view: "View Details",
        newPurchase: "New Purchase",
        noSuppliers: "No suppliers found.",
        registeredOn: "Registered on",
        loadingSuppliers: "Loading suppliers...",
        errorLoadingSuppliers: "Error loading suppliers list from the API.",
        retry: "Retry",
        countRegistered: "registered suppliers",
        modal: {
          title: "Register New Supplier",
          name: "Company / Supplier Name",
          dni: "Tax ID / Document Number",
          type: "Supplier Type",
          phone: "Phone Number",
          email: "Business Email",
          address: "Address",
          street: "Street",
          number: "Number / Suite",
          city: "City",
          state: "State / Province",
          zipCode: "Zip Code",
          cancel: "Cancel",
          save: "Save Supplier",
          saving: "Saving...",
          successCreated: "Supplier registered successfully!",
          phoneRequired: "Please provide a contact phone number.",
          addressRequired: "Please complete all address fields.",
          errorCreating: "Error registering supplier in the API.",
        },
        types: {
          supplier: "General Supplier",
          technology: "Technology & IT",
          financial: "Financial Services",
          logistics: "Logistics & Transport",
          consulting: "Consulting & Advisory",
          maintenance: "Maintenance & Repairs",
          individual: "Individual / Sole Proprietor",
        },
      },
      searchPlaceholder: "Search purchases by description or ID...",
      allCostCenters: "All Cost Centers",
      startDate: "Start Date",
      endDate: "End Date",
      clearFilters: "Clear Filters",
      table: {
        date: "Date",
        description: "Description",
        tax: "Tax",
        total: "Total Amount",
        actions: "Actions",
        viewDetail: "View Purchase",
        noPurchases: "No purchases to display.",
        purchaseNumber: "Purchase",
      },
      detail: {
        title: "Purchase Details",
        date: "Purchase Date",
        description: "Description",
        tax: "Tax",
        total: "Total Amount",
        itemsTitle: "Purchased Items",
        product: "Product / Service",
        quantity: "Quantity",
        unitPrice: "Unit Price",
        totalPrice: "Total Price",
        invoiceTitle: "Attached Invoice / Voucher",
        noInvoice: "No invoice attached to this purchase.",
        viewInvoice: "Open Document",
        downloadInvoice: "Download Invoice",
        close: "Close",
      },
      modal: {
        title: "Register New Purchase",
        ocrNotice:
          "You can upload an invoice PDF for intelligent automatic field extraction.",
        ocrButton: "Read Invoice (OCR)",
        ocrReading: "Reading document with AI...",
        ocrSuccess: "Invoice data extracted successfully!",
        ocrError: "Could not automatically extract data from this PDF.",
        financialConcept: "Financial Concept",
        costCenter: "Cost Center",
        availabilityAccount: "Availability Account",
        supplier: "Supplier",
        selectSupplier: "Select supplier...",
        purchaseDate: "Purchase Date",
        description: "Purchase Description",
        descriptionPlaceholder:
          "e.g., Acquisition of broadcast audio gear for church sanctuary",
        total: "Invoice Total Amount",
        tax: "Tax / Withholding",
        taxDocument: "Tax Document",
        taxDocType: "Document Type",
        taxDocNumber: "Invoice / Receipt Number",
        taxDocDate: "Issue Date",
        docInvoice: "Invoice",
        docReceipt: "Receipt",
        docContract: "Contract",
        docOther: "Other Document",
        installments: "Installments and Due Dates",
        addInstallment: "Add Installment",
        installmentNumber: "Installment",
        dueDate: "Due Date",
        amount: "Installment Amount",
        itemsTitle: "Purchase Items",
        addItem: "Add Item",
        productName: "Product / Service Name",
        invoiceFile: "Invoice File / Voucher (PDF or Image)",
        invoiceFileHelper:
          "Required for fiscal audit (PDF, JPG, PNG up to 10 MB)",
        invoiceAttached: "Invoice attached",
        cancel: "Cancel",
        save: "Register Purchase",
        saving: "Saving...",
        errConcept: "Financial concept is required.",
        errCostCenter: "Cost center is required.",
        errAccount: "Availability account is required for cash purchases.",
        errSupplier: "Supplier is required for credit purchases.",
        errDate: "Purchase date is required.",
        errDescription: "Purchase description is required.",
        errTotal: "Total amount must be greater than zero.",
        errItemsRequired: "Add at least one item to the purchase.",
        errInstallmentsMismatch:
          "Sum of installments must match purchase total amount.",
        successCashCreated: "Cash purchase registered successfully!",
        successCreditCreated:
          "Credit purchase registered with linked accounts payable!",
      },
    },
    addRecord: {
      title: "New Financial Entry",
      subtitle:
        "Record income or expenses with real-time accounting reconciliation",
      date: "Date",
      concept: "Concept",
      conceptPlaceholder: "Select financial concept...",
      costCenter: "Cost Center",
      selectCostCenter: "Select cost center...",
      optional: "Optional",
      description: "Description",
      descriptionPlaceholder: "Detailed entry description",
      account: "Availability Account",
      selectAccount: "Select availability account...",
      amount: "Amount",
      voucherTitle: "Bank movement voucher",
      voucherHelper:
        "Required for bank account movements (PDF, JPG or PNG up to 10 MB)",
      voucherAttached: "Voucher attached",
      voucherClickOrDrag: "Click or drag voucher file here",
      voucherFormats: "PDF, JPG, PNG up to 10 MB",
      voucherPreview: "Preview",
      cancel: "Cancel",
      save: "Save",
      saving: "Saving...",
      errDateRequired: "Date is required.",
      errConceptRequired: "Select a financial concept.",
      errAccountRequired: "Select an availability account.",
      errAmountPositive: "Enter an amount greater than zero.",
      errCostCenterRequired: "Select an active cost center.",
      errCatalogUnavailable: "Active financial catalogs are unavailable.",
      errDescriptionRequired: "Description is required.",
      errVoucherRequired: "Bank voucher is required for bank accounts.",
      errFileSize: "Selected file exceeds the 10 MB limit.",
      errFileType: "Unsupported format. Please upload PDF, JPG, PNG or WEBP.",
      errGenericSave: "Could not save record. Please try again.",
      successCreated: "Financial record created successfully!",
    },
    commitments: {
      eyebrow: "COMMITMENTS MODULE · TREASURY",
      title: "Accounts Payable & Receivable",
      subtitle:
        "Complete management of vendor obligations, installment schedules, and church receivables.",
      tabPayables: "Accounts Payable",
      tabReceivables: "Accounts Receivable",
      newPayable: "New Account Payable",
      kpiPendingPayables: "Pending Payables",
      kpiPendingPayablesFooter: "Upcoming obligations",
      kpiPaidPayables: "Amortized / Paid",
      kpiPaidPayablesSubtitle: "Settled in treasury",
      kpiPaidPayablesFooter: "Confirmed payments",
      kpiReceivables: "Pending Receivables",
      kpiReceivablesPendingSub: "pending commitments",
      kpiReceivablesFooter: "Scheduled collections",
      kpiInstallments: "Active Installments",
      kpiInstallmentsSub: "Installments pending payment",
      kpiInstallmentsFooter: "Installment schedule",
      receivables: {
        searchPlaceholder: "Search by debtor, ID, description, or concept...",
        allStatuses: "All statuses",
        allTypes: "All types",
        clearFilters: "Clear Filters",
        colDebtor: "Debtor / Source",
        colDescriptionConcept: "Description & Concept",
        colInstallments: "Installments",
        colPaid: "Collected",
        colPending: "Pending",
        colTotal: "Total",
        colStatus: "Status",
        colActions: "Actions",
        viewDetails: "View",
        installmentsCount: "installments",
        createdLabel: "Created",
        emptyTitle: "No accounts receivable found",
        emptyDescription:
          "There are currently no accounts receivable recorded for this church.",
        emptyFilteredDescription:
          "No accounts receivable match the selected filters.",
        errorTitle: "Could not load accounts receivable",
        errorDescription:
          "An error occurred while querying the Gloria Finance server.",
        retry: "Retry",
        paginationItemsLabel: "receivables",
        paginationPageLabel: "Page",
        paginationPerPageLabel: "Rows per page:",
        statuses: {
          PENDING: "Pending",
          PAID: "Paid",
          PENDING_ACCEPTANCE: "Pending Acceptance",
          DENIED: "Denied",
          PARTIAL_PAYMENT: "Partial Payment",
        },
        types: {
          CONTRIBUTION: "Contribution",
          SERVICE: "Service",
          INTERINSTITUTIONAL: "Interinstitutional",
          RENTAL: "Rental",
          LOAN: "Loan",
          FINANCIAL: "Financial",
          LEGAL: "Legal",
        },
        debtorTypes: {
          MEMBER: "Member",
          EXTERNAL: "External",
        },
        detailModalSubtitle: "Account Receivable Details · Gloria Finance ERP",
        generalInfo: "General Information",
        debtorInfo: "Debtor Information",
        dniLabel: "ID / Document",
        phoneLabel: "Phone",
        emailLabel: "Email",
        conceptLabel: "Financial Concept",
        createdAtLabel: "Created at",
        updatedAtLabel: "Updated at",
        createdByLabel: "Created by",
        descriptionLabel: "Description",
        totalAmountLabel: "Total Amount",
        paidAmountLabel: "Total Collected",
        pendingAmountLabel: "Pending Balance",
        installmentsTitle: "Installment Schedule",
        colInstallmentNum: "Installment",
        colDueDate: "Due Date",
        colPaymentDate: "Payment Date",
        noInstallments: "No installments linked to this receivable.",
        selectInstallment: "Select installment",
        paymentAmount: "Payment amount",
        selectedPending: "Selected pending total",
        paymentAccount: "Availability account",
        selectPaymentAccount: "Select an account",
        paymentVoucher: "Receipt",
        voucherRequired: "A receipt is required for this account.",
        invalidVoucher: "Select a PDF or image up to 10 MB.",
        invalidPaymentAmount:
          "Enter an amount greater than zero and no more than the selected total.",
        paymentError: "Could not record the payment.",
        confirmPayment: "Confirm payment",
        registerPayment: "Register payment",
        backToInstallments: "Back to installments",
        noPaymentAccounts:
          "No active accounts are available in the same currency.",
        kpiCommittedLabel: "Total Committed",
        kpiCommittedSub: "filtered accounts",
        kpiCommittedFooterAll: "All church receivables",
        kpiCommittedFooterFiltered: "Summary matching applied filters",
        kpiCollectedLabel: "Total Collected",
        kpiCollectedSub: "of committed total",
        kpiCollectedFooter: "Already settled amounts",
        kpiPendingLabel: "Pending Balance",
        kpiPendingSub: "open accounts",
        kpiPendingFooter: "Amounts awaiting collection",
        kpiInstallmentsLabel: "Pending Installments",
        kpiInstallmentsSub: "installments paid",
        kpiInstallmentsFooter: "Filtered schedule",
        kpiPartialNote: "partial",
        newReceivable: "New Account Receivable",
        form: {
          modalTitle: "New Account Receivable",
          modalSubtitle:
            "Register loans, pledged contributions, rentals, or future receivables.",
          sectionGeneral: "General Information & Classification",
          typeLabel: "Receivable Type",
          conceptLabel: "Financial Concept",
          conceptPlaceholder: "Select financial concept...",
          conceptHintIncome: "Showing income concepts for future receivables.",
          conceptHintLoan: "For loans granted, showing outgo concepts.",
          accountLabel: "Availability Account",
          accountPlaceholder: "Select availability account...",
          descriptionLabel: "Description",
          descriptionPlaceholder:
            "Ex: Event registration loan or monthly pledge",
          sectionDebtor: "Debtor / Payer Information",
          debtorTypeLabel: "Debtor Type",
          memberSearchPlaceholder: "Filter member by name or document...",
          memberSelectLabel: "Select Member",
          memberSelectPlaceholder: "Select a church member...",
          membersLoading: "Loading members...",
          membersEmpty: "No members found.",
          dniLabelBrazil: "CNPJ or CPF",
          dniLabelOther: "Identity Document",
          dniPlaceholderBrazil: "000.000.000-00 or 00.000.000/0000-00",
          dniPlaceholderOther: "Identity document number",
          debtorNameLabel: "Full Name / Legal Name",
          debtorNamePlaceholder: "Debtor full name",
          debtorPhoneLabel: "Phone",
          debtorPhonePlaceholder: "(555) 123-4567",
          debtorEmailLabel: "Email",
          debtorEmailPlaceholder: "email@example.com",
          debtorAddressLabel: "Address",
          debtorAddressPlaceholder: "Street, number, city",
          sectionInstallments: "Installment Schedule",
          modeSingle: "Single Payment",
          modeMultiple: "Installments",
          amountLabel: "Amount",
          dueDateLabel: "Due Date",
          totalAmountLabel: "Total Amount",
          installmentCountLabel: "Installments",
          firstDueDateLabel: "1st Due Date",
          generateButton: "Generate Installments",
          addInstallmentButton: "Add Installment",
          removeInstallment: "Remove",
          submitButton: "Save Account Receivable",
          submittingButton: "Saving...",
          successCreated: "Account receivable created successfully!",
          errTypeRequired: "Select the receivable type.",
          errDescriptionRequired: "Enter a description.",
          errConceptRequired: "Select a financial concept.",
          errAccountRequired: "Select an availability account.",
          errDebtorDniRequired: "Enter the debtor document.",
          errDebtorNameRequired: "Enter the debtor name.",
          errDebtorPhoneRequired: "Enter the debtor phone.",
          errDebtorEmailRequired: "Enter a valid debtor email.",
          errDebtorAddressRequired: "Enter the debtor address.",
          errInstallmentsRequired: "Add at least one installment.",
          errInstallmentInvalid:
            "All installments must have an amount greater than zero and a valid due date.",
          errGenericSubmit:
            "Could not create account receivable. Please try again.",
        },
      },
      payables: {
        searchPlaceholder:
          "Search by supplier, document, description, or concept...",
        allStatuses: "All statuses",
        clearFilters: "Clear Filters",
        colSupplier: "Supplier",
        colDescriptionDocument: "Description & Document",
        colInstallments: "Installments",
        colDueDate: "Due Date",
        colPaid: "Paid",
        colPending: "Pending",
        colTotal: "Total",
        colStatus: "Status",
        colActions: "Actions",
        viewDetails: "View",
        installmentsCount: "installments",
        emptyTitle: "No accounts payable found",
        emptyDescription:
          "There are currently no accounts payable recorded for this church.",
        emptyFilteredDescription:
          "No accounts payable match the selected filters.",
        errorTitle: "Could not load accounts payable",
        errorDescription:
          "An error occurred while querying the Gloria Finance server.",
        retry: "Retry",
        paginationItemsLabel: "payables",
        paginationPageLabel: "Page",
        paginationPerPageLabel: "Rows per page:",
        statuses: {
          PENDING: "Pending",
          PARTIAL: "Partial Payment",
          PAID: "Paid",
          OVERDUE: "Overdue",
        },
        documentTypes: {
          INVOICE: "Invoice",
          RECEIPT: "Receipt",
          CONTRACT: "Contract",
          OTHER: "Other document",
        },
        detailModalSubtitle: "Account Payable Details · Gloria Finance ERP",
        generalInfo: "General Information",
        supplierInfo: "Supplier Information",
        supplierName: "Supplier",
        supplierDni: "Document",
        supplierPhone: "Phone",
        supplierEmail: "Email",
        taxDocumentInfo: "Tax Document",
        taxDocumentType: "Type",
        taxDocumentNumber: "Number",
        taxDocumentDate: "Issued",
        noDocument: "No tax document",
        costCenterLabel: "Cost Center",
        conceptLabel: "Financial Concept",
        createdAtLabel: "Created at",
        updatedAtLabel: "Updated at",
        createdByLabel: "Created by",
        descriptionLabel: "Description",
        totalAmountLabel: "Total Amount",
        paidAmountLabel: "Total Paid",
        pendingAmountLabel: "Pending Balance",
        installmentsTitle: "Installment Schedule",
        colInstallmentNum: "Installment",
        colPaymentDate: "Payment Date",
        noInstallments: "No installments linked to this account payable.",
        kpiPendingLabel: "Pending Payables",
        kpiPendingFooter: "Open obligations",
        kpiPaidLabel: "Total Paid",
        kpiPaidFooter: "Confirmed payments",
        kpiAccountsLabel: "Open Accounts",
        kpiAccountsSub: "pending accounts",
        kpiAccountsFooter: "Accounts payable in progress",
        kpiInstallmentsLabel: "Pending Installments",
        kpiInstallmentsSub: "installments paid",
        kpiInstallmentsFooter: "Filtered schedule",
        demoSessionTitle: "Demo session",
        demoSessionDescription:
          "Your current session is a demo and has no Gloria Finance API token. Sign in with your real account to view accounts payable.",
        goToLogin: "Sign in",
        form: {
          modalTitle: "New Account Payable",
          modalSubtitle:
            "Record supplier obligations, tax document, and installment schedule.",
          sectionGeneral: "General Information",
          supplierLabel: "Supplier",
          supplierPlaceholder: "Select a supplier...",
          supplierSearchPlaceholder: "Search supplier by name or document...",
          suppliersEmpty:
            "No suppliers found. Register one first in Purchases.",
          suppliersLoading: "Loading suppliers...",
          descriptionLabel: "Description",
          descriptionPlaceholder: "Ex: Monthly electricity bill for the temple",
          documentSection: "Tax Document",
          documentTypeLabel: "Document type",
          documentNumberLabel: "Document number",
          documentNumberPlaceholder: "INV-89214 / FAC-2026",
          documentDateLabel: "Issue date",
          taxStatusLabel: "Tax status",
          taxStatuses: {
            TAXED: "Taxed",
            EXEMPT: "Exempt",
            SUBSTITUTION: "Tax substitution",
            NOT_APPLICABLE: "Not applicable",
          },
          sectionInstallments: "Installment Schedule",
          modeSingle: "Single installment",
          modeMultiple: "Installments",
          amountLabel: "Amount",
          dueDateLabel: "Due date",
          totalAmountLabel: "Total amount",
          installmentCountLabel: "Installments",
          firstDueDateLabel: "1st due date",
          generateButton: "Generate installments",
          addInstallmentButton: "Add installment",
          removeInstallment: "Remove",
          submitButton: "Save account payable",
          submittingButton: "Saving...",
          successCreated: "Account payable created successfully!",
          errSupplierRequired: "Select a supplier.",
          errDescriptionRequired: "Enter a description.",
          errDocumentNumberRequired: "Enter the tax document number.",
          errDocumentDateRequired: "Enter the document issue date.",
          errInstallmentsRequired: "Add at least one installment.",
          errInstallmentInvalid:
            "All installments must have an amount greater than zero and a valid due date.",
          errGenericSubmit:
            "Could not create the account payable. Please try again.",
        },
        payButton: "Pay",
        paymentModalTitle: "Register Payment",
        paymentModalSubtitle: "Installment settlement · Gloria Finance ERP",
        selectInstallments: "Select the installments to pay",
        selectAllInstallments: "Select all",
        clearSelection: "Clear selection",
        paymentAmount: "Payment amount",
        selectedPending: "Selected pending total",
        paymentAccount: "Availability account",
        selectPaymentAccount: "Select an account",
        paymentVoucher: "Receipt",
        paymentVoucherHelper: "Attach the payment receipt, if applicable.",
        voucherRequired: "A receipt is required for this account.",
        cashPaymentTitle: "Cash / petty cash payment",
        cashPaymentDescription: "No bank transfer receipt is required.",
        selectCostCenter: "Select a cost center",
        submitPayment: "Confirm payment",
        submittingPayment: "Registering...",
        successPaid: "Payment registered successfully!",
        noPaymentAccounts:
          "No active accounts are available in the same currency.",
        errPaymentAmount:
          "Enter an amount greater than zero and no more than the selected pending total.",
        errAccountRequired: "Select an availability account.",
        errCostCenterRequired: "Select a cost center.",
        errPaymentGeneric: "Could not register the payment. Please try again.",
      },
    },
    recurringPayments: {
      eyebrow: "Treasury & Accounting",
      title: "Recurring payments",
      subtitle: "Monthly fixed and variable commitments configured once",
      newPayment: "New recurring payment",
      summaryTotal: "Recurrences",
      summaryActive: "Active",
      summaryInactive: "Inactive",
      summaryFixedMonthly: "Active fixed / month",
      searchPlaceholder: "Search by name...",
      allStatuses: "All statuses",
      allTypes: "All types",
      clearFilters: "Clear filters",
      statusActive: "Active",
      statusInactive: "Inactive",
      typeFixed: "Fixed",
      typeVariable: "Variable",
      variableAmount: "Variable amount",
      colName: "Name / Concept / Cost center",
      dueDay: "Due date",
      dayPrefix: "Day",
      edit: "Edit",
      activate: "Activate",
      deactivate: "Deactivate",
      copyPix: "Copy Pix key",
      emptyTitle: "No recurring payments",
      emptyDescription:
        "Configure the first monthly commitment so you do not recreate it every month.",
      emptyCta: "Create the first recurring payment",
      noResultsTitle: "No results",
      noResultsDescription:
        "Adjust the search or filters to find the recurrence.",
      errorTitle: "Could not load recurring payments",
      errorDescription: "Check your connection and try again.",
      retry: "Try again",
      typeLabel: "Type",
      statusLabel: "Status",
      tabMonth: "Month",
      tabConfiguration: "Configuration",
      monthEyebrow: "Treasury & Accounting",
      monthTitle: "Payments this month",
      monthSubtitle:
        "Commitments for the competence, with Pix, boleto or manual registration.",
      monthRefresh: "Refresh",
      monthPrev: "Previous month",
      monthNext: "Next month",
      monthCompetenceLabel: "Competence",
      monthPending: "Pending",
      monthPaid: "Paid",
      monthFixedPending: "Pending fixed",
      monthVariablePending: "Pending variable",
      monthEmptyTitle: "No commitments this month",
      monthEmptyDescription:
        "Configure a recurring payment to see it in this competence.",
      monthEmptyCta: "Go to configuration",
      monthNoAsaasTitle: "Asaas account not connected",
      monthNoAsaasDescription:
        "Commitments are shown. Register the payment manually with date, account and voucher; if there is no availability account, create one in Settings.",
      monthNoAsaasBadge: "No Asaas",
      monthNoAccountBadge: "No account",
      monthErrorTitle: "Could not load the month",
      monthErrorDescription: "Check your connection and try again.",
      monthRetry: "Try again",
      monthStatusPending: "Pending",
      monthStatusUpcoming: "Upcoming",
      monthStatusProcessing: "Processing",
      monthStatusBlocked: "Blocked",
      monthStatusFailed: "Failed",
      monthStatusPaid: "Paid",
      monthStatusInactive: "Inactive",
      monthStatusUnknown: "Unknown state",
      monthPayAction: "Pay",
      monthRetryAction: "Try again",
      monthRefreshStatusAction: "Refresh status",
      monthDetailsAction: "Details",
      monthDetailPeriod: "Competence",
      monthDetailMethod: "Method",
      monthDetailAccount: "Account",
      monthDetailCommitment: "Commitment",
      monthDetailPaymentDate: "Payment date",
      monthDetailSettlement: "Settlement",
      monthDetailProcessing:
        "The bank is still processing. You can refresh the status; do not start another payment.",
      monthDetailBlocked:
        "The bank is still resolving the operation. Refresh the status; do not retry.",
      monthDetailFailed:
        "The bank refused the operation. You can retry as a new execution.",
      monthDetailPaidInactive:
        "The competence was paid; the recurrence is inactive and will not generate new months.",
      monthDetailNoAmount: "Variable amount",
      monthSettlementReconciled: "Settled by bank",
      monthSettlementManual: "Manual record",
      monthSettlementUnknown: "Unrecognized settlement",
      monthMethodPix: "Pix",
      monthMethodPixQr: "QR Code Pix",
      monthMethodBill: "Boleto",
      monthMethodManual: "Manual",
      monthToastRefreshed: "Status updated.",
      monthToastError: "Could not update the status.",
      toastCreated: "Recurring payment created successfully.",
      toastUpdated: "Recurring payment updated successfully.",
      toastActivated: "Recurring payment activated.",
      toastDeactivated: "Recurring payment deactivated.",
      toastPixCopied: "Pix key copied.",
      toastPixCopyError: "Could not copy the Pix key.",
      toastUpdateError: "Could not update the recurring payment. Try again.",
      paginationItems: "records",
      paginationPage: "Page",
      paginationPerPage: "Rows per page:",
      pixKeyTypes: {
        CPF: "CPF",
        CNPJ: "CNPJ",
        EMAIL: "Email",
        PHONE: "Phone",
        EVP: "Random key",
      },
      form: {
        formCreateTitle: "New recurring payment",
        formEditTitle: "Edit recurring payment",
        formSubtitle:
          "The commitment is configured once; the payment is recorded every month.",
        sectionBasic: "1 · Basic information",
        sectionRecurrence: "2 · Recurrence settings",
        sectionPix: "3 · Reusable Pix",
        optional: "Optional",
        nameLabel: "Name",
        namePlaceholder: "e.g. Temple rent",
        conceptLabel: "Financial concept",
        conceptPlaceholder: "Select an expense concept...",
        costCenterLabel: "Cost center",
        costCenterPlaceholder: "Select the cost center...",
        amountLabel: "Monthly amount",
        dayOfMonthLabel: "Due day",
        dayOfMonthPlaceholder: "Select the day",
        statusActiveDescription: "Enters every month as a payment to make.",
        statusInactiveDescription:
          "Pauses the recurrence and it stops entering future months.",
        createStatusNote:
          "The recurrence is created active. To pause it later, use Deactivate in the list.",
        pixEnableLabel: "Set a Pix destination",
        pixEnableDescription:
          "The destination is stored for reuse when executing the payment.",
        pixKeyTypeLabel: "Key type",
        pixKeyTypePlaceholder: "Select the type",
        pixKeyLabel: "Pix key",
        pixKeyPlaceholder: "Enter the Pix key",
        pixHint:
          "The Pix destination is optional and does not define the payment method.",
        submitCreate: "Create recurring payment",
        submitEdit: "Save changes",
        submitting: "Saving...",
        validationName: "Enter the recurrence name.",
        validationConcept: "Select the financial concept.",
        validationCostCenter: "Select the cost center.",
        validationAmount: "Enter an amount greater than zero.",
        validationDay: "Select the due day.",
        validationPixType: "Select the Pix key type.",
        validationPixKey: "Enter the Pix key.",
        errorConceptInvalid:
          "The concept must be an active expense of the church.",
        errorCostCenterInvalid:
          "The cost center does not belong to the church.",
        errorInProgress:
          "This recurrence has a payment in progress and cannot be changed now.",
        errorPayloadInvalid: "Review the entered data and try again.",
        errorForbidden: "You do not have permission for this operation.",
        errorGeneric: "Could not save the recurring payment. Try again.",
      },
      execution: {
        accountTitle: "Choose the account",
        accountSubtitle:
          "The debit comes from the selected Asaas account. If there is more than one, choose which to use.",
        accountLabel: "Availability account",
        accountPlaceholder: "Select the account",
        continueAction: "Continue",
        backAction: "Back",
        accountRequired: "Select the availability account.",
        methodTitle: "How do you want to pay?",
        methodSubtitle:
          "The method applies only to this competence; the recurrence does not change.",
        methodPixConfiguredDescription:
          "Use the Pix key configured for this recurrence.",
        methodPixQrDescription:
          "Scan the QR Code or paste the Pix copy-and-paste code.",
        methodBillDescription: "Scan the barcode or enter the boleto line.",
        pixQrScreenTitle: "QR Code Pix",
        pixEntryHeading: "How do you want to provide the Pix?",
        pixScanTitle: "Scan QR Code",
        pixScanDescription: "Use the camera to read the Pix code.",
        pixPasteCardTitle: "Pix copy and paste",
        pixPasteCardDescription:
          "Paste the Pix code received from the beneficiary.",
        billEntryHeading: "How do you want to provide the boleto?",
        billScanTitle: "Scan barcode",
        billScanDescription: "Use the camera to read the boleto code.",
        billLineCardTitle: "Enter boleto line",
        billLineCardDescription: "Type or paste the boleto line.",
        methodLabel: "Method",
        methodPixConfigured: "Configured Pix",
        methodPixQr: "QR Code Pix",
        methodBill: "Boleto",
        amountFromConfig: "Amount defined in the configuration",
        pixConfiguredNote: "Configured Pix key",
        pixEntryTitle: "QR Code Pix",
        pixEntrySubtitle: "Choose how to provide the Pix code.",
        pixEntryHelp:
          "You can scan the QR Code with the camera or paste the Pix copy-and-paste code.",
        pixCameraAction: "Scan with camera",
        pixPasteAction: "Paste Pix code",
        pixPasteTitle: "Paste Pix code",
        pixPayloadLabel: "Pix copy-and-paste code",
        pixPayloadPlaceholder: "Paste the Pix copy-and-paste code...",
        pixPayloadRequired: "Enter the Pix copy-and-paste code.",
        pixDecodeAction: "Check Pix code",
        pixDecodeInvalid: "Could not check this Pix code.",
        pixDecodeUnavailable: "Could not check the Pix code now. Try again.",
        pixDecodeGeneric: "Could not read the Pix code.",
        pixConfirmTitle: "Confirm Pix payment",
        pixDestinationLabel: "Pix destination",
        pixSendNote:
          "After confirming, the payment will be sent to bank processing.",
        pixConfirmAction: "Confirm Pix",
        billEntryTitle: "Provide boleto",
        billEntrySubtitle:
          "Choose how to provide the boleto for this competence.",
        billEntryHelp:
          "Scan the barcode with the camera or type the boleto line. We will check the boleto before paying.",
        billCameraAction: "Scan with camera",
        billTypeAction: "Enter boleto line",
        billLineLabel: "Boleto line or barcode",
        billLinePlaceholder: "Type or paste the boleto line...",
        billLineRequired: "Enter the boleto line.",
        billPasteAction: "Paste line",
        billSimulateAction: "Check boleto",
        billInvalid: "Could not check this boleto.",
        billUnavailable: "Could not check the boleto now. Try again.",
        billGeneric: "Could not check the boleto.",
        billReviewTitle: "Review boleto",
        billReviewSubtitle: "Review the boleto data before paying.",
        billBeneficiary: "Beneficiary",
        billDocument: "Document",
        billValue: "Boleto amount",
        billOriginalValue: "Original amount",
        billDueDate: "Due date",
        billBank: "Bank",
        billFee: "Fee",
        billDiscount: "Discount",
        billInterest: "Interest",
        billFine: "Fine",
        billMinDate: "Minimum date",
        billValueChange: "Allows amount change",
        billYes: "Yes",
        billNo: "No",
        billConfiguredValue: "Configured amount",
        billDifference:
          "The boleto amount differs from the configured amount. The bank charges the boleto amount.",
        billPayAction: "Pay boleto",
        cameraTitle: "Scan with camera",
        cameraInstruction: "Frame the code inside the indicated area.",
        cameraUnsupported:
          "Your browser cannot use the camera. Use the copy-and-paste code or type the line.",
        cameraPermission:
          "Could not access the camera. Use the copy-and-paste code or type the line.",
        cameraFallback:
          "Could not start the camera. Use the copy-and-paste code or type the line.",
        cameraStarting: "Opening the camera...",
        cameraUnavailableTitle: "Camera unavailable",
        resultSentTitle: "Payment sent",
        resultSentDescription:
          "The payment was sent to the bank and we are waiting for confirmation.",
        resultSentNote:
          "While the bank processes, you can refresh the status. Do not start another payment.",
        resultPaidTitle: "Payment confirmed",
        resultPaidDescription:
          "The bank confirmed the payment for this competence.",
        resultAlreadyPaidTitle: "Competence already paid",
        resultAlreadyPaidDescription:
          "This competence already had a payment; nothing was charged again.",
        resultBlockedTitle: "Payment blocked",
        resultBlockedDescription:
          "The bank is still processing or waiting for resolution. Do not retry.",
        resultFailedTitle: "Payment not completed",
        resultFailedDescription:
          "The bank refused the operation. You can retry as a new execution.",
        resultUnknownTitle: "Unknown state",
        resultUnknownDescription:
          "Could not interpret the state returned by the bank. Check the competence details.",
        resultRefreshAction: "Refresh status",
        resultRetryAction: "Try again",
        errorBankUnavailable:
          "The church has no active Asaas account to pay from.",
        errorAccountUnavailable:
          "The selected availability account is not available for this church.",
        errorPayload: "Review the payment data and try again.",
        errorClosedMonth:
          "The financial month is closed and does not allow payments.",
        errorGeneric: "Could not execute the payment. Try again.",
        fieldCompetence: "Competence",
        fieldAmount: "Amount",
        fieldMethod: "Method",
        fieldAccount: "Account",
        fieldStatus: "Status",
        clipboardError: "Could not access the clipboard.",
      },
      manual: {
        action: "Register payment",
        title: "Register payment",
        accountStepTitle: "Which account will be used for the payment?",
        accountStepInstruction:
          "Choose the availability account that will be used to pay this recurrence.",
        continueAction: "Continue",
        backAction: "Back",
        accountTypeBank: "Bank",
        accountTypeWallet: "Digital wallet",
        accountTypeCash: "Cash",
        accountTypeOther: "Availability account",
        asaasAccountType: "Account connected to Gloria",
        noAccountsTitle: "No availability accounts",
        asaasSection: "Pay with Asaas",
        manualSection: "Register manual payment",
        paymentDetails: "Payment details",
        subtitle:
          "Record a payment that already happened outside the bank. Gloria does not execute anything; it keeps the history with a voucher.",
        fixedAmountNote: "Amount defined in the recurrence configuration",
        paymentDateLabel: "Payment date",
        accountLabel: "Account used",
        accountPlaceholder: "Select the account",
        accountHint:
          "Choose the account the money came from. Cash does not require a voucher; bank and wallet do.",
        voucherLabel: "Voucher",
        voucherHint: "Attach the payment voucher (PDF or image).",
        noMethodNote:
          "The external method is not recorded: the voucher is the proof of payment.",
        submit: "Register payment",
        submitting: "Registering...",
        success: "Payment registered successfully.",
        processing: "Registration sent. Waiting for settlement...",
        processingShort: "Processing...",
        alreadyRegistered: "This payment was already registered.",
        noAccountsDescription:
          "There is no manual availability account. Create one in Settings to register the payment.",
        validationDate: "Enter the payment date.",
        validationAccount: "Select the account used.",
        validationVoucher: "Attach the payment voucher.",
        errorVoucher: "The voucher is required for this account.",
        errorAccount: "The selected account is not available for this church.",
        errorBankNotManual:
          "The bank account connected to Asaas cannot be used for manual registration.",
        errorAmount: "Review the payment amount.",
        errorInProgress: "This recurrence has a payment in progress.",
        errorGeneric: "Could not register the payment. Try again.",
        errorForbidden: "You do not have permission to register this payment.",
        cancelRecordAction: "Cancel record",
        cancelRecordTitle: "Cancel manual record",
        cancelRecordDescription:
          "The record will be voided and the competence will return to pending.",
        cancelRecordConfirm: "Cancel record",
        cancelRecordCancel: "Keep record",
        cancelRecordSuccess: "Manual record canceled.",
        cancelRecordError: "Could not cancel the record. Try again.",
      },
    },
  },
};

export function normalizeLang(rawLang?: string): SupportedLang {
  if (!rawLang) return "pt-BR";
  const lower = rawLang.toLowerCase();
  if (lower.startsWith("pt") || lower === "br") return "pt-BR";
  if (lower.startsWith("en")) return "en";
  return "es";
}
