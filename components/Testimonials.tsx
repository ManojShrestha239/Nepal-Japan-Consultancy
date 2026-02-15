import React from 'react';
import { Quote, Star } from 'lucide-react';
import { TestimonialItem } from '../types';

const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Sita Sharma',
    role: 'Student in Tokyo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrQRhsMxNLwq4HyxI1fmNjAVCNMjTCkn91earY7fWP2cRaVOXByDxQZLklVlqeRnUv7HkobpdQWP7Xhkn2N7jsdbF3vzIypihh8fLSbmQ-NHy3NqqbVqhDXkKrc6pa_DNAMOPonS-CJPhLbjr4Fs44Gmeo70K3l4rPMVrDf7M4vqJvvpnfQKKtmU5q9hMOvKBnZIjVNpvvsc6SQw6X5EPFXw-YCrfb4XiEtgJK2E4aEJFdqxCjmalqLeDDw00Vxxjgh4isGbNkTtA',
    quote: "The guidance I received was exceptional. From language classes to visa processing, everything was handled professionally. I'm now happily studying at Tokyo University.",
    rating: 5
  },
  {
    name: 'Ramesh KC',
    role: 'Working in Osaka',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBue4LWe4oEqn02T1kOudXCjcOeVIg7uP1q7F8Qia4NzGvIxI88AXNaKHnqSGa-8ct9SxlNgeHcpWV1g0xzoMGSFrfjzo05hV9QNYN5kqS4YeTbP_1JyuF8R2_28P0BrPxppspIqQbowko5RAGgLPq9fLFS4R7l9SQjnUvGqKs-WKO8galuVW_a7R1tabaQ4bhwAWGJshZ4R4szgrMMnXV4SYd_jE1AAyH2iC-w9Dh-hEYHwROFEYkypEZe6wtwm3-NwzMHe4LC4ro',
    quote: "I was worried about my gap year, but the counselors helped me prepare a strong profile. The JLPT preparation classes were top-notch.",
    rating: 4.5
  },
  {
    name: 'Anjali Gurung',
    role: 'Student in Fukuoka',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCzRLu_v6cFBOIzJbcLgdqkcHBq2ysEO-hwPD9zJAwr_8bskN78KZpcNg04c1n-JKmlQQFeVGz_Pm0sgdu_CtwimYtPE5ZtnCJ-rGcSWXPNRKIq3uj50XXQEFu_WW9JOcAHmGuJpPZlppliyWuNU6Wu_2vxkIdrl-QMPw1uiViGQuYXYa6nFSC6jCnSaGeprN48JyDVJfJytIx0Ji84ml7yePP7uDPCjYxPjjxIS4v_cYS4zyvTjV-b6qH7MKiPKtQjUdi-0jS4-Q',
    quote: "Highly recommended! They not only helped with the visa but also arranged my accommodation in Japan. Truly the best consultancy in town.",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Success Stories</h2>
          <p className="mt-4 text-gray-600">Hear from our students living their dream in Japan.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <div key={index} className="bg-background-light p-8 rounded-2xl border border-gray-100 relative">
              <Quote className="text-primary/10 absolute top-4 right-4" size={60} />
              
              <div className="flex items-center gap-4 mb-6">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-primary" />
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>

              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < Math.floor(t.rating) ? "currentColor" : i < t.rating ? "url(#half)" : "none"} 
                    className={i < Math.ceil(t.rating) ? "text-yellow-400" : "text-gray-300"}
                  />
                ))}
              </div>

              <p className="text-gray-600 italic">"{t.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;