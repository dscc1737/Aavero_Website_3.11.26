import React, { useState, useEffect } from 'react';
import { Search, Users, X, ArrowRight } from 'lucide-react';
import TeamMemberCard from './TeamMemberCard';
import TeamFilter from './TeamFilter';
import { TeamMember, TeamFilter as FilterType } from '../types/team';

const teamMembers: TeamMember[] = [
  {
    id: 4,
    name: "Dylan",
    title: "Managing Director",
    image: "https://i.imgur.com/2mkkhe9.png",
    department: "Investment",
    expertise: ["Investment Team"],
    bio: "Partner to business owners, bringing capital and operational strategy to drive sustainable growth and long-term value.",
    education: ""
  },
  {
    id: 6,
    name: "Richard",
    title: "Advisor",
    image: "https://i.imgur.com/gvjH8yB.jpg",
    department: "Operations",
    expertise: ["Strategic Advisor"],
    bio: "Seasoned operator, investor, and board advisor, offering perspective and guidance in support of Aavero's investments.",
    education: ""
  }
];

const TeamPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<FilterType[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<TeamMember[]>(teamMembers);

  useEffect(() => {
    const filtered = teamMembers.filter(member => {
      const matchesSearch = 
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.expertise.some(exp => exp.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesFilters = 
        activeFilters.length === 0 ||
        activeFilters.some(filter => 
          member.department === filter.value || 
          member.expertise.includes(filter.value)
        );

      return matchesSearch && matchesFilters;
    });

    setFilteredMembers(filtered);
  }, [searchTerm, activeFilters]);

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Team</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet our experienced team of investment professionals and operating partners 
            dedicated to creating lasting value for our portfolio companies.
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-12">
          <div className="relative max-w-2xl mx-auto mb-8">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-4 border-0 rounded-full text-gray-900 bg-white ring-1 ring-gray-200 focus:ring-2 focus:ring-[#142240] shadow-sm"
              placeholder="Search by name, title, or expertise..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>

          <TeamFilter
            activeFilters={activeFilters}
            setActiveFilters={setActiveFilters}
          />
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>

        {/* Empty State */}
        {filteredMembers.length === 0 && (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No team members found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* Operating Partners Section */}
        <div className="mt-32 mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Operating Partners Network</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our extensive network of seasoned operating partners drives post-close value creation through board participation, operational expertise, and strategic initiative execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="h-6 w-6 text-[#142240]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Board Participation</h3>
              <p className="text-gray-600">
                Operating partners serve on portfolio company boards, providing strategic oversight and governance to ensure sustainable growth and operational excellence.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="h-6 w-6 text-[#142240]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Post-Close Operations</h3>
              <p className="text-gray-600">
                Our partners actively support portfolio companies through the critical post-acquisition period, implementing best practices and driving operational improvements.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="h-6 w-6 text-[#142240]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Strategic Initiatives</h3>
              <p className="text-gray-600">
                Partners roll out proven strategic initiatives and operational playbooks to drive revenue growth, margin expansion, and long-term competitive advantage.
              </p>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-blue-50 to-transparent rounded-xl p-8 border border-blue-100">
            <p className="text-center text-gray-700">
              <span className="font-semibold">Our operating partners bring decades of combined experience</span> across a diverse set of industries and functional areas, enabling us to support portfolio companies through every phase of growth and transformation.
            </p>
          </div>
        </div>

        {/* Careers Section */}
        <div className="mt-32 mb-24 relative overflow-hidden rounded-2xl">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#142240]/90 to-[#142240]/50" />
          <div className="relative px-8 py-16 md:px-16 md:py-24">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Join Our Team
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                We're always interested in meeting exceptional individuals. If you're aligned with our mission and believe you can contribute to what we're building, we encourage you to get in touch at info@aaveropartners.com. You can also follow us on LinkedIn and explore current openings by selecting the 'View Opportunities' button below.
              </p>
              <a 
                href="https://www.linkedin.com/company/aavero"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center bg-white text-[#142240] px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors"
              >
                View Opportunities
                <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;