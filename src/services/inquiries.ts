export type Inquiry = {
  kind: 'project' | 'business'
  name: string
  organisation: string
  email: string
  topic: string
  message: string
}

export async function submitInquiry(inquiry: Inquiry): Promise<{ ok: true }> {
  const response = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(inquiry),
  })
  if (!response.ok) {
    const body = await response.json().catch(() => null) as { error?: string } | null
    throw new Error(body?.error || 'We could not submit your message. Please try again later.')
  }
  return { ok: true }
}
