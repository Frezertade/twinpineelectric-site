// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';

export default function BeforeAfter() {
  return (
    <section className="bg-background text-text-color font-body space-y-8 py-16 px-8">
      <header className="flex items-center justify-between mb-12">
        <img src="/images/logo.png" alt="Twinpineelectric Logo" className="h-12" />
        <h1 className="text-3xl font-heading text-color-primary">Twinpineelectric</h1>
      </header>

      <motion.div
        className="relative flex justify-center items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        aria-label="Before and After Image Comparison"
      >
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/path/to/before-image.jpg)' }}></div>
        <div className="absolute inset-0 bg-cover bg-center overflow-hidden" style={{ width: '50%', backgroundImage: 'url(/path/to/after-image.jpg)' }}>
          <div className="h-full bg-gradient-to-r from-transparent to-background"></div>
        </div>
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
          <motion.div
            className="bg-accent w-1 h-full"
            initial={{ x: '-50%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>

      <div className="flex justify-center items-center space-x-4">
        <button className="flex items-center space-x-2 px-4 py-2 bg-color-primary text-white rounded-lg hover:bg-color-secondary transition">
          <Wrench className="w-5 h-5" />
          <span>Explore Our Services</span>
        </button>
      </div>
    </section>
  );
}