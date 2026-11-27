import Link from "next/link";

const applications = [
  "Small and remote drinking-water systems",
  "Water reuse and decentralized treatment systems",
  "Building-scale water systems",
  "Industrial water and recirculation systems",
  "Emergency and mobile water-treatment units",
];

const developmentStatus = [
  {
    title: "Core chemistry",
    status: "Developed",
  },
  {
    title: "Monitor integration",
    status: "In progress",
  },
  {
    title: "Pilot discussions",
    status: "Open",
  },
];

const technologyHighlights = [
  {
    value: "Up to 24 months",
    title: "Reagent stability",
    desc: "Room-temperature reagent stability under sealed storage conditions.",
  },
  {
    value: "Single reagent",
    title: "Stabilized chemistry",
    desc: "TMB-derived chromogenic chemistry with simplified reagent handling.",
  },
  {
    value: "One reading",
    title: "Time-gated optical detection",
    desc: "Quantitation from one absorbance reading at a predefined measurement time.",
  },
];

const systemArchitecture = [
  {
    number: "01",
    title: "Sample handling",
    desc: "Controlled sample delivery and fluidics.",
  },
  {
    number: "02",
    title: "Reagent chemistry",
    desc: "Stabilized single-reagent analytical reaction.",
  },
  {
    number: "03",
    title: "Optical detection",
    desc: "Predefined-time absorbance measurement.",
  },
  {
    number: "04",
    title: "Digital output",
    desc: "Embedded control and machine-readable chlorine data.",
  },
];

const primaryButton =
  "inline-flex items-center justify-center rounded-lg bg-[#123E63] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0D2E4A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

const secondaryButton =
  "inline-flex items-center justify-center rounded-lg border border-[#123E63] bg-white px-5 py-3 text-sm font-medium text-[#123E63] transition-colors hover:bg-[#F4F7FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

export default function ChlorineMonitorPage() {
  return (
    <div className="space-y-16 bg-white text-slate-800 md:space-y-20">

      {/* 01 — Product introduction */}
      <section className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10">

        <div className="md:col-span-8">

          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
            Online Water Monitoring
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl">
            Online free chlorine monitor
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
            OneStep Technologies is developing an online free chlorine
            monitor based on stabilized single-reagent chemistry and
            time-gated optical detection.
          </p>

          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            The monitor targets water systems where automated chlorine
            measurement, simplified reagent handling, and lower routine
            maintenance are operational priorities.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">

            <a
              href="mailto:zhang@onestep-technologies.com"
              className={primaryButton}
            >
              Discuss Technical Evaluation
            </a>

            <Link
              href="/resources"
              className={secondaryButton}
            >
              Technical Resources
            </Link>

          </div>

        </div>

        {/* Product development status */}
        <div className="md:col-span-4">

          <div className="rounded-xl border border-[#DCE5ED] bg-[#F4F7FA] p-6">

            <h2 className="text-lg font-semibold text-[#123E63]">
              Product Development
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Integration of the core reagent technology into a
              field-testable online monitoring instrument.
            </p>

            <div className="mt-5 divide-y divide-[#DCE5ED]">

              {developmentStatus.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <span className="text-sm text-slate-700">
                    {item.title}
                  </span>

                  <span className="text-right text-sm font-medium text-[#123E63]">
                    {item.status}
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* 02 — Core technology */}
      <section aria-labelledby="technology-heading">

        <h2
          id="technology-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Core Technology
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">

          {technologyHighlights.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-[#DCE5ED] bg-[#F4F7FA] p-6"
            >

              <div className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl">
                {item.value}
              </div>

              <h3 className="mt-3 text-sm font-semibold text-[#123E63]">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {item.desc}
              </p>

            </article>
          ))}

        </div>

        <div className="mt-5">

          <Link
            href="/platform"
            className="text-sm font-medium text-[#123E63] underline-offset-4 hover:underline"
          >
            Explore the technology platform →
          </Link>

        </div>

      </section>

      {/* 03 — System architecture */}
      <section className="overflow-hidden rounded-2xl bg-[#123E63] px-6 py-8 text-white md:px-10 md:py-10">

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
          Analytical System Architecture
        </p>

        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
          From water sample to digital chlorine data
        </h2>

        <p className="mt-4 max-w-3xl text-base leading-7 text-white/90">
          The proposed monitor architecture integrates sample handling,
          stabilized reagent chemistry, optical detection, and embedded
          control within an automated analytical workflow.
        </p>

        <div className="mt-8 grid gap-6 border-t border-white/25 pt-6 sm:grid-cols-2 md:grid-cols-4">

          {systemArchitecture.map((item) => (
            <div key={item.number}>

              <div className="text-xs font-medium tracking-wider text-white/75">
                {item.number}
              </div>

              <h3 className="mt-2 text-base font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/85">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* 04 — Applications */}
      <section aria-labelledby="applications-heading">

        <h2
          id="applications-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Intended Applications
        </h2>

        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
          The initial application focus is water infrastructure where
          access to continuous chlorine data is important and routine
          maintenance capacity is limited.
        </p>

        <div className="mt-6 grid gap-3 md:grid-cols-2">

          {applications.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl border border-[#DCE5ED] bg-white p-5"
            >

              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[#123E63]"
              />

              <span className="text-sm font-medium leading-6 text-slate-700">
                {item}
              </span>

            </div>
          ))}

        </div>

      </section>

      {/* 05 — Commercial and technical collaboration */}
      <section className="rounded-2xl border border-[#DCE5ED] bg-[#F4F7FA] p-6 md:p-10">

        <div className="grid gap-6 md:grid-cols-12 md:items-center">

          <div className="md:col-span-8">

            <h2 className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl">
              Pilot & OEM Partnerships
            </h2>

            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
              OneStep Technologies welcomes collaboration with water
              operators, instrument manufacturers, and OEM partners on
              technical evaluation, pilot planning, reagent integration,
              and module development.
            </p>

          </div>

          <div className="flex flex-col items-start gap-3 md:col-span-4 md:items-end">

            <a
              href="mailto:zhang@onestep-technologies.com"
              className={primaryButton}
            >
              Contact OneStep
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