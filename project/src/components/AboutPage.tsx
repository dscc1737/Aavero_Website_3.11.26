import React from 'react';
import { ArrowUpRight, Target, Users, Briefcase, BarChart3, Handshake, Award, Lightbulb, Phone, Mail } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-24">
      {/* Purpose Section */}
      <section className="relative py-20 overflow-hidden bg-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">Our Purpose</h1>
            <p className="text-xl font-medium text-gray-800 leading-relaxed mb-8">
              Aavero Partners partners with exceptional management teams to transform middle-market companies 
              into market leaders. We believe in sustainable growth through operational excellence, 
              strategic innovation, and purposeful partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Different Approach Section */}
      <section className="py-20 bg-[#142240] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold mb-8">We're Not like the Average Private Equity Firm</h2>
            <p className="text-xl text-blue-100 leading-relaxed mb-12">
              Our approach combines deep operational expertise with strategic capital deployment to create 
              lasting value. We don't just invest in companies; we partner with them to drive 
              transformative growth.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ApproachCard 
              icon={<Target className="h-8 w-8" />}
              title="Sector-Focused"
              description="Deep expertise in manufacturing, healthcare, and business services enables better decisions and stronger partnerships."
            />
            <ApproachCard 
              icon={<Users className="h-8 w-8" />}
              title="Operator-Led"
              description="Our team brings decades of operational experience to drive meaningful improvements and sustainable growth."
            />
            <ApproachCard 
              icon={<Briefcase className="h-8 w-8" />}
              title="Partnership-Driven"
              description="We align interests through significant equity ownership and collaborative decision-making."
            />
          </div>
        </div>
      </section>

      {/* Value Creation Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Value Creation Playbook</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our systematic approach to value creation combines strategic insight with operational excellence 
              to drive sustainable growth and market leadership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ValueCard
              icon={<BarChart3 className="h-8 w-8 text-[#142240]" />}
              title="Target-Centric Approach"
              description="We develop tailored strategies based on each company's unique market position, capabilities, and growth opportunities."
              items={[
                "Market opportunity analysis",
                "Competitive positioning",
                "Growth potential assessment"
              ]}
            />
            <ValueCard
              icon={<Handshake className="h-8 w-8 text-[#142240]" />}
              title="Collaborative Partnership"
              description="Working closely with management teams to align interests and drive successful outcomes."
              items={[
                "Strategic planning",
                "Resource allocation",
                "Performance monitoring"
              ]}
            />
            <ValueCard
              icon={<Award className="h-8 w-8 text-[#142240]" />}
              title="Employee Ownership & Incentives"
              description="Creating alignment through meaningful equity participation and performance-based incentives."
              items={[
                "Equity participation",
                "Performance incentives",
                "Long-term alignment"
              ]}
            />
            <ValueCard
              icon={<Lightbulb className="h-8 w-8 text-[#142240]" />}
              title="Thematic Approach"
              description="Identifying and capitalizing on secular trends and market opportunities."
              items={[
                "Trend analysis",
                "Market research",
                "Strategic positioning"
              ]}
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 mb-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Get in Touch</h2>
            <div className="space-y-4 text-gray-600">
              <div className="flex items-center justify-center space-x-4">
                <Phone className="h-6 w-6 text-[#142240]" />
                <p>(815) 314-0302</p>
              </div>
              <div className="flex items-center justify-center space-x-4">
                <Mail className="h-6 w-6 text-[#142240]" />
                <p>info@aaveropartners.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ApproachCard = ({ icon, title, description }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}) => (
  <div className="bg-[#142240]/90 p-8 rounded-lg hover:bg-[#142240]/80 transition-colors">
    <div className="mb-4">{icon}</div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-blue-100">{description}</p>
  </div>
);

const ValueCard = ({ icon, title, description, items }: {
  icon: React.ReactNode;
  title: string;
  description: string;
  items: string[];
}) => (
  <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
    <div className="flex items-center space-x-4 mb-6">
      <div className="p-3 bg-blue-50 rounded-lg">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
    </div>
    <p className="text-gray-600 mb-6">{description}</p>
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex items-center text-gray-700">
          <ArrowUpRight className="h-4 w-4 text-[#142240] mr-2" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default AboutPage;