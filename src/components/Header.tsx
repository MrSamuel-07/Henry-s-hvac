import {useState} from 'react';
import {PhoneIcon} from './Icons';

export function Header() {
  const [showConceptBar, setShowConceptBar] = useState(true);

  return (
    <>
      {showConceptBar && (
        <div className="bg-[var(--green2)] text-[#f3ead2] text-[0.86rem] relative z-[1]">
          <div className="wrap flex gap-[14px] items-center justify-between py-[9px]">
            <p>
              <strong>Concept preview</strong> for Henry&apos;s Heating &amp; Air Conditioning. Photos
              and Kentucky license number are placeholders to be added before launch.
            </p>
            <button
              type="button"
              onClick={() => setShowConceptBar(false)}
              aria-label="Dismiss concept preview note"
              className="bg-transparent border border-[rgba(243,234,210,0.5)] text-[#f3ead2] rounded-full min-w-[36px] min-h-[36px] text-base leading-none flex-none grid place-items-center"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 bg-[rgba(247,239,220,0.94)] backdrop-blur-[8px] border-b-2 border-[var(--green)] z-40">
        <div className="wrap flex items-center gap-[14px] py-[10px]">
          <div className="brand-badge" aria-hidden="true">
            H
          </div>
          <div className="min-w-0">
            <strong className="block font-slab font-normal text-[var(--green2)] text-[0.92rem] md:text-[1.02rem] leading-[1.15] md:whitespace-nowrap md:overflow-hidden md:text-ellipsis">
              Henry&apos;s Heating &amp; Air Conditioning
            </strong>
            <span className="text-[0.82rem] text-[var(--muted)] font-semibold block">
              Louisville, Kentucky · Open 24 hours
            </span>
          </div>
          <div className="ml-auto flex items-center gap-[10px] flex-none">
            <a
              className="hidden min-[901px]:inline font-extrabold text-[var(--green2)] no-underline text-[1.05rem] whitespace-nowrap"
              href="tel:+15022314346"
            >
              502-231-4346
            </a>
            <a
              className="btn btn-red max-[900px]:px-4 max-[900px]:py-[10px] max-[900px]:min-h-[44px] whitespace-nowrap"
              href="tel:+15022314346"
            >
              <PhoneIcon />
              Call now
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
