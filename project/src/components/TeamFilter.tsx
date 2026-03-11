import React from 'react';
import { X } from 'lucide-react';
import { TeamFilter as FilterType } from '../types/team';

const filters: FilterType[] = [
  { label: 'Investment Team', value: 'Investment' },
  { label: 'Strategic Advisor', value: 'Operations' }
];

interface TeamFilterProps {
  activeFilters: FilterType[];
  setActiveFilters: (filters: FilterType[]) => void;
}

const TeamFilter: React.FC<TeamFilterProps> = ({ activeFilters, setActiveFilters }) => {
  const toggleFilter = (filter: FilterType) => {
    if (activeFilters.some(f => f.value === filter.value)) {
      setActiveFilters(activeFilters.filter(f => f.value !== filter.value));
    } else {
      setActiveFilters([...activeFilters, filter]);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => toggleFilter(filter)}
          className={`flex items-center rounded-full px-4 py-2 text-sm font-medium transition-all ${
            activeFilters.some(f => f.value === filter.value)
              ? 'bg-[#142240] text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {filter.label}
          {activeFilters.some(f => f.value === filter.value) && (
            <X className="ml-2 h-4 w-4" />
          )}
        </button>
      ))}
    </div>
  );
};

export default TeamFilter;