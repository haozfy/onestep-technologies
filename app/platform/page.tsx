const technologies = [
  {
    number: "01",
    title: "Stabilized Chromogenic Chemistry",
    value: "1 year of in-use stability",
    label: "Design target for reagent stability after opening and installation in the analyzer",
    description:
      "After 24 months of sealed storage at room temperature, the single-reagent TMB formulation retained about 95% of its initial activity.",
  },
  {
    number: "02",
    title: "Time-Gated Single-Read Detection",
    value: "One reading",
    label: "Per analytical cycle",
    description:
      "Quantitation at a predefined measurement time without routine slope fitting, derivative calculations, or regression-window selection.",
  },
];

const systemArchitecture = [
  {
    title: "Automated Fluidics",
    description:
      "Sample handling, reagent delivery, and reaction timing.",
  },
  {
    title: "Optical Detection",
    description:
      "Flow-cell absorbance measurement at a predefined time.",
  },
  {
    title: "Embedded Control",
    description:
      "Analytical cycle control, signal processing, and digital measurement output.",
  },
];

export default function PlatformPage() {
  return (
    <div className="space-y-16 bg-white text-slate-800 md:space-y-20">

      {/* 01 — Introduction */}

      <section aria-labelledby="platform-heading">

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
          Core Technology Platform
        </p>

        <h1
          id="platform-heading"
          className="mt-4 max-w-5xl text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl"
        >
          Stabilized reagent chemistry and time-gated optical detection
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
          The OneStep platform combines stabilized chromogenic
          reagent chemistry with predefined-time optical detection
          for automated water analysis, with a current focus on
          online free chlorine monitoring.
        </p>

      </section>

      {/* 02 — Core Technologies */}

      <section aria-labelledby="technologies-heading">

        <h2
          id="technologies-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Two Complementary Technologies
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">

          {technologies.map((item) => (
            <article
              key={item.number}
              className="rounded-xl border border-[#DCE5ED] bg-white p-6 md:p-8"
            >

              <p className="text-sm font-semibold text-[#123E63]">
                {item.number}
              </p>

              <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-[#123E63] md:text-2xl">
                {item.title}
              </h3>

              <div className="mt-6 rounded-lg bg-[#F4F7FA] p-5">

                <p className="text-3xl font-semibold tracking-tight text-[#123E63]">
                  {item.value}
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.label}
                </p>

              </div>

              <p className="mt-5 text-base leading-7 text-slate-700">
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </section>

      {/* 03 — Analytical System Integration */}

      <section aria-labelledby="integration-heading">

        <h2
          id="integration-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Analytical System Integration
        </h2>

        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">
          Target architecture for integration into automated
          reagent-based analytical instruments.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">

          {systemArchitecture.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-[#DCE5ED] bg-white p-6"
            >

              <h3 className="text-lg font-semibold leading-snug text-[#123E63]">
                {item.title}
              </h3>

              <p className="mt-3 text-base leading-7 text-slate-700">
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </section>

    </div>
  );
}