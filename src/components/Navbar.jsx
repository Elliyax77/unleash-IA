import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Wordmark } from './Brand';
import { WA_GENERAL, CONTACT } from '../data/site';
import './Navbar.css';

const LINKS = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'trabajo', label: 'Trabajo' },
  { id: 'masterclass', label: 'Masterclass' },
  { id: 'contacto', label: 'Contacto' },
];

const EASE = [0.16, 1, 0.3, 1];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const href = (id) => (onHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`nav ${scrolled || open ? 'is-solid' : ''}`}>
      <div className="wrap nav-row">
        <a href={onHome ? '#top' : '/'} className="nav-brand" aria-label="Unleash, ir al inicio">
          <Wordmark />
        </a>

        <nav className="nav-links" aria-label="Principal">
          {LINKS.slice(0, 3).map((l) => (
            <a key={l.id} href={href(l.id)} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href={WA_GENERAL} target="_blank" rel="noreferrer" className="btn nav-cta">
            Hablemos
          </a>
          <button
            type="button"
            className={`nav-toggle ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
            <span className="nav-toggle-lines" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            className="nav-sheet"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <nav className="wrap nav-sheet-links" aria-label="Menú">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={href(l.id)}
                  onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.12 + i * 0.05 }}
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="wrap nav-sheet-foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <a href={WA_GENERAL} target="_blank" rel="noreferrer" className="btn btn--lg">
                Escríbenos por WhatsApp <ArrowUpRight size={18} />
              </a>
              <p className="nav-sheet-meta">
                <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">
                  {CONTACT.instagramHandle}
                </a>
                <span>{CONTACT.phoneLabel}</span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
