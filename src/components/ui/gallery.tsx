"use client";

import React, { Ref, forwardRef, useState, useEffect } from "react";
import { motion, useMotionValue, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "./button";

type Direction = "left" | "right";

// Utility for Vite instead of next/image
interface CustomImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fill?: boolean;
}

const CustomImage = forwardRef<HTMLImageElement, CustomImageProps>(({ fill, className, ...props }, ref) => {
  return (
    <img
      ref={ref}
      className={cn(fill ? "absolute inset-0 w-full h-full" : "", className)}
      {...props}
      referrerPolicy="no-referrer"
    />
  );
});
CustomImage.displayName = "CustomImage";

const MotionImage = motion(CustomImage);

export const PhotoGallery = ({
  animationDelay = 0.5,
}: {
  animationDelay?: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(2); // Start with center photo in mobile
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    // First make the container visible with a fade-in
    const visibilityTimer = setTimeout(() => {
      setIsVisible(true);
    }, animationDelay * 1000);

    // Then start the photo animations
    const animationTimer = setTimeout(
      () => {
        setIsLoaded(true);
      },
      (animationDelay + 0.4) * 1000
    );

    return () => {
      window.removeEventListener("resize", checkMobile);
      clearTimeout(visibilityTimer);
      clearTimeout(animationTimer);
    };
  }, [animationDelay]);

  // Photo positions and data
  const photos = [
    {
      id: 1,
      order: 0,
      x: "-320px",
      y: "15px",
      zIndex: 50,
      direction: "left" as Direction,
      src: "https://i.ibb.co/8gT7qG7Q/Whats-App-Image-2026-04-19-at-1-02-41-PM-1.jpg",
      title: "Assembly Presence"
    },
    {
      id: 2,
      order: 1,
      x: "-160px",
      y: "32px",
      zIndex: 40,
      direction: "left" as Direction,
      src: "https://i.ibb.co/yFKjvmfD/Whats-App-Image-2026-04-19-at-1-02-44-PM.jpg",
      title: "Public Address"
    },
    {
      id: 3,
      order: 2,
      x: "0px",
      y: "8px",
      zIndex: 30,
      direction: "right" as Direction,
      src: "https://i.ibb.co/kVGHfCFG/Whats-App-Image-2026-04-19-at-1-02-47-PM.jpg",
      title: "Community Growth"
    },
    {
      id: 4,
      order: 3,
      x: "160px",
      y: "22px",
      zIndex: 20,
      direction: "right" as Direction,
      src: "https://i.ibb.co/RkK097WZ/Whats-App-Image-2026-04-19-at-1-02-46-PM.jpg",
      title: "Leadership Forum"
    },
    {
      id: 5,
      order: 4,
      x: "320px",
      y: "44px",
      zIndex: 10,
      direction: "left" as Direction,
      src: "https://i.ibb.co/whN4yKRD/Whats-App-Image-2026-04-19-at-1-02-45-PM.jpg",
      title: "Constituency Work"
    },
  ];

  const handleNext = () => {
    setActivePhotoIdx((prev) => (prev + 1) % photos.length);
  };

  const handlePrev = () => {
    setActivePhotoIdx((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const photoVariants = {
    hidden: () => ({ x: 0, y: 0, rotate: 0, scale: 1, opacity: 0 }),
    visible: (custom: { x: any; y: any; order: number }) => ({
      x: custom.x,
      y: custom.y,
      rotate: 0,
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 12,
        mass: 1,
        delay: custom.order * 0.15,
      },
    }),
  };

  return (
    <section id="gallery" className="relative py-32 bg-white" style={{ overflow: "clip" }}>
      {/* Background Decor */}
      <div className="absolute top-10 -left-6 text-[15rem] font-black text-zinc-50 opacity-[0.35] select-none pointer-events-none leading-none">
        05
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-black text-xs uppercase tracking-[0.5em] mb-4 block">
            05 / Visual Narrative
          </span>
          <h3 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tighter uppercase leading-none mb-6">
            Visual <span className="text-track-premium">Stories</span>
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-500 text-lg font-medium leading-normal italic">
            "Leadership is seen in the quiet moments of connection and the bold milestones of progress."
          </p>
        </div>

        {/* Floating Gallery Layer */}
        <div className="relative mb-8 h-[450px] md:h-[500px] w-full flex items-center justify-center overflow-hidden">
          {/* Horizontal Grid Pattern - From Original */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 -z-10 h-[300px] w-full bg-transparent bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] hidden md:block"></div>

          <motion.div
            className="relative w-full max-w-7xl flex justify-center h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: isVisible ? 1 : 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* Desktop View: Scattered Spread */}
            {!isMobile && (
              <motion.div
                className="relative flex w-full justify-center items-center"
                variants={containerVariants}
                initial="hidden"
                animate={isLoaded ? "visible" : "hidden"}
              >
                {/* Wide anchor: photos spread ±320px from center, so need 280+320*2 = ~920px wide */}
                <div className="relative h-[320px]" style={{ width: "920px", maxWidth: "100%" }}>
                  {[...photos].reverse().map((photo) => (
                    <motion.div
                      key={photo.id}
                      className="absolute cursor-pointer"
                      style={{ zIndex: photo.zIndex, left: "50%", top: "50%", marginLeft: "-140px", marginTop: "-140px" }}
                      whileHover={{ zIndex: 100, transition: { duration: 0 } }}
                      whileTap={{ zIndex: 100 }}
                      whileDrag={{ zIndex: 100 }}
                      variants={photoVariants}
                      custom={{ x: photo.x, y: photo.y, order: photo.order }}
                    >
                      <Photo
                        width={280}
                        height={280}
                        src={photo.src}
                        alt={photo.title}
                        direction={photo.direction}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Mobile View: Centered Carousel with Arrows */}
            {isMobile && (
              <div className="flex flex-col items-center justify-center w-full">
                <div className="relative w-full aspect-square max-w-[300px] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={photos[activePhotoIdx].id}
                      initial={{ opacity: 0, scale: 0.8, x: 50 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.8, x: -50 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      className="relative w-full h-full"
                    >
                      <Photo
                        width={300}
                        height={300}
                        src={photos[activePhotoIdx].src}
                        alt={photos[activePhotoIdx].title}
                        direction="right"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                
                {/* Navigation Arrows for Mobile */}
                <div className="flex gap-4 mt-12 items-center">
                  <Button variant="outline" size="icon" onClick={handlePrev} className="rounded-full w-12 h-12">
                    <ChevronLeft size={24} />
                  </Button>
                  <div className="flex gap-1.5">
                    {photos.map((_, i) => (
                      <div key={i} className={cn("w-1.5 h-1.5 rounded-full transition-all duration-300", i === activePhotoIdx ? "bg-amber-500 w-4" : "bg-zinc-200")} />
                    ))}
                  </div>
                  <Button variant="outline" size="icon" onClick={handleNext} className="rounded-full w-12 h-12">
                    <ChevronRight size={24} />
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        <div className="flex w-full justify-center mt-12 md:mt-24">
          <Button variant="default" size="lg" className="shiny-shimmer">
            Examine Record Archive
          </Button>
        </div>
      </div>
    </section>
  );
};

function getRandomNumberInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export const Photo = ({
  src,
  alt,
  className,
  direction,
  width,
  height,
}: {
  src: string;
  alt: string;
  className?: string;
  direction?: Direction;
  width: number;
  height: number;
}) => {
  const [rotation, setRotation] = useState<number>(0);
  const x = useMotionValue(width / 2);
  const y = useMotionValue(height / 2);

  useEffect(() => {
    const randomRotation =
      getRandomNumberInRange(1, 4) * (direction === "left" ? -1 : 1);
    setRotation(randomRotation);
  }, [direction]);

  function handleMouse(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  }

  const resetMouse = () => {
    x.set(width / 2);
    y.set(height / 2);
  };

  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.08}
      whileTap={{ scale: 1.15, zIndex: 100 }}
      whileHover={{
        scale: 1.05,
        rotateZ: 2 * (direction === "left" ? -1 : 1),
        zIndex: 100,
      }}
      whileDrag={{
        scale: 1.1,
        zIndex: 100,
      }}
      initial={{ rotate: 0 }}
      animate={{ rotate: rotation }}
      style={{
        width,
        height,
        perspective: 1000,
        zIndex: 1,
        WebkitTouchCallout: "none",
        WebkitUserSelect: "none",
        userSelect: "none",
        touchAction: "none",
      }}
      className={cn(
        className,
        "relative mx-auto shrink-0 cursor-grab active:cursor-grabbing group p-2 bg-white shadow-xl rounded-[2rem] border border-zinc-100"
      )}
      onMouseMove={handleMouse}
      onMouseLeave={resetMouse}
      draggable={false}
      tabIndex={0}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-zinc-50 border border-zinc-100 shadow-inner">
        {/* Diamond Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none diamond-pattern z-10" />
        
        <MotionImage
          className="rounded-[1.5rem] object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
          fill
          src={src}
          alt={alt}
          draggable={false}
        />
        
        {/* Subtle Edge Shimmer */}
        <div className="absolute inset-0 border-[3px] border-white/20 rounded-[1.5rem] pointer-events-none z-20" />
      </div>
    </motion.div>
  );
};