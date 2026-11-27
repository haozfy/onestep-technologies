import Link from "next/link";

const coreTechnologies = [
  {
    number: "01",
    title: "Stabilized Chromogenic Chemistry",
    value: "Up to 24 months",
    subtitle: "Reagent stability under sealed storage conditions",
    desc: "Stabilized TMB-derived chromogenic chemistry combines extended reagent stability with a single-reagent architecture for automated free chlorine analysis.",
  },
  {
    number: "02",
    title: "Time-Gated Single-Read Detection",
    value: "One reading",
    subtitle: "Per analytical cycle",
    desc: "Quantitation is performed at a predefined measurement time without routine slope fitting, derivative calculations, or regression-window selection.",
  },
];

const measurementStages = [
  {
    number: "01",
    title: "Method Development",
    desc: "Time-resolved reaction profiles are evaluated to establish a predefined measurement time and characterize the effects of concentration, temperature, timing, and interfering species.",
    detail: "Measurement timing is selected to obtain a reproducible free chlorine response while limiting contributions from more slowly reacting combined chlorine species.",
  },
  {
    number: "02",
    title: "Routine Measurement",
    desc: "Once the measurement time is established for the defined analytical conditions, quantitation requires one absorbance reading per analytical cycle.",
    detail: "Routine measurement is separated from development-stage reaction characterization, simplifying analytical signal processing.",
  },
];

const integrationPriorities = [
  {
    title: "Reagent workflow",
    desc: "Single-reagent chemistry for simplified reagent handling and automated analytical cycles.",
  },
  {
    title: "Optical architecture",
    desc: "Predefined-time absorbance measurement for integration into flow-cell optical analyzers.",
  },
  {
    title: "System integration",
    desc: "Compatibility objectives covering automated fluidics, embedded control, and digital measurement output.",
  },
];

const primaryButton =
  "inline-flex items-center justify-center rounded-lg bg-[#123E63] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0D2E4A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

const secondaryButton =
  "inline-flex items-center justify-center rounded-lg border border-[#123E63] bg-white px-5 py-3 text-sm font-medium text-[#123E63] transition-colors hover:bg-[#F4F7FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

export default function PlatformPage() {
  return (
    <div className="space-y-16 bg-white text-slate-800 md:space-y-20">

      {/* 01 — Platform introduction */}
      <section>

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
          Core Technology Platform
        </p>

        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl">
          Stabilized reagent chemistry and time-gated optical detection
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
          The OneStep platform combines stabilized chromogenic reagent
          chemistry with predefined-time optical detection for automated
          water analysis, with a current focus on online free chlorine
          monitoring.
        </p>

        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          The architecture addresses reagent stability and measurement
          complexity at the chemistry and analytical design levels,
          with the objective of reducing routine maintenance.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">

          <Link
            href="/resources"
            className={primaryButton}
          >
            Technical Documentation
          </Link>

          <Link
            href="/chlorine-monitor"
            className={secondaryButton}
          >
            Product Development
          </Link>

        </div>

      </section>

      {/* 02 — Core technology assets */}
      <section aria-labelledby="core-technology-heading">

        <h2
          id="core-technology-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Two Complementary Technologies
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">

          {coreTechnologies.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-[#DCE5ED] bg-[#F4F7FA] p-6 md:p-8"
            >

              <div className="text-xs font-medium tracking-wider text-slate-500">
                {item.number}
              </div>

              <h3 className="mt-3 text-xl font-semibold text-[#123E63]">
                {item.title}
              </h3>

              <div className="mt-6 text-3xl font-semibold tracking-tight text-[#123E63] md:text-4xl">
                {item.value}
              </div>

              <p className="mt-2 text-sm font-medium text-slate-600">
                {item.subtitle}
              </p>

              <div className="my-5 border-t border-[#DCE5ED]" />

              <p className="text-sm leading-7 text-slate-700">
                {item.desc}
              </p>

            </article>
          ))}

        </div>

      </section>

      {/* 03 — Measurement architecture */}
      <section className="overflow-hidden rounded-2xl bg-[#123E63] px-6 py-8 text-white md:px-10 md:py-10">

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
          Measurement Architecture
        </p>

        <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-white md:text-3xl">
          From reaction characterization to routine single-read measurement
        </h2>

        <p className="mt-4 max-w-3xl text-base leading-7 text-white/90">
          The analytical architecture separates reaction-profile
          characterization during method development from routine
          optical measurement.
        </p>

        <div className="mt-8 grid gap-8 border-t border-white/25 pt-8 md:grid-cols-2">

          {measurementStages.map((item) => (
            <article key={item.number}>

              <div className="text-xs font-medium tracking-wider text-white/75">
                {item.number}
              </div>

              <h3 className="mt-3 text-xl font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/90">
                {item.desc}
              </p>

              <p className="mt-3 text-sm leading-7 text-white/80">
                {item.detail}
              </p>

            </article>
          ))}

        </div>

        <div className="mt-8 border-t border-white/25 pt-6">

          <p className="text-sm font-medium leading-7 text-white">
            Reaction characterization → Predefined measurement time →
            Single absorbance reading → Quantitation
          </p>

        </div>

      </section>

      {/* 04 — Instrument integration */}
      <section aria-labelledby="integration-heading">

        <h2
          id="integration-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Analytical System Integration
        </h2>

        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
          The platform is intended for integration into reagent-based
          online water-monitoring instruments, including flow-cell
          optical detection systems.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">

          {integrationPriorities.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-[#DCE5ED] bg-white p-6"
            >

              <h3 className="text-lg font-semibold text-[#123E63]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.desc}
              </p>

            </article>
          ))}

        </div>

      </section>

      {/* 05 — Technical evaluation */}
      <section className="rounded-2xl border border-[#DCE5ED] bg-[#F4F7FA] p-6 md:p-10">

        <div className="grid gap-6 md:grid-cols-12 md:items-center">

          <div className="md:col-span-8">

            <h2 className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl">
              Technical Evaluation & Integration
            </h2>

            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
              OneStep Technologies welcomes technical discussions with
              instrument manufacturers, OEM partners, and research
              organizations on analytical evaluation, reagent
              integration, and platform development.
            </p>

          </div>

          <div className="flex flex-col items-start gap-3 md:col-span-4 md:items-end">

            <a
              href="mailto:zhang@onestep-technologies.com"
              className={primaryButton}
            >
              Discuss Technical Evaluation
            </a>

            <Link
              href="/manufacturing"
              className={secondaryButton}
            >
              Manufacturing Model
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}