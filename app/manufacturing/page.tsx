
const commercialModels = [
  {
    title: "Technology Licensing",
    description:
      "Licensing of reagent chemistry and analytical technologies under agreed intellectual property and quality requirements.",
  },
  {
    title: "Reagent Supply",
    description:
      "Commercial supply of stabilized reagents for instrument integration.",
  },
  {
    title: "Manufacturing Partnerships",
    description:
      "Collaborative production, qualification, and scale-up.",
  },
];

const productionFramework = [
  {
    number: "01",
    title: "Raw Materials",
    description:
      "Material specifications and qualification.",
  },
  {
    number: "02",
    title: "Controlled Production",
    description:
      "Defined formulation and processing parameters.",
  },
  {
    number: "03",
    title: "Quality Control",
    description:
      "Batch consistency and analytical performance testing.",
  },
  {
    number: "04",
    title: "Commercial Supply",
    description:
      "Packaging, storage, and distribution.",
  },
];

const primaryButton =
  "inline-flex items-center justify-center rounded-lg bg-[#123E63] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0D2E4A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

export default function ManufacturingPage() {
  return (
    <div className="space-y-16 bg-white text-slate-800 md:space-y-20">

      {/* 01 — Introduction */}
      <section aria-labelledby="manufacturing-heading">

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
          Commercial Partnerships
        </p>

        <h1
          id="manufacturing-heading"
          className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl"
        >
          Technology licensing & manufacturing
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
          For instrument manufacturers and OEM partners.
        </p>

      </section>

      {/* 02 — Commercial Models */}
      <section aria-labelledby="commercial-models-heading">

        <h2
          id="commercial-models-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Commercial Models
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-3">

          {commercialModels.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-[#DCE5ED] bg-white p-6 md:p-8"
            >

              <h3 className="text-xl font-semibold leading-snug tracking-tight text-[#123E63]">
                {item.title}
              </h3>

              <p className="mt-4 text-base leading-7 text-slate-700">
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </section>

      {/* 03 — Production Framework */}
      <section
        aria-labelledby="production-framework-heading"
        className="rounded-2xl border border-[#DCE5ED] bg-[#F4F7FA] p-6 md:p-10"
      >

        <h2
          id="production-framework-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Production Framework
        </h2>

        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">
          Planned framework for controlled scale-up
          and commercial production.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {productionFramework.map((item) => (
            <article
              key={item.number}
              className="rounded-xl border border-[#DCE5ED] bg-white p-5 md:p-6"
            >

              <p className="text-sm font-semibold text-[#123E63]">
                {item.number}
              </p>

              <h3 className="mt-3 text-lg font-semibold leading-snug text-[#123E63]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-700">
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </section>

      {/* 04 — Contact */}
      <div className="border-t border-[#DCE5ED] pt-8">

        <a
          href="mailto:zhang@onestep-technologies.com"
          className={primaryButton}
        >
          Contact OneStep
        </a>

      </div>

    </div>
  );
}
