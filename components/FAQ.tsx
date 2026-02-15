import React from 'react';
import { FAQItem } from '../types';
import { ChevronDown } from 'lucide-react';

const FAQS: FAQItem[] = [
  {
    question: "What are the basic requirements to study in Japan?",
    answer: "Generally, you need to have completed +2 or equivalent education (12 years of schooling), have a basic Japanese language proficiency (N5/N4 level), and show financial capability to support your studies."
  },
  {
    question: "How much gap is accepted for a student visa?",
    answer: "Japan is relatively strict about education gaps. Ideally, a gap of less than 5 years is preferred. However, if you have valid work experience documents covering the gap, your chances are good."
  },
  {
    question: "Can I work while studying in Japan?",
    answer: "Yes! International students in Japan are allowed to work part-time for up to 28 hours per week during school terms and up to 40 hours per week during long vacations."
  }
];

const FAQ: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <details key={index} className="group bg-white rounded-lg shadow-sm border border-gray-200 p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <h2 className="text-lg font-medium text-gray-900 group-hover:text-primary transition-colors">
                  {faq.question}
                </h2>
                <span className="relative ml-1.5 h-5 w-5 flex-shrink-0">
                  <ChevronDown className="group-open:rotate-180 transition-transform duration-300" />
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-gray-700">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;