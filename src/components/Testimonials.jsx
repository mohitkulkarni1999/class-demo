import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Alex J.',
      role: 'Class XII Commerce',
      text: 'Premium classes provided me the best environment for my board exams. The personalized attention in Accountancy was a game changer for me.',
      img: 'https://i.pravatar.cc/150?u=aditya'
    },
    {
      name: 'Sarah M.',
      role: 'Parent of Class X Student',
      text: 'We saw a significant improvement in our daughter\'s confidence and grades after joining. The regular tests and feedback kept us updated.',
      img: 'https://i.pravatar.cc/150?u=priya'
    },
    {
      name: 'David L.',
      role: 'Class XI Arts',
      text: 'The teachers here don\'t just teach, they mentor. The study materials provided for Arts subjects were very comprehensive and easy to understand.',
      img: 'https://i.pravatar.cc/150?u=rahul'
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-primary relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our Students Say</h3>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Real stories from students and parents who have experienced the Premium difference.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 relative"
            >
              <div className="absolute -top-4 -right-4 bg-secondary text-primary-dark p-3 rounded-2xl shadow-lg">
                <Quote size={24} />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} className="fill-secondary text-secondary" />
                ))}
              </div>
              
              <p className="text-white/90 text-lg italic mb-8 leading-relaxed">
                "{t.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full border-2 border-secondary" />
                <div>
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <p className="text-white/60 text-sm">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
