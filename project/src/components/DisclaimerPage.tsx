import React from 'react';
import { FileText, Scale, Shield, AlertTriangle, Users, Globe as Globe2 } from 'lucide-react';

const DisclaimerPage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-36 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Disclaimer</h1>
          <p className="text-xl text-gray-600">
            Important information about the use of this website and our services
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <FileText className="h-6 w-6 mr-2 text-[#142240]" />
              General Disclaimer
            </h2>
            <p className="text-gray-600 mb-4">
              The information contained on this website is for general information purposes only. While 
              we endeavor to keep the information up to date and correct, we make no representations or 
              warranties of any kind, express or implied, about the completeness, accuracy, reliability, 
              suitability, or availability of the information, products, services, or related graphics 
              contained on this website.
            </p>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Scale className="h-6 w-6 mr-2 text-[#142240]" />
              Investment Disclaimer
            </h2>
            <p className="text-gray-600 mb-4">
              Nothing on this website constitutes professional and/or financial advice. None of the 
              information contained on this website constitutes an offer to sell, or a solicitation 
              of an offer to buy, any security or investment product.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Past performance is not indicative of future results</li>
              <li>Investment involves risk of loss</li>
              <li>Private equity investments are illiquid</li>
              <li>Not all investments are suitable for all investors</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Shield className="h-6 w-6 mr-2 text-[#142240]" />
              Forward-Looking Statements
            </h2>
            <p className="text-gray-600 mb-4">
              This website may contain forward-looking statements that involve risks and uncertainties. 
              These statements are based on current expectations and assumptions that are subject to risks 
              and uncertainties which may cause actual results to differ materially from the forward-looking 
              statements.
            </p>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <AlertTriangle className="h-6 w-6 mr-2 text-[#142240]" />
              Risk Disclosure
            </h2>
            <p className="text-gray-600 mb-4">
              Investment in private equity involves significant risks, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Loss of principal</li>
              <li>Limited liquidity</li>
              <li>Long-term investment horizons</li>
              <li>Complex tax considerations</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Users className="h-6 w-6 mr-2 text-[#142240]" />
              User Responsibilities
            </h2>
            <p className="text-gray-600 mb-4">
              When using our website, you agree to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Provide accurate information</li>
              <li>Maintain the confidentiality of any login credentials</li>
              <li>Not attempt to circumvent website security measures</li>
              <li>Not use the website for any unlawful purpose</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Globe2 className="h-6 w-6 mr-2 text-[#142240]" />
              Contact Information
            </h2>
            <p className="text-gray-600 mb-4">
              For any questions regarding this disclaimer, please contact:
            </p>
            <div className="text-gray-600">
              <p>Aavero Partners</p>
              <p>1200 Brickell Ave. Suite 800</p>
              <p>Miami, FL 33131</p>
              <p>Email: legal@aaveropartners.com</p>
              <p>Phone: (815) 314-0302</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerPage;