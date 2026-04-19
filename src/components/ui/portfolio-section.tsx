import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    title: "Tribal Affairs Leadership",
    category: "Government Advisory",
    emoji: "⚖️",
    color: "bg-amber-400",
    cardBg: "bg-amber-500",
    border: "border-amber-400/20",
    shape: "rounded-[3rem_1rem_3rem_1rem]",
    accent: "#fff",
    shortDesc:
      "Serving as Advisor for Tribal Affairs & Elections, driving policy for Naga communities.",
    fullDesc: `As Advisor for the Department of Tribal Affairs and Elections, Government of Nagaland, H. Tovihoto Ayemi has been at the forefront of protecting and promoting the rights, culture, and welfare of Nagaland's diverse tribal communities.

His advisory role encompasses policy formulation for tribal welfare schemes, oversight of electoral processes in tribal-majority constituencies, and facilitating dialogue between tribal organisations and the state government.

He has consistently advocated for the preservation of tribal identity while enabling modern development and infrastructure to reach the most remote communities of Nagaland. His approach is rooted in the belief that cultural heritage and modern progress are not mutually exclusive — Naga communities can thrive while staying true to their roots.

Key outcomes include improved inter-tribal dialogue forums, updated tribal welfare schemes, and a more responsive grievance redressal mechanism for tribal constituency members across Nagaland.`,
    tags: ["Dimapur-I", "Nagaland", "BJP"],
  },
  {
    title: "Naga Peace Advocacy",
    category: "Political Leadership",
    emoji: "🕊️",
    color: "bg-red-500",
    cardBg: "bg-red-600",
    border: "border-red-400/20",
    shape: "rounded-full",
    accent: "#fff",
    shortDesc:
      "Active advocate for a peaceful, honourable resolution to the long-standing Naga political issue.",
    fullDesc: `Among his most significant contributions to Nagaland's political landscape has been H. Tovihoto Ayemi's unwavering commitment to the Naga peace process.

He has repeatedly stated, at public gatherings and legislative forums, that all 60 legislators of the Nagaland Legislative Assembly — irrespective of party — are united in seeking an early, honourable solution to the Naga political issue.

"We are not interested in election or campaigning, but we want Naga solution for our people," Ayemi said at a public event in Dimapur. He has served as a facilitator between the Government of India and various Naga Political Groups, helping to bridge communication and sustain dialogue during critical phases of the peace negotiation process.

His role in the Naga peace process reflects his broader commitment to the welfare, unity, and future prosperity of all Naga people. He believes a lasting, dignified peace is the foundation on which all other development can be built.`,
    tags: ["Peace Process", "NLA", "Unity"],
  },
  {
    title: "Community Development",
    category: "Grassroots Initiatives",
    emoji: "🏗️",
    color: "bg-zinc-800",
    cardBg: "bg-zinc-900",
    border: "border-zinc-700/50",
    shape: "rounded-[1rem_1rem_4rem_1rem]",
    accent: "#fff",
    shortDesc:
      "Championing infrastructure, community welfare, and grassroots development across Dimapur-I.",
    fullDesc: `H. Tovihoto Ayemi has overseen and facilitated numerous community development projects in Dimapur-I and broader Nagaland during his three terms as MLA.

His development philosophy is people-centric: "Development takes place for the welfare of the people, thereby the public should also show their support by taking care of public property as its own."

Key areas of focus include colony-level infrastructure improvement (including community gates and public gathering spaces), improvement of connectivity and roads, power supply enhancement during his tenure as Advisor to the Power Department, and advocacy for central government development schemes reaching every household in Nagaland.

He regularly conducts public programmes, thanksgiving events, and community gatherings to ensure accountability and direct engagement with constituents. His door-to-door accessibility remains one of the hallmarks of his service.`,
    tags: ["Dimapur-I", "Infrastructure", "Welfare"],
  },
  {
    title: "Youth Empowerment",
    category: "Social Initiatives",
    emoji: "🎓",
    color: "bg-emerald-500",
    cardBg: "bg-emerald-600",
    border: "border-emerald-400/20",
    shape: "rounded-[2rem]",
    accent: "#fff",
    shortDesc:
      "Inspiring the next generation of Nagaland's leaders through education and cultural exchange.",
    fullDesc: `H. Tovihoto Ayemi has been a consistent and passionate voice for Nagaland's youth. Recognising that over 60% of India's population is below the age of 35, he has called on young people to become "cultural ambassadors" — promoting inter-state understanding, communal harmony, and respect across India's diverse communities.

When a delegation from the Akhil Bharatiya Vidyarthi Parishad (ABVP) visited Dimapur as part of their Students' Experience in Inter-State Living (SEIL) initiative, Ayemi encouraged the students to actively spread awareness of India's vast cultural heritage.

"India is a large nation with many different cultures and religions, yet many people know little about one another despite living together under one nation," he remarked.

His support for educational initiatives and youth-led cultural programmes reflects a long-term investment in the people who will carry Nagaland's legacy into the future. He has personally attended youth events, school functions, and college convocations to motivate young Nagas to take up civic leadership.`,
    tags: ["Youth", "Education", "Culture"],
  },
];

type Project = (typeof projects)[0];

function SubPage({ project, onBack }: { project: Project; onBack: () => void }) {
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
          src="https://i.ibb.co/svRyk7HD/Whats-App-Image-2026-04-19-at-12-43-58-PM.jpg"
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
            Archive
          </div>
          <div className="w-[1px] h-4 bg-zinc-200" />
          <span className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.3em] hidden sm:inline">
            Impact Report
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
            Case File 04
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-12 py-24 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] px-4 py-2 rounded-sm bg-zinc-900 text-white shadow-xl">
                {project.category}
              </span>
              <div className="h-[1px] w-12 bg-zinc-200" />
              <span className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.4em]">
                Excellence Area
              </span>
            </div>

            <h1 className="text-5xl md:text-8xl font-black tracking-[-0.05em] text-zinc-900 uppercase leading-[0.85]">
              {project.title.split(' ').map((word, i) => (
                <span key={i} className="block">{word}</span>
              ))}
            </h1>
          </div>
          
          <div className="w-full md:w-64 aspect-[4/5] bg-zinc-100 rounded-2xl overflow-hidden shadow-2xl skew-x-[2deg] border-4 border-white">
             <img
              src="https://i.ibb.co/svRyk7HD/Whats-App-Image-2026-04-19-at-12-43-58-PM.jpg"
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
                Core Focus
              </h5>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-[10px] font-black text-zinc-600 bg-white px-3 py-1.5 rounded-md border border-zinc-200 shadow-sm">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-12">
            {project.fullDesc.split("\n\n").map((para, i) => (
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

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Only animate the heading via scroll — cards render immediately
  useEffect(() => {
    if (activeProject) return;
    const ctx = gsap.context(() => {
      gsap.from(".portfolio-heading", {
        y: 40, opacity: 0, duration: 1, ease: "expo.out",
        scrollTrigger: { trigger: ".portfolio-heading", start: "top 85%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [activeProject]);

  return (
    <>
      {activeProject && (
        <SubPage project={activeProject} onBack={() => setActiveProject(null)} />
      )}

      <section id="portfolio" ref={sectionRef} className="relative pt-6 pb-32 bg-white overflow-hidden">
        <div className="absolute top-10 -left-6 text-[15rem] font-black text-zinc-50 opacity-[0.35] select-none pointer-events-none leading-none">
          04
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">
          <div className="portfolio-heading mb-20">
            <span className="text-amber-400 font-black text-xs uppercase tracking-[0.5em] mb-4 block">
              04 / Work &amp; Impact
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tighter uppercase leading-none">
              Areas of <span className="text-track-premium">Impact</span>
            </h2>
            <p className="mt-4 text-zinc-500 max-w-lg text-base font-medium leading-snug">
              Three terms of dedicated service across key domains — tap any card to learn more.
            </p>
          </div>

          {/* Cards: Professional minimal style with unique colors/shapes, no icons */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                onClick={() => setActiveProject(project)}
                className={`group relative flex flex-col cursor-pointer ${project.shape} ${project.cardBg} border ${project.border} p-5 md:p-8 overflow-hidden hover:opacity-90 transition-all duration-300 min-h-[200px] md:min-h-[280px] shadow-sm hover:shadow-xl shiny-shimmer`}
              >
                {/* Subtle Diamond Texture Overlay */}
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none diamond-pattern" />

                {/* Floating Diamond Shards */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
                  <div className="diamond-shard w-32 h-32 -bottom-16 -left-16 animate-diamond-pulse" />
                  <div className="diamond-shard w-20 h-20 top-1/3 -right-10 animate-diamond-pulse [animation-delay:3s]" />
                </div>

                <div className="flex justify-end items-center mb-6 md:mb-12">
                  <div className="w-1.5 h-1.5 rounded-full bg-white group-hover:scale-150 transition-transform duration-500" />
                </div>

                <h4 className="text-base md:text-xl font-black text-white tracking-tight uppercase mb-4 leading-tight group-hover:translate-x-1 transition-transform break-words">
                  {project.title}
                </h4>

                <p className="text-white/70 font-medium text-[10px] md:text-xs leading-relaxed flex-1 line-clamp-3 md:line-clamp-none border-l border-white/10 pl-4">
                  {project.shortDesc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}