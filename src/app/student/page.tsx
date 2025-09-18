// src/app/student/page.tsx
'use client'
import { useEffect, useState } from 'react'

export default function StudentHome() {
  const [resources, setResources] = useState<any[]>([])
  const [reason, setReason] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [selected, setSelected] = useState('')

  useEffect(() => {
    fetch('/api/resources').then(r=>r.json()).then(j=>setResources(j.resources||[]))
  }, [])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    await fetch('/api/requests', { method: 'POST', body: JSON.stringify({ resourceId: selected, reason, quantityRequested: Number(quantity) }) })
    setReason(''); setQuantity(1); setSelected('')
    alert('Requested.')
  }

  return (
    <div className="mx-auto max-w-2xl p-6 space-y-6">
      <h1 className="text-2xl font-bold">Resources</h1>
      <ul className="space-y-2">
        {resources.map((r)=>(
          <li key={r.id} className="rounded border p-3">
            <div className="font-medium">{r.name}</div>
            <div className="text-sm text-gray-600">Qty: {r.quantity}</div>
          </li>
        ))}
      </ul>

      <form onSubmit={submit} className="space-y-2">
        <select className="w-full rounded border p-2" value={selected} onChange={(e)=>setSelected(e.target.value)}>
          <option value="">Select resource</option>
          {resources.map((r)=> <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
        <input className="w-full rounded border p-2" placeholder="Reason" value={reason} onChange={(e)=>setReason(e.target.value)}/>
        <input className="w-full rounded border p-2" type="number" min={1} value={quantity} onChange={(e)=>setQuantity(Number(e.target.value))}/>
        <button className="rounded bg-blue-600 px-4 py-2 text-white">Request</button>
      </form>
    </div>
  )
}
