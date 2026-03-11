import React from 'react';

interface FooterProps {
  onCookieNoticeClick: () => void;
  onPrivacyPolicyClick: () => void;
  onTermsOfUseClick: () => void;
  onDisclaimerClick: () => void;
  onLegalNoticeClick: () => void;
  onIntermediariesClick: () => void;
  onMediaRelationsClick: () => void;
  onRegulatoryInformationClick: () => void;
  onDoNotSellClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ 
  onCookieNoticeClick, 
  onPrivacyPolicyClick,
  onTermsOfUseClick,
  onDisclaimerClick,
  onLegalNoticeClick,
  onIntermediariesClick,
  onMediaRelationsClick,
  onRegulatoryInformationClick,
  onDoNotSellClick
}) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative text-gray-400">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://i.imgur.com/Crk9p2w.jpg')"
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 text-white mb-4">
              <img
                src="https://i.imgur.com/OgMnoM4.png"
                alt="Aavero Partners"
                className="h-12 brightness-0 invert"
              />
            </div>
            <p className="text-sm">
              1200 Brickell Ave. Suite 800<br />
              Miami, FL 33131
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={onMediaRelationsClick}
                  className="hover:text-white transition-colors"
                >
                  Media Relations
                </button>
              </li>
              <li>
                <button 
                  onClick={onRegulatoryInformationClick}
                  className="hover:text-white transition-colors"
                >
                  Regulatory Information
                </button>
              </li>
              <li>
                <button 
                  onClick={onIntermediariesClick}
                  className="hover:text-white transition-colors"
                >
                  Intermediaries
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={onPrivacyPolicyClick}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button 
                  onClick={onTermsOfUseClick}
                  className="hover:text-white transition-colors"
                >
                  Terms of Use
                </button>
              </li>
              <li>
                <button 
                  onClick={onDisclaimerClick}
                  className="hover:text-white transition-colors"
                >
                  Disclaimer
                </button>
              </li>
              <li>
                <button 
                  onClick={onLegalNoticeClick}
                  className="hover:text-white transition-colors"
                >
                  Modern Slavery Statement
                </button>
              </li>
              <li>
                <button 
                  onClick={onCookieNoticeClick}
                  className="hover:text-white transition-colors"
                >
                  Cookie Notice
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a href="tel:+18153140302" className="hover:text-white transition-colors">
                  (815) 314-0302
                </a>
              </li>
              <li>
                <a href="mailto:info@aaveropartners.com" className="hover:text-white transition-colors">
                  info@aaveropartners.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm">
              &copy;{currentYear} Aavero Partners. All Rights Reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <button 
                onClick={onDoNotSellClick}
                className="hover:text-white transition-colors"
              >
                Do Not Sell My Information
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;