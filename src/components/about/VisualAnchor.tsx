import Icon from "@/components/ui/Icon";

// Every figure here comes from the CV — keep the two in step.
const FACTS = [
  { value: "5+ yrs", label: "Production React" },
  { value: "4 yrs", label: "Next.js" },
  { value: "100+", label: "Genuine leads a week · delhi-ivf.com" },
  { value: "300+", label: "Leads, ~70% to a callback · fundassist.ai" },
];

export default function VisualAnchor() {
  return (
    <section className="w-full px-who-margin md:px-who-margin-desktop py-who-space-md">
      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-who-gutter-desktop items-stretch">
        <div className="md:col-span-8 rounded-xl bg-white p-who-space-lg shadow-sm flex flex-col justify-between gap-who-space-lg">
          <div className="flex flex-col">
            <span className="font-who-label-pill text-who-label-pill uppercase text-teal-ink tracking-widest">
              AT A GLANCE
            </span>
            <span className="font-who-headline-sm text-who-headline-sm text-navy">
              Careful frontend development &amp; AI integration
            </span>
          </div>
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-who-space-md">
            {FACTS.map((fact) => (
              <div key={fact.label} className="border-t border-navy/15 pt-who-space-sm">
                <dt className="sr-only">{fact.label}</dt>
                <dd className="font-who-headline-md text-who-headline-md text-navy">
                  {fact.value}
                </dd>
                <dd className="font-who-body-sm text-who-body-sm text-navy/80">
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="md:col-span-4 bg-navy text-cream rounded-xl p-who-space-lg flex flex-col justify-between h-full min-h-[220px]">
          <div className="flex flex-col gap-who-space-xs">
            <div className="inline-flex items-center gap-who-space-xs text-coral-light">
              <Icon name="verified" className="h-[18px] w-[18px]" />
              <span className="font-who-label-eyebrow text-who-label-eyebrow uppercase tracking-widest">
                How I Work
              </span>
            </div>
            <p className="font-who-body-md text-who-body-md text-cream mt-who-space-xs">
              &ldquo;Good code should read like good writing: clear,
              intentional, and free of clutter.&rdquo;
            </p>
          </div>
          <div className="flex items-center gap-who-space-sm pt-who-space-md">
            <div className="w-8 h-8 rounded-full bg-teal/20 flex items-center justify-center text-teal">
              <Icon name="terminal" className="h-4 w-4" />
            </div>
            <span className="font-who-label-interactive text-who-label-interactive text-cream/70 uppercase tracking-wider">
              New Delhi, India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
