import React from 'react';
import { Shield, Lock, Eye, FileText, Scale, Globe, Mail, User } from 'lucide-react';

const DoNotSellPage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-32 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Do Not Sell or Share My Personal Information</h1>
          <p className="text-xl text-gray-600">
            Your privacy rights under California law
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <section className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-start mb-6">
              <Shield className="h-8 w-8 text-[#142240] mr-4 mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to Your Privacy</h2>
                <p className="text-gray-600">
                  At Aavero Partners, we value your privacy and are committed to being transparent about how we collect, use, and protect your information.
                </p>
              </div>
            </div>
            
            <p className="text-gray-600">
              Under the California Consumer Privacy Act (CCPA), as amended by the California Privacy Rights Act (CPRA), California residents have the right to opt out of the sale or sharing of their personal information. While Aavero Partners does not sell personal information for monetary value, we may use certain technologies—such as website cookies or analytics tools—that could be interpreted as a "sale" or "sharing" under California law.
            </p>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-6">
              <Scale className="h-6 w-6 mr-2 text-[#142240]" />
              Your Rights
            </h2>
            <p className="text-gray-600 mb-4">
              If you are a California resident, you have the right to:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-[#142240] flex items-center justify-center mr-3 mt-1">
                  <span className="h-2 w-2 rounded-full bg-white"></span>
                </span>
                <span className="text-gray-700">Request that we do not sell or share your personal information.</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-[#142240] flex items-center justify-center mr-3 mt-1">
                  <span className="h-2 w-2 rounded-full bg-white"></span>
                </span>
                <span className="text-gray-700">Learn what categories of personal information we collect and how we use them.</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-[#142240] flex items-center justify-center mr-3 mt-1">
                  <span className="h-2 w-2 rounded-full bg-white"></span>
                </span>
                <span className="text-gray-700">Request deletion or correction of your personal information.</span>
              </li>
            </ul>
            <p className="text-gray-600 mt-6">
              To exercise your rights or opt out of the sale or sharing of your personal information, please use the contact options below.
            </p>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-6">
              <Mail className="h-6 w-6 mr-2 text-[#142240]" />
              How to Opt Out
            </h2>
            <p className="text-gray-600 mb-6">
              You may opt out by sending an email to the below address. Please allow up to 180 business days for a response:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-[#142240] mr-3" />
                <div>
                  <p className="font-medium text-gray-900">Privacy Requests</p>
                  <a 
                    href="mailto:privacy@aaveropartners.com" 
                    className="text-[#142240] hover:text-[#142240]/80 transition-colors"
                  >
                    privacy@aaveropartners.com
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-6 bg-blue-50 border-l-4 border-[#142240] p-4">
              <p className="text-sm text-gray-700">
                <strong>Note:</strong> When you submit a request, we may take steps to verify your identity before processing it to ensure the security of your information.
              </p>
            </div>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-6">
              <Eye className="h-6 w-6 mr-2 text-[#142240]" />
              Use of Cookies and Tracking Technologies
            </h2>
            <p className="text-gray-600 mb-4">
              Our website may use cookies or third-party tools (such as Google Analytics or LinkedIn Insight Tag) that collect usage data to help us better understand how visitors interact with our site.
            </p>
            <p className="text-gray-600">
              You can manage your cookie preferences by clicking "Cookie Notice" at the bottom of any page or by adjusting your browser settings.
            </p>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-6">
              <User className="h-6 w-6 mr-2 text-[#142240]" />
              Authorized Agents
            </h2>
            <p className="text-gray-600">
              You may designate an authorized agent to submit an opt-out request on your behalf. To do so, please have your agent contact us at the email above and provide documentation confirming their authority.
            </p>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-6">
              <FileText className="h-6 w-6 mr-2 text-[#142240]" />
              Updates
            </h2>
            <p className="text-gray-600 mb-4">
              We may update this notice from time to time to reflect changes in our privacy practices. Any updates will be posted on this page with a revised "Last Updated" date.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
          </section>

          <section className="bg-[#142240] text-white rounded-xl p-8">
            <h2 className="flex items-center text-2xl font-bold mb-4">
              <Globe className="h-6 w-6 mr-2" />
              Additional Information
            </h2>
            <p className="mb-4">
              For more information about our privacy practices, please review our Privacy Policy. If you have questions about this notice or need assistance with your privacy rights, please don't hesitate to contact us.
            </p>
            <div className="text-sm text-blue-200">
              <p>Aavero Partners</p>
              <p>1111 Brickell Ave, Miami, FL 33131</p>
              <p>Phone: (815) 314-0302</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DoNotSellPage;