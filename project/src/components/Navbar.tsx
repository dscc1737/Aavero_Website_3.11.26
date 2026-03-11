import React, { useState } from 'react';
import { Menu } from 'lucide-react';

interface NavbarProps {
  onTeamClick: () => void;
  onHomeClick: () => void;
  onNewsClick: () => void;
  onAboutClick: () => void;
  onPortfolioClick: () => void;
  onStrategyClick: () => void;
  onInvestorLoginClick: () => void;
  onForOwnersClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onTeamClick, 
  onHomeClick, 
  onNewsClick, 
  onAboutClick,
  onPortfolioClick,
  onStrategyClick,
  onInvestorLoginClick,
  onForOwnersClick
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleHomeClick = () => {
    onHomeClick();
  };

  const handleTeamClick = () => {
    onTeamClick();
  };

  const handleNewsClick = () => {
    onNewsClick();
  };

  const handleAboutClick = () => {
    onAboutClick();
  };

  const handlePortfolioClick = () => {
    onPortfolioClick();
  };

  const handleStrategyClick = () => {
    onStrategyClick();
  };

  return (
    <nav className="fixed w-full z-50 bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24">
          <div className="flex items-center space-x-8">
            <button 
              onClick={handleHomeClick}
              className="flex items-center"
            >
              <img
                src="https://i.imgur.com/OgMnoM4.png"
                alt="Aavero Partners"
                className="h-12"
              />
            </button>
          </div>
          
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex space-x-8">
              <button 
                onClick={handleAboutClick}
                className="font-medium text-gray-800 hover:text-[#142240]"
              >
                About
              </button>
              <button 
                onClick={handleStrategyClick}
                className="font-medium text-gray-800 hover:text-[#142240]"
              >
                Strategy
              </button>
              <button 
                onClick={handlePortfolioClick}
                className="font-medium text-gray-800 hover:text-[#142240]"
              >
                Portfolio
              </button>
              <button 
                onClick={handleTeamClick}
                className="font-medium text-gray-800 hover:text-[#142240]"
              >
                Team
              </button>
              <button 
                onClick={handleNewsClick}
                className="font-medium text-gray-800 hover:text-[#142240]"
              >
                Reports & News
              </button>
              <button 
                onClick={onForOwnersClick}
                className="font-medium text-gray-800 hover:text-[#142240]"
              >
                For Owners
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={onInvestorLoginClick}
                className="border border-[#142240] text-[#142240] px-5 py-2 hover:bg-[#142240] hover:text-white transition-colors"
              >
                Investor Login
              </button>
              <a 
                href="mailto:info@aaveropartners.com"
                className="bg-[#142240] text-white px-5 py-2 hover:bg-[#142240]/90 transition-colors"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="w-8 h-8 flex flex-col justify-center items-center text-gray-800"
            >
              <span className={`block w-6 h-0.5 bg-current transform transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-0.5' : '-translate-y-1'
              }`}></span>
              <span className={`block w-6 h-0.5 bg-current transform transition-all duration-300 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}></span>
              <span className={`block w-6 h-0.5 bg-current transform transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1'
              }`}></span>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden absolute w-full bg-white shadow-lg">
          <div className="px-4 pt-2 pb-3 space-y-1">
            <button 
              onClick={() => {
                handleAboutClick();
                setIsOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-800 hover:text-[#142240] font-medium"
            >
              About
            </button>
            <button 
              onClick={() => {
                handleStrategyClick();
                setIsOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-800 hover:text-[#142240] font-medium"
            >
              Strategy
            </button>
            <button 
              onClick={() => {
                handlePortfolioClick();
                setIsOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-800 hover:text-[#142240] font-medium"
            >
              Portfolio
            </button>
            <button 
              onClick={() => {
                handleTeamClick();
                setIsOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-800 hover:text-[#142240] font-medium"
            >
              Team
            </button>
            <button 
              onClick={() => {
                handleNewsClick();
                setIsOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-800 hover:text-[#142240] font-medium"
            >
              Reports & News
            </button>
            <button 
              onClick={() => {
                onForOwnersClick();
                setIsOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-800 hover:text-[#142240] font-medium"
            >
              For Owners
            </button>
            <div className="pt-4 space-y-2">
              <button 
                onClick={() => {
                  onInvestorLoginClick();
                  setIsOpen(false);
                }}
                className="w-full text-center border border-[#142240] text-[#142240] px-5 py-2"
              >
                Investor Login
              </button>
              <a 
                href="mailto:info@aaveropartners.com"
                className="block w-full text-center bg-[#142240] text-white px-5 py-2"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;