import React from 'react';
import { ShieldCheck, Lock, FileText, Globe } from 'lucide-react';
import { assetUrl, SITE_LINKS } from '../utils/assets';

export const Legales: React.FC = () => {
  return (
    <div className="py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="copper-badge">COMPLIANCE &amp; PRIVACIDAD // LEY N° 21.719 &amp; CAUB</span>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-slate-900 dark:text-[#F5F5F7] sm:text-5xl">
            Gobernanza de Datos &amp; <span className="copper-accent-text">Aviso Legal</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Política de privacidad, protección de datos personales y confidencialidad profesional
            alineada a la <strong>Ley N° 21.719 de Chile</strong>, estándares ISO/IEC 27001 y el
            código de ética del Colegio de Auditores de Bolivia (CAUB).
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <section className="obsidian-card rounded-2xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                <FileText className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                1. Responsable del Tratamiento e Identificación
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                El presente portal corporativo es operado por <strong>INAUS Technologies &amp; INAUS Academy</strong>,
                bajo la dirección ejecutiva de <strong>Miguel Angel Jorge C.</strong> (Contador Auditor
                Colegiado CAUB/CAULP e Ingeniero en Informática), con nodos operativos en La Paz
                (Bolivia) y Calama / Antofagasta (Chile). Canal oficial de privacidad:{' '}
                <span className="font-mono text-copper-deep dark:text-copper-light">
                  {SITE_LINKS.email}
                </span>
                .
              </p>
            </section>

            <section className="obsidian-card rounded-2xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                <ShieldCheck className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                2. Protección de Datos Personales (Ley N° 21.719 — Chile)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                En cumplimiento de la <strong>Ley N° 21.719</strong> (que moderniza la Ley N° 19.628
                en Chile) y principios internacionales de privacidad por diseño:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <strong>Base de Licitud y Finalidad:</strong> Los datos enviados mediante el
                  formulario de contacto o canales WhatsApp se recopilan únicamente con
                  consentimiento expreso del titular para responder cotizaciones, coordinar
                  servicios profesionales o gestionar postulaciones a INAUS Academy.
                </li>
                <li>
                  <strong>Derechos ARCOP:</strong> Todo titular puede ejercer sus derechos de{' '}
                  <em>Acceso, Rectificación, Cancelación/Supresión, Oposición y Portabilidad</em>{' '}
                  escribiendo a <span className="font-mono">{SITE_LINKS.email}</span> con el asunto
                  &ldquo;EJERCICIO DERECHOS ARCOP&rdquo;.
                </li>
                <li>
                  <strong>Conservación:</strong> Los datos de contacto se conservan únicamente
                  durante el período necesario para atender la solicitud comercial o mientras exista
                  una relación contractual o deber legal de resguardo.
                </li>
              </ul>
            </section>

            <section className="obsidian-card rounded-2xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                <Globe className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                3. Transferencia Internacional y Terceros Tecnológicos
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Para operar con alta disponibilidad, este sitio web estático utiliza:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <strong>Formspree Inc. (EE.UU.):</strong> Procesamiento seguro de formularios de
                  contacto. No comercializamos ni cedemos datos a terceros para fines publicitarios.
                </li>
                <li>
                  <strong>Google Analytics 4 (GA4):</strong> Telemetría agregada de rendimiento y
                  visitas para mejora técnica del portal.
                </li>
                <li>
                  <strong>GitHub Pages:</strong> Infraestructura de alojamiento estático bajo HTTPS.
                </li>
              </ul>
            </section>

            <section className="obsidian-card rounded-2xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-[#F5F5F7]">
                <Lock className="h-5 w-5 text-copper-deep dark:text-copper-light" />
                4. Secreto Profesional y Propiedad Intelectual
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Toda documentación financiera, tributaria o técnica compartida por nuestros clientes
                queda amparada bajo estricto Secreto Profesional conforme a las Normas
                Internacionales de Auditoría (NIA) y acuerdos NDA. El código fuente, marca INAUS y
                materiales de INAUS Academy están protegidos por la normativa de propiedad
                intelectual vigente.
              </p>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="obsidian-card overflow-hidden rounded-2xl p-4">
              <img
                loading="lazy"
                src={assetUrl('img/tech_peritaje.png')}
                alt="Sello de Peritaje y Gobernanza Legal INAUS"
                className="h-48 w-full rounded-xl object-cover"
              />
              <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-[#F5F5F7]">
                Estándar ISO/IEC 27001 &amp; Ética de Auditoría
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Aplicamos principios de minimización de datos, confidencialidad pericial y
                trazabilidad documental en cada interacción con nuestros clientes de Bolivia y
                Chile.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
