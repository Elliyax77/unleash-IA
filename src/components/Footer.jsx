import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Mail, SlidersHorizontal } from 'lucide-react';
import { Wordmark } from './Brand';
import Reveal from './Reveal';
import { CONTACT, WA_QUOTE } from '../data/site';
import './Footer.css';

const Footer = ({ onOpenLegal, onOpenCookieSettings }) => {
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const href = (id) => (onHome ? `#${id}` : `/#${id}`);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" id="contacto">
      {/* Bloque de cierre y conversión */}
      <div className="footer-pitch">
        <div className="wrap footer-pitch-inner">
          <div className="footer-pitch-copy">
            <Reveal as="h2" className="display footer-pitch-title">
              ¿Hacemos la web de tu negocio?
            </Reveal>
            <Reveal as="p" className="footer-pitch-lede" delay={0.08}>
              Cuéntanos qué vendes y te mostramos cómo convertir tu página en un canal real de
              pedidos y clientes. Sin compromiso y con respuesta en menos de 24 horas.
            </Reveal>
          </div>

          <Reveal className="footer-pitch-actions" delay={0.14}>
            <a
              href={WA_QUOTE}
              target="_blank"
              rel="noreferrer"
              className="btn btn--lg is-diagonal"
            >
              Cotizar mi web por WhatsApp <ArrowUpRight size={18} />
            </a>
            <a href={`mailto:${CONTACT.email}`} className="btn btn--ghost btn--lg">
              <Mail size={18} /> {CONTACT.email}
            </a>
          </Reveal>
        </div>
      </div>

      {/* Directorio del estudio y barra legal sobre fondo negro limpio */}
      <div className="footer-base">
        <div className="wrap footer-directory">
        <div className="footer-col footer-col--brand">
          <a href={onHome ? '#top' : '/'} className="footer-wordmark" aria-label="Unleash AI">
            <Wordmark />
          </a>
          <p className="footer-bio">
            Soluciones con inteligencia artificial, páginas web a medida y formación presencial
            desde {CONTACT.city}.
          </p>
        </div>

        <nav className="footer-col" aria-label="Mapa del sitio">
          <h3 className="footer-heading">Navegación</h3>
          <ul className="footer-list">
            <li><a href={href('servicios')}>Servicios</a></li>
            <li><a href={href('trabajo')}>Trabajo reciente</a></li>
            <li><a href={href('masterclass')}>Masterclass IA</a></li>
            <li><Link to="/masterclass-2">Temario de la Masterclass</Link></li>
          </ul>
        </nav>

        <div className="footer-col">
          <h3 className="footer-heading">Contacto directo</h3>
          <ul className="footer-list">
            <li>
              <a href={WA_QUOTE} target="_blank" rel="noreferrer" className="footer-ext">
                <span className="mono">{CONTACT.phoneLabel}</span>
                <ArrowUpRight size={15} />
              </a>
            </li>
            <li>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-ext"
              >
                <span>Instagram {CONTACT.instagramHandle}</span>
                <ArrowUpRight size={15} />
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="footer-ext">
                <span>{CONTACT.email}</span>
                <ArrowUpRight size={15} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Barra legal y retorno */}
      <div className="wrap footer-legal">
        <ul className="footer-legal-links">
          <li>
            <button type="button" onClick={() => onOpenLegal?.('avisoLegal')}>
              Aviso Legal
            </button>
          </li>
          <li>
            <button type="button" onClick={() => onOpenLegal?.('privacidad')}>
              Política de Privacidad
            </button>
          </li>
          <li>
            <button type="button" onClick={() => onOpenLegal?.('cookies')}>
              Política de Cookies
            </button>
          </li>
          <li>
            <button type="button" onClick={() => onOpenLegal?.('terminos')}>
              Términos y Masterclass
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onOpenCookieSettings?.()}
              className="footer-cookie-btn"
            >
              <SlidersHorizontal size={14} aria-hidden="true" />
              <span>Preferencias de cookies</span>
            </button>
          </li>
        </ul>

        <div className="footer-bottom-row">
          <p className="footer-copy">
            &copy; 2026 Unleash AI — Soluciones con AI. Todos los derechos reservados.
          </p>
          <button type="button" onClick={scrollToTop} className="footer-top-btn">
            <span>Volver arriba</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
      </div>
    </footer>
  );
};

export default Footer;
