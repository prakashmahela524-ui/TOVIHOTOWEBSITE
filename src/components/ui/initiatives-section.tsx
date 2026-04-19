import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowLeft } from "lucide-react";

const initiatives = [
  {
    id: "01",
    title: "Power & Infrastructure",
    pill: "Advisor Role",
    pillColor: "bg-blue-100 text-blue-700",
    icon: "⚡",
    iconBg: "bg-white/20",
    border: "border-blue-400/20",
    bg: "bg-blue-600",
    accentColor: "#fff",
    shape: "rounded-[3rem_1rem_3rem_1rem]",
    shortDesc: "Led state-level power infrastructure improvements as Advisor to the Power Department.",
    fullDesc: `As Advisor to the Power Department, Government of Nagaland, H. Tovihoto Ayemi spearheaded initiatives to improve electricity supply and power infrastructure across the state.

He emphasised equitable energy distribution, ensuring that both urban centres like Dimapur and underserved rural communities received improved access to reliable electricity.

His tenure saw increased coordination between the state power utilities and central government schemes, bringing consistent power supply to thousands of households that previously faced chronic outages.

He also pushed for modernisation of grid infrastructure and reduction of transmission losses across Nagaland's distribution network. Under his advisory oversight, targeted electrification drives reached remote villages that had long been overlooked in development planning.`,
    tags: ["Power", "Infrastructure", "Nagaland"],
  },
  {
    id: "02",
    title: "Cultural Exchange",
    pill: "Social Impact",
    pillColor: "bg-purple-100 text-purple-700",
    icon: "🤝",
    iconBg: "bg-white/20",
    border: "border-purple-400/20",
    bg: "bg-purple-600",
    accentColor: "#fff",
    shape: "rounded-full",
    shortDesc: "Supported ABVP SEIL cultural exchange programmes to foster national unity and harmony.",
    fullDesc: `Recognising the importance of inter-cultural understanding for national cohesion, H. Tovihoto Ayemi warmly received and supported delegations from the ABVP Students' Experience in Inter-State Living (SEIL) programme.

He encouraged young participants from across India to serve as cultural ambassadors — spreading awareness of Nagaland's unique heritage, traditions, and contributions to India's rich cultural tapestry.

"India is a large nation with many different cultures and religions, yet many people know little about one another despite living together under one nation," Ayemi observed, urging students to bridge this gap through direct engagement, open dialogue, and mutual respect.

He views youth-led cultural exchange as one of the most powerful tools for building a peaceful, inclusive, and united India — values he carries into his legislative work daily.`,
    tags: ["Culture", "Youth", "Unity"],
  },
  {
    id: "03",
    title: "Electoral Transparency",
    pill: "Governance",
    pillColor: "bg-amber-100 text-amber-700",
    icon: "🗳️",
    iconBg: "bg-white/20",
    border: "border-amber-400/20",
    bg: "bg-amber-500",
    accentColor: "#fff",
    shape: "rounded-[1rem_1rem_4rem_1rem]",
    shortDesc: "As Advisor for Elections, ensuring fair, transparent democratic processes across Nagaland.",
    fullDesc: `The Department of Elections falls within H. Tovihoto Ayemi's advisory portfolio, and he has been instrumental in ensuring that democratic processes in Nagaland are conducted with transparency, fairness, and integrity.

His work has involved coordinating with the Election Commission of India, ensuring smooth electoral rolls management for tribal constituencies, and promoting voter awareness campaigns particularly in remote areas of Nagaland.

He believes strongly that an informed and engaged electorate is the foundation of a healthy democracy, and has personally participated in public outreach programmes to educate citizens about their voting rights and responsibilities.

His oversight has helped streamline electoral administration in tribal-majority constituencies where logistical challenges have historically impeded smooth democratic participation.`,
    tags: ["Elections", "Democracy", "Governance"],
  },
  {
    id: "04",
    title: "BJP Nagaland",
    pill: "Party Leadership",
    pillColor: "bg-red-100 text-red-700",
    icon: "🏛️",
    iconBg: "bg-white/20",
    border: "border-red-400/20",
    bg: "bg-red-600",
    accentColor: "#fff",
    shape: "rounded-[2rem]",
    shortDesc: "Key voice for BJP Nagaland, aligning state leadership with national development goals.",
    fullDesc: `H. Tovihoto Ayemi has been a prominent and active member of the Bharatiya Janata Party (BJP) in Nagaland, representing the party through three consecutive election victories from Dimapur-I constituency.

He has consistently aligned state-level policy priorities with the BJP's national agenda of inclusive development, digital infrastructure, and welfare schemes. He has praised Prime Minister Narendra Modi's focus on Nagaland, noting that "it is because of the relentless support of the central government, a number of schemes and programmes have reached every household and thus improving the lives of the common mass."

As a senior BJP legislator, he plays a key role in building consensus within the Nagaland Legislative Assembly, working across party lines to serve the greater interest of the Naga people while remaining committed to the BJP's vision for a developed, peaceful Nagaland.

His three-term track record positions him as one of the most trusted voices in BJP Nagaland's legislative representation.`,
    tags: ["BJP", "NLA", "Dimapur-I"],
  },
];

