import React, { useState, useEffect } from 'react';

const TulipGarden = () => {
  const [animatedTulips, setAnimatedTulips] = useState([]);

  const tulipImages = [
    'https://images.unsplash.com/photo-1615045071321-80ff5297b04e',
    'https://images.unsplash.com/photo-1615121622254-641e0ccaefd8',
    'https://images.unsplash.com/photo-1615121622323-ae72e212c0c9',
    'https://images.unsplash.com/photo-1587316830148-c9b01df2da38',
    'https://images.pexels.com/photos/8281437/pexels-photo-8281437.jpeg',
    'https://images.pexels.com/photos/1556713/pexels-photo-1556713.jpeg',
    'https://images.unsplash.com/photo-1729895495138-0304f922f76a',
    'https://images.pexels.com/photos/69776/tulips-bed-colorful-color-69776.jpeg'
  ];

  useEffect(() => {
    // Create animated tulips with random positions and delays
    const tulips = tulipImages.map((image, index) => ({
      id: index,
      image: image,
      x: Math.random() * 80 + 10, // Random x position (10-90%)
      y: Math.random() * 60 + 20, // Random y position (20-80%)
      delay: Math.random() * 3000, // Random animation delay
      scale: Math.random() * 0.5 + 0.5, // Random scale (0.5-1.0)
      rotation: Math.random() * 20 - 10, // Random rotation (-10 to 10 degrees)
      animationDuration: Math.random() * 2 + 3 // Random animation duration (3-5s)
    }));
    
    setAnimatedTulips(tulips);
  }, []);

  const TulipItem = ({ tulip }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, tulip.delay);

      return () => clearTimeout(timer);
    }, [tulip.delay]);

    return (
      <div
        className={`absolute transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        }`}
        style={{
          left: `${tulip.x}%`,
          top: `${tulip.y}%`,
          transform: `translate(-50%, -50%) rotate(${tulip.rotation}deg) scale(${tulip.scale})`,
          animationDelay: `${tulip.delay}ms`
        }}
      >
        <div 
          className="tulip-container animate-float"
          style={{
            animationDuration: `${tulip.animationDuration}s`
          }}
        >
          <img
            src={tulip.image}
            alt="Tulipán amarillo"
            className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 border-4 border-white/50"
            style={{
              filter: 'brightness(1.1) saturate(1.2)',
              backdropFilter: 'blur(1px)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-200/20 to-transparent rounded-full pointer-events-none"></div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative w-full h-96 md:h-[500px]">
      {animatedTulips.map((tulip) => (
        <TulipItem key={tulip.id} tulip={tulip} />
      ))}
      
      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-10px) rotate(1deg); }
          50% { transform: translateY(-5px) rotate(-1deg); }
          75% { transform: translateY(-15px) rotate(0.5deg); }
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .tulip-container:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default TulipGarden;