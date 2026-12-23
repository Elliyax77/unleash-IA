import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calendar,
  Clock,
  MapPin,
  Users,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import FlipClock from '../components/FlipClock';
import { MASTERCLASS, MODULES, REQUIREMENTS } from '../data/site';
import './MasterclassInfo.css';

const getOverviewSpecs = (isOpen) =>
  isOpen
    ? [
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
          label: 'Ubicación',
          value: MASTERCLASS.venue,
          note: MASTERCLASS.city,
        },
        {
          icon: Users,
          label: 'Modalidad',
          value: 'Grupos reducidos · 100% práctico',
          note: 'Trabajamos solo con herramientas gratuitas',
        },
      ]
    : [
        {
          icon: Building2,
          label: 'Empresas',
          value: 'Formación privada para equipos de trabajo',
          note: 'Adaptamos los ejercicios al área comercial, operativa o creativa de tu negocio',
        },
        {
          icon: Users,
          label: 'Edición abierta',
          value: 'Grupos reducidos presenciales',
          note: 'Lista prioritaria abierta para la próxima convocatoria en Valencia',
        },
        {
          icon: Clock,
          label: 'Duración',
          value: '6 horas de práctica guiada',
          note: MASTERCLASS.scheduleNote,
        },
        {
          icon: MapPin,
          label: 'Ubicación',
          value: MASTERCLASS.venue,
          note: MASTERCLASS.city,
        },
      ];

