import React from 'react';
import { GraduationCap, Briefcase, ShieldCheck, Landmark, BadgeCheck, Cpu } from 'lucide-react';
import { FeatureItem } from '../types';

const FEATURES: FeatureItem[] = [
  {
    icon: GraduationCap,
    title: 'Quality Education',
    description: 'World-class universities with affordable tuition fees and generous scholarship programs for international students.',
    iconColorClass: 'text-secondary',
    iconBgClass: 'bg-blue-50'
  },
  {
    icon: Briefcase,
    title: 'High-Paying Jobs',
    description: 'Part-time work allowance (28hrs/week) for students and high demand for skilled professionals.',
    iconColorClass: 'text-primary',
    iconBgClass: 'bg-red-50'
  },
  {
    icon: ShieldCheck,
    title: 'Safety & Security',
    description: 'Consistently ranked as one of the safest countries in the world with extremely low crime rates.',
    iconColorClass: 'text-green-600',
    iconBgClass: 'bg-green-50'
  },
  {
    icon: Landmark,
    title: 'Rich Culture',
    description: 'Immerse yourself in a unique blend of ancient traditions and cutting-edge modern lifestyle.',
    iconColorClass: 'text-purple-600',
    iconBgClass: 'bg-purple-50'
  },
  {
    icon: BadgeCheck,
    title: 'PR Opportunities',
    description: 'Clear pathways to Permanent Residency for skilled workers and graduates who contribute to society.',
    iconColorClass: 'text-orange-600',
    iconBgClass: 'bg-orange-50'
  },
  {
    icon: Cpu,
    title: 'Technology Hub',
    description: 'Be at the forefront of technological innovation and gain experience in advanced industries.',
    iconColorClass: 'text-teal-600',
    iconBgClass: 'bg-teal-50'
  },
];

const WhyChoose: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">Opportunities Await</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Why Choose Japan?</h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => (
            <div 
              key={index} 
              className="group bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30 transition-all duration-300"
            >
              <div className={`w-14 h-14 ${feature.iconBgClass} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`${feature.iconColorClass}`} size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;