"use client";

const galleryItems = [
  {
    category: "Carpentry",
    title: "Whitefish Lake Residence",
    description: "Full kitchen remodel with custom walnut cabinetry",
    color: "from-warm-800/80 to-warm-950/90",
    span: "md:col-span-2 md:row-span-2",
    height: "h-80 md:h-full",
  },
  {
    category: "Concert",
    title: "Summer Solstice 2025",
    description: "2,000 people under the stars",
    color: "from-ember-600/60 to-warm-950/90",
    span: "",
    height: "h-64",
  },
  {
    category: "Carpentry",
    title: "Bigfork Bar Build",
    description: "20-foot reclaimed timber bar top",
    color: "from-pine-700/60 to-warm-950/90",
    span: "",
    height: "h-64",
  },
  {
    category: "Concert",
    title: "Barn Sessions Vol. 3",
    description: "Acoustic intimacy at its finest",
    color: "from-warm-700/60 to-warm-950/90",
    span: "",
    height: "h-64",
  },
  {
    category: "Carpentry",
    title: "Live-Edge Conference Table",
    description: "12-foot Montana larch for a tech startup",
    color: "from-warm-600/40 to-warm-950/90",
    span: "",
    height: "h-64",
  },
  {
    category: "Concert",
    title: "Mountain Standard Time",
    description: "Bluegrass under the Big Sky",
    color: "from-ember-500/40 to-warm-950/90",
    span: "md:col-span-2",
    height: "h-72",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-ember-500 text-xs tracking-[0.3em] uppercase font-mono">
            Portfolio
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-warm-100">
            See the work.
          </h2>
          <p className="mt-4 text-warm-500">
            A selection of our recent projects and shows.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid md:grid-cols-3 gap-4">
          {galleryItems.map((item) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden rounded-sm cursor-pointer ${item.span} ${item.height}`}
            >
              {/* Placeholder background with gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.color}`}
              />

              {/* Wood grain texture overlay for carpentry items */}
              {item.category === "Carpentry" && (
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      ${Math.random() > 0.5 ? "0deg" : "90deg"},
                      transparent,
                      transparent 8px,
                      rgba(196, 168, 130, 0.15) 8px,
                      rgba(196, 168, 130, 0.15) 9px
                    )`,
                  }}
                />
              )}

              {/* Sound wave pattern for concert items */}
              {item.category === "Concert" && (
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <div className="flex items-end gap-1 h-32">
                    {Array.from({ length: 40 }).map((_, j) => (
                      <div
                        key={j}
                        className="w-1 bg-ember-400 rounded-full"
                        style={{
                          height: `${20 + Math.sin(j * 0.5) * 60 + Math.random() * 30}%`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-warm-950/0 group-hover:bg-warm-950/40 transition-all duration-500" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-ember-400 text-[10px] tracking-[0.3em] uppercase font-mono">
                  {item.category}
                </span>
                <h3 className="mt-1 text-warm-100 font-bold text-lg">
                  {item.title}
                </h3>
                <p className="mt-1 text-warm-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
