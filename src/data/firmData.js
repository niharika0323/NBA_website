export const FIRM_INFO = {
  name: 'The G.R. Law Office',
  tagline: 'Legal Consultants',
  phoneDisplay: '+91 96675 53608',
  phoneHref: 'tel:+919667553608',
  email: 'advrcare1@gmail.com',
  hours: 'Monday – Saturday · 10:00 AM – 7:00 PM IST',
  offices: {
    primary: {
      eyebrow: 'Ghaziabad (NCR) Headquarters',
      title: 'Pacific Business Park',
      lines: ['B-139, Pacific Business Park,', 'Sahibabad, Ghaziabad,', 'Uttar Pradesh – 201010'],
      note: 'Ideal for client conferences, corporate briefings, document review, and pre-litigation consultations.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=B-139+Pacific+Business+Park+Sahibabad+Ghaziabad+201010',
      footerLine: 'B-139, Pacific Business Park, Sahibabad, Ghaziabad, U.P. – 201010',
    },
    chamber: {
      eyebrow: 'Delhi District Court Chamber',
      title: 'Karkardooma Courts',
      lines: ['E-203, Lawyers Chambers,', 'Karkardooma Court Complex,', 'Delhi – 110032'],
      note: 'Court-day appearances, urgent bail filings, case-file inspections, and brief conferences by prior appointment.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Karkardooma+Court+Complex+Delhi+110032',
      footerLine: 'E-203, Lawyers Chambers, Karkardooma Court, Delhi – 110032',
    },
  },
};

export const PRACTICE_CATEGORIES = [
  'All',
  'Litigation & Criminal',
  'Corporate & Commercial',
  'Property & Family',
];

