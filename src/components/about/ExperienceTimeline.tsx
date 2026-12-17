import type { ReactNode } from "react";
import { StackCard, StackCards } from "@/components/ui/StackCards";
import Icon from "@/components/ui/Icon";

type Role = {
  label: string;
  title: string;
  company: string;
  period: string;
  isCurrent?: boolean;
  /** Bullets mirror the CV (Mohd_Irfan_CV.pdf) — keep the two in step. */
  highlights: ReactNode[];
};

// Stacked oldest to newest, so the current role scrolls to rest on top of the stack.
const roles: Role[] = [
  {
    label: "FIRST ROLE",
    title: "Jr. Web Developer",
    company: "Delhi Web Master",
    period: "Aug 2020 – Dec 2021",
    highlights: [
      "Built responsive, cross-browser websites with HTML, CSS, JavaScript and Bootstrap for 5+ clients, turning design mockups into interactive pages.",
    ],
  },
  {
    label: "PREVIOUS ROLE",
    title: "Frontend Developer",
    company: "NexGen Innovators",
    period: "Dec 2021 – Jan 2025",
    highlights: [
      "Built and maintained reusable React component libraries and a shared design system used across client projects, keeping component APIs consistent and easy to extend.",
      "Optimized rendering and load times on slow networks with code splitting, lazy loading, dynamic imports and leaner state management.",
      "Built loading, empty and error states for API-driven views so the UI behaved predictably when data was slow, missing or failed.",
      "Developed HL Giggs, a headless WooCommerce store on Next.js with custom product pages and mobile-friendly dashboards.",
      "Delivered client projects including Omuni (site revamp), Vision Media and Mink Lifestyle Retail, plus a custom WordPress theme with social login for kcsshop.in.",
    ],
  },
  {
    label: "CURRENT ROLE",
    title: "Full Stack Developer",
    company: "NexGen Innovators",
    period: "Feb 2025 – Present",
    isCurrent: true,
    highlights: [
      <>
        Owned the rebuild of delhi-ivf.com from React to Next.js to fix SEO and
        page speed, restructuring components and data flow. Built the enquiry
        flow with WhatsApp OTP verification before submit and integrated it
        with the LeadSquared CRM API.{" "}
        <strong className="text-navy">Cut spam by about 80%</strong>; the site
        now sends <strong className="text-navy">100+ genuine leads a week</strong>.
      </>,
      <>
        Built the AI lead-capture flow for fundassist.ai on WordPress, using
        PHP and webhooks to connect a WhatsApp chatbot, n8n workflows, an
        ElevenLabs voice agent and expert-call booking. Brought in{" "}
        <strong className="text-navy">300+ leads</strong>, with about{" "}
        <strong className="text-navy">70% converting to a callback</strong>.
      </>,
      "Integrated web apps with REST and GraphQL APIs and webhooks, including LeadSquared CRM, WhatsApp and the Shopify Admin API, agreeing request and response shapes with each service.",
      "Shipped changes through Git pull requests and code reviews, working closely with designers, clients and other developers.",
    ],
  },
];

export default function ExperienceTimeline({
  eyebrow = "03 / TRACK RECORD",
}: {
  eyebrow?: string;
}) {
  return (
    <section
      id="experience"
      className="w-full px-who-margin md:px-who-margin-desktop py-who-space-2xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-who-gutter-desktop">
        {/* Left Anchor */}
        <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-center gap-who-space-sm mb-who-space-xs">
            <span className="w-6 h-[1px] bg-coral" />
            <span className="font-who-label-eyebrow text-who-label-eyebrow uppercase tracking-[0.25em] text-navy font-bold">
              {eyebrow}
            </span>
          </div>
          <h2 className="font-who-headline-lg text-who-headline-lg-mobile md:text-who-headline-lg text-navy uppercase tracking-tight">
            EXPERIENCE
          </h2>
          <p className="font-who-body-sm text-who-body-sm text-navy/80 mt-who-space-sm">
            6+ years in web development, 5+ of them building production
            React and TypeScript applications.
          </p>
          {/* Metric Callout Widget */}
          <div className="bg-white rounded-xl p-who-space-md mt-who-space-xl hidden lg:flex flex-col gap-who-space-xs">
            <span className="font-who-label-pill text-who-label-pill uppercase text-coral-ink tracking-wider">
              MEASURABLE IMPACT
            </span>
            <span className="font-who-headline-md text-who-headline-md text-navy font-bold">
              -80%
            </span>
            <p className="font-who-body-sm text-who-body-sm text-navy/80">
              Fewer spam submissions on delhi-ivf.com after adding WhatsApp
              OTP verification to the enquiry form.
            </p>
          </div>
        </div>
        {/* Right Column: Timeline Narrative */}
        <StackCards className="lg:col-span-8 xl:col-span-9 flex flex-col gap-who-space-xl">
          {roles.map((role) => (
            <StackCard
              key={`${role.company}-${role.title}`}
              className={`bg-white rounded-xl p-who-space-lg md:p-who-space-xl shadow-sm ${
                role.isCurrent ? "relative overflow-hidden" : ""
              }`}
            >
              {role.isCurrent && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal/10 rounded-full blur-2xl pointer-events-none" />
              )}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-who-space-xs pb-who-space-md">
                <div>
                  <span
                    className={`font-who-label-pill text-who-label-pill tracking-widest uppercase ${
                      role.isCurrent ? "text-teal-ink" : "text-navy/80"
                    }`}
                  >
                    {role.label}
                  </span>
                  <h3 className="font-who-headline-sm text-who-headline-sm text-navy mt-who-space-xs">
                    {role.title}
                  </h3>
                  <p className="font-who-body-md text-who-body-md text-navy/80 font-medium">
                    {role.company}
                  </p>
                </div>
                <div className="inline-flex items-center gap-who-space-xs bg-cream px-who-space-sm py-who-space-xs rounded-full">
                  {role.isCurrent ? (
                    <span className="w-2 h-2 rounded-full bg-teal" />
                  ) : (
                    <Icon name="history" className="h-3.5 w-3.5 text-navy/80" />
                  )}
                  <span className="font-who-label-interactive text-who-label-interactive text-navy uppercase tracking-wider">
                    {role.period}
                  </span>
                </div>
              </div>
              <ul className="space-y-who-space-md pt-who-space-md">
                {role.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-who-space-sm">
                    <Icon name="arrow_forward" className="mt-0.5 h-5 w-5 text-navy" />
                    <p className="font-who-body-md text-who-body-md text-navy">
                      {highlight}
                    </p>
                  </li>
                ))}
              </ul>
              {role.isCurrent && (
                /* Awards / Honors Micro-Banner */
                <div className="mt-who-space-lg pt-who-space-md bg-cream rounded-lg p-who-space-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-who-space-md">
                  <div className="flex items-center gap-who-space-sm">
                    <div className="w-10 h-10 rounded-full bg-coral/15 flex items-center justify-center text-coral">
                      <Icon name="award" className="h-[22px] w-[22px]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-who-label-pill text-who-label-pill uppercase tracking-widest text-navy/80">
                        RECOGNITION · NEXGEN INNOVATORS
                      </span>
                      <span className="font-who-body-md text-who-body-md font-bold text-navy">
                        Rising Star Trophy 2023 &bull; Certificate of
                        Appreciation 2024
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </StackCard>
          ))}
        </StackCards>
      </div>
    </section>
  );
}
