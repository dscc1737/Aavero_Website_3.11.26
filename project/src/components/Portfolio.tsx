import React, { useState } from 'react';
import { ArrowUpRight, Building2, Briefcase } from 'lucide-react';

type Industry = 'All' | 'Manufacturing' | 'Healthcare' | 'Technology' | 'Services';
type Status = 'All' | 'Current' | 'Realized';

interface Company {
  name: string;
  description: string;
  industry: Exclude<Industry, 'All'>;
  status: Exclude<Status, 'All'>;
  location: string;
  image: string;
  revenue: string;
}

const companies: Company[] = [
  {
    name: 'TechFlow Solutions',
    description: 'Enterprise software solutions for supply chain optimization',
    industry: 'Technology',
    status: 'Current',
    location: 'Boston, MA',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80',
    revenue: '$50M - $100M'
  },
  {
    name: 'MedTech Innovations',
    description: 'Advanced medical device manufacturing and R&D',
    industry: 'Healthcare',
    status: 'Current',
    location: 'Minneapolis, MN',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80',
    revenue: '$25M - $50M'
  },
  {
    name: 'Industrial Dynamics',
    description: 'Precision manufacturing for aerospace components',
    industry: 'Manufacturing',
    status: 'Current',
    location: 'Seattle, WA',
    image: 'https://images.unsplash.com/photo-1565976469782-88dd9489c433?auto=format&fit=crop&q=80',
    revenue: '$100M+'
  },
  {
    name: 'Global Consulting Group',
    description: 'Strategic business consulting services',
    industry: 'Services',
    status: 'Realized',
    location: 'Chicago, IL',
    image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80',
    revenue: '$75M - $100M'
  },
  {
    name: 'HealthCore Systems',
    description: 'Healthcare data analytics and management',
    industry: 'Healthcare',
    status: 'Current',
    location: 'Austin, TX',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80',
    revenue: '$50M - $75M'
  },
  {
    name: 'Smart Manufacturing Co',
    description: 'IoT-enabled manufacturing solutions',
    industry: 'Manufacturing',
    status: 'Current',
    location: 'Detroit, MI',
    image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80',
    revenue: '$25M - $50M'
  }
];

const Portfolio = () => {
  const [industryFilter, setIndustryFilter] = useState<Industry>('All');
  const [statusFilter, setStatusFilter] = useState<Status>('All');
  const [hoveredCompany, setHoveredCompany] = useState<string | null>(null);

  const filteredCompanies = companies.filter(company => {
    const matchesIndustry = industryFilter === 'All' || company.industry === industryFilter;
    const matchesStatus = statusFilter === 'All' || company.status === statusFilter;
    return matchesIndustry && matchesStatus;
  });

  return (
    <div className="bg-white py-32" id="portfolio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Portfolio Companies</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We partner with exceptional management teams to drive innovation and create 
            sustainable growth across diverse industries.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-8 mb-12">
          <div className="flex justify-center space-x-2">
            {['All', 'Manufacturing', 'Healthcare', 'Technology', 'Services'].map((industry) => (
              <button
                key={industry}
                onClick={() => setIndustryFilter(industry as Industry)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  industryFilter === industry
                    ? 'bg-blue-900 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {industry}
              </button>
            ))}
          </div>
          <div className="flex justify-center space-x-2">
            {['All', 'Current', 'Realized'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status as Status)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  statusFilter === status
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCompanies.map((company) => (
            <div
              key={company.name}
              className="group relative overflow-hidden bg-white shadow-lg hover:shadow-xl transition-shadow"
              onMouseEnter={() => setHoveredCompany(company.name)}
              onMouseLeave={() => setHoveredCompany(null)}
            >
              <div className="aspect-w-16 aspect-h-9 relative">
                <img
                  src={company.image}
                  alt={company.name}
                  className="object-cover w-full h-64 transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{company.name}</h3>
                    <p className="text-sm text-gray-200 mb-2">{company.description}</p>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="flex items-center">
                        <Building2 className="h-4 w-4 mr-1" />
                        {company.location}
                      </span>
                      <span className="flex items-center">
                        <Briefcase className="h-4 w-4 mr-1" />
                        {company.revenue}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight 
                    className={`h-6 w-6 transform transition-transform duration-300 ${
                      hoveredCompany === company.name ? 'translate-x-1 -translate-y-1' : ''
                    }`}
                  />
                </div>
              </div>

              <div className="absolute top-4 right-4 space-x-2">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                  company.status === 'Current' 
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {company.status}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {company.industry}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-24 bg-blue-900 rounded-lg p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">40+</div>
              <div className="mt-2 text-blue-200">Portfolio Companies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">$2.8B+</div>
              <div className="mt-2 text-blue-200">Capital Deployed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">25+</div>
              <div className="mt-2 text-blue-200">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">12</div>
              <div className="mt-2 text-blue-200">Investment Professionals</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;