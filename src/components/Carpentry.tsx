const projects = [
  {
    title: "Live-Edge Dining Tables",
    description:
      "Massive slabs of Montana larch and Douglas fir, finished to a mirror polish while preserving the raw bark edge. Each table tells the story of the tree it came from.",
    features: ["Custom sizing", "Hand-rubbed oil finish", "Steel or wood base"],
    price: "Starting at $3,500",
  },
  {
    title: "Custom Cabinetry",
    description:
      "Kitchen, bathroom, and built-in cabinetry designed for Montana living. Soft-close hardware, dovetailed drawers, and finishes that handle four-season humidity.",
    features: ["Full kitchen remodels", "Bathroom vanities", "Home offices"],
    price: "Starting at $8,000",
  },
  {
    title: "Barn Doors & Mantels",
    description:
      "Reclaimed barn wood from century-old homesteads across the Flathead Valley. We mill, kiln-dry, and hand-finish every piece for your home.",
    features: ["Sliding barn doors", "Fireplace mantels", "Accent walls"],
    price: "Starting at $1,200",
  },
  {
    title: "Commercial Build-Outs",
    description:
      "Bars, restaurants, breweries — we've built them all. From custom bar tops to complete interior woodwork, we bring warmth to commercial spaces.",
    features: ["Bar tops & back bars", "Restaurant fixtures", "Retail displays"],
    price: "Contact for estimate",
  },
];

export default function Carpentry() {
  return (
    <section id="carpentry" className="relative py-32">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              transparent,
              transparent 2px,
              rgba(196, 168, 130, 0.3) 2px,
              rgba(196, 168, 130, 0.3) 4px
            )`,
            backgroundSize: "40px 100%",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="max-w-3xl">
          <span className="text-ember-500 text-xs tracking-[0.3em] uppercase font-mono">
            The Craft
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-warm-100 leading-tight">
            Built by hand.
            <br />
            <span className="text-stroke text-warm-400">Built to last.</span>
          </h2>
          <p className="mt-6 text-warm-400 text-lg leading-relaxed max-w-xl">
            Every piece we create is a conversation between the wood and the
            maker. We source locally, build sustainably, and deliver heirloom
            quality.
          </p>
        </div>

        {/* Project cards */}
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`group relative p-8 rounded-sm border border-warm-800/30 bg-warm-950/30 hover:bg-warm-900/20 hover:border-warm-700/40 transition-all duration-500 ${
                i === 0 ? "md:row-span-2" : ""
              }`}
            >
              {/* Project number */}
              <span className="absolute top-8 right-8 text-warm-800/50 text-6xl font-bold font-mono">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="relative">
                <h3 className="text-2xl font-bold text-warm-200 group-hover:text-ember-400 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-4 text-warm-500 leading-relaxed">
                  {project.description}
                </p>

                {/* Features */}
                <ul className="mt-6 space-y-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-warm-400 text-sm"
                    >
                      <span className="w-1.5 h-1.5 bg-ember-500 rounded-full flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-warm-300 font-mono text-sm">
                    {project.price}
                  </span>
                  <a
                    href="#contact"
                    className="text-ember-500 hover:text-ember-400 text-sm font-semibold tracking-wider uppercase transition-colors"
                  >
                    Inquire &rarr;
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process strip */}
        <div className="mt-20 p-8 rounded-sm bg-warm-900/20 border border-warm-800/20">
          <h3 className="text-warm-300 text-xs tracking-[0.3em] uppercase font-mono mb-8">
            Our Process
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consult",
                desc: "We visit your space and discuss your vision",
              },
              {
                step: "02",
                title: "Design",
                desc: "3D renders and material selection",
              },
              {
                step: "03",
                title: "Build",
                desc: "Handcrafted in our Kalispell shop",
              },
              {
                step: "04",
                title: "Install",
                desc: "White-glove delivery and installation",
              },
            ].map((item) => (
              <div key={item.step}>
                <span className="text-ember-500 font-mono text-sm font-bold">
                  {item.step}
                </span>
                <h4 className="mt-2 text-warm-200 font-semibold text-lg">
                  {item.title}
                </h4>
                <p className="mt-1 text-warm-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
