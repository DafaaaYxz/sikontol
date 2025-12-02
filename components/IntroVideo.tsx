import React, { useEffect, useState } from 'react';

interface IntroVideoProps {
  onComplete: () => void;
}

// CONFIGURATION:
// Replace this link with your 1:1 (square) photo.
// Example: "/assets/images/loading.jpg"
const IMAGE_SOURCE = "https://files.catbox.moe/0jzefg.jpg";

const IntroVideo: React.FC<IntroVideoProps> = ({ onComplete }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  
  useEffect(() => {
    // Safety timer: If image loading takes too long (> 5s), force proceed
    // This prevents the "Black Screen" issue if the image server is down or blocked
    const safetyTimer = setTimeout(() => {
        if (!isLoaded) {
            console.warn("Intro image load timed out, forcing progression.");
            setIsLoaded(true);
        }
    }, 5000);

    return () => clearTimeout(safetyTimer);
  }, [isLoaded]);

  useEffect(() => {
    // Only start the transition timer IF the image has finished loading (or forced loaded)
    if (isLoaded) {
      const timer = setTimeout(() => {
        onComplete();
      }, 3000);

      // Cleanup timer if component unmounts
      return () => clearTimeout(timer);
    }
  }, [onComplete, isLoaded]);

  const handleImageLoad = () => setIsLoaded(true);
  
  const handleImageError = () => {
      console.error("Failed to load intro image");
      setHasError(true);
      setIsLoaded(true); // Proceed anyway to avoid stuck screen
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center p-4">
      {/* Skip button included just in case user wants to bypass */}
      <div className="absolute top-6 right-6 z-50">
          <button 
            onClick={onComplete}
            className="text-wb-red text-xs border border-wb-red bg-black/50 backdrop-blur-md px-6 py-3 hover:bg-wb-red hover:text-black transition-colors uppercase font-mono tracking-widest cursor-pointer"
          >
            LEWATI
          </button>
      </div>
      
      {/* 
        Image Container
        Aspect Ratio 1:1 (square)
        Responsive width (max 500px on desktop, full width on mobile)
      */}
      <div className="relative w-full max-w-[500px] aspect-square border-2 border-wb-border glow-border flex items-center justify-center bg-wb-panel overflow-hidden">
        {/* The Image */}
        {!hasError ? (
            <img
            src={IMAGE_SOURCE}
            alt="Memuat Protokol"
            onLoad={handleImageLoad}
            onError={handleImageError}
            className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
            />
        ) : (
            <div className="flex flex-col items-center justify-center text-center p-6 animate-pulse">
                <div className="text-4xl mb-2">⚠️</div>
                <h2 className="text-wb-red font-bold tracking-widest uppercase mb-1">KEGAGALAN ASET</h2>
                <p className="text-neutral-500 text-[10px]">MELEWATI PROTOKOL VISUAL...</p>
            </div>
        )}
        
        {/* Loading Spinner (shown while downloading the image) */}
        {!isLoaded && !hasError && (
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 border-2 border-wb-red border-t-transparent rounded-full animate-spin"></div>
           </div>
        )}

        {/* Loading Bar Overlay - Only animates when loaded */}
        {isLoaded && (
          <div className="absolute bottom-0 left-0 h-1 bg-wb-red animate-[width_3s_linear_forwards]" style={{ width: '0%' }}></div>
        )}
        
        {/* Scanline overlay for aesthetic - Moved URL to style to be safe */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-10 mix-blend-overlay"
          style={{
            backgroundImage: `url('https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMzM0MzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMyZlcD12MV9pbnRlcm5hbF9naWZzX2dpZklkJmN0PWc/oEI9uBYSzLpBK/giphy.gif')`
          }}
        ></div>
      </div>

      <style>{`
        @keyframes width {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default IntroVideo;