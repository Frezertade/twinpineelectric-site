// @ts-nocheck
/* eslint-disable */
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Phone, Mail } from 'lucide-react';

export default function QuoteForm() {
  return (
    <section className="bg-background p-8 rounded-lg shadow-lg max-w-4xl mx-auto mt-10">
      <header className="flex items-center justify-between mb-6">
        <img src="/images/logo.png" alt="Twinpineelectric Logo" className="h-12" />
        <h2 className="text-3xl font-heading font-bold text-color-secondary">Request a Quote</h2>
      </header>
      <div className="flex flex-col md:flex-row gap-8">
        <form className="flex-1">
          <div className="flex flex-col gap-4">
            <motion.input
              type="text"
              placeholder="Full Name"
              className="p-3 border border-color-muted rounded focus:outline-none focus:border-color-primary"
              whileFocus={{ scale: 1.02 }}
            />
            <motion.input
              type="email"
              placeholder="Email Address"
              className="p-3 border border-color-muted rounded focus:outline-none focus:border-color-primary"
              whileFocus={{ scale: 1.02 }}
            />
            <motion.textarea
              placeholder="Your Message"
              className="p-3 border border-color-muted rounded focus:outline-none focus:border-color-primary h-32"
              whileFocus={{ scale: 1.02 }}
            />
            <motion.button
              type="submit"
              className="bg-color-accent text-white font-bold py-2 rounded hover:bg-color-primary transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              Submit
            </motion.button>
          </div>
        </form>
        <aside className="flex-1 text-color-muted">
          <div className="flex items-center gap-2 mb-3">
            <Phone className="text-color-secondary" />
            <span>(555) 123-4567</span>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <Mail className="text-color-secondary" />
            <span>info@twinpineelectric.com</span>
          </div>
          <div className="flex items-center gap-2">
            <Wrench className="text-color-secondary" />
            <span>Your trusted electrician partner!</span>
          </div>
        </aside>
      </div>
    </section>
  );
}