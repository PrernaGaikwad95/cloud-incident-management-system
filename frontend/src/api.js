// Single place for all backend calls.
// Change the URL via frontend/.env -> VITE_API_URL=http://localhost:3000/api/incidents
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/incidents'

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  let body = null
  try {
    body = await res.json()
  } catch {
    /* empty body */
  }
  if (!res.ok || (body && body.success === false)) {
    throw new Error(body?.message || `Request failed (${res.status})`)
  }
  return body
}

export const getIncidents = async () => (await request(BASE)).data
export const createIncident = async (data) =>
  (await request(BASE, { method: 'POST', body: JSON.stringify(data) })).data
export const updateIncident = async (id, data) =>
  (await request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(data) })).data
export const deleteIncident = async (id) => request(`${BASE}/${id}`, { method: 'DELETE' })
