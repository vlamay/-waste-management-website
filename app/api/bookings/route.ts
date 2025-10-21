import { NextRequest, NextResponse } from 'next/server';
import { bookingSchema } from '@/lib/validation';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = bookingSchema.parse(body);

    // Send to backend API
    const response = await fetch(`${process.env.API_URL || 'http://localhost:4000'}/api/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validatedData),
    });

    if (!response.ok) {
      throw new Error('Backend API error');
    }

    const result = await response.json();

    return NextResponse.json({
      success: true,
      message: 'Objednávka bola úspešne vytvorená',
      data: result
    }, { status: 201 });

  } catch (error: any) {
    console.error('Booking API error:', error);
    
    return NextResponse.json({
      success: false,
      message: error.message || 'Chyba pri spracovaní objednávky'
    }, { status: 400 });
  }
}
