// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Settings, Cog } from 'lucide-react';

export default function Services() {
  return (
    <section className="bg-background text-text-color py-16">
      <header className="flex justify-center mb-12">
        <img src="/images/logo.png" alt="Twinpineelectric Logo" className="h-12" />
      </header>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        {['Service 1', 'Service 2', 'Service 3'].map((service, index) => {
          const Icon = [Wrench, Settings, Cog][index];
          return (
            <motion.div
              key={service}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <Icon className="text-accent w-12 h-12 mb-4" />
              <h3 className="font-heading text-xl font-semibold mb-2">{service}</h3>
              <p className="text-muted-color">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, pulvinar facilisis justo mollis.</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}