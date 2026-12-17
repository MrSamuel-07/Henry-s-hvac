import type {ServiceOption} from '../types';
import {FlameIcon, SnowflakeIcon, WrenchIcon} from './Icons';

interface ServicesAndStepsProps {
  onSelectService: (service: ServiceOption) => void;
}

export function ServicesAndSteps({onSelectService}: ServicesAndStepsProps) {
  return (
    <>
      {/* SERVICES */}
      <section className="section-pad bg-[var(--cream2)] border-y border-[var(--line)]" id="services">
        <div className="wrap">
          <h2>What we work on</h2>
          <p className="lede">
            Heating and air conditioning for Louisville homes. Pick the closest match and it will be
            filled in on the booking form for you.
          </p>
          <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-5 mt-9">
            <article className="service-card">
              <FlameIcon className="w-[46px] h-[46px] text-[var(--red)]" />
              <h3 className="mt-[14px]">Heating</h3>
              <p className="text-[var(--muted)] mt-[9px] text-[0.97rem]">
                Furnace trouble on a cold Louisville night is exactly what the 24-hour line is for.
              </p>
              <ul className="mt-[14px] mb-5 p-0 list-none text-[var(--muted)] text-[0.94rem]">
                <li>Furnace repair</li>
                <li>Heat pump service</li>
                <li>Heating system replacement</li>
              </ul>
              <a
                className="btn btn-ghost mt-auto self-start whitespace-nowrap"
                href="#book"
                onClick={() => onSelectService('Heating repair')}
              >
                Book heating service
              </a>
            </article>

            <article className="service-card">
              <SnowflakeIcon className="w-[46px] h-[46px] text-[var(--red)]" />
              <h3 className="mt-[14px]">Cooling</h3>
              <p className="text-[var(--muted)] mt-[9px] text-[0.97rem]">
                When the AC quits in July, you do not want to wait until Monday to talk to somebody.
              </p>
              <ul className="mt-[14px] mb-5 p-0 list-none text-[var(--muted)] text-[0.94rem]">
                <li>AC repair</li>
                <li>Cooling system replacement</li>
                <li>Airflow and comfort problems</li>
              </ul>
              <a
                className="btn btn-ghost mt-auto self-start whitespace-nowrap"
                href="#book"
                onClick={() => onSelectService('AC repair')}
              >
                Book cooling service
              </a>
            </article>

            <article className="service-card">
              <WrenchIcon className="w-[46px] h-[46px] text-[var(--red)]" />
              <h3 className="mt-[14px]">Maintenance &amp; installs</h3>
              <p className="text-[var(--muted)] mt-[9px] text-[0.97rem]">
                Seasonal tune-ups and new systems, sized and set up for the house you actually live
                in.
              </p>
              <ul className="mt-[14px] mb-5 p-0 list-none text-[var(--muted)] text-[0.94rem]">
                <li>Seasonal tune-ups</li>
                <li>New system installs</li>
                <li>Thermostat help</li>
              </ul>
              <a
                className="btn btn-ghost mt-auto self-start whitespace-nowrap"
                href="#book"
                onClick={() => onSelectService('Tune-up / maintenance')}
              >
                Book maintenance
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="section-pad">
        <div className="wrap">
          <h2>How it works</h2>
          <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-5 mt-9">
            <div className="p-6 border-t-4 border-[var(--red)] bg-[rgba(255,253,247,0.65)] rounded-b-[var(--radius)]">
              <div className="font-slab text-[2rem] text-[var(--red)] leading-none tabular-nums">
                1
              </div>
              <h3 className="mt-[10px] text-[1.08rem]">Call, text, or book</h3>
              <p className="text-[var(--muted)] mt-2 text-[0.96rem]">
                Reach the shop at 502-231-4346 any hour, or send the short form below and it arrives
                as a text.
              </p>
            </div>
            <div className="p-6 border-t-4 border-[var(--red)] bg-[rgba(255,253,247,0.65)] rounded-b-[var(--radius)]">
              <div className="font-slab text-[2rem] text-[var(--red)] leading-none tabular-nums">
                2
              </div>
              <h3 className="mt-[10px] text-[1.08rem]">Tell us what&apos;s happening</h3>
              <p className="text-[var(--muted)] mt-2 text-[0.96rem]">
                What the system is doing, when it started, and anything it is doing differently than
                usual.
              </p>
            </div>
            <div className="p-6 border-t-4 border-[var(--red)] bg-[rgba(255,253,247,0.65)] rounded-b-[var(--radius)]">
              <div className="font-slab text-[2rem] text-[var(--red)] leading-none tabular-nums">
                3
              </div>
              <h3 className="mt-[10px] text-[1.08rem]">We confirm the next step</h3>
              <p className="text-[var(--muted)] mt-2 text-[0.96rem]">
                We reply with the plan for your visit so you know what happens before anyone shows
                up.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="section-pad bg-[var(--green2)] text-[var(--cream)]">
        <div className="wrap">
          <h2 className="!text-[var(--cream)]">Louisville keeps the number saved</h2>
          <p className="lede !text-[rgba(247,239,220,0.78)]">
            No stock-photo testimonials here. Just the numbers on the listing and the shop on
            Fegenbush Lane.
          </p>
          <div className="grid grid-cols-2 min-[901px]:grid-cols-4 gap-5 mt-[38px]">
            <div className="border-[1.5px] border-[rgba(247,239,220,0.35)] rounded-[var(--radius)] py-6 px-5 text-center">
              <div className="font-slab text-[2.5rem] leading-none text-[var(--gold)] tabular-nums">
                4.9
              </div>
              <p className="text-[rgba(247,239,220,0.8)] text-[0.92rem] mt-[9px]">Google rating</p>
            </div>
            <div className="border-[1.5px] border-[rgba(247,239,220,0.35)] rounded-[var(--radius)] py-6 px-5 text-center">
              <div className="font-slab text-[2.5rem] leading-none text-[var(--gold)] tabular-nums">
                65
              </div>
              <p className="text-[rgba(247,239,220,0.8)] text-[0.92rem] mt-[9px]">Google reviews</p>
            </div>
            <div className="border-[1.5px] border-[rgba(247,239,220,0.35)] rounded-[var(--radius)] py-6 px-5 text-center">
              <div className="font-slab text-[2.5rem] leading-none text-[var(--gold)] tabular-nums">
                24h
              </div>
              <p className="text-[rgba(247,239,220,0.8)] text-[0.92rem] mt-[9px]">
                Open, every day
              </p>
            </div>
            <div className="border-[1.5px] border-[rgba(247,239,220,0.35)] rounded-[var(--radius)] py-6 px-5 text-center">
              <div className="font-slab text-[2.5rem] leading-none text-[var(--gold)] tabular-nums">
                40228
              </div>
              <p className="text-[rgba(247,239,220,0.8)] text-[0.92rem] mt-[9px]">
                Louisville, KY shop ZIP
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
