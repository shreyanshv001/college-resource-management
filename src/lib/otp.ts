// src/lib/otp.ts
import crypto from 'crypto'
import { prisma } from './prisma'

export function generateOtp(length = 6) {
  // 6-digit numeric
  const n = crypto.randomInt(0, 10 ** length).toString().padStart(length, '0')
  return n
}

export async function createAndSendOtp(email: string) {
  const token = generateOtp(6)
  const expires = new Date(Date.now() + 15 * 60 * 1000)
  await prisma.otpToken.create({
    data: { identifier: email, token, expires },
  })
  return { token, expires }
}

export async function verifyAndConsumeOtp(email: string, token: string) {
  const now = new Date()
  const otp = await prisma.otpToken.findFirst({
    where: {
      identifier: email,
      token,
      expires: { gt: now },
      consumedAt: null,
    },
  })
  if (!otp) return false
  await prisma.otpToken.update({
    where: { id: otp.id },
    data: { consumedAt: new Date() },
  })
  return true
}
