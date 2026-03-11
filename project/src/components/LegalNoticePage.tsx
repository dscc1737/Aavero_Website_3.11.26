import React from 'react';
import { FileText, Scale, Shield, AlertTriangle, Users, Globe as Globe2 } from 'lucide-react';

const LegalNoticePage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-36 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Modern Slavery and Human Trafficking Statement</h1>
          <p className="text-xl text-gray-600">
            Our commitment to ethical business practices and combating modern slavery
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <section className="bg-white rounded-xl shadow-lg p-8">
            <p className="text-gray-600 mb-6">
              Aavero Partners is committed to operating with integrity and responsibility. We recognize the global importance of combating modern slavery and human trafficking and support efforts to uphold fair and ethical labor practices.
            </p>
            <p className="text-gray-600">
              Although Aavero Partners is not subject to mandatory disclosure requirements under the California Transparency in Supply Chains Act of 2010 or equivalent legislation in other jurisdictions, we believe in voluntarily aligning with best practices.
            </p>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Shield className="h-6 w-6 mr-2 text-[#142240]" />
              Our Approach
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Nature of our business:</h3>
                <p className="text-gray-600">Aavero Partners is a private investment firm. Our operations are limited to professional services, which we assess as low-risk for modern slavery concerns.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Portfolio expectations:</h3>
                <p className="text-gray-600">We encourage the businesses we partner with to comply with applicable labor laws and to adopt fair and transparent employment practices.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Ethical standards:</h3>
                <p className="text-gray-600">We seek to engage advisors, lenders, and other partners who demonstrate ethical conduct and accountability in their operations.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Continuous awareness:</h3>
                <p className="text-gray-600">We remain attentive to evolving global standards and will adapt our policies as our investment activities expand.</p>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Scale className="h-6 w-6 mr-2 text-[#142240]" />
              Our Commitment
            </h2>
            <p className="text-gray-600">
              While our current size and structure do not necessitate a formal compliance program, we view ethical and responsible conduct as fundamental to building long-term value. We will continue to strengthen our oversight as Aavero grows and as we work alongside management teams to build sustainable businesses.
            </p>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Globe2 className="h-6 w-6 mr-2 text-[#142240]" />
              Contact Information
            </h2>
            <p className="text-gray-600 mb-4">
              For any questions regarding this statement, please contact:
            </p>
            <div className="text-gray-600">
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

export default LegalNoticePage;