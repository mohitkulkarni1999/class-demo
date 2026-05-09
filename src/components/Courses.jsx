import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Paintbrush, BookOpen } from 'lucide-react';

const Courses = () => {
  const courses = [
    {
      title: 'Class X',
      description: 'Foundational coaching for all subjects focusing on board exam excellence and conceptual strong base.',
      icon: <GraduationCap size={32} />,
      color: 'bg-blue-500',
      tag: 'Secondary'
    },
    {
      title: 'Class XI Commerce',
      description: 'In-depth coverage of Accountancy, Economics, and Business Studies to build a career in finance.',
      icon: <Briefcase size={32} />,
      color: 'bg-indigo-500',
      tag: 'Higher Secondary'
    },
    {
      title: 'Class XII Commerce',
      description: 'Intensive board prep with focus on scoring high and preparing for professional entrance exams.',
      icon: <BookOpen size={32} />,
      color: 'bg-primary',
      tag: 'Board Specialized'
    },
    {
      title: 'Arts Subjects',
      description: 'Comprehensive coaching for Psychology, Sociology, Political Science, and more for Arts students.',
      icon: <Paintbrush size={32} />,
      color: 'bg-secondary-dark',
      tag: 'Creative Streams'
    }
  ];

  return (
    <section id="courses" className="section-padding bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Our Courses</h2>
          <h3 className="heading-lg mb-6">Expert Coaching for Every Level</h3>
          <p className="text-gray-600 text-lg">
            We provide specialized coaching tailored to the needs of students in secondary and higher secondary levels, ensuring they are well-prepared for their academic journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card group cursor-pointer border-t-4 border-t-primary/20 hover:border-t-primary"
            >
              <div className={`w-16 h-16 ${course.color} text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                {course.icon}
              </div>
              <span className="text-xs font-bold text-primary bg-primary/5 px-3 py-1 rounded-full mb-4 inline-block">
                {course.tag}
              </span>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">{course.title}</h4>
              <p className="text-gray-600 mb-8 line-clamp-3">
                {course.description}
              </p>
              <button className="flex items-center gap-2 font-bold text-primary group-hover:gap-4 transition-all">
                Enroll Now <BookOpen size={18} />
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 sm:p-10 bg-primary rounded-3xl text-white text-center flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h4 className="text-2xl sm:text-3xl font-bold mb-2">Looking for Home Tutoring?</h4>
            <p className="text-primary-light opacity-90 text-base sm:text-lg">We provide personalized home tutors for all subjects and classes.</p>
          </div>
          <button className="btn-secondary whitespace-nowrap text-base sm:text-lg px-8 sm:px-10 w-full md:w-auto">
            Enquire for Home Tutor
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;
