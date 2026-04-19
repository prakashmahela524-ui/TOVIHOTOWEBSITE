"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "../../lib/utils";
import { ArrowRight, ChevronRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const INJECTED_STYLES = `
  .gsap-reveal { visibility: hidden; }

  /* Environment Overlays */
  .film-grain {
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 50; opacity: 0.04; mix-blend-mode: overlay;
      background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
  }

  .bg-grid-theme {
      background-size: 60px 60px;
      background-image: 
          linear-gradient(to right, color-mix(in srgb, var(--color-foreground) 4%, transparent) 1px, transparent 1px),
          linear-gradient(to bottom, color-mix(in srgb, var(--color-foreground) 4%, transparent) 1px, transparent 1px);
      mask-image: radial-gradient(ellipse at center, black 0%, transparent 80%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 80%);
  }

  /* -------------------------------------------------------------------
     PHYSICAL SKEUOMORPHIC MATERIALS (MLA Edition)
  ---------------------------------------------------------------------- */
  
  .text-3d-matte {
      color: #f59e0b;
      text-shadow: 
          0 10px 30px rgba(245, 158, 11, 0.2), 
          0 2px 4px rgba(245, 158, 11, 0.1);
  }

  /* Deep Physical Card with Dynamic Mouse Lighting */
  .premium-depth-card {
      background: linear-gradient(145deg, #ffffff 0%, #fafafa 100%);
      box-shadow: 
          0 40px 100px -20px rgba(0, 0, 0, 0.08),
          0 20px 40px -20px rgba(0, 0, 0, 0.05),
          inset 0 1px 2px rgba(255, 255, 255, 0.8),
          inset 0 -1px 2px rgba(0, 0, 0, 0.02);
      border: 1px solid rgba(0, 0, 0, 0.04);
      position: relative;
  }

  .card-sheen {
      position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 50;
      background: radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(245, 158, 11, 0.08) 0%, transparent 40%);
      mix-blend-mode: multiply; transition: opacity 0.3s ease;
  }

  /* Realistic Mockup Hardware */
  .hardware-bezel {
      background-color: #fff;
      box-shadow: 
          inset 0 0 0 2px #f4f4f5, 
          inset 0 0 0 7px #fff, 
          0 40px 80px -15px rgba(0,0,0,0.08),
          0 15px 25px -5px rgba(0,0,0,0.05);
      border: 1px solid #e4e4e7;
      transform-style: preserve-3d;
  }

  .screen-glare {
      background: linear-gradient(110deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 45%);
  }

  .widget-depth {
      background: linear-gradient(180deg, #ffffff 0%, #fafafa 100%);
      box-shadow: 
          0 10px 20px rgba(0,0,0,0.02),
          inset 0 1px 1px rgba(255,255,255,1),
          inset 0 -1px 1px rgba(0,0,0,0.02);
      border: 1px solid #f1f1f4;
  }

  .floating-ui-badge {
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(24px); 
      -webkit-backdrop-filter: blur(24px);
      box-shadow: 
          0 0 0 1px rgba(0, 0, 0, 0.03),
          0 25px 50px -12px rgba(0, 0, 0, 0.1),
          inset 0 1px 1px rgba(255,255,255,0.8);
  }

  /* Physical Tactile Buttons */
  .btn-modern-light {
      background: linear-gradient(180deg, #ef4444 0%, #f59e0b 100%);
      color: #FFFFFF;
      box-shadow: 0 4px 6px -1px rgba(239, 68, 68, 0.2), 0 10px 15px -3px rgba(239, 68, 68, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.3);
      transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  }
  .btn-modern-light:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 20px -5px rgba(239, 68, 68, 0.4);
  }

  .btn-premium-outline {
      background: white;
      color: #18181b;
      border: 2px solid #e4e4e7;
      transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  }
  .btn-premium-outline:hover {
      border-color: #f59e0b;
      transform: translateY(-3px);
      box-shadow: 0 10px 20px -5px rgba(0, 0, 0, 0.05);
  }

  .progress-ring {
      transform: rotate(-90deg);
      transform-origin: center;
      stroke-dasharray: 402;
      stroke-dashoffset: 402;
      stroke-linecap: round;
  }

  /* Marquee Background */
  .hero-marquee-container {
      position: absolute;
      inset: 0;
      z-index: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 1vh;
      opacity: 0.12;
      pointer-events: none;
      user-select: none;
      overflow: hidden;
      mask-image: radial-gradient(circle at center, transparent 10%, black 50%, black 80%, transparent 100%);
      -webkit-mask-image: radial-gradient(circle at center, transparent 10%, black 50%, black 80%, transparent 100%);
  }

  .marquee-row {
      display: flex;
      white-space: nowrap;
      font-family: var(--font-display);
      font-size: 11vh;
      font-weight: 900;
      line-height: 0.8;
      color: transparent;
      -webkit-text-stroke: 1.5px var(--color-foreground);
      opacity: 0.08;
      filter: drop-shadow(0 0 5px rgba(245, 158, 11, 0.1));
  }

  .animate-marquee-left {
      display: flex;
      animation: marquee-left 60s linear infinite;
      will-change: transform;
  }

  .animate-marquee-right {
      display: flex;
      animation: marquee-right 60s linear infinite;
      will-change: transform;
  }

  @keyframes marquee-left {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
  }

  @keyframes marquee-right {
      0% { transform: translateX(-50%); }
      100% { transform: translateX(0); }
  }

  /* Flame text: animated red → yellow gradient */
  .flame-text {
      background: linear-gradient(90deg, #ef4444 0%, #f97316 30%, #f59e0b 60%, #ef4444 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      color: transparent;
      animation: flame-flow 3s linear infinite;
  }

  @keyframes flame-flow {
      0%   { background-position: 0% center; }
      100% { background-position: 200% center; }
  }
`;

export interface CinematicHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  brandName?: string;
  tagline1?: string;
  tagline2?: string;
  cardHeading?: string;
  cardDescription?: React.ReactNode;
  className?: string;
  metricValue?: number;
  metricLabel?: string;
  ctaHeading?: string;
  ctaDescription?: string;
}

