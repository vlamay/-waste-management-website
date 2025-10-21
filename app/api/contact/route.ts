import { NextRequest, NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validation';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = contactSchema.parse(body);

    const response = await fetch(`${process.env.API_URL || 'http://localhost:4000'}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validatedData),
    });

    if (!response.ok) {
      throw new Error('Backend API error');
    }

    return NextResponse.json({
      success: true,
      message: 'Správa bola odoslaná'
    }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: error.message || 'Chyba pri odoslaní správy'
    }, { status: 400 });
  }
}
