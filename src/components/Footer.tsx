export default function Footer() {
  return (
    <footer className="relative border-t border-warm-800/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm gradient-border flex items-center justify-center">
                <span className="text-warm-950 font-bold text-lg font-mono">
                  T
                </span>
              </div>
              <div>
                <span className="text-warm-100 font-semibold tracking-wide text-sm uppercase block">
                  Timber & Tone
                </span>
                <span className="text-warm-600 text-[10px] tracking-[0.3em] uppercase font-mono">
                  Flathead Valley, MT
                </span>
              </div>
            </div>
            <p className="mt-6 text-warm-600 text-sm leading-relaxed max-w-sm">
              Hand-built furniture and unforgettable concerts in the heart of
              Montana. Where the craft meets the crowd.
            </p>

            {/* Social links */}
            <div className="mt-6 flex gap-4">
              {["Instagram", "Facebook", "YouTube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full border border-warm-800/30 flex items-center justify-center text-warm-600 hover:text-ember-400 hover:border-ember-500/30 transition-all"
                  aria-label={social}
                >
                  <span className="text-xs font-mono font-bold">
                    {social[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-warm-300 text-xs tracking-[0.3em] uppercase font-mono mb-6">
              Navigate
            </h4>
            <ul className="space-y-3">
              {[
                { label: "About", href: "#about" },
                { label: "Carpentry", href: "#carpentry" },
                { label: "Concerts", href: "#concerts" },
                { label: "Gallery", href: "#gallery" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-warm-600 hover:text-warm-300 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-warm-300 text-xs tracking-[0.3em] uppercase font-mono mb-6">
              Find Us
            </h4>
            <div className="space-y-4 text-sm text-warm-600">
              <p>
                Kalispell, Montana
                <br />
                Flathead County
              </p>
              <p>
                <span className="text-warm-400">Email:</span>
                <br />
                hello@timberandtone.com
              </p>
              <p>
                <span className="text-warm-400">Phone:</span>
                <br />
                (406) 555-0174
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-warm-800/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-warm-700 text-xs font-mono">
            &copy; {new Date().getFullYear()} Timber & Tone. All rights
            reserved.
          </p>
          <p className="text-warm-800 text-[10px] tracking-[0.2em] uppercase font-mono">
            Handmade in Montana
          </p>
        </div>
      </div>
    </footer>
  );
}
