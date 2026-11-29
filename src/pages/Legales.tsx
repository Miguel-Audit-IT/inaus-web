import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Cookie,
  FileText,
  Globe,
  Lock,
  Mail,
  Scale,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { PRIVACY_POLICY_VERSION, useCookieConsent } from '../context/CookieConsentContext';
import { SeoHead } from '../components/common/SeoHead';
import { assetUrl, SITE_LINKS } from '../utils/assets';

export const Legales: React.FC = () => {
  const { openSettings } = useCookieConsent();

  return (
    <div className="py-14">
      <SeoHead
        title="Política de Privacidad y Cumplimiento Ley N° 21.719"
        description="Política de privacidad transparente conforme al Art. 14 ter de la Ley N° 21.719 (Chile), gestión de cookies, transferencias internacionales y derechos ARSOP+."
        path="/legales"
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="copper-badge">
            ART. 14 TER · LEY N° 21.719 (CHILE) // VERSIÓN {PRIVACY_POLICY_VERSION}
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-5xl">
            Política de Privacidad &amp; <span className="copper-accent-text">Aviso Legal</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Documento transparente y auditable redactado conforme al principio de{' '}
            <strong>Privacidad desde el Diseño (Privacy by Design)</strong>, el{' '}
            <strong>Artículo 14 ter de la Ley N° 21.719 de Protección de Datos Personales de Chile</strong>{' '}
            y el código de ética profesional del Colegio de Auditores de Bolivia (CAUB).
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {/* 1. Identificación del Responsable */}
            <section className="obsidian-card rounded-2xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                <FileText className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                1. Identificación del Responsable del Tratamiento
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <strong className="text-slate-900 dark:text-[#F5F5F7]">Responsable:</strong> INAUS
                  Technologies &amp; INAUS Academy — Miguel Angel Jorge C.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-[#F5F5F7]">
                    Canal Oficial de Privacidad:
                  </strong>{' '}
                  <a
                    href={`mailto:${SITE_LINKS.email}?subject=Derechos%20ARSOP%2B`}
                    className="font-mono text-copper-deep underline underline-offset-2 dark:text-copper-light"
                  >
                    {SITE_LINKS.email}
                  </a>
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-[#F5F5F7]">Nodos Operativos:</strong>{' '}
                  Calama / Antofagasta (Chile) y La Paz (Bolivia).
                </li>
              </ul>
            </section>

            {/* 2. Finalidad y Base Legal */}
            <section className="obsidian-card rounded-2xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                <Scale className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                2. Finalidad del Tratamiento y Base Legal
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                <p>
                  Solo recopilamos datos estrictamente necesarios (Nombre, Correo Electrónico,
                  Jurisdicción/Servicio y Mensaje), sin solicitar RUT, dirección domiciliaria ni
                  teléfono obligatorio:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong className="text-slate-900 dark:text-[#F5F5F7]">
                      Gestión de consultas técnicas y comerciales:
                    </strong>{' '}
                    Base legal de <em>medidas precontractuales</em> solicitadas por el titular y
                    consentimiento expreso registrado con marca de tiempo UTC.
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-[#F5F5F7]">
                      Analítica web agregada (Google Analytics 4):
                    </strong>{' '}
                    Base legal de <em>consentimiento expreso, previo y revocable</em>. Permanece
                    bloqueada por defecto hasta aceptación explícita.
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-[#F5F5F7]">
                      Boletines técnicos y novedades de INAUS Academy:
                    </strong>{' '}
                    Base legal de <em>consentimiento expreso independiente y opcional</em>,
                    desmarcado por defecto y revocable en cualquier momento.
                  </li>
                </ul>
              </div>
            </section>

            {/* 3. Plazo de Conservación */}
            <section className="obsidian-card rounded-2xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                <Clock className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                3. Plazo de Conservación
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Los datos derivados de consultas técnicas o cotizaciones se conservan por un{' '}
                <strong className="text-slate-900 dark:text-[#F5F5F7]">
                  plazo máximo de 12 a 24 meses
                </strong>{' '}
                desde la última interacción activa, o{' '}
                <strong className="text-slate-900 dark:text-[#F5F5F7]">
                  hasta que el titular solicite su supresión
                </strong>{' '}
                (lo que ocurra primero), salvo obligación legal de resguardo tributario o
                contractual vigente.
              </p>
            </section>

            {/* 4. Destinatarios y Transferencias Internacionales */}
            <section className="obsidian-card rounded-2xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                <Globe className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                4. Destinatarios y Transferencias Internacionales (EE. UU.)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                No vendemos ni cedemos datos a terceros con fines publicitarios. Para la operación
                técnica del portal utilizamos los siguientes encargados ubicados en{' '}
                <strong>Estados Unidos</strong>:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <strong className="text-slate-900 dark:text-[#F5F5F7]">
                    GitHub Pages (GitHub Inc. / Microsoft):
                  </strong>{' '}
                  Alojamiento estático del sitio web bajo cifrado HTTPS.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-[#F5F5F7]">Formspree Inc.:</strong>{' '}
                  Recepción y enrutamiento de los formularios enviados voluntariamente desde el
                  Portal de Contacto.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-[#F5F5F7]">
                    Google LLC (Google Analytics 4):
                  </strong>{' '}
                  Analítica web activada <em>únicamente</em> tras consentimiento expreso en el
                  gestor de cookies.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-[#F5F5F7]">
                    Meta Platforms Inc. (WhatsApp):
                  </strong>{' '}
                  Solo interviene si el usuario decide voluntariamente hacer clic e iniciar una
                  conversación directa por WhatsApp.
                </li>
              </ul>
            </section>

            {/* 5. Derechos ARSOP+ */}
            <section className="obsidian-card rounded-2xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                <UserCheck className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                5. Derechos ARSOP+ del Titular
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Conforme a la Ley N° 21.719, usted puede ejercer gratuitamente y en cualquier
                momento sus derechos de:
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: 'Acceso',
                    desc: 'Conocer qué datos suyos tratamos, su origen, finalidad y destinatarios.',
                  },
                  {
                    title: 'Rectificación',
                    desc: 'Corregir datos inexactos, desactualizados o incompletos.',
                  },
                  {
                    title: 'Supresión',
                    desc: 'Solicitar la eliminación definitiva de sus datos en Formspree y correo.',
                  },
                  {
                    title: 'Oposición',
                    desc: 'Oponerse al tratamiento para fines de marketing o analítica.',
                  },
                  {
                    title: 'Portabilidad',
                    desc: 'Recibir una copia estructurada de sus datos en formato estándar JSON.',
                  },
                  {
                    title: 'Bloqueo',
                    desc: 'Suspender temporalmente el tratamiento mientras se resuelve una solicitud.',
                  },
                ].map((right) => (
                  <div
                    key={right.title}
                    className="rounded-xl border border-alabaster-border bg-alabaster-bg p-3.5 dark:border-[rgba(227,195,157,0.12)] dark:bg-obsidian-bg"
                  >
                    <h3 className="font-mono text-xs font-bold uppercase text-copper-deep dark:text-copper-light">
                      {right.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{right.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-copper-deep/25 bg-copper-deep/5 p-4 text-xs leading-relaxed text-slate-700 dark:border-copper-light/25 dark:bg-copper-metallic/10 dark:text-slate-300">
                <strong>¿Cómo ejercer sus derechos?</strong> Escriba a{' '}
                <a
                  href={`mailto:${SITE_LINKS.email}?subject=Derechos%20ARSOP%2B`}
                  className="font-mono font-bold text-copper-deep underline dark:text-copper-light"
                >
                  {SITE_LINKS.email}
                </a>{' '}
                con el asunto <code className="font-mono">"Derechos ARSOP+"</code> o utilice nuestro{' '}
                <Link
                  to="/contacto?area=Solicitud%20de%20Privacidad%20%2F%20Derechos%20ARSOP%2B"
                  className="font-bold text-copper-deep underline dark:text-copper-light"
                >
                  Formulario de Contacto (opción ARSOP+)
                </Link>
                . Respondemos en un plazo objetivo menor a 48 horas hábiles.
              </div>
            </section>

            {/* 6. Secreto Profesional */}
            <section className="obsidian-card rounded-2xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                <Lock className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                6. Secreto Profesional y Propiedad Intelectual
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Toda información financiera, tributaria o de infraestructura compartida bajo
                encargos de consultoría queda protegida por Secreto Profesional (NIA / CAUB) y
                acuerdos de confidencialidad (NDA). El código fuente, marca INAUS y contenidos de
                INAUS Academy son propiedad intelectual exclusiva de INAUS Technologies.
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="obsidian-card overflow-hidden rounded-2xl p-4">
              <img
                loading="lazy"
                src={assetUrl('img/tech_peritaje.png')}
                alt="Sello de Peritaje y Gobernanza Legal INAUS"
                className="h-48 w-full rounded-xl object-cover"
              />
              <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-[#F5F5F7]">
                Control Inmediato de Privacidad
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Puedes revisar o revocar tu consentimiento de cookies analíticas en un solo clic.
              </p>

              <div className="mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={openSettings}
                  className="btn-copper-primary w-full py-2.5 text-xs"
                >
                  <Cookie className="h-3.5 w-3.5" />
                  Configuración de Cookies
                </button>
                <Link
                  to="/contacto?area=Solicitud%20de%20Privacidad%20%2F%20Derechos%20ARSOP%2B"
                  className="btn-copper-outline w-full py-2.5 text-xs"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Ejercer Derechos ARSOP+
                </Link>
                <a
                  href={`mailto:${SITE_LINKS.email}?subject=Derechos%20ARSOP%2B`}
                  className="btn-copper-outline w-full py-2.5 text-xs"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Escribir al Responsable
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
