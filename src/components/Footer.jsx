import React from 'react';
import { Share2, MessageSquare, Globe, Users, ArrowUp } from 'lucide-react';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <span className="text-2xl font-bold">
              Modern<span className="text-secondary"> Classes</span>
            </span>
            <p className="text-gray-400 leading-relaxed">
              Leading the way in quality education . We are committed to nurturing the academic growth of every student.
            </p>
            <div className="flex gap-4">
              {[Share2, MessageSquare, Globe, Users].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-primary-dark transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-12 after:h-1 after:bg-secondary">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Courses', 'Features', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={item.toLowerCase()} smooth={true} className="text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-secondary rounded-full group-hover:w-3 transition-all" /> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-12 after:h-1 after:bg-secondary">Courses</h4>
            <ul className="space-y-4">
              {['Class X Board', 'Class XI Commerce', 'Class XII Commerce', 'Arts Specialized', 'Home Tuition'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-secondary rounded-full group-hover:w-3 transition-all" /> {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-12 after:h-1 after:bg-secondary">Newsletter</h4>
            <p className="text-gray-400 mb-6 text-sm">Subscribe to get updates on new batches and admissions.</p>
            <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
              <input type="email" placeholder="Email Address" className="bg-transparent border-none outline-none px-4 py-2 w-full text-white" />
              <button className="bg-secondary text-primary-dark px-4 py-2 rounded-lg font-bold hover:bg-secondary-dark transition-all">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            © 2026 Modern Coaching Classes. All rights reserved.
          </p>
          <div className="flex gap-8 text-gray-500 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-12 h-12 bg-primary rounded-full flex items-center justify-center hover:bg-primary-dark transition-all shadow-xl"
          >
            <ArrowUp size={24} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
