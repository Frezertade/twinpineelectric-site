// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-background text-text-color font-body">
      <div className="max-w-6xl mx-auto px-6 py-16 flex items-center justify-between">
        <div className="w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <img src="/images/logo.png" alt="Twinpineelectric Logo" className="w-32" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl font-heading mb-4 color-primary"
          >
            Twinpineelectric
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl color-secondary mb-6"
          >
            Professional electrician Services
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex space-x-4"
          >
            <a href="#services" className="px-6 py-3 bg-color-accent text-white rounded-md shadow-md hover:bg-color-secondary transition duration-300">
              Our Services
            </a>
            <a href="#contact" className="px-6 py-3 border border-color-accent text-color-accent rounded-md shadow-md hover:bg-color-accent hover:text-white transition duration-300">
              Contact Us
            </a>
          </motion.div>
        </div>
        <div className="w-1/2 flex justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="w-64 h-64 bg-color-primary rounded-full flex items-center justify-center shadow-lg"
          >
            <Wrench size={48} className="text-white" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}