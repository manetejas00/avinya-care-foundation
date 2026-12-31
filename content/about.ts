export interface TeamProfile {
  name: string;
  role: string;
  image: string;
  summary: string;
  focus: string[];
}

export const TEAM: TeamProfile[] = [
  {
    name: 'Chandresh Pandey',
    role: 'Chairman',
    image: '/assets/team/chandresh-pandey.jpg',
    summary:
      'As Chairman, Chandresh Pandey holds the foundation’s leadership role, helping guide its shared purpose and organizational direction.',
    focus: [
      'Foundation leadership',
      'Organizational direction and governance',
      'Keeping the foundation’s purpose central to decisions',
    ],
  },
  {
    name: 'Sagar Warekar',
    role: 'Treasurer',
    image: '/assets/team/sagar-warekar.jpg',
    summary:
      'As Treasurer, Sagar Warekar holds the foundation’s treasury role, with a focus on financial stewardship and accountability.',
    focus: [
      'Treasury and financial oversight',
      'Financial records and reporting',
      'Responsible use of foundation resources',
    ],
  },
  {
    name: 'Tejas Mane',
    role: 'Secretary',
    image: '/assets/team/tejas-mane.jpg',
    summary:
      'As Secretary, Tejas Mane holds a coordination and administration role within the foundation’s team.',
    focus: [
      'Organizational coordination',
      'Records and communication',
      'Supporting the team’s administrative work',
    ],
  },
  {
    name: 'Chirag Shah',
    role: 'Honorary Advisor',
    image: '/assets/team/chirag-shah.jpg',
    summary:
      'Chirag Shah is a founding member of Avinya Care Foundation. The foundation works to expand access to healthcare and cancer screening in the Vasai–Virar community.',
    focus: ['Community healthcare access', 'Cancer screening and awareness'],
  },
  {
    name: 'Ajay Pandey',
    role: 'Finance Advisor',
    image: '/assets/team/ajay-pandey.jpg',
    summary:
      'As Finance Advisor, Ajay Pandey provides a financial advisory perspective to the foundation’s planning and resource decisions.',
    focus: [
      'Financial planning guidance',
      'Budget and resource considerations',
      'Advice on financial sustainability',
    ],
  },
  {
    name: 'Ranjeet Mane',
    role: 'NGO Advisor',
    image: '/assets/team/ranjeet-mane.jpg',
    summary:
      'As NGO Advisor, Ranjeet Mane brings an advisory perspective to the foundation’s organizational direction and community work.',
    focus: [
      'Organizational guidance',
      'Community initiative planning',
      'Advice on responsible NGO practices',
    ],
  },
  {
    name: 'Ravindra Singh',
    role: 'CSR Head',
    image: '/assets/team/ravindra-singh.jpg',
    summary:
      'As CSR Head, Ravindra Singh is the team’s point of focus for corporate social responsibility and partnership conversations.',
    focus: [
      'CSR partnership conversations',
      'Alignment between partners and community initiatives',
      'Coordination of proposed corporate contributions',
    ],
  },
];

export const ABOUT_SEO = {
  title: 'About Avinya Care Foundation | Care, Connection & Community',
  description:
    'Get to know Avinya Care Foundation: healthcare information, care navigation and community support in Vasai–Virar and Mumbai.',
  path: '/about',
};

export const ABOUT_HERO = {
  eyebrow: 'About Avinya Care Foundation',
  titleLines: ['Care begins', 'with connection.'],
  intro: ['A little clarity. A helping hand.', 'A community beside you.'],
  description:
    'We help people in Vasai–Virar and Mumbai find healthcare information, explore care options and take the next step towards support.',
  location: 'Rooted in Vasai–Virar. Connected to Mumbai.',
  artLabels: [
    { index: '01 / CARE', label: 'A little guidance.' },
    { index: '02 / CONNECTION', label: 'A clearer next step.' },
    { index: '03 / COMMUNITY', label: 'People, together.' },
  ],
  artCaption: 'Small connections. Meaningful beginnings.',
  principles: ['People first', 'Clear information', 'Responsible support'],
};

export const ABOUT_PURPOSE = {
  eyebrow: '01 / Our purpose',
  title: 'A health question shouldn’t feel like a dead end.',
  paragraphs: [
    'Finding the right information can be difficult when a family is already worried. Avinya Care Foundation brings healthcare information, care navigation and community enquiries into one place.',
    'We help you understand the available next steps. Assistance, appointments and funding are confirmed individually, so you can make decisions with clear expectations.',
  ],
  linkLabel: 'See how to request help',
  linkHref: '/assistance',
};

export const ABOUT_SERVICES = {
  eyebrow: '02 / Find your next step',
  title: 'Start with what you need today.',
  cards: [
    {
      number: '01',
      title: 'Care & guidance',
      description: 'Tell us what you need and ask about care navigation or available assistance.',
      linkLabel: 'Request support',
      href: '/assistance',
    },
    {
      number: '02',
      title: 'Diagnostic information',
      description: 'Explore listed tests, preparation information and appointment enquiries.',
      linkLabel: 'View screening panel',
      href: '/test/test-comprehensive-cancer-biomarker',
    },
    {
      number: '03',
      title: 'Community participation',
      description: 'Ask about volunteering, partnerships or ways to support the foundation’s work.',
      linkLabel: 'Get involved',
      href: '/get-involved',
    },
  ],
};

export const ABOUT_VALUES = {
  eyebrow: '03 / What guides us',
  titleLines: ['Compassion.', 'With clarity.'],
  description: 'The way we communicate matters as much as the next step we help you find.',
  values: [
    {
      number: '01',
      title: 'People before process',
      description: 'Start with a person’s question, situation and need for understandable information.',
    },
    {
      number: '02',
      title: 'Clarity before commitment',
      description: 'Confirm availability, costs and next steps before making arrangements.',
    },
    {
      number: '03',
      title: 'Care with responsibility',
      description:
        'Medical decisions belong with qualified healthcare professionals. Our website helps you ask better questions.',
    },
  ],
};

export const ABOUT_FINAL = {
  eyebrow: 'Let’s take the next step',
  titleLines: ['You don’t have to', 'figure it out alone.'],
  description: 'Tell us what you’re looking for. We’ll help you understand where to begin.',
  note: 'This is not an emergency service. For urgent medical care, contact local emergency services.',
};

export const ABOUT_TEAM = {
  eyebrow: 'Our team',
  titleLines: ['The people behind', 'our purpose.'],
  description:
    'Seven people. One shared purpose. Meet the team behind Avinya Care Foundation and explore the roles that bring our work together.',
};
