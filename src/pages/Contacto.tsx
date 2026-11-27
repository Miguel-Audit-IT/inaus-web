import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { PRIVACY_POLICY_VERSION } from '../context/CookieConsentContext';
import { assetUrl, buildWhatsAppUrl, SITE_LINKS } from '../utils/assets';

export const Contacto: React.FC = () => {
  const [searchParams] = useSearchParams();

  // Minimización de datos: solo campos estrictamente necesarios (sin RUT, dirección ni teléfono obligatorio)
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [jurisdiccion, setJurisdiccion] = useState(
    searchParams.get('jurisdiccion') || 'Operación Binacional (Chile + Bolivia)'
  );
  const [servicio, setServicio] = useState(
    searchParams.get('area') || 'Auditoría Forense, Contabilidad & Compliance Fiscal/Laboral'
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
          '[200 OK] Solicitud transmitida con registro auditable de consentimiento. Responderemos a su correo a la brevedad.'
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
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="copper-badge">PORTAL CLIENTES // PRIVACY BY DESIGN</span>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-5xl">
            Contacto <span className="copper-accent-text">Institucional</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Coordine una evaluación ejecutiva en auditoría, cumplimiento SII/SIN, ingeniería
            Multicloud, ciberseguridad ISO 27001, Hardware Sandbox o ejerza sus{' '}
            <strong>Derechos ARSOP+</strong>.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Form Column */}
          <div className="obsidian-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
              Canal de Solicitud Directa
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Aplicamos minimización de datos (Ley N° 21.719): solo solicitamos la información
              estrictamente necesaria para atender su requerimiento.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                    className="mb-1.5 block font-mono text-[11px] font-bold uppercase text-slate-700 dark:text-slate-300"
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
                    className="w-full rounded-lg border border-alabaster-border bg-alabaster-bg px-3.5 py-2.5 text-sm text-slate-900 focus:border-copper-deep focus:outline-none dark:border-[rgba(227,195,157,0.18)] dark:bg-obsidian-bg dark:text-white dark:focus:border-copper-light"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block font-mono text-[11px] font-bold uppercase text-slate-700 dark:text-slate-300"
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
                    className="w-full rounded-lg border border-alabaster-border bg-alabaster-bg px-3.5 py-2.5 text-sm text-slate-900 focus:border-copper-deep focus:outline-none dark:border-[rgba(227,195,157,0.18)] dark:bg-obsidian-bg dark:text-white dark:focus:border-copper-light"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="jurisdiccion"
                    className="mb-1.5 block font-mono text-[11px] font-bold uppercase text-slate-700 dark:text-slate-300"
                  >
                    Jurisdicción / Nodo
                  </label>
                  <select
                    id="jurisdiccion"
                    value={jurisdiccion}
                    onChange={(e) => setJurisdiccion(e.target.value)}
                    className="w-full rounded-lg border border-alabaster-border bg-alabaster-bg px-3.5 py-2.5 text-sm text-slate-900 focus:border-copper-deep focus:outline-none dark:border-[rgba(227,195,157,0.18)] dark:bg-obsidian-bg dark:text-white dark:focus:border-copper-light"
                  >
                    <option value="Operación Binacional (Chile + Bolivia)">
                      Operación Binacional (Chile + Bolivia)
                    </option>
                    <option value="Chile (SII / IFRS / Ley 21.719)">
                      Chile (SII / IFRS / Ley 21.719)
                    </option>
                    <option value="Bolivia (SIN / NIIF / CAUB)">
                      Bolivia (SIN / NIIF / CAUB)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="servicio"
                    className="mb-1.5 block font-mono text-[11px] font-bold uppercase text-slate-700 dark:text-slate-300"
                  >
                    Motivo / Servicio
                  </label>
                  <select
                    id="servicio"
                    value={servicio}
                    onChange={(e) => setServicio(e.target.value)}
                    className="w-full rounded-lg border border-alabaster-border bg-alabaster-bg px-3.5 py-2.5 text-sm text-slate-900 focus:border-copper-deep focus:outline-none dark:border-[rgba(227,195,157,0.18)] dark:bg-obsidian-bg dark:text-white dark:focus:border-copper-light"
                  >
                    <option value="Auditoría Forense, Contabilidad & Compliance Fiscal/Laboral">
                      01 / 02 — Auditoría Forense &amp; IFRS/SII/Laboral
                    </option>
                    <option value="Backend SaaS, DevOps Multicloud & PostgreSQL Tuning">
                      03 / 04 — Backend SaaS, Multicloud &amp; PostgreSQL
                    </option>
                    <option value="Ciberseguridad, ITGC, ISO 27001 & Protección de Datos">
                      05 — Ciberseguridad, ITGC &amp; ISO 27001
                    </option>
                    <option value="Hardware Sandbox, Microsoldadura & Recuperación Pericial">
                      06 — Hardware Sandbox &amp; Electrónica Forense
                    </option>
                    <option value="INAUS Academy (Educación Ejecutiva)">
                      INAUS Academy — Admisión a Programas
                    </option>
                    <option value="Solicitud de Privacidad / Derechos ARSOP+">
                      Solicitud de Privacidad / Derechos ARSOP+
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="mensaje"
                  className="mb-1.5 block font-mono text-[11px] font-bold uppercase text-slate-700 dark:text-slate-300"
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
                  className="w-full resize-none rounded-lg border border-alabaster-border bg-alabaster-bg px-3.5 py-2.5 text-sm text-slate-900 focus:border-copper-deep focus:outline-none dark:border-[rgba(227,195,157,0.18)] dark:bg-obsidian-bg dark:text-white dark:focus:border-copper-light"
                />
              </div>

              {/* Checkboxes Granulares (ambos desmarcados por defecto) */}
              <div className="space-y-3 rounded-xl border border-alabaster-border bg-alabaster-bg p-4 dark:border-[rgba(227,195,157,0.14)] dark:bg-obsidian-bg">
                <div className="flex items-start gap-2.5">
                  <input
                    id="consent-service"
                    type="checkbox"
                    checked={consentService}
                    onChange={(e) => setConsentService(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-copper-deep dark:accent-copper-metallic"
                  />
                  <label
                    htmlFor="consent-service"
                    className="text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <span className="font-semibold text-copper-deep dark:text-copper-light">
                      [Obligatorio]
                    </span>{' '}
                    He leído y acepto la{' '}
                    <Link
                      to="/legales"
                      className="font-semibold text-copper-deep underline underline-offset-2 dark:text-copper-light"
                    >
                      Política de Privacidad
                    </Link>{' '}
                    para la gestión de mi consulta técnica.
                  </label>
                </div>

                <div className="flex items-start gap-2.5 border-t border-alabaster-border pt-3 dark:border-[rgba(227,195,157,0.1)]">
                  <input
                    id="consent-marketing"
                    type="checkbox"
                    checked={consentMarketing}
                    onChange={(e) => setConsentMarketing(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-copper-deep dark:accent-copper-metallic"
                  />
                  <label
                    htmlFor="consent-marketing"
                    className="text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                  >
                    <span className="font-semibold">[Opcional]</span> Autorizo recibir boletines
                    técnicos, novedades de INAUS Academy y comunicaciones comerciales.
                  </label>
                </div>
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2 rounded-xl border p-3.5 font-mono text-xs ${
                    status === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                      : 'border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-400'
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

              <button
                type="submit"
                disabled={status === 'submitting' || !consentService}
                className="btn-copper-primary w-full py-3 text-xs disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {status === 'submitting' ? 'TRANSMITIENDO SOLICITUD...' : 'ENVIAR SOLICITUD AL SISTEMA'}
              </button>
            </form>
          </div>

          {/* Info Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="obsidian-card overflow-hidden rounded-2xl p-3">
              <img
                loading="lazy"
                src={assetUrl('img/tech_terminal.png')}
                alt="Terminal de Operaciones INAUS"
                className="h-52 w-full rounded-xl object-cover"
              />
            </div>

            <div className="obsidian-card space-y-4 rounded-2xl p-6">
              <div className="flex items-center gap-3 border-b border-alabaster-border pb-4 dark:border-[rgba(227,195,157,0.12)]">
                <img
                  loading="lazy"
                  src={assetUrl('img/miguel_perfil.jpg')}
                  alt="Miguel Angel Jorge C."
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-[#F5F5F7]">
                    Miguel Angel Jorge C.
                  </p>
                  <p className="font-mono text-[11px] text-copper-deep dark:text-copper-light">
                    Socio Director · Atención Directa
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-deep dark:text-copper-light" />
                  <div>
                    <span className="block font-semibold text-slate-900 dark:text-[#F5F5F7]">
                      Hub Industrial (Chile)
                    </span>
                    <span className="text-xs text-slate-600 dark:text-slate-400">
                      Calama — Antofagasta, Chile
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-deep dark:text-copper-light" />
                  <div>
                    <span className="block font-semibold text-slate-900 dark:text-[#F5F5F7]">
                      Sede Central (Bolivia)
                    </span>
                    <span className="text-xs text-slate-600 dark:text-slate-400">
                      La Paz, Bolivia — Gobernanza Financiera
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-copper-deep dark:text-copper-light" />
                  <span className="font-mono text-xs text-slate-700 dark:text-slate-300">
                    {SITE_LINKS.email}
                  </span>
                </div>
              </div>

              <div className="grid gap-2.5 pt-2">
                <a
                  href={buildWhatsAppUrl('CL', 'Hola INAUS Chile, solicito agendar una consultoría ejecutiva.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper-outline w-full py-2.5 text-xs"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-emerald-500" />
                  WhatsApp Chile (+56 9 2624 4266)
                </a>
                <a
                  href={buildWhatsAppUrl('BO', 'Hola INAUS Bolivia, solicito agendar una consultoría ejecutiva.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper-outline w-full py-2.5 text-xs"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-emerald-500" />
                  WhatsApp Bolivia (+591 6707 6448)
                </a>
              </div>

              <div className="flex items-center gap-2 pt-2 font-mono text-[11px] text-slate-500">
                <ShieldCheck className="h-4 w-4 text-copper-deep dark:text-copper-light" />
                Versión Política: {PRIVACY_POLICY_VERSION} · Ley N° 21.719
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
