// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Navigation } from 'lucide-react';

export default function LocationMap() {
  return (
    <section className="bg-background py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <img src="/images/logo.png" alt="Twinpineelectric Logo" className="h-12" />
          <h1 className="text-3xl font-heading font-bold text-color-primary">Find Us</h1>
        </header>
        <motion.div
          className="rounded-lg overflow-hidden shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <iframe
            title="Twinpineelectric Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345093747!2d144.95373531590442!3d-37.81720974202178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5779f9af8e0d2d3!2sRialto%20Towers!5e0!3m2!1sen!2sau!4v1614310015176!5m2!1sen!2sau"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
          ></iframe>
        </motion.div>
        <div className="mt-8 flex items-center space-x-4">
          <MapPin className="w-6 h-6 text-color-secondary" />
          <p className="text-color-text font-body">Address: 123 Electric St, Twinpines, CA</p>
        </div>
        <div className="mt-4 flex items-center space-x-4">
          <Clock className="w-6 h-6 text-color-secondary" />
          <p className="text-color-text font-body">Hours: Mon-Fri, 9am - 5pm</p>
        </div>
        <motion.button
          className="mt-8 px-6 py-3 bg-color-accent text-white font-body font-semibold rounded-lg shadow hover:bg-yellow-500 transition-colors"
          whileHover={{ scale: 1.05 }}
        >
          <Navigation className="inline-block w-5 h-5 mr-2" />
          Get Directions
        </motion.button>
      </div>
    </section>
  );
}