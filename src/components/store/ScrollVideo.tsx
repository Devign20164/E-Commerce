import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

interface ScrollVideoProps {
  src?: string;
}

const ScrollVideo = ({ src = "https://videos.pexels.com/video-files/5360/5360-uhd_2560_1440_25fps.mp4" }: ScrollVideoProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleLoadedData = () => {
    setLoading(false);
  };

  const handleError = () => {
    setLoading(false);
    setError(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !videoRef.current) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate start and end points of the scroll interaction
      // We want the interaction to start when the container hits the top
      // and end when the bottom of the container hits the bottom of the viewport
      const startY = 0; // relative to container top hitting viewport top
      const endY = container.offsetHeight - viewportHeight;

      // Current scroll position relative to the container's top
      // rect.top is positive when below viewport top, negative when scrolled past
      const relativeScroll = -rect.top;

      let scrollProgress = Math.max(0, Math.min(1, relativeScroll / endY));
      
      if (videoRef.current.duration) {
        // Use requestAnimationFrame for smoother playback if needed, 
        // but direct assignment is often responsive enough for scroll-linked
        // checking isFinite to avoid NaN errors
        if (Number.isFinite(videoRef.current.duration)) {
             videoRef.current.currentTime = videoRef.current.duration * scrollProgress;
        }
      }
      
      setProgress(scrollProgress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        <video
          ref={videoRef}
          src={src}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}
          muted
          playsInline
          preload="auto"
          onLoadedData={handleLoadedData}
          onError={handleError}
        />
        
        {/* Loading State */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black z-20">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-white/60 text-sm tracking-widest uppercase">Loading Experience...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black z-20">
             <div className="text-center p-8">
               <h3 className="text-2xl font-serif text-white mb-4">Experience Offline</h3>
               <p className="text-white/60">The video could not be loaded.</p>
             </div>
          </div>
        )}
        
        {/* Overlay Content */}
        <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-white z-10 p-4 text-center">
           <div 
             className="transition-opacity duration-500"
             style={{ opacity: Math.max(0, 1 - progress * 4) }}
           >
              <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-wide drop-shadow-lg">
                SCENTIMENTALS
              </h1>
              <p className="text-xl md:text-2xl font-light tracking-widest uppercase mb-12 drop-shadow-md">
                Essence of Luxury
              </p>
              <div className="animate-bounce">
                <ArrowDown className="w-8 h-8 opacity-70" />
              </div>
           </div>
           
           {/* Text appearing mid-scroll */}
           <div 
              className="absolute transition-opacity duration-500 transform translate-y-12"
              style={{ opacity: Math.max(0, Math.min(1, (progress - 0.3) * 4)) }}
           >
              <h2 className="text-4xl md:text-6xl font-serif mb-4 drop-shadow-lg text-gradient-gold">
                Unveil Your Scent
              </h2>
           </div>

           {/* Text appearing end-scroll */}
           <div 
              className="absolute transition-opacity duration-500 transform translate-y-24"
              style={{ opacity: Math.max(0, (progress - 0.7) * 4) }}
           >
            <Button size="lg" className="bg-gradient-gold text-primary-foreground text-lg px-8 py-6 rounded-full">
              Explore Collection
            </Button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollVideo;
