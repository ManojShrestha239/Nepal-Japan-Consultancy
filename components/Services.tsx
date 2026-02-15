import React from 'react';
import { ArrowRight, GraduationCap, Languages, Briefcase, FileText, Plane } from 'lucide-react';
import { ServiceItem } from '../types';

const SERVICES: ServiceItem[] = [
  {
    icon: GraduationCap,
    title: 'Student Visa',
    description: 'End-to-end guidance for university and language school applications, ensuring all documentation meets Japanese standards.',
    colorClass: 'text-primary',
    bgHoverClass: 'bg-primary'
  },
  {
    icon: Languages,
    title: 'Language Classes',
    description: 'Intensive Japanese language preparation (NAT/JLPT) with native instructors to get you ready for life in Japan.',
    colorClass: 'text-secondary',
    bgHoverClass: 'bg-secondary'
  },
  {
    icon: Briefcase,
    title: 'Work Visa (SSW)',
    description: 'Support for Specified Skilled Worker (SSW) visa applicants, connecting you with reputable employers.',
    colorClass: 'text-gray-800',
    bgHoverClass: 'bg-gray-800'
  },
  {
    icon: FileText,
    title: 'Documentation',
    description: 'Error-free translation and document preparation services to maximize your COE approval chances.',
    colorClass: 'text-red-400',
    bgHoverClass: 'bg-red-400'
  },
  {
    icon: Plane,
    title: 'Pre-Departure',
    description: 'Briefing sessions on Japanese culture, airport pickup arrangements, and accommodation assistance.',
    colorClass: 'text-blue-400',
    bgHoverClass: 'bg-blue-400'
  }
];

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">Our Expertise</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Comprehensive Services</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">We guide you through every step of the process, ensuring a smooth transition from Nepal to Japan.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <div key={index} className="relative group h-full">
              <div className={`absolute inset-0 ${service.bgHoverClass} rounded-2xl transform translate-x-2 translate-y-2 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform`}></div>
              <div className="relative h-full bg-white border border-gray-200 rounded-2xl p-8 flex flex-col items-start hover:border-gray-300 transition-colors">
                <service.icon className={`mb-4 ${service.colorClass}`} size={40} />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-6 flex-grow">{service.description}</p>
                <a href="#contact" className={`${service.colorClass} font-semibold flex items-center gap-2 group-hover:gap-3 transition-all`}>
                  Learn more <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;