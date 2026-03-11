import React from 'react';
import { Scale, Shield, AlertTriangle, FileText, Users, Info } from 'lucide-react';

const RegulatoryInformationPage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-32 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Regulatory Information</h1>
          <p className="text-xl text-gray-600">
            Important regulatory disclosures and compliance information
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-6">
              <Scale className="h-6 w-6 mr-2 text-[#142240]" />
              Regulation D Offering Notice
            </h2>
            
            <div className="bg-blue-50 border-l-4 border-[#142240] p-6 mb-6">
              <div className="flex items-start">
                <Info className="h-6 w-6 text-[#142240] mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-[#142240] mb-2">Important Notice</h3>
                  <p className="text-gray-700">
                    This website and the materials contained herein are for informational purposes only and do not constitute an offer to sell or a solicitation of an offer to buy any securities.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 text-gray-700">
              <p>
                Any securities referenced or offered by the Company will be made in reliance on one or more exemptions from registration under Regulation D of the Securities Act of 1933, including Rule 506(c), which permits general solicitation of accredited investors who undergo a verification process.
              </p>
              
              <p>
                <strong>Participation in our offerings is limited to investors who are verified as accredited under Rule 501 of Regulation D.</strong>
              </p>
              
              <p>
                Nothing herein shall be construed to prohibit the Company from also participating in offerings conducted under Rule 506(b), which are not made through general solicitation and are available solely to investors with whom the Company has a substantive pre-existing relationship. Any such offering will be made only through confidential, password-protected materials shared directly with eligible parties.
              </p>
              
              <p>
                <strong>All investors should conduct their own due diligence and consult with their legal and financial advisors prior to making any investment decisions.</strong>
              </p>
            </div>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Shield className="h-6 w-6 mr-2 text-[#142240]" />
              Accredited Investor Requirements
            </h2>
            <p className="text-gray-600 mb-4">
              Under Rule 501 of Regulation D, an accredited investor includes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Individuals with net worth exceeding $1 million (excluding primary residence)</li>
              <li>Individuals with income exceeding $200,000 in each of the two most recent years ($300,000 for joint income)</li>
              <li>Certain institutional investors and entities</li>
              <li>Directors, executive officers, or general partners of the issuer</li>
              <li>Entities owned entirely by accredited investors</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <AlertTriangle className="h-6 w-6 mr-2 text-[#142240]" />
              Investment Risks
            </h2>
            <p className="text-gray-600 mb-4">
              Private equity investments involve significant risks, including but not limited to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Loss of principal investment</li>
              <li>Limited liquidity and long-term investment horizons</li>
              <li>No guarantee of returns</li>
              <li>Concentration risk in specific sectors or companies</li>
              <li>Regulatory and market risks</li>
              <li>Complex tax implications</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <FileText className="h-6 w-6 mr-2 text-[#142240]" />
              Compliance and Reporting
            </h2>
            <p className="text-gray-600 mb-4">
              Aavero Partners maintains compliance with applicable securities laws and regulations, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Securities and Exchange Commission (SEC) regulations</li>
              <li>Investment Advisers Act of 1940</li>
              <li>State securities laws where applicable</li>
              <li>Anti-money laundering (AML) requirements</li>
              <li>Know Your Customer (KYC) procedures</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Users className="h-6 w-6 mr-2 text-[#142240]" />
              Contact Information
            </h2>
            <p className="text-gray-600 mb-4">
              For questions regarding regulatory matters or compliance issues, please contact:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="text-gray-600">
                <p className="font-medium text-gray-900">Compliance Department</p>
                <p>Aavero Partners</p>
                <p>1200 Brickell Ave. Suite 800</p>
                <p>Miami, FL 33131</p>
                <p>Email: info@aaveropartners.com</p>
                <p>Phone: (815) 314-0302</p>
              </div>
            </div>
          </section>

          <section className="bg-[#142240] text-white rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">Important Disclaimer</h2>
            <p className="mb-4">
              This information is provided for general informational purposes only and should not be construed as legal, tax, or investment advice. The regulatory landscape is subject to change, and investors should consult with qualified professionals regarding their specific circumstances.
            </p>
            <p className="text-sm text-blue-200">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RegulatoryInformationPage;