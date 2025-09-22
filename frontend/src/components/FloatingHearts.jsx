import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Create floating hearts
    const createHeart = () => {
      const heart = {
        id: Math.random(),
        x: Math.random() * 100,
        y: 100,
        size: Math.random() * 20 + 15,
        opacity: Math.random() * 0.5 + 0.3,
        speed: Math.random() * 2 + 1,
        color: ['text-red-400', 'text-pink-400', 'text-rose-400', 'text-amber-400'][Math.floor(Math.random() * 4)]
      };
      
      setHearts(prev => [...prev, heart]);
      
      // Remove heart after animation
      setTimeout(() => {
        setHearts(prev => prev.filter(h => h.id !== heart.id));
      }, 8000);
    };

    // Create hearts periodically
    const interval = setInterval(createHeart, 2000);
    
    // Create initial hearts
    for (let i = 0; i < 5; i++) {
      setTimeout(createHeart, i * 1000);
    }

    return () => clearInterval(interval);
  }, []);

  // Animate hearts upward
  useEffect(() => {
    const animateHearts = () => {
      setHearts(prev => 
        prev.map(heart => ({
          ...heart,
          y: heart.y - heart.speed,
          opacity: heart.y > 20 ? heart.opacity : heart.opacity - 0.01
        }))
      );
    };

    const animation = setInterval(animateHearts, 50);
    return () => clearInterval(animation);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {hearts.map(heart => (
        <Heart
          key={heart.id}
          className={`absolute ${heart.color} animate-pulse`}
          size={heart.size}
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
            opacity: heart.opacity,
            filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.3))'
          }}
        />
      ))}
    </div>
  );
};

export default FloatingHearts;