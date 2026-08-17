const journeySteps = [
  { label: 'Applied', detail: 'Your application enters the pipeline' },
  { label: 'Online Assessment', detail: 'Aptitude and coding rounds' },
  { label: 'Technical Interview', detail: 'Panel reviews your fundamentals' },
  { label: 'HR Interview', detail: 'Fit and offer discussion' },
  { label: 'Offer', detail: 'Journey complete' },
];

const AuthLayout = ({ children, heading, subheading }) => {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] bg-paper">
      {/* Left: brand + signature journey visual — hidden on small screens */}
      <div className="hidden lg:flex relative flex-col justify-between bg-forest-900 text-paper px-12 py-12 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, var(--color-gold-400) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative z-10 flex items-center gap-3">
          <div className="h-9 w-9 rounded-full border-2 border-gold-500 flex items-center justify-center">
            <span className="font-display text-gold-400 text-lg">C</span>
          </div>
          <span className="font-display text-xl tracking-wide">Campus Placement</span>
        </div>

        <div className="relative z-10">
          <p className="font-display text-3xl leading-snug text-paper mb-2">
            Every offer starts
            <br />
            as a single application.
          </p>
          <p className="text-slate-400 text-sm mb-10 max-w-sm">
            Track every stage of your placement season — from the first submission to the offer
            letter — in one dashboard built for the season ahead.
          </p>

          <ol className="space-y-0">
            {journeySteps.map((step, index) => {
              const isLast = index === journeySteps.length - 1;
              return (
                <li key={step.label} className="relative flex gap-4 pb-8 last:pb-0">
                  {!isLast && (
                    <span
                      className="absolute left-[9px] top-5 bottom-0 w-px bg-forest-500"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`relative z-10 mt-1 h-[19px] w-[19px] shrink-0 rounded-full border-2 flex items-center justify-center ${
                      isLast ? 'border-gold-500 bg-gold-500' : 'border-forest-500 bg-forest-900'
                    }`}
                  >
                    {isLast && <span className="h-[7px] w-[7px] rounded-full bg-forest-900" />}
                  </span>
                  <div>
                    <p className="text-paper font-medium text-sm">{step.label}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{step.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <p className="relative z-10 text-slate-400 text-xs">
          Built for students navigating placement season, end to end.
        </p>
      </div>

      {/* Right: form panel */}
      <div className="flex items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="h-9 w-9 rounded-full border-2 border-gold-500 flex items-center justify-center">
              <span className="font-display text-forest-700 dark:text-gold-400 text-lg">C</span>
            </div>
            <span className="font-display text-xl tracking-wide text-ink">
              Campus Placement
            </span>
          </div>

          <h1 className="font-display text-2xl text-ink mb-1.5">{heading}</h1>
          {subheading && <p className="text-slate-600 text-sm mb-8">{subheading}</p>}

          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
