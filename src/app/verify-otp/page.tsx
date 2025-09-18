// src/app/verify-otp/page.tsx
'use client'
import { useState } from 'react'

export default function VerifyOtpPage() {
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [message, setMessage] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const r = await fetch('/api/auth/verify-otp', { method: 'POST', body: JSON.stringify({ email, otp }) })
    setMessage(r.ok ? 'Verified. You can now login.' : 'Invalid or expired OTP.')
  }

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-semibold">Verify Email</h1>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full rounded border p-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <input className="w-full rounded border p-2" placeholder="OTP" value={otp} onChange={(e)=>setOtp(e.target.value)}/>
        <button className="rounded bg-green-600 px-4 py-2 text-white">Verify</button>
      </form>
      <p className="mt-3 text-sm">{message}</p>
    </div>
  )
}
