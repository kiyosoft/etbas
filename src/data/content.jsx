export const mail = (subject) =>
  `mailto:info@etbas.org${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

export const SUMMARY =
  'ETBAS is the business membership association for Ethiopian and Somaliland enterprises. We connect companies, facilitate trade and give the private sector one voice in both markets.'

export const NAV = [
  ['#solutions', 'Solutions'],
  ['#industries', 'Industries'],
  ['#case-studies', 'Case Studies'],
  ['#about', 'Company'],
  ['#investors', 'Investors'],
]

export const INDUSTRIES = [
  { label: 'Logistics', title: 'Logistics and transport', text: 'Freight, corridor services, warehousing and supply chain.' },
  { label: 'Agriculture', title: 'Agriculture and livestock', text: 'Livestock, food supply chains, processing, cold chain and inputs.' },
  { label: 'Construction', title: 'Construction and real estate', text: 'Building materials, contractors, property and infrastructure.' },
  { label: 'Tourism', title: 'Tourism and hospitality', text: 'Business travel, accommodation and destination services.' },
  { label: 'Energy', title: 'Energy and infrastructure', text: 'Power, utilities, transport infrastructure and related services.' },
  { label: 'Technology', title: 'Technology and digital services', text: 'Fintech, ICT, digital platforms and professional services.' },
]

export const PARTNERS = [
  'Ethiopian Chamber of Commerce and Sectoral Associations',
  'Somaliland Ministry of Trade and Tourism',
  'Business and logistics stakeholders',
]

export const FIGURES = [
  { value: 2, label: 'Connected markets', note: 'Ethiopia and Somaliland' },
  { value: 5, label: 'Core services', note: 'From facilitation to advocacy' },
  { value: 6, label: 'Priority sectors', note: 'Selected for regional potential' },
  { value: 3, label: 'Languages', note: 'English, Amharic and Somali' },
]

export const VALUES = [
  'Integrity and transparency',
  'Partnership and mutual benefit',
  'Professionalism and accountability',
  'Practical service to members',
]

export const SERVICES = [
  {
    title: 'Trade facilitation', size: 'card--s', subject: 'Trade facilitation',
    text: 'We identify operational trade barriers and support constructive engagement with the relevant authorities.',
    icon: <path d="M4 10h17M17 5l5 5-5 5M24 19H7M11 14l-5 5 5 5" />,
  },
  {
    title: 'Berbera corridor connectivity', size: 'c4', subject: 'Berbera corridor',
    text: 'Promoting corridor services and dialogue on freight, transit, warehousing and logistics efficiency.',
    icon: <><circle cx="6" cy="21" r="3" /><circle cx="22" cy="7" r="3" /><path d="M9 21h6a4 4 0 0 0 4-4v-3a4 4 0 0 1 3-4" /></>,
  },
  {
    title: 'Market intelligence', size: 'c4', subject: 'Market intelligence',
    text: 'Relevant trade opportunities, sector developments and regulatory information, shared with members.',
    icon: <path d="M4 23h20M7 19v-5M14 19V9M21 19V5" />,
  },
  {
    title: 'Advocacy and dialogue', size: 'c4', subject: 'Advocacy',
    text: 'Common business concerns, taken to chambers, regulators and development partners.',
    icon: <path d="M5 5h18v13H13l-5 5v-5H5zM10 10h8M10 14h5" />,
  },
]

export const GALLERY = [
  { id: 'room', position: '50% 0%' },
  { id: 'podium', position: '50% 0%' },
  { id: 'p1', position: '50% 15%' },
  { id: 'audience', position: '60% 40%' },
  { id: 'p2', position: '50% 15%' },
  { id: 'lectern', position: '54% 20%' },
  { id: 'mou-signing', position: '50% 30%' },
  { id: 'mou-handshake', position: '48% 45%' },
]

export const FORUM_PROGRAMME = ['Exhibitions', 'Public-private dialogue', 'B2B meetings', 'Sector visits']

export const MEMBER_BENEFITS = [
  'Member registration and profiling',
  'B2B appointments and commercial leads',
  'Sector consultations and networking',
  'Trade and logistics information',
]

export const STANDARDS = [
  {
    title: 'Verified before published',
    text: 'Registration details, biographies and endorsements appear only after official confirmation.',
    icon: <><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z" /><path d="M9 12l2 2 4-4" /></>,
  },
  {
    title: 'Private by default',
    text: 'Applications are stored securely. Nothing enters the public directory without your explicit permission.',
    icon: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  },
  {
    title: 'Professionally reviewed',
    text: 'Legal, customs, tax and investment guidance is checked by qualified local professionals first.',
    icon: <path d="M12 4v16M6 20h12M5 8h14M5 8l-2 6h4zM19 8l-2 6h4z" />,
  },
]

export const FOOTER = [
  ['Solutions', [
    ['#solutions', 'Trade facilitation'], ['#solutions', 'Matchmaking'], ['#solutions', 'Berbera corridor'],
    ['#solutions', 'Market intelligence'], ['#solutions', 'Advocacy'],
  ]],
  ['Company', [
    ['#about', 'Who we are'], ['#company', 'Governance'], ['#membership', 'Membership'],
    ['#apply', 'Apply for membership'], ['#case-studies', 'Case studies'], [mail(), 'Contact'],
  ]],
  ['Investor relations', [
    ['#investors', 'Trade and business forum'], ['#industries', 'Priority sectors'], [mail('Investor briefing'), 'Request a briefing'],
  ]],
  ['Legal and compliance', [
    ['https://etbas.org/privacy.html', 'Privacy policy'], ['https://etbas.org/terms.html', 'Terms of use'], ['#company', 'Publication rules'],
  ]],
]
