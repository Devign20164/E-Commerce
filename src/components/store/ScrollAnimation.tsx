import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

const ScrollAnimation = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative h-screen overflow-hidden bg-black">
      {/* Background Image - Parallax Scale Effect */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{ 
          transform: `scale(${1 + offset * 0.0005}) translateY(${offset * 0.2}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      >
        <img 
          src="https://images.pexels.com/photos/965990/pexels-photo-965990.jpeg?auto=compress&cs=tinysrgb&w=2000" 
          alt="Luxury Perfume" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 animate-fade-in">
        <div style={{ transform: `translateY(${offset * -0.2}px)` }}>
          <h1 className="text-5xl md:text-8xl font-serif font-bold mb-6 tracking-wide drop-shadow-2xl text-gradient-gold">
            AROMA
          </h1>
          <p className="text-xl md:text-2xl font-light tracking-[0.3em] uppercase mb-12 text-white/90">
            Timeless Elegance
          </p>
          
          <div className="flex flex-col items-center gap-8">
            <Button size="lg" className="bg-white text-black hover:bg-white/90 text-lg px-8 py-6 rounded-full shadow-lg transition-transform hover:scale-105">
              Shop Collection
            </Button>
            
            <div className="animate-bounce delay-1000 mt-12">
               <ArrowDown className="w-6 h-6 text-white/50" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollAnimation;
