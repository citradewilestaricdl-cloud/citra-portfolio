export interface LightboxItem {
  src: string;
  title: string;
  subtitle?: string;
}

export interface NavItem {
  id: string;
  label: string;
  sectionIds: string[];
}

export const EXTERNAL_LINKS = {
  cv: 'https://drive.google.com/file/d/1vxzZzmGjeGU_gDS9BFDdWB6cW4KcS7kZ/view?usp=sharing',
  email: 'citra.dewilestaricdl@gmail.com',
  emailHref: 'mailto:citra.dewilestaricdl@gmail.com',
  phone: '+6281519660916',
  phoneHref: 'tel:+6281519660916',
  whatsappHref: 'https://wa.me/6281519660916',
  linkedinLabel: 'linkedin.com/in/citra-dewi-lestari-65b689384',
  linkedinHref: 'https://www.linkedin.com/in/citra-dewi-lestari-65b689384',
  instagramLabel: '@citradwlsr',
  instagramHref: 'https://www.instagram.com/citradwlsr/',
  beaskitHref: 'https://beaskit-a210e.web.app/',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', sectionIds: ['home'] },
  { id: 'about', label: 'About', sectionIds: ['about'] },
  { id: 'skills', label: 'Skills', sectionIds: ['skills'] },
  { id: 'experience', label: 'Experience', sectionIds: ['org-experience', 'work-experience', 'other-experience'] },
  { id: 'projects', label: 'Projects', sectionIds: ['project-hotel', 'project-platforms', 'project-impact'] },
  { id: 'certificates', label: 'Certificates', sectionIds: ['certificates'] },
  { id: 'contact', label: 'Contact', sectionIds: ['contact'] },
];

export const SECTION_ORDER = [
  { id: 'home', index: '01', navId: 'home', title: 'Home' },
  { id: 'about', index: '02', navId: 'about', title: 'About' },
  { id: 'skills', index: '03', navId: 'skills', title: 'Tools & skills' },
  { id: 'org-experience', index: '04', navId: 'experience', title: 'Organization experience' },
  { id: 'work-experience', index: '05', navId: 'experience', title: 'Work experience' },
  { id: 'project-hotel', index: '06', navId: 'projects', title: 'Hotel booking dashboard' },
  { id: 'project-platforms', index: '07', navId: 'projects', title: 'Web platforms' },
  { id: 'project-impact', index: '08', navId: 'projects', title: 'Systems for public impact' },
  { id: 'certificates', index: '09', navId: 'certificates', title: 'Certificates' },
  { id: 'other-experience', index: '10', navId: 'experience', title: 'Other experience' },
  { id: 'contact', index: '11', navId: 'contact', title: 'Contact' },
] as const;

export const TOOLS = [
  { name: 'Microsoft Word', src: '/assets/tool-word.png', aspectClass: 'h-[38px] w-[42px]' },
  { name: 'Microsoft Excel', src: '/assets/tool-excel.png', aspectClass: 'h-[39px] w-[42px]' },
  { name: 'PowerPoint', src: '/assets/tool-powerpoint.png', aspectClass: 'h-[38px] w-[42px]' },
  { name: 'MySQL', src: '/assets/tool-mysql.png', aspectClass: 'size-[40px]' },
  { name: 'Python', src: '/assets/tool-python.png', aspectClass: 'size-[40px]' },
  { name: 'VS Code', src: '/assets/tool-vscode.png', aspectClass: 'size-[38px]' },
  { name: 'Tableau', src: '/assets/tool-tableau.png', aspectClass: 'size-[40px]' },
  { name: 'Figma', src: '/assets/tool-figma.png', aspectClass: 'h-[38px] w-[26px]' },
  { name: 'CapCut', src: '/assets/tool-capcut.png', aspectClass: 'h-[31px] w-[42px]' },
  { name: 'Canva', src: '/assets/tool-canva.png', aspectClass: 'size-[38px]' },
];

export const TECHNICAL_SKILLS = [
  'Data Analysis',
  'Data Cleansing',
  'Data Visualization',
  'ETL & Star Schema',
  'Database Management',
  'System Analysis & Design',
  'UI Mockup Design',
  'Content Marketing',
  'Design & Video Editing',
];

export const SOFT_SKILLS = [
  'Analytical Thinking',
  'Problem Solving',
  'Communication',
  'Collaboration',
  'Negotiation',
  'Adaptability',
  'Leadership',
  'Flexibility',
  'Time Management',
];

