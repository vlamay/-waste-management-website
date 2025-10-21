'use client';

import { motion } from 'framer-motion';
import { Truck } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-cream to-cream-light py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-6 leading-tight">
              Prenájom kontajnerov<br />
              a likvidácia odpadu
            </h1>
            
            <ul className="space-y-3 mb-8 text-lg">
              <li className="flex items-center space-x-3">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <span className="font-semibold">RÝCHLO</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <span className="font-semibold">SPOĽAHLIVO</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <span className="font-semibold">BEZ STAROSTÍ</span>
              </li>
            </ul>
            
            <a href="#objednat" className="btn-primary inline-block">
              OBJEDNAŤ KONTAJNER
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <Truck className="w-full h-auto text-primary" size={400} />
            </div>
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
