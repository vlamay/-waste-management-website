import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendBookingConfirmation(booking: any) {
  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #FF6B00, #E85D00); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0;">Waste Management</h1>
      </div>
      
      <div style="padding: 30px; background: #f5f5f5;">
        <h2 style="color: #2C2C2C;">Potvrdenie objednávky</h2>
        <p>Ďakujeme za vašu objednávku!</p>
        
        <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3>Detaily objednávky:</h3>
          <p><strong>Kontajner:</strong> ${booking.containerType}</p>
          <p><strong>Typ odpadu:</strong> ${booking.wasteType}</p>
          <p><strong>Dátum pristavenia:</strong> ${booking.deliveryDate} ${booking.deliveryTime}</p>
          <p><strong>Adresa:</strong> ${booking.address}</p>
        </div>
        
        <p>Kontaktujeme vás v najbližšom čase.</p>
        <p style="color: #666; font-size: 14px;">V prípade otázok nás kontaktujte na +421 123 456 789</p>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'info@wastemanagement.sk',
    to: booking.email,
    subject: 'Potvrdenie objednávky - Waste Management',
    html: emailHtml,
  });
}

export async function sendAdminNotification(booking: any) {
  const emailHtml = `
    <h2>Nová objednávka kontajnera</h2>
    <p><strong>Zákazník:</strong> ${booking.customerName}</p>
    <p><strong>Email:</strong> ${booking.email}</p>
    <p><strong>Telefón:</strong> ${booking.phone}</p>
    <p><strong>Kontajner:</strong> ${booking.containerType}</p>
    <p><strong>Odpad:</strong> ${booking.wasteType}</p>
    <p><strong>Adresa:</strong> ${booking.address}</p>
    <p><strong>Dátum:</strong> ${booking.deliveryDate} ${booking.deliveryTime}</p>
    ${booking.notes ? `<p><strong>Poznámka:</strong> ${booking.notes}</p>` : ''}
  `;

  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'info@wastemanagement.sk',
    to: process.env.ADMIN_EMAIL || 'admin@wastemanagement.sk',
    subject: `Nová objednávka - ${booking.customerName}`,
    html: emailHtml,
  });
}

export async function sendContactMessage(contact: any) {
  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'info@wastemanagement.sk',
    to: process.env.ADMIN_EMAIL || 'admin@wastemanagement.sk',
    subject: `Kontaktný formulár - ${contact.subject}`,
    html: `
      <h2>Nová správa z kontaktného formulára</h2>
      <p><strong>Meno:</strong> ${contact.name}</p>
      <p><strong>Email:</strong> ${contact.email}</p>
      ${contact.phone ? `<p><strong>Telefón:</strong> ${contact.phone}</p>` : ''}
      <p><strong>Predmet:</strong> ${contact.subject}</p>
      <p><strong>Správa:</strong></p>
      <p>${contact.message}</p>
    `,
  });
}
