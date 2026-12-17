import React, {useRef, useState} from 'react';
import {
  copyTextToClipboard,
  SERVICE_CHIPS,
  ServiceName,
} from '../data/reconData';
import {CopyButton} from './CopyButton';
import {ChatIcon, InstagramIcon, PhoneIcon, PinIcon} from './Icons';

interface BookingSectionProps {
  selectedService: ServiceName;
  onSelectService: (service: ServiceName) => void;
  detail: string;
  onChangeDetail: (val: string) => void;
  reducedMotion: boolean;
  onFormTypingChange: (typing: boolean) => void;
}

export function BookingSection({
  selectedService,
  onSelectService,
  detail,
  onChangeDetail,
  reducedMotion,
  onFormTypingChange,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [errors, setErrors] = useState<{
    name: boolean;
    phone: boolean;
    zip: boolean;
  }>({name: false, phone: false, zip: false});
  const [preparedMsg, setPreparedMsg] = useState<string>('');
  const [showPrepared, setShowPrepared] = useState<boolean>(false);
  const [msgCopied, setMsgCopied] = useState<boolean>(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const zipRef = useRef<HTMLInputElement>(null);
  const preparedRef = useRef<HTMLDivElement>(null);
  const blurTimerRef = useRef<number | null>(null);

  const handleFormFocusIn = () => {
    if (blurTimerRef.current !== null) {
      window.clearTimeout(blurTimerRef.current);
      blurTimerRef.current = null;
    }
    onFormTypingChange(true);
  };

  const handleFormFocusOut = () => {
    blurTimerRef.current = window.setTimeout(() => {
      onFormTypingChange(false);
    }, 60);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    let digits = phone.replace(/\D/g, '');
    if (digits.length === 11 && digits.charAt(0) === '1') {
      digits = digits.slice(1);
    }
    const cleanZip = zip.trim();

    const nameBad = cleanName.length < 2;
    const phoneBad = digits.length !== 10;
    const zipBad = cleanZip !== '' && !/^\d{5}$/.test(cleanZip);

    setErrors({name: nameBad, phone: phoneBad, zip: zipBad});

    if (nameBad || phoneBad || zipBad) {
      if (nameBad) nameRef.current?.focus();
      else if (phoneBad) phoneRef.current?.focus();
      else if (zipBad) zipRef.current?.focus();
      return;
    }

    const pretty = `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
    const lines = [
      `Hi Recon Air, this is ${cleanName}.`,
      `I need: ${selectedService} in Queen Creek${cleanZip ? ` (${cleanZip})` : ''}.`,
      detail.trim() ? `What is happening: ${detail.trim()}` : '',
      `My number: ${pretty}`,
      'Please let me know the next step. Thanks!',
    ].filter(Boolean);

    const msg = lines.join('\n');
    setPreparedMsg(msg);
    setShowPrepared(true);

    window.requestAnimationFrame(() => {
      preparedRef.current?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    });
  };

  const handleCopyPrepared = () => {
    copyTextToClipboard(preparedMsg).then(() => {
      setMsgCopied(true);
      window.setTimeout(() => setMsgCopied(false), 1600);
    });
  };

  return (
    <section id="book">
      <div className="wrap book-grid">
        <div>
          <span className="tag">Service area</span>
          <h2>Based in Queen Creek. Serving Queen Creek.</h2>
          <p className="lede book-lede">
            Recon Air &amp; Electrical is located at 26220 S 201st St in Queen Creek, Arizona. If
            you are in Queen Creek and the air or the power is acting up, start here.
          </p>
          <div className="area-chips">
            <span className="chip">
              <b>Queen Creek, AZ</b>
            </span>
            <span className="chip">85142</span>
            <span className="chip">Air + Electrical</span>
          </div>
          <div className="contact-rows">
            <div className="crow">
              <PhoneIcon />
              <div>
                <div className="k">Call or text</div>
                <a className="v" href="tel:+14804446535">
                  480-444-6535
                </a>
              </div>
              <span className="sp" />
              <CopyButton text="480-444-6535" />
            </div>
            <div className="crow">
              <PinIcon />
              <div>
                <div className="k">Location</div>
                <div className="v v-addr">26220 S 201st St, Queen Creek, AZ 85142</div>
              </div>
            </div>
            <div className="crow">
              <InstagramIcon />
              <div>
                <div className="k">Instagram</div>
                <div className="v">@reconairsystems</div>
              </div>
            </div>
          </div>
        </div>

        <form
          className="book"
          id="bookForm"
          noValidate
          onSubmit={handleSubmit}
          onFocus={handleFormFocusIn}
          onBlur={handleFormFocusOut}
        >
          <h3>Book a diagnosis</h3>
          <p className="fsub">
            Fill this in and we will prepare a text to 480-444-6535 with everything included. You
            press send in your own text app.
          </p>

          <div className="field">
            <label id="svcLabel">What do you need?</label>
            <div className="svc-chips" role="group" aria-labelledby="svcLabel" id="svcChips">
              {SERVICE_CHIPS.map((chip) => (
                <button
                  key={chip.service}
                  className="svc-chip"
                  type="button"
                  aria-pressed={selectedService === chip.service}
                  onClick={() => onSelectService(chip.service)}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="fName">Your name</label>
            <input
              ref={nameRef}
              id="fName"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Jordan Miller"
              value={name}
              aria-invalid={errors.name ? 'true' : 'false'}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({...prev, name: false}));
              }}
            />
            <p className={`err${errors.name ? ' show' : ''}`} id="errName">
              Please enter your name.
            </p>
          </div>

          <div className="field">
            <label htmlFor="fPhone">Mobile number</label>
            <input
              ref={phoneRef}
              id="fPhone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="e.g. 480-555-0123"
              value={phone}
              aria-invalid={errors.phone ? 'true' : 'false'}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({...prev, phone: false}));
              }}
            />
            <p className={`err${errors.phone ? ' show' : ''}`} id="errPhone">
              Please enter a valid 10-digit phone number.
            </p>
          </div>

          <div className="field">
            <label htmlFor="fZip">
              ZIP code <span className="field-note">(Queen Creek)</span>
            </label>
            <input
              ref={zipRef}
              id="fZip"
              name="zip"
              type="text"
              autoComplete="postal-code"
              inputMode="numeric"
              maxLength={5}
              placeholder="85142"
              value={zip}
              aria-invalid={errors.zip ? 'true' : 'false'}
              onChange={(e) => {
                setZip(e.target.value);
                if (errors.zip) setErrors((prev) => ({...prev, zip: false}));
              }}
            />
            <p className={`err${errors.zip ? ' show' : ''}`} id="errZip">
              Enter a 5-digit ZIP, or leave it blank and we will confirm by text.
            </p>
          </div>

          <div className="field">
            <label htmlFor="fDetail">What is happening?</label>
            <textarea
              id="fDetail"
              name="detail"
              placeholder="e.g. AC runs but the house stays at 84. Started yesterday afternoon."
              value={detail}
              onChange={(e) => onChangeDetail(e.target.value)}
            />
          </div>

          <button className="btn btn-orange" type="submit">
            <ChatIcon />
            Prepare my text
          </button>
          <p className="consent">
            By preparing a text, you agree Recon Air Systems may reply to your number about this
            request. Message and data rates may apply. Reply STOP to opt out.
          </p>

          <div
            ref={preparedRef}
            className={`prepared${showPrepared ? ' show' : ''}`}
            id="prepared"
            aria-live="polite"
          >
            <h4>Your text is ready</h4>
            <p>
              Nothing has been sent yet. Open it in your text app and press send, or copy it and
              paste it anywhere.
            </p>
            <textarea
              id="preparedText"
              readOnly
              aria-label="Prepared text message"
              value={preparedMsg}
            />
            <div className="row">
              <a
                className="btn btn-dark btn-sm"
                id="openSms"
                href={`sms:+14804446535?&body=${encodeURIComponent(preparedMsg)}`}
              >
                Open text app
              </a>
              <button
                className="btn btn-outline-dark btn-sm"
                type="button"
                id="copyMsg"
                onClick={handleCopyPrepared}
              >
                {msgCopied ? 'Copied' : 'Copy message'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
