import React from 'react';

export default function SiteLogo({ className = '', alt = 'Bowlers Guide' }) {
  return <img className={`site-logo ${className}`} src="/bowlers-guide-logo.png" alt={alt} />;
}
