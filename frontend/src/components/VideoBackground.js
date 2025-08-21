import React from 'react';

const VideoBackground = () => {
  return (
    <>
      {/* Multiple Video Sources for Better Compatibility */}
      <video
        className="video-background"
        autoPlay
        muted
        loop
        playsInline
        poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23065f46'/%3E%3Cstop offset='100%25' style='stop-color:%2310b981'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23a)'/%3E%3C/svg%3E"
      >
        {/* Nature/Forest Videos */}
        <source src="https://player.vimeo.com/external/291648067.hd.mp4?s=94998971682c6a3267e4cbd19d16a7b6c720f345&profile_id=175" type="video/mp4" />
        <source src="https://player.vimeo.com/external/370467553.hd.mp4?s=15f1aa2d4f2dd98d5a6bb0c7b1c8c7b1c8c7b1c8&profile_id=175" type="video/mp4" />
        <source src="https://assets.mixkit.co/videos/preview/mixkit-green-forest-with-sunlight-4129-large.mp4" type="video/mp4" />
      </video>
      
      {/* Enhanced Animated Background Fallback */}
      <div 
        className="video-background"
        style={{
          background: `
            radial-gradient(circle at 25% 25%, rgba(16, 185, 129, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(52, 211, 153, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(6, 95, 70, 0.5) 0%, transparent 70%),
            linear-gradient(135deg, #0a4d3a 0%, #065f46 25%, #047857 50%, #059669 75%, #10b981 100%)
          `,
          backgroundSize: '200% 200%, 150% 150%, 300% 300%, 100% 100%',
          animation: 'gradientShift 12s ease infinite'
        }}
      />
      
      {/* Dynamic Overlay with Better Colors */}
      <div 
        className="video-overlay"
        style={{
          background: `
            linear-gradient(135deg, 
              rgba(6, 95, 70, 0.7) 0%, 
              rgba(5, 150, 105, 0.5) 25%,
              rgba(16, 185, 129, 0.3) 50%,
              rgba(52, 211, 153, 0.4) 75%,
              rgba(6, 95, 70, 0.6) 100%
            )
          `
        }}
      />
    </>
  );
};

export default VideoBackground;