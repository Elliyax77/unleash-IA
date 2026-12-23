import React from 'react';
import { Bars } from './Brand';
import './Marquee.css';

const ITEMS = [
  'Páginas web a medida',
  'Catálogos digitales',
  'Pedidos por WhatsApp',
  'Masterclass de IA',
  'Valencia, Venezuela',
];

const Group = ({ hidden }) => (
  <div className="marquee-group" aria-hidden={hidden || undefined}>
    {ITEMS.map((t) => (
      <span key={t} className="marquee-item">
        {t}
        <Bars className="marquee-mark" />
      </span>
    ))}
  </div>
);

const Marquee = () => (
  <div className="marquee" role="presentation">
    <div className="marquee-track">
      <Group />
      <Group hidden />
    </div>
  </div>
);

export default Marquee;
