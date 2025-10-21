'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { contactSchema, ContactFormData } from '@/lib/validation';

export default function KontaktPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Chyba');
      alert('Správa odoslaná!');
      reset();
    } catch (error) {
      alert('Chyba pri odoslaní');
    }
  };

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-dark mb-12 text-center">Kontaktujte nás</h1>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-dark mb-6">Kontaktné údaje</h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-dark mb-1">Telefón</h3>
                  <a href="tel:+421123456789" className="text-dark-light hover:text-primary">
                    +421 123 456 789
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-dark mb-1">Email</h3>
                  <a href="mailto:info@wastemanagement.sk" className="text-dark-light hover:text-primary">
                    info@wastemanagement.sk
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-dark mb-1">Adresa</h3>
                  <p className="text-dark-light">
                    Hlavná 123<br />
                    010 01 Žilina
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-dark mb-1">Otváracie hodiny</h3>
                  <p className="text-dark-light">
                    Po-Pia: 7:00 - 17:00<br />
                    So: 8:00 - 12:00
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-container p-8">
            <h2 className="text-2xl font-bold text-dark mb-6">Napíšte nám</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <input {...register('name')} placeholder="Meno *" className="form-input" />
                {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
              </div>
              
              <div>
                <input {...register('email')} type="email" placeholder="Email *" className="form-input" />
                {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
              </div>
              
              <div>
                <input {...register('phone')} placeholder="Telefón (+421...)" className="form-input" />
                {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
              </div>
              
              <div>
                <input {...register('subject')} placeholder="Predmet *" className="form-input" />
                {errors.subject && <p className="text-red-600 text-sm mt-1">{errors.subject.message}</p>}
              </div>
              
              <div>
                <textarea {...register('message')} rows={5} placeholder="Správa *" className="form-input" />
                {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>}
              </div>
              
              <div className="flex items-start space-x-3">
                <input {...register('gdprConsent')} type="checkbox" className="mt-1 w-5 h-5" />
                <label className="text-sm text-dark-light">
                  Súhlasím so spracovaním osobných údajov *
                </label>
              </div>
              {errors.gdprConsent && <p className="text-red-600 text-sm">{errors.gdprConsent.message}</p>}
              
              <button type="submit" className="btn-primary w-full">
                Odoslať správu
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
