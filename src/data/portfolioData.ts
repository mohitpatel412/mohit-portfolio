export type ExperienceItem = {
  year: string
  role: string
  company: string
  duration: string
  impact: string
  points: string[]
}

export type ProjectItem = {
  title: string
  stack: string
  link: string
  highlight: string
  tags: string[]
  points: string[]
}

export type CertificationItem = {
  title: string
  link: string
}

export const experience: ExperienceItem[] = [
  {
    year: 'Apr 2025',
    role: 'Software Development Engineer II',
    company: 'Autodesk',
    duration: 'Apr 2025 - Present | Pune, India (Remote)',
    impact: 'Performance, architecture, and release reliability ownership',
    points: [
      'Improved Insert into BOM load performance by 40% using reusable components, memoization, and optimized GraphQL querying.',
      'Architected modular Apollo Client data patterns that reduced data-fetch bugs by 30% across production flows.',
      'Established CI/CD reliability patterns with Jenkins and Splunk/Kibana monitoring, resolving 10+ critical issues and reducing release cycle time by 20%.',
      'Built accessible WCAG-compliant React components using semantic HTML, ARIA attributes, and keyboard navigation patterns.',
      'Implemented web security best practices including XSS prevention, CORS configuration, Bearer token authentication, and session management.',
      'Collaborated across product, UX, and engineering in Agile/Scrum sprints to scope, prioritize, and deliver customer-facing features end-to-end.',
    ],
  },
  {
    year: 'Jul 2023',
    role: 'Software Development Engineer I',
    company: 'Autodesk',
    duration: 'Jul 2023 - Mar 2025 | Pune, India (Remote)',
    impact: 'Platform modernization and engineering productivity',
    points: [
      'Built file details panel from scratch to eliminate engineer context switching in day-to-day workflows.',
      'Migrated 40+ modules from React 17 to React 18 and unblocked legacy compatibility issues.',
      'Migrated 15+ monorepo packages from npm to Yarn v4, cutting install time by 75%.',
      'Expanded unit, functional, and integration testing across 20+ workflows using Jest, React Testing Library, and Cypress following TDD and BDD practices.',
    ],
  },
  {
    year: 'Jun 2022',
    role: 'Software Engineer Intern',
    company: 'Autodesk',
    duration: 'Jun 2022 - Jun 2023 | Pune, India',
    impact: 'Quality assurance, release confidence, and UI delivery',
    points: [
      'Developed end-to-end and integration test suites using Cypress for Fusion 360 Hometab, a React-based data management interface.',
      'Acted as sole QA engineer during a 2-3 month testing cycle, validating features and bug fixes across multiple releases.',
      'Implemented UI features including folder creation and rename functionality on Fusion 360 Hometab.',
      'Documented release changes and maintained test coverage across feature iterations.',
    ],
  },
]

export const projects: ProjectItem[] = [
  {
    title: 'AI-Assisted API Failure Analysis Dashboard',
    stack: 'React | Node.js | MongoDB',
    link: 'https://github.com/mohitpatel412',
    highlight: 'Debugging Time -30%',
    tags: ['JWT Auth', 'Telemetry Pipeline', 'REST API Design'],
    points: [
      'Designed JWT-secured full-stack dashboard with API latency and failure visualization.',
      'Reduced debugging turnaround by 30% using telemetry aggregation and anomaly insights.',
      'Developed telemetry processing service enabling anomaly detection and AI-assisted root-cause insights.',
    ],
  },
  {
    title: 'CI Reliability and MCP Automation',
    stack: 'TypeScript | Node.js | Jenkins | GitHub Actions',
    link: 'https://github.com/mohitpatel412',
    highlight: 'Manual Effort -60%',
    tags: ['CI Triage Engine', 'Flaky Classifier', 'Diff-based Analysis'],
    points: [
      'Built CI auto-triage using logs, artifacts, and commit diffs to reduce manual effort by 60%.',
      'Implemented flaky-vs-regression classification, reducing investigation window to 5-10 minutes.',
      'Improved signal quality and release confidence by separating flaky failures from true regressions.',
    ],
  },
]

export const certifications: CertificationItem[] = [
  {
    title: 'Server-side Development with NodeJS, Express and MongoDB (Coursera, Apr 2021)',
    link: 'https://www.coursera.org/account/accomplishments/verify/3Z7ZM9DDMMKK',
  },
  {
    title: 'Front-End Web Development with React (Coursera, Mar 2021)',
    link: 'https://www.coursera.org/account/accomplishments/verify/AU7SLH4ATDGE',
  },
  {
    title: 'Interactivity with JavaScript (Coursera, Oct 2020)',
    link: 'https://www.coursera.org/account/accomplishments/verify/QCS229M4H2EV',
  },
]

export const skills = [
  'React.js',
  'TypeScript',
  'JavaScript',
  'C++',
  'Node.js',
  'Express.js',
  'Redux',
  'Apollo Client',
  'GraphQL',
  'React Query',
  'Jest',
  'React Testing Library',
  'Cypress',
  'Jenkins',
  'GitHub Actions',
  'Docker',
  'Splunk',
  'Kibana',
  'MongoDB',
  'Frontend Architecture',
  'Performance Optimization',
  'CI/CD Automation',
]

export const heroMetrics = [
  { value: '40%', label: 'Critical workflow speed-up', icon: 'bolt' },
  { value: '75%', label: 'Install-time reduction', icon: 'box' },
  { value: '5-10 min', label: 'CI investigation window', icon: 'tool' },
  { value: '22 months', label: 'Promotion to SDE II', icon: 'chart' },
] as const
