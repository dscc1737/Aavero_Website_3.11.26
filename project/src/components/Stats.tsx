import React from 'react';

const Stats = () => {
  return (
    <div className="bg-aavero py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <StatItem number="$500M" label="EV sponsored since 2025" />
          <StatItem number="5+" label="Years Experience" />
          <StatItem number="5+" label="Portfolio Companies" />
          <StatItem number="12" label="Investment Professionals" />
        </div>
      </div>
    </div>
  );
};

const StatItem = ({ number, label }: { number: string; label: string }) => (
  <div>
    <div className="text-3xl md:text-4xl font-bold text-white">{number}</div>
    <div className="mt-2 text-blue-200">{label}</div>
  </div>
);

export default Stats;