import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { PRIVACY_POLICY_VERSION } from '../context/CookieConsentContext';
import { SeoHead } from '../components/common/SeoHead';
import { CLIENT_PROFILES } from '../data/pillars';
import { assetUrl, buildWhatsAppUrl, SITE_LINKS } from '../utils/assets';

export const Contacto: React.FC = () => {
  const [searchParams] = useSearchParams();

  // Minimización de datos (Ley N° 21.719): solo campos estrictamente necesarios
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [jurisdiccion, setJurisdiccion] = useState(
    searchParams.get('jurisdiccion') || 'Operación Binacional (Chile + Bolivia)'
  );
  const [servicio, setServicio] = useState(
    searchParams.get('area') || 'Contabilidad y Análisis Tributario'
  );
  const [mensaje, setMensaje] = useState(searchParams.get('mensaje') || '');

  // Checkboxes granulares desmarcados por defecto (Privacy by Design - Ley N° 21.719)
  const [consentService, setConsentService] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [gotcha, setGotcha] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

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
        jurisdiccion,
        servicio,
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

  return (
    <div className="py-14">
      <SeoHead
        title="Conversemos sobre tu Proceso — Contacto Directo"
        description="Contacta a INAUS Technologies en Calama y Antofagasta o Bolivia para evaluar tu proyecto de software, digitalización, servicios TI o derechos ARSOP+."
        path="/contacto"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68868] dark:text-[#E3C39D]">
            Contacto · Privacidad desde el Diseño
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-[#071739] dark:text-[#F8FAFC] sm:text-5xl">
            Contacto <span className="italic text-[#A68868] dark:text-[#E3C39D]">Institucional</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4B6382] dark:text-[#CDD5DB]">
            Coordine una evaluación ejecutiva en auditoría, cumplimiento SII/SIN, ingeniería
            Multicloud, ciberseguridad ISO 27001, Hardware Sandbox o ejerza sus{' '}
            <strong>Derechos ARSOP+</strong>.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Columna Formulario */}
          <div className="obsidian-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-serif text-2xl font-medium text-[#071739] dark:text-[#F8FAFC]">
              Cuéntenos en qué podemos ayudarle
            </h2>
            <p className="mt-1 text-xs text-[#4B6382] dark:text-[#A4B5C4]">
              Respetamos su privacidad desde el primer contacto (Ley N° 21.719): solo le pedimos
              los datos estrictamente necesarios para responderle.
            </p>

            {/* Acceso rápido por los 3 perfiles de cliente */}
            <div className="mt-5">
              <span className="mb-2 block text-xs font-semibold text-[#071739] dark:text-[#CDD5DB]">
                Seleccione su necesidad principal:
              </span>
              <div className="grid gap-2 sm:grid-cols-3">
                {CLIENT_PROFILES.map((profile) => {
                  const active = servicio === profile.areaValue;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => {
                        setServicio(profile.areaValue);
                        if (!mensaje.trim()) {
                          setMensaje(profile.defaultMessage);
                        }
                      }}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#071739] bg-[#071739] text-white dark:border-[#E3C39D] dark:bg-[#E3C39D] dark:text-[#071739]'
                          : 'border-[#CDD5DB] bg-[#F8FAFC] text-[#071739] hover:border-[#A68868] dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#CDD5DB] dark:hover:border-[#E3C39D]'
                      }`}
                    >
                      {profile.title}
                    </button>
                  );
                })}
              </div>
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
                    placeholder="nombre@empresa.cl"
                    className="w-full rounded-lg border border-[#CDD5DB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071739] placeholder:text-[#4B6382]/60 focus:border-[#071739] focus:outline-none dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#F8FAFC] dark:placeholder:text-[#A4B5C4]/60 dark:focus:border-[#E3C39D]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="jurisdiccion"
                    className="mb-1.5 block text-xs font-semibold text-[#071739] dark:text-[#CDD5DB]"
                  >
                    País de operación
                  </label>
                  <select
                    id="jurisdiccion"
                    value={jurisdiccion}
                    onChange={(e) => setJurisdiccion(e.target.value)}
                    className="w-full truncate rounded-lg border border-[#CDD5DB] bg-[#F8FAFC] py-2.5 pl-3.5 pr-10 text-sm text-[#071739] focus:border-[#071739] focus:outline-none dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#F8FAFC] dark:focus:border-[#E3C39D]"
                  >
                    <option value="Operación Binacional (Chile + Bolivia)">
                      Binacional (CL + BO)
                    </option>
                    <option value="Chile (SII / IFRS / Ley 21.719)">Chile (SII / IFRS)</option>
                    <option value="Bolivia (SIN / NIIF / CAUB)">Bolivia (SIN / NIIF)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="servicio"
                    className="mb-1.5 block text-xs font-semibold text-[#071739] dark:text-[#CDD5DB]"
                  >
                    Motivo / Servicio
                  </label>
                  <select
                    id="servicio"
                    value={servicio}
                    onChange={(e) => setServicio(e.target.value)}
                    className="w-full truncate rounded-lg border border-[#CDD5DB] bg-[#F8FAFC] py-2.5 pl-3.5 pr-10 text-sm text-[#071739] focus:border-[#071739] focus:outline-none dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#F8FAFC] dark:focus:border-[#E3C39D]"
                  >
                    <option value="Contabilidad y Outsourcing Contable">
                      Contabilidad y Outsourcing Contable
                    </option>
                    <option value="Análisis Tributario">Análisis Tributario</option>
                    <option value="Auditoría (Operativa, Forense o de Sistemas)">
                      Auditoría (Operativa, Forense o de Sistemas)
                    </option>
                    <option value="Sistema Listo o Desarrollo a la Medida (Área de Desarrollo Informático)">
                      Sistema Listo o Desarrollo a la Medida (Área de Desarrollo Informático)
                    </option>
                    <option value="Contabilidad y Análisis Tributario">
                      Contabilidad y Análisis Tributario
                    </option>
                    <option value="Sistema / Software (Listo o a la Medida)">
                      Sistema / Software (Listo o a la Medida)
                    </option>
                    <option value="Auditoría Forense, Contabilidad & Compliance Fiscal/Laboral">
                      Auditoría &amp; Cumplimiento Fiscal
                    </option>
                    <option value="Backend SaaS, DevOps Multicloud & PostgreSQL Tuning">
                      Desarrollo Informático, Cloud &amp; Datos
                    </option>
                    <option value="Ciberseguridad, ITGC, ISO 27001 & Protección de Datos">
                      Ciberseguridad &amp; ISO 27001
                    </option>
                    <option value="Hardware Sandbox, Microsoldadura & Recuperación Pericial">
                      INAUS Lab (Electrónica)
                    </option>
                    <option value="INAUS Academy (Educación Ejecutiva)">
                      INAUS Academy (Admisión)
                    </option>
                    <option value="Solicitud de Privacidad / Derechos ARSOP+">
                      Privacidad / Derechos ARSOP+
                    </option>
                  </select>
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
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="Describa su consulta técnica o solicitud de derechos ARSOP+..."
                  className="w-full resize-none rounded-lg border border-[#CDD5DB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071739] placeholder:text-[#4B6382]/60 focus:border-[#071739] focus:outline-none dark:border-[rgba(205,213,219,0.2)] dark:bg-[#071739] dark:text-[#F8FAFC] dark:placeholder:text-[#A4B5C4]/60 dark:focus:border-[#E3C39D]"
                />
              </div>

              {/* Checkboxes Granulares (ambos desmarcados por defecto) */}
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
                  className={`flex items-start gap-2 rounded-xl border p-3.5 text-xs ${
                    status === 'success'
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

              <div>
                <button
                  type="submit"
                  disabled={status === 'submitting' || !consentService}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 font-sans text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#A68868] ${
                    consentService && status !== 'submitting'
                      ? 'bg-[#071739] text-white shadow-md hover:bg-[#0C214D] dark:bg-[#E3C39D] dark:text-[#071739] dark:hover:bg-[#A68868]'
                      : 'cursor-not-allowed bg-[#071739]/60 text-white opacity-50 dark:bg-[#E3C39D]/50 dark:text-[#071739]'
                  }`}
                >
                  {status === 'submitting'
                    ? 'Enviando solicitud...'
                    : 'Solicitar Evaluación Ejecutiva'}
                  <ArrowRight className="h-4 w-4" />
                </button>
                {!consentService && (
                  <p className="mt-2 text-center text-xs text-[#4B6382] dark:text-[#A4B5C4]">
                    Acepte la Política de Privacidad para habilitar el envío
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Columna Información */}
          <div className="space-y-6 lg:col-span-5">
            <div className="obsidian-card overflow-hidden rounded-2xl p-3">
              <img
                loading="lazy"
                src={assetUrl('img/tech_terminal.png')}
                alt="Operaciones y Consultoría INAUS"
                className="h-52 w-full rounded-xl object-cover"
              />
            </div>

            <div className="obsidian-card space-y-4 rounded-2xl p-6">
              <div className="flex items-center gap-3 border-b border-[#CDD5DB] pb-4 dark:border-[rgba(205,213,219,0.14)]">
                <img
                  loading="lazy"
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
                      Base Operativa y Comercial (Chile)
                    </span>
                    <span className="text-xs text-[#4B6382] dark:text-[#CDD5DB]">
                      Calama — Antofagasta, Chile
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                  <div>
                    <span className="block font-semibold text-[#071739] dark:text-[#F8FAFC]">
                      Cobertura Regional (Bolivia)
                    </span>
                    <span className="text-xs text-[#4B6382] dark:text-[#CDD5DB]">
                      La Paz, Bolivia — Respaldo Auditoría &amp; Contabilidad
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

              <div className="grid gap-2.5 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'CL',
                    'Hola INAUS Chile, solicito agendar una consultoría ejecutiva.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper-outline w-full py-2.5 text-xs"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  WhatsApp Chile (+56 9 2624 4266)
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'BO',
                    'Hola INAUS Bolivia, solicito agendar una consultoría ejecutiva.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper-outline w-full py-2.5 text-xs"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  WhatsApp Bolivia (+591 6707 6448)
                </a>
              </div>

              <div className="flex items-center gap-2 pt-2 text-xs text-[#4B6382] dark:text-[#A4B5C4]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#A68868] dark:text-[#E3C39D]" />
                Política{' '}
                <span className="font-mono text-xs">{PRIVACY_POLICY_VERSION}</span> · Ley N° 21.719
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
