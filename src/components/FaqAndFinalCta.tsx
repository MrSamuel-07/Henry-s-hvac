const FAQ_ITEMS = [
  {
    q: 'Are you really open 24 hours?',
    a: 'Yes, the shop lists 24-hour availability. Call or text 502-231-4346 any time, including nights and weekends, and tell us what the system is doing.',
  },
  {
    q: 'Where are you located?',
    a: '7413 Fegenbush Ln, Louisville, KY 40228. Service is for Louisville homes; if you are not sure whether your address is covered, call or text and ask before booking.',
  },
  {
    q: 'What should I have ready when I call?',
    a: 'Your name, address, what the system is doing (or not doing), and when the problem started. If you know the brand or age of the unit, that helps too, but it is not required.',
  },
  {
    q: 'Do you handle both heating and cooling?',
    a: 'Yes. Heating repair, AC repair, tune-ups, and new system installs are all booked through the same number: 502-231-4346.',
  },
  {
    q: 'How does the booking form work?',
    a: 'It prepares a text message to the shop with your details filled in. Your messaging app opens so you can review it, and nothing is sent until you press send. Prefer to talk? Just call instead.',
  },
];

export function FaqAndFinalCta() {
  return (
    <>
      {/* FAQ */}
      <section className="section-pad bg-[var(--cream2)] border-y border-[var(--line)]" id="faq">
        <div className="wrap">
          <h2>Common questions</h2>
          <div className="max-w-[820px] mt-8 border-t-2 border-[var(--green)]">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="border-b border-[var(--line)]">
                <summary className="faq-summary">{item.q}</summary>
                <p className="text-[var(--muted)] px-1 pb-5 max-w-[68ch]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-pad bg-[var(--red)] text-white text-center">
        <div className="wrap">
          <h2 className="!text-white">Too hot, too cold, or just too loud?</h2>
          <p className="text-[rgba(255,255,255,0.88)] mt-[14px] mx-auto mb-[26px] max-w-[56ch]">
            Henry&apos;s Heating &amp; Air Conditioning, Louisville. Rated 4.9 from 65 Google
            reviews, open 24 hours.
          </p>
          <div className="flex gap-3 flex-wrap mt-[26px] items-center justify-center">
            <a
              className="btn !bg-white !border-white !text-[var(--red-dark)] shadow-[0_4px_0_rgba(0,0,0,0.25)] whitespace-nowrap"
              href="tel:+15022314346"
            >
              Call 502-231-4346
            </a>
            <a
              className="btn !bg-transparent !text-white !border-[rgba(255,255,255,0.8)] !shadow-none whitespace-nowrap"
              href="#book"
            >
              Book service
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