export const PRACTICE_AREAS = [
  {
    num: '01',
    category: 'Litigation & Criminal',
    title: 'Criminal Defence & Bail',
    summary:
      'Regular and anticipatory bail, trials, criminal revisions, protest petitions, BNSS miscellaneous applications, and High Court quashing petitions.',
    statutes: ['BNS, 2023', 'BNSS, 2023', 'BSA, 2023', 'IPC / CrPC (Pending Matters)'],
    scope: [
      'Anticipatory & regular bail before Sessions Courts and High Courts',
      'Quashing petitions under Section 528 BNSS / Section 482 CrPC',
      'Criminal revisions, appeals, protest petitions & trial defence',
    ],
  },
  {
    num: '02',
    category: 'Corporate & Commercial',
    title: 'Commercial Recovery & Sec. 138 NI Act',
    summary:
      'Cheque dishonour prosecutions and defence under Section 138 N.I. Act, summary suits, and B2B contractual debt recovery.',
    statutes: ['Negotiable Instruments Act, 1881', 'CPC Order XXXVII', 'Commercial Courts Act'],
    scope: [
      'Statutory demand notices and Sec. 138 complaint filing/defence',
      'Summary recovery suits for unpaid invoices and loans',
      'Execution proceedings and attachment orders',
    ],
  },
  {
    num: '03',
    category: 'Corporate & Commercial',
    title: 'Insolvency & Bankruptcy (IBC / NCLT)',
    summary:
      'Corporate insolvency resolution (CIRP), creditor/corporate debtor representation, and company law disputes before NCLT.',
    statutes: ['IBC, 2016', 'Companies Act, 2013', 'NCLT Rules'],
    scope: [
      'Section 7 & Section 9 applications and Section 8 demand notices',
      'Defence of Corporate Debtors and resolution plan advisory',
      'Oppression & mismanagement petitions (Sections 241–242)',
    ],
  },
  {
    num: '04',
    category: 'Property & Family',
    title: 'Civil & Property Litigation',
    summary:
      'Title and possession suits, injunctions, partition, specific performance, landlord-tenant disputes, and execution proceedings.',
    statutes: ['Specific Relief Act, 1963', 'Transfer of Property Act', 'CPC, 1908'],
    scope: [
      'Suits for declaration, permanent & mandatory injunction',
      'Partition, specific performance & mesne profits claims',
      'Landlord-tenant eviction and rent recovery litigation',
    ],
  },
  {
    num: '05',
    category: 'Litigation & Criminal',
    title: 'Writ & Constitutional Jurisdiction',
    summary:
      'Writ petitions under Articles 226 & 227, appellate and original side litigation before the High Court of Delhi and Allahabad High Court.',
    statutes: ['Constitution of India (Arts. 226 & 227)', 'High Court Original Side Rules'],
    scope: [
      'Writs against arbitrary administrative or regulatory action',
      'Supervisory petitions under Article 227 challenging trial orders',
      'First appeals, regular second appeals & urgent interim stays',
    ],
  },
  {
    num: '06',
    category: 'Property & Family',
    title: 'Matrimonial & Family Law',
    summary:
      'Divorce, maintenance, domestic violence, child custody, restitution, and mediated family settlements.',
    statutes: ['Hindu Marriage Act, 1955', 'PWDVA, 2005', 'Sec. 144 BNSS / Sec. 125 CrPC'],
    scope: [
      'Mutual consent and contested divorce proceedings',
      'Interim maintenance, alimony, custody & visitation rights',
      'Mediation and comprehensive settlement agreements',
    ],
  },
  {
    num: '07',
    category: 'Litigation & Criminal',
    title: 'Consumer Protection & NCDRC',
    summary:
      'Consumer complaints, appeals, and defence before District, State, and National Consumer Disputes Redressal Commissions (NCDRC).',
    statutes: ['Consumer Protection Act, 2019', 'RERA, 2016'],
    scope: [
      'Real estate delay, insurance, banking & deficiency-in-service claims',
      'First appeals and revision petitions before SCDRC & NCDRC',
      'Defence strategy for corporate service providers',
    ],
  },
  {
    num: '08',
    category: 'Property & Family',
    title: 'Probate, Succession & Wills',
    summary:
      'Drafting of wills, probate petitions, letters of administration, and succession certificates.',
    statutes: ['Indian Succession Act, 1925', 'Hindu Succession Act, 1956'],
    scope: [
      'Drafting and registration advisory for wills and family trusts',
      'Probate petitions and Letters of Administration',
      'Succession certificates for movable and financial assets',
    ],
  },
  {
    num: '09',
    category: 'Corporate & Commercial',
    title: 'Corporate & Regulatory Advisory',
    summary:
      'Contract drafting, vetting, commercial compliance, board governance, and statutory notices.',
    statutes: ['Indian Contract Act, 1872', 'Companies Act, 2013', 'MSMED Act'],
    scope: [
      'Commercial agreements, NDAs, MoUs & vendor contracts',
      'Board governance, statutory compliance & legal risk review',
      'Regulatory show-cause replies and legal demand notices',
    ],
  },
  {
    num: '10',
    category: 'Corporate & Commercial',
    title: 'Arbitration & Dispute Resolution',
    summary:
      'Domestic commercial arbitration, Section 9/11/34 proceedings, and negotiated pre-litigation settlements.',
    statutes: ['Arbitration & Conciliation Act, 1996', 'Mediation Act, 2023'],
    scope: [
      'Section 9 interim relief and Section 11 arbitrator appointments',
      'Conducting domestic arbitral proceedings & witness cross-examination',
      'Section 34 setting-aside petitions and award enforcement',
    ],
  },
  {
    num: '11',
    category: 'Property & Family',
    title: 'Revenue & Land Mutation Matters',
    summary:
      'Agricultural and urban land mutation, revenue court proceedings (including UP Revenue Code matters), and title due diligence.',
    statutes: ['UP Revenue Code, 2006', 'Registration Act, 1908'],
    scope: [
      'Mutation, demarcation & correction of revenue records',
      'Revenue appeals and revisions before Commissioner/Board',
      '30-year chain-of-title verification and due diligence reports',
    ],
  },
  {
    num: '12',
    category: 'Corporate & Commercial',
    title: 'Pre-Litigation & Legal Opinions',
    summary:
      'Formal legal opinions, statutory demand notices, electronic evidence compliance (Section 63(4) BSA), and litigation risk audits.',
    statutes: ['Bharatiya Sakshya Adhiniyam, 2023', 'IT Act, 2000'],
    scope: [
      'Written legal opinions for boards, lenders & promoters',
      'Section 63(4) BSA electronic evidence hash-value checklists',
      'Pre-litigation strategy, settlement negotiation & risk audits',
    ],
  },
];

export const FORUMS = [
  'High Court of Delhi',
  'Allahabad High Court',
  'Karkardooma Courts',
  'Saket Courts',
  'Tis Hazari Courts',
  'Patiala House Courts',
  'Dwarka Courts',
  'Ghaziabad District Courts',
  'Gautam Budh Nagar Courts',
  'Faridabad & Gurugram Courts',
  'NCLT',
  'NCDRC',
];

