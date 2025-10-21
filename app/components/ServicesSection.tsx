'use client';

import { motion } from 'framer-motion';
import { Trash2, Mountain, Hammer, Road, Recycle, Truck } from 'lucide-react';
import { SERVICES } from '@/lib/validation';

const iconMap: Record<string, any> = {
  container: Trash2,
  earth: Mountain,
  demolition: Hammer,
  roads: Road,
  recyclate: Recycle,
  truck: Truck,
};

export default function ServicesSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-primary to-primary-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-white mb-12">Naše služby</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.id];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all"
              >
                <Icon className="w-16 h-16 text-white mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-orange-100">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
