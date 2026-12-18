import type { ContactFormValues } from '../schemas/contact.schema'

const COOLDOWN_MS = 30_000
const LAST_SUCCESS_KEY = 'portfolio-contact-last-success'
let lastSuccessfulSubmissionAt = 0
let requestInFlight = false

export type ContactEmailResult =
  | { ok: true }
  | { ok: false; reason: 'configuration' | 'cooldown' | 'rate-limit' | 'network' | 'provider' | 'busy' }

function getLastSuccessfulSubmissionAt() {
  let storedAt = 0
  try {
    storedAt = Number(window.localStorage.getItem(LAST_SUCCESS_KEY)) || 0
  } catch {
    // The in-memory timestamp still provides a per-page cooldown if storage is unavailable.
  }
  return Math.max(lastSuccessfulSubmissionAt, storedAt)
}

function rememberSuccessfulSubmission(timestamp: number) {
  lastSuccessfulSubmissionAt = timestamp
  try {
    window.localStorage.setItem(LAST_SUCCESS_KEY, String(timestamp))
  } catch {
    // Storage is an enhancement; the in-memory cooldown remains active for this page session.
  }
}

export async function sendContactMessage(values: Pick<ContactFormValues, 'name' | 'email' | 'message'>): Promise<ContactEmailResult> {
  const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env
  if (!VITE_EMAILJS_SERVICE_ID?.trim() || !VITE_EMAILJS_TEMPLATE_ID?.trim() || !VITE_EMAILJS_PUBLIC_KEY?.trim()) {
    return { ok: false, reason: 'configuration' }
  }
  if (requestInFlight) return { ok: false, reason: 'busy' }

  const now = Date.now()
  if (now - getLastSuccessfulSubmissionAt() < COOLDOWN_MS) {
    return { ok: false, reason: 'cooldown' }
  }

  requestInFlight = true
  try {
    const { default: emailjs } = await import('@emailjs/browser')
    const response = await emailjs.send(
      VITE_EMAILJS_SERVICE_ID.trim(),
      VITE_EMAILJS_TEMPLATE_ID.trim(),
      {
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      },
      { publicKey: VITE_EMAILJS_PUBLIC_KEY.trim() },
    )

    if (response.status !== 200) return { ok: false, reason: 'provider' }
    rememberSuccessfulSubmission(Date.now())
    return { ok: true }
  } catch (error) {
    const status = typeof error === 'object' && error !== null && 'status' in error
      ? Number(error.status)
      : 0
    if (status === 429) return { ok: false, reason: 'rate-limit' }
    if (status === 0) return { ok: false, reason: 'network' }
    return { ok: false, reason: 'provider' }
  } finally {
    requestInFlight = false
  }
}
