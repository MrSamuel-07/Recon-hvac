import React, {useEffect, useRef, useState} from 'react';
import {ServiceName, SymptomInfo, SymptomKey, SYMPTOMS} from '../data/reconData';
import {
  BoltIcon,
  PowerIcon,
  SnowflakeIcon,
  ThermostatIcon,
  VolumeIcon,
  WindIcon,
} from './Icons';

interface DiagnosticConsoleProps {
  reducedMotion: boolean;
  onSelectService: (service: ServiceName, detail: string, scroll?: boolean) => void;
}

function getSymptomIcon(key: SymptomKey) {
  switch (key) {
    case 'cooling':
      return <SnowflakeIcon />;
    case 'nostart':
      return <PowerIcon />;
    case 'airflow':
      return <WindIcon />;
    case 'breaker':
      return <BoltIcon />;
    case 'noise':
      return <VolumeIcon />;
    case 'thermostat':
      return <ThermostatIcon />;
  }
}

export function DiagnosticConsole({
  reducedMotion,
  onSelectService,
}: DiagnosticConsoleProps) {
  const [activeKey, setActiveKey] = useState<SymptomKey | null>(null);
  const [scanStatus, setScanStatus] = useState<string>('Ready');
  const [fillPct, setFillPct] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(2);
  const [showNote, setShowNote] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const activeSymptom: SymptomInfo | null =
    SYMPTOMS.find((s) => s.key === activeKey) ?? null;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleSymptomClick = (sym: SymptomInfo) => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    setActiveKey(sym.key);
    onSelectService(sym.service, sym.detail, false);

    if (reducedMotion) {
      setFillPct(100);
      setVisibleCount(sym.checks.length);
      setScanStatus('Ready to book');
      setShowNote(true);
      return;
    }

    setScanStatus('Scanning…');
    setFillPct(0);
    setVisibleCount(0);
    setShowNote(false);

    rafRef.current = window.requestAnimationFrame(() => {
      setFillPct(100);
    });

    let step = 0;
    timerRef.current = window.setInterval(() => {
      if (step < sym.checks.length) {
        step += 1;
        setVisibleCount(step);
      } else {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setScanStatus('Ready to book');
        setShowNote(true);
      }
    }, 260);
  };

  const checksToRender = activeSymptom
    ? activeSymptom.checks
    : [
        'Select a symptom above to run the scan.',
        'We will show the checks that matter and pre-fill your booking.',
      ];

  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (activeSymptom) {
      e.preventDefault();
      onSelectService(activeSymptom.service, activeSymptom.detail, true);
    }
  };

  return (
    <div className="console" aria-labelledby="consoleTitle">
      <div className="console-top">
        <span className="dot" aria-hidden="true" />
        <span>Recon diagnostic scan</span>
        <span className="status" id="scanStatus">
          {scanStatus}
        </span>
      </div>
      <h2 id="consoleTitle">What is your system doing?</h2>
      <p className="sub">
        Pick the symptom. See what a proper diagnosis checks first, then send it straight to us by
        text.
      </p>
      <div className="symptoms" role="group" aria-label="Choose a symptom">
        {SYMPTOMS.map((sym) => (
          <button
            key={sym.key}
            className="sym"
            type="button"
            aria-pressed={activeKey === sym.key}
            onClick={() => handleSymptomClick(sym)}
          >
            {getSymptomIcon(sym.key)}
            {sym.label}
          </button>
        ))}
      </div>
      <div className="scanbar" aria-hidden="true">
        <span
          className="scanbar-fill"
          style={{width: `${fillPct}%`}}
        />
      </div>
      <div className="readout" aria-live="polite">
        <p className="r-title" id="readoutTitle">
          {activeSymptom ? activeSymptom.title : 'Awaiting symptom'}
        </p>
        <ul id="readoutList">
          {checksToRender.map((item, idx) => (
            <li
              key={`${activeKey ?? 'idle'}-${idx}`}
              className={idx < visibleCount ? 'on' : undefined}
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="r-note" id="readoutNote">
          {activeSymptom && showNote ? activeSymptom.note : ''}
        </p>
      </div>
      <a className="btn btn-orange" href="#book" id="consoleCta" onClick={handleBookClick}>
        Book this diagnosis
      </a>
    </div>
  );
}
