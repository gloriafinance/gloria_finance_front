/** Common Brazilian banks (COMPE codes) for the manual bank selector. */
export interface BrazilianBank {
  code: string;
  name: string;
  logoUrl?: string;
}

export const BRAZILIAN_BANKS: BrazilianBank[] = [
  { code: '001', name: 'Banco do Brasil' },
  { code: '003', name: 'Banco da Amazônia' },
  { code: '004', name: 'Banco do Nordeste' },
  { code: '010', name: 'Banco Votorantim' },
  { code: '021', name: 'Banestes' },
  { code: '033', name: 'Banco Santander' },
  { code: '037', name: 'Banpará' },
  { code: '041', name: 'Banrisul' },
  { code: '047', name: 'Banese' },
  { code: '070', name: 'Banco BRB' },
  { code: '077', name: 'Banco Inter' },
  { code: '085', name: 'Cecred' },
  { code: '104', name: 'Caixa Econômica Federal' },
  { code: '121', name: 'Banco Agibank' },
  { code: '133', name: 'Cresol' },
  { code: '136', name: 'Unicred' },
  { code: '197', name: 'Stone' },
  { code: '208', name: 'Banco BTG Pactual' },
  { code: '212', name: 'Banco Original' },
  { code: '218', name: 'Banco BS2' },
  { code: '237', name: 'Banco Bradesco' },
  { code: '246', name: 'Banco ABC Brasil' },
  { code: '260', name: 'Nu Pagamentos (Nubank)' },
  { code: '290', name: 'PagSeguro' },
  { code: '323', name: 'Mercado Pago' },
  { code: '336', name: 'Banco C6' },
  { code: '341', name: 'Itaú Unibanco' },
  { code: '380', name: 'PicPay' },
  { code: '389', name: 'Banco Mercantil do Brasil' },
  { code: '399', name: 'Banco HSBC' },
  { code: '413', name: 'Banco BV' },
  { code: '422', name: 'Banco Safra' },
  { code: '461', name: 'Asaas' },
  { code: '477', name: 'Citibank' },
  { code: '623', name: 'Banco Pan' },
  { code: '637', name: 'Banco Sofisa' },
  { code: '655', name: 'Banco Votorantim' },
  { code: '707', name: 'Banco Daycoval' },
  { code: '748', name: 'Sicredi' },
  { code: '756', name: 'Sicoob' },
];
