import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { sendContactMessage } from '../services/email';

const router = Router();
const prisma = new PrismaClient();

const contactSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string(),
  message: z.string(),
  gdprConsent: z.boolean()
});

router.post('/', async (req, res) => {
  try {
    const validatedData = contactSchema.parse(req.body);

    const contact = await prisma.contact.create({
      data: validatedData
    });

    await sendContactMessage(contact);

    res.json({
      success: true,
      message: 'Správa odoslaná'
    });

  } catch (error) {
    console.error('Contact error:', error);
    res.status(400).json({
      success: false,
      message: 'Chyba pri odoslaní správy'
    });
  }
});

export default router;
