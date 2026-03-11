import React from 'react';
import { FileText, Scale, Shield, AlertTriangle, Users, Globe as Globe2 } from 'lucide-react';

const TermsOfUsePage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-32 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Use</h1>
          <p className="text-xl text-gray-600">
            Please read these terms carefully before using our website and services
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <FileText className="h-6 w-6 mr-2 text-[#142240]" />
              Agreement to Terms
            </h2>
            <p className="text-gray-600 mb-4">
              By accessing or using the Aavero Partners website, you agree to be bound by these Terms of Use 
              and all applicable laws and regulations. If you do not agree with any of these terms, you 
              are prohibited from using or accessing this site.
            </p>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Scale className="h-6 w-6 mr-2 text-[#142240]" />
              Investment Disclaimer
            </h2>
            <p className="text-gray-600 mb-4">
              The content on this website is for informational purposes only and should not be considered:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Investment advice or recommendations</li>
              <li>An offer to sell or solicitation of an offer to buy any security</li>
              <li>A guarantee of future performance</li>
              <li>Financial or legal advice</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Shield className="h-6 w-6 mr-2 text-[#142240]" />
              Intellectual Property
            </h2>
            <p className="text-gray-600 mb-4">
              All content on this website, including but not limited to text, graphics, logos, images, 
              audio clips, digital downloads, and data compilations, is the property of Aavero Partners 
              and protected by international copyright laws.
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
              Governing Law
            </h2>
            <p className="text-gray-600 mb-4">
              These terms shall be governed by and construed in accordance with the laws of the State 
              of Florida, without regard to its conflict of law provisions.
            </p>
            <p className="text-gray-600">
              For any questions regarding these Terms of Use, please contact:
            </p>
            <div className="mt-4 text-gray-600">
              <p>Aavero Partners</p>
              <p>1200 Brickell Ave. Suite 800</p>
              <p>Miami, FL 33131</p>
              <p>Email: info@aaveropartners.com</p>
              <p>Phone: (815) 314-0302</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUsePage;