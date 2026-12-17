import React, {useEffect, useState} from 'react';
import {BookingSection} from './components/BookingSection';
import {CopyButton} from './components/CopyButton';
import {DiagnosticConsole} from './components/DiagnosticConsole';
import {
  BoltIcon,
  FlameIcon,
  HouseIcon,
  LogoMarkIcon,
  PanelIcon,
  PhoneIcon,
  PinIcon,
  SnowflakeIcon,
  WrenchIcon,
} from './components/Icons';
import {LegalModals, ModalType} from './components/LegalModals';
import {MobileDock} from './components/MobileDock';
import {FAQS, PROBLEMS, ServiceName, SERVICES_LIST} from './data/reconData';

function renderServiceIcon(
  icon: 'snowflake' | 'flame' | 'bolt' | 'panel' | 'house' | 'wrench',
) {
  switch (icon) {
    case 'snowflake':
      return <SnowflakeIcon strokeWidth={1.7} />;
    case 'flame':
      return <FlameIcon />;
    case 'bolt':
      return <BoltIcon strokeWidth={1.7} />;
    case 'panel':
      return <PanelIcon />;
    case 'house':
      return <HouseIcon />;
    case 'wrench':
      return <WrenchIcon />;
  }
}

export default function App() {
  const [showConceptBar, setShowConceptBar] = useState(true);
  const [selectedService, setSelectedService] =
    useState<ServiceName>('AC repair & diagnostics');
  const [detail, setDetail] = useState('');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [isTypingInForm, setIsTypingInForm] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleSelectService = (
    service: ServiceName,
    prefillDetail = '',
    scrollToBook = true,
  ) => {
    setSelectedService(service);
    if (prefillDetail) {
      setDetail((current) => (current.trim() ? current : prefillDetail));
    }
    if (scrollToBook) {
      document.getElementById('book')?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      {showConceptBar && (
        <div className="concept" id="conceptBar">
          <div className="wrap">
            <p>
              Concept preview for Recon Air Systems. Real photos and Arizona license number to be
              added before launch.
            </p>
            <button
              type="button"
              id="conceptClose"
              aria-label="Dismiss concept preview note"
              onClick={() => setShowConceptBar(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <header className="site-header">
        <div className="wrap head">
          <a className="logo" href="#top" aria-label="Recon Air Systems, Queen Creek Arizona">
            <span className="logo-mark" aria-hidden="true">
              <LogoMarkIcon />
            </span>
            <span>
              <b>RECON AIR</b>
              <span className="logo-sub">Systems · Queen Creek AZ</span>
            </span>
          </a>
          <nav className="site-nav" aria-label="Page sections">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="head-call">
            <a className="btn btn-orange btn-sm" href="tel:+14804446535">
              <PhoneIcon />
              480-444-6535
            </a>
            <CopyButton text="480-444-6535" />
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <div className="hero">
          <div className="hero-word" aria-hidden="true">
            RECON
          </div>
          <div className="wrap hero-grid">
            <div>
              <span className="tag">Air + Electrical · Queen Creek, Arizona</span>
              <h1>
                When the air stops, <span className="hl">we find out why.</span>
              </h1>
              <p className="lede">
                Recon Air Systems, also known as Recon Air &amp; Electrical, diagnoses cooling,
                heating, and electrical problems for homes in Queen Creek. No guessing. A precise
                check, a clear answer, then your call on the fix.
              </p>

              <div className="trust-line">
                <span className="stars" aria-hidden="true">
                  ★★★★★
                </span>
                <span>
                  <b>5.0</b> from <b>33</b> Google reviews
                </span>
                <span className="sep" aria-hidden="true" />
                <span className="addr">
                  <PinIcon />
                  26220 S 201st St, Queen Creek, AZ 85142
                </span>
              </div>

              <div className="hero-ctas">
                <a className="btn btn-orange" href="tel:+14804446535">
                  <PhoneIcon />
                  Call 480-444-6535
                </a>
                <a className="btn btn-ghost" href="#book">
                  Book a diagnosis
                </a>
                <CopyButton text="480-444-6535" />
              </div>
              <p className="hero-note">Call or text · @reconairsystems</p>
            </div>

            <DiagnosticConsole
              reducedMotion={reducedMotion}
              onSelectService={handleSelectService}
            />
          </div>
        </div>

        {/* TRUST STRIP */}
        <div className="strip">
          <div className="wrap">
            <div className="cell">
              <div className="big">
                5.0<em>/5</em>
              </div>
              <div className="lbl">Google rating</div>
            </div>
            <div className="cell">
              <div className="big">33</div>
              <div className="lbl">Google reviews</div>
            </div>
            <div className="cell">
              <div className="big">
                Air <em>+</em> Elec.
              </div>
              <div className="lbl">One call, both trades</div>
            </div>
            <div className="cell">
              <div className="big">85142</div>
              <div className="lbl">Based in Queen Creek</div>
            </div>
          </div>
        </div>

        {/* PROBLEM */}
        <section>
          <div className="wrap">
            <div className="sec-head">
              <span className="tag">The problem</span>
              <h2>Guessing gets expensive. Diagnosis comes first.</h2>
              <p className="lede">
                A warm house in Queen Creek can mean a failed capacitor, a refrigerant problem, an
                airflow restriction, or an electrical fault. Each one has a different fix and a
                different price. Recon checks the system properly before recommending anything.
              </p>
            </div>
            <div className="prob-list">
              {PROBLEMS.map((prob) => (
                <div className="prob" key={prob.title}>
                  <h3>{prob.title}</h3>
                  <p>{prob.description}</p>
                  <button
                    className="go"
                    type="button"
                    onClick={() => handleSelectService(prob.service, prob.detail, true)}
                  >
                    Request check
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services" id="services">
          <div className="wrap">
            <div className="sec-head">
              <span className="tag">Services</span>
              <h2>Cooling, heating, and electrical under one roof.</h2>
              <p className="lede">
                Air conditioning problems and electrical problems often overlap. With both trades
                in house, the fault gets found instead of passed back and forth.
              </p>
            </div>
            <div className="svc-grid">
              {SERVICES_LIST.map((svc) => (
                <article className="svc" key={svc.title}>
                  <span className="ic">{renderServiceIcon(svc.icon)}</span>
                  <h3>{svc.title}</h3>
                  <p>{svc.description}</p>
                  <button
                    type="button"
                    onClick={() => handleSelectService(svc.service, '', true)}
                  >
                    Request this service <span aria-hidden="true">→</span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* STEPS */}
        <section id="how">
          <div className="wrap">
            <div className="sec-head">
              <span className="tag">How it works</span>
              <h2>Three steps, no runaround.</h2>
            </div>
            <div className="steps">
              <div className="step">
                <div className="n">STEP 01</div>
                <h3>Tell us the symptom</h3>
                <p>
                  Call or text{' '}
                  <a href="tel:+14804446535" className="step-phone-link">
                    480-444-6535
                  </a>
                  , or use the form below. It prepares a text with your details ready to send.
                </p>
              </div>
              <div className="step">
                <div className="n">STEP 02</div>
                <h3>We diagnose the fault</h3>
                <p>
                  Air, electrical, or both. The system gets tested properly so the recommendation is
                  based on readings, not guesses.
                </p>
              </div>
              <div className="step">
                <div className="n">STEP 03</div>
                <h3>You approve the next step</h3>
                <p>
                  You hear what was found and what the options are, then decide how to proceed. Your
                  house, your call.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROOF */}
        <section className="proof" id="reviews">
          <div className="wrap proof-grid">
            <div className="proof-score">
              <div className="num">
                5.0<em>.</em>
              </div>
              <div className="stars" aria-hidden="true">
                ★★★★★
              </div>
              <div className="cap">33 Google reviews</div>
            </div>
            <div>
              <span className="tag">Proof</span>
              <h2>Rated 5.0 by Queen Creek homeowners.</h2>
              <p>
                Recon Air Systems holds a 5.0-star rating across 33 Google reviews. That is the
                whole claim, because it is the one that can be checked.
              </p>
              <p>
                Search &quot;Recon Air Systems Queen Creek&quot; on Google to read what customers
                said before you call.
              </p>
              <a className="btn btn-ghost" href="tel:+14804446535">
                Call 480-444-6535
              </a>
            </div>
          </div>
        </section>

        {/* BOOKING */}
        <BookingSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
          detail={detail}
          onChangeDetail={setDetail}
          reducedMotion={reducedMotion}
          onFormTypingChange={setIsTypingInForm}
        />

        {/* FAQ */}
        <section id="faq" className="faq-section">
          <div className="wrap">
            <div className="sec-head">
              <span className="tag">Questions</span>
              <h2>Before you call</h2>
            </div>
            <div className="faq-list">
              {FAQS.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <div className="final">
          <div className="wrap">
            <div className="final-copy">
              <h2>Hot house? Tripping breaker? Start with a diagnosis.</h2>
              <p>Recon Air Systems, Queen Creek, Arizona. Rated 5.0 across 33 Google reviews.</p>
            </div>
            <div className="final-actions">
              <a className="btn btn-ink" href="tel:+14804446535">
                Call 480-444-6535
              </a>
              <a className="btn btn-ink-ghost" href="#book">
                Book by text
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="foot">
            <div>
              <h3>RECON AIR SYSTEMS</h3>
              <p>
                Recon Air &amp; Electrical
                <br />
                26220 S 201st St
                <br />
                Queen Creek, AZ 85142
              </p>
              <div className="foot-phone">
                <a href="tel:+14804446535">480-444-6535</a>
                <CopyButton text="480-444-6535" />
              </div>
              <p className="foot-ig">Instagram: @reconairsystems</p>
            </div>
            <div>
              <h3>SERVICES</h3>
              <ul>
                <li>
                  <a href="#services">AC repair &amp; diagnostics</a>
                </li>
                <li>
                  <a href="#services">Heating repair &amp; service</a>
                </li>
                <li>
                  <a href="#services">Electrical diagnostics</a>
                </li>
                <li>
                  <a href="#services">New system estimates</a>
                </li>
                <li>
                  <a href="#services">Maintenance &amp; tune-ups</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>COMPANY</h3>
              <ul>
                <li>
                  <a href="#reviews">Google reviews: 5.0 (33)</a>
                </li>
                <li>
                  <a href="#book">Book a diagnosis</a>
                </li>
                <li>
                  <a href="#faq">Questions</a>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveModal('privacy')}>
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveModal('terms')}>
                    Terms &amp; Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="legal">
            <span>© {currentYear} Recon Air Systems. Concept preview.</span>
            <span>
              Arizona ROC license: <span className="ph">number pending</span>
            </span>
            <span>Serving Queen Creek, Arizona</span>
          </div>
        </div>
      </footer>

      <MobileDock hidden={isTypingInForm || activeModal !== null} />

      <LegalModals activeModal={activeModal} onClose={() => setActiveModal(null)} />
    </>
  );
}
