export interface StrategicPillar {
  code: string;
  id: string;
  title: string;
  shortTitle: string;
  jurisdiction: 'Bolivia' | 'Chile' | 'Binacional';
  category: 'Auditoria' | 'Ingenieria' | 'Ciberseguridad' | 'Hardware';
  standards: string[];
  summary: string;
  deliverables: string[];
  academyDuration: string;
  academyFormat: string;
  academyAudience: string;
  image: string;
  secondaryImage?: string;
  route: string;
  whatsappNode: 'CL' | 'BO';
}

export const STRATEGIC_PILLARS: StrategicPillar[] = [
  {
    code: '01',
    id: 'auditoria-forense-bolivia',
    title: 'Auditoría Forense & Compliance Analítico',
    shortTitle: 'Auditoría Forense (NIIF/NIA)',
    jurisdiction: 'Bolivia',
    category: 'Auditoria',
    standards: ['NIIF', 'NIA 315/600', 'SIN Bolivia', 'CAUB / CAULP'],
    summary:
      'Sustituimos el muestreo manual por validación algorítmica del 100% de las transacciones. Dictámenes externos con Fe Pública colegiada, reconstrucción forense y blindaje ante fiscalizaciones del SIN.',
    deliverables: [
      'Auditoría Externa de Estados Financieros (NIIF / NIA)',
      'Detección algorítmica de anomalías y fraude transaccional',
      'Defensa y cumplimiento tributario corporativo ante el SIN',
    ],
    academyDuration: '8 Semanas • Live + Labs',
    academyFormat: 'Bootcamp Ejecutivo',
    academyAudience: 'CFOs, Auditores Financieros y Contralores',
    image: 'img/tech_auditoria.png',
    route: '/auditoria',
    whatsappNode: 'BO',
  },
  {
    code: '02',
    id: 'gestion-contable-tributaria-chile',
    title: 'Especialidad en Gestión Contable, Tributaria y Laboral',
    shortTitle: 'IFRS / SII & Laboral Chile',
    jurisdiction: 'Chile',
    category: 'Auditoria',
    standards: ['IFRS', 'SII Chile', 'F29 / Renta', 'Código del Trabajo'],
    summary:
      'Gobernanza contable, tributaria y laboral integral para operaciones en Chile. Control de cumplimiento ante el SII, remuneraciones, leyes sociales y cierres IFRS auditables de extremo a extremo.',
    deliverables: [
      'Cumplimiento tributario SII (F29, DJs, Operación Renta)',
      'Gestión laboral, liquidaciones y auditoría de cumplimiento previsional',
      'Convergencia y reportería IFRS para matrices binacionales',
    ],
    academyDuration: '10 Semanas • Casos Reales SII',
    academyFormat: 'Especialidad Aplicada',
    academyAudience: 'Contadores Auditores, Jefes de Finanzas y RRHH',
    image: 'img/tech_peritaje.png',
    route: '/auditoria',
    whatsappNode: 'CL',
  },
  {
    code: '03',
    id: 'arquitectura-backend-multicloud',
    title: 'Arquitectura Backend SaaS & DevOps Multicloud',
    shortTitle: 'Backend SaaS & Multicloud',
    jurisdiction: 'Binacional',
    category: 'Ingenieria',
    standards: ['Python / Django', 'AWS RDS', 'Microsoft Azure', 'Docker CI/CD'],
    summary:
      'Diseño e ingeniería de plataformas SaaS financieras y ERPs de alta disponibilidad. Despliegues inmutables en contenedores Docker sobre AWS y Microsoft Azure con pipelines CI/CD auditables.',
    deliverables: [
      'APIs y motores SaaS corporativos en Python / Django',
      'Infraestructura híbrida resiliente en AWS (RDS, EC2) y Azure',
      'Despliegue inmutable con Docker, automatización y geo-respaldos',
    ],
    academyDuration: '12 Semanas • Proyecto Producción',
    academyFormat: 'Programa Senior',
    academyAudience: 'Ingenieros de Software, Tech Leads y Arquitectos Cloud',
    image: 'img/tech_multicloud.png',
    route: '/ingenieria-cloud',
    whatsappNode: 'CL',
  },
  {
    code: '04',
    id: 'data-architecture-sql-tuning',
    title: 'Data Architecture & SQL Tuning (PostgreSQL)',
    shortTitle: 'Data Architecture & PostgreSQL',
    jurisdiction: 'Binacional',
    category: 'Ingenieria',
    standards: ['PostgreSQL Enterprise', 'EXPLAIN ANALYZE', 'ETL Forense', 'ACID'],
    summary:
      'Modelado relacional inmutable y optimización profunda de consultas sobre PostgreSQL para volúmenes masivos (>80,000 registros/mes), asegurando tiempos de respuesta en milisegundos.',
    deliverables: [
      'Tuning de índices, particionamiento y planes de ejecución SQL',
      'Pipelines de conciliación masiva de libros diarios y ERP',
      'Integridad referencial y pistas de auditoría inmutables',
    ],
    academyDuration: '6 Semanas • Laboratorio SQL',
    academyFormat: 'Especialidad Intensiva',
    academyAudience: 'Data Engineers, DBAs y Auditores de Datos',
    image: 'img/tech_terminal.png',
    route: '/ingenieria-cloud',
    whatsappNode: 'CL',
  },
  {
    code: '05',
    id: 'ciberseguridad-compliance-defensivo',
    title: 'Ciberseguridad & Compliance Defensivo',
    shortTitle: 'ITGC, ISO 27001 & Ley 21.719',
    jurisdiction: 'Binacional',
    category: 'Ciberseguridad',
    standards: ['ISO/IEC 27001', 'ITGC', 'Ley N° 21.719', 'Zero Trust'],
    summary:
      'Auditoría de Controles Generales de TI (ITGC), implementación de marcos ISO 27001 y adecuación técnica-legal a la Ley N° 21.719 de Protección de Datos Personales en Chile.',
    deliverables: [
      'Evaluación de Controles Generales de TI (ITGC) para auditoría financiera',
      'Gap Analysis y hoja de ruta de certificación ISO/IEC 27001',
      'Gobernanza de datos personales y matriz de riesgos Ley N° 21.719',
    ],
    academyDuration: '8 Semanas • Auditoría TI',
    academyFormat: 'Certificación Ejecutiva',
    academyAudience: 'Auditores TI, CISOs, Oficiales de Cumplimiento y DPOs',
    image: 'img/tech_nodos.png',
    route: '/auditoria',
    whatsappNode: 'CL',
  },
  {
    code: '06',
    id: 'microsoldadura-electronica-forense',
    title: 'Microsoldadura Avanzada & Electrónica Forense',
    shortTitle: 'Hardware Sandbox & Forense',
    jurisdiction: 'Chile',
    category: 'Hardware',
    standards: ['BGA Rework', 'NAND Forensics', 'Protocolo ESD', 'Sugon Lab'],
    summary:
      'Intervención física de misión crítica sobre placas base, controladores industriales y memorias NAND flash para recuperación pericial de datos en escenarios de contingencia minera y corporativa.',
    deliverables: [
      'Microsoldadura SMD/BGA de precisión nanométrica bajo microscopio',
      'Extracción y recuperación pericial de datos desde memorias NAND',
      'Diagnóstico eléctrico avanzado de hardware crítico industrial',
    ],
    academyDuration: '6 Semanas • Presencial Calama',
    academyFormat: 'Laboratorio Práctico',
    academyAudience: 'Técnicos Especialistas, Peritos e Ingenieros Electrónicos',
    image: 'img/hardware_sandbox.png',
    secondaryImage: 'img/tech_microchip.png',
    route: '/laboratorio',
    whatsappNode: 'CL',
  },
];
