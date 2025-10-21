'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { bookingSchema, BookingFormData, CONTAINER_TYPES, WASTE_TYPES } from '@/lib/validation';

export default function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema)
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Chyba');

      alert('Objednávka odoslaná úspešne!');
      reset();
      setIsOpen(false);
    } catch (error) {
      alert('Chyba pri odoslaní');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-primary to-primary-dark rounded-lg shadow-2xl p-8"
        >
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-200 text-3xl"
          >
            <X className="w-8 h-8" />
          </button>

          <h2 className="text-3xl font-bold text-white mb-6 text-center">OBJEDNAŤ</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <select {...register('containerType')} className="form-input">
                <option value="">Vyberte možnosť *</option>
                {CONTAINER_TYPES.map(t => (
                  <option key={t.value} value={t.value}>{t.label} - {t.price}</option>
                ))}
              </select>
              {errors.containerType && <p className="text-white text-sm mt-1">{errors.containerType.message}</p>}
            </div>

            <div>
              <select {...register('wasteType')} className="form-input">
                <option value="">TYP ODPADU *</option>
                {WASTE_TYPES.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
              {errors.wasteType && <p className="text-white text-sm mt-1">{errors.wasteType.message}</p>}
            </div>

            <input
              {...register('customerName')}
              placeholder="Meno odberateľa / Spoločnosť *"
              className="form-input"
            />
            {errors.customerName && <p className="text-white text-sm mt-1">{errors.customerName.message}</p>}

            <div className="grid grid-cols-2 gap-4">
              <input {...register('companyName')} placeholder="Názov spoločnosti" className="form-input" />
              <input {...register('ico')} placeholder="IČO" className="form-input" />
            </div>

            <input
              {...register('phone')}
              placeholder="Telefónne číslo * (+421...)"
              className="form-input"
            />
            {errors.phone && <p className="text-white text-sm mt-1">{errors.phone.message}</p>}

            <input
              {...register('email')}
              type="email"
              placeholder="EMAIL *"
              className="form-input"
            />
            {errors.email && <p className="text-white text-sm mt-1">{errors.email.message}</p>}

            <input
              {...register('address')}
              placeholder="Miesto pristavenia * (Ulica č., PSČ, Mesto)"
              className="form-input"
            />
            {errors.address && <p className="text-white text-sm mt-1">{errors.address.message}</p>}

            <div className="grid grid-cols-2 gap-4">
              <input {...register('deliveryDate')} type="date" className="form-input" />
              <input {...register('deliveryTime')} type="time" className="form-input" />
            </div>

            <textarea
              {...register('notes')}
              placeholder="Poznámky (voliteľné)"
              rows={3}
              className="form-input"
            />

            <div className="flex items-start space-x-3">
              <input {...register('gdprConsent')} type="checkbox" className="mt-1 w-5 h-5" />
              <label className="text-white text-sm">
                SÚHLASÍM S VŠEOBECNÝMI OBCHODNÝMI PODMIENKAMI *
              </label>
            </div>
            {errors.gdprConsent && <p className="text-white text-sm">{errors.gdprConsent.message}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-white text-primary font-bold py-4 px-6 rounded-md hover:bg-gray-100 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'ODOSIELAM...' : 'OBJEDNAŤ'}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
