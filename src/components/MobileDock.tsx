import React, {useEffect, useState} from 'react';
import {CalendarIcon, ChatIcon, PhoneIcon} from './Icons';

interface MobileDockProps {
  hidden: boolean;
}

export function MobileDock({hidden}: MobileDockProps) {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      setPastHero(window.scrollY > 560);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, {passive: true});
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const show = pastHero && !hidden;

  return (
    <nav className={`dock${show ? ' show' : ''}`} id="dock" aria-label="Quick contact">
      <a
        className="primary"
        href="tel:+14804446535"
        aria-label="Call Recon Air Systems at 480-444-6535"
      >
        <PhoneIcon />
      </a>
      <a
        href="sms:+14804446535?&body=Hi%20Recon%20Air%2C%20I%20need%20help%20in%20Queen%20Creek."
        aria-label="Text Recon Air Systems"
      >
        <ChatIcon />
      </a>
      <a href="#book" aria-label="Book a diagnosis">
        <CalendarIcon />
      </a>
    </nav>
  );
}