export const ORG_EXPERIENCES = [
  {
    period: 'OCT 2025 – PRESENT',
    organization: 'Forum Generasi Berencana Karawang',
    role: 'Staff, Partnership & Creative Economy Division',
    bullets: [
      'Managed a database of strategic partners.',
      'Maintained communication with sponsors and external parties.',
    ],
    achievement: '1st Runner Up, Duta GenRe Karawang 2025.',
    photos: [
      { src: '/assets/org-genre-1.png', alt: 'Forum GenRe Karawang event photo 1' },
      { src: '/assets/org-genre-2.png', alt: 'Forum GenRe Karawang event photo 2' },
      { src: '/assets/org-genre-3.png', alt: 'Forum GenRe Karawang event photo 3' },
    ],
  },
  {
    period: 'DEC 2024 – DEC 2025',
    organization: 'Himpunan Mahasiswa Sistem Informasi (HIMSIKA)',
    role: 'Staff, Relations Division, Business Partnership Department',
    bullets: [
      'Built relationships with internal and external stakeholders.',
      'Managed Business Company operations and partner relations.',
      'Generated over IDR 1,000,000 in merchandise profit.',
      'Event Coordinator, Latihan Kepemimpinan dan Manajemen Mahasiswa Pra Dasar (LKMM-PD) 2025.',
    ],
    achievement: null,
    photos: [
      { src: '/assets/org-himsika-1.png', alt: 'HIMSIKA documentation photo 1' },
      { src: '/assets/org-himsika-2.png', alt: 'HIMSIKA documentation photo 2' },
      { src: '/assets/org-himsika-3.png', alt: 'HIMSIKA documentation photo 3' },
    ],
  },
  {
    period: 'DEC 2021 – JAN 2025',
    organization: 'Forum Anak Singaperbangsa Karawang',
    role: 'Head of Creative Division',
    bullets: [
      'Produced social media content for publications and information sharing.',
      'Project Leader, Forum Anak Open Recruitment 2024.',
    ],
    achievement: 'Top 5 Finalist, Duta Anak of Karawang Regency 2021.',
    photos: [
      { src: '/assets/org-forumanak-1.png', alt: 'Forum Anak Karawang photo 1' },
      { src: '/assets/org-forumanak-2.png', alt: 'Forum Anak Karawang photo 2' },
      { src: '/assets/org-forumanak-3.png', alt: 'Forum Anak Karawang photo 3' },
    ],
  },
];

export const WORK_EXPERIENCES = [
  {
    company: 'STUDIO 25 PILATES',
    role: 'Administrative & Marketing Associate',
    tagline: 'Creating content that moves people.',
    bullets: [
      'Produced 10+ social media posts monthly: reels, feeds, and campaign visuals.',
      'Reached 161.1K views in 30 days with 5,832 followers.',
      'Managed bookings and records for 100+ members using Excel.',
    ],
    media: [
      {
        src: '/assets/work-studio25.png',
        alt: 'Studio 25 Pilates Instagram showcase',
        className: 'h-[148px] w-auto object-contain drop-shadow-sm',
        rounded: false,
      },
    ],
  },
  {
    company: 'ALIFAH CLINIC',
    role: 'Live Host & Content Talent',
    tagline: null,
    bullets: [
      'Hosted interactive live-selling sessions and engaged with audiences through real-time Q&A.',
      'Served as a content talent for promotional and marketing content.',
      'Helped increase audience engagement and communicate product information through live sessions and content creation.',
    ],
    media: [
      {
        src: '/assets/work-alifah-1.png',
        alt: 'Alifah Clinic live-selling documentation 01',
        className: 'h-[142px] w-auto object-contain drop-shadow-sm',
        rounded: false,
      },
      {
        src: '/assets/work-alifah-2.png',
        alt: 'Alifah Clinic live-selling documentation 02',
        className: 'h-[142px] w-auto object-contain drop-shadow-sm',
        rounded: false,
      },
    ],
  },
  {
    company: 'DINAS KOPERASI KARAWANG',
    role: 'Enumerator PL KUMKN',
    tagline: null,
    bullets: [
      'Collected primary data from 100+ MSMEs monthly through field visits.',
      'Verified, entered, and updated SIDT records to ensure data accuracy.',
    ],
    media: [
      {
        src: '/assets/work-koperasi-1.png',
        alt: 'Dinas Koperasi Karawang field documentation 01',
        className: 'h-[140px] w-[112px] object-cover rounded-[12px]',
        rounded: true,
      },
      {
        src: '/assets/work-koperasi-2.png',
        alt: 'Dinas Koperasi Karawang field documentation 02',
        className: 'h-[140px] w-[106px] object-cover rounded-[12px]',
        rounded: true,
      },
    ],
  },
];

export const CERTIFICATES: LightboxItem[] = [
  {
    src: '/assets/cert-bootcamp.png',
    title: 'Certificate Bootcamp Data Analyst',
    subtitle: 'KarirNex — Intermediate Data Analyst Bootcamp (2026)',
  },
  {
    src: '/assets/cert-himsika.png',
    title: 'HIMSIKA participation',
    subtitle: 'Himpunan Mahasiswa Sistem Informasi (2024–2025)',
  },
  {
    src: '/assets/cert-genre.png',
    title: 'Duta GenRe Karawang',
    subtitle: '1st Runner Up, Duta GenRe Karawang 2025',
  },
  {
    src: '/assets/cert-math-comp.png',
    title: 'Mathematics competition',
    subtitle: 'The 10th Math Competition of Unsika',
  },
  {
    src: '/assets/cert-duta-anak.png',
    title: 'Duta Anak Karawang',
    subtitle: 'Finalist, Pemilihan Duta Anak Kabupaten Karawang 2021',
  },
  {
    src: '/assets/cert-math-recog.png',
    title: 'Mathematics recognition',
    subtitle: 'SMA Negeri 2 Karawang — Best Mathematics Score',
  },
];

export const FEATURED_CERTIFICATE: LightboxItem = {
  src: '/assets/cert-pmi.png',
  title: 'Palang Merah Indonesia',
  subtitle: 'Juara II Lomba Pertolongan Pertama Beregu PMR Tingkat Wira (2023)',
};

export const PKM_HIGHLIGHTS = [
  { value: 3, suffix: ' target partners', caption: 'P2TP2A, SLB, DP3A' },
  { value: 5, suffix: ' stages', caption: 'Implementation plan' },
  { value: 4, suffix: ' months', caption: 'Planned duration' },
];
