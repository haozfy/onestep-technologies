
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

const systemArchitecture = [
  {
    number: "01",
    title: "Sample Handling",
    description:
      "Sample delivery and fluidic control.",
  },
  {
    number: "02",
    title: "Reagent Delivery",
    description:
      "Controlled reagent dosing and reaction timing.",
  },
  {
    number: "03",
    title: "Optical Detection",
    description:
      "Flow-cell absorbance measurement.",
  },
  {
    number: "04",
    title: "Embedded Control",
    description:
      "Measurement cycle control and digital data output.",
  },
];

const applications = [
  "Reverse osmosis membrane protection",
  "Drinking-water systems",
  "Water reuse",
  "Industrial water systems",
  "Decentralized water treatment",
  "Remote and mobile water-treatment systems",
];

export default function ChlorineMonitorPage() {
  return (
    <div className="space-y-16 bg-white text-slate-800 md:space-y-20">

      {/* 01 — Introduction */}

      <section aria-labelledby="monitor-heading">

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
          Product Development
        </p>

        <h1
          id="monitor-heading"
          className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl"
        >
          Online free chlorine monitor
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
          An automated colorimetric monitoring system under
          development for continuous free chlorine analysis.
        </p>

      </section>

      {/* 02 — Development Status */}

      <section aria-labelledby="development-heading">

        <h2
          id="development-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Development Status
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-3">

          {developmentStatus.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-[#DCE5ED] bg-white p-6 md:p-8"
            >

              <h3 className="text-base font-medium text-slate-600">
                {item.title}
              </h3>

              <p className="mt-3 text-2xl font-semibold tracking-tight text-[#123E63]">
                {item.status}
              </p>

            </article>
          ))}

        </div>

      </section>

      {/* 03 — System Architecture */}

      <section
        aria-labelledby="architecture-heading"
        className="rounded-2xl border border-[#DCE5ED] bg-[#F4F7FA] p-6 md:p-10"
      >

        <h2
          id="architecture-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          System Architecture
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {systemArchitecture.map((item) => (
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

      {/* 04 — Intended Applications */}

      <section aria-labelledby="applications-heading">

        <h2
          id="applications-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Intended Applications
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2">

          {applications.map((application) => (
            <div
              key={application}
              className="flex items-center gap-3 rounded-xl border border-[#DCE5ED] bg-white p-5"
            >

              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#123E63]"
              />

              <p className="text-base font-medium leading-6 text-[#123E63]">
                {application}
              </p>

            </div>
          ))}

        </div>

      </section>

    </div>
  );
}
