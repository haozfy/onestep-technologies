const technologies = [
  {
    value: "1 year",
    title: "In-use reagent stability",
    description:
      "Designed for one year of use after opening. Tested for 24 months in sealed storage.",
  },
  {
    value: "Single reagent",
    title: "Stabilized chemistry",
    description:
      "Stabilized TMB-derived chromogenic chemistry.",
  },
  {
    value: "One reading",
    title: "Time-gated optical detection",
    description:
      "One absorbance measurement per analytical cycle at a predefined time.",
  },
];

const infrastructure = [
  {
    number: "01",
    title: "Analytical chemistry",
  },
  {
    number: "02",
    title: "Field deployment",
  },
  {
    number: "03",
    title: "Machine-readable data",
  },
  {
    number: "04",
    title: "Operational decisions",
  },
];

const patentPortfolio = [
  "Reagent Chemistry",
  "Time-Gated Single-Read Detection",
  "Flow-Cell Optical Detection",
  "Continuous Automated Water Monitoring",
  "Industrial-Scale Reagent Manufacturing",
];

export default function HomePage() {
  return (
    <div className="space-y-16 bg-white text-slate-800 md:space-y-20">

      {/* 01 — Hero */}

      <section aria-labelledby="hero-heading">

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
          Water Analytics · Reagent Technology
        </p>

        <h1
          id="hero-heading"
          className="mt-4 max-w-5xl text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-6xl"
        >
          Advanced chemistry for continuous water monitoring
        </h1>

        <p className="mt-6 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
          OneStep Technologies develops stabilized chromogenic
          reagent platforms and optical detection technologies
          for automated water analysis, with a focus on
          low-maintenance online free chlorine monitoring.
        </p>

      </section>

      {/* 02 — Core Technology */}

      <section aria-labelledby="technology-heading">

        <h2
          id="technology-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Core Technology
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-3">

          {technologies.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-[#DCE5ED] bg-white p-6 md:p-8"
            >

              <p className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl">
                {item.value}
              </p>

              <h3 className="mt-4 text-lg font-semibold text-[#123E63]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-700">
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </section>

      {/* 03 — Water Data Infrastructure */}

      <section
        aria-labelledby="infrastructure-heading"
        className="rounded-2xl border border-[#DCE5ED] bg-[#F4F7FA] p-6 md:p-10"
      >

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
          Water Data Infrastructure
        </p>

        <h2
          id="infrastructure-heading"
          className="mt-4 max-w-4xl text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          From water chemistry to operational decisions
        </h2>

        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">
          Online analytical measurements can inform alarms,
          dosing control, and remote monitoring.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">

          {infrastructure.map((item) => (
            <div
              key={item.number}
              className="rounded-lg border border-[#DCE5ED] bg-white p-5 md:p-6"
            >

              <p className="text-sm font-semibold text-[#123E63]">
                {item.number}
              </p>

              <h3 className="mt-3 text-base font-semibold leading-snug text-[#123E63]">
                {item.title}
              </h3>

            </div>
          ))}

        </div>

      </section>

      {/* 04 — Patent Portfolio */}

      <section aria-labelledby="patents-heading">

        <h2
          id="patents-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Patent Portfolio
        </h2>

        <ul className="mt-6 divide-y divide-[#DCE5ED] rounded-xl border border-[#DCE5ED] bg-white">

          {patentPortfolio.map((patent) => (
            <li
              key={patent}
              className="flex items-center gap-4 px-6 py-5 md:px-8 md:py-6"
            >

              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#123E63]"
              />

              <span className="text-base font-medium leading-6 text-[#123E63]">
                {patent}
              </span>

            </li>
          ))}

        </ul>

      </section>

    </div>
  );
}