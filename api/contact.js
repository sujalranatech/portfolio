import nodemailer from 'nodemailer'
import process from 'node:process'

const MAX_BODY_LENGTH = 12_000
const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/

function clean(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength + 1) : ''
}

export async function POST(request) {
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return Response.json({ error: 'Expected a JSON request.' }, { status: 415 })
  }

  const origin = request.headers.get('origin')
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return Response.json({ error: 'This request is not allowed.' }, { status: 403 })
      }
    } catch {
      return Response.json({ error: 'This request is not allowed.' }, { status: 403 })
    }
  }

  let body
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY_LENGTH) {
      return Response.json({ error: 'Message is too long.' }, { status: 413 })
    }
    body = JSON.parse(raw)
  } catch {
    return Response.json({ error: 'Invalid JSON request.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return Response.json({ error: 'Invalid contact details.' }, { status: 400 })
  }

  // Quietly accept bot submissions without sending mail.
  if (body._honey) return Response.json({ ok: true })

  const name = clean(body.name, 100)
  const email = clean(body.email, 254)
  const topic = clean(body.topic, 100) || 'General inquiry'
  const message = clean(body.message, 5000)

  if (!name || name.length > 100 || !EMAIL_PATTERN.test(email) || email.length > 254 ||
      !message || message.length > 5000 || topic.length > 100 ||
      /[\r\n]/.test(name + email + topic)) {
    return Response.json({ error: 'Please check your name, email, and message.' }, { status: 400 })
  }

  const smtpHost = process.env.SMTP_HOST
  const smtpPort = Number(process.env.SMTP_PORT || 587)
  const mailUser = process.env.SMTP_USER || process.env.GMAIL_USER || 'ranasujal04@gmail.com'
  const mailPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD
  const recipient = process.env.CONTACT_TO_EMAIL || 'ranasujal04@gmail.com'
  const mailFrom = process.env.EMAIL_FROM || mailUser

  if (!mailPass) {
    return Response.json({ error: 'The contact form is temporarily unavailable. Please email me directly.' }, { status: 503 })
  }

  try {
    const transport = nodemailer.createTransport(
      smtpHost
        ? {
            host: smtpHost,
            port: smtpPort,
            secure: smtpPort === 465,
            auth: { user: mailUser, pass: mailPass },
          }
        : {
            service: 'gmail',
            auth: { user: mailUser, pass: mailPass },
          }
    )

    await transport.sendMail({
      from: mailFrom,
      to: recipient,
      replyTo: email,
      subject: `Portfolio inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
    })

    return Response.json({ ok: true })
  } catch (error) {
    console.error('Contact email delivery failed:', error?.code || error?.name || 'Unknown error')
    return Response.json({ error: 'The inquiry could not be sent. Please email me directly.' }, { status: 502 })
  }
}
