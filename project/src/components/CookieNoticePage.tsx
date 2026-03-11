import React, { useState, useEffect } from 'react';
import { Shield, Cookie, Lock, Settings, X } from 'lucide-react';

const CookieNoticePage = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [popupType, setPopupType] = useState<'analytics' | 'preference' | null>(null);

  const handleManageClick = (type: 'analytics' | 'preference') => {
    setPopupType(type);
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    setPopupType(null);
  };

  // Auto-close popup after 6 seconds
  useEffect(() => {
    if (showPopup) {
      const timer = setTimeout(() => {
        setShowPopup(false);
        setPopupType(null);
      }, 6000);

      return () => clearTimeout(timer);
    }
  }, [showPopup]);

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-36">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Cookie Notice</h1>
          <p className="text-xl text-gray-600">
            Information about how we use cookies to improve your browsing experience
          </p>
        </div>

        {/* Main Content */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Cookie className="h-6 w-6 mr-2 text-[#142240]" />
              What Are Cookies?
            </h2>
            <p className="text-gray-600 mb-4">
              Cookies are small text files that are placed on your computer or mobile device when you visit our website. 
              They are widely used to make websites work more efficiently and provide valuable information to website owners.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Shield className="h-6 w-6 mr-2 text-[#142240]" />
              How We Use Cookies
            </h2>
            <p className="text-gray-600 mb-6">
              We use cookies for various purposes, including:
            </p>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-[#142240] flex items-center justify-center mr-3 mt-1">
                  <span className="h-2 w-2 rounded-full bg-[#142240]"></span>
                </span>
                <span>Essential cookies that enable core functionality such as security and accessibility</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-[#142240] flex items-center justify-center mr-3 mt-1">
                  <span className="h-2 w-2 rounded-full bg-[#142240]"></span>
                </span>
                <span>Analytics cookies that help us understand how visitors interact with our website</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-[#142240] flex items-center justify-center mr-3 mt-1">
                  <span className="h-2 w-2 rounded-full bg-[#142240]"></span>
                </span>
                <span>Preference cookies that remember your settings and improve your experience</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Lock className="h-6 w-6 mr-2 text-[#142240]" />
              Your Privacy Rights
            </h2>
            <p className="text-gray-600 mb-4">
              You can control and/or delete cookies as you wish. You can delete all cookies that are already on your 
              computer and you can set most browsers to prevent them from being placed. However, if you do this, 
              you may have to manually adjust some preferences every time you visit our website and some services 
              may not function properly.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-32 relative">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Settings className="h-6 w-6 mr-2 text-[#142240]" />
              Cookie Settings
            </h2>
            <p className="text-gray-600 mb-6">
              You can adjust your cookie preferences at any time using our cookie settings panel.
            </p>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">Essential Cookies</h3>
                  <p className="text-sm text-gray-600">Required for basic site functionality</p>
                </div>
                <div className="bg-gray-200 px-3 py-1 rounded text-sm">Always Active</div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg relative">
                <div>
                  <h3 className="font-medium text-gray-900">Analytics Cookies</h3>
                  <p className="text-sm text-gray-600">Help us improve our website</p>
                </div>
                <button 
                  onClick={() => handleManageClick('analytics')}
                  className="bg-[#142240] text-white px-4 py-2 rounded-lg hover:bg-[#142240]/90 transition-colors"
                >
                  Manage
                </button>
                
                {/* Popup for Analytics Cookies */}
                {showPopup && popupType === 'analytics' && (
                  <div className="absolute -right-96 -top-8 z-50 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4 animate-fade-in">
                    <button
                      onClick={handleClosePopup}
                      className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    
                    <div className="pr-6">
                      <h4 className="font-semibold text-gray-900 mb-2">Cookie Management</h4>
                      <p className="text-sm text-gray-600">
                        Cookie management is currently unavailable. Please try again later or check your browser settings.
                      </p>
                    </div>
                    
                    {/* Arrow pointing left to button */}
                    <div className="absolute left-0 top-8 transform -translate-x-full">
                      <div className="w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-white"></div>
                      <div className="absolute top-0 left-0 transform -translate-x-1 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-gray-200"></div>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg relative">
                <div>
                  <h3 className="font-medium text-gray-900">Preference Cookies</h3>
                  <p className="text-sm text-gray-600">Remember your settings</p>
                </div>
                <button 
                  onClick={() => handleManageClick('preference')}
                  className="bg-[#142240] text-white px-4 py-2 rounded-lg hover:bg-[#142240]/90 transition-colors"
                >
                  Manage
                </button>
                
                {/* Popup for Preference Cookies */}
                {showPopup && popupType === 'preference' && (
                  <div className="absolute -right-96 -top-8 z-50 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4 animate-fade-in">
                    <button
                      onClick={handleClosePopup}
                      className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    
                    <div className="pr-6">
                      <h4 className="font-semibold text-gray-900 mb-2">Cookie Management</h4>
                      <p className="text-sm text-gray-600">
                        Cookie management is currently unavailable. Please try again later or check your browser settings.
                      </p>
                    </div>
                    
                    {/* Arrow pointing left to button */}
                    <div className="absolute left-0 top-8 transform -translate-x-full">
                      <div className="w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-white"></div>
                      <div className="absolute top-0 left-0 transform -translate-x-1 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-gray-200"></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieNoticePage;