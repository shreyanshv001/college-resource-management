// src/app/admin/dashboard/page.tsx
'use client'
import { useEffect, useState } from 'react'

export default function AdminDashboard() {
  const [hods, setHods] = useState<any[]>([])
  const [requests, setRequests] = useState<any[]>([])
  const [form, setForm] = useState({ name: '', description: '', quantity: 0 })

  useEffect(() => {
    fetch('/api/admin/hods/pending').then(r=>r.json()).then(j=>setHods(j.hods||[]))
    fetch('/api/admin/requests/pending').then(r=>r.json()).then(j=>setRequests(j.requests||[]))
  }, [])

  async function approveHod(id: string) {
    await fetch('/api/admin/hods/approve', { method: 'POST', body: JSON.stringify({ hodId: id }) })
    setHods((x) => x.filter((h) => h.id !== id))
  }

  async function createResource(e: React.FormEvent) {
    e.preventDefault()
    await fetch('/api/admin/resources', { method: 'POST', body: JSON.stringify({ ...form, quantity: Number(form.quantity) }) })
    setForm({ name: '', description: '', quantity: 0 })
  }

  async function approveRequest(id: string) {
    const r = await fetch('/api/admin/requests/approve', { method: 'POST', body: JSON.stringify({ requestId: id }) })
    if (r.ok) setRequests((x) => x.filter((r) => r.id !== id))
  }

  return (
    <div className="mx-auto max-w-4xl p-6 space-y-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      <section>
        <h2 className="mb-2 text-xl font-semibold">Register Resource</h2>
        <form onSubmit={createResource} className="grid grid-cols-1 gap-2 md:grid-cols-4">
          <input className="rounded border p-2" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})}/>
          <input className="rounded border p-2 md:col-span-2" placeholder="Description" value={form.description} onChange={(e)=>setForm({...form, description:e.target.value})}/>
          <input className="rounded border p-2" placeholder="Quantity" type="number" value={form.quantity} onChange={(e)=>setForm({...form, quantity:e.target.value as unknown as number})}/>
          <button className="rounded bg-blue-600 px-4 py-2 text-white md:col-span-1">Create</button>
        </form>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-semibold">Pending HOD Approvals</h2>
        <div className="divide-y rounded border">
          {hods.map((h) => (
            <div key={h.id} className="flex items-center justify-between p-3">
              <div>
                <div className="font-medium">{h.name || 'Unnamed'}</div>
                <div className="text-sm text-gray-600">{h.email}</div>
              </div>
              <button className="rounded bg-green-600 px-3 py-1 text-white" onClick={()=>approveHod(h.id)}>Approve</button>
            </div>
          ))}
          {hods.length === 0 && <div className="p-3 text-sm text-gray-600">No pending HODs.</div>}
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-semibold">Pending Requests</h2>
        <div className="divide-y rounded border">
          {requests.map((r) => (
            <div key={r.id} className="p-3">
              <div className="flex items-center justify-between">
                <div className="font-medium">{r.resource.name} — {r.quantityRequested}</div>
                <span className="rounded bg-gray-200 px-2 py-0.5 text-xs">{r.status}</span>
              </div>
              <div className="text-sm text-gray-700">Student: {r.student.name || r.student.email}</div>
              <div className="mt-2">
                <button className="rounded bg-blue-600 px-3 py-1 text-white" onClick={()=>approveRequest(r.id)}>Admin Approve</button>
              </div>
            </div>
          ))}
          {requests.length === 0 && <div className="p-3 text-sm text-gray-600">No pending requests.</div>}
        </div>
      </section>
    </div>
  )
}
