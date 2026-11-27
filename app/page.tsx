import Image from "next/image";
import Link from "next/link";

const patentGroups = [
  {
    title: "Reagent Chemistry",
    items: [
      "Stabilized Chromogenic Reagent Architecture",
    ],
  },
  {
    title: "Detection & System Architecture",
    items: [
      "Time-Gated Single-Read Optical Detection Architecture for Automated Water Monitoring",
      "Integrated Chromogenic Analytical System Architecture with Flow-Cell Optical Detection",
    ],
  },
  {
    title: "Manufacturing & Deployment",
    items: [
      "Chromogenic Reagent Systems for Continuous Automated Water Quality Monitoring",
      "Industrial-Scale Non-Aqueous Chromogenic Reagent Manufacturing Platform",
    ],
  },
];

const technologyHighlights = [
  {
    value: "Up to 24 months",
    title: "Reagent stability",
    desc: "Under sealed storage conditions.",
  },
  {
    value: "Single reagent",
    title: "Stabilized chemistry",
    desc: "TMB-derived chromogenic chemistry with simplified reagent handling.",
  },
  {
    value: "One reading",
    title: "Time-gated optical detection",
    desc: "One absorbance reading per analytical cycle at a predefined measurement time, without slope fitting, derivative calculations, or regression-window selection.",
  },
];

const infrastructureSteps = [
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

const primaryButton =
  "inline-flex items-center justify-center rounded-lg bg-[#123E63] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0D2E4A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

const secondaryButton =
  "inline-flex items-center justify-center rounded-lg border border-[#123E63] bg-white px-5 py-3 text-sm font-medium text-[#123E63] transition-colors hover:bg-[#F4F7FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

export default function Home() {
  return (
    <div className="space-y-16 bg-white text-slate-800 md:space-y-20">

      {/* 01 — Corporate introduction */}
      <section className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10">

        <div className="md:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
            Water Analytics · Reagent Technology
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl">
            Advanced chemistry for continuous water monitoring
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
            OneStep Technologies develops stabilized chromogenic reagent
            platforms and optical detection architectures for automated water
            analysis. Our current focus is online free chlorine monitoring.
          </p>

          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            Our platform targets lower routine maintenance through chemistry
            and analytical system design.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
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
        </div>

        {/* NVIDIA Inception */}
        <Link
          href="/news/nvidia-inception"
          aria-label="Read about OneStep Technologies joining NVIDIA Inception"
          className="group block rounded-xl border border-[#DCE5ED] bg-white p-5 transition-colors hover:border-[#123E63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63] md:col-span-4"
        >
          <Image
            src="/images/onestep.png"
            alt="OneStep Technologies and NVIDIA Inception Program"
            width={1200}
            height={600}
            sizes="(max-width: 767px) 100vw, 33vw"
            className="h-auto w-full object-contain"
            priority
          />

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#DCE5ED] pt-3 text-sm font-medium text-[#123E63]">
            <span>About NVIDIA Inception</span>

            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </div>
        </Link>

      </section>

      {/* 02 — Core Technology */}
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

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm leading-6 text-slate-600">

          <p>
            Technical documentation includes a white paper and public preprints.
          </p>

          <Link
            href="/resources"
            className="font-medium text-[#123E63] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]"
          >
            View technical documentation{" "}
            <span aria-hidden="true">→</span>
          </Link>

        </div>
      </section>

      {/* 03 — Water Data Infrastructure */}
      <section className="overflow-hidden rounded-2xl bg-[#123E63] px-6 py-8 text-white md:px-10 md:py-10">

        <div className="max-w-3xl">

          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
            Water Data Infrastructure
          </p>

          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
            From chlorine measurement to decision-ready water data
          </h2>

          <p className="mt-4 text-base leading-7 text-white/90">
            Our long-term focus is the analytical measurement layer of digital
            water systems, connecting water chemistry with operational
            applications such as alarms, dosing control, and remote monitoring.
          </p>

        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/25 pt-6 md:grid-cols-4">

          {infrastructureSteps.map((step) => (
            <div key={step.number}>

              <div className="text-xs font-medium tracking-wider text-white/75">
                {step.number}
              </div>

              <div className="mt-2 text-base font-medium text-white">
                {step.title}
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* 04 — Patent Portfolio */}
      <section aria-labelledby="patent-heading">

        <h2
          id="patent-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Patent Portfolio
        </h2>

        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
          Our portfolio of patent filings spans reagent chemistry, optical
          detection, analytical system integration, deployment workflows, and
          industrial-scale manufacturing.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">

          {patentGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-xl border border-[#DCE5ED] bg-white p-6"
            >

              <h3 className="text-base font-semibold text-[#123E63]">
                {group.title}
              </h3>

              <ul className="mt-4 divide-y divide-[#DCE5ED] text-sm leading-6 text-slate-700">

                {group.items.map((item) => (
                  <li
                    key={item}
                    className="py-3 first:pt-0 last:pb-0"
                  >
                    {item}
                  </li>
                ))}

              </ul>
            </article>
          ))}

        </div>

      </section>

      {/* 05 — Commercial Partnerships */}
      <section className="rounded-2xl border border-[#DCE5ED] bg-[#F4F7FA] p-6 md:p-10">

        <div className="grid gap-6 md:grid-cols-12 md:items-center">

          <div className="md:col-span-8">

            <h2 className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl">
              Commercial Partnerships
            </h2>

            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
              We welcome discussions with instrument manufacturers and OEM
              partners on technology evaluation, reagent integration, licensing,
              and manufacturing collaboration.
            </p>

          </div>

          <div className="flex flex-col items-start gap-3 md:col-span-4 md:items-end">

            <Link
              href="/manufacturing"
              className={primaryButton}
            >
              Manufacturing Model
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}