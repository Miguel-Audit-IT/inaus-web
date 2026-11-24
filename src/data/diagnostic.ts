export type JurisdictionOption = 'chile' | 'bolivia' | 'binacional';
export type CriticalAreaOption =
  | 'auditoria-tributaria'
  | 'arquitectura-cloud-sql'
  | 'ciberseguridad-iso'
  | 'hardware-forense';

export interface DiagnosticResult {
  headline: string;
  normativeRoadmap: string[];
  recommendedStack: string[];
  estimatedTimeline: string;
  primaryPillarCode: string;
  whatsappNode: 'CL' | 'BO';
  prefillMessage: string;
}

export const JURISDICTION_LABELS: Record<JurisdictionOption, string> = {
  chile: 'Chile (SII / IFRS / Ley 21.719)',
  bolivia: 'Bolivia (SIN / NIIF / CAUB)',
  binacional: 'Operación Binacional (Chile + Bolivia)',
};

export const CRITICAL_AREA_LABELS: Record<CriticalAreaOption, string> = {
  'auditoria-tributaria': 'Auditoría Forense, Contabilidad & Compliance Fiscal/Laboral',
  'arquitectura-cloud-sql': 'Backend SaaS, DevOps Multicloud & PostgreSQL Tuning',
  'ciberseguridad-iso': 'Ciberseguridad, ITGC, ISO 27001 & Protección de Datos',
  'hardware-forense': 'Hardware Sandbox, Microsoldadura & Recuperación Pericial',
};

export function evaluateDiagnostic(
  jurisdiction: JurisdictionOption,
  area: CriticalAreaOption
): DiagnosticResult {
  const isBoliviaOnly = jurisdiction === 'bolivia';
  const whatsappNode: 'CL' | 'BO' = isBoliviaOnly ? 'BO' : 'CL';

  if (area === 'auditoria-tributaria') {
    const roadmap =
      jurisdiction === 'chile'
        ? [
            'Diagnóstico de cumplimiento SII (F29, Declaraciones Juradas y Renta)',
            'Revisión integral de gestión laboral y previsional vigente',
            'Cierre contable auditable bajo estándar IFRS',
          ]
        : jurisdiction === 'bolivia'
        ? [
            'Auditoría externa bajo NIA 315/600 con Fe Pública CAUB/CAULP',
            'Cruce masivo de libros contables vs. declaraciones SIN',
            'Informe forense de control interno y mitigación de contingencias',
          ]
        : [
            'Homologación financiera binacional NIIF (Bolivia) ↔ IFRS (Chile)',
            'Matriz fiscal y laboral coordinada ante SIN y SII',
            'Auditoría continua automatizada sobre 100% de asientos contables',
          ];

    return {
      headline: `Hoja de Ruta de Aseguramiento — ${JURISDICTION_LABELS[jurisdiction]}`,
      normativeRoadmap: roadmap,
      recommendedStack: ['Python Data Audit Scripts', 'PostgreSQL Ledger Views', 'DigitalConta SaaS', 'NIA / IFRS'],
      estimatedTimeline: '2 a 4 semanas (Fase Diagnóstico + Dictamen)',
      primaryPillarCode: jurisdiction === 'chile' ? '02' : '01',
      whatsappNode,
      prefillMessage: `Hola INAUS, realicé el diagnóstico interactivo. Jurisdicción: ${JURISDICTION_LABELS[jurisdiction]}. Área: Auditoría y Compliance Fiscal/Laboral. Quisiera agendar una evaluación ejecutiva.`,
    };
  }

  if (area === 'arquitectura-cloud-sql') {
    return {
      headline: `Arquitectura SaaS & Data Tuning — ${JURISDICTION_LABELS[jurisdiction]}`,
      normativeRoadmap: [
        'Auditoría de arquitectura actual, cuellos de botella SQL y disponibilidad (SLA)',
        'Diseño de backend inmutable con trazabilidad contable y pistas de auditoría',
        'Plan de despliegue multicloud geo-redundante con respaldos verificables',
      ],
      recommendedStack: ['Python / Django', 'PostgreSQL Enterprise Tuning', 'AWS RDS + Azure', 'Docker & CI/CD'],
      estimatedTimeline: '3 a 6 semanas (Arquitectura + Despliegue HA)',
      primaryPillarCode: '03 / 04',
      whatsappNode,
      prefillMessage: `Hola INAUS, realicé el diagnóstico interactivo. Jurisdicción: ${JURISDICTION_LABELS[jurisdiction]}. Área: Arquitectura Backend SaaS, Multicloud y PostgreSQL Tuning. Solicito reunión técnica.`,
    };
  }

  if (area === 'ciberseguridad-iso') {
    return {
      headline: `Blindaje ITGC, ISO 27001 & Privacidad — ${JURISDICTION_LABELS[jurisdiction]}`,
      normativeRoadmap: [
        'Evaluación de Controles Generales de TI (ITGC): accesos, cambios y respaldos',
        'Gap Analysis frente a ISO/IEC 27001:2022 y arquitectura Zero Trust',
        jurisdiction === 'bolivia'
          ? 'Políticas de confidencialidad corporativa y resguardo de activos digitales'
          : 'Adecuación legal y técnica a la Ley N° 21.719 (Derechos ARCOP y transferencias)',
      ],
      recommendedStack: ['ISO/IEC 27001 Controls', 'ITGC Audit Matrix', 'IAM / Zero Trust', 'Compliance Ley 21.719'],
      estimatedTimeline: '3 a 5 semanas (Auditoría + Plan de Remediación)',
      primaryPillarCode: '05',
      whatsappNode,
      prefillMessage: `Hola INAUS, realicé el diagnóstico interactivo. Jurisdicción: ${JURISDICTION_LABELS[jurisdiction]}. Área: Ciberseguridad, ITGC, ISO 27001 y Ley 21.719. Deseo solicitar un Gap Analysis.`,
    };
  }

  return {
    headline: `Intervención Hardware Sandbox & Forense — ${JURISDICTION_LABELS[jurisdiction]}`,
    normativeRoadmap: [
      'Recepción bajo cadena de custodia y protocolo anti-estático (ESD)',
      'Diagnóstico microscópico de placa base, líneas de energía e ICs críticos',
      'Microsoldadura BGA/SMD y extracción pericial de memoria NAND Flash',
    ],
    recommendedStack: ['Estación Sugon / BGA Rework', 'Microscopía Electrónica', 'NAND Forensics', 'Protocolo ESD'],
    estimatedTimeline: '48 a 96 horas (Diagnóstico Crítico en Laboratorio Calama / In Situ)',
    primaryPillarCode: '06',
    whatsappNode: 'CL',
    prefillMessage: `Hola INAUS Laboratorio, realicé el diagnóstico interactivo. Jurisdicción: ${JURISDICTION_LABELS[jurisdiction]}. Requiero evaluación de Hardware Sandbox / Electrónica Forense B2B.`,
  };
}
