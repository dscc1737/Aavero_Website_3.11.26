import React from 'react';
import { Target, TrendingUp, Users, Building, ArrowUpRight } from 'lucide-react';

const Strategy = () => {
  return (
    <div className="py-32 bg-gradient-to-b from-gray-50 to-white" id="strategy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="lg:max-w-2xl">
            <h2 className="text-4xl font-bold text-gray-900">Investment Strategy</h2>
            <p className="mt-6 text-xl text-gray-600">
              We focus on middle-market companies with strong fundamentals and 
              significant potential for value creation through operational 
              improvements and strategic growth initiatives.
            </p>
          </div>
          <div className="mt-8 lg:mt-0">
            <button className="group flex items-center text-blue-900 font-medium">
              Download Investment Criteria
              <ArrowUpRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <StrategyCard
            icon={<Target className="h-8 w-8 text-blue-900" />}
            title="Target Markets"
            description="Companies with $5M to $50M EBITDA in manufacturing, business services, and healthcare sectors."
            items={[
              "Manufacturing & Industrial",
              "Healthcare Services",
              "Business Services",
              "Technology Solutions"
            ]}
          />
          <StrategyCard
            icon={<TrendingUp className="h-8 w-8 text-blue-900" />}
            title="Value Creation"
            description="Comprehensive approach to driving sustainable growth and operational excellence."
            items={[
              "Operational Improvements",
              "Strategic Acquisitions",
              "Market Expansion",
              "Technology Enhancement"
            ]}
          />
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-900 p-12 text-white">
            <h3 className="text-2xl font-bold">Investment Criteria</h3>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-blue-400 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-blue-400"></span>
                </span>
                <span className="ml-4">$5M - $50M EBITDA</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-blue-400 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-blue-400"></span>
                </span>
                <span className="ml-4">Strong market position</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-blue-400 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-blue-400"></span>
                </span>
                <span className="ml-4">Experienced management team</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-blue-400 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-blue-400"></span>
                </span>
                <span className="ml-4">Clear growth opportunities</span>
              </li>
            </ul>
          </div>
          <div className="bg-gray-900 p-12 text-white">
            <h3 className="text-2xl font-bold">Partnership Approach</h3>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-gray-400 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-gray-400"></span>
                </span>
                <span className="ml-4">Active board participation</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-gray-400 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-gray-400"></span>
                </span>
                <span className="ml-4">Strategic planning support</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-gray-400 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-gray-400"></span>
                </span>
                <span className="ml-4">Operational expertise</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full border-2 border-gray-400 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-gray-400"></span>
                </span>
                <span className="ml-4">Industry network access</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const StrategyCard = ({ icon, title, description, items }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
  items: string[];
}) => (
  <div className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-blue-900">
    <div className="flex items-center space-x-4">
      <div className="p-3 bg-blue-50 rounded-lg">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
    </div>
    <p className="mt-4 text-gray-600">{description}</p>
    <ul className="mt-6 space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex items-center text-gray-700">
          <ArrowUpRight className="h-4 w-4 text-blue-900 mr-2" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default Strategy;