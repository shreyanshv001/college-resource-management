// src/app/api/auth/register/route.ts
import { NextResponse } from 'next/server'
import { z } from 'zod'
import bcrypt from 'bcryptjs'
import { prisma } from '../../../../lib/prisma'
import { createTestAccount, verifyConnection } from '../../../../lib/mailer'
import { createAndSendOtp } from '../../../../lib/otp'

const RegisterSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['STUDENT', 'HOD']),
})

export async function POST(req: Request) {
  const body = await req.json()
  const parse = RegisterSchema.safeParse(body)
  if (!parse.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 })

  const { name, email, password, role } = parse.data
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return NextResponse.json({ error: 'Email already registered' }, { status: 409 })

  const hash = await bcrypt.hash(password, 12)
  await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: hash,
      role,
      hodApproved: role === 'HOD' ? false : true, // not used for STUDENT
    },
  })

  const { token, expires } = await createAndSendOtp(email)

  try {
    // Try to verify SMTP connection first
    const isConnected = await verifyConnection()
    let mailTransporter = null

    if (!isConnected) {
      // Try to create a test account for development
      mailTransporter = await createTestAccount()
      if (!mailTransporter) {
        console.warn('Email sending disabled - no SMTP configuration available')
        // Still create the user and OTP, but skip email sending
        return NextResponse.json({ 
          ok: true, 
          message: 'Account created successfully. Email verification will be available once SMTP is configured.',
          otp: token // Include OTP in response for development
        })
      }
    } else {
      mailTransporter = require('../../../../lib/mailer').transporter
    }

    // Send email if transporter is available
    if (mailTransporter) {
      await mailTransporter.sendMail({
        from: process.env.FROM_EMAIL || 'noreply@example.com',
        to: email,
        subject: 'Your verification code',
        text: `Your OTP is ${token}. It expires at ${expires.toISOString()}.`,
        html: `<p>Your OTP is <b>${token}</b>. It expires at ${expires.toISOString()}.</p>`,
      })
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Email sending failed:', error)
    // Account was created successfully, but email failed
    return NextResponse.json({ 
      ok: true, 
      message: 'Account created successfully. Email verification will be available once SMTP is configured.',
      otp: token // Include OTP in response for development
    })
  }
}
