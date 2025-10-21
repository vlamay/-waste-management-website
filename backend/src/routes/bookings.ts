import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { sendBookingConfirmation, sendAdminNotification } from '../services/email';

const router = Router();
const prisma = new PrismaClient();

const bookingSchema = z.object({
  containerType: z.string(),
  wasteType: z.string(),
  customerName: z.string(),
  companyName: z.string().optional(),
  ico: z.string().optional(),
  phone: z.string(),
  email: z.string().email(),
  address: z.string(),
  deliveryDate: z.string(),
  deliveryTime: z.string(),
  notes: z.string().optional(),
  gdprConsent: z.boolean()
});

router.post('/', async (req, res) => {
  try {
    const validatedData = bookingSchema.parse(req.body);

    const booking = await prisma.booking.create({
      data: {
        ...validatedData,
        status: 'PENDING'
      }
    });

    // Send confirmation emails
    await Promise.all([
      sendBookingConfirmation(booking),
      sendAdminNotification(booking)
    ]);

    res.status(201).json({
      success: true,
      bookingId: booking.id,
      message: 'Objednávka vytvorená'
    });

  } catch (error) {
    console.error('Booking error:', error);
    res.status(400).json({
      success: false,
      message: 'Chyba pri vytváraní objednávky'
    });
  }
});

router.get('/', async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100
    });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

export default router;
