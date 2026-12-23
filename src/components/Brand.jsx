import React from 'react';

/** Isotipo: las tres barras de la "E" de UNLEASH. */
export const Bars = ({ className = '', title }) => (
  <svg
    className={className}
    viewBox="0 0 64 52"
    fill="currentColor"
    role={title ? 'img' : undefined}
    aria-hidden={title ? undefined : true}
    aria-label={title}
  >
    <rect x="0" y="0" width="64" height="10" rx="5" />
    <rect x="0" y="21" width="64" height="10" rx="5" />
    <rect x="0" y="42" width="64" height="10" rx="5" />
  </svg>
);

/** Logotipo "UNLEASH" con la E de barras. Escala con font-size. */
export const Wordmark = ({ className = '' }) => (
  <span className={`wordmark ${className}`} aria-label="Unleash">
    <span aria-hidden="true">UNL</span>
    <span className="wordmark-e" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
    <span aria-hidden="true">ASH</span>
  </span>
);
