import { SERVICES } from '@/lib/validation';
import { Trash2, Mountain, Hammer, Road, Recycle, Truck } from 'lucide-react';

const iconMap: Record<string, any> = {
  container: Trash2,
  earth: Mountain,
  demolition: Hammer,
  roads: Road,
  recyclate: Recycle,
  truck: Truck,
};

export default function SluzbyPage() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-dark mb-12 text-center">Naše služby</h1>
        
        <div className="grid gap-12">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.id];
            return (
              <div key={service.id} className="bg-white rounded-lg shadow-container p-8">
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-12 h-12 text-primary" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-dark mb-4">{service.title}</h2>
                    <p className="text-dark-light text-lg mb-6">{service.description}</p>
                    
                    <a href="#objednat" className="btn-primary inline-block">
                      Objednať službu
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
