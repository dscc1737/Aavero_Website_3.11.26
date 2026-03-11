import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface HeroProps {
  onPortfolioClick: () => void;
  onStrategyClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onPortfolioClick, onStrategyClick }) => {
  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://i.imgur.com/j1LatT3.jpg')`
            }}
          />
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-aavero/60 via-aavero/40 to-black/30 z-10" />
      </div>
      
      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex flex-col justify-center h-full pb-32 pt-32 md:pt-0">
          <div className="animate-fade-in-up">
            <span className="text-blue-200 text-lg font-medium tracking-wider uppercase">
            </span>
            <h1 className="mt-4 text-3xl md:text-5xl lg:text-7xl font-bold text-white max-w-4xl leading-tight">
              Transforming Vision Into{' '}
              <span className="revolving-text">
                <span className="revolving-words">
                  <span className="revolving-word">Lasting Value</span>
                  <span className="revolving-word">Scaled Platforms</span>
                  <span className="revolving-word">Demand Driven Solutions</span>
                  <span className="revolving-word">Repeatable Execution</span>
                  <span className="revolving-word">Lasting Value</span>
                </span>
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-2xl text-white italic font-semibold max-w-2xl">
              We partner with exceptional management teams to drive innovation and create 
              sustainable growth.
            </p>
            <div className="mt-8 flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-4">
              <button 
                onClick={onPortfolioClick}
                className="group bg-white/90 backdrop-blur-sm text-aavero px-6 py-3 text-sm md:px-8 md:py-4 md:text-base hover:bg-white transition-colors flex items-center justify-center sm:justify-start"
              >
                Explore Our Portfolio
                <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 transform group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={onStrategyClick}
                className="group border-2 border-white/80 text-white px-6 py-3 text-sm md:px-8 md:py-4 md:text-base hover:bg-white/10 transition-colors flex items-center justify-center sm:justify-start backdrop-blur-sm"
              >
                Investment Strategy
                <ChevronDown className="ml-2 h-4 w-4 md:h-5 md:w-5 transform group-hover:translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
          <div className="grid grid-cols-3 gap-2 md:gap-4">
            <Highlight number="$500M+" label="EV Underwritten Across Previous Roles" />
            <Highlight number="10+" label="Years of M&A Experience" />
            <Highlight number="100%" label="Principal-Led Transactions" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Highlight = ({ number, label }: { number: string; label: string }) => (
  <div className="text-center">
    <div className="text-lg sm:text-2xl md:text-3xl font-bold text-white">{number}</div>
    <div className="mt-1 text-xs sm:text-sm text-blue-200">{label}</div>
  </div>
);

export default Hero;