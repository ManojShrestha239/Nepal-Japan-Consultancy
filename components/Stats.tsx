import React from 'react';
import { StatItem } from '../types';

const STATS: StatItem[] = [
  { value: '5+', label: 'Years of Experience', colorClass: 'text-secondary' },
  { value: '1200+', label: 'Students Successfully Sent', colorClass: 'text-primary' },
  { value: '98%', label: 'Visa Success Rate', colorClass: 'text-secondary' },
];

const Stats: React.FC = () => {
  return (
    <section className="py-12 bg-white border-y border-gray-100" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {STATS.map((stat, index) => (
            <div key={index} className="text-center px-4 py-4">
              <h3 className={`text-5xl font-bold mb-2 ${stat.colorClass}`}>{stat.value}</h3>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;