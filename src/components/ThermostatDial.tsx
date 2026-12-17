import {useMemo, useState} from 'react';
import type {ServiceOption} from '../types';

export type ThermostatMode = 'heat' | 'cool' | 'off';

interface ThermostatDialProps {
  onSelectService: (service: ServiceOption) => void;
}

const PHONE_DISPLAY = '502-231-4346';

export function ThermostatDial({onSelectService}: ThermostatDialProps) {
  const [temp, setTemp] = useState<number>(72);
  const [mode, setMode] = useState<ThermostatMode>('cool');

  const ticks = useMemo(() => {
    return Array.from({length: 21}, (_, i) => {
      const angle = ((-135 + i * 13.5) * Math.PI) / 180;
      const isMajor = i % 5 === 0;
      const r1 = isMajor ? 68 : 73;
      const r2 = 79;
      return {
        x1: 100 + r1 * Math.sin(angle),
        y1: 100 - r1 * Math.cos(angle),
        x2: 100 + r2 * Math.sin(angle),
        y2: 100 - r2 * Math.cos(angle),
        strokeWidth: isMajor ? 3.4 : 2.4,
      };
    });
  }, []);

  const needleDeg = -135 + ((temp - 55) / (90 - 55)) * 270;

  return (
    <div className="dial-card" aria-label="Interactive thermostat">
      <p className="font-slab text-[var(--green2)] text-[1rem] tracking-[0.04em]">
        THE HENRY&apos;S THERMOSTAT
      </p>
      <p className="text-[var(--faint)] text-[0.86rem] mt-[2px]">
        Set it where you like it. If your system won&apos;t get there, that&apos;s our job.
      </p>

      <div className="relative w-[min(272px,74vw)] aspect-square mt-[18px] mb-[6px] mx-auto">
        <svg viewBox="0 0 200 200" className="w-full h-full block" aria-hidden="true">
          <circle cx="100" cy="100" r="94" fill="#123f33" />
          <circle cx="100" cy="100" r="86" fill="#f7efdc" />
          <circle
            cx="100"
            cy="100"
            r="86"
            fill="none"
            stroke="#b63a2e"
            strokeWidth="2"
            strokeDasharray="3 6"
          />
          <g stroke="#123f33" strokeLinecap="round">
            {ticks.map((t, idx) => (
              <line
                key={idx}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                strokeWidth={t.strokeWidth}
              />
            ))}
          </g>
          <g
            style={{
              transformOrigin: '100px 100px',
              transform: `rotate(${needleDeg}deg)`,
              transition: 'transform .35s ease',
            }}
          >
            <path d="M100 100 L100 30" stroke="#b63a2e" strokeWidth="5" strokeLinecap="round" />
            <circle cx="100" cy="30" r="6" fill="#b63a2e" />
          </g>
          <circle cx="100" cy="100" r="58" fill="#fffdf7" stroke="#123f33" strokeWidth="2" />
        </svg>
        <div className="absolute inset-0 grid place-content-center text-center pointer-events-none">
          <div className="font-slab text-[3.4rem] text-[var(--green2)] leading-none tabular-nums">
            <span>{temp}</span>°
          </div>
          <div className="font-extrabold tracking-[0.14em] text-[0.78rem] text-[var(--red)] mt-1">
            {mode.toUpperCase()}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-[10px] mt-3 relative">
        <button
          type="button"
          onClick={() => setTemp((t) => Math.max(55, t - 1))}
          aria-label="Lower temperature"
          className="w-[52px] h-[52px] rounded-full border-2 border-[var(--green)] bg-[var(--cream2)] text-[var(--green2)] text-[1.5rem] font-extrabold leading-none active:bg-[var(--green-soft)]"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => setTemp((t) => Math.min(90, t + 1))}
          aria-label="Raise temperature"
          className="w-[52px] h-[52px] rounded-full border-2 border-[var(--green)] bg-[var(--cream2)] text-[var(--green2)] text-[1.5rem] font-extrabold leading-none active:bg-[var(--green-soft)]"
        >
          +
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-[14px] relative flex-wrap" role="group" aria-label="Thermostat mode">
        {(['heat', 'cool', 'off'] as const).map((m) => {
          const active = mode === m;
          const activeClasses =
            m === 'heat'
              ? 'bg-[var(--red)] border-[var(--red-dark)] text-[var(--cream)]'
              : 'bg-[var(--green)] border-[var(--green)] text-[var(--cream)]';

          return (
            <button
              key={m}
              type="button"
              aria-pressed={active}
              onClick={() => setMode(m)}
              className={`border-2 rounded-full min-h-[44px] px-[18px] py-2 font-extrabold transition-colors ${
                active
                  ? activeClasses
                  : 'border-[var(--line)] bg-transparent text-[var(--muted)] hover:bg-[var(--green-soft)]'
              }`}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          );
        })}
      </div>

      <p className="mt-[14px] text-[var(--muted)] text-[0.94rem] min-h-[1.5em] relative" aria-live="polite">
        {mode === 'cool' && (
          <>
            Cooling to <strong className="text-[var(--green2)]">{temp}°</strong>. Not getting there?{' '}
            <a
              href="#book"
              onClick={() => onSelectService('AC repair')}
              className="text-[var(--green)] underline"
            >
              Book AC repair
            </a>
            .
          </>
        )}
        {mode === 'heat' && (
          <>
            Heating to <strong className="text-[var(--green2)]">{temp}°</strong>. House still cold?{' '}
            <a
              href="#book"
              onClick={() => onSelectService('Heating repair')}
              className="text-[var(--green)] underline"
            >
              Book heating repair
            </a>
            .
          </>
        )}
        {mode === 'off' && (
          <>
            System off. If it won&apos;t turn back on,{' '}
            <a href="tel:+15022314346" className="text-[var(--green)] underline">
              call {PHONE_DISPLAY}
            </a>{' '}
            — open 24 hours.
          </>
        )}
      </p>
    </div>
  );
}
