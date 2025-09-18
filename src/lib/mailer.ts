// src/lib/mailer.ts
import nodemailer from 'nodemailer'
import * as dotenv from 'dotenv'
dotenv.config()

// Create transporter with better error handling
export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT || 587),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false
  }
})

// Verify connection configuration
export async function verifyConnection() {
  try {
    await transporter.verify()
    console.log('SMTP connection verified successfully')
    return true
  } catch (error) {
    console.error('SMTP connection failed:', error)
    return false
  }
}

// Create a test account for development (if no SMTP credentials provided)
export async function createTestAccount() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    try {
      const testAccount = await nodemailer.createTestAccount()
      console.log('Using test account for development')
      return nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      })
    } catch (error) {
      console.error('Failed to create test account:', error)
      return null
    }
  }
  return transporter
}
