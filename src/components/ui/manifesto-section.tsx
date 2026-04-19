import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const pillars = [
  {
    number: "01",
    title: "Peace & Unity",
    body: "Committed to an honourable and lasting solution to the Naga political issue — a dream and aspiration of every Naga.",
    color: "from-red-500 to-red-700",
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-600",
  },
  {
    number: "02",
    title: "Tribal Welfare",
    body: "As Advisor for Tribal Affairs, driving policies that safeguard tribal identity, culture, and the rights of indigenous communities.",
    color: "from-amber-400 to-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-600",
  },
  {
    number: "03",
    title: "Youth & Education",
    body: "Championing youth empowerment, inter-state cultural exchange, and education as the pillars of a democratic and harmonious India.",
    color: "from-zinc-700 to-zinc-900",
    bg: "bg-zinc-50",
    border: "border-zinc-200",
    text: "text-zinc-700",
  },
];

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".manifesto-title span", {
        y: 80, opacity: 0, stagger: 0.15, duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".manifesto-title", start: "top 80%" },
      });

      gsap.from(".manifesto-pillar", {
        y: 50, opacity: 0, stagger: 0.15, duration: 0.9,
        ease: "back.out(1.4)",
        scrollTrigger: { trigger: ".manifesto-pillars", start: "top 80%" },
      });

      // Large text parallax
      gsap.to(".manifesto-bg-text", {
        y: -80,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative py-32 bg-zinc-900 overflow-hidden"
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(245, 158, 11, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(245, 158, 11, 0.15) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Large background text */}
      <div className="manifesto-bg-text absolute -bottom-20 -right-10 text-[18rem] font-black text-white/[0.02] select-none pointer-events-none leading-none uppercase">
        NAGA
      </div>

      {/* Decorative circles */}
      <div className="absolute -bottom-64 -right-64 w-[700px] h-[700px] rounded-full border border-amber-500/10 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full border border-red-500/8 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">

        {/* Label */}
        <span className="text-amber-400 font-black text-xs uppercase tracking-[0.5em] mb-6 block">
          02 / The Vision
        </span>

        {/* Main heading */}
        <div className="manifesto-title mb-16 max-w-5xl overflow-hidden">
          <h2 className="text-5xl md:text-7xl lg:text-[6rem] font-black text-white tracking-tighter uppercase leading-[0.85]">
            <span className="block">Serving the</span>
            <span className="block text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)" }}>
              People of
            </span>
            <span className="block text-track-premium">Nagaland.</span>
          </h2>
        </div>

        {/* Quote */}
        <div className="mb-16 border-l-4 border-amber-500 pl-6 max-w-2xl">
          <p className="text-zinc-300 text-lg md:text-xl italic font-medium leading-relaxed">
            "With over 60% of our population below the age of 35, it is the duty and
            responsibility of young people to educate each other, nurture communal harmony,
            and promote peaceful coexistence."
          </p>
          <span className="text-amber-500 font-bold text-sm uppercase tracking-widest mt-3 block">
            — H. Tovihoto Ayemi
          </span>
        </div>

        {/* Pillars */}
        <div className="manifesto-pillars grid md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div
              key={p.title}
              className={`manifesto-pillar relative rounded-3xl border ${p.border} bg-zinc-800/50 backdrop-blur p-8 overflow-hidden group hover:-translate-y-1 transition-transform duration-300`}
            >
              {/* Number */}
              <span className="absolute top-5 right-6 text-5xl font-black text-white/5 group-hover:text-white/8 transition-colors select-none">
                {p.number}
              </span>

              {/* Color dot */}
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.color} mb-5 flex items-center justify-center shadow-lg`}>
                <div className="w-3 h-3 rounded-full bg-white/40" />
              </div>

              <h4 className={`text-xl font-black uppercase tracking-tight mb-3 ${p.text}`}>
                {p.title}
              </h4>
              <p className="text-zinc-400 text-sm font-medium leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}