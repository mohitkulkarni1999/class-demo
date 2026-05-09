import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Star, CheckCircle, Users } from 'lucide-react';
import heroImg from '../assets/hero.png';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 lg:pt-0 overflow-hidden bg-[#fafbff]">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-full lg:w-2/3 h-full bg-gradient-to-l from-blue-50/50 to-transparent z-0" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-24 -left-24 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />

      {/* Floating Blobs for visual flair */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 w-4 h-4 bg-primary/20 rounded-full hidden lg:block"
      />
      <motion.div 
        animate={{ y: [0, 20, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/2 w-6 h-6 bg-secondary/20 rounded-full hidden lg:block"
      />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white shadow-sm border border-gray-100 rounded-full mb-8"
            >
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-ping" />
              <span className="text-sm font-bold text-gray-600 uppercase tracking-wider">Admissions Open 2026-27</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-[1.1] mb-6 sm:mb-8">
              Empowering Minds <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">For A Brighter</span> <br />
              Future
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-10 max-w-lg leading-relaxed font-medium">
              Join our elite coaching institute specializing in Class X, XI, and XII. Experience a journey of academic excellence and personal growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 mb-12">
              <button className="btn-primary flex items-center justify-center gap-3 text-lg py-5 px-10 shadow-xl shadow-primary/20 group">
                Start Learning <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white text-gray-900 border border-gray-200 px-10 py-5 rounded-xl font-bold hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2 text-lg shadow-sm">
                <BookOpen size={20} /> View Courses
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-10 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <Star size={20} className="fill-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Top Rated</p>
                  <p className="text-xs text-gray-500">Education Provider</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-green-600">
                  <CheckCircle size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Certified</p>
                  <p className="text-xs text-gray-500">Expert Faculty</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center text-secondary-dark">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">500+</p>
                  <p className="text-xs text-gray-500">Happy Students</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            {/* Image Container with modern masking/effects */}
            <div className="relative z-10 p-4 bg-white rounded-[2.5rem] shadow-2xl border border-gray-50">
              <div className="rounded-[2rem] overflow-hidden aspect-[4/5] lg:aspect-square">
                <img 
                  src={heroImg} 
                  alt="Modern Education" 
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-1000"
                />
              </div>

              {/* Floating Achievement Badge */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 -right-4 lg:-right-8 bg-white p-4 sm:p-6 rounded-3xl shadow-2xl border border-gray-50 hidden md:flex items-center gap-4 z-20"
              >
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-primary-dark">
                  <Star size={28} className="fill-primary-dark" />
                </div>
                <div>
                  <p className="text-2xl font-black text-gray-900">98%</p>
                  <p className="text-sm text-gray-500 font-bold">Passing Rate</p>
                </div>
              </motion.div>

              {/* Floating Profile Badge */}
              <motion.div 
                animate={{ x: [0, 15, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -left-8 bg-primary p-6 rounded-3xl shadow-2xl hidden md:block"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map((i) => (
                      <img key={i} src={`https://i.pravatar.cc/100?img=${i+20}`} className="w-10 h-10 rounded-full border-2 border-primary" alt="Student" />
                    ))}
                  </div>
                  <span className="text-white font-bold text-sm">+200 join today</span>
                </div>
                <p className="text-white/80 text-xs font-medium uppercase tracking-widest">Global Community</p>
              </motion.div>
            </div>

            {/* Decorative Background Circles */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-[40px] border-primary/5 rounded-full" />
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] border-[1px] border-dashed border-primary/20 rounded-full animate-spin-slow" />
          </motion.div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}} />
    </section>
  );
};

export default Hero;
