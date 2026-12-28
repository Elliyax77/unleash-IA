import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import Reveal from './Reveal';
import { PROJECTS } from '../data/site';
import './Work.css';

const Work = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? PROJECTS : PROJECTS.slice(0, 2);
  const hiddenCount = PROJECTS.length - 2;

  return (
    <section className="work" id="trabajo">
      <div className="wrap">
        <div className="work-head">
          <Reveal as="h2" className="display work-title">
            Portafolio
          </Reveal>
          <Reveal as="p" className="work-intro" delay={0.08}>
            No hacemos simples páginas web. Hacemos herramientas digitales pensadas para
            vender, crecer y causar impacto. Todos estos proyectos están en línea hoy.
          </Reveal>
        </div>

        <div className="work-list">
          {visibleProjects.map((p, i) => (
            <Reveal
              as="article"
              key={p.title}
              className={`case ${i % 2 ? 'case--flip' : ''} ${p.screens ? 'case--phones' : ''}`}
            >
              <div className="case-stage">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="case-media"
                  aria-label={`Visitar ${p.title}`}
                >
                  <div className="case-chrome" aria-hidden="true">
                    <span className="case-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="case-url mono">{p.domain}</span>
                    <span className="case-live mono">EN LÍNEA</span>
                  </div>

                  <div className="case-viewport">
                    {p.screens ? (
                      <div className="case-phones-row">
                        {p.screens.map((src, idx) => (
                          <div key={src} className="case-phone-frame">
                            <img
                              src={src}
                              alt={`Vista móvil ${idx + 1} de ${p.title}`}
                              loading="lazy"
                              decoding="async"
                              width={390}
                              height={844}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <img
                        src={p.image}
                        alt={`Captura de la web de ${p.title}`}
                        loading="lazy"
                        decoding="async"
                        width={1440}
                        height={900}
                      />
                    )}
                  </div>

                  <span className="case-chip">
                    Visitar sitio <ArrowUpRight size={16} />
                  </span>
                </a>
              </div>

              <div className="case-body">
                <h3 className="display case-title">{p.title}</h3>
                <p className="case-category">{p.category}</p>
                <p className="case-text">{p.text}</p>
                <a href={p.url} target="_blank" rel="noreferrer" className="btn btn--ghost is-diagonal case-cta">
                  Ver proyecto en vivo <ArrowUpRight size={16} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {hiddenCount > 0 && (
          <div className="work-more">
            <button
              type="button"
              className="work-more-btn"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
            >
              <span>{showAll ? 'Ver menos proyectos' : 'Ver más proyectos'}</span>
              {!showAll && <span className="work-more-count mono">+{hiddenCount}</span>}
              <ChevronDown
                size={18}
                className={`work-more-icon ${showAll ? 'is-open' : ''}`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Work;
