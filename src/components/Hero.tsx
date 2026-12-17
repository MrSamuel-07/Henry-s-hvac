import type {ServiceOption} from '../types';
import {CopyButton} from './CopyButton';
import {MapPinIcon, PhoneIcon} from './Icons';
import {ThermostatDial} from './ThermostatDial';

interface HeroProps {
  onSelectService: (service: ServiceOption) => void;
}

export function Hero({onSelectService}: HeroProps) {
  return (
    <section className="pt-11 pb-14 max-[900px]:py-12" id="top">
      <div className="wrap grid grid-cols-1 min-[901px]:grid-cols-[1.15fr_0.85fr] gap-[34px] min-[901px]:gap-11 items-center">
        <div>
          <div className="flex items-center gap-[10px] flex-wrap font-bold text-[var(--green2)] mb-4">
            <span className="text-[var(--gold)] tracking-[2px] text-[1.05rem]" aria-hidden="true">
              ★★★★★
            </span>
            <span>4.9 on Google · 65 reviews</span>
            <span className="inline-flex items-center gap-[7px] bg-[var(--green)] text-[var(--cream)] rounded-full px-3 py-1 text-[0.85rem]">
              <i className="w-2 h-2 rounded-full bg-[#7fd08a] block" aria-hidden="true" />
              Open 24 hours
            </span>
          </div>

          <h1 className="text-balance">
            Heat out? AC down? <span className="text-[var(--red)]">Call Henry&apos;s.</span>
          </h1>

          <p className="mt-[18px] text-[1.14rem] text-[var(--muted)] max-w-[52ch]">
            Heating and air conditioning service for Louisville homes, day or night. One call or text
            and you are talking to the shop at 7413 Fegenbush Ln, not a call center queue.
          </p>

          <div className="flex gap-3 flex-wrap mt-[26px] items-center">
            <a
              className="btn btn-red max-[900px]:flex-auto whitespace-nowrap"
              href="tel:+15022314346"
            >
              <PhoneIcon />
              502-231-4346
            </a>
            <a
              className="btn btn-ghost max-[900px]:flex-auto whitespace-nowrap"
              href="#book"
            >
              Book service
            </a>
            <CopyButton text="502-231-4346" />
          </div>

          <p className="mt-4 text-[var(--faint)] text-[0.92rem] flex gap-2 items-center flex-wrap">
            <MapPinIcon className="w-4 h-4 text-[var(--red)] flex-none" />
            <span>7413 Fegenbush Ln, Louisville, KY 40228 · Find us on Instagram @502hvac</span>
          </p>
        </div>

        <ThermostatDial onSelectService={onSelectService} />
      </div>
    </section>
  );
}
