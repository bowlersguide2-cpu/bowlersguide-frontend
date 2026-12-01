import React, { useEffect } from 'react';
import { ArrowUpRight, CircleAlert, ShieldCheck } from 'lucide-react';
import SiteLogo from './SiteLogo.jsx';
import './TemporaryHostingNotice.css';

// Add the administrator's WhatsApp number here later in international format, digits only.
// Example: '14155550123'. Leave blank to open WhatsApp so the number can be added later.
const ADMIN_WHATSAPP_NUMBER = '';

export default function TemporaryHostingNotice() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Website Temporarily Unavailable | Bowlers Guide';
    return () => { document.title = previousTitle; };
  }, []);

  const whatsappUrl = ADMIN_WHATSAPP_NUMBER
    ? `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello, I would like to ask about renewing the Bowlers Guide website hosting.')}`
    : 'https://wa.me/';

  return <main className="hosting-notice">
    <div className="hosting-notice-glow hosting-notice-glow-one" aria-hidden="true" />
    <div className="hosting-notice-glow hosting-notice-glow-two" aria-hidden="true" />
    <div className="hosting-notice-shell">
      <header className="hosting-notice-header">
        <SiteLogo className="hosting-notice-logo" />
        <span className="hosting-notice-status"><i /> TEMPORARY SERVICE NOTICE</span>
      </header>

      <section className="hosting-notice-content" aria-labelledby="hosting-notice-title">
        <div className="hosting-notice-icon"><CircleAlert aria-hidden="true" /></div>
        <p className="hosting-notice-eyebrow">BOWLERS GUIDE · WEBSITE UPDATE</p>
        <h1 id="hosting-notice-title">Website Temporarily<br /><span>Unavailable</span></h1>
        <div className="hosting-notice-divider" />
        <h2>Free Hosting Allocation Exhausted</h2>
        <p className="hosting-notice-copy">
          Bowlers Guide requires a hosting renewal before normal website access can resume.
          The site will be available again once the hosting allocation has been renewed.
        </p>
        <a className="hosting-notice-contact" href={whatsappUrl} target="_blank" rel="noreferrer">
          Contact Administrator for Hosting Renewal <ArrowUpRight aria-hidden="true" />
        </a>
        <div className="hosting-notice-reassurance">
          <ShieldCheck aria-hidden="true" />
          <span>This is a temporary hosting notice. The original storefront and its data remain in place.</span>
        </div>
      </section>

      <footer className="hosting-notice-footer">
        <span>Thank you for your patience.</span>
        <span className="hosting-notice-credit">Website Management by <strong>Ndoko X</strong></span>
      </footer>
    </div>
  </main>;
}