export function CinematicHero({ 
  brandName = "TOVIHOTO AYEMI",
  tagline1 = "Serving Nagaland",
  tagline2 = "With Pride & Purpose",
  cardHeading = "Leadership Built on Trust.",
  cardDescription = (
    <>
      <span className="text-zinc-900 font-bold">H. Tovihoto Ayemi</span> is a
      three-time MLA from{" "}
      <span className="text-zinc-900 font-semibold">Dimapur-I</span>, currently
      serving as Advisor for Tribal Affairs & Elections, Government of Nagaland.
    </>
  ),
  metricValue = 3,
  metricLabel = "Terms as MLA",
  ctaHeading = "A Leader for the People.",
  ctaDescription =
    "Elected three times from Dimapur-I, H. Tovihoto Ayemi champions peace, development, and tribal welfare for Nagaland.",
  className, 
  ...props 
}: CinematicHeroProps) {
  
  const containerRef = useRef<HTMLDivElement>(null);
  const mainCardRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.scrollY > window.innerHeight * 2) return;

      cancelAnimationFrame(requestRef.current);
      
      requestRef.current = requestAnimationFrame(() => {
        if (mainCardRef.current && mockupRef.current) {
          const rect = mainCardRef.current.getBoundingClientRect();
          const mouseX = e.clientX - rect.left;
          const mouseY = e.clientY - rect.top;
          
          mainCardRef.current.style.setProperty("--mouse-x", `${mouseX}px`);
          mainCardRef.current.style.setProperty("--mouse-y", `${mouseY}px`);

          const xVal = (e.clientX / window.innerWidth - 0.5) * 2;
          const yVal = (e.clientY / window.innerHeight - 0.5) * 2;

          gsap.to(mockupRef.current, {
            rotationY: xVal * 12,
            rotationX: -yVal * 12,
            ease: "power3.out",
            duration: 1.2,
          });
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(requestRef.current);
    };
  },[]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.set(".text-track", { autoAlpha: 0, y: 60, scale: 0.85, filter: isMobile ? "none" : "blur(20px)", rotationX: -20 });
      gsap.set(".text-days", { autoAlpha: 1, clipPath: "inset(0 100% 0 0)" });
      gsap.set(".hero-image-reveal", { autoAlpha: 0, x: 40, scale: 0.95 });
      gsap.set(".main-card", { y: window.innerHeight + 200, autoAlpha: 1 });
      gsap.set([".card-left-text", ".card-right-text", ".mockup-scroll-wrapper", ".floating-badge", ".phone-widget"], { autoAlpha: 0 });
      gsap.set(".cta-wrapper", { autoAlpha: 0, scale: 0.8, filter: isMobile ? "none" : "blur(30px)" });

      const introTl = gsap.timeline({ delay: 0.3 });
      introTl
        .to(".text-track", { duration: 1.8, autoAlpha: 1, y: 0, scale: 1, filter: "none", rotationX: 0, ease: "expo.out" })
        .to(".text-days", { duration: 1.4, clipPath: "inset(0 0% 0 0)", ease: "power4.inOut" }, "-=1.0")
        .to(".hero-image-reveal", { duration: 1.2, autoAlpha: 1, x: 0, scale: 1, ease: "power4.out" }, "-=0.8");

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: isMobile ? "+=1400" : "+=2200",
          pin: true,
          scrub: isMobile ? 0.5 : 1.0,
          anticipatePin: 1,
        },
      });

      scrollTl
        .to([".hero-text-wrapper", ".bg-grid-theme"], { 
          scale: 1.1, 
          filter: isMobile ? "none" : "blur(15px)", 
          autoAlpha: 0, 
          ease: "power2.inOut", 
          duration: 1 
        }, 0)
        .to(".main-card", { y: 0, ease: "power3.inOut", duration: 1.5 }, 0)
        .to(".main-card", { width: "100%", height: "100%", borderRadius: "0px", ease: "power3.inOut", duration: 1 })
        
        .fromTo(".mockup-scroll-wrapper",
          { y: 200, z: -300, rotationX: 30, rotationY: -20, autoAlpha: 0, scale: 0.8 },
          { y: 0, z: 0, rotationX: 0, rotationY: 0, autoAlpha: 1, scale: 1, ease: "expo.out", duration: 1.8 }, "-=0.2"
        )
        .fromTo(".phone-widget", { y: 20, autoAlpha: 0, scale: 0.95 }, { y: 0, autoAlpha: 1, scale: 1, stagger: 0.1, ease: "back.out(1.2)", duration: 1.2 }, "-=0.8")
        .to(".counter-val", { innerHTML: metricValue, snap: { innerHTML: 1 }, duration: 1.2, ease: "expo.out" }, "-=1.2")
        .fromTo(".card-left-text", { x: -30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: "power4.out", duration: 1.2 }, "-=0.8")
        .fromTo(".card-right-text", { x: 30, autoAlpha: 0, scale: 0.95 }, { x: 0, autoAlpha: 1, scale: 1, ease: "expo.out", duration: 1.2 }, "<")
        
        // Stage 2: Final Reveal
        .to([".mockup-scroll-wrapper", ".card-left-text", ".card-right-text"], {
          scale: 0.9, y: -40, autoAlpha: 0, ease: "power3.in", duration: 0.8, stagger: 0.05,
        })
        .to(".main-card", { 
          width: isMobile ? "92vw" : "85vw", 
          height: isMobile ? "92vh" : "85vh", 
          borderRadius: isMobile ? "32px" : "40px", 
          autoAlpha: 0,
          ease: "expo.inOut", 
          duration: 1 
        }, "-=0.2")
        .to(".cta-wrapper", { autoAlpha: 1, scale: 1, filter: "none", ease: "expo.out", duration: 1 }, "-=0.5")
        
        // Final Exit
        .to(".cta-wrapper", { y: -100, autoAlpha: 0, ease: "power2.in", duration: 0.8 }, "+=0.5");

    }, containerRef);

    return () => ctx.revert();
  }, [metricValue]); 

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full h-screen overflow-hidden flex items-center justify-center bg-white text-[#f59e0b] font-sans antialiased", className)}
      style={{ perspective: "1500px" }}
      {...props}
    >
      <style dangerouslySetInnerHTML={{ __html: INJECTED_STYLES }} />
      <div className="film-grain" aria-hidden="true" />
      <div className="bg-grid-theme absolute inset-0 z-0 pointer-events-none opacity-20" aria-hidden="true" />

      {/* Floating Header Branding */}
      <div className="absolute top-0 left-0 w-full z-50 px-6 py-8 flex flex-col md:flex-row items-center justify-center md:justify-between gap-4 pointer-events-none">
        <div className="flex flex-col items-center md:items-start text-center md:text-left pointer-events-auto">
          <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.5em] mb-1">Portfolio of</span>
          <h2 className="text-xl md:text-2xl font-black text-zinc-900 uppercase tracking-tighter leading-none">
            {brandName}
          </h2>
        </div>
        <div className="hidden md:flex flex-col items-end pointer-events-auto">
          <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-1">Assembly Record</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-black text-zinc-900 uppercase tracking-widest leading-none">Verified Public Official</span>
          </div>
        </div>
      </div>

      {/* Background Layer: Pure White */}
      <div className="absolute inset-0 bg-white z-0" />

      {/* BACKGROUND LAYER: Hero Texts & Image Split */}
      <div className="hero-text-wrapper absolute z-10 w-full px-6 lg:px-12 will-change-transform flex items-center justify-center">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Side: Titles */}
          <div className="flex flex-col items-center lg:items-end text-center lg:text-right">
            <h1 className="text-track gsap-reveal text-track-premium font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-normal mb-2 uppercase leading-tight">
              {tagline1}
            </h1>
            <h1 className="text-days gsap-reveal flame-text font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-tight mt-1">
              {tagline2}
            </h1>
          </div>

          {/* Right Side: Hero Image */}
          <div className="hero-image-reveal flex justify-center lg:justify-start order-last lg:order-none">
            <div className="relative w-full max-w-[240px] md:max-w-[320px] lg:max-w-[380px] aspect-[4/5] rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://i.ibb.co/BVpQTc01/Sw8n-NTKe-400x400.jpg" 
                alt="H. Tovihoto Ayemi"
                className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute top-6 right-6 w-12 h-12 border-2 border-white/40 rotate-45 flex items-center justify-center backdrop-blur-md">
                <div className="w-8 h-8 border border-white/60 rotate-0" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* BACKGROUND LAYER 2: CTA SECTION */}
      <div className="cta-wrapper absolute z-40 flex flex-col items-center justify-center text-center w-full px-6 gsap-reveal pointer-events-auto will-change-transform">
        <h2 className="text-4xl md:text-7xl lg:text-[6rem] font-display font-black mb-4 md:mb-6 tracking-tighter text-track-premium uppercase [word-spacing:0.2em]">
          {ctaHeading}
        </h2>
        <p className="text-zinc-500 text-base md:text-xl mb-8 md:mb-12 max-w-xl mx-auto font-medium leading-relaxed">
          {ctaDescription}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          <a href="#contact" className="btn-modern-light flex items-center justify-center gap-3 px-6 py-3 md:px-10 md:py-4 rounded-xl md:rounded-2xl group focus:outline-none focus:ring-2 focus:ring-amber-500">
            <span className="text-base md:text-lg font-bold tracking-tight">Connect with MLA</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#timeline" className="btn-premium-outline flex items-center justify-center gap-3 px-6 py-3 md:px-10 md:py-4 rounded-xl md:rounded-2xl group focus:outline-none focus:ring-2 focus:ring-zinc-300">
            <span className="text-base md:text-lg font-bold tracking-tight">View Journey</span>
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* FOREGROUND LAYER: The Physical Premium Card */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none" style={{ perspective: "1500px" }}>
        <div
          ref={mainCardRef}
          className="main-card premium-depth-card relative overflow-hidden gsap-reveal flex items-center justify-center pointer-events-auto w-[92vw] md:w-[85vw] h-[92vh] md:h-[85vh] rounded-[32px] md:rounded-[40px]"
        >
          <div className="card-sheen" aria-hidden="true" />

          <div className="relative w-full h-full max-w-7xl mx-auto px-4 lg:px-12 flex flex-col justify-center gap-2 lg:gap-8 lg:grid lg:grid-cols-3 items-center z-10 py-4 lg:py-0">
            
            {/* 1. BRAND NAME */}
            <div className="card-right-text gsap-reveal order-1 lg:order-3 flex justify-center lg:justify-end z-20 w-full lg:translate-x-10">
              <h2 className="text-3xl md:text-5xl lg:text-8xl font-black uppercase tracking-tighter text-track-premium text-center lg:text-right leading-[0.8]">
                {brandName}
              </h2>
            </div>

            {/* 2. MOCKUP EXHIBIT */}
            <div className="mockup-scroll-wrapper order-2 lg:order-2 relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[650px] flex items-center justify-center z-10" style={{ perspective: "1000px" }}>
              
              <div className="relative w-full h-full flex items-center justify-center transform scale-[0.6] sm:scale-[0.8] md:scale-100 lg:scale-[1.1]">
                
                <div
                  ref={mockupRef}
                  className="relative w-[260px] h-[460px] md:w-[280px] md:h-[500px] rounded-[2.5rem] hardware-bezel flex flex-col will-change-transform transform-style-3d overflow-hidden"
                >
                  <div className="absolute inset-[6px] bg-[#fffdfb] rounded-[2rem] overflow-hidden shadow-[inset_0_0_10px_rgba(0,0,0,0.05)] text-zinc-900 z-10">
                    <div className="absolute inset-0 screen-glare z-40 pointer-events-none" aria-hidden="true" />

                    <div className="absolute inset-0 z-0">
                      <img 
                        src="https://i.ibb.co/YBVq5J8s/94296421-1771087259-su.jpg" 
                        alt="H. Tovihoto Ayemi"
                        className="w-full h-full object-cover grayscale-[0.2] contrast-[1.1]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>

                      <div className="relative w-full h-full pt-10 px-6 pb-8 flex flex-col">
                        <div className="phone-widget flex justify-between items-center mb-6">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-white/70 uppercase tracking-widest font-black mb-1">MLA Profile</span>
                            <span className="text-xl font-black tracking-tight text-white drop-shadow-md">Verified</span>
                          </div>
                          <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center font-black text-sm shadow-lg border-2 border-white/20">TA</div>
                        </div>

                      <div className="phone-widget relative w-24 h-24 md:w-32 md:h-32 mx-auto flex items-center justify-center mb-auto mt-4">
                        <div className="text-center z-10 flex flex-col items-center">
                          <span className="counter-val text-2xl md:text-3xl font-black tracking-tighter text-white leading-none">0</span>
                          <span className="text-[8px] text-white/50 uppercase tracking-[0.2em] font-black mt-2 leading-none">{metricLabel}</span>
                        </div>
                      </div>
                      
                      <div className="phone-widget bg-white/10 backdrop-blur-md rounded-2xl p-3 md:p-4 border border-white/20 shadow-xl mt-6">
                        <div className="flex items-center gap-2 mb-1.5 md:mb-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                          <span className="text-[9px] font-black text-white uppercase tracking-widest leading-none">Status: Active</span>
                        </div>
                        <p className="text-white/90 text-[10px] font-medium leading-relaxed">
                          Currently serving his 3rd term as MLA representing Dimapur-I Constituency.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* 3. INTRO TEXT */}
            <div className="card-left-text gsap-reveal order-3 lg:order-1 flex flex-col justify-center text-center lg:text-left z-20 w-full lg:max-w-none px-4 lg:px-0">
              <h3 className="text-zinc-900 text-base md:text-xl lg:text-2xl font-black mb-2 lg:mb-4 tracking-tighter uppercase leading-tight">
                {cardHeading}
              </h3>
              <p className="text-zinc-500 text-[9px] md:text-xs lg:text-sm font-medium leading-relaxed mx-auto lg:mx-0 max-w-[280px] md:max-w-xs lg:max-w-none">
                {cardDescription}
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}