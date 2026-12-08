import { academyUrl } from '../utils/assets';

export type ProjectCategory =
  | 'Producto Propio'
  | 'Ingeniería & Salud'
  | 'Prototipo Industrial'
  | 'Arquitectura Cloud';

export type ProjectStatus =
  | 'En Producción'
  | 'Desarrollo Activo'
  | 'Prototipo Funcional';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  problem: string;
  solution: string;
  architecture: string;
  stack: string[];
  deliverables: [string, string, string];
  featured: boolean;
  liveUrl?: string;
}

export const PROJECTS_CATALOG: ProjectItem[] = [
  {
    id: 'digitalconta-saas',
    title: 'DigitalConta SaaS',
    category: 'Producto Propio',
    status: 'Desarrollo Activo',
    problem:
      'Pymes y estudios contables que gestionan facturación, vencimientos y seguimiento de clientes en planillas aisladas, con alto riesgo de atrasos y pérdida de trazabilidad.',
    solution:
      'Plataforma SaaS multi-tenant de gestión contable y facturación con alertas automatizadas vía WhatsApp Business API y paneles centralizados por cliente.',
    architecture:
      'Backend modular en Python y Django con aislamiento lógico por organización en PostgreSQL, webhooks asíncronos hacia WhatsApp Business API y registro auditable de eventos.',
    stack: ['Python', 'Django', 'PostgreSQL', 'WhatsApp API'],
    deliverables: [
      'Aislamiento multi-tenant para múltiples empresas y estudios contables',
      'Alertas automáticas de vencimientos y recepción documental por WhatsApp',
      'Trazabilidad estructurada de comprobantes y estados por cliente',
    ],
    featured: true,
  },
  {
    id: 'amaru-optica',
    title: 'Plataforma Amaru Óptica',
    category: 'Ingeniería & Salud',
    status: 'Desarrollo Activo',
    problem:
      'Operación comercial y de equipamiento óptico de seguridad industrial en zonas con conectividad inestable, donde las caídas de red detienen la atención y el registro.',
    solution:
      'Aplicación PWA/SPA offline-first con cola de sincronización local en IndexedDB, triggers PL/pgSQL y cadena de auditoría SHA-256 para trazabilidad inmutable.',
    architecture:
      'Frontend React + TypeScript con persistencia local Dexie.js sincronizado contra API Django 5 / DRF y PostgreSQL 16 con integridad criptográfica a nivel de base de datos.',
    stack: ['Django 5 / DRF', 'PostgreSQL 16', 'React + TypeScript', 'IndexedDB (Dexie.js)'],
    deliverables: [
      'Operación continua sin conexión con sincronización automática al recuperar red',
      'Triggers PL/pgSQL y cadena de auditoría SHA-256 sobre registros críticos',
      'Gestión de órdenes, prescripciones y equipamiento óptico de seguridad',
    ],
    featured: true,
  },
  {
    id: 'inaus-academy-platform',
    title: 'INAUS Academy (Plataforma Educativa)',
    category: 'Producto Propio',
    status: 'En Producción',
    problem:
      'Centralizar formación técnica práctica con acceso freemium, autenticación segura y trazabilidad clara de avance para profesionales de auditoría y tecnología.',
    solution:
      'Monolito modular SaaS con catálogo de programas, autenticación Google OAuth, integración directa con WhatsApp y portales de referencia normativa e ISO.',
    architecture:
      'Aplicación web Django respaldada por PostgreSQL y desplegada en Railway con autenticación delegada OAuth 2.0 y módulos desacoplados por ruta formativa.',
    stack: ['Django', 'PostgreSQL', 'Google OAuth', 'Railway'],
    deliverables: [
      'Catálogo modular de programas técnicos con modelo de acceso freemium',
      'Inicio de sesión seguro vía Google OAuth y seguimiento de progreso',
      'Integración de consultas por WhatsApp y guías de referencia normativa/ISO',
    ],
    featured: true,
    liveUrl: academyUrl(),
  },
  {
    id: 'prototipo-e-loto',
    title: 'Prototipo e-LOTO (Control de Acceso Seguro)',
    category: 'Prototipo Industrial',
    status: 'Prototipo Funcional',
    problem:
      'Necesidad de digitalizar el control de bloqueo y etiquetado (LOTO) en equipos y unidades industriales, reemplazando registros en papel difíciles de auditar.',
    solution:
      'Aplicación móvil Android para validación de acceso seguro a equipos intervenidos, con autenticación centralizada y bitácora estructurada de eventos.',
    architecture:
      'Cliente nativo Android desarrollado en Kotlin con Jetpack Compose, autenticación de operadores mediante Firebase Auth y registro secuencial de bloqueos y liberaciones.',
    stack: ['Kotlin', 'Jetpack Compose', 'Firebase Auth', 'Android'],
    deliverables: [
      'Flujo móvil de verificación de identidad previo al bloqueo/desbloqueo',
      'Registro digital cronológico de intervenciones en unidades industriales',
      'Interfaz limpia diseñada para uso rápido en entorno operativo',
    ],
    featured: false,
  },
];

export function buildProjectContactUrl(projectTitle: string): string {
  const params = new URLSearchParams({
    area: 'Backend SaaS, DevOps Multicloud & PostgreSQL Tuning',
    mensaje: `Hola INAUS, me interesa conocer más sobre "${projectTitle}" y evaluar una demo o solución similar para nuestra operación.`,
  });
  return `/contacto?${params.toString()}`;
}
