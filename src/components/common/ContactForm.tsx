import { useRef, useState, type FormEvent } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, type SubmitErrorHandler } from 'react-hook-form'
import { LoaderCircle, Mail, MessageCircle, Send, UserRound } from 'lucide-react'
import { toast } from 'sonner'
import { portfolioData } from '../../data/portfolio.data'
import { contactSchema, type ContactFormValues } from '../../schemas/contact.schema'
import { sendContactMessage } from '../../services/email.service'

export function ContactForm() {
  const { contact } = portfolioData
  const [submissionMessage, setSubmissionMessage] = useState('')
  const submissionInFlight = useRef(false)
  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) })

  const onSubmit = async (values: ContactFormValues) => {
    if (submissionInFlight.current) return
    if (values.extraField?.trim()) {
      const message = 'The form could not be submitted. Please check any saved form autofill and try again.'
      setSubmissionMessage(message)
      toast.error(message)
      return
    }
    submissionInFlight.current = true
    setSubmissionMessage('')
    try {
      const result = await sendContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      })
      if (!result.ok) {
        const messages = {
          configuration: 'Email delivery is not configured yet. Please contact me using the email address shown here.',
          cooldown: 'Please wait a short time before sending another message.',
          'rate-limit': 'The email service is receiving requests too quickly. Please try again shortly.',
          network: 'A network error prevented your message from being sent. Check your connection and try again.',
          provider: 'Your message could not be accepted by the email service. Please try again or contact me by email.',
          busy: 'Your message is already being sent. Please wait a moment.',
        } satisfies Record<typeof result.reason, string>
        const message = messages[result.reason]
        setSubmissionMessage(message)
        toast.error(message)
        return
      }

      reset()
      const message = 'Your message was sent successfully.'
      setSubmissionMessage(message)
      toast.success(message)
    } catch {
      const message = 'Your message could not be sent. Please try again or contact me by email.'
      setSubmissionMessage(message)
      toast.error(message)
    } finally {
      submissionInFlight.current = false
    }
  }

  const onInvalid: SubmitErrorHandler<ContactFormValues> = (formErrors) => {
    const firstInvalidField = (['name', 'email', 'message'] as const).find((name) => formErrors[name])
    if (firstInvalidField) setFocus(firstInvalidField)
    const message = 'Please check the highlighted fields and try again.'
    setSubmissionMessage(message)
    toast.error(message)
  }

  const onFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    void handleSubmit(onSubmit, onInvalid)(event)
  }

  const fieldNames = ['name', 'email', 'message'] as const
  const fieldIcons = [UserRound, Mail, MessageCircle] as const
  const placeholders = [contact.fieldPlaceholders.name, contact.fieldPlaceholders.email, contact.fieldPlaceholders.message]

  return (
    <form className="contact-form" noValidate aria-busy={isSubmitting} onSubmit={onFormSubmit}>
      <div className="contact-form__honeypot" aria-hidden="true">
        <label htmlFor="contact-extra-field">Leave this field empty</label>
        <input id="contact-extra-field" type="text" tabIndex={-1} autoComplete="new-password" {...register('extraField')} />
      </div>
      <div className="contact-form__heading">
        <span className="contact-form__heading-icon" aria-hidden="true"><MessageCircle /></span>
        <div>
          <h3>{contact.formHeading}</h3>
          <p>{contact.subtitle}</p>
        </div>
      </div>

      {contact.fields.map((label, index) => {
        const name = fieldNames[index]
        const Icon = fieldIcons[index]
        const error = errors[name]
        const inputId = `contact-${name}`
        const errorId = `${inputId}-error`
        return (
          <div className={`contact-form__field${name === 'message' ? ' contact-form__field--message' : ''}`} key={name}>
            <label htmlFor={inputId}>{label}</label>
            <div className="contact-form__input-wrap">
              <Icon aria-hidden="true" />
              {name === 'message' ? (
                <textarea
                  id={inputId}
                  placeholder={placeholders[index]}
                  rows={5}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? errorId : undefined}
                  {...register(name)}
                />
              ) : (
                <input
                  id={inputId}
                  type={name === 'email' ? 'email' : 'text'}
                  autoComplete={name === 'email' ? 'email' : 'name'}
                  required
                  aria-required="true"
                  placeholder={placeholders[index]}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? errorId : undefined}
                  {...register(name)}
                />
              )}
            </div>
            {error && <p className="contact-form__error" id={errorId} role="alert">{error.message}</p>}
          </div>
        )
      })}

      {submissionMessage && (
        <p className={`contact-form__status${submissionMessage.includes('successfully') ? ' contact-form__status--success' : ''}`} role="status" aria-live="polite">
          {submissionMessage}
        </p>
      )}
      <button className="contact-form__submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? <LoaderCircle className="contact-form__spinner" aria-hidden="true" /> : <Send aria-hidden="true" />}
        <span>{isSubmitting ? contact.sendingLabel : contact.submitLabel}</span>
      </button>
    </form>
  )
}
