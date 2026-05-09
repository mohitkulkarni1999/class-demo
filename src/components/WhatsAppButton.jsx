import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/1234567890"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[90] bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-[#128C7E] transition-all group"
    >
      <div className="absolute -top-12 right-0 bg-white text-gray-800 px-4 py-2 rounded-lg text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
        Chat with us!
        <div className="absolute bottom-[-6px] right-5 w-3 h-3 bg-white rotate-45" />
      </div>
      <MessageCircle size={24} className="md:w-8 md:h-8" />
    </motion.a>
  );
};

export default WhatsAppButton;
