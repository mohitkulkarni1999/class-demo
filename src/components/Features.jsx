import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, Home, FileText, Compass, Star } from 'lucide-react';

const Features = () => {
  const features = [
    {
      title: 'Experienced Teaching',
      description: 'Our educators bring over a decade of expertise in their respective fields.',
      icon: <Users className="text-blue-600" />,
      bg: 'bg-blue-100'
    },
    {
      title: 'Personal Attention',
      description: 'Small batch sizes ensure every student gets the individual help they need.',
      icon: <UserCheck className="text-indigo-600" />,
      bg: 'bg-indigo-100'
    },
    {
      title: 'Home Tuition Support',
      description: 'Personalized learning at the comfort of your home for better focus.',
      icon: <Home className="text-amber-600" />,
      bg: 'bg-amber-100'
    },
    {
      title: 'Regular Tests',
      description: 'Weekly assessments to track progress and identify areas of improvement.',
      icon: <FileText className="text-emerald-600" />,
      bg: 'bg-emerald-100'
    },
    {
      title: 'Student Guidance',
      description: 'Career counseling and mentorship to help students choose the right path.',
      icon: <Compass className="text-rose-600" />,
      bg: 'bg-rose-100'
    },
    {
      title: 'Proven Results',
      description: 'Consistent track record of academic excellence since our inception.',
      icon: <Star className="text-yellow-600" />,
      bg: 'bg-yellow-100'
    }
  ];

  return (
    <section id="features" className="section-padding bg-accent/20">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3 lg:sticky lg:top-32 relative z-10">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Why Choose Us</h2>
            <h3 className="heading-lg mb-6">Features That Set Us Apart</h3>
            <p className="text-gray-600 text-lg mb-8">
              We go beyond traditional teaching methods to ensure holistic development and academic success for every student.
            </p>
            <div className="p-8 bg-white rounded-3xl shadow-xl border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center font-bold text-primary-dark">
                  <Star size={20} />
                </div>
                <p className="font-bold text-gray-900">Expert Mentorship</p>
              </div>
              <p className="text-sm text-gray-500 italic">
                "Our mission is to bridge the gap between learning and understanding through dedicated mentorship."
              </p>
            </div>
          </div>

          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-md border border-gray-50 hover:shadow-xl transition-all group"
              >
                <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform`}>
                  {React.cloneElement(feature.icon, { size: 28 })}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
