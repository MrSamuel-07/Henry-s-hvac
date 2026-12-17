import {CalendarIcon, MessageIcon, PhoneIcon} from './Icons';

interface MobileDockProps {
  visible: boolean;
}

export function MobileDock({visible}: MobileDockProps) {
  return (
    <nav
      aria-label="Quick contact"
      className={`fixed left-1/2 bottom-[calc(14px+max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))] z-50 hidden max-[900px]:flex items-center bg-[var(--green2)] border-2 border-[rgba(247,239,220,0.35)] rounded-full p-[7px] gap-[6px] shadow-[0_14px_34px_rgba(12,46,37,0.4)] transition-transform duration-300 ease-in-out ${
        visible ? '-translate-x-1/2 translate-y-0' : '-translate-x-1/2 translate-y-[140%]'
      }`}
    >
      <a
        href="sms:+15022314346"
        aria-label="Text Henry's Heating and Air Conditioning"
        className="w-[54px] h-[54px] rounded-full grid place-items-center text-[var(--cream)] no-underline"
      >
        <MessageIcon className="w-6 h-6" />
      </a>
      <a
        href="tel:+15022314346"
        aria-label="Call Henry's Heating and Air Conditioning"
        className="w-[62px] h-[62px] rounded-full grid place-items-center bg-[var(--red)] text-white no-underline"
      >
        <PhoneIcon className="w-[27px] h-[27px]" />
      </a>
      <a
        href="#book"
        aria-label="Book service"
        className="w-[54px] h-[54px] rounded-full grid place-items-center text-[var(--cream)] no-underline"
      >
        <CalendarIcon className="w-6 h-6" />
      </a>
    </nav>
  );
}
