import React from 'react';
import { ArrowRight, Video, CheckCircle, GraduationCap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-background-light">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent rounded-l-full opacity-50" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-8 animate-fade-in-up order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                #1 Consultancy in Kathmandu
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] tracking-tight">
              Your Gateway from <br />
              <span className="text-secondary">Nepal</span> to{' '}
              <span className="text-gradient">Japan</span>
              <span className="text-4xl align-middle ml-3 inline-block">🇳🇵 → 🇯🇵</span>
            </h1>

            <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
              Navigate your journey to the Land of the Rising Sun with confidence. We specialize in student visas, work permits, and language training with a proven track record.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="px-8 py-4 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl shadow-xl shadow-primary/20 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 group">
                Apply Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="px-8 py-4 bg-white text-gray-800 border border-gray-200 font-semibold rounded-xl hover:border-primary/50 hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                <Video size={20} className="text-primary" />
                Free Consultation
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-4 pt-4 text-sm text-gray-500">
              <div className="flex -space-x-3">
                <img
                  alt="Student 1"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHZHz3dy8oMuTrSfsc6WWQU7d4YvbA556xEqxETRTnV0_PvYatZlDUw29G9zF9inqd4qPccBwuK8LBL8ssdDzn_vS9YIpQhvbFdnJ3TgXmIBO8l7TgQbk8qL8lvwq4QtcUPrQZ-uVunIlY93t3nYtrPWvOsSR8_ab5HNmDAbBO0dYMTbFu1b-dMB93LHrhrCbWrvm-BPf7vGUFbyRDGeQSxEesLv6CbzLTNM-RxH2lMYaZTIsug7eZ-MhxcbVKfUD69yY-TgezyNM"
                />
                <img
                  alt="Student 2"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCATeeKUoH_WyRUSe7ia6heLkV6gSibascQrFRI0tVU5D7PtsAqhM-aledWJqe_bZQPEpO_JwuqZ0QCATOeObV_DXuk2vTOQN24H_gxJ-KQDjfW7wG2t2GgbOl9Ry_IIMqi4TlvOPs7q_hI-uIRTPmN8WYnj7Cb60Ndr8n_DjW_7fWbYifzoRi5MTcmLUF-c9MWYA5JX8JY8woBaDwOl79QXhrgtNq85EFXL84ttMEcqC6Wnoovo2zuBe2vrdTaJtLC3wvBHcNmZ3w"
                />
                <img
                  alt="Student 3"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu8ANdH2krkW32wn-EAY3sTRrc3-Toir0sD11soaLAGjhEjJVstrH1z19pX9ORwmNiVWgZs6alWH7t5P__h_C1D1v3BbOE-h5qVMeXGtdJx2_g3T3OcKGcfODNbhqCgFjFcN-f_aTxp_HGMhI4bsJzcVfOBEIrl-18bsuJY_F83UqtK2Vo6OJC3N0Fhy5lLKk0o9bScm-GJgtXwQdp9UxjUHOogmIoE40SwVodGhBpQqIVZvzIkbyrrny0r3IeGAxx6OTK8PSp8Mw"
                />
                <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                  +1k
                </div>
              </div>
              <p>
                Trusted by <span className="font-bold text-gray-900">1,200+</span> students
              </p>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative lg:h-[600px] w-full flex items-center justify-center order-1 lg:order-2">
            <div className="relative w-full h-full animate-float">
              <img
                alt="Japanese Temple"
                className="rounded-3xl shadow-2xl object-cover w-full h-[400px] lg:h-full transform rotate-2 hover:rotate-0 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmzee1S7wM0IixVbjcRisdN5P0RoR-WYbPW4-0WF1FEizERltFK--oEZ0Yupwv6-8uH7rFZc5DhsJw-bJxkE1VuLXhULkPqO0DGXYEX5VV90Iu1o9rnTkCBPGxoWaOK3a0xK6thidM-PBSqGG90pFFSybbmwIl5sn6sMKCccGeE--ZFUExnSusgQNZqZGSPkbYwvUzLmX2jCK5L4te-KcnEGjLCE8vkpvaNuvOBYLGORUU5FnsaKu1Wu_gqn1o5f_8xNlQ8OiW5WM"
              />
              
              {/* Floating Card 1 */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <CheckCircle className="text-green-600" size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Visa Status</p>
                    <p className="font-bold text-gray-900">Approved</p>
                  </div>
                </div>
              </div>

              {/* Floating Card 2 */}
              <div className="absolute top-12 -right-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <GraduationCap className="text-primary" size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">University</p>
                    <p className="font-bold text-gray-900">Accepted</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;