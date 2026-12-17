import {FormEvent, useRef, useState} from 'react';
import type {ServiceOption} from '../types';
import {CopyButton, copyToClipboard} from './CopyButton';
import {InstagramIcon, MapPinIcon, MessageIcon, PhoneIcon} from './Icons';

interface BookingSectionProps {
  selectedService: ServiceOption;
  onSelectService: (service: ServiceOption) => void;
  onFormTypingChange: (typing: boolean) => void;
}

const SERVICE_OPTIONS: ServiceOption[] = [
  'Heating repair',
  'AC repair',
  'New system / install',
  'Tune-up / maintenance',
  'Something else',
];

const WHEN_OPTIONS = [
  'As soon as possible',
  'Today',
  'Tomorrow',
  'This week',
  'Just planning ahead',
];

const PHONE_DISPLAY = '502-231-4346';
const PHONE_SMS = '5022314346';

export function BookingSection({
  selectedService,
  onSelectService,
  onFormTypingChange,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [when, setWhen] = useState(WHEN_OPTIONS[0]);
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{name: boolean; phone: boolean; zip: boolean}>({
    name: false,
    phone: false,
    zip: false,
  });

  const [status, setStatus] = useState<{text: string; ok: boolean} | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const zipRef = useRef<HTMLInputElement>(null);
  const blurTimeoutRef = useRef<number | null>(null);

  const validate = (): boolean => {
    let digits = phone.replace(/\D/g, '');
    if (digits.length === 11 && digits.charAt(0) === '1') {
      digits = digits.slice(1);
    }

    const badName = name.trim().length < 2;
    const badPhone = digits.length !== 10;
    const badZip = !/^\d{5}$/.test(zip.trim());

    setErrors({name: badName, phone: badPhone, zip: badZip});

    if (badName) {
      nameRef.current?.focus();
    } else if (badPhone) {
      phoneRef.current?.focus();
    } else if (badZip) {
      zipRef.current?.focus();
    }

    return !(badName || badPhone || badZip);
  };

  const buildSummary = () => {
    const lines = [
      "Hi Henry's Heating & Air Conditioning, I'd like to book service.",
      `Service: ${selectedService}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `ZIP: ${zip.trim()}`,
      `When: ${when}`,
    ];
    const msg = message.trim();
    if (msg) {
      lines.push(`Details: ${msg}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus({
        text: 'A couple of fields need attention above, then your text will be ready to send.',
        ok: false,
      });
      return;
    }

    setStatus({
      text: `Your messaging app should open with the request prefilled to ${PHONE_DISPLAY}. Review it and press send. If nothing opens, tap Copy summary and text it to us, or just call.`,
      ok: true,
    });

    const smsLink = document.createElement('a');
    smsLink.href = `sms:+1${PHONE_SMS}?&body=${encodeURIComponent(buildSummary())}`;
    document.body.appendChild(smsLink);
    smsLink.click();
    smsLink.remove();
  };

  const handleCopySummary = () => {
    if (!validate()) {
      setStatus({
        text: 'Add your name, phone, and ZIP first, then copy the summary.',
        ok: false,
      });
      return;
    }
    copyToClipboard(buildSummary()).then(() => {
      setStatus({
        text: `Summary copied. Text it to ${PHONE_DISPLAY} whenever you're ready.`,
        ok: true,
      });
    });
  };

  const handleFocusIn = () => {
    if (blurTimeoutRef.current !== null) {
      window.clearTimeout(blurTimeoutRef.current);
      blurTimeoutRef.current = null;
    }
    onFormTypingChange(true);
  };

  const handleFocusOut = () => {
    blurTimeoutRef.current = window.setTimeout(() => {
      onFormTypingChange(false);
    }, 60);
  };

  return (
    <section className="section-pad" id="book">
      <div className="wrap grid grid-cols-1 min-[901px]:grid-cols-[0.85fr_1.15fr] gap-[34px] min-[901px]:gap-12 items-start">
        <div>
          <h2>Book service</h2>
          <p className="lede">
            Pick a service, add your details, and the form prepares a text to the shop. Nothing is
            sent until you tap send in your messaging app.
          </p>
          <div className="mt-[22px]">
            <div className="flex gap-3 items-start py-[15px] border-b border-[var(--line)]">
              <PhoneIcon className="w-6 h-6 text-[var(--red)] flex-none mt-[2px]" />
              <div>
                <strong className="block text-[var(--green2)]">502-231-4346</strong>
                <span className="text-[var(--muted)] text-[0.94rem] block">
                  Call or text, open 24 hours
                </span>
                <CopyButton text="502-231-4346" className="mt-[6px]" />
              </div>
            </div>
            <div className="flex gap-3 items-start py-[15px] border-b border-[var(--line)]">
              <MapPinIcon className="w-6 h-6 text-[var(--red)] flex-none mt-[2px]" />
              <div>
                <strong className="block text-[var(--green2)]">7413 Fegenbush Ln</strong>
                <span className="text-[var(--muted)] text-[0.94rem]">Louisville, KY 40228</span>
              </div>
            </div>
            <div className="flex gap-3 items-start py-[15px] border-b border-[var(--line)]">
              <InstagramIcon className="w-6 h-6 text-[var(--red)] flex-none mt-[2px]" />
              <div>
                <strong className="block text-[var(--green2)]">@502hvac</strong>
                <span className="text-[var(--muted)] text-[0.94rem]">
                  Follow the shop on Instagram
                </span>
              </div>
            </div>
          </div>
        </div>

        <form
          id="bookForm"
          noValidate
          onSubmit={handleSubmit}
          onFocus={handleFocusIn}
          onBlur={handleFocusOut}
          className="bg-[var(--paper)] border-2 border-[var(--green)] rounded-[22px] shadow-[var(--shadow)] p-[22px_18px] min-[901px]:p-7"
        >
          <label id="serviceLabel" className="block font-bold text-[var(--green2)] text-[0.93rem] mb-[6px]">
            What do you need?
          </label>
          <div
            className="flex flex-wrap gap-[9px] mt-[10px] mb-[22px]"
            role="group"
            aria-labelledby="serviceLabel"
          >
            {SERVICE_OPTIONS.map((service) => {
              const active = selectedService === service;
              return (
                <button
                  key={service}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectService(service)}
                  className={`border-2 rounded-full min-h-[46px] py-[9px] px-[17px] font-bold transition-colors ${
                    active
                      ? 'bg-[var(--red)] border-[var(--red-dark)] text-white'
                      : 'border-[var(--line)] bg-[var(--cream2)] text-[var(--muted)] hover:bg-[var(--green-soft)]'
                  }`}
                >
                  {service}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 min-[901px]:grid-cols-2 gap-[14px]">
            <div className="mb-4">
              <label
                htmlFor="fName"
                className="block font-bold text-[var(--green2)] text-[0.93rem] mb-[6px]"
              >
                Your name
              </label>
              <input
                ref={nameRef}
                id="fName"
                name="name"
                autoComplete="name"
                placeholder="e.g. Jordan Miller"
                value={name}
                aria-invalid={errors.name ? 'true' : 'false'}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({...prev, name: false}));
                }}
                className={`w-full border-[1.5px] rounded-[12px] px-[14px] py-[13px] min-h-[50px] text-[var(--ink)] ${
                  errors.name
                    ? 'border-[var(--red)] bg-[#fdf0ec]'
                    : 'border-[var(--line)] bg-[var(--cream2)]'
                }`}
              />
              {errors.name && (
                <p className="text-[var(--red-dark)] text-[0.87rem] font-semibold mt-[5px]">
                  Please add your name.
                </p>
              )}
            </div>

            <div className="mb-4">
              <label
                htmlFor="fPhone"
                className="block font-bold text-[var(--green2)] text-[0.93rem] mb-[6px]"
              >
                Mobile number
              </label>
              <input
                ref={phoneRef}
                id="fPhone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="502-555-0100"
                value={phone}
                aria-invalid={errors.phone ? 'true' : 'false'}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({...prev, phone: false}));
                }}
                className={`w-full border-[1.5px] rounded-[12px] px-[14px] py-[13px] min-h-[50px] text-[var(--ink)] ${
                  errors.phone
                    ? 'border-[var(--red)] bg-[#fdf0ec]'
                    : 'border-[var(--line)] bg-[var(--cream2)]'
                }`}
              />
              {errors.phone && (
                <p className="text-[var(--red-dark)] text-[0.87rem] font-semibold mt-[5px]">
                  Please add a valid 10-digit phone number.
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 min-[901px]:grid-cols-2 gap-[14px]">
            <div className="mb-4">
              <label
                htmlFor="fZip"
                className="block font-bold text-[var(--green2)] text-[0.93rem] mb-[6px]"
              >
                ZIP code
              </label>
              <input
                ref={zipRef}
                id="fZip"
                name="zip"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                placeholder="40228"
                value={zip}
                aria-invalid={errors.zip ? 'true' : 'false'}
                onChange={(e) => {
                  setZip(e.target.value);
                  if (errors.zip) setErrors((prev) => ({...prev, zip: false}));
                }}
                className={`w-full border-[1.5px] rounded-[12px] px-[14px] py-[13px] min-h-[50px] text-[var(--ink)] ${
                  errors.zip
                    ? 'border-[var(--red)] bg-[#fdf0ec]'
                    : 'border-[var(--line)] bg-[var(--cream2)]'
                }`}
              />
              {errors.zip && (
                <p className="text-[var(--red-dark)] text-[0.87rem] font-semibold mt-[5px]">
                  Please add your 5-digit ZIP code.
                </p>
              )}
            </div>

            <div className="mb-4">
              <label
                htmlFor="fWhen"
                className="block font-bold text-[var(--green2)] text-[0.93rem] mb-[6px]"
              >
                When works best?
              </label>
              <select
                id="fWhen"
                name="when"
                value={when}
                onChange={(e) => setWhen(e.target.value)}
                className="w-full border-[1.5px] border-[var(--line)] rounded-[12px] bg-[var(--cream2)] px-[14px] py-[13px] min-h-[50px] text-[var(--ink)]"
              >
                {WHEN_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label
              htmlFor="fMsg"
              className="block font-bold text-[var(--green2)] text-[0.93rem] mb-[6px]"
            >
              What&apos;s happening with the system?
            </label>
            <textarea
              id="fMsg"
              name="message"
              placeholder="e.g. AC is running but blowing warm air since this afternoon."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border-[1.5px] border-[var(--line)] rounded-[12px] bg-[var(--cream2)] px-[14px] py-[13px] min-h-[92px] resize-y text-[var(--ink)]"
            />
          </div>

          <div className="flex gap-3 flex-wrap mt-[6px]">
            <button className="btn btn-red whitespace-nowrap" type="submit">
              <MessageIcon />
              Text this to Henry&apos;s
            </button>
            <button
              className="btn btn-ghost whitespace-nowrap"
              type="button"
              onClick={handleCopySummary}
            >
              Copy summary
            </button>
          </div>

          <p className="text-[0.83rem] text-[var(--faint)] mt-[14px]">
            By tapping “Text this to Henry&apos;s,” your messaging app opens with the request
            prefilled to 502-231-4346. You review it and press send. Message and data rates may
            apply. Reply STOP to opt out of texts from the shop.
          </p>

          {status && (
            <div
              className={`mt-4 rounded-[12px] py-[14px] px-4 text-[0.94rem] ${
                status.ok
                  ? 'bg-[var(--green-soft)] text-[var(--green2)]'
                  : 'bg-[#f7ddd6] text-[var(--red-dark)]'
              }`}
              role="status"
              aria-live="polite"
            >
              {status.text}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
