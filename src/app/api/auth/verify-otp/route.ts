// src/app/api/auth/verify-otp/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import { verifyAndConsumeOtp } from '../../../../lib/otp'
import { z } from 'zod'

const Schema = z.object({
  email: z.string().email(),
  otp: z.string().min(4).max(6),
})

export async function POST(req: Request) {
  const body = await req.json()
  const parse = Schema.safeParse(body)
  if (!parse.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 })

  const { email, otp } = parse.data
  const ok = await verifyAndConsumeOtp(email, otp)
  if (!ok) return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 400 })

  await prisma.user.update({
    where: { email },
    data: { emailVerified: new Date() },
  })

  return NextResponse.json({ ok: true })
}
