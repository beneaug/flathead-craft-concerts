"use client";

import { useState } from "react";

export default function Contact() {
  const [formType, setFormType] = useState<"carpentry" | "concert" | "general">(
    "carpentry"
  );

  return (
    <section id="contact" className="relative py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Info */}
          <div>
            <span className="text-ember-500 text-xs tracking-[0.3em] uppercase font-mono">
              Get in Touch
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-warm-100 leading-tight">
              Let&apos;s build
              <br />
              something.
            </h2>
            <p className="mt-6 text-warm-400 text-lg leading-relaxed">
              Whether you&apos;re dreaming of a custom dining table, planning an
              event, or just want to grab a beer and talk shop — we&apos;d love
              to hear from you.
            </p>

            {/* Contact details */}
            <div className="mt-12 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-warm-900/50 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-ember-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-warm-200 font-semibold">Workshop & Venue</p>
                  <p className="text-warm-500 text-sm mt-1">
                    Kalispell, Montana
                    <br />
                    Flathead County
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-warm-900/50 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-ember-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-warm-200 font-semibold">Email</p>
                  <p className="text-warm-500 text-sm mt-1">
                    hello@timberandtone.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-warm-900/50 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-ember-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-warm-200 font-semibold">Phone</p>
                  <p className="text-warm-500 text-sm mt-1">(406) 555-0174</p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="mt-12 p-6 rounded-sm border border-warm-800/20 bg-warm-950/30">
              <h3 className="text-warm-300 text-xs tracking-[0.3em] uppercase font-mono mb-4">
                Shop Hours
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-warm-500">Mon - Fri</span>
                  <span className="text-warm-300 font-mono">
                    8:00 AM - 5:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-warm-500">Saturday</span>
                  <span className="text-warm-300 font-mono">
                    9:00 AM - 3:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-warm-500">Sunday</span>
                  <span className="text-warm-500 font-mono">By appointment</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div>
            {/* Form type selector */}
            <div className="flex gap-2 mb-8">
              {(
                [
                  { key: "carpentry", label: "Carpentry Quote" },
                  { key: "concert", label: "Event Booking" },
                  { key: "general", label: "General" },
                ] as const
              ).map((type) => (
                <button
                  key={type.key}
                  onClick={() => setFormType(type.key)}
                  className={`px-4 py-2 text-sm font-mono tracking-wider rounded-sm transition-all ${
                    formType === type.key
                      ? "bg-ember-500 text-warm-50"
                      : "border border-warm-800/30 text-warm-500 hover:text-warm-300 hover:border-warm-700/40"
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>

            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-warm-400 text-xs tracking-wider uppercase font-mono block mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-warm-950/50 border border-warm-800/30 rounded-sm text-warm-200 placeholder:text-warm-700 text-sm focus:outline-none focus:border-ember-500/50 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-warm-400 text-xs tracking-wider uppercase font-mono block mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-warm-950/50 border border-warm-800/30 rounded-sm text-warm-200 placeholder:text-warm-700 text-sm focus:outline-none focus:border-ember-500/50 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-warm-400 text-xs tracking-wider uppercase font-mono block mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 bg-warm-950/50 border border-warm-800/30 rounded-sm text-warm-200 placeholder:text-warm-700 text-sm focus:outline-none focus:border-ember-500/50 transition-colors"
                  placeholder="(406) 555-0000"
                />
              </div>

              {formType === "carpentry" && (
                <>
                  <div>
                    <label className="text-warm-400 text-xs tracking-wider uppercase font-mono block mb-2">
                      Project Type
                    </label>
                    <select className="w-full px-4 py-3 bg-warm-950/50 border border-warm-800/30 rounded-sm text-warm-200 text-sm focus:outline-none focus:border-ember-500/50 transition-colors">
                      <option value="">Select a project type</option>
                      <option value="table">Live-Edge Table</option>
                      <option value="cabinet">Custom Cabinetry</option>
                      <option value="barn-door">Barn Door / Mantel</option>
                      <option value="commercial">Commercial Build-Out</option>
                      <option value="other">Other Custom Work</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-warm-400 text-xs tracking-wider uppercase font-mono block mb-2">
                      Budget Range
                    </label>
                    <select className="w-full px-4 py-3 bg-warm-950/50 border border-warm-800/30 rounded-sm text-warm-200 text-sm focus:outline-none focus:border-ember-500/50 transition-colors">
                      <option value="">Select budget range</option>
                      <option value="1-3k">$1,000 - $3,000</option>
                      <option value="3-8k">$3,000 - $8,000</option>
                      <option value="8-15k">$8,000 - $15,000</option>
                      <option value="15k+">$15,000+</option>
                    </select>
                  </div>
                </>
              )}

              {formType === "concert" && (
                <>
                  <div>
                    <label className="text-warm-400 text-xs tracking-wider uppercase font-mono block mb-2">
                      Event Type
                    </label>
                    <select className="w-full px-4 py-3 bg-warm-950/50 border border-warm-800/30 rounded-sm text-warm-200 text-sm focus:outline-none focus:border-ember-500/50 transition-colors">
                      <option value="">Select event type</option>
                      <option value="private-concert">Private Concert</option>
                      <option value="wedding">Wedding</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="festival">Festival Partnership</option>
                      <option value="booking">Artist Booking Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-warm-400 text-xs tracking-wider uppercase font-mono block mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 bg-warm-950/50 border border-warm-800/30 rounded-sm text-warm-200 text-sm focus:outline-none focus:border-ember-500/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-warm-400 text-xs tracking-wider uppercase font-mono block mb-2">
                      Expected Guests
                    </label>
                    <select className="w-full px-4 py-3 bg-warm-950/50 border border-warm-800/30 rounded-sm text-warm-200 text-sm focus:outline-none focus:border-ember-500/50 transition-colors">
                      <option value="">Select guest count</option>
                      <option value="50">Under 50</option>
                      <option value="50-150">50 - 150 (Barn Stage)</option>
                      <option value="150-500">
                        150 - 500 (Amphitheater)
                      </option>
                      <option value="500+">500+</option>
                    </select>
                  </div>
                </>
              )}

              <div>
                <label className="text-warm-400 text-xs tracking-wider uppercase font-mono block mb-2">
                  Tell us about your project
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 bg-warm-950/50 border border-warm-800/30 rounded-sm text-warm-200 placeholder:text-warm-700 text-sm focus:outline-none focus:border-ember-500/50 transition-colors resize-none"
                  placeholder={
                    formType === "carpentry"
                      ? "Describe your vision — dimensions, wood preferences, inspiration..."
                      : formType === "concert"
                        ? "Tell us about your event — vibe, music preferences, special requests..."
                        : "What's on your mind?"
                  }
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-ember-500 hover:bg-ember-400 text-warm-50 font-semibold text-sm uppercase tracking-wider rounded-sm transition-all hover:shadow-lg hover:shadow-ember-500/20"
              >
                {formType === "carpentry"
                  ? "Request a Quote"
                  : formType === "concert"
                    ? "Inquire About Booking"
                    : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
