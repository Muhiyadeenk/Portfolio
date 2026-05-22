import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ParallaxTransition({ title, images }) {
  const parallaxRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const triggerElement = parallaxRef.current;
    
    if (triggerElement) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

      // Layer 1: Background - Moves very slow
      tl.to(triggerElement.querySelector('[data-layer="1"]'), { yPercent: 30, ease: "none" }, 0);
      
      // Layer 2: Midground - Moves medium
      tl.to(triggerElement.querySelector('[data-layer="2"]'), { yPercent: 15, ease: "none" }, 0);
      
      // Layer 3: Title - Moves fast
      tl.to(triggerElement.querySelector('[data-layer="3"]'), { yPercent: -20, ease: "none" }, 0);
      
      // Layer 4: Foreground - Moves very fast, creating depth
      tl.to(triggerElement.querySelector('[data-layer="4"]'), { yPercent: -40, ease: "none" }, 0);
    }

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if(st.trigger === triggerElement) st.kill();
      });
    };
  }, []);

  return (
    <div ref={parallaxRef} className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden bg-background">
      {/* Top and Bottom Fades to blend with sections */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent z-30 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-30 pointer-events-none"></div>

      <div className="absolute inset-0 w-full h-full">
        {/* Layer 1: Deep Background */}
        <div data-layer="1" className="absolute top-[-30%] left-0 w-full h-[160%]">
          <img src={images[0]} alt="parallax bg" className="w-full h-full object-cover" />
        </div>
        
        {/* Layer 2: Midground */}
        <div data-layer="2" className="absolute top-[-15%] left-0 w-full h-[130%]">
          <img src={images[1]} alt="parallax mid" className="w-full h-full object-cover" />
        </div>

        {/* Layer 3: Typography */}
        <div data-layer="3" className="absolute inset-0 flex items-center justify-center z-10">
          <h2 className="text-[15vw] font-display font-black text-[#e8e4d9] uppercase tracking-tighter text-center leading-none">
            {title}
          </h2>
        </div>

        {/* Layer 4: Foreground Overlay */}
        <div data-layer="4" className="absolute top-0 left-0 w-full h-[120%] z-20">
          <img src={images[2]} alt="parallax fg" className="w-full h-full object-cover pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
