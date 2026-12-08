import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Code2,
  Cpu,
  Mail,
  MapPin,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { PRIVACY_POLICY_VERSION } from '../context/CookieConsentContext';
import { SeoHead } from '../components/common/SeoHead';
import { assetUrl, buildWhatsAppUrl, SITE_LINKS } from '../utils/assets';

type ContactAreaId = 'auditoria' | 'software' | 'lab' | 'general';

interface AreaConfig {
  id: ContactAreaId;
  title: string;
  subtitle: string;
  formEyebrow: string;
  icon: React.ComponentType<{ className?: string }>;
  subLabel: string;
  subOptions: { value: string; label: string }[];
  defaultCountry: string;
  countryOptions: { value: string; label: string }[];
  submitLabel: string;
  whatsappLabel: string;
  whatsappNode: 'CL' | 'BO';
  defaultMessage: string;
  messagePlaceholder: string;
  emailPlaceholder: string;
}

const EXECUTIVE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const AREA_CONFIGS: Record<ContactAreaId, AreaConfig> = {
  auditoria: {
    id: 'auditoria',
    title: 'Contabilidad y Auditoría',
    subtitle: 'Bolivia · CAUB / CAULP',
    formEyebrow: 'Formulario dedicado · Contabilidad, Tributos y Auditoría (Bolivia)',
    icon: Calculator,
    subLabel: 'Servicio requerido',
    subOptions: [
      { value: 'Empresa / Inicio', label: 'Empresa / Inicio' },
      {
        value: 'Contabilidad y Análisis Tributario',
        label: 'Contabilidad y Análisis Tributario',
      },
      {
        value: 'Auditoría Operativa, Forense o de Sistemas',
        label: 'Auditoría Operativa, Forense o de Sistemas',
      },
    ],
    defaultCountry: 'Bolivia (Remoto Digital / La Paz)',
    countryOptions: [
      { value: 'Bolivia (Remoto Digital / La Paz)', label: 'Bolivia (Remoto Digital / La Paz)' },
      {
        value: 'Empresa Extranjera / Inversionista en Bolivia',
        label: 'Empresa Extranjera / Inversionista en Bolivia',
      },
    ],
    submitLabel: 'Solicitar Evaluación',
    whatsappLabel: 'WhatsApp Bolivia',
    whatsappNode: 'BO',
    defaultMessage:
      'Hola, quiero conversar sobre contabilidad, análisis tributario o auditoría.',
    messagePlaceholder:
      'Cuéntenos brevemente sobre su empresa en Bolivia y el servicio que necesita...',
    emailPlaceholder: 'nombre@empresa.bo',
  },
  software: {
    id: 'software',
    title: 'Desarrollo Informático',
    subtitle: 'Sistemas listos o a la medida',
    formEyebrow: 'Formulario dedicado · Área de Desarrollo Informático',
    icon: Code2,
    subLabel: 'Tipo de solución',
    subOptions: [
      { value: 'Sistema listo para operar', label: 'Sistema listo para operar' },
      { value: 'Desarrollo a la medida', label: 'Desarrollo a la medida' },
      { value: 'Automatización e Integraciones', label: 'Automatización e Integraciones' },
    ],
    defaultCountry: 'Chile (Calama / Nacional)',
    countryOptions: [
      { value: 'Chile (Calama / Nacional)', label: 'Chile (Calama / Nacional)' },
      { value: 'Bolivia (Remoto Digital / La Paz)', label: 'Bolivia (Remoto Digital / La Paz)' },
      { value: 'Operación Binacional (Chile + Bolivia)', label: 'Binacional (Chile + Bolivia)' },
      { value: 'Otro país / Remoto Internacional', label: 'Otro país / Remoto Internacional' },
    ],
    submitLabel: 'Solicitar Evaluación',
    whatsappLabel: 'WhatsApp Desarrollo',
    whatsappNode: 'CL',
    defaultMessage:
      'Hola, quiero consultar por un sistema listo o un desarrollo a la medida.',
    messagePlaceholder:
      'Describa el proceso que desea sistematizar, automatizar o integrar...',
    emailPlaceholder: 'nombre@empresa.cl',
  },
  lab: {
    id: 'lab',
    title: 'INAUS Lab',
    subtitle: 'Equipos y rescate · Calama',
    formEyebrow: 'Formulario dedicado · INAUS Lab (Calama, Chile)',
    icon: Cpu,
    subLabel: 'Tipo de equipo',
    subOptions: [
      { value: 'Smartphone', label: 'Smartphone' },
      { value: 'Laptop / MacBook', label: 'Laptop / MacBook' },
      { value: 'PC / Workstation', label: 'PC / Workstation' },
      { value: 'Rescate de Datos', label: 'Rescate de Datos' },
    ],
    defaultCountry: 'Chile (Calama)',
    countryOptions: [{ value: 'Chile (Calama)', label: 'Chile (Calama)' }],
    submitLabel: 'Agendar Diagnóstico en Lab',
    whatsappLabel: 'WhatsApp Lab',
    whatsappNode: 'CL',
    defaultMessage: 'Hola, quiero coordinar la revisión de mi equipo en INAUS Lab.',
    messagePlaceholder:
      'Indique la marca, modelo exacto del equipo y la falla principal que presenta...',
    emailPlaceholder: 'nombre@correo.cl',
  },
  general: {
    id: 'general',
    title: 'Consulta General / Privacidad',
    subtitle: 'Consultas institucionales y derechos ARSOP+',
    formEyebrow: 'Formulario secundario · Consulta General y Privacidad (Ley N° 21.719)',
    icon: ShieldCheck,
    subLabel: 'Motivo de la consulta',
    subOptions: [
      { value: 'Consulta General', label: 'Consulta General' },
      {
        value: 'Privacidad y datos personales (ARSOP+)',
        label: 'Privacidad y datos personales (ARSOP+)',
      },
      { value: 'INAUS Academy / Capacitación', label: 'INAUS Academy / Capacitación' },
    ],
    defaultCountry: 'Chile (Calama / Nacional)',
    countryOptions: [
      { value: 'Chile (Calama / Nacional)', label: 'Chile (Calama / Nacional)' },
      { value: 'Bolivia (Remoto Digital / La Paz)', label: 'Bolivia (Remoto Digital / La Paz)' },
      { value: 'Operación Binacional (Chile + Bolivia)', label: 'Binacional (Chile + Bolivia)' },
      { value: 'Otro país / Remoto Internacional', label: 'Otro país / Remoto Internacional' },
    ],
    submitLabel: 'Enviar Consulta',
    whatsappLabel: 'WhatsApp Directo',
    whatsappNode: 'CL',
    defaultMessage: 'Hola, me gustaría realizar una consulta general.',
    messagePlaceholder:
      'Describa su consulta general o solicitud de privacidad y datos personales...',
    emailPlaceholder: 'nombre@empresa.cl',
  },
};

const PRIMARY_AREAS: AreaConfig[] = [
  AREA_CONFIGS.auditoria,
  AREA_CONFIGS.software,
  AREA_CONFIGS.lab,
];

const ALL_AREAS: AreaConfig[] = [...PRIMARY_AREAS, AREA_CONFIGS.general];

function resolveInitialFromParams(searchParams: URLSearchParams): {
  area: ContactAreaId;
  subOption: string;
  country: string;
  message: string;
} {
  const rawArea = (searchParams.get('area') || '').toLowerCase();
  const rawSub = (searchParams.get('sub') || '').toLowerCase();
  const rawEquipo = (searchParams.get('equipo') || '').toLowerCase();
  const rawJurisdiccion = (searchParams.get('jurisdiccion') || '').toLowerCase();
  const rawMessage = searchParams.get('mensaje') || '';

  let area: ContactAreaId = 'auditoria';

  if (
    rawArea === 'lab' ||
    rawArea.includes('hardware') ||
    rawArea.includes('microsoldadura') ||
    rawArea.includes('lab') ||
    rawEquipo !== ''
  ) {
    area = 'lab';
  } else if (
    rawArea === 'software' ||
    rawArea.includes('sistema') ||
    rawArea.includes('desarrollo') ||
    rawArea.includes('software') ||
    rawArea.includes('backend') ||
    rawArea.includes('cloud') ||
    rawArea.includes('ciberseguridad')
  ) {
    area = 'software';
  } else if (
    rawArea === 'general' ||
    rawArea.includes('arsop') ||
    rawArea.includes('privacidad') ||
    rawArea.includes('academy')
  ) {
    area = 'general';
  } else if (
    rawArea === 'auditoria' ||
    rawArea.includes('auditor') ||
    rawArea.includes('contabil') ||
    rawArea.includes('tribut') ||
    rawJurisdiccion.includes('bolivia')
  ) {
    area = 'auditoria';
  }

  const config = AREA_CONFIGS[area];
  let subOption = config.subOptions[0].value;

  if (area === 'lab') {
    if (rawEquipo.includes('laptop') || rawEquipo.includes('mac')) {
      subOption = 'Laptop / MacBook';
    } else if (rawEquipo.includes('pc') || rawEquipo.includes('workstation')) {
      subOption = 'PC / Workstation';
    } else if (rawEquipo.includes('micro') || rawEquipo.includes('rescate')) {
      subOption = 'Rescate de Datos';
    } else {
      subOption = 'Smartphone';
    }
  } else if (area === 'auditoria') {
    if (rawSub === 'empresa') {
      subOption = 'Empresa / Inicio';
    } else if (rawSub === 'auditoria' || rawArea.includes('auditor')) {
      subOption = 'Auditoría Operativa, Forense o de Sistemas';
    } else {
      subOption = 'Contabilidad y Análisis Tributario';
    }
  } else if (area === 'software') {
    if (rawSub === 'medida') {
      subOption = 'Desarrollo a la medida';
    } else if (rawSub === 'automatizacion') {
      subOption = 'Automatización e Integraciones';
    } else {
      subOption = 'Sistema listo para operar';
    }
  } else if (area === 'general') {
    if (rawArea.includes('arsop') || rawArea.includes('privacidad')) {
      subOption = 'Privacidad y datos personales (ARSOP+)';
    } else if (rawArea.includes('academy')) {
      subOption = 'INAUS Academy / Capacitación';
    } else {
      subOption = 'Consulta General';
    }
  }

  let country = config.defaultCountry;
  if (area === 'software' || area === 'general') {
    if (rawJurisdiccion.includes('bolivia') && !rawJurisdiccion.includes('chile')) {
      country = 'Bolivia (Remoto Digital / La Paz)';
    } else if (rawJurisdiccion.includes('binacional')) {
      country = 'Operación Binacional (Chile + Bolivia)';
    } else if (rawJurisdiccion.includes('chile')) {
      country = 'Chile (Calama / Nacional)';
    }
  }

  const message = rawMessage.trim() ? rawMessage : config.defaultMessage;

  return { area, subOption, country, message };
}

