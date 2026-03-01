const upcomingShows = [
  {
    date: "MAR 15",
    day: "SAT",
    artist: "The Dead Reckoning",
    genre: "Americana / Folk Rock",
    venue: "Timber & Tone Barn Stage",
    time: "7:00 PM",
    price: "$45",
    status: "on-sale" as const,
  },
  {
    date: "MAR 28",
    day: "FRI",
    artist: "Mountain Standard Time",
    genre: "Bluegrass",
    venue: "Timber & Tone Barn Stage",
    time: "8:00 PM",
    price: "$35",
    status: "on-sale" as const,
  },
  {
    date: "APR 12",
    day: "SAT",
    artist: "Elk River Revival",
    genre: "Country / Outlaw",
    venue: "Outdoor Amphitheater",
    time: "6:30 PM",
    price: "$55",
    status: "on-sale" as const,
  },
  {
    date: "APR 26",
    day: "SAT",
    artist: "High Divide",
    genre: "Indie Folk",
    venue: "Timber & Tone Barn Stage",
    time: "7:30 PM",
    price: "$40",
    status: "coming-soon" as const,
  },
  {
    date: "MAY 10",
    day: "SAT",
    artist: "Sawmill Sessions",
    genre: "Various Artists Showcase",
    venue: "Outdoor Amphitheater",
    time: "4:00 PM",
    price: "$65",
    status: "coming-soon" as const,
  },
  {
    date: "JUN 21",
    day: "SAT",
    artist: "Solstice Festival",
    genre: "Multi-Day Music Festival",
    venue: "Full Property",
    time: "All Day",
    price: "$120",
    status: "coming-soon" as const,
  },
];

export default function Concerts() {
  return (
    <section id="concerts" className="relative py-32">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-ember-500/3 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-ember-500 text-xs tracking-[0.3em] uppercase font-mono">
            Live Music
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-warm-100 leading-tight">
            Feel the sound.
          </h2>
          <p className="mt-6 text-warm-400 text-lg leading-relaxed">
            Intimate concerts under Montana&apos;s big sky. From our
            hand-built barn stage to the open-air amphitheater, every show
            is an experience you won&apos;t find anywhere else.
          </p>
        </div>

        {/* Venue features */}
        <div className="mt-16 grid sm:grid-cols-3 gap-6">
          {[
            {
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
              ),
              title: "The Barn Stage",
              desc: "150-capacity reclaimed timber venue with world-class acoustics",
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
              ),
              title: "Open-Air Amphitheater",
              desc: "500-capacity outdoor stage with Glacier Park as the backdrop",
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                </svg>
              ),
              title: "Private Events",
              desc: "Weddings, corporate retreats, and custom concert experiences",
            },
          ].map((venue) => (
            <div
              key={venue.title}
              className="p-6 rounded-sm border border-warm-800/20 bg-warm-950/30 text-center"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-ember-500/10 flex items-center justify-center text-ember-500">
                {venue.icon}
              </div>
              <h3 className="mt-4 text-warm-200 font-semibold">{venue.title}</h3>
              <p className="mt-2 text-warm-600 text-sm">{venue.desc}</p>
            </div>
          ))}
        </div>

        {/* Show listing */}
        <div className="mt-20">
          <h3 className="text-warm-300 text-xs tracking-[0.3em] uppercase font-mono mb-8">
            Upcoming Shows &mdash; 2026 Season
          </h3>

          <div className="space-y-3">
            {upcomingShows.map((show) => (
              <div
                key={show.artist}
                className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-0 p-6 rounded-sm border border-warm-800/20 bg-warm-950/20 hover:bg-warm-900/20 hover:border-warm-700/30 transition-all"
              >
                {/* Date */}
                <div className="sm:w-24 flex-shrink-0">
                  <span className="text-warm-100 font-bold text-lg font-mono">
                    {show.date}
                  </span>
                  <span className="ml-2 sm:ml-0 sm:block text-warm-600 text-xs font-mono">
                    {show.day}
                  </span>
                </div>

                {/* Artist info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-warm-100 font-semibold text-lg group-hover:text-ember-400 transition-colors truncate">
                    {show.artist}
                  </h4>
                  <p className="text-warm-600 text-sm">
                    {show.genre} &middot; {show.venue}
                  </p>
                </div>

                {/* Time & Price */}
                <div className="flex items-center gap-6 sm:flex-shrink-0">
                  <span className="text-warm-500 text-sm font-mono">
                    {show.time}
                  </span>
                  <span className="text-warm-300 font-semibold font-mono">
                    {show.price}
                  </span>
                  {show.status === "on-sale" ? (
                    <a
                      href="#contact"
                      className="px-5 py-2 bg-ember-500 hover:bg-ember-400 text-warm-50 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors"
                    >
                      Tickets
                    </a>
                  ) : (
                    <span className="px-5 py-2 border border-warm-700/30 text-warm-600 text-xs font-semibold uppercase tracking-wider rounded-sm">
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 p-8 rounded-sm gradient-border">
          <div className="bg-warm-950 rounded-sm p-8 text-center">
            <h3 className="text-warm-100 text-xl font-bold">
              Never miss a show
            </h3>
            <p className="mt-2 text-warm-500 text-sm">
              Join the mailing list for early access, presale codes, and behind-the-scenes content.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 bg-warm-900/50 border border-warm-700/30 rounded-sm text-warm-200 placeholder:text-warm-700 text-sm focus:outline-none focus:border-ember-500/50"
              />
              <button className="px-6 py-3 bg-ember-500 hover:bg-ember-400 text-warm-50 text-sm font-semibold rounded-sm transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
