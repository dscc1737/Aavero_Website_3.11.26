import React, { useState } from 'react';
import { ArrowUpRight, Building2 } from 'lucide-react';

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
    name: 'Potential First Portco',
    description: "Aavero Partners' principals have supported acquisition efforts and junior capital transactions in prior roles, though they have not yet completed a platform acquisition under the Aavero Partners banner.",
    industry: 'Technology',
    status: 'Current',
    location: 'Miami, FL',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80',
    revenue: ''
  }
];

const PortfolioPage = () => {
  const [industryFilter, setIndustryFilter] = useState<Industry>('All');
  const [statusFilter, setStatusFilter] = useState<Status>('All');
  const [hoveredCompany, setHoveredCompany] = useState<string | null>(null);

  const filteredCompanies = companies.filter(company => {
    const matchesIndustry = industryFilter === 'All' || company.industry === industryFilter;
    const matchesStatus = statusFilter === 'All' || company.status === statusFilter;
    return matchesIndustry && matchesStatus;
  });

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Portfolio Companies</h1>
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
                    ? 'bg-[#142240] text-white'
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
                <div className="absolute inset-0 bg-[#142240]/60" />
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
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#142240] text-white">
                  {company.industry}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;