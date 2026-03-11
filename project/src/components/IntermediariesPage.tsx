import React from 'react';
import { Handshake, Building2, Scale, Shield, FileText, Mail } from 'lucide-react';

const IntermediariesPage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-36 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Intermediaries</h1>
          <p className="text-xl text-gray-600">
            Information for investment bankers, business brokers, and other intermediaries
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Handshake className="h-6 w-6 mr-2 text-[#142240]" />
              Partnership Opportunities
            </h2>
            <p className="text-gray-600 mb-4">
              We value our relationships with intermediaries and are always interested in reviewing 
              quality investment opportunities that align with our investment criteria.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Middle-market companies with $1M to $5M EBITDA</li>
              <li>Strong market positions in targeted sectors</li>
              <li>Proven management teams</li>
              <li>Clear opportunities for value creation</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Building2 className="h-6 w-6 mr-2 text-[#142240]" />
              Target Industries
            </h2>
            <p className="text-gray-600 mb-4">
              We focus on opportunities in the following sectors:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Manufacturing & Industrial Services</li>
              <li>Healthcare Services</li>
              <li>Business Services</li>
              <li>Technology Solutions</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Scale className="h-6 w-6 mr-2 text-[#142240]" />
              Deal Structure
            </h2>
            <p className="text-gray-600 mb-4">
              We offer flexible transaction structures including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Control investments</li>
              <li>Growth capital</li>
              <li>Management buyouts</li>
              <li>Corporate carve-outs</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Shield className="h-6 w-6 mr-2 text-[#142240]" />
              Confidentiality
            </h2>
            <p className="text-gray-600 mb-4">
              We maintain strict confidentiality throughout the investment process and are happy to 
              execute NDAs prior to receiving detailed information about opportunities.
            </p>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <FileText className="h-6 w-6 mr-2 text-[#142240]" />
              Submission Guidelines
            </h2>
            <p className="text-gray-600 mb-4">
              When submitting opportunities, please include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
              <li>Executive summary or teaser</li>
              <li>Basic financial information</li>
              <li>Market position and competitive advantages</li>
              <li>Growth opportunities</li>
              <li>Management team overview</li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Mail className="h-6 w-6 mr-2 text-[#142240]" />
              Contact Information
            </h2>
            <p className="text-gray-600 mb-4">
              To submit investment opportunities or discuss potential partnerships:
            </p>
            <div className="text-gray-600">
              <p>Deal Execution Team</p>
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

export default IntermediariesPage;