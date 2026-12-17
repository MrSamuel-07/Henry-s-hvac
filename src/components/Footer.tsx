import type {MouseEvent} from 'react';
import type {LegalModalType} from '../types';
import {CopyButton} from './CopyButton';

interface FooterProps {
  onOpenModal: (type: Exclude<LegalModalType, null>, triggerEl: HTMLButtonElement) => void;
}

export function Footer({onOpenModal}: FooterProps) {
  const handleModalClick = (
    type: Exclude<LegalModalType, null>,
    e: MouseEvent<HTMLButtonElement>
  ) => {
    onOpenModal(type, e.currentTarget);
  };

  return (
    <footer className="bg-[var(--green2)] text-[rgba(247,239,220,0.82)] pt-[52px] pb-[110px] text-[0.94rem] relative z-[1]">
      <div className="wrap">
        <div className="grid grid-cols-1 min-[901px]:grid-cols-[1.3fr_1fr_1fr] gap-[26px] min-[901px]:gap-9">
          <div>
            <h3 className="!text-[var(--cream)] !text-[1.05rem] mb-3">
              Henry&apos;s Heating &amp; Air Conditioning
            </h3>
            <p>Heating and air conditioning service in Louisville, Kentucky. Open 24 hours.</p>
            <a
              className="font-slab text-[1.5rem] text-[var(--gold)] no-underline inline-block my-[6px]"
              href="tel:+15022314346"
            >
              502-231-4346
            </a>
            <br />
            <CopyButton text="502-231-4346" variant="footer" />
          </div>

          <div>
            <h3 className="!text-[var(--cream)] !text-[1.05rem] mb-3">Visit / follow</h3>
            <p>
              7413 Fegenbush Ln
              <br />
              Louisville, KY 40228
            </p>
            <p className="mt-[10px]">Instagram: @502hvac</p>
            <p className="mt-[10px]">★★★★★ 4.9 · 65 Google reviews</p>
          </div>

          <div>
            <h3 className="!text-[var(--cream)] !text-[1.05rem] mb-3">Quick links</h3>
            <ul className="list-none m-0 p-0">
              <li className="my-2">
                <a
                  href="#services"
                  className="py-[6px] min-h-[36px] inline-block text-[rgba(247,239,220,0.88)] underline underline-offset-[3px] text-[0.94rem]"
                >
                  Services
                </a>
              </li>
              <li className="my-2">
                <a
                  href="#book"
                  className="py-[6px] min-h-[36px] inline-block text-[rgba(247,239,220,0.88)] underline underline-offset-[3px] text-[0.94rem]"
                >
                  Book service
                </a>
              </li>
              <li className="my-2">
                <a
                  href="#faq"
                  className="py-[6px] min-h-[36px] inline-block text-[rgba(247,239,220,0.88)] underline underline-offset-[3px] text-[0.94rem]"
                >
                  Common questions
                </a>
              </li>
              <li className="my-2">
                <button
                  type="button"
                  onClick={(e) => handleModalClick('privacy', e)}
                  className="bg-transparent border-0 py-[6px] min-h-[36px] text-[rgba(247,239,220,0.88)] underline underline-offset-[3px] text-[0.94rem] text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li className="my-2">
                <button
                  type="button"
                  onClick={(e) => handleModalClick('terms', e)}
                  className="bg-transparent border-0 py-[6px] min-h-[36px] text-[rgba(247,239,220,0.88)] underline underline-offset-[3px] text-[0.94rem] text-left"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-[34px] pt-5 border-t border-[rgba(247,239,220,0.22)] text-[rgba(247,239,220,0.62)] text-[0.86rem] flex gap-[18px] flex-wrap justify-between">
          <span>Kentucky HVAC license #: [placeholder — to be added before launch]</span>
          <span>Concept preview. Photos to be replaced with real job photos.</span>
        </div>
      </div>
    </footer>
  );
}
