import { z } from 'zod';

const phoneRegex = /^\+421\d{9}$/;

export const bookingSchema = z.object({
  containerType: z.string().min(1, 'Vyberte typ kontajnera'),
  wasteType: z.string().min(1, 'Vyberte typ odpadu'),
  customerName: z.string().min(2, 'Meno musí obsahovať minimálne 2 znaky').max(100),
  companyName: z.string().max(200).optional(),
  ico: z.string().max(20).optional(),
  phone: z.string().regex(phoneRegex, 'Neplatné telefónne číslo (+421XXXXXXXXX)'),
  email: z.string().email('Neplatný email').max(100),
  address: z.string().min(5, 'Zadajte platnú adresu').max(300),
  deliveryDate: z.string().min(1, 'Vyberte dátum'),
  deliveryTime: z.string().min(1, 'Vyberte čas'),
  notes: z.string().max(1000).optional(),
  gdprConsent: z.boolean().refine(val => val === true, 'Musíte súhlasiť so spracovaním údajov')
});

export const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(100),
  phone: z.string().regex(phoneRegex).optional(),
  subject: z.string().min(3).max(200),
  message: z.string().min(10).max(2000),
  gdprConsent: z.boolean().refine(val => val === true, 'Musíte súhlasiť so spracovaním údajov')
});

export type BookingFormData = z.infer<typeof bookingSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;

export const CONTAINER_TYPES = [
  { value: '3m3', label: '3 m³ kontajner', price: '180-350 EUR' },
  { value: '5m3', label: '5 m³ kontajner (klasický)', price: '210-400 EUR' },
  { value: '7m3', label: '7 m³ kontajner (veľký)', price: '240-430 EUR' },
  { value: '10m3', label: '10 m³ kontajner (maxi)', price: '270-440 EUR' },
  { value: '15m3', label: '15 m³ Big Bag', price: '480-860 EUR' },
  { value: 'hydraulic', label: 'S hydraulickou rukou', price: '240-430 EUR' },
];

export const WASTE_TYPES = [
  { value: 'mixed', label: 'Zmiešaný komunálny odpad' },
  { value: 'construction', label: 'Stavebný odpad' },
  { value: 'wood', label: 'Drevený odpad' },
  { value: 'metal', label: 'Kovový odpad' },
  { value: 'green', label: 'Zelený odpad' },
  { value: 'inert', label: 'Inertný odpad' },
];

export const SERVICES = [
  {
    id: 'container',
    title: 'Odvoz odpadu, prenájom kontajnerov a likvidácia skládok',
    description: 'Komplexné služby s kontajnermi všetkých veľkostí.',
  },
  {
    id: 'earth',
    title: 'Odvoz a dovoz zeminy',
    description: 'Profesionálny odvoz prebytočnej zeminy.',
  },
  {
    id: 'demolition',
    title: 'Búracie, zemné a výkopové práce',
    description: 'Búracie práce s modernou technikou.',
  },
  {
    id: 'roads',
    title: 'Úprava ciest, chodníkov a plôch',
    description: 'Stavba a rekonštrukcia ciest a chodníkov.',
  },
  {
    id: 'recyclate',
    title: 'Zásypový materiál - recyklát',
    description: 'Ekologický zásypový materiál.',
  },
  {
    id: 'truck',
    title: 'Auto s hydraulickou rukou',
    description: 'Preprava ťažkých predmetov.',
  },
];