export const Contacto: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [searchParams] = useSearchParams();

  const initial = resolveInitialFromParams(searchParams);

  // Minimización de datos (Ley N° 21.719): solo campos estrictamente necesarios
  const [activeArea, setActiveArea] = useState<ContactAreaId>(initial.area);
  const [subOption, setSubOption] = useState<string>(initial.subOption);
  const [pais, setPais] = useState<string>(initial.country);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState(initial.message);
  const [isMessageCustomized, setIsMessageCustomized] = useState(false);

  // Checkboxes granulares desmarcados por defecto (Privacy by Design - Ley N° 21.719)
  const [consentService, setConsentService] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [gotcha, setGotcha] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  // Sincroniza si cambian los parámetros de la URL al navegar hacia /contacto
  useEffect(() => {
    const resolved = resolveInitialFromParams(searchParams);
    setActiveArea(resolved.area);
    setSubOption(resolved.subOption);
    setPais(resolved.country);
    setMensaje(resolved.message);
    setIsMessageCustomized(false);
  }, [searchParams]);

  const currentConfig = AREA_CONFIGS[activeArea];

  const handleSelectArea = (areaId: ContactAreaId) => {
    const nextConfig = AREA_CONFIGS[areaId];
    setActiveArea(areaId);
    setSubOption(
      areaId === 'auditoria'
        ? 'Contabilidad y Análisis Tributario'
        : nextConfig.subOptions[0].value
    );
    setPais(nextConfig.defaultCountry);
    setStatus('idle');
    setFeedback('');

    // Si el usuario no escribió un texto personalizado (o lo dejó vacío), actualiza al mensaje base del área
    if (!isMessageCustomized || !mensaje.trim()) {
      setMensaje(nextConfig.defaultMessage);
      setIsMessageCustomized(false);
    }
  };

  const handleMessageChange = (value: string) => {
    setMensaje(value);
    const trimmed = value.trim();
    if (!trimmed) {
      setIsMessageCustomized(false);
      return;
    }
    const matchesAnyDefault = ALL_AREAS.some((cfg) => cfg.defaultMessage === trimmed);
    setIsMessageCustomized(!matchesAnyDefault);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (gotcha) return;

    if (!consentService) {
      setStatus('error');
      setFeedback(
        'Debe aceptar la Política de Privacidad para gestionar su consulta técnica (Ley N° 21.719).'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const payload = {
        nombre: nombre.trim(),
        email: email.trim(),
        area: currentConfig.title,
        detalle_area: subOption,
        jurisdiccion: pais,
        servicio: `${currentConfig.title} — ${subOption}`,
        message: mensaje.trim(),
        // Log de auditoría inmutable para cumplimiento Ley N° 21.719
        consent_timestamp_utc: new Date().toISOString(),
        privacy_policy_version: PRIVACY_POLICY_VERSION,
        consent_service_inquiry: true,
        consent_marketing: consentMarketing,
      };

      const response = await fetch(SITE_LINKS.formspree, {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('success');
        setFeedback(
          'Solicitud transmitida exitosamente con registro auditable de consentimiento. Responderemos a su correo a la brevedad.'
        );
        setNombre('');
        setEmail('');
        setMensaje('');
        setIsMessageCustomized(false);
        setConsentService(false);
        setConsentMarketing(false);
      } else {
        setStatus('error');
        setFeedback(
          'No fue posible procesar el envío. Verifique los campos o contáctenos vía WhatsApp.'
        );
      }
    } catch {
      setStatus('error');
      setFeedback('Error de conectividad de red. Puede contactarnos de inmediato vía WhatsApp.');
    }
  };

  // WhatsApp contextual sincronizado con el área activa, el servicio/equipo y el país seleccionado
  const resolvedWhatsAppNode: 'CL' | 'BO' =
    activeArea === 'auditoria'
      ? 'BO'
      : activeArea === 'lab'
        ? 'CL'
        : pais.toLowerCase().includes('bolivia') && !pais.toLowerCase().includes('chile')
          ? 'BO'
          : 'CL';

  const contextualWhatsAppMessage = (() => {
    if (activeArea === 'lab') {
      return `Hola INAUS Lab, quiero coordinar la revisión de mi equipo (${subOption}) en Calama.`;
    }
    if (activeArea === 'auditoria') {
      return `Hola INAUS Bolivia, quiero consultar por ${subOption} (${pais}).`;
    }
    if (activeArea === 'software') {
      return `Hola INAUS, quiero consultar por ${subOption} en el Área de Desarrollo Informático (${pais}).`;
    }
    return `Hola INAUS, me gustaría realizar una consulta sobre ${subOption}.`;
  })();

  const contextualWhatsAppHref = buildWhatsAppUrl(resolvedWhatsAppNode, contextualWhatsAppMessage);

  return (
    <div className="hyphens-none break-normal py-14">
      <SeoHead
        title="Contacto Institucional — Evaluación Directa y Confidencial"
        description="Contacta a INAUS Technologies según el área que necesitas: Contabilidad y Auditoría en Bolivia, Desarrollo Informático o INAUS Lab en Calama."
        path="/contacto"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXECUTIVE_EASE }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
            Contacto · Privacidad desde el Diseño
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-5xl">
            Contacto{' '}
            <span className="italic text-[#A68868] dark:text-[#E3C39D]">Institucional</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
            Seleccione el área que necesita y le responderemos con una evaluación directa y
            confidencial.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Columna Formulario Dedicado */}
          <div className="obsidian-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]">
              Elija el área de atención
            </h2>
            <p className="mt-1 text-xs text-[#4B6382] dark:text-[#A4B5C4]">
              Cada área despliega solo los campos necesarios para responderle con precisión (Ley N°
              21.719).
            </p>

            {/* Selector Principal de 3 Áreas Dedicadas */}
            <div className="mt-5" role="tablist" aria-label="Área principal de atención">
              <div className="grid gap-2.5 sm:grid-cols-3">
                {PRIMARY_AREAS.map((area) => {
                  const Icon = area.icon;
                  const isActive = activeArea === area.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectArea(area.id)}
                      className={`flex flex-col items-start gap-2.5 rounded-xl border p-3.5 text-left transition-all duration-200 ${
                        isActive
                          ? 'border-[#071739] bg-[#071739] text-white shadow-sm dark:border-[#E3C39D] dark:bg-[#E3C39D] dark:text-[#071739]'
                          : 'border-[#CDD5DB] bg-[#F8FAFC] text-[#071739] hover:border-[#A68868] dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#F8FAFC] dark:hover:border-[#E3C39D]/70'
                      }`}
                    >
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                          isActive
                            ? 'border-white/20 bg-white/10 text-[#E3C39D] dark:border-[#071739]/20 dark:bg-[#071739]/10 dark:text-[#071739]'
                            : 'border-[#CDD5DB] bg-white text-[#A68868] dark:border-[rgba(205,213,219,0.18)] dark:bg-[#0C214D] dark:text-[#E3C39D]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold leading-snug">
                          {area.title}
                        </span>
                        <span
                          className={`mt-0.5 block text-[11px] leading-snug ${isActive
                            ? 'text-[#CDD5DB] dark:text-[#071739]/80'
                            : 'text-[#4B6382] dark:text-[#A4B5C4]'
                            }`}
                        >
                          {area.subtitle}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Acceso secundario discreto para Consulta General / Privacidad */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#CDD5DB]/70 pb-4 text-xs dark:border-[rgba(205,213,219,0.14)]">
              {activeArea === 'general' ? (
                <>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#071739] dark:text-[#E3C39D]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#A68868] dark:text-[#E3C39D]" />
                    Vista activa: Consulta General / Privacidad (ARSOP+)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectArea('auditoria')}
                    className="font-semibold text-[#A68868] underline underline-offset-2 transition-colors hover:text-[#071739] dark:text-[#E3C39D] dark:hover:text-white"
                  >
                    Volver a las 3 áreas principales
                  </button>
                </>
              ) : (
                <>
                  <span className="text-[#4B6382] dark:text-[#A4B5C4]">
                    ¿Necesita una consulta general o ejercer derechos de privacidad (ARSOP+)?
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectArea('general')}
                    className="font-semibold text-[#071739] underline decoration-[#A68868] underline-offset-2 transition-colors hover:text-[#A68868] dark:text-[#E3C39D] dark:hover:text-white"
                  >
                    Consulta General / Privacidad
                  </button>
                </>
              )}
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Honeypot anti-spam */}
              <input
                type="text"
                name="_gotcha"
                value={gotcha}
                onChange={(e) => setGotcha(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              {/* Encabezado y campos dedicados del área activa */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeArea}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: EXECUTIVE_EASE }}
                  className="space-y-4"
                >
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A68868] dark:text-[#E3C39D]">
                    {currentConfig.formEyebrow}
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="sub-option"
                        className="mb-1.5 block text-xs font-semibold text-[#071739] dark:text-[#CDD5DB]"
                      >
                        {currentConfig.subLabel}
                      </label>
                      <select
                        id="sub-option"
                        value={subOption}
                        onChange={(e) => setSubOption(e.target.value)}
                        className="w-full truncate rounded-lg border border-[#CDD5DB] bg-[#F8FAFC] py-2.5 pl-3.5 pr-10 text-sm text-[#071739] focus:border-[#071739] focus:outline-none dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#F8FAFC] dark:focus:border-[#E3C39D]"
                      >
                        {currentConfig.subOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="pais"
                        className="mb-1.5 block text-xs font-semibold text-[#071739] dark:text-[#CDD5DB]"
                      >
                        {activeArea === 'lab'
                          ? 'Atención presencial'
                          : activeArea === 'auditoria'
                            ? 'Modalidad en Bolivia'
                            : 'País / Modalidad'}
                      </label>
                      {activeArea === 'lab' ? (
                        <div
                          id="pais"
                          className="flex items-center gap-2 rounded-lg border border-[#A68868]/45 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#071739] dark:border-[#E3C39D]/40 dark:bg-[#071739] dark:text-[#F8FAFC]"
                        >
                          <MapPin className="h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                          <span>Calama, Chile</span>
                        </div>
                      ) : (
                        <select
                          id="pais"
                          value={pais}
                          onChange={(e) => setPais(e.target.value)}
                          className="w-full truncate rounded-lg border border-[#CDD5DB] bg-[#F8FAFC] py-2.5 pl-3.5 pr-10 text-sm text-[#071739] focus:border-[#071739] focus:outline-none dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#F8FAFC] dark:focus:border-[#E3C39D]"
                        >
                          {currentConfig.countryOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nombre"
                    className="mb-1.5 block text-xs font-semibold text-[#071739] dark:text-[#CDD5DB]"
                  >
                    Nombre *
                  </label>
                  <input
                    id="nombre"
                    type="text"
                    required
                    maxLength={100}
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Nombre y Apellido"
                    className="w-full rounded-lg border border-[#CDD5DB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071739] placeholder:text-[#4B6382]/60 focus:border-[#071739] focus:outline-none dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#F8FAFC] dark:placeholder:text-[#A4B5C4]/60 dark:focus:border-[#E3C39D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-semibold text-[#071739] dark:text-[#CDD5DB]"
                  >
                    Correo Electrónico *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={currentConfig.emailPlaceholder}
                    className="w-full rounded-lg border border-[#CDD5DB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071739] placeholder:text-[#4B6382]/60 focus:border-[#071739] focus:outline-none dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#F8FAFC] dark:placeholder:text-[#A4B5C4]/60 dark:focus:border-[#E3C39D]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="mensaje"
                  className="mb-1.5 block text-xs font-semibold text-[#071739] dark:text-[#CDD5DB]"
                >
                  Mensaje *
                </label>
                <textarea
                  id="mensaje"
                  required
                  rows={4}
                  maxLength={2000}
                  value={mensaje}
                  onChange={(e) => handleMessageChange(e.target.value)}
                  placeholder={currentConfig.messagePlaceholder}
                  className="w-full resize-none rounded-lg border border-[#CDD5DB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071739] placeholder:text-[#4B6382]/60 focus:border-[#071739] focus:outline-none dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#F8FAFC] dark:placeholder:text-[#A4B5C4]/60 dark:focus:border-[#E3C39D]"
                />
              </div>

              {/* Checkboxes Granulares (ambos desmarcados por defecto - Ley N° 21.719) */}
              <div className="space-y-3 rounded-xl border border-[#CDD5DB] bg-[#F8FAFC] p-4 dark:border-[rgba(205,213,219,0.16)] dark:bg-[#071739]">
                <div className="flex items-start gap-2.5">
                  <input
                    id="consent-service"
                    type="checkbox"
                    checked={consentService}
                    onChange={(e) => setConsentService(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#071739] dark:accent-[#E3C39D]"
                  />
                  <label
                    htmlFor="consent-service"
                    className="text-xs leading-relaxed text-[#071739] dark:text-[#F8FAFC]"
                  >
                    <span className="font-semibold text-[#A68868] dark:text-[#E3C39D]">
                      [Obligatorio]
                    </span>{' '}
                    He leído y acepto la{' '}
                    <Link
                      to="/legales"
                      className="font-semibold text-[#071739] underline decoration-[#A68868] underline-offset-2 dark:text-[#E3C39D]"
                    >
                      Política de Privacidad
                    </Link>{' '}
                    para la gestión de mi consulta técnica.
                  </label>
                </div>

                <div className="flex items-start gap-2.5 border-t border-[#CDD5DB] pt-3 dark:border-[rgba(205,213,219,0.12)]">
                  <input
                    id="consent-marketing"
                    type="checkbox"
                    checked={consentMarketing}
                    onChange={(e) => setConsentMarketing(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#071739] dark:accent-[#E3C39D]"
                  />
                  <label
                    htmlFor="consent-marketing"
                    className="text-xs leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]"
                  >
                    <span className="font-semibold">[Opcional]</span> Autorizo recibir boletines
                    técnicos, novedades de INAUS Academy y comunicaciones comerciales.
                  </label>
                </div>
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2 rounded-xl border p-3.5 text-xs ${status === 'success'
                    ? 'border-emerald-600/40 bg-emerald-600/10 text-emerald-800 dark:text-emerald-300'
                    : 'border-red-600/40 bg-red-600/10 text-red-800 dark:text-red-300'
                    }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              {/* Acciones: Envío por Formulario + WhatsApp Contextual del Área */}
              <div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting' || !consentService}
                    className={`group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 font-sans text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#A68868] ${
                      consentService && status !== 'submitting'
                        ? 'bg-[#071739] text-white shadow-md hover:bg-[#0C214D] dark:bg-[#E3C39D] dark:text-[#071739] dark:hover:bg-[#A68868]'
                        : 'cursor-not-allowed bg-[#071739]/60 text-white opacity-50 dark:bg-[#E3C39D]/50 dark:text-[#071739]'
                    }`}
                  >
                    {status === 'submitting' ? 'Enviando solicitud...' : currentConfig.submitLabel}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  <a
                    href={contextualWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-copper-outline min-h-[46px] w-full px-5 py-3 text-sm"
                  >
                    <MessageSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    {currentConfig.whatsappLabel}
                  </a>
                </div>

                {!consentService && (
                  <p className="mt-2 text-xs text-[#4B6382] dark:text-[#A4B5C4]">
                    Acepte la Política de Privacidad para habilitar el envío por formulario, o
                    escríbanos directamente por WhatsApp.
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Columna Información */}
          <div className="space-y-6 lg:col-span-5">
            <div className="obsidian-card space-y-4 rounded-2xl p-6">
              <div className="flex items-center gap-3 border-b border-[#CDD5DB] pb-4 dark:border-[rgba(205,213,219,0.14)]">
                <img
                  src={assetUrl('img/miguel_perfil.jpg')}
                  alt="Miguel Angel Jorge C."
                  className="h-12 w-12 rounded-full object-cover object-top"
                />
                <div>
                  <p className="font-serif text-base font-medium text-[#071739] dark:text-[#F8FAFC]">
                    Miguel Angel Jorge C.
                  </p>
                  <p className="text-xs font-medium text-[#A68868] dark:text-[#E3C39D]">
                    Socio Director · Atención Directa
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                  <div>
                    <span className="block font-semibold text-[#071739] dark:text-[#F8FAFC]">
                      Base Operativa y Lab (Chile)
                    </span>
                    <span className="text-xs text-[#4B6382] dark:text-[#CDD5DB]">
                      Calama — Antofagasta, Chile · +56 9 2624 4266
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                  <div>
                    <span className="block font-semibold text-[#071739] dark:text-[#F8FAFC]">
                      Contabilidad y Auditoría (Bolivia)
                    </span>
                    <span className="text-xs text-[#4B6382] dark:text-[#CDD5DB]">
                      La Paz, Bolivia — Remoto digital o presencial · +591 6707 6448
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                  <span className="text-xs font-medium text-[#071739] dark:text-[#CDD5DB]">
                    {SITE_LINKS.email}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-[#CDD5DB]/70 pt-3 text-xs text-[#4B6382] dark:border-[rgba(205,213,219,0.12)] dark:text-[#A4B5C4]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                Política{' '}
                <span className="font-mono text-xs">{PRIVACY_POLICY_VERSION}</span> · Ley N° 21.719
              </div>
            </div>

            {/* Bloque sobrio de Compromiso de Atención */}
            <div className="rounded-2xl border border-[#E3C39D]/30 bg-[#071739] p-6 text-[#F8FAFC] dark:bg-[#0C214D]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C39D]">
                Compromiso de Atención
              </p>
              <h3 className="mt-2 font-serif text-xl font-medium text-[#F8FAFC]">
                Criterio profesional desde el primer contacto
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#CDD5DB]">
                {[
                  'Respuesta directa sin intermediarios',
                  'Confidencialidad desde el primer contacto',
                  'Alcance claro antes de iniciar',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E3C39D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
