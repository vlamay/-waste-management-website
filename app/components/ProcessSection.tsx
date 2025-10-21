'use client';

import { motion } from 'framer-motion';
import { Phone, Container, Home, Package, Truck } from 'lucide-react';

const steps = [
  { icon: Phone, title: 'Kontaktujte nášho dispečera', number: 1 },
  { icon: Container, title: 'Zvoľte si veľkosť a typ kontajnera', number: 2 },
  { icon: Home, title: 'Kontajner vám pristavíme', number: 3 },
  { icon: Package, title: 'Naplníte kontajner a kontaktujete nás', number: 4 },
  { icon: Truck, title: 'Všetok odpad odvezieme', number: 5 },
];

export default function ProcessSection() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-dark mb-12">POSTUP</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-primary rounded-2xl p-6 text-center hover:shadow-orange-glow transition-all">
                <div className="absolute -top-3 -right-3 w-10 h-10 bg-primary-dark rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{step.number}</span>
                </div>
                
                <step.icon className="w-16 h-16 text-white mx-auto mb-4" />
                <p className="text-white font-semibold text-sm">{step.title}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-1 bg-primary transform -translate-y-1/2">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-t-transparent border-l-4 border-l-primary border-b-4 border-b-transparent"></div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
