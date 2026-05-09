import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Users, Target } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Award size={24} />, label: 'Years Experience', value: '13+' },
    { icon: <Users size={24} />, label: 'Happy Students', value: '500+' },
    { icon: <Target size={24} />, label: 'Success Rate', value: '98%' },
  ];

  return (
    <section id="about" className="section-padding bg-accent/30">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=600" alt="Classroom" className="rounded-2xl shadow-lg h-64 w-full object-cover" />
              <div className="bg-primary p-8 rounded-2xl text-white text-center">
                <p className="text-4xl font-bold mb-2">98%</p>
                <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Success Rate</p>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="bg-secondary p-8 rounded-2xl text-primary-dark text-center">
                <p className="text-4xl font-bold mb-2">13+</p>
                <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Years of Excellence</p>
              </div>
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600" alt="Students" className="rounded-2xl shadow-lg h-64 w-full object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">About Our Institute</h2>
            <h3 className="heading-lg mb-6 text-gray-900">Empowering Students Through Quality Education</h3>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              At Premium Coaching Classes, we believe that every student has the potential to excel. We are dedicated to providing personalized coaching that caters to individual learning styles and academic goals.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                'Expert faculty with years of teaching experience',
                'Small batch sizes for personalized attention',
                'Comprehensive study material and regular testing',
                'Focus on conceptual clarity and exam performance',
                'Dedicated support for Home Tuition'
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary">
                    <CheckCircle2 size={18} />
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-gray-200">
              {stats.map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/5 text-primary mb-3">
                    {stat.icon}
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-[10px] sm:text-xs text-gray-500 uppercase font-bold tracking-tighter">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
