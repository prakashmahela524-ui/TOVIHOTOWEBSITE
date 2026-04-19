import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Phone, Mail } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const details = [
  { icon: MapPin, label: "Constituency", value: "Dimapur-I, Dimapur District, Nagaland" },
  { icon: Phone, label: "Office", value: "Government of Nagaland, MLA Office" },
  { icon: Mail, label: "Party", value: "Bharatiya Janata Party (BJP)" },
];

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-heading", {
        y: 50, opacity: 0, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: ".contact-heading", start: "top 80%" },
      });

      gsap.from(".contact-detail", {
        x: -30, opacity: 0, stagger: 0.12, duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".contact-details", start: "top 85%" },
      });

      gsap.from(".contact-badge-row .contact-badge", {
        scale: 0.8, opacity: 0, stagger: 0.08, duration: 0.7,
        ease: "back.out(1.5)",
        scrollTrigger: { trigger: ".contact-badge-row", start: "top 88%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 bg-zinc-900 overflow-hidden">
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(245, 158, 11, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(245, 158, 11, 0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Decorative circles */}
      <div className="absolute -bottom-64 -right-64 w-[700px] h-[700px] rounded-full border border-amber-500/10 pointer-events-none" />
      <div className="absolute top-20 -left-32 w-64 h-64 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      {/* Section number */}
      <div className="absolute top-10 -right-4 text-[14rem] font-black text-white/[0.02] select-none pointer-events-none leading-none">
        06
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}
          <div>
            <span className="text-amber-400 font-black text-xs uppercase tracking-[0.5em] mb-6 block">
              06 / Connect
            </span>
            <h2 className="contact-heading text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-[0.85] mb-10">
              Reach <br />
              <span className="text-track-premium">the MLA</span>
            </h2>

            <div className="contact-details space-y-6 mb-10">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="contact-detail flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-700">
                    <Icon className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-0.5">
                      {label}
                    </span>
                    <span className="text-zinc-200 font-semibold text-sm">{value}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Social badges */}
            <div className="contact-badge-row flex flex-wrap gap-3">
              {["Facebook: HTovihotoAyemi", "Twitter: @tovihoto", "BJP Nagaland"].map((s) => (
                <div
                  key={s}
                  className="contact-badge bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2 text-xs font-bold text-zinc-300 uppercase tracking-wider"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Visual quote / stat block */}
          <div className="flex flex-col gap-6">

            {/* Large stat card */}
            <div className="rounded-3xl bg-gradient-to-br from-amber-500 to-red-500 p-8 relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10 pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-56 h-56 rounded-full bg-white/5 pointer-events-none" />
              <div className="relative z-10">
                <div className="text-6xl font-black text-white tracking-tighter mb-1">3×</div>
                <div className="text-white/80 font-bold text-lg uppercase tracking-widest">MLA — Dimapur-I</div>
                <div className="mt-4 text-white/60 text-sm font-medium leading-relaxed">
                  Serving since 2008 with unwavering commitment to the people of Dimapur-I
                  and Nagaland at large.
                </div>
              </div>
            </div>

            {/* Quote card */}
            <div className="rounded-3xl bg-zinc-800 border border-zinc-700 p-7">
              <div className="text-amber-400 text-3xl font-black mb-3 leading-none">"</div>
              <p className="text-zinc-300 font-medium text-sm leading-relaxed italic mb-4">
                Development takes place for the welfare of the people, thereby the public
                should also show their support by taking care of public property as its own.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-red-500 flex items-center justify-center">
                  <span className="text-white font-black text-xs">TA</span>
                </div>
                <div>
                  <span className="text-zinc-200 font-black text-xs uppercase tracking-widest block">H. Tovihoto Ayemi</span>
                  <span className="text-zinc-500 text-[10px] uppercase tracking-widest">MLA · Advisor</span>
                </div>
              </div>
            </div>

            {/* Party card */}
            <div className="rounded-3xl bg-zinc-800 border border-zinc-700 p-6 flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-red-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-lg">BJP</span>
              </div>
              <div>
                <span className="text-zinc-200 font-black text-sm uppercase tracking-wider block">
                  Bharatiya Janata Party
                </span>
                <span className="text-zinc-500 text-xs uppercase tracking-widest">
                  Nagaland State Unit · Dimapur-I
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}