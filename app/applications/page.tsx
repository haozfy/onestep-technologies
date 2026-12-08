
const applications = [
  {
    title: "Reverse Osmosis",
    description:
      "Free chlorine breakthrough monitoring upstream of chlorine-sensitive membranes.",
  },
  {
    title: "Drinking Water",
    description:
      "Free chlorine residual monitoring in water treatment and distribution systems.",
  },
  {
    title: "Water Reuse",
    description:
      "Free chlorine monitoring in disinfection and dechlorination processes.",
  },
  {
    title: "Industrial Water",
    description:
      "Free chlorine monitoring in industrial water treatment and process water systems.",
  },
];

export default function ApplicationsPage() {
  return (
    <div className="space-y-12 bg-white text-slate-800 md:space-y-16">

      <section aria-labelledby="applications-heading">

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
          Applications
        </p>

        <h1
          id="applications-heading"
          className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl"
        >
          Water monitoring applications
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
          Applications of online free chlorine measurement in
          water treatment and industrial water systems.
        </p>

      </section>

      <section aria-label="Water monitoring applications">

        <div className="grid gap-5 md:grid-cols-2">

          {applications.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-[#DCE5ED] bg-white p-6 md:p-8"
            >

              <h2 className="text-xl font-semibold leading-snug tracking-tight text-[#123E63] md:text-2xl">
                {item.title}
              </h2>

              <p className="mt-4 text-base leading-7 text-slate-700">
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </section>

    </div>
  );
}
