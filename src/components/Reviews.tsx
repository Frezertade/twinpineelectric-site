// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Settings, Cog } from 'lucide-react';

export default function Reviews() {
  return (
    <section className="bg-background text-text-color py-16 px-8 space-y-12">
      <header className="flex items-center justify-center">
        <img src="/images/logo.png" alt="Twinpineelectric Logo" className="h-16" />
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            className="bg-white shadow-lg rounded-lg p-6 border-l-4 border-color-accent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div className="flex items-center mb-4">
              <Wrench className="text-color-primary mr-2" />
              <h3 className="text-lg font-heading font-medium">{testimonial.name}</h3>
            </div>
            <p className="text-muted-color mb-4">{testimonial.position}</p>
            <p className="text-body font-body">{testimonial.message}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "John Doe",
    position: "Homeowner",
    message: "Twinpineelectric provided exceptional service when installing new lighting fixtures in our home. Their attention to detail and professionalism were outstanding.",
  },
  {
    name: "Jane Smith",
    position: "Business Owner",
    message: "The team at Twinpineelectric was fantastic. They quickly resolved our electrical issues, allowing us to get back to business without delay.",
  },
  {
    name: "Robert Johnson",
    position: "Property Manager",
    message: "We rely on Twinpineelectric for all our electrical maintenance needs. They are dependable, skilled, and always deliver top-notch service.",
  },
  {
    name: "Emily Davis",
    position: "Residential Client",
    message: "Highly recommend Twinpineelectric! They upgraded our electrical panel with minimal disruption and great care.",
  },
  {
    name: "Michael Brown",
    position: "Contractor",
    message: "Working with Twinpineelectric has been a breeze. They're knowledgeable and always ready to tackle any project we have.",
  },
];