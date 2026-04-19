import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const stats = [
  { label: "Born", value: "1979" },
  { label: "First Elected", value: "2008" },
  { label: "Terms Won", value: "3×" },
  { label: "Vote Margin (2023)", value: "6,959" },
];

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal heading words
      gsap.from(".journey-heading span", {
        y: 60, opacity: 0, stagger: 0.12, duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".journey-heading", start: "top 80%" },
      });

      // Stats counter-up
      gsap.from(".journey-stat-card", {
        y: 40, opacity: 0, stagger: 0.1, duration: 0.9,
        ease: "back.out(1.4)",
        scrollTrigger: { trigger: ".journey-stats", start: "top 85%" },
      });

      // Text paragraphs
      gsap.from(".journey-para", {
        y: 30, opacity: 0, stagger: 0.15, duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".journey-para", start: "top 85%" },
      });

      // Image reveal
      gsap.fromTo(".journey-img-wrap",
        { clipPath: "inset(0 100% 0 0)", opacity: 0 },
        { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 1.4, ease: "expo.inOut",
          scrollTrigger: { trigger: ".journey-img-wrap", start: "top 80%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={sectionRef} className="relative py-28 bg-[#fffdfb] overflow-hidden">
      {/* Background decorative number */}
      <div className="absolute -top-10 -left-6 text-[15rem] font-black text-zinc-50 opacity-[0.4] select-none pointer-events-none leading-none">
        01
      </div>

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-300/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Section label */}
        <div className="mb-16">
          <span className="text-amber-400 font-black text-xs uppercase tracking-[0.5em] mb-4 block">
            01 / The Story
          </span>
          <h2 className="journey-heading text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.9] text-zinc-900 overflow-hidden">
            <span className="inline-block">The&nbsp;</span>
            <span className="inline-block text-track-premium">Journey</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT: text content */}
          <div className="relative">
            <div className="space-y-6 text-zinc-500 text-lg md:text-xl font-medium leading-relaxed mb-10">
              <p className="journey-para">
                Born in 1979 in Nagaland, H. Tovihoto Ayemi rose from the communities of
                Dimapur to become one of the most respected political voices in the state.
                He holds a <strong className="text-zinc-800">B.A. (Hons)</strong> from
                Patkai Christian College, Dimapur, under Nagaland University (2001).
              </p>
              <p className="journey-para">
                First elected to the Nagaland Legislative Assembly in <strong className="text-zinc-800">2008</strong>{" "}
                from Dimapur-I, Ayemi has since secured his seat three consecutive times —
                a testament to the unwavering trust of his constituents. In 2023, he
                defeated his nearest rival by over <strong className="text-zinc-800">6,959 votes</strong>,
                polling 13,325 votes total.
              </p>
              <p className="journey-para">
                Today he serves as{" "}
                <strong className="text-zinc-800">Advisor for Tribal Affairs & Elections</strong>,
                Government of Nagaland, championing peace, unity, and development across
                the state.
              </p>
            </div>

            {/* Stat cards */}
            <div className="journey-stats grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="journey-stat-card rounded-2xl bg-white border border-zinc-100 shadow-sm p-5 flex flex-col gap-1 hover:shadow-md transition-shadow hover:-translate-y-0.5 duration-300"
                >
                  <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">
                    {s.label}
                  </span>
                  <span className="text-2xl font-black text-zinc-900 tracking-tighter">
                    {s.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Education tag */}
            <div className="mt-6 inline-flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
              <div className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">
                B.A. Hons · Patkai Christian College · 2001
              </span>
            </div>
          </div>

          {/* RIGHT: image + decorative elements */}
          <div className="relative">
            {/* Decorative background shape */}
            <div className="absolute -top-8 -right-8 w-72 h-72 rounded-full bg-amber-100/60 blur-2xl pointer-events-none" />

            <div className="journey-img-wrap relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-zinc-200/50 shadow-2xl p-1 bg-white">
              <div className="w-full h-full rounded-[2.3rem] overflow-hidden relative flex items-center justify-center">
                <img 
                  src="https://i.ibb.co/svRyk7HD/Whats-App-Image-2026-04-19-at-12-43-58-PM.jpg" 
                  alt="H. Tovihoto Ayemi"
                  className="w-full h-full object-cover grayscale-[0.05] contrast-[1.05]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}