const nodemailer = require('nodemailer')

const RATE_WINDOW_MS = 15 * 60 * 1000
const RATE_MAX = 5
const buckets = new Map()

function takeRateSlot(ip) {
  const now = Date.now()
  const prev = buckets.get(ip) || []
  const fresh = prev.filter((t) => now - t < RATE_WINDOW_MS)
  if (fresh.length >= RATE_MAX) {
    buckets.set(ip, fresh)
    return false
  }
  fresh.push(now)
  buckets.set(ip, fresh)
  if (buckets.size > 10000) {
    for (const [key, ts] of buckets) {
      const kept = ts.filter((t) => now - t < RATE_WINDOW_MS)
      if (kept.length === 0) buckets.delete(key)
      else buckets.set(key, kept)
    }
  }
  return true
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function sanitize(input) {
  return input.trim().replace(/[<>]/g, '')
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => { data += chunk })
    req.on('end', () => {
      try { resolve(JSON.parse(data)) } catch (e) { reject(e) }
    })
    req.on('error', reject)
  })
}

function send(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(body))
}

module.exports = async function contactHandler(req, res) {
  if (req.method !== 'POST') {
    return send(res, 405, { message: 'Method not allowed' })
  }

  const ip =
    (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown'

  if (!takeRateSlot(ip)) {
    return send(res, 429, { message: 'Too many submissions. Please try again later.' })
  }

  let body
  try {
    body = await parseBody(req)
  } catch {
    return send(res, 400, { message: 'Invalid request body' })
  }

  const errors = {}
  if (!body.name || body.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }
  if (!body.email || !validateEmail(body.email)) {
    errors.email = 'Valid email is required'
  }
  if (!body.subject || !body.subject.trim()) {
    errors.subject = 'Subject is required'
  }
  if (!body.message || body.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters'
  }

  if (Object.keys(errors).length > 0) {
    return send(res, 400, { message: 'Validation failed', errors })
  }

  const data = {
    name: sanitize(body.name),
    email: sanitize(body.email),
    subject: sanitize(body.subject),
    message: sanitize(body.message),
    phone: body.phone ? sanitize(body.phone) : ''
  }

  const smtpHost = process.env.SMTP_HOST
  const smtpPort = parseInt(process.env.SMTP_PORT || '465', 10)
  const smtpSecure = process.env.SMTP_SECURE !== 'false'
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  const smtpFrom = process.env.SMTP_FROM
  const smtpTo = process.env.SMTP_TO

  if (!smtpHost || !smtpUser || !smtpPass) {
    console.error('[contact] SMTP not configured')
    return send(res, 500, { message: 'Email service not configured' })
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    requireTLS: smtpPort === 587 && !smtpSecure,
    auth: { user: smtpUser, pass: smtpPass },
    tls: { rejectUnauthorized: true }
  })

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9; }
          .header { background: linear-gradient(135deg, #1a3c5e 0%, #2a7de1 100%); color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
          .content { background-color: white; padding: 30px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
          .field { margin-bottom: 15px; }
          .label { font-weight: bold; color: #1a3c5e; display: block; margin-bottom: 5px; }
          .value { color: #555; padding: 10px; background-color: #f5f5f5; border-left: 3px solid #2a7de1; border-radius: 3px; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>New Contact Form Submission</h2>
            <p>Conic ISV — Point of Sale Solutions</p>
          </div>
          <div class="content">
            <div class="field">
              <span class="label">Name:</span>
              <div class="value">${data.name}</div>
            </div>
            <div class="field">
              <span class="label">Email:</span>
              <div class="value">${data.email}</div>
            </div>
            ${data.phone ? `<div class="field"><span class="label">Phone:</span><div class="value">${data.phone}</div></div>` : ''}
            <div class="field">
              <span class="label">Subject:</span>
              <div class="value">${data.subject}</div>
            </div>
            <div class="field">
              <span class="label">Message:</span>
              <div class="value">${data.message.replace(/\n/g, '<br>')}</div>
            </div>
          </div>
          <div class="footer">
            <p>This email was sent from the contact form on conic-isv.com</p>
          </div>
        </div>
      </body>
    </html>
  `

  try {
    const result = await transporter.sendMail({
      from: `"${data.name}" <${smtpFrom}>`,
      to: smtpTo,
      replyTo: data.email,
      subject: `[Conic-ISV] ${data.subject} — from ${data.name}`,
      html,
      text: `Name: ${data.name}\nEmail: ${data.email}\n${data.phone ? `Phone: ${data.phone}\n` : ''}Subject: ${data.subject}\nMessage: ${data.message}`
    })
    console.log('[contact] email sent', { messageId: result.messageId })
    return send(res, 200, { success: true, message: 'Email sent successfully' })
  } catch (err) {
    console.error('[contact] send failed', { code: err.code, message: err.message })
    return send(res, 500, { message: 'Failed to send email. Please try again later.' })
  }
}
