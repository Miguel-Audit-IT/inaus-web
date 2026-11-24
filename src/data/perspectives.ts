export interface PerspectiveArticle {
  id: string;
  tag: string;
  title: string;
  readTime: string;
  date: string;
  summary: string;
  keyTakeaways: string[];
  body: string[];
}

export const PERSPECTIVE_ARTICLES: PerspectiveArticle[] = [
  {
    id: 'fin-del-muestreo-auditoria-4',
    tag: 'AUDITORÍA 4.0',
    title: 'El Fin del Muestreo: Auditoría Algorítmica del 100% en Operaciones Mineras',
    readTime: '6 min lectura',
    date: 'Q4 2026',
    summary:
      'Cómo los motores relacionales en PostgreSQL y scripts forenses en Python sustituyen el muestreo estadístico tradicional por cobertura transaccional completa bajo NIA 315.',
    keyTakeaways: [
      'Validación del 100% de asientos diarios (>80,000 registros mensuales) sin impacto en producción.',
      'Detección temprana de asientos fuera de horario, duplicidades y rupturas de correlatividad fiscal.',
      'Trazabilidad reproducible para fiscalizaciones simultáneas ante el SII (Chile) y el SIN (Bolivia).',
    ],
    body: [
      'Durante décadas, la auditoría financiera tradicional descansó en muestras estadísticas acotadas debido a las limitaciones de procesamiento manual. En operaciones industriales y mineras de alto volumen, ese enfoque deja amplias zonas grises expuestas a errores materiales o fraude interno.',
      'Al trasladar las pruebas sustantivas directamente a motores relacionales PostgreSQL optimizados y pipelines analíticos en Python, es posible cruzar la totalidad de los libros diarios, auxiliares tributarios y registros de ERP en segundos.',
      'Este paradigma no reemplaza el juicio profesional del Contador Auditor colegiado: lo potencia con evidencia determinista y auditable, elevando la Fe Pública a un estándar verificable mediante código.',
    ],
  },
  {
    id: 'ley-21719-itgc-iso27001',
    tag: 'CIBERSEGURIDAD & COMPLIANCE',
    title: 'Ley N° 21.719 en Chile e ISO 27001: Convergencia entre Privacidad y Controles ITGC',
    readTime: '7 min lectura',
    date: 'Q4 2026',
    summary:
      'Guía ejecutiva para directorios y gerencias de TI sobre cómo integrar el cumplimiento de la nueva Ley de Protección de Datos Personales de Chile con controles generales de TI.',
    keyTakeaways: [
      'La Ley N° 21.719 exige licitud demostrable, gestión formal de derechos ARCOP y gobernanza en transferencias internacionales.',
      'Los controles ITGC (gestión de accesos, cambios y respaldos) son la base técnica que hace auditable el cumplimiento legal.',
      'Un enfoque unificado evita duplicar auditorías entre compliance legal, seguridad de la información y auditoría financiera.',
    ],
    body: [
      'La entrada en vigencia de la Ley N° 21.719 transforma la protección de datos personales en Chile de un requisito declarativo a una obligación auditable con régimen sancionatorio proporcional.',
      'Las empresas que ya operan plataformas SaaS, ERPs en la nube o flujos de datos binacionales deben mapear exactamente dónde residen los datos personales, bajo qué base de licitud se capturan y qué proveedores internacionales (formularios, analítica, nube) intervienen en su tratamiento.',
      'Desde INAUS Technologies abordamos esta transición integrando controles de ISO/IEC 27001 y pruebas ITGC directamente en la arquitectura de software, reduciendo la fricción operativa y blindando la continuidad del negocio.',
    ],
  },
  {
    id: 'inmutabilidad-nube-hibrida-postgresql',
    tag: 'MULTICLOUD & DATA',
    title: 'Inmutabilidad en la Nube Híbrida: PostgreSQL Enterprise y Contenedores Auditables',
    readTime: '5 min lectura',
    date: 'Q3 2026',
    summary:
      'Patrones de arquitectura sobre AWS RDS, Microsoft Azure y Docker para preservar la integridad forense de registros financieros y lograr alta disponibilidad real.',
    keyTakeaways: [
      'Separación estricta de ambientes mediante despliegues inmutables en Docker y pipelines CI/CD trazables.',
      'Optimización de consultas críticas en PostgreSQL (índices compuestos, particionamiento y EXPLAIN ANALYZE).',
      'Estrategia de respaldo geo-redundante diseñada para escenarios de desastre industrial y auditoría externa.',
    ],
    body: [
      'Migrar sistemas contables o ERPs a la nube sin gobernanza técnica multiplica la superficie de riesgo. La alta disponibilidad real exige diseñar desde el primer día la resiliencia de la base de datos, el control de cambios y la preservación inmutable de los registros históricos.',
      'Mediante contenedores Docker reproducibles, réplicas de lectura en AWS RDS y políticas de retención WORM en almacenamiento corporativo, garantizamos que la información financiera permanezca íntegra y disponible incluso bajo picos de carga o incidentes críticos.',
    ],
  },
];
