
import Link from "next/link";

const technologies = [
  {
    value: "Up to 24 months",
    title: "Reagent stability",
    description: "Under sealed storage conditions.",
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
  {
    category: "Reagent Chemistry",
    patents: [
      "Stabilized Chromogenic Reagent Architecture",
    ],
  },
  {
    category: "Detection & System Architecture",
    patents: [
      "Time-Gated Single-Read Optical Detection Architecture for Automated Water Monitoring",
      "Integrated Chromogenic Analytical System Architecture with Flow-Cell Optical Detection",
    ],
  },
  {
    category: "Manufacturing & Deployment",
    patents: [
      "Chromogenic Reagent Systems for Continuous Automated Water Quality Monitoring",
      "Industrial-Scale Non-Aqueous Chromogenic Reagent Manufacturing Platform",
    ],
  },
];

const primaryButton =
  "inline-flex items-center justify-center rounded-lg bg-[#123E63] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0D2E4A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

const secondaryButton =
  "inline-flex items-center justify-center rounded-lg border border-[#123E63] bg-white px-5 py-3 text-sm font-medium text-[#123E63] transition-colors hover:bg-[#F4F7FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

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

        <div className="mt-8 flex flex-wrap gap-3">

          <Link
            href="/platform"
            className={primaryButton}
          >
            Technology Overview
          </Link>

          <Link
            href="/resources"
            className={secondaryButton}
          >
            Technical Resources
          </Link>

        </div>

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

        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">
          Patent filings cover reagent chemistry, optical
          detection, analytical system integration, deployment,
          and industrial-scale manufacturing.
        </p>

        <div className="mt-6 divide-y divide-[#DCE5ED] rounded-xl border border-[#DCE5ED] bg-white">

          {patentPortfolio.map((group) => (
            <div
              key={group.category}
              className="grid gap-4 p-6 md:grid-cols-12 md:gap-8 md:p-8"
            >

              <div className="md:col-span-4">

                <h3 className="text-base font-semibold leading-6 text-[#123E63]">
                  {group.category}
                </h3>

              </div>

              <div className="md:col-span-8">

                <ul className="space-y-4">

                  {group.patents.map((patent) => (
                    <li
                      key={patent}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-700 md:text-base"
                    >

                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#123E63]"
                      />

                      <span>{patent}</span>

                    </li>
                  ))}

                </ul>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* 05 — Commercial Partnerships */}

      <section
        aria-labelledby="partnerships-heading"
        className="rounded-2xl border border-[#DCE5ED] bg-[#F4F7FA] p-6 md:p-10"
      >

        <h2
          id="partnerships-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Commercial Partnerships
        </h2>

        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">
          Technology evaluation, reagent integration,
          licensing, and manufacturing collaboration with
          instrument manufacturers and OEM partners.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">

          <Link
            href="/manufacturing"
            className={primaryButton}
          >
            Manufacturing Model
          </Link>

          <a
            href="mailto:contact@onestep-technologies.com"
            className={secondaryButton}
          >
            Contact Us
          </a>

        </div>

      </section>

    </div>
  );
}
