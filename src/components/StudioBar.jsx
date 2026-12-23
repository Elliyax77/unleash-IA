import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MASTERCLASS } from '../data/site';
import './StudioBar.css';

const TRACKS = [
  {
    id: 'pedidos',
    label: 'Pedidos por WhatsApp',
    summary:
      'Como en Eli Sushi: tu cliente arma su carrito en segundos y te llega el pedido listo al WhatsApp.',
    cta: 'Ver caso real',
    href: '#trabajo',
  },
  {
    id: 'catalogos',
    label: 'Catálogos y Webs 24/7',
    summary:
      'Como en Kanko Travel y Suplevit: vitrina rápida, hecha a medida y editable desde cualquier dispositivo.',
    cta: 'Explorar portafolio',
    href: '#trabajo',
  },
  {
    id: 'ia',
    label: 'Masterclass IA en vivo',
    summary: `Presencial en ${MASTERCLASS.venue} (${MASTERCLASS.datesShort}) · herramientas 100% gratis, aparta con $${MASTERCLASS.deposit} USD.`,
    cta: 'Ver fechas y cupos',
    href: '#masterclass',
  },
];

const SPRING = { type: 'spring', stiffness: 420, damping: 34 };
const EASE = [0.16, 1, 0.3, 1];

const StudioBar = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduce) return undefined;

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TRACKS.length);
    }, 4600);

    return () => clearInterval(timer);
  }, [paused]);

  const current = TRACKS[activeIdx];

  const onKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPaused(true);
      setActiveIdx((idx + 1) % TRACKS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPaused(true);
      setActiveIdx((idx - 1 + TRACKS.length) % TRACKS.length);
    }
  };

  return (
    <div
      className="studio-bar-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="wrap">
        <div className="studio-bar">
          <div className="studio-bar-tabs" role="tablist" aria-label="Líneas de trabajo de Unleash">
            {TRACKS.map((track, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  id={`studio-tab-${track.id}`}
                  aria-selected={isActive}
                  aria-controls={`studio-panel-${track.id}`}
                  tabIndex={isActive ? 0 : -1}
                  className={`studio-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => {
                    setPaused(true);
                    setActiveIdx(idx);
                  }}
                  onKeyDown={(e) => onKeyDown(e, idx)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="studio-tab-pill"
                      className="studio-tab-pill"
                      transition={SPRING}
                    />
                  )}
                  <span className="studio-tab-dot" aria-hidden="true" />
                  <span className="studio-tab-label">{track.label}</span>
                </button>
              );
            })}
          </div>

          <div
            className="studio-bar-readout"
            role="tabpanel"
            id={`studio-panel-${current.id}`}
            aria-labelledby={`studio-tab-${current.id}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className="studio-readout-inner"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE }}
              >
                <p className="studio-readout-text">{current.summary}</p>
                <a href={current.href} className="studio-readout-link">
                  <span>{current.cta}</span>
                  <ArrowRight size={16} />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudioBar;
