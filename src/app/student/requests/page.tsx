'use client'

import { useEffect, useState } from 'react'

type Resource = {
  id: string
  name: string
  description?: string | null
  quantity: number
}

type Request = {
  id: string
  resource: Resource
  reason: string
  quantityRequested: number
  needByDate?: string | null
  status: string
  requestedAt: string
  hodApprovedAt?: string | null
  adminApprovedAt?: string | null
}

type RequestsResponse = {
  pending: Request[]
  approved: Request[]
  rejected: Request[]
}

export default function StudentRequestsPage() {
  const [data, setData] = useState<RequestsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchRequests() {
      try {
        const res = await fetch('/api/student/requests')
        if (!res.ok) throw new Error(`Error: ${res.status}`)
        const json = await res.json()
        setData(json)
      } catch (err: any) {
        setError(err.message || 'Failed to load requests')
      } finally {
        setLoading(false)
      }
    }
    fetchRequests()
  }, [])

  if (loading) return <p className="p-6 text-center">Loading requests...</p>
  if (error) return <p className="p-6 text-red-600 text-center">{error}</p>
  if (!data) return null

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold mb-4">My Resource Requests</h1>

      {/* Pending */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Pending Requests</h2>
        {data.pending.length === 0 ? (
          <p className="text-gray-600">No pending requests.</p>
        ) : (
          <ul className="space-y-4">
            {data.pending.map((r) => (
              <li key={r.id} className="rounded border p-4 bg-yellow-50">
                <div className="font-medium">{r.resource.name}</div>
                <div>Quantity: {r.quantityRequested}</div>
                <div>Reason: {r.reason}</div>
                <div>Requested At: {new Date(r.requestedAt).toLocaleString()}</div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Approved */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Approved Requests</h2>
        {data.approved.length === 0 ? (
          <p className="text-gray-600">No approved requests.</p>
        ) : (
          <ul className="space-y-4">
            {data.approved.map((r) => (
              <li key={r.id} className="rounded border p-4 bg-green-50">
                <div className="font-bold text-lg">{r.resource.name}</div>
                <div>Quantity: {r.quantityRequested}</div>
                <div>Reason: {r.reason}</div>
                {r.needByDate && <div>Need By: {new Date(r.needByDate).toLocaleDateString()}</div>}
                <div>Requested At: {new Date(r.requestedAt).toLocaleString()}</div>
                <div>
                  HOD Approved:{' '}
                  {r.hodApprovedAt ? new Date(r.hodApprovedAt).toLocaleString() : 'N/A'}
                </div>
                <div>
                  Admin Approved:{' '}
                  {r.adminApprovedAt ? new Date(r.adminApprovedAt).toLocaleString() : 'N/A'}
                </div>
                <div>Status: {r.status.replace('_', ' ')}</div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Rejected */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Rejected Requests</h2>
        {data.rejected.length === 0 ? (
          <p className="text-gray-600">No rejected requests.</p>
        ) : (
          <ul className="space-y-4">
            {data.rejected.map((r) => (
              <li key={r.id} className="rounded border p-4 bg-red-50">
                <div className="font-medium">{r.resource.name}</div>
                <div>Quantity: {r.quantityRequested}</div>
                <div>Reason: {r.reason}</div>
                <div>Requested At: {new Date(r.requestedAt).toLocaleString()}</div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
