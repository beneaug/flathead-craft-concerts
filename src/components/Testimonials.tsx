const testimonials = [
  {
    quote:
      "They built our entire kitchen and it's the most beautiful thing in our home. Every guest asks about the cabinetry. True Montana craftsmanship.",
    name: "Sarah & Mike Lindgren",
    title: "Whitefish Homeowners",
    type: "Carpentry",
  },
  {
    quote:
      "The barn stage is magical. I've played venues across the country and nothing compares to the acoustics and atmosphere here. It's a musician's dream.",
    name: "Jake Morrison",
    title: "Touring Artist",
    type: "Concert",
  },
  {
    quote:
      "Our conference table is a 12-foot piece of art. Clients fly in and the first thing they comment on is the table. Worth every penny.",
    name: "David Chen",
    title: "CEO, Summit Ventures",
    type: "Carpentry",
  },
  {
    quote:
      "We hired them for our wedding and they built the ceremony arch, all the tables, AND booked the band. It was the most incredible night of our lives.",
    name: "Emma & Ryan Castellano",
    title: "Wedding, Summer 2025",
    type: "Both",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-warm-900/10 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-ember-500 text-xs tracking-[0.3em] uppercase font-mono">
            Testimonials
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-warm-100">
            What people say.
          </h2>
        </div>

        {/* Testimonial grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-8 rounded-sm border border-warm-800/20 bg-warm-950/30 hover:border-warm-700/30 transition-all"
            >
              {/* Type badge */}
              <span
                className={`inline-block px-3 py-1 rounded-full text-[10px] tracking-[0.2em] uppercase font-mono ${
                  t.type === "Carpentry"
                    ? "bg-warm-800/30 text-warm-400"
                    : t.type === "Concert"
                      ? "bg-ember-500/10 text-ember-400"
                      : "bg-pine-700/20 text-pine-600"
                }`}
              >
                {t.type}
              </span>

              {/* Quote */}
              <blockquote className="mt-6 text-warm-300 leading-relaxed text-lg">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="mt-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-warm-800/40 flex items-center justify-center">
                  <span className="text-warm-500 font-bold text-sm">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                </div>
                <div>
                  <p className="text-warm-200 font-semibold text-sm">
                    {t.name}
                  </p>
                  <p className="text-warm-600 text-xs">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
