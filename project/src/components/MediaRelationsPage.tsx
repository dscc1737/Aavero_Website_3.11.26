import React from 'react';
import { Phone, Mail, FileText, Camera, Mic, Users, Globe, Download } from 'lucide-react';

const MediaRelationsPage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-32 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Media Relations</h1>
          <p className="text-xl text-gray-600">
            Press inquiries, media resources, and contact information for coverage of Aavero Partners
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Phone className="h-6 w-6 mr-2 text-[#142240]" />
              Media Contact Information
            </h2>
            <p className="text-gray-600 mb-6">
              For all media inquiries, interview requests, and press-related questions, please contact our media relations team:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Primary Media Contact</h3>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 mr-2 text-[#142240]" />
                      <a href="mailto:info@aaveropartners.com" className="hover:text-[#142240] transition-colors">
                        info@aaveropartners.com
                      </a>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 mr-2 text-[#142240]" />
                      <a href="tel:+18153140302" className="hover:text-[#142240] transition-colors">
                        (815) 314-0302
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <FileText className="h-6 w-6 mr-2 text-[#142240]" />
              Press Resources
            </h2>
            <p className="text-gray-600 mb-6">
              Download our media kit and access company information for your coverage:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-2">Company Fact Sheet</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Key company information, investment focus, and leadership overview
                </p>
                <button className="inline-flex items-center text-[#142240] font-medium hover:text-[#142240]/80 transition-colors">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </button>
              </div>
              <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-2">High-Resolution Logos</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Company logos in various formats for print and digital use
                </p>
                <button className="inline-flex items-center text-[#142240] font-medium hover:text-[#142240]/80 transition-colors">
                  <Download className="h-4 w-4 mr-2" />
                  Download ZIP
                </button>
              </div>
              <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-2">Executive Bios</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Detailed biographies and headshots of key leadership team members
                </p>
                <button className="inline-flex items-center text-[#142240] font-medium hover:text-[#142240]/80 transition-colors">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </button>
              </div>
              <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 mb-2">Investment Portfolio Overview</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Summary of current and past investments across key sectors
                </p>
                <button className="inline-flex items-center text-[#142240] font-medium hover:text-[#142240]/80 transition-colors">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </button>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Camera className="h-6 w-6 mr-2 text-[#142240]" />
              Interview Opportunities
            </h2>
            <p className="text-gray-600 mb-6">
              Our leadership team is available for interviews on topics including:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-[#142240] flex items-center justify-center mr-3 mt-0.5">
                    <span className="h-2 w-2 rounded-full bg-white"></span>
                  </span>
                  <span className="text-gray-700">Private equity market trends</span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-[#142240] flex items-center justify-center mr-3 mt-0.5">
                    <span className="h-2 w-2 rounded-full bg-white"></span>
                  </span>
                  <span className="text-gray-700">Middle-market investment strategies</span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-[#142240] flex items-center justify-center mr-3 mt-0.5">
                    <span className="h-2 w-2 rounded-full bg-white"></span>
                  </span>
                  <span className="text-gray-700">Operational value creation</span>
                </li>
              </ul>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-[#142240] flex items-center justify-center mr-3 mt-0.5">
                    <span className="h-2 w-2 rounded-full bg-white"></span>
                  </span>
                  <span className="text-gray-700">Industry sector analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-[#142240] flex items-center justify-center mr-3 mt-0.5">
                    <span className="h-2 w-2 rounded-full bg-white"></span>
                  </span>
                  <span className="text-gray-700">Business succession planning</span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-[#142240] flex items-center justify-center mr-3 mt-0.5">
                    <span className="h-2 w-2 rounded-full bg-white"></span>
                  </span>
                  <span className="text-gray-700">Economic outlook and investment climate</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Mic className="h-6 w-6 mr-2 text-[#142240]" />
              Speaking Engagements
            </h2>
            <p className="text-gray-600 mb-4">
              Our team regularly participates in industry conferences, panels, and speaking events. 
              For speaking engagement requests or to invite our leadership to your event, please contact our media relations team.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>Note:</strong> Please provide at least 4-6 weeks advance notice for speaking engagement requests 
                to ensure availability and proper preparation.
              </p>
            </div>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="flex items-center text-2xl font-bold text-gray-900 mb-4">
              <Globe className="h-6 w-6 mr-2 text-[#142240]" />
              Media Guidelines
            </h2>
            <div className="space-y-4 text-gray-600">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Response Time</h3>
                <p>We aim to respond to all media inquiries within 24 hours during business days.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Attribution</h3>
                <p>Please use "Aavero Partners" as the company name in all references and citations.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Fact Checking</h3>
                <p>We encourage journalists to fact-check quotes and company information with our media relations team before publication.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Embargo Requests</h3>
                <p>We respect embargo agreements and will clearly communicate any timing restrictions on information shared.</p>
              </div>
            </div>
          </section>

          <section className="bg-[#142240] text-white rounded-xl p-8">
            <h2 className="flex items-center text-2xl font-bold mb-4">
              <Users className="h-6 w-6 mr-2" />
              Connect With Us
            </h2>
            <p className="mb-6">
              Stay updated with our latest news and announcements by following us on social media.
            </p>
            <div className="flex justify-center">
              <a 
                href="https://www.linkedin.com/company/aavero"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-white text-[#142240] px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Follow on LinkedIn
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MediaRelationsPage;