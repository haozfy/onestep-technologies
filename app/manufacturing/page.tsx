import Link from "next/link";

const manufacturingPriorities = [
  {
    number: "01",
    title: "Batch consistency",
    desc: "Defined formulation and production parameters, with emphasis on reproducible analytical performance across manufacturing batches.",
  },
  {
    number: "02",
    title: "Scalable production",
    desc: "A manufacturing strategy structured around controlled scale-up and commercial volume requirements.",
  },
  {
    number: "03",
    title: "Storage & distribution",
    desc: "Packaging, storage, and distribution requirements aligned with reagent stability and instrument deployment.",
  },
];

const manufacturingSteps = [
  {
    number: "01",
    title: "Raw materials",
    desc: "Material selection and quality specifications.",
  },
  {
    number: "02",
    title: "Controlled production",
    desc: "Defined formulation and processing parameters.",
  },
  {
    number: "03",
    title: "Quality control",
    desc: "Batch qualification and analytical performance testing.",
  },
  {
    number: "04",
    title: "Commercial supply",
    desc: "Packaging, distribution, and instrument integration.",
  },
];

const commercialModels = [
  {
    title: "Reagent Supply",
    desc: "Commercial reagent supply arrangements for instrument manufacturers and OEM partners.",
  },
  {
    title: "Licensed Manufacturing",
    desc: "Technology licensing and manufacturing arrangements under agreed intellectual property and quality requirements.",
  },
  {
    title: "Manufacturing Partnerships",
    desc: "Collaborative production and scale-up programs aligned with partner requirements and commercial demand.",
  },
];

const primaryButton =
  "inline-flex items-center justify-center rounded-lg bg-[#123E63] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0D2E4A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

const secondaryButton =
  "inline-flex items-center justify-center rounded-lg border border-[#123E63] bg-white px-5 py-3 text-sm font-medium text-[#123E63] transition-colors hover:bg-[#F4F7FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

export default function ManufacturingPage() {
  return (
    <div className="space-y-16 bg-white text-slate-800 md:space-y-20">

      {/* 01 — Manufacturing introduction */}
      <section>

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
          Manufacturing · Commercial Supply
        </p>

        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl">
          Reagent manufacturing and commercial supply
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
          OneStep Technologies is advancing stabilized chromogenic reagent
          chemistry toward commercial production for automated water-analysis
          systems.
        </p>

        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          Our manufacturing strategy prioritizes batch consistency, controlled
          scale-up, quality assurance, and reliable supply for instrument
          manufacturers and commercial partners.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">

          <a
            href="mailto:zhang@onestep-technologies.com"
            className={primaryButton}
          >
            Discuss Manufacturing Partnerships
          </a>

          <Link
            href="/platform"
            className={secondaryButton}
          >
            Technology Platform
          </Link>

        </div>

      </section>

      {/* 02 — Manufacturing priorities */}
      <section aria-labelledby="manufacturing-heading">

        <h2
          id="manufacturing-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Manufacturing Priorities
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">

          {manufacturingPriorities.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-[#DCE5ED] bg-[#F4F7FA] p-6"
            >

              <div className="text-xs font-medium tracking-wider text-slate-500">
                {item.number}
              </div>

              <h3 className="mt-3 text-xl font-semibold text-[#123E63]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.desc}
              </p>

            </article>
          ))}

        </div>

      </section>

      {/* 03 — Production framework */}
      <section className="overflow-hidden rounded-2xl bg-[#123E63] px-6 py-8 text-white md:px-10 md:py-10">

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
          Production Framework
        </p>

        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
          From reagent formulation to commercial supply
        </h2>

        <p className="mt-4 max-w-3xl text-base leading-7 text-white/90">
          The planned production framework connects material specifications,
          controlled processing, analytical quality control, and commercial
          distribution.
        </p>

        <div className="mt-8 grid gap-6 border-t border-white/25 pt-6 sm:grid-cols-2 md:grid-cols-4">

          {manufacturingSteps.map((item) => (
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

      {/* 04 — Commercial manufacturing models */}
      <section aria-labelledby="commercial-heading">

        <h2
          id="commercial-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Commercial Manufacturing Models
        </h2>

        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
          Potential commercial arrangements include direct reagent supply,
          licensed manufacturing, and collaborative production programs,
          depending on partner requirements and commercial scale.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">

          {commercialModels.map((item) => (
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

      {/* 05 — Partnership inquiries */}
      <section className="rounded-2xl border border-[#DCE5ED] bg-[#F4F7FA] p-6 md:p-10">

        <div className="grid gap-6 md:grid-cols-12 md:items-center">

          <div className="md:col-span-8">

            <h2 className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl">
              Industrial & OEM Partnerships
            </h2>

            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
              OneStep Technologies welcomes discussions on production
              qualification, commercial reagent supply, technology licensing,
              and manufacturing collaboration.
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
              href="/resources"
              className={secondaryButton}
            >
              Technical Resources
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}