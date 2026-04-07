import {
  Blocks,
  BrainCircuit,
  MonitorSmartphone,
  Settings2,
} from 'lucide-react';

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact Us' },
];

export const serviceCards = [
  {
    title: 'AI Integration Systems',
    icon: BrainCircuit,
    description:
      'We help businesses bring AI into real workflows, from internal automation to customer-facing features that support faster decisions and better operations.',
    shortDescription: 'AI integration for automation, search, assistants, and business workflows.',
    bullets: [
      'AI workflow design',
      'Business process intelligence',
      'Smart search and assistants',
      'Practical AI deployment',
    ],
  },
  {
    title: 'Custom Business Software',
    icon: Blocks,
    description:
      'We build software platforms around how a business already works, so teams get systems that feel natural to use and easier to grow over time.',
    shortDescription: 'Custom platforms, dashboards, portals, and internal tools built around your workflow.',
    bullets: [
      'Admin dashboards',
      'Portals and internal tools',
      'Role-based platforms',
      'Scalable product foundations',
    ],
  },
  {
    title: 'Web and Mobile Applications',
    icon: MonitorSmartphone,
    description:
      'We design and develop clean, modern applications with strong UI, reliable performance, and a structure that supports long-term product growth.',
    shortDescription: 'Modern web and mobile applications with clean interfaces and dependable performance.',
    bullets: [
      'Responsive web apps',
      'Mobile-ready product flows',
      'Secure platform experiences',
      'Premium interface design',
    ],
  },
  {
    title: 'Automation and Workflow Systems',
    icon: Settings2,
    description:
      'We reduce manual work by connecting business processes, software tools, and data movement into structured systems that save time and improve consistency.',
    shortDescription: 'Workflow automation and system connections that reduce manual effort and improve consistency.',
    bullets: [
      'Workflow automation',
      'Operational dashboards',
      'Cross-system integration',
      'Ongoing system refinement',
    ],
  },
];

export const industries = [
  {
    title: 'Built for real operations',
    text: 'We design around how businesses already work instead of forcing them into generic tools or trendy but fragile systems.',
  },
  {
    title: 'Focused on useful outcomes',
    text: 'Our work is centered on clarity, performance, and business value, whether the need is automation, product development, or system integration.',
  },
  {
    title: 'Ready for different sectors',
    text: 'We can support clinics, platforms, service businesses, commerce, education, and other teams that need stronger digital systems.',
  },
];

export const metrics = [
  ['AI', 'Practical integration approach'],
  ['Web + Mobile', 'Product delivery capability'],
  ['Automation', 'Workflow improvement focus'],
];

export const portfolioHighlights = [
  {
    title: 'Portfolio space ready',
    text: 'This page is set up so you can add case studies, screenshots, and project details later without changing the navigation.',
  },
  {
    title: 'Flexible structure',
    text: 'You can use it for client work, internal products, prototypes, or before-and-after transformation stories.',
  },
  {
    title: 'Clean presentation',
    text: 'The layout stays intentionally minimal right now so your future work has room to stand out.',
  },
];

export const contactDetails = [
  {
    label: 'Email',
    value: 'hello@pragnalabs.com',
  },
  {
    label: 'Services',
    value: 'AI systems, automation, product development, websites',
  },
  {
    label: 'Best for',
    value: 'Businesses looking to improve operations with software and AI',
  },
];

export const technologies = ['React', 'Node.js', 'Django', 'Python', 'MySQL', 'Cloud Systems', 'REST APIs'];