export const FOUNDERS = [
  {
    initials: 'RRP',
    name: 'Rajeev Ranjan Pandey',
    role: 'Co-Founder & Senior Litigation Counsel',
    bio: 'LL.B. (Banaras Hindu University) · Enrolled with the Bar Council of Delhi (2007). Leads High Court writ and appellate strategy, commercial & IBC litigation, civil property disputes, and criminal defence across Delhi and Uttar Pradesh.',
    tags: ['High Court Writs', 'IBC & Commercial', 'Criminal Defence'],
  },
  {
    initials: 'GC',
    name: 'Geetika Chaurasiya',
    role: 'Co-Founder & Advocate',
    bio: 'Practices across Delhi District Courts (including Saket Courts) and NCR forums, leading matrimonial litigation, consumer disputes, criminal trials, and corporate/contractual advisory.',
    tags: ['Matrimonial & Family', 'Consumer & NCDRC', 'Corporate Advisory'],
  },
];

export const WHY_US = [
  {
    num: '01',
    title: 'Cross-Jurisdictional Reach',
    desc: 'Seamless appearance across Delhi High Court, Allahabad High Court, all Delhi District Courts, and NCR forums.',
  },
  {
    num: '02',
    title: 'Pleading & Procedural Rigour',
    desc: 'Precision-drafted pleadings grounded in updated BNS/BNSS/BSA and commercial statutory frameworks.',
  },
  {
    num: '03',
    title: 'Partner-Led Attention',
    desc: 'Direct involvement of founding advocates from case strategy through final arguments.',
  },
  {
    num: '04',
    title: 'Commercial & Practical Focus',
    desc: 'Advice calibrated to protect business continuity, timelines, and enforceability.',
  },
  {
    num: '05',
    title: 'Comprehensive Forum Coverage',
    desc: 'Single-window counsel spanning trial courts, tribunals (NCLT/NCDRC), and High Courts.',
  },
  {
    num: '06',
    title: 'Transparent Case Management',
    desc: 'Structured milestone updates, verified case-law research, and clear pre-filing checklists.',
  },
];

export const ARTICLES = [
  {
    date: 'Practice Note · Evidence Law',
    title: 'Electronic Evidence Under Section 63(4) of the Bharatiya Sakshya Adhiniyam, 2023',
    excerpt:
      'Practical checklist for hash-value certification, custodian declarations, and admissibility in commercial and criminal trials.',
    paragraphs: [
      'With the Bharatiya Sakshya Adhiniyam, 2023 (BSA) replacing the Indian Evidence Act, 1872, litigants relying on emails, WhatsApp chats, CCTV footage, and server logs must adhere strictly to Section 63(4).',
      'Unlike the erstwhile Section 65B(4) certificate, the BSA introduces a structured two-part Schedule format requiring both the custodian of the device/record and an expert to specify the device details and verify the hash value generated by a recognized algorithm (e.g., SHA-256).',
      'Key Practice Takeaway: Preserve original electronic media early, document chain-of-custody logs, and ensure the Section 63(4) certificate accompanies the electronic record at the stage of filing to avoid evidentiary objections during cross-examination.',
    ],
  },
  {
    date: 'Commercial Recovery · Strategy',
    title: 'Section 138 N.I. Act vs. IBC Demand Notices',
    excerpt:
      'Choosing the right statutory recovery route for unpaid corporate invoices, weighing timelines, defenses, and commercial leverage.',
    paragraphs: [
      'When corporate invoices remain unpaid, creditors frequently debate between initiating criminal prosecution for cheque dishonour under Section 138 of the Negotiable Instruments Act, 1881 and issuing a Section 8 demand notice under the Insolvency and Bankruptcy Code, 2016 (IBC).',
      'IBC is designed for insolvency resolution rather than pure debt collection. If a corporate debtor demonstrates a pre-existing dispute prior to the demand notice, the NCLT will dismiss a Section 9 petition. Conversely, Section 138 carries statutory presumptions in favour of the payee once a cheque is dishonoured and strict notice timelines are met.',
      'Key Practice Takeaway: Audit correspondence for any prior quality/delivery disputes, verify limitation, and evaluate whether simultaneous or sequential proceedings best protect commercial recovery.',
    ],
  },
  {
    date: 'Constitutional Law · High Courts',
    title: 'Writ Jurisdiction Under Articles 226 & 227 in Commercial & Regulatory Disputes',
    excerpt:
      'Maintainability, alternative remedy exceptions, and securing urgent interim relief before High Courts.',
    paragraphs: [
      'High Courts exercising writ jurisdiction under Article 226 possess wide powers to restrain arbitrary state action, while Article 227 confers supervisory jurisdiction over subordinate courts and tribunals.',
      'Although the existence of an alternative statutory remedy generally counsels self-restraint, writ petitions remain maintainable where there is a breach of natural justice, lack of inherent jurisdiction, or infringement of fundamental rights.',
      'Key Practice Takeaway: Plead the specific jurisdictional error clearly, annex complete records, and establish irreparable injury alongside the balance of convenience when seeking urgent interim protection.',
    ],
  },
];
