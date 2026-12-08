export interface ImpactMetric {
  value: string;
  label: string;
  organization: string;
  detail: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  jurisdiction: string;
  status: string;
  image: string;
  description: string;
}

export interface ExecutiveMilestone {
  role: string;
  organization: string;
  period: string;
  impact: string;
  tags: string[];
}

export const FOUNDER_PROFILE = {
  fullName: 'Miguel Angel Jorge C.',
  title: 'Contador Auditor Colegiado · Ingeniería en Informática',
  education: [
    'Contador Auditor Colegiado — UNIFRANZ (Matrícula CAUB & CAULP Vigente)',
    'Ingeniería en Informática — INACAP (Chile)',
  ],
  quote: 'La Fe Pública ya no se firma solo en papel; se codifica en arquitecturas inmutables.',
  summary:
    'Socio Director de INAUS Technologies & INAUS Academy. Especialista híbrido en arquitectura de software SaaS Multicloud, control interno TI y auditoría financiera colegiada entre Calama (Chile) y Bolivia.',
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '99.9%',
    label: 'Continuidad de Sistemas & Infraestructura',
    organization: 'Arquitecturas Cloud y Sistemas Críticos',
    detail:
      'Despliegues estables, respaldos automatizados y monitoreo preventivo para evitar interrupciones operativas.',
  },
  {
    value: '-15%',
    label: 'Tiempos de Respuesta',
    organization: 'Ingeniería & Soporte Crítico',
    detail: 'Reducción sostenida en resolución de incidentes y diagnósticos de sistemas complejos.',
  },
  {
    value: '-20%',
    label: 'Observaciones de Auditoría',
    organization: 'Auditor Interno Superior • HLB Bolivia',
    detail: 'Fortalecimiento de control interno, prevención de riesgos y remediación normativa.',
  },
  {
    value: '+80,000',
    label: 'Registros Auditados / Mes',
    organization: 'Especialista Tributario • PwC',
    detail: 'Escrutinio masivo de datos fiscales y financieros mediante validación automatizada.',
  },
];

export const EXECUTIVE_MILESTONES: ExecutiveMilestone[] = [
  {
    role: 'Arquitectura de Sistemas & Continuidad Operativa',
    organization: 'Infraestructura Cloud y Operaciones (Calama • Chile)',
    period: 'Operación Crítica',
    impact:
      '99.9% de continuidad en sistemas críticos mediante despliegues estables, respaldos automatizados y reducción del 15% en tiempos de respuesta.',
    tags: ['Cloud / Linux', 'Alta Disponibilidad', 'PostgreSQL', 'Control TI'],
  },
  {
    role: 'Auditor Interno Superior',
    organization: 'HLB Bolivia (Red Internacional)',
    period: 'Gobernanza & Control',
    impact: 'Reducción del 20% en observaciones recurrentes mediante controles preventivos y analítica de datos.',
    tags: ['NIA', 'Control Interno', 'ITGC', 'Gestión de Riesgos'],
  },
  {
    role: 'Especialista Tributario & Validación Masiva',
    organization: 'PwC (Big Four)',
    period: 'Compliance Masivo',
    impact: 'Auditoría y cruce mensual de más de 80,000 registros tributarios y contables con precisión forense.',
    tags: ['Big Four', 'Tax Compliance', 'Data Analytics', 'IFRS'],
  },
];

export const OFFICIAL_CREDENTIALS: CredentialItem[] = [
  {
    id: 'caub',
    title: 'Matrícula Profesional Nacional CAUB',
    issuer: 'Colegio de Auditores o Contadores Públicos de Bolivia',
    jurisdiction: 'Bolivia — Alcance Nacional',
    status: 'VIGENTE',
    image: 'img/credencial_caub.jpg',
    description:
      'Habilitación oficial de Fe Pública para emisión de dictámenes de auditoría externa, peritajes financieros y certificaciones bajo normas NIA/NIIF.',
  },
  {
    id: 'caulp',
    title: 'Registro Departamental CAULP',
    issuer: 'Colegio de Auditores o Contadores Públicos de La Paz',
    jurisdiction: 'La Paz, Bolivia',
    status: 'VIGENTE',
    image: 'img/credencial_caulp.jpg',
    description:
      'Registro colegiado activo que respalda la práctica ética, independencia profesional y responsabilidad legal en cada encargo de aseguramiento.',
  },
];