type Initiative = (typeof initiatives)[0];

function SubPage({ item, onBack }: { item: Initiative; onBack: () => void }) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      pageRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" }
    );
  }, []);

  return (
    <div
      ref={pageRef}
      className="fixed inset-0 z-[100] bg-white overflow-y-auto"
      style={{ willChange: "transform, opacity" }}
    >
      {/* Dynamic Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.07] overflow-hidden">
        <img
          src="https://i.ibb.co/YBVq5J8s/94296421-1771087259-su.jpg"
          className="w-full h-full object-cover blur-[100px] scale-125"
          referrerPolicy="no-referrer"
          alt=""
        />
      </div>

      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-zinc-100 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            onClick={onBack}
            className="flex items-center gap-2 text-zinc-900 hover:text-amber-600 font-black text-[10px] uppercase tracking-[0.3em] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            Return
          </div>
          <div className="w-[1px] h-4 bg-zinc-200" />
          <span className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.3em] hidden sm:inline">
            Dossier Summary
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
            Verified Record {item.id}
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-12 py-24 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-8">
              <span className={`text-[10px] font-black uppercase tracking-[0.4em] px-4 py-2 rounded-sm bg-zinc-900 text-white shadow-xl`}>
                {item.pill}
              </span>
              <div className="h-[1px] w-12 bg-zinc-200" />
              <span className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.4em]">
                Strategic Pillar
              </span>
            </div>

            <h1 className="text-5xl md:text-8xl font-black tracking-[ -0.05em] text-zinc-900 uppercase leading-[0.85]">
              {item.title.split(' ').map((word, i) => (
                <span key={i} className="block">{word}</span>
              ))}
            </h1>
          </div>
          
          <div className="w-full md:w-64 aspect-[4/5] bg-zinc-100 rounded-2xl overflow-hidden shadow-2xl skew-x-[-2deg] border-4 border-white">
             <img
              src="https://i.ibb.co/YBVq5J8s/94296421-1771087259-su.jpg"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              alt="Portrait"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-[1fr_2fr] gap-12 lg:gap-20">
          <div className="space-y-8">
            <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
              <h5 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-4 pb-2 border-b border-zinc-200">
                Quick Tags
              </h5>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="text-[10px] font-black text-zinc-600 bg-white px-3 py-1.5 rounded-md border border-zinc-200 shadow-sm">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-12">
            {item.fullDesc.split("\n\n").map((para, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-6 top-2 w-1 h-full bg-zinc-100 rounded-full" />
                <p className="text-zinc-600 text-xl md:text-2xl font-medium leading-relaxed italic pr-4">
                  {para}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function InitiativesSection() {
  const [activeItem, setActiveItem] = useState<Initiative | null>(null);

  return (
    <>
      {activeItem && (
        <SubPage item={activeItem} onBack={() => setActiveItem(null)} />
      )}

      <section id="initiatives" className="relative py-32 bg-zinc-50 overflow-hidden">
        {/* Background number */}
        <div className="absolute -top-10 -right-6 text-[15rem] font-black text-zinc-100 select-none pointer-events-none leading-none">
          05
        </div>
        {/* Decorative blob */}
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-amber-100/30 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">

          {/* Heading */}
          <div className="mb-20">
            <span className="text-amber-400 font-black text-xs uppercase tracking-[0.5em] mb-4 block">
              05 / Key Initiatives
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tighter uppercase leading-none">
              Focus <span className="text-track-premium">Areas</span>
            </h2>
            <p className="mt-4 text-zinc-500 max-w-lg text-base font-medium leading-snug">
              From energy policy to cultural harmony — the key pillars of Ayemi's public service mandate.
            </p>
          </div>

          {/* Cards — Minimal typography-driven design with unique colors/shapes */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {initiatives.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className={`group relative flex flex-col ${item.shape} ${item.bg} border ${item.border} p-5 md:p-8 cursor-pointer hover:opacity-90 transition-all duration-300 overflow-hidden min-h-[180px] md:min-h-[260px] shadow-2xl shiny-shimmer`}
              >
                {/* Subtle Diamond Texture Overlay */}
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none diamond-pattern" />

                {/* Floating Diamond Shards */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
                  <div className="diamond-shard w-24 h-24 -top-12 -left-12 animate-diamond-pulse" />
                  <div className="diamond-shard w-16 h-16 bottom-1/4 -right-8 animate-diamond-pulse [animation-delay:2s]" />
                  <div className="diamond-shard w-12 h-12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-diamond-pulse [animation-delay:4s] opacity-[0.03]" />
                </div>

                <div className="flex justify-end items-center mb-6 md:mb-10">
                  <div className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-150 transition-transform duration-500" />
                </div>

                <h4 className="text-base md:text-xl font-black text-white uppercase tracking-tight mb-3 leading-tight group-hover:translate-x-1 transition-transform break-words">
                  {item.title}
                </h4>

                <p className="text-white/70 text-[10px] md:text-xs font-medium leading-relaxed flex-1 line-clamp-3 md:line-clamp-none border-l border-white/10 pl-4 mt-2">
                  {item.shortDesc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}