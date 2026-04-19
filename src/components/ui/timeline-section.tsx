import { useRef } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const events = [
  {
    year: "2024",
    title: "Re-elected to NLA",
    description: "Secured a historic third consecutive term as MLA from Dimapur-I under the BJP banner.",
    accent: "red"
  },
  {
    year: "2022",
    title: "Advisor — Power Dept.",
    description: "Appointed Advisor to the Power Department, driving state-wide energy infrastructure improvements.",
    accent: "gold"
  },
  {
    year: "2020",
    title: "Naga Peace Process",
    description: "Active mediator in the Naga peace framework, representing legislative consensus for an honourable solution.",
    accent: "red"
  },
  {
    year: "2018",
    title: "Second Term as MLA",
    description: "Re-elected from Dimapur-I, reinforcing constituents' trust through continued grassroots development.",
    accent: "gold"
  },
  {
    year: "2013",
    title: "Advisor — Tribal Affairs",
    description: "Appointed Advisor for Tribal Affairs & Elections, spearheading tribal welfare and democratic transparency.",
    accent: "red"
  },
  {
    year: "2008",
    title: "First Election Victory",
    description: "Won maiden election from Dimapur-I, beginning a legacy of service to the people of Nagaland.",
    accent: "gold"
  }
];

export function TimelineSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="timeline" className="relative pt-24 pb-6 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-zinc-300 font-black text-xs uppercase tracking-[0.5em] mb-4 block">03 / Chronology</span>
            <h2 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tighter uppercase leading-[0.9]">
              The <span className="text-track-premium">Timeline</span>
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <p className="max-w-md text-zinc-500 text-base font-medium leading-snug hidden md:block">
              Three terms of legislative service — a career built on trust, advocacy, and measurable impact for Nagaland.
            </p>
            <div className="hidden md:flex gap-2">
              <button 
                onClick={() => scroll("left")}
                className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-400 hover:border-amber-500 hover:text-amber-500 transition-all active:scale-95 cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={() => scroll("right")}
                className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-400 hover:border-amber-500 hover:text-amber-500 transition-all active:scale-95 cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative mt-8 group">
          <div className="md:hidden absolute top-1/2 left-0 right-0 z-20 flex justify-between px-2 -translate-y-1/2 pointer-events-none">
             <button 
                onClick={() => scroll("left")}
                className="w-10 h-10 rounded-full bg-white/80 backdrop-blur shadow-lg border border-zinc-100 flex items-center justify-center text-zinc-600 pointer-events-auto active:scale-90 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => scroll("right")}
                className="w-10 h-10 rounded-full bg-white/80 backdrop-blur shadow-lg border border-zinc-100 flex items-center justify-center text-zinc-600 pointer-events-auto active:scale-90 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
          </div>

          <div className="absolute top-1/2 left-0 right-0 h-px bg-zinc-200 -translate-y-1/2" />
          
          <div 
            ref={scrollContainerRef}
            className="relative flex items-center gap-6 overflow-x-auto pb-12 pt-8 hide-scrollbar scroll-smooth px-4"
          >
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative flex flex-col items-center shrink-0 w-[180px]"
              >
                <div className="mb-14 p-4 rounded-xl bg-white border border-zinc-100 shadow-sm hover:shadow-md transition-all group/card h-32 flex flex-col justify-center">
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 group-hover/card:h-12 w-px h-8 bg-zinc-200 transition-all" />
                  <time className="text-[9px] font-black text-amber-500 uppercase tracking-widest block mb-1">
                    {event.year}
                  </time>
                  <h4 className="text-[11px] font-black text-zinc-900 uppercase tracking-tight leading-tight mb-2">
                    {event.title}
                  </h4>
                  <p className="text-zinc-500 font-medium text-[9px] leading-relaxed line-clamp-3">
                    {event.description}
                  </p>
                </div>

                <div className="relative z-10 w-6 h-6 rounded-full border border-white bg-white shadow-md flex items-center justify-center group-hover:scale-125 transition-transform duration-500">
                  <div className={`w-1.5 h-1.5 rounded-full ${event.accent === "red" ? "bg-red-500" : "bg-amber-400"}`} />
                </div>
              </motion.div>
            ))}
            
            <div className="shrink-0 w-32 h-1" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
