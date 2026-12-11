import type { SupportedLang } from './translations';

export interface AsaasIntegrationCopy {
  settingsTab: string;
  banksTitle: string;
  recommended: string;
  heroTitle: string;
  heroDescription: string;
  benefitPixTitle: string;
  benefitPixDescription: string;
  benefitBalanceTitle: string;
  benefitBalanceDescription: string;
  benefitMovementsTitle: string;
  benefitMovementsDescription: string;
  benefitWebhooksTitle: string;
  benefitWebhooksDescription: string;
  ctaConnect: string;
  ctaConnected: string;
  ctaHow: string;
  securityNote: string;
  howTitle: string;
  howSubtitle: string;
  step1Title: string;
  step1Description: string;
  step2Title: string;
  step2Description: string;
  step3Title: string;
  step3Description: string;
  whatTitle: string;
  what1Title: string;
  what1Description: string;
  what2Title: string;
  what2Description: string;
  what3Title: string;
  what3Description: string;
  what4Title: string;
  what4Description: string;
  what5Title: string;
  what5Description: string;
  secureTitle: string;
  secureDescription: string;
  close: string;
  connectMyAccount: string;
  breadcrumbSettings: string;
  breadcrumbIntegrations: string;
  pageTitle: string;
  pageSubtitle: string;
  brazilOnlyTitle: string;
  brazilOnlyDescription: string;
  stepperInstructions: string;
  stepperApiKey: string;
  stepperConfirmation: string;
  formTitle: string;
  formDescription: string;
  infoLine: string;
  connectionName: string;
  connectionNamePlaceholder: string;
  connectionNameRequired: string;
  connectionNameMin: string;
  apiKey: string;
  apiKeyPlaceholder: string;
  apiKeyRequired: string;
  apiKeyMin: string;
  apiKeyHint: string;
  showKey: string;
  hideKey: string;
  back: string;
  connect: string;
  beforeTitle: string;
  before1: string;
  before2: string;
  before3: string;
  before4: string;
  helpTitle: string;
  helpDescription: string;
  openAsaas: string;
  successTitle: string;
  successDescription: string;
  successConnection: string;
  successBank: string;
  successAgency: string;
  successAccount: string;
  goToBanks: string;
  errorInvalidKey: string;
  errorProvider: string;
  errorValidation: string;
  errorGeneric: string;
}

export const asaasIntegrationCopy: Record<
  SupportedLang,
  AsaasIntegrationCopy
> = {
  'pt-BR': {
    settingsTab: 'Integrações',
    banksTitle: 'Bancos e contas',
    recommended: 'RECOMENDADO',
    heroTitle: 'Conecte sua conta Asaas',
    heroDescription:
      'Centralize suas contas bancárias, automatize recebimentos e tenha controle total do seu fluxo de caixa.',
    benefitPixTitle: 'Recebimentos e cobranças PIX',
    benefitPixDescription:
      'Crie cobranças, gere links e QR Codes PIX automaticamente.',
    benefitBalanceTitle: 'Sincronização de saldo em tempo real',
    benefitBalanceDescription:
      'Acompanhe saldos e extratos sempre atualizados.',
    benefitMovementsTitle: 'Importação automática de movimentações',
    benefitMovementsDescription:
      'Lançamentos conciliados e prontos para análise.',
    benefitWebhooksTitle: 'Webhooks e conciliação inteligente',
    benefitWebhooksDescription:
      'Eventos em tempo real para mais controle e segurança.',
    ctaConnect: 'Conectar Asaas agora',
    ctaConnected: 'Gerenciar integração',
    ctaHow: 'Saiba como funciona',
    securityNote:
      'Integração 100% segura com o Asaas. Seus dados ficam protegidos.',
    howTitle: 'Como funciona a integração com o Asaas',
    howSubtitle:
      'Conecte sua conta e automatize o recebimento e a conciliação das contribuições da sua igreja.',
    step1Title: 'Conecte sua conta Asaas',
    step1Description:
      'Informe sua API Key com segurança no Glória Finance.',
    step2Title: 'Membro contribuiu ou ofertou',
    step2Description:
      'O membro contribuiu ou ofertou via PIX pelos canais da sua igreja (QR Code, PIX Copia e Cola ou link de contribuição).',
    step3Title: 'Conciliação automática',
    step3Description:
      'Assim que o pagamento é confirmado, o Glória Finance identifica e concilia a contribuição automaticamente.',
    whatTitle: 'O que você poderá fazer',
    what1Title: 'Consultar saldo e movimentações',
    what1Description: 'Acompanhe tudo em tempo real.',
    what2Title: 'Criar cobranças PIX',
    what2Description: 'Receba pelos canais da sua igreja.',
    what3Title: 'Identificar pagamentos recebidos',
    what3Description: 'O sistema identifica a origem do pagamento.',
    what4Title: 'Conciliar recebimentos',
    what4Description: 'Conciliação automática com precisão.',
    what5Title: 'Receber eventos via webhook',
    what5Description: 'Integração segura e automática.',
    secureTitle: 'Sua conta continua sendo do Asaas.',
    secureDescription:
      'A integração executa e sincroniza apenas operações autorizadas, com segurança.',
    close: 'Fechar',
    connectMyAccount: 'Conectar minha conta Asaas',
    breadcrumbSettings: 'Configuração financeira',
    breadcrumbIntegrations: 'Contas do Tesouro',
    pageTitle: 'Conectar conta Asaas',
    pageSubtitle:
      'Conecte sua conta e automatize o recebimento e a conciliação das contribuições da sua igreja.',
    brazilOnlyTitle: 'Integração disponível apenas para igrejas do Brasil',
    brazilOnlyDescription:
      'A conexão com o Asaas está disponível apenas para igrejas brasileiras. Fale com o administrador da sua igreja se precisar de ajuda.',
    stepperInstructions: 'Instruções',
    stepperApiKey: 'API Key',
    stepperConfirmation: 'Confirmação',
    formTitle: 'Informe sua API Key do Asaas',
    formDescription:
      'Copie sua chave de API no Asaas e cole no campo abaixo para estabelecer a integração com segurança.',
    infoLine: 'No Asaas, acesse Integrações > Chaves de API.',
    connectionName: 'Nome da conexão',
    connectionNamePlaceholder: 'Ex.: Conta principal',
    connectionNameRequired: 'Informe um nome para a conexão.',
    connectionNameMin: 'O nome deve ter pelo menos 4 caracteres.',
    apiKey: 'API Key',
    apiKeyPlaceholder: 'Cole sua API Key',
    apiKeyRequired: 'Informe sua API Key.',
    apiKeyMin: 'A API Key deve ter pelo menos 6 caracteres.',
    apiKeyHint:
      'Sua chave é enviada apenas para autenticar a integração e não fica armazenada no navegador.',
    showKey: 'Mostrar API Key',
    hideKey: 'Ocultar API Key',
    back: 'Voltar',
    connect: 'Conectar agora',
    beforeTitle: 'Antes de conectar',
    before1: 'Verifique se a chave está habilitada',
    before2: 'Confirme as permissões da sua chave',
    before3: 'Não compartilhe sua chave com terceiros',
    before4: 'Você poderá revogar a chave no Asaas depois',
    helpTitle: 'Precisa de ajuda?',
    helpDescription:
      'Em caso de dúvidas sobre sua API Key ou integração com o Asaas, acesse a Central de Ajuda do Asaas.',
    openAsaas: 'Abrir Asaas',
    successTitle: 'Conta Asaas conectada',
    successDescription:
      'A integração foi configurada. Os recebimentos PIX já podem ser conciliados automaticamente.',
    successConnection: 'Conexão',
    successBank: 'Banco',
    successAgency: 'Agência',
    successAccount: 'Conta',
    goToBanks: 'Ir para Contas do Tesouro',
    errorInvalidKey:
      'API Key inválida ou sem permissões. Verifique a chave no Asaas.',
    errorProvider:
      'Não foi possível conectar com o Asaas. Tente novamente em alguns minutos.',
    errorValidation: 'Revise os dados da conexão e tente novamente.',
    errorGeneric: 'Não foi possível conectar a conta Asaas.',
  },
  es: {
    settingsTab: 'Integraciones',
    banksTitle: 'Bancos y cuentas',
    recommended: 'RECOMENDADO',
    heroTitle: 'Conecta tu cuenta Asaas',
    heroDescription:
      'Centraliza tus cuentas bancarias, automatiza cobros y controla todo tu flujo de caja.',
    benefitPixTitle: 'Cobros y recaudaciones PIX',
    benefitPixDescription:
      'Crea cobros, genera enlaces y códigos QR PIX automáticamente.',
    benefitBalanceTitle: 'Sincronización de saldo en tiempo real',
    benefitBalanceDescription:
      'Consulta saldos y extractos siempre actualizados.',
    benefitMovementsTitle: 'Importación automática de movimientos',
    benefitMovementsDescription:
      'Registros conciliados y listos para analizar.',
    benefitWebhooksTitle: 'Webhooks y conciliación inteligente',
    benefitWebhooksDescription:
      'Eventos en tiempo real para mayor control y seguridad.',
    ctaConnect: 'Conectar Asaas ahora',
    ctaConnected: 'Gestionar integración',
    ctaHow: 'Saber cómo funciona',
    securityNote:
      'Integración 100% segura con Asaas. Tus datos están protegidos.',
    howTitle: 'Cómo funciona la integración con Asaas',
    howSubtitle:
      'Conecta tu cuenta y automatiza el cobro y la conciliación de las contribuciones de tu iglesia.',
    step1Title: 'Conecta tu cuenta Asaas',
    step1Description:
      'Ingresa tu API Key de forma segura en Gloria Finance.',
    step2Title: 'El miembro contribuyó u ofrendó',
    step2Description:
      'El miembro contribuyó u ofrendó por PIX en los canales de tu iglesia (QR, PIX Copia y Pega o enlace de contribución).',
    step3Title: 'Conciliación automática',
    step3Description:
      'Cuando se confirma el pago, Gloria Finance identifica y concilia la contribución automáticamente.',
    whatTitle: 'Lo que podrás hacer',
    what1Title: 'Consultar saldo y movimientos',
    what1Description: 'Sigue todo en tiempo real.',
    what2Title: 'Crear cobros PIX',
    what2Description: 'Recibe por los canales de tu iglesia.',
    what3Title: 'Identificar pagos recibidos',
    what3Description: 'El sistema identifica el origen del pago.',
    what4Title: 'Conciliar recaudaciones',
    what4Description: 'Conciliación automática y precisa.',
    what5Title: 'Recibir eventos por webhook',
    what5Description: 'Integración segura y automática.',
    secureTitle: 'Tu cuenta sigue siendo de Asaas.',
    secureDescription:
      'La integración ejecuta y sincroniza solo operaciones autorizadas, con seguridad.',
    close: 'Cerrar',
    connectMyAccount: 'Conectar mi cuenta Asaas',
    breadcrumbSettings: 'Configuración financiera',
    breadcrumbIntegrations: 'Cuentas de Tesorería',
    pageTitle: 'Conectar cuenta Asaas',
    pageSubtitle:
      'Conecta tu cuenta y automatiza el cobro y la conciliación de las contribuciones de tu iglesia.',
    brazilOnlyTitle: 'Integración disponible solo para iglesias de Brasil',
    brazilOnlyDescription:
      'La conexión con Asaas está disponible solo para iglesias brasileñas. Habla con el administrador de tu iglesia si necesitas ayuda.',
    stepperInstructions: 'Instrucciones',
    stepperApiKey: 'API Key',
    stepperConfirmation: 'Confirmación',
    formTitle: 'Ingresa tu API Key de Asaas',
    formDescription:
      'Copia tu clave de API en Asaas y pégala en el campo para establecer la integración de forma segura.',
    infoLine: 'En Asaas, ve a Integraciones > Claves de API.',
    connectionName: 'Nombre de la conexión',
    connectionNamePlaceholder: 'Ej.: Cuenta principal',
    connectionNameRequired: 'Ingresa un nombre para la conexión.',
    connectionNameMin: 'El nombre debe tener al menos 4 caracteres.',
    apiKey: 'API Key',
    apiKeyPlaceholder: 'Pega tu API Key',
    apiKeyRequired: 'Ingresa tu API Key.',
    apiKeyMin: 'La API Key debe tener al menos 6 caracteres.',
    apiKeyHint:
      'La clave solo se envía para autenticar la integración y no se guarda en el navegador.',
    showKey: 'Mostrar API Key',
    hideKey: 'Ocultar API Key',
    back: 'Volver',
    connect: 'Conectar ahora',
    beforeTitle: 'Antes de conectar',
    before1: 'Verifica que la clave esté habilitada',
    before2: 'Confirma los permisos de tu clave',
    before3: 'No compartas tu clave con terceros',
    before4: 'Podrás revocar la clave en Asaas después',
    helpTitle: '¿Necesitas ayuda?',
    helpDescription:
      'Si tienes dudas sobre tu API Key o la integración con Asaas, visita el Centro de Ayuda de Asaas.',
    openAsaas: 'Abrir Asaas',
    successTitle: 'Cuenta Asaas conectada',
    successDescription:
      'La integración quedó configurada. Los cobros PIX ya pueden conciliarse automáticamente.',
    successConnection: 'Conexión',
    successBank: 'Banco',
    successAgency: 'Agencia',
    successAccount: 'Cuenta',
    goToBanks: 'Ir a Cuentas de Tesorería',
    errorInvalidKey:
      'API Key inválida o sin permisos. Verifica la clave en Asaas.',
    errorProvider:
      'No pudimos conectar con Asaas. Inténtalo de nuevo en unos minutos.',
    errorValidation: 'Revisa los datos de la conexión e inténtalo de nuevo.',
    errorGeneric: 'No se pudo conectar la cuenta Asaas.',
  },
  en: {
    settingsTab: 'Integrations',
    banksTitle: 'Banks and accounts',
    recommended: 'RECOMMENDED',
    heroTitle: 'Connect your Asaas account',
    heroDescription:
      'Centralize your bank accounts, automate collections and stay in control of your cash flow.',
    benefitPixTitle: 'PIX collections and charges',
    benefitPixDescription:
      'Create charges and generate PIX links and QR codes automatically.',
    benefitBalanceTitle: 'Real-time balance sync',
    benefitBalanceDescription: 'Keep balances and statements up to date.',
    benefitMovementsTitle: 'Automatic movement import',
    benefitMovementsDescription:
      'Transactions reconciled and ready for analysis.',
    benefitWebhooksTitle: 'Webhooks and smart reconciliation',
    benefitWebhooksDescription:
      'Real-time events for more control and security.',
    ctaConnect: 'Connect Asaas now',
    ctaConnected: 'Manage integration',
    ctaHow: 'See how it works',
    securityNote:
      '100% secure integration with Asaas. Your data stays protected.',
    howTitle: 'How the Asaas integration works',
    howSubtitle:
      'Connect your account and automate collection and reconciliation of your church contributions.',
    step1Title: 'Connect your Asaas account',
    step1Description: 'Enter your API Key securely in Gloria Finance.',
    step2Title: 'A member gave or contributed',
    step2Description:
      'The member contributed via PIX through your church channels (QR code, PIX copy and paste, or contribution link).',
    step3Title: 'Automatic reconciliation',
    step3Description:
      'Once the payment is confirmed, Gloria Finance identifies and reconciles the contribution automatically.',
    whatTitle: 'What you will be able to do',
    what1Title: 'Check balance and movements',
    what1Description: 'Track everything in real time.',
    what2Title: 'Create PIX charges',
    what2Description: 'Receive through your church channels.',
    what3Title: 'Identify received payments',
    what3Description: 'The system identifies the payment source.',
    what4Title: 'Reconcile collections',
    what4Description: 'Accurate automatic reconciliation.',
    what5Title: 'Receive webhook events',
    what5Description: 'Secure, automatic integration.',
    secureTitle: 'Your account still belongs to Asaas.',
    secureDescription:
      'The integration runs and syncs only authorized operations, securely.',
    close: 'Close',
    connectMyAccount: 'Connect my Asaas account',
    breadcrumbSettings: 'Financial settings',
    breadcrumbIntegrations: 'Treasury Accounts',
    pageTitle: 'Connect Asaas account',
    pageSubtitle:
      'Connect your account and automate collection and reconciliation of your church contributions.',
    brazilOnlyTitle: 'Integration available only for churches in Brazil',
    brazilOnlyDescription:
      'The Asaas connection is available only for Brazilian churches. Contact your church administrator if you need help.',
    stepperInstructions: 'Instructions',
    stepperApiKey: 'API Key',
    stepperConfirmation: 'Confirmation',
    formTitle: 'Enter your Asaas API Key',
    formDescription:
      'Copy your API key in Asaas and paste it below to establish the integration securely.',
    infoLine: 'In Asaas, go to Integrations > API keys.',
    connectionName: 'Connection name',
    connectionNamePlaceholder: 'e.g. Main account',
    connectionNameRequired: 'Enter a name for the connection.',
    connectionNameMin: 'The name must have at least 4 characters.',
    apiKey: 'API Key',
    apiKeyPlaceholder: 'Paste your API Key',
    apiKeyRequired: 'Enter your API Key.',
    apiKeyMin: 'The API Key must have at least 6 characters.',
    apiKeyHint:
      'The key is only sent to authenticate the integration and is not stored in the browser.',
    showKey: 'Show API Key',
    hideKey: 'Hide API Key',
    back: 'Back',
    connect: 'Connect now',
    beforeTitle: 'Before connecting',
    before1: 'Make sure the key is enabled',
    before2: 'Confirm your key permissions',
    before3: 'Do not share your key with third parties',
    before4: 'You can revoke the key in Asaas later',
    helpTitle: 'Need help?',
    helpDescription:
      'If you have questions about your API Key or the Asaas integration, visit the Asaas Help Center.',
    openAsaas: 'Open Asaas',
    successTitle: 'Asaas account connected',
    successDescription:
      'The integration is ready. PIX collections can now be reconciled automatically.',
    successConnection: 'Connection',
    successBank: 'Bank',
    successAgency: 'Agency',
    successAccount: 'Account',
    goToBanks: 'Go to Treasury Accounts',
    errorInvalidKey:
      'Invalid API Key or missing permissions. Check the key in Asaas.',
    errorProvider:
      'We could not connect to Asaas. Please try again in a few minutes.',
    errorValidation: 'Review the connection details and try again.',
    errorGeneric: 'Could not connect the Asaas account.',
  },
};
