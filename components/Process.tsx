import React from 'react';
import { MessageCircle, FileSearch, Send, CheckCircle2, Plane } from 'lucide-react';
import { StepItem } from '../types';

const STEPS: StepItem[] = [
  { icon: MessageCircle, title: 'Counseling', description: 'Free initial consultation to understand your goals and eligibility.', stepNumber: 1 },
  { icon: FileSearch, title: 'Preparation', description: 'Language classes and document collection for application.', stepNumber: 2 },
  { icon: Send, title: 'Application', description: 'Applying for COE (Certificate of Eligibility) to Japanese Immigration.', stepNumber: 3 },
  { icon: CheckCircle2, title: 'Visa Grant', description: 'Receiving COE and getting the visa stamped at the embassy.', stepNumber: 4 },
  { icon: Plane, title: 'Fly to Japan', description: 'Pre-departure orientation and flight to your new life.', stepNumber: 5 },
];

const Process: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Your Roadmap to Success</h2>
          <p className="mt-4 text-gray-600">Simple 5-step process to reach your dream destination.</p>
        </div>

        <div className="relative">
          {/* Progress Bar (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0"></div>
          <div className="hidden md:block absolute top-1/2 left-0 w-3/4 h-1 bg-gradient-to-r from-primary to-primary/20 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
            {STEPS.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg mb-6 transition-transform group-hover:scale-110 ${
                  index < 4 ? 'bg-primary text-white shadow-primary/30' : 
                  index === 4 ? 'bg-white border-4 border-primary text-primary' : 'bg-gray-100 border border-gray-300 text-gray-400'
                }`}>
                   <step.icon size={28} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.stepNumber}. {step.title}</h3>
                <p className="text-sm text-gray-500 px-2">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;