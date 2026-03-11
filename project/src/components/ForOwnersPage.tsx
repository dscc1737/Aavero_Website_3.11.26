import React from 'react';
import { ArrowUpRight, Building2, Briefcase, ChevronRight, Users, Target, TrendingUp } from 'lucide-react';

const ForOwnersPage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">For Business Owners</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Partner with Aavero to transform your business legacy. We provide flexible exit solutions 
            and strategic capital to help your company reach its full potential.
          </p>
        </div>

        {/* Why Partner Section */}
        <div className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="p-3 bg-blue-50 rounded-lg w-fit mb-6">
                <Target className="h-8 w-8 text-[#142240]" />
              </div>
              <h3 className="text-xl font-bold mb-4">Flexible Exit Solutions</h3>
              <p className="text-gray-600 mb-4">
                Whether you're looking for a complete exit or want to retain ownership, we offer 
                customized solutions that meet your goals.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600">
                  <ChevronRight className="h-4 w-4 text-[#142240] mr-2" />
                  Full or partial buyouts
                </li>
                <li className="flex items-center text-gray-600">
                  <ChevronRight className="h-4 w-4 text-[#142240] mr-2" />
                  Management transitions
                </li>
                <li className="flex items-center text-gray-600">
                  <ChevronRight className="h-4 w-4 text-[#142240] mr-2" />
                  Growth capital options
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="p-3 bg-blue-50 rounded-lg w-fit mb-6">
                <TrendingUp className="h-8 w-8 text-[#142240]" />
              </div>
              <h3 className="text-xl font-bold mb-4">Value Creation</h3>
              <p className="text-gray-600 mb-4">
                We focus on sustainable growth through operational improvements and strategic initiatives.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600">
                  <ChevronRight className="h-4 w-4 text-[#142240] mr-2" />
                  Operational excellence
                </li>
                <li className="flex items-center text-gray-600">
                  <ChevronRight className="h-4 w-4 text-[#142240] mr-2" />
                  Market expansion
                </li>
                <li className="flex items-center text-gray-600">
                  <ChevronRight className="h-4 w-4 text-[#142240] mr-2" />
                  Technology enhancement
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="p-3 bg-blue-50 rounded-lg w-fit mb-6">
                <Users className="h-8 w-8 text-[#142240]" />
              </div>
              <h3 className="text-xl font-bold mb-4">Partnership Approach</h3>
              <p className="text-gray-600 mb-4">
                We work closely with management teams to preserve company culture while driving growth.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600">
                  <ChevronRight className="h-4 w-4 text-[#142240] mr-2" />
                  Aligned incentives
                </li>
                <li className="flex items-center text-gray-600">
                  <ChevronRight className="h-4 w-4 text-[#142240] mr-2" />
                  Collaborative decision-making
                </li>
                <li className="flex items-center text-gray-600">
                  <ChevronRight className="h-4 w-4 text-[#142240] mr-2" />
                  Long-term perspective
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Process Section */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-16">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Initial Discussion",
                description: "We start with a confidential conversation to understand your goals and objectives."
              },
              {
                step: "2",
                title: "Assessment",
                description: "Our team conducts a thorough evaluation of your business and growth opportunities."
              },
              {
                step: "3",
                title: "Proposal",
                description: "We present a detailed proposal outlining partnership structure and terms."
              },
              {
                step: "4",
                title: "Partnership",
                description: "We work together to implement value creation initiatives and drive growth."
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-lg shadow-lg h-full">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#142240] rounded-full flex items-center justify-center text-white font-bold">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-4 mt-4 text-center">{item.title}</h3>
                  <p className="text-gray-600 text-center">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mb-32 relative overflow-hidden rounded-2xl">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-[#142240]/80" />
          <div className="relative px-8 py-16 md:px-16 md:py-24 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Discuss Your Future?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's have a confidential conversation about your business goals and how we can help 
              achieve them.
            </p>
            <div className="flex justify-center">
              <a 
                href="mailto:info@aaveropartners.com"
                className="inline-flex items-center justify-center bg-white text-[#142240] px-8 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors"
              >
                Contact Us
                <ArrowUpRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForOwnersPage;