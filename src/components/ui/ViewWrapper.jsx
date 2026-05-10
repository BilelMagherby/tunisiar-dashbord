import React from 'react';
import { motion } from 'framer-motion';

const ViewWrapper = ({ children, title }) => {
  return (
    <motion.div
      key={title}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="p-6 space-y-6 w-full h-full"
    >
      {title && (
        <div className="mb-6">
          <h2 className="text-3xl font-black text-white tracking-tighter uppercase">{title}</h2>
          <div className="w-16 h-1 bg-tunisair-red mt-2 shadow-glow-red" />
        </div>
      )}
      {children}
    </motion.div>
  );
};

export default ViewWrapper;
