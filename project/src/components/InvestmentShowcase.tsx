import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Investment {
  id: number;
  name: string;
  image: string;
  description: string;
  industry: string;
}

const investments: Investment[] = [
  {
    id: 1,
    name: "TechFlow Solutions",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80",
    description: "Enterprise software solutions for supply chain optimization",
    industry: "Technology"
  },
  {
    id: 2,
    name: "MedTech Innovations",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80",
    description: "Advanced medical device manufacturing and R&D",
    industry: "Healthcare"
  },
  {
    id: 3,
    name: "Industrial Dynamics",
    image: "https://images.unsplash.com/photo-1565976469782-88dd9489c433?auto=format&fit=crop&q=80",
    description: "Precision manufacturing for aerospace components",
    industry: "Manufacturing"
  },
  {
    id: 4,
    name: "HealthCore Systems",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80",
    description: "Healthcare data analytics and management",
    industry: "Healthcare"
  }
];

const InvestmentShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const getCircularPosition = (index: number, total: number, radius: number = 200) => {
    const angle = ((2 * Math.PI) / total) * index - Math.PI / 2;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  };

  const getItemStyle = (index: number) => {
    const position = getCircularPosition(
      (index - currentIndex + investments.length) % investments.length,
      investments.length
    );

    const isActive = index === currentIndex;
    const scale = isActive ? 1 : 0.6;
    const zIndex = isActive ? 10 : 0;
    const opacity = isActive ? 0 : 0.8;

    return {
      transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
      zIndex,
      opacity,
    };
  };

  const nextSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex((prev) => (prev + 1) % investments.length);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex((prev) => (prev - 1 + investments.length) % investments.length);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  const goToSlide = (index: number) => {
    if (!isTransitioning && index !== currentIndex) {
      setIsTransitioning(true);
      setCurrentIndex(index);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative h-[700px]">
          {/* Main Image */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[400px] z-20">
            <div className="relative w-full h-full overflow-hidden rounded-lg shadow-2xl">
              <img
                src={investments[currentIndex].image}
                alt={investments[currentIndex].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{investments[currentIndex].name}</h3>
                  <span className="inline-block px-3 py-1 bg-blue-900/80 rounded-full text-sm">
                    {investments[currentIndex].industry}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Circular Gallery */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-[500px] h-[500px]">
              {investments.map((investment, index) => (
                <div
                  key={investment.id}
                  onClick={() => goToSlide(index)}
                  className="absolute top-1/2 left-1/2 w-32 h-32 -ml-16 -mt-16 cursor-pointer"
                  style={{
                    ...getItemStyle(index),
                    transition: 'all 0.5s ease-in-out',
                  }}
                >
                  <div className="relative w-full h-full rounded-lg overflow-hidden shadow-lg">
                    <img
                      src={investment.image}
                      alt={investment.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-blue-900 p-4 rounded-full backdrop-blur-sm transition-all z-30 shadow-lg"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-blue-900 p-4 rounded-full backdrop-blur-sm transition-all z-30 shadow-lg"
          >
            <ChevronRight className="h-8 w-8" />
          </button>
        </div>

        {/* Current Investment Description */}
        <div className="text-center mt-12">
          <p className="text-gray-600 max-w-2xl mx-auto">
            {investments[currentIndex].description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InvestmentShowcase;