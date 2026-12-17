import {
  ClockIcon,
  FlameIcon,
  InstagramIcon,
  MapPinIcon,
  StarFillIcon,
  SunWarmIcon,
  WindIcon,
  WrenchIcon,
} from './Icons';

export function TrustAndProblems() {
  return (
    <>
      <div className="striped-rule" aria-hidden="true" />

      {/* TRUST */}
      <section className="bg-[var(--green)] text-[var(--cream)] p-0" aria-label="Why homeowners call Henry's">
        <div className="wrap grid grid-cols-2 min-[901px]:grid-cols-4">
          <div className="py-[22px] px-5 flex gap-[13px] items-start">
            <StarFillIcon className="w-[26px] h-[26px] flex-none text-[var(--gold)] mt-[2px]" />
            <div>
              <strong className="block text-[1.02rem] leading-[1.3]">4.9 on Google</strong>
              <span className="text-[rgba(247,239,220,0.75)] text-[0.88rem]">
                From 65 customer reviews
              </span>
            </div>
          </div>
          <div className="py-[22px] px-5 flex gap-[13px] items-start border-l border-[rgba(247,239,220,0.22)]">
            <ClockIcon className="w-[26px] h-[26px] flex-none text-[var(--gold)] mt-[2px]" />
            <div>
              <strong className="block text-[1.02rem] leading-[1.3]">Open 24 hours</strong>
              <span className="text-[rgba(247,239,220,0.75)] text-[0.88rem]">
                Call or text any time
              </span>
            </div>
          </div>
          <div className="py-[22px] px-5 flex gap-[13px] items-start min-[901px]:border-l max-[900px]:border-t border-[rgba(247,239,220,0.22)]">
            <MapPinIcon className="w-[26px] h-[26px] flex-none text-[var(--gold)] mt-[2px]" />
            <div>
              <strong className="block text-[1.02rem] leading-[1.3]">Louisville based</strong>
              <span className="text-[rgba(247,239,220,0.75)] text-[0.88rem]">
                7413 Fegenbush Ln, 40228
              </span>
            </div>
          </div>
          <div className="py-[22px] px-5 flex gap-[13px] items-start border-l max-[900px]:border-t border-[rgba(247,239,220,0.22)]">
            <InstagramIcon className="w-[26px] h-[26px] flex-none text-[var(--gold)] mt-[2px]" />
            <div>
              <strong className="block text-[1.02rem] leading-[1.3]">@502hvac</strong>
              <span className="text-[rgba(247,239,220,0.75)] text-[0.88rem]">
                See the shop on Instagram
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="section-pad">
        <div className="wrap grid grid-cols-1 min-[901px]:grid-cols-[0.9fr_1.1fr] gap-[34px] min-[901px]:gap-12 items-start">
          <div>
            <h2>Sound familiar?</h2>
            <p className="lede">
              Most calls start the same way: the house is not the temperature the thermostat says it
              should be. Tell us which one sounds like your place and we will take it from there.
            </p>
            <div className="flex gap-3 flex-wrap mt-[26px] items-center">
              <a className="btn btn-green whitespace-nowrap" href="tel:+15022314346">
                Call 502-231-4346
              </a>
            </div>
          </div>

          <div className="border-t-2 border-[var(--green)]">
            <div className="flex gap-4 py-[18px] px-1 border-b border-[var(--line)] items-start">
              <SunWarmIcon className="w-[26px] h-[26px] text-[var(--red)] flex-none mt-[2px]" />
              <div>
                <strong className="block text-[var(--green2)]">
                  The AC runs but the house stays warm
                </strong>
                <p className="text-[var(--muted)] text-[0.96rem]">
                  Weak cooling, warm air at the vents, or a system that never shuts off.
                </p>
              </div>
            </div>
            <div className="flex gap-4 py-[18px] px-1 border-b border-[var(--line)] items-start">
              <FlameIcon className="w-[26px] h-[26px] text-[var(--red)] flex-none mt-[2px]" />
              <div>
                <strong className="block text-[var(--green2)]">The furnace won&apos;t kick on</strong>
                <p className="text-[var(--muted)] text-[0.96rem]">
                  Cold mornings, short cycling, or heat that gives up halfway through the night.
                </p>
              </div>
            </div>
            <div className="flex gap-4 py-[18px] px-1 border-b border-[var(--line)] items-start">
              <WindIcon className="w-[26px] h-[26px] text-[var(--red)] flex-none mt-[2px]" />
              <div>
                <strong className="block text-[var(--green2)]">Some rooms never feel right</strong>
                <p className="text-[var(--muted)] text-[0.96rem]">
                  One bedroom roasting, another freezing, and the thermostat caught in the middle.
                </p>
              </div>
            </div>
            <div className="flex gap-4 py-[18px] px-1 border-b border-[var(--line)] items-start">
              <WrenchIcon className="w-[26px] h-[26px] text-[var(--red)] flex-none mt-[2px]" />
              <div>
                <strong className="block text-[var(--green2)]">It&apos;s just old and loud</strong>
                <p className="text-[var(--muted)] text-[0.96rem]">
                  Rattles, bangs, and a system you are not sure will make it through the season.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
