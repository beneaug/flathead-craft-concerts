export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-warm-900/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Story */}
          <div>
            <span className="text-ember-500 text-xs tracking-[0.3em] uppercase font-mono">
              Our Story
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-warm-100 leading-tight">
              Born from the
              <br />
              <span className="text-warm-500">mountains.</span>
            </h2>
            <div className="mt-8 space-y-6 text-warm-400 leading-relaxed">
              <p>
                In the shadow of Glacier National Park, where the Flathead River
                carves through ancient valleys, we build things that last. Every
                joint, every note, every moment — crafted with intention.
              </p>
              <p>
                What started as a one-man shop making furniture from
                storm-felled timber has grown into something bigger: a creative
                studio where the sawdust settles just in time for soundcheck.
              </p>
              <p>
                We believe the same principles that make a perfect dovetail joint
                make a perfect concert — precision, patience, and an unwavering
                commitment to quality.
              </p>
            </div>
          </div>

          {/* Right - Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { number: "15+", label: "Years of Craft", sublabel: "Est. 2011" },
              {
                number: "200+",
                label: "Custom Pieces",
                sublabel: "Tables, cabinets, bars",
              },
              {
                number: "50+",
                label: "Concerts Hosted",
                sublabel: "Intimate to arena",
              },
              {
                number: "100%",
                label: "Montana Sourced",
                sublabel: "Local timber & talent",
              },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`p-8 rounded-sm border border-warm-800/40 bg-warm-950/50 ${
                  i === 0 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <span className="text-4xl sm:text-5xl font-bold text-warm-100 font-mono">
                  {stat.number}
                </span>
                <p className="mt-2 text-warm-300 font-semibold text-sm uppercase tracking-wider">
                  {stat.label}
                </p>
                <p className="mt-1 text-warm-600 text-xs font-mono">
                  {stat.sublabel}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mt-32 flex items-center gap-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-warm-800/40" />
          <span className="text-warm-700 font-mono text-xs tracking-[0.3em]">
            TWO PASSIONS. ONE VISION.
          </span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-warm-800/40" />
        </div>
      </div>
    </section>
  );
}
