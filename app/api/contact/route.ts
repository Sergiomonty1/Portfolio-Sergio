import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

const LIMITS = { name: 100, email: 200, subject: 200, message: 5000 }

// Límite de envíos: 3 por visitante cada 10 minutos y 20 en total cada hora.
// Se guarda en la memoria del servidor, así que se pone a cero cuando Vercel lo
// reinicia: frena a un robot, no a un ataque desde muchos sitios a la vez.
const TEN_MINUTES = 10 * 60 * 1000
const HOUR = 60 * 60 * 1000
const MAX_VISITORS = 5000
const byVisitor = new Map<string, number[]>()
let total: number[] = []

const tooMany = (visitor: string): boolean => {
  const now = Date.now()
  total = total.filter((t) => now - t < HOUR)
  const mine = (byVisitor.get(visitor) ?? []).filter((t) => now - t < TEN_MINUTES)
  if (mine.length >= 3 || total.length >= 20) return true
  if (byVisitor.size >= MAX_VISITORS) byVisitor.clear()
  byVisitor.set(visitor, [...mine, now])
  total.push(now)
  return false
}

const isValidEmail = (email: string): boolean =>
  /^[^\s@<>"',;:]+@[^\s@<>"',;:]+\.[^\s@<>"',;:]+$/.test(email)

const oneLine = (text: string): string => text.replace(/[\r\n\t]+/g, ' ').trim()

const escapeHtml = (text: string): string =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const fail = (error: string, status: number) =>
  NextResponse.json({ success: false, error }, { status })

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') return fail('Petición no válida', 400)

    const { name, email, subject, message, website } = body as Record<string, unknown>

    // Casilla trampa: una persona no la ve. Al robot se le dice que todo fue bien.
    if (website) return NextResponse.json({ success: true }, { status: 200 })

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof subject !== 'string' ||
      typeof message !== 'string'
    ) {
      return fail('Todos los campos son requeridos', 400)
    }

    const sName = oneLine(name)
    const sEmail = email.trim()
    const sSubject = oneLine(subject)
    const sMessage = message.trim()

    if (!sName || !sEmail || !sSubject || !sMessage) {
      return fail('Todos los campos son requeridos', 400)
    }
    if (
      sName.length > LIMITS.name ||
      sEmail.length > LIMITS.email ||
      sSubject.length > LIMITS.subject ||
      sMessage.length > LIMITS.message
    ) {
      return fail('Entrada demasiado larga', 400)
    }
    if (!isValidEmail(sEmail)) return fail('Email inválido', 400)

    const visitor =
      request.headers.get('x-real-ip') ??
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
      'desconocido'
    if (tooMany(visitor)) {
      return fail('Demasiados mensajes seguidos. Inténtalo dentro de un rato.', 429)
    }

    // Send email via Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    await transporter.sendMail({
      from: `"Portfolio Web" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: sEmail,
      subject: `[Portfolio] ${sSubject} - de ${sName}`,
      text: `Nombre: ${sName}\nEmail: ${sEmail}\nAsunto: ${sSubject}\n\nMensaje:\n${sMessage}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1db954;">Nuevo mensaje desde tu Portfolio</h2>
          <p><strong>Nombre:</strong> ${escapeHtml(sName)}</p>
          <p><strong>Email:</strong> <a href="mailto:${encodeURIComponent(sEmail).replace('%40', '@')}">${escapeHtml(sEmail)}</a></p>
          <p><strong>Asunto:</strong> ${escapeHtml(sSubject)}</p>
          <hr style="border: 1px solid #333;" />
          <p style="white-space: pre-wrap;">${escapeHtml(sMessage)}</p>
        </div>
      `,
    })

    return NextResponse.json(
      { success: true, message: 'Mensaje enviado correctamente' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error en API de contacto:', error)
    return fail('Error al enviar el mensaje. Inténtalo de nuevo.', 500)
  }
}
