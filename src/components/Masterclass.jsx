import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Calendar, Clock, Laptop, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import FlipClock from './FlipClock';
import { MASTERCLASS, MODULES } from '../data/site';
import './Masterclass.css';

const SPECS = [
  {
    icon: Calendar,
    label: 'Fechas',
    value: MASTERCLASS.dates,
    note: `${MASTERCLASS.days} presenciales`,
  },
  {
    icon: Clock,
    label: 'Horario',
    value: MASTERCLASS.schedule,
    note: MASTERCLASS.scheduleNote,
  },
  {
    icon: MapPin,
    label: 'Lugar',
    value: MASTERCLASS.venue,
    note: MASTERCLASS.city,
  },
  {
    icon: Laptop,
    label: 'Requisito',
    value: 'Laptop, preferiblemente',
    note: 'Para prácticas guiadas en vivo (no limitativo)',
  },
];

const Masterclass = () => (
  <section className="mc" id="masterclass">
    <div className="wrap">
      <div className="mc-head">
        <Reveal as="h2" className="display mc-title">
          Masterclass de inteligencia artificial
        </Reveal>
        <Reveal as="p" className="mc-intro" delay={0.08}>
          Dos días de entrenamiento presencial y práctico para dominar herramientas de IA
          100% gratuitas, acelerar tu trabajo diario y abrir nuevas vías de monetización.
          Desde cero, sin experiencia previa.
        </Reveal>
      </div>

      <div className="mc-grid">
        <div className="mc-left">
          <Reveal className="mc-specs-wrap">
            <dl className="mc-specs">
              {SPECS.map(({ icon: Icon, label, value, note }) => (
                <div key={label} className="mc-spec">
                  <dt className="mc-spec-term">
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    <span>{label}</span>
                  </dt>
                  <dd className="mc-spec-val">
                    <strong>{value}</strong>
                    <span>{note}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <FlipClock targetDate={MASTERCLASS.startISO} className="mc-clock" />

          <Reveal className="mc-pass" delay={0.08}>
            <div className="mc-pass-bar">
              <span className="mc-pass-status">
                <i aria-hidden="true" />
                Inscripción presencial
              </span>
              <span className="mc-pass-cap mono">Cupos limitados</span>
            </div>

            <div className="mc-pass-figures">
              <div className="mc-pass-col mc-pass-col--lead">
                <div className="mc-pass-amount">
                  <span className="display">${MASTERCLASS.deposit}</span>
                  <span className="mc-pass-cur mono">USD</span>
                </div>
                <p className="mc-pass-label">Reserva de cupo hoy</p>
              </div>

              <div className="mc-pass-col">
                <div className="mc-pass-amount mc-pass-amount--sub">
                  <span>${MASTERCLASS.price}</span>
                  <span className="mc-pass-cur mono">USD</span>
                </div>
                <p className="mc-pass-label">
                  Inversión total · ${MASTERCLASS.price - MASTERCLASS.deposit} el 1er día
                </p>
              </div>
            </div>

            <p className="mc-pass-note">
              Aseguras tu lugar por WhatsApp con ${MASTERCLASS.deposit} USD y completas los $
              {MASTERCLASS.price - MASTERCLASS.deposit} restantes al iniciar la primera sesión.
            </p>

            <div className="mc-pass-actions">
              <a
                href={MASTERCLASS.reserveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--lg is-diagonal"
              >
                Reservar cupo — ${MASTERCLASS.deposit} USD <ArrowUpRight size={17} />
              </a>
              <Link to="/masterclass-2" className="btn btn--ghost btn--lg">
                Ver temario <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mc-right">
          <Reveal as="figure" className="mc-photo" delay={0.06}>
            <img
              src="/Primera-master-class/Foto-1-master.jpeg"
              alt="Grupo de asistentes de la primera edición de la Masterclass de Unleash AI en Valencia"
              loading="lazy"
              decoding="async"
              width={1080}
              height={607}
            />
            <figcaption className="mc-caption">
              <span>1ª edición en Valencia</span>
              <span className="mono">Cupos agotados</span>
            </figcaption>
          </Reveal>

          <Reveal className="mc-syllabus" delay={0.12}>
            <div className="mc-syllabus-head">
              <h3 className="mc-syllabus-title">Los 6 módulos del programa</h3>
              <span className="mc-syllabus-sub">Herramientas 100% gratuitas</span>
            </div>
            <ol className="mc-modules">
              {MODULES.map((m, idx) => (
                <li key={m.title} className="mc-module-item">
                  <span className="mc-module-num mono">0{idx + 1}</span>
                  <span className="mc-module-name">{m.title}</span>
                  <span className="mc-module-tag">{m.tag}</span>
                </li>
              ))}
            </ol>
            <Link to="/masterclass-2" className="link-line mc-syllabus-link">
              Explorar detalle de cada módulo <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

export default Masterclass;
