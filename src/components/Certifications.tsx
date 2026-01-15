// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Settings, Hammer } from 'lucide-react';

export default function CertificationsCarousel() {
  return (
    <section className="bg-background py-12">
      <div className="max-w-6xl mx-auto px-4">
        <header className="flex items-center justify-between mb-8">
          <img src="/images/logo.png" alt="Twinpineelectric Logo" className="h-14" />
          <h1 className="text-3xl font-bold text-color-secondary font-heading">Our Certifications</h1>
        </header>
        <motion.div 
          className="overflow-hidden relative"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ul className="flex space-x-4">
            <li className="flex-shrink-0 w-80 bg-white rounded-md shadow-lg p-6 text-center">
              <Wrench className="mx-auto mb-4 text-color-accent" size={40} />
              <h2 className="text-xl font-semibold text-color-primary">Licensed Electrician</h2>
              <p className="text-color-muted mt-2">Accredited for residential and commercial electrical services.</p>
            </li>
            <li className="flex-shrink-0 w-80 bg-white rounded-md shadow-lg p-6 text-center">
              <Settings className="mx-auto mb-4 text-color-accent" size={40} />
              <h2 className="text-xl font-semibold text-color-primary">Safety Certified</h2>
              <p className="text-color-muted mt-2">Certified for adherence to the highest safety standards.</p>
            </li>
            <li className="flex-shrink-0 w-80 bg-white rounded-md shadow-lg p-6 text-center">
              <Hammer className="mx-auto mb-4 text-color-accent" size={40} />
              <h2 className="text-xl font-semibold text-color-primary">Industry Expertise</h2>
              <p className="text-color-muted mt-2">Recognized for excellence in industry practices and innovation.</p>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}