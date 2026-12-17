import {useEffect, useRef} from 'react';
import type {LegalModalType} from '../types';

interface LegalModalProps {
  modalType: LegalModalType;
  onClose: () => void;
}

export function LegalModal({modalType, onClose}: LegalModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!modalType) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [modalType, onClose]);

  if (!modalType) return null;

  const isPrivacy = modalType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-[80] grid place-items-end justify-center bg-[rgba(12,46,37,0.55)] p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-[var(--paper)] w-[min(680px,100%)] max-h-[86dvh] overflow-auto rounded-t-[22px] pt-7 px-[26px] pb-[calc(28px+max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))]">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="float-right bg-[var(--cream)] border-2 border-[var(--line)] w-11 h-11 rounded-full text-[1.15rem] text-[var(--green2)] grid place-items-center"
        >
          ✕
        </button>
        <h2 id="modalTitle" className="!text-[1.5rem] mb-[14px]">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h2>
        <div className="text-[var(--muted)] text-[0.95rem] space-y-3">
          {isPrivacy ? (
            <>
              <p>
                Henry&apos;s Heating &amp; Air Conditioning collects only the details you choose to
                send when you call, text, or use the booking form on this page: your name, phone
                number, ZIP code, and a description of the service you need.
              </p>
              <p>
                The booking form does not submit to a server. It prepares a text message in your own
                messaging app, and nothing is sent until you press send.
              </p>
              <p>
                Your details are used to respond to your request, schedule service, and follow up
                about the work. They are not sold. To ask what information the shop holds about
                you, or to have it deleted, call 502-231-4346.
              </p>
              <p>
                This page does not use advertising trackers. Your browser may store basic
                preferences locally.
              </p>
            </>
          ) : (
            <>
              <p>
                Booking requests sent by text are requests, not confirmed appointments, until the
                shop replies and confirms a time with you.
              </p>
              <p>
                Estimates and pricing are confirmed with you before work begins. Any promotional
                pricing, if offered, will state its conditions at the time of the offer.
              </p>
              <p>
                By texting the shop you agree to receive replies about your request at the number
                you provide. Message and data rates may apply. Reply STOP to opt out.
              </p>
              <p>
                Service is offered in Louisville, Kentucky. Call 502-231-4346 to confirm coverage
                for your address. Kentucky HVAC license number to be added before launch:
                [placeholder].
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
