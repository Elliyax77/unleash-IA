import React from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import { SERVICES } from '../data/site';
import './Services.css';

const Services = () => (
  <section className="services" id="servicios">
    <div className="wrap">
      <div className="services-head">
        <Reveal as="h2" className="display services-title">
          Lo que hacemos
        </Reveal>
        <Reveal as="p" className="services-intro" delay={0.08}>
          Unleash AI transforma negocios con tecnología web e inteligencia artificial.
          Creamos la presencia digital que tu marca merece y abrimos la puerta de la IA
          a cualquiera que quiera aprovecharla.
        </Reveal>
      </div>

      <ul className="services-list">
        {SERVICES.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.06}>
            <a href={s.href} className="service-row">
              <h3 className="service-title">{s.title}</h3>
              <p className="service-text">{s.text}</p>
              <span className="service-cta">
                <span>{s.cta}</span>
                <ArrowRight size={20} />
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default Services;