const MasterclassInfo = () => {
  const { isOpen } = MASTERCLASS;
  const overviewSpecs = getOverviewSpecs(isOpen);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mci">
      {/* Cabecera y modalidades */}
      <section className="mci-hero">
        <div className="wrap">
          <Link to="/" className="mci-back">
            <ArrowLeft size={16} />
            <span>Volver al inicio</span>
          </Link>

          <div className="mci-head">
            <Reveal as="h1" className="display mci-title">
              Masterclass de inteligencia artificial
            </Reveal>
            <Reveal as="p" className="mci-lede" delay={0.08}>
              Entrenamiento práctico y presencial en Valencia para dominar herramientas de IA 100%
              gratuitas, automatizar procesos diarios y multiplicar resultados — disponible en
              sesiones privadas para empresas y en ediciones grupales.
            </Reveal>
          </div>

          <div className="mci-overview">
            <div className="mci-overview-left">
              <Reveal>
                <dl className="mci-specs">
                  {overviewSpecs.map(({ icon: Icon, label, value, note }) => (
                    <div key={label} className="mci-spec">
                      <dt className="mci-spec-term">
                        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                        <span>{label}</span>
                      </dt>
                      <dd className="mci-spec-val">
                        <strong>{value}</strong>
                        <span>{note}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              {isOpen && MASTERCLASS.startISO && <FlipClock targetDate={MASTERCLASS.startISO} />}
            </div>

            {isOpen ? (
              <Reveal className="mci-pass" delay={0.1}>
                <div className="mci-pass-bar">
                  <span className="mci-pass-status">
                    <i aria-hidden="true" />
                    Inscripción presencial
                  </span>
                  <span className="mci-pass-cap mono">Cupos limitados</span>
                </div>

                <div className="mci-pass-figures">
                  <div className="mci-pass-col mci-pass-col--lead">
                    <div className="mci-pass-amount">
                      <span className="display">${MASTERCLASS.deposit}</span>
                      <span className="mci-pass-cur mono">USD</span>
                    </div>
                    <p className="mci-pass-label">Reserva de cupo hoy</p>
                  </div>

                  <div className="mci-pass-col">
                    <div className="mci-pass-amount mci-pass-amount--sub">
                      <span>${MASTERCLASS.price}</span>
                      <span className="mci-pass-cur mono">USD</span>
                    </div>
                    <p className="mci-pass-label">
                      Inversión total · ${MASTERCLASS.price - MASTERCLASS.deposit} el 1er día
                    </p>
                  </div>
                </div>

                <p className="mci-pass-text">
                  Congelas tu cupo con ${MASTERCLASS.deposit} USD por WhatsApp y abonas los $
                  {MASTERCLASS.price - MASTERCLASS.deposit} restantes el primer día de clase.
                  Grupos reducidos para acompañar cada ejercicio en persona.
                </p>

                <div className="mci-pass-cta-wrap">
                  <a
                    href={MASTERCLASS.reserveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--lg is-diagonal mci-pass-btn"
                  >
                    Reservar mi cupo — ${MASTERCLASS.deposit} USD <ArrowUpRight size={17} />
                  </a>
                  <p className="mci-pass-meta mono">
                    {MASTERCLASS.datesShort} · {MASTERCLASS.schedule} · {MASTERCLASS.venue}
                  </p>
                </div>
              </Reveal>
            ) : (
              <Reveal className="mci-pass" delay={0.1}>
                <div className="mci-pass-bar">
                  <span className="mci-pass-status">
                    <i aria-hidden="true" />
                    Agenda abierta
                  </span>
                  <span className="mci-pass-cap mono">3ª edición pronto</span>
                </div>

                <div className="mci-pass-figures">
                  <div className="mci-pass-col mci-pass-col--lead">
                    <p className="mci-pass-mode">Empresas y equipos</p>
                    <p className="mci-pass-label">
                      Capacitación privada a medida en las oficinas de tu negocio o en sede.
                    </p>
                  </div>

                  <div className="mci-pass-col">
                    <p className="mci-pass-mode mci-pass-mode--sub">Edición grupal</p>
                    <p className="mci-pass-label">
                      Anótate sin costo para recibir prioridad apenas publiquemos la nueva fecha.
                    </p>
                  </div>
                </div>

                <p className="mci-pass-text">
                  Nuestras dos primeras ediciones cerraron con cupos agotados. Mientras preparamos
                  la próxima fecha abierta al público, agendamos sesiones privadas para negocios y
                  equipos de trabajo.
                </p>

                <div className="mci-pass-cta-wrap">
                  <a
                    href={MASTERCLASS.corporateUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--lg is-diagonal mci-pass-btn"
                  >
                    Cotizar sesión para mi empresa / equipo <ArrowUpRight size={17} />
                  </a>
                  <a
                    href={MASTERCLASS.waitlistUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--ghost btn--lg is-diagonal mci-pass-btn"
                  >
                    Anotarme en lista prioritaria (próxima fecha) <ArrowUpRight size={17} />
                  </a>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Programa académico */}
      <section className="mci-program">
        <div className="wrap">
          <div className="mci-section-head">
            <Reveal as="h2" className="display mci-section-title">
              Programa de 6 módulos
            </Reveal>
            <Reveal as="p" className="mci-section-intro" delay={0.06}>
              Diseñado para aprender sin tecnicismos innecesarios y salir aplicando inteligencia
              artificial desde el primer día con plataformas 100% gratuitas.
            </Reveal>
          </div>

          <ol className="mci-modules">
            {MODULES.map((mod, idx) => (
              <Reveal as="li" key={mod.title} className="mci-module" delay={idx * 0.04}>
                <span className="mci-module-num mono" aria-hidden="true">
                  0{idx + 1}
                </span>
                <div className="mci-module-body">
                  <h3 className="mci-module-title">{mod.title}</h3>
                  <p className="mci-module-tag">{mod.tag}</p>
                  <p className="mci-module-text">{mod.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Requisitos + Ediciones anteriores */}
      <section className="mci-details">
        <div className="wrap">
          <div className="mci-section-head">
            <Reveal as="h2" className="display mci-section-title">
              Requisitos básicos
            </Reveal>
            <Reveal as="p" className="mci-section-intro" delay={0.06}>
              Lo indispensable para participar, tanto en sesiones privadas de empresa como en
              ediciones abiertas.
            </Reveal>
          </div>

          <ul className="mci-reqs">
            {REQUIREMENTS.map((req, idx) => (
              <Reveal as="li" key={req.title} className="mci-req" delay={idx * 0.06}>
                <h3 className="mci-req-title">{req.title}</h3>
                <p className="mci-req-text">{req.text}</p>
              </Reveal>
            ))}
          </ul>

          <div className="mci-edition">
            <div className="mci-edition-copy">
              <Reveal as="h2" className="display mci-edition-title">
                Ediciones presenciales con cupos agotados
              </Reveal>
              <Reveal as="p" className="mci-edition-text" delay={0.08}>
                Así vivimos nuestras ediciones presenciales en Valencia: aprendizaje práctico en
                grupo reducido, preguntas resueltas en vivo y herramientas listas para aplicar al
                día siguiente.
              </Reveal>
              <Reveal className="mci-edition-actions" delay={0.14}>
                <a
                  href={MASTERCLASS.corporateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--lg is-diagonal"
                >
                  Capacitar a mi equipo <ArrowUpRight size={17} />
                </a>
                <a
                  href={MASTERCLASS.waitlistUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--ghost btn--lg is-diagonal"
                >
                  Avísame de la próxima fecha <ArrowUpRight size={17} />
                </a>
              </Reveal>
            </div>

            <Reveal as="figure" className="mci-edition-photo" delay={0.08}>
              <img
                src="/Primera-master-class/Foto-1-master.jpeg"
                alt="Asistentes de la Masterclass presencial de IA de Unleash en Valencia"
                loading="lazy"
                decoding="async"
                width={1080}
                height={607}
              />
              <figcaption className="mci-edition-caption">
                <span>Masterclass presencial · Valencia, Carabobo</span>
                <span className="mono">Cupos agotados</span>
              </figcaption>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MasterclassInfo;
