import React from 'react';
import { Shield, Lock, Eye, FileText, Scale, Globe } from 'lucide-react';

const PrivacyPolicyPage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-32 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-xl text-gray-600">
            How we collect, use, and protect your personal information
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Shield className="h-6 w-6 mr-2 text-[#142240]" />
              Information We Collect
            </h2>
            <p className="text-gray-600 mb-4">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Contact information (name, email, phone number)</li>
              <li>Professional information (company, title, industry)</li>
              <li>Investment preferences and objectives</li>
              <li>Communication history and preferences</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Lock className="h-6 w-6 mr-2 text-[#142240]" />
              How We Protect Your Information
            </h2>
            <p className="text-gray-600 mb-4">
              We implement appropriate technical and organizational security measures to protect your personal information, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Encryption of sensitive data</li>
              <li>Secure data storage systems</li>
              <li>Regular security assessments</li>
              <li>Employee training on data protection</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Eye className="h-6 w-6 mr-2 text-[#142240]" />
              How We Use Your Information
            </h2>
            <p className="text-gray-600 mb-4">
              We use your information for the following purposes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Providing investment services and information</li>
              <li>Communicating about your investments</li>
              <li>Improving our services</li>
              <li>Complying with legal obligations</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Globe className="h-6 w-6 mr-2 text-[#142240]" />
              International Data Transfers
            </h2>
            <p className="text-gray-600">
              We may transfer your information to countries outside your jurisdiction. When we do so, we ensure appropriate safeguards are in place to protect your information and comply with applicable data protection laws.
            </p>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Scale className="h-6 w-6 mr-2 text-[#142240]" />
              Your Rights
            </h2>
            <p className="text-gray-600 mb-4">
              You have certain rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Right to access your personal information</li>
              <li>Right to correct inaccurate information</li>
              <li>Right to request deletion of your information</li>
              <li>Right to restrict processing of your information</li>
              <li>Right to data portability</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8 mb-32">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <FileText className="h-6 w-6 mr-2 text-[#142240]" />
              Contact Us
            </h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us at:
            </p>
            <div className="text-gray-600">
              <p>Aavero Partners</p>
              <p>1200 Brickell Ave. Suite 800</p>
              <p>Miami, FL 33131</p>
              <p>Email: info@aaveropartners.com</p>
              <p>Phone: (815) 314-0302</p>
              <p>Terms of Use</p>
              <p>Disclaimer</p>
              <p>Cookie Notice</p>
              <p>Contact</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;