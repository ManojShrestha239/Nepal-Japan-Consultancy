import React from 'react';
import { MapPin, Phone, Mail, Facebook, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-b border-gray-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Start Your Journey Today</h2>
            <p className="text-gray-400 mb-8">Fill out the form below and our expert counselors will get back to you within 24 hours.</p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                  <input type="tel" placeholder="98XXXXXXXX" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input type="email" placeholder="john@example.com" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Service Interested In</label>
                <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors">
                  <option>Student Visa</option>
                  <option>Work Visa (SSW)</option>
                  <option>Language Class</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea rows={4} placeholder="Tell us about your educational background..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"></textarea>
              </div>
              
              <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-lg transition-colors shadow-lg shadow-primary/20">
                Book Free Consultation
              </button>
            </form>
          </div>

          {/* Info & Map */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Visit Our Office</h3>
              <div className="flex items-start gap-4 text-gray-400 mb-4">
                <MapPin className="text-primary mt-1 shrink-0" size={20} />
                <p>Putalisadak, Kathmandu 44600,<br />Opposite to Kumari Bank, 2nd Floor<br />Nepal</p>
              </div>
              <div className="flex items-center gap-4 text-gray-400 mb-4">
                <Phone className="text-primary shrink-0" size={20} />
                <p>+977 1-4XXXXXX | +977 98XXXXXXXX</p>
              </div>
              <div className="flex items-center gap-4 text-gray-400">
                <Mail className="text-primary shrink-0" size={20} />
                <p>info@nepaljapanconsultancy.com</p>
              </div>
            </div>

            <div className="w-full h-64 bg-gray-800 rounded-xl overflow-hidden relative group cursor-pointer">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_AajIwqWeqNRc9_Bmx0qiyplwm5i42oUwWWzxA9-w6XHOi-NbmO6sMYfURrZgNQNJBm-cx_FkAxjOB7T9d53MdOOAbxoI82hrJ1jheM5BlDmqj64vPlc2rx4GWRMohu0CDcoLF1ZW0T8jVxe9wBByRb-d7x3sIiRivRcY_GlNxvFrfVP48_bCwTuEeuvGCXYXyp5Ssjo7tnFNwnhngtjnJvNjLCdJmXrGJFfnY-BhJB80_p1yyLGQrNFVGjJpFexF7nsKAHYz6YI" 
                alt="Map Location" 
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-primary/90 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">View on Map</div>
              </div>
            </div>

            <div className="flex gap-4">
              {[Facebook, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors text-white">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; 2023 Nepal-Japan Consultancy. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;