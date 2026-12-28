import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { CONTACT } from '../data/site';
import './Hero.css';

const EASE = [0.16, 1, 0.3, 1];

const Line = ({ children, delay, className = '' }) => (
  <span className={`hero-line ${className}`}>
    <motion.span
      className="hero-line-in"
      initial={{ y: '108%' }}
      animate={{ y: '0%' }}
      transition={{ duration: 1.15, ease: EASE, delay }}
    >
      {children}
    </motion.span>
  </span>
);

const HeroBars = ({ delay = 0.35 }) => (
  <span className="hero-bars" aria-hidden="true">
    {[0, 1, 2].map((i) => (
      <motion.i
        key={i}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.3, ease: EASE, delay: delay + i * 0.09 }}
      />
    ))}
  </span>
);

const fade = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
});

const Hero = () => (
  <section className="hero" id="top">
    <div className="wrap hero-inner">
      <h1 className="hero-title display">
        <span className="sr-only">Tu negocio potenciado.</span>

        {/* Escritorio y tablet: 2 líneas */}
        <span className="hero-variant hero-variant--wide" aria-hidden="true">
          <Line delay={0.1}>Tu negocio</Line>
          <span className="hero-row">
            <HeroBars />
            <Line delay={0.2}>potenciado.</Line>
          </span>
        </span>

        {/* Móvil: 3 líneas */}
        <span className="hero-variant hero-variant--narrow" aria-hidden="true">
          <span className="hero-row">
            <Line delay={0.1}>Tu</Line>
            <HeroBars delay={0.3} />
          </span>
          <Line delay={0.17}>negocio</Line>
          <Line delay={0.24}>potenciado.</Line>
        </span>
      </h1>

      <div className="hero-foot">
        <motion.p className="hero-lede" {...fade(0.75)}>
          Diseñamos páginas web, catálogos y sistemas de pedidos que venden.
          Y enseñamos inteligencia artificial en persona, desde cero.
        </motion.p>

        <motion.div className="hero-ctas" {...fade(0.85)}>
          <a href="#trabajo" className="btn btn--lg">
            Ver trabajo <ArrowRight size={18} />
          </a>
          <a href="#masterclass" className="btn btn--ghost btn--lg">
            Masterclass de IA
          </a>
        </motion.div>
      </div>

      <motion.div className="hero-meta" {...fade(1)}>
        <span>Estudio en {CONTACT.city}</span>
        <span className="hero-meta-mid">Webs · Catálogos · Pedidos · IA</span>
        <a href="#servicios" className="hero-scroll">
          Desliza <ArrowDown size={15} />
        </a>
      </motion.div>
    </div>
  </section>
);

export default Hero;
