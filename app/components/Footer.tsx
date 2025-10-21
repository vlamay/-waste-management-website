import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-primary">Waste Management</h3>
            <p className="text-gray-300">
              Profesionálne služby v oblasti nakladania s odpadmi a prenájmu kontajnerov.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Kontakt</h3>
            <div className="space-y-3">
              <a href="tel:+421123456789" className="flex items-center space-x-2 hover:text-primary">
                <Phone className="w-4 h-4" />
                <span>+421 123 456 789</span>
              </a>
              <a href="mailto:info@wastemanagement.sk" className="flex items-center space-x-2 hover:text-primary">
                <Mail className="w-4 h-4" />
                <span>info@wastemanagement.sk</span>
              </a>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span>Hlavná 123<br />010 01 Žilina</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Rýchle odkazy</h3>
            <ul className="space-y-2">
              <li><Link href="/o-nas" className="hover:text-primary">O nás</Link></li>
              <li><Link href="/sluzby" className="hover:text-primary">Služby</Link></li>
              <li><Link href="/kontakt" className="hover:text-primary">Kontakt</Link></li>
              <li><Link href="/gdpr" className="hover:text-primary">Ochrana údajov</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Waste Management. Všetky práva vyhradené.</p>
        </div>
      </div>
    </footer>
  );
}
