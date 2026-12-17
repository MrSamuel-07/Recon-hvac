import React, {useEffect, useRef} from 'react';

export type ModalType = 'privacy' | 'terms' | null;

interface LegalModalsProps {
  activeModal: ModalType;
  onClose: () => void;
}

export function LegalModals({activeModal, onClose}: LegalModalsProps) {
  const privacyCloseRef = useRef<HTMLButtonElement>(null);
  const termsCloseRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (activeModal) {
      lastFocusRef.current = document.activeElement as HTMLElement | null;
      if (activeModal === 'privacy') {
        privacyCloseRef.current?.focus();
      } else {
        termsCloseRef.current?.focus();
      }
    } else if (lastFocusRef.current && typeof lastFocusRef.current.focus === 'function') {
      lastFocusRef.current.focus();
      lastFocusRef.current = null;
    }
  }, [activeModal]);

  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  return (
    <>
      <div
        className={`modal${activeModal === 'privacy' ? ' open' : ''}`}
        id="privacyModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacyTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="modal-box">
          <h3 id="privacyTitle">Privacy Policy</h3>
          <p>
            This concept website does not collect or store your information on a server. The booking
            form runs entirely in your browser and prepares a text message that you choose whether
            to send from your own phone.
          </p>
          <p>
            If you call or text 480-444-6535, Recon Air Systems may use your name, phone number, and
            service details to respond to your request, schedule work, and keep service records.
            Reply STOP to any text to opt out of further messages.
          </p>
          <p>
            Your information is not sold. It may be shared only where needed to complete requested
            work or where required by law. To ask about information held about you, call
            480-444-6535.
          </p>
          <button
            ref={privacyCloseRef}
            className="btn btn-orange modal-close"
            type="button"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>

      <div
        className={`modal${activeModal === 'terms' ? ' open' : ''}`}
        id="termsModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="termsTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="modal-box">
          <h3 id="termsTitle">Terms &amp; Conditions</h3>
          <p>
            This is a concept preview website for Recon Air Systems (Recon Air &amp; Electrical),
            Queen Creek, Arizona. Details shown, including services described, should be confirmed
            directly with the company before work is scheduled.
          </p>
          <p>
            Submitting the booking form does not schedule an appointment. It prepares a text message
            on your device. An appointment exists only once the company confirms it with you.
          </p>
          <p>
            Diagnostic findings, repair options, and pricing are provided by the company after
            inspecting your system. No price or outcome is promised by this website. Arizona ROC
            license number to be added before launch.
          </p>
          <button
            ref={termsCloseRef}
            className="btn btn-orange modal-close"
            type="button"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </>
  );
}
