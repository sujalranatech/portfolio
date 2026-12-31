import nodemailer from 'nodemailer'
import process from 'node:process'

const MAX_BODY_LENGTH = 12_000
const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/
const PORTFOLIO_URL = 'https://portfolio-sujal-c1f3.vercel.app/'
const GITHUB_URL = 'https://github.com/sujalranatech'

function clean(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength + 1) : ''
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatMessageHtml(message) {
  return escapeHtml(message).replace(/\r?\n/g, '<br />')
}

function buildAdminEmail({ name, email, topic, message, submittedAt }) {
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeTopic = escapeHtml(topic)
  const safeMessage = formatMessageHtml(message)
  const replySubject = encodeURIComponent(`Re: ${topic} — Sujal Rana Portfolio`)

  return {
    subject: `Portfolio inquiry: ${topic} — ${name}`,
    text: [
      'New Portfolio Inquiry',
      '=====================',
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      `Received: ${submittedAt}`,
      '',
      'Message:',
      message,
    ].join('\n'),
    html: `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#070807;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#ffffff;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#101210;border:1px solid #262926;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:28px 32px;border-bottom:1px solid #222622;background-color:#0c0e0c;">
          <span style="display:inline-block;padding:4px 12px;border-radius:999px;background-color:rgba(141,255,105,0.12);border:1px solid rgba(141,255,105,0.35);color:#8DFF69;font-size:12px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;">New Portfolio Inquiry</span>
          <h1 style="margin:14px 0 4px;font-size:22px;line-height:1.3;font-weight:700;color:#ffffff;">Message from ${safeName}</h1>
          <p style="margin:0;font-size:13px;color:#9ca3af;">Received ${escapeHtml(submittedAt)}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 32px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:24px;background-color:#0a0b0a;border:1px solid #222622;border-radius:12px;">
            <tr>
              <td style="padding:14px 18px;border-bottom:1px solid #1d201d;font-size:13px;color:#9ca3af;width:90px;">Name</td>
              <td style="padding:14px 18px;border-bottom:1px solid #1d201d;font-size:14px;font-weight:600;color:#ffffff;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:14px 18px;border-bottom:1px solid #1d201d;font-size:13px;color:#9ca3af;">Email</td>
              <td style="padding:14px 18px;border-bottom:1px solid #1d201d;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#8DFF69;text-decoration:none;font-weight:600;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:14px 18px;font-size:13px;color:#9ca3af;">Topic</td>
              <td style="padding:14px 18px;font-size:14px;color:#ffffff;">${safeTopic}</td>
            </tr>
          </table>
          <p style="margin:0 0 10px;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#9ca3af;">Message</p>
          <div style="padding:18px 20px;background-color:#0a0b0a;border-left:3px solid #8DFF69;border-radius:8px;font-size:15px;line-height:1.65;color:#e5e7eb;">
            ${safeMessage}
          </div>
          <div style="margin-top:28px;">
            <a href="mailto:${safeEmail}?subject=${replySubject}" style="display:inline-block;padding:12px 24px;border-radius:999px;background-color:#8DFF69;color:#0b1408;font-size:14px;font-weight:700;text-decoration:none;">Reply to ${safeName}</a>
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  }
}

function buildUserEmail({ name, topic, message, adminEmail }) {
  const safeName = escapeHtml(name)
  const safeTopic = escapeHtml(topic)
  const safeMessage = formatMessageHtml(message)
  const safeAdminEmail = escapeHtml(adminEmail)

  return {
    subject: `Thanks for reaching out, ${name} — Sujal Rana`,
    text: [
      `Hi ${name},`,
      '',
      'Thanks for reaching out through my portfolio. I received your message and will get back to you by email soon.',
      '',
      `Topic: ${topic}`,
      'Your message:',
      message,
      '',
      'Best regards,',
      'Sujal Rana',
      'Frontend & Full Stack Developer',
      PORTFOLIO_URL,
    ].join('\n'),
    html: `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#070807;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#ffffff;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#101210;border:1px solid #262926;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:28px 32px;border-bottom:1px solid #222622;background-color:#0c0e0c;">
          <span style="display:inline-block;padding:4px 12px;border-radius:999px;background-color:rgba(141,255,105,0.12);border:1px solid rgba(141,255,105,0.35);color:#8DFF69;font-size:12px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;">Inquiry Received</span>
          <h1 style="margin:14px 0 6px;font-size:22px;line-height:1.3;font-weight:700;color:#ffffff;">Thanks for reaching out, ${safeName}.</h1>
          <p style="margin:0;font-size:15px;line-height:1.6;color:#d1d5db;">I’ve received your message and will get back to you shortly.</p>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 32px;">
          <p style="margin:0 0 10px;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#9ca3af;">Copy of your inquiry · ${safeTopic}</p>
          <div style="padding:18px 20px;background-color:#0a0b0a;border-left:3px solid #8DFF69;border-radius:8px;font-size:14px;line-height:1.65;color:#e5e7eb;">
            ${safeMessage}
          </div>
          <div style="margin-top:26px;">
            <a href="${PORTFOLIO_URL}" style="display:inline-block;padding:12px 22px;border-radius:999px;background-color:#8DFF69;color:#0b1408;font-size:14px;font-weight:700;text-decoration:none;">Visit Portfolio</a>
            <a href="${GITHUB_URL}" style="display:inline-block;margin-left:10px;padding:11px 20px;border-radius:999px;border:1px solid #333833;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">GitHub</a>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:18px 32px;border-top:1px solid #222622;background-color:#0c0e0c;font-size:12px;line-height:1.6;color:#9ca3af;">
          <strong style="color:#ffffff;">Sujal Rana</strong> · Frontend &amp; Full Stack Developer<br />
          Reply directly to this email or write to <a href="mailto:${safeAdminEmail}" style="color:#8DFF69;text-decoration:none;">${safeAdminEmail}</a>.
        </td>
      </tr>
    </table>
  </body>
</html>`,
  }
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

    const submittedAt = new Date().toUTCString()
    const adminMail = buildAdminEmail({ name, email, topic, message, submittedAt })

    await transport.sendMail({
      from: mailFrom,
      to: recipient,
      replyTo: email,
      subject: adminMail.subject,
      text: adminMail.text,
      html: adminMail.html,
    })

    // Send confirmation to the visitor without failing the inquiry if their address bounces.
    try {
      const userMail = buildUserEmail({ name, topic, message, adminEmail: recipient })
      await transport.sendMail({
        from: mailFrom,
        to: email,
        replyTo: recipient,
        subject: userMail.subject,
        text: userMail.text,
        html: userMail.html,
      })
    } catch (confirmError) {
      console.warn('User confirmation email failed:', confirmError?.code || confirmError?.name || 'Unknown error')
    }

    return Response.json({ ok: true })
  } catch (error) {
    console.error('Contact email delivery failed:', error?.code || error?.name || 'Unknown error')
    return Response.json({ error: 'The inquiry could not be sent. Please email me directly.' }, { status: 502 })
  }
}
