import React, { useState } from 'react';
import { Linkedin, Mail } from 'lucide-react';
import { TeamMember } from '../types/team';

interface TeamMemberCardProps {
  member: TeamMember;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative overflow-hidden rounded-lg bg-white shadow-lg transition-all duration-300 hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="aspect-w-3 aspect-h-4 relative overflow-hidden">
        <img
          src={member.image}
          alt={member.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 text-white transition-all duration-300">
        <div
          className={`transform transition-all duration-300 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <h3 className="text-xl font-bold">{member.name}</h3>
          <p className="text-blue-200">{member.title}</p>

          <div className="mt-4 space-y-2">
            <p className="text-sm text-gray-200">{member.bio}</p>
            <p className="text-sm text-gray-300">{member.education}</p>
          </div>

          <div className="mt-4 flex space-x-4">
            <a
              href="https://www.linkedin.com/company/aavero"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/20 p-2 backdrop-blur-sm transition-colors hover:bg-white/30"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:info@aaveropartners.com"
              className="rounded-full bg-white/20 p-2 backdrop-blur-sm transition-colors hover:bg-white/30"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Expertise Tags */}
      <div className="absolute top-4 right-4 flex flex-wrap justify-end gap-2">
        {member.expertise.slice(0, 2).map((exp, index) => (
          <span
            key={index}
            className="rounded-full bg-[#142240]/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
          >
            {exp}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TeamMemberCard;