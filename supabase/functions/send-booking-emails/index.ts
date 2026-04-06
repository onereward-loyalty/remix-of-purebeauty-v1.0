const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')!
const OWNER_EMAIL = 'priyaspurebeauty@gmail.com'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { name, email, phone, service, date, time, location, message } = await req.json()

    if (!name || !email) {
      return new Response(JSON.stringify({ error: 'Name and email are required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Email 1: Notify business owner with booking details
    const ownerEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #b8860b, #d4a537); padding: 30px; text-align: center;">
          <h1 style="color: #fff; margin: 0; font-size: 24px;">✨ New Booking Request</h1>
        </div>
        <div style="padding: 30px;">
          <h2 style="color: #b8860b; margin-top: 0;">Client Details</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3; font-weight: bold; color: #555;">Name</td><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3;">${name}</td></tr>
            <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3; font-weight: bold; color: #555;">Email</td><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3;">${email}</td></tr>
            <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3; font-weight: bold; color: #555;">Phone</td><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3;">${phone || 'Not provided'}</td></tr>
            <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3; font-weight: bold; color: #555;">Service</td><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3;">${service || 'Not specified'}</td></tr>
            <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3; font-weight: bold; color: #555;">Date</td><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3;">${date || 'Not specified'}</td></tr>
            <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3; font-weight: bold; color: #555;">Time</td><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3;">${time || 'Not specified'}</td></tr>
            <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3; font-weight: bold; color: #555;">Location</td><td style="padding: 10px 0; border-bottom: 1px solid #f0e6d3;">${location || 'Not provided'}</td></tr>
            <tr><td style="padding: 10px 0; font-weight: bold; color: #555;">Message</td><td style="padding: 10px 0;">${message || 'No message'}</td></tr>
          </table>
        </div>
      </div>
    `

    // Email 2: Confirmation to customer
    const customerEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #b8860b, #d4a537); padding: 30px; text-align: center;">
          <h1 style="color: #fff; margin: 0; font-size: 24px;">✨ Priya's Pure Beauty</h1>
          <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0;">Thank you for your booking request!</p>
        </div>
        <div style="padding: 30px;">
          <p style="color: #333; font-size: 16px; line-height: 1.6;">Dear <strong>${name}</strong>,</p>
          <p style="color: #555; font-size: 15px; line-height: 1.6;">
            Thank you so much for choosing Priya's Pure Beauty! We've received your booking request and are excited to help you look and feel your absolute best. 💫
          </p>
          <div style="background: #fdf8f0; border-radius: 10px; padding: 20px; margin: 20px 0; border-left: 4px solid #b8860b;">
            <h3 style="color: #b8860b; margin: 0 0 12px;">Your Booking Summary</h3>
            ${service ? `<p style="color: #555; margin: 4px 0;"><strong>Service:</strong> ${service}</p>` : ''}
            ${date ? `<p style="color: #555; margin: 4px 0;"><strong>Date:</strong> ${date}</p>` : ''}
            ${time ? `<p style="color: #555; margin: 4px 0;"><strong>Time:</strong> ${time}</p>` : ''}
            ${location ? `<p style="color: #555; margin: 4px 0;"><strong>Location:</strong> ${location}</p>` : ''}
          </div>
          <p style="color: #555; font-size: 15px; line-height: 1.6;">
            We will review your request and <strong>get back to you within 24 hours</strong> to confirm your appointment details. If you have any urgent queries, feel free to reach out to us directly.
          </p>
          <div style="text-align: center; margin: 25px 0;">
            <a href="tel:+15879265524" style="display: inline-block; background: linear-gradient(135deg, #b8860b, #d4a537); color: #fff; text-decoration: none; padding: 12px 30px; border-radius: 8px; font-weight: bold;">
              📞 Call Us: +1 (587) 926-5524
            </a>
          </div>
          <p style="color: #555; font-size: 15px; line-height: 1.6;">
            We look forward to making your beauty experience special! ✨
          </p>
          <p style="color: #333; font-size: 15px; margin-top: 20px;">
            With love,<br/>
            <strong>Priya</strong><br/>
            <span style="color: #b8860b;">Priya's Pure Beauty</span><br/>
            <span style="color: #888; font-size: 13px;">Edmonton, Alberta & surrounding areas</span>
          </p>
        </div>
      </div>
    `

    // Send both emails
    const [ownerRes, customerRes] = await Promise.all([
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${RESEND_API_KEY}` },
        body: JSON.stringify({
          from: 'Priya\'s Pure Beauty <bookings@ouldiigala.resend.app>',
          to: [OWNER_EMAIL],
          subject: `New Booking Request from ${name} — ${service || 'General Inquiry'}`,
          html: ownerEmailHtml,
        }),
      }),
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${RESEND_API_KEY}` },
        body: JSON.stringify({
          from: 'Priya\'s Pure Beauty <bookings@ouldiigala.resend.app>',
          to: [email],
          subject: 'Your Booking Request — Priya\'s Pure Beauty ✨',
          html: customerEmailHtml,
        }),
      }),
    ])

    const ownerData = await ownerRes.json()
    const customerData = await customerRes.json()

    return new Response(JSON.stringify({ 
      success: true, 
      ownerEmail: ownerData, 
      customerEmail: customerData 
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Error sending emails:', error)
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
