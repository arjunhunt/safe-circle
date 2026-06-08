import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { lat, lng, userId, contacts } = await req.json()

    const locationText = lat && lng
      ? `📍 Location: https://maps.google.com/?q=${lat},${lng}`
      : '📍 Location: Not available'

    const message = `🆘 EMERGENCY ALERT from SafeCircle\n\nSomeone in your trusted circle needs help!\n\n${locationText}\n\nPlease call them or emergency services (112) immediately.`

    // Twilio SMS integration
    const accountSid = process.env.TWILIO_ACCOUNT_SID
    const authToken = process.env.TWILIO_AUTH_TOKEN
    const fromNumber = process.env.TWILIO_PHONE_NUMBER

    if (!accountSid || !authToken || !fromNumber) {
      // Twilio not configured — return success with note
      return NextResponse.json({
        success: true,
        simulated: true,
        message: 'SOS logged. Add Twilio credentials to .env.local to send real SMS.',
        locationText,
      })
    }

    // Send real SMS to each contact
    const results = []
    for (const contact of (contacts || [])) {
      try {
        const res = await fetch(
          `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
          {
            method: 'POST',
            headers: {
              'Authorization': 'Basic ' + Buffer.from(`${accountSid}:${authToken}`).toString('base64'),
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
              From: fromNumber,
              To: contact.phone,
              Body: message,
            }).toString(),
          }
        )
        const data = await res.json()
        results.push({ phone: contact.phone, sid: data.sid, status: data.status })
      } catch (e) {
        results.push({ phone: contact.phone, error: 'Failed to send' })
      }
    }

    return NextResponse.json({ success: true, results, message })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to send SOS' }, { status: 500 })
  }
}
