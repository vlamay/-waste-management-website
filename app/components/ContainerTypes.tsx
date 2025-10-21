'use client';

import { motion } from 'framer-motion';
import { Container } from 'lucide-react';
import { CONTAINER_TYPES } from '@/lib/validation';

export default function ContainerTypes() {
  return (
    <section className="py-16 bg-gradient-to-br from-primary to-primary-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          Typy kontajnerov
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CONTAINER_TYPES.map((container, index) => (
            <motion.div
              key={container.value}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all group"
            >
              <Container className="w-16 h-16 text-white mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-white mb-2">{container.label}</h3>
              <p className="text-2xl font-bold text-orange-100">{container.price}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="#objednat" className="btn-secondary inline-block">
            Objednať kontajner
          </a>
        </div>
      </div>
    </section>
  );
}
