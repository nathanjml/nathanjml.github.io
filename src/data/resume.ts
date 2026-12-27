/**
 * Facts about Nathan that more than one page uses.
 * Roles live in src/content/experience/ and projects in src/content/projects/.
 */

export interface SkillGroup {
  label: string;
  items: string[];
}

export const profile = {
  name: 'Nathan Murphy',
  title: 'Senior Full-Stack Engineer',
  summary:
    "I've spent more than 10 years building end-to-end web applications, cloud-based microservices, and optimized data-sync processes. Today I lead integration development at Paystar, a small payment processing company.",
  experience: '10+ years across front end and back end in various technologies',
  coreStack: ['React + TypeScript', 'C#/.NET', 'PostgreSQL', 'SQL Server'],
  location: 'Madisonville, Louisiana',
  education: 'B.S. Computer Science, Southeastern Louisiana University',
  email: { user: 'nmurphy.professional', domain: 'gmail.com' },
  github: 'https://github.com/nathanjml',
  linkedin: 'https://www.linkedin.com/in/nathan-murphy-518542153/',
  resumePdf: '/resume.pdf',
} as const;

export const copy = {
  projectsIntro: 'Passion projects that I have built in my own time.',
  contactIntro: 'For all business inquiries and career opportunities, please send me an email.',
} as const;

export const skills: SkillGroup[] = [
  { label: 'Languages', items: ['JavaScript', 'TypeScript', 'C#', 'Rust', 'SQL'] },
  { label: 'Front end', items: ['React', 'React Native', 'Blazor'] },
  {
    label: 'Back end & data',
    items: ['.NET / .NET Core', 'EF Core', 'GraphQL', 'PostgreSQL', 'SQL Server', 'Microservice architecture', 'Control Plane architecture', 'API integrations', 'Multi-tenant SaaS'],
  },
  {
    label: 'Miscelleanous',
    items: ['Docker', 'Azure Function Apps', 'Azure DevOps', 'Azure Event Hubs','GitHub CI/CD', 'Linux', 'Tailscale' ],
  },
  {
    label: 'Agentic tools',
    items: ['Claude Code']
  },
  { label: 'Process', items: ['Agile / Scrum', 'PSM I', 'PSD I'] },
];
