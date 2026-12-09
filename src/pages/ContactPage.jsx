import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Mail,
  Send,
} from 'lucide-react'
import { BRAND } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'
import { FacebookIcon, InstagramIcon, YouTubeIcon } from '../components/SocialIcons'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function ContactPage() {
  usePageSeo('contact')
  const { t } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()
  const prefilledTopic = searchParams.get('service') || searchParams.get('subject') || ''

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [subjectState, setSubjectState] = useState({
    source: prefilledTopic,
    value: prefilledTopic,
  })
  const subject = subjectState.source === prefilledTopic ? subjectState.value : prefilledTopic
  const setSubject = (nextVal) => setSubjectState({ source: prefilledTopic, value: nextVal })
  const [message, setMessage] = useState('')
  // Honeypot anti-spam field (kept invisible to human visitors)
  const [companyWebsite, setCompanyWebsite] = useState('')

  const [errors, setErrors] = useState({})
  const [rateLimited, setRateLimited] = useState(false)
  const [draftUrl, setDraftUrl] = useState('')
  const [draftSummary, setDraftSummary] = useState('')
  const [copied, setCopied] = useState(false)
  const lastSubmitRef = useRef(0)

  const validateFields = () => {
    const nextErrors = {}
    const trimmedName = fullName.trim()
    const trimmedEmail = email.trim()
    const trimmedSubject = subject.trim()
    const trimmedMessage = message.trim()

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'nameRequired'
    }
    if (!trimmedEmail) {
      nextErrors.email = 'emailRequired'
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'emailInvalid'
    }
    if (trimmedSubject.length < 3) {
      nextErrors.subject = 'subjectRequired'
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = 'messageRequired'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    // Silently ignore automated bot submissions filling the hidden honeypot
    if (companyWebsite.trim().length > 0) {
      return
    }

    const now = Date.now()
    if (now - lastSubmitRef.current < 3000) {
      setRateLimited(true)
      return
    }
    setRateLimited(false)

    const validationErrors = validateFields()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setDraftUrl('')
      setDraftSummary('')
      return
    }

    lastSubmitRef.current = now

    const cleanName = fullName.trim()
    const cleanEmail = email.trim()
    const cleanSubject = subject.trim()
    const cleanMessage = message.trim()

    const formattedBody = [
      `Full Name: ${cleanName}`,
      `Email Address: ${cleanEmail}`,
      `Subject: ${cleanSubject}`,
      '',
      cleanMessage,
    ].join('\n')

    const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      `[SSRA UNIVERSE Enquiry] ${cleanSubject}`
    )}&body=${encodeURIComponent(formattedBody)}`

    setDraftUrl(mailtoHref)
    setDraftSummary(`To: ${BRAND.email}\nSubject: [SSRA UNIVERSE Enquiry] ${cleanSubject}\n\n${formattedBody}`)
    setCopied(false)

    // Trigger user's local email client with pre-filled draft
    window.location.href = mailtoHref
  }

  const handleCopy = async () => {
    if (!draftSummary) return
    try {
      await navigator.clipboard.writeText(draftSummary)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const handleReset = () => {
    setFullName('')
    setEmail('')
    setSubjectState({ source: '', value: '' })
    if (prefilledTopic) {
      setSearchParams({}, { replace: true })
    }
    setMessage('')
    setErrors({})
    setRateLimited(false)
    setDraftUrl('')
    setDraftSummary('')
    setCopied(false)
  }

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const hasErrors = Object.keys(errors).length > 0

  return (
    <>
      {/* HERO */}
      <section className="border-b border-white/10 bg-[#1B1035] py-16 md:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.contact.eyebrow}</p>
            <h1 className="font-heading text-3xl leading-tight font-extrabold text-[#F8F7FB] sm:text-5xl">
              {t.contact.title}
            </h1>
            <p className="text-lg leading-relaxed text-[#D2CFE0]">{t.contact.intro}</p>
          </div>
        </div>
      </section>

      {/* FORM & OFFICIAL CHANNELS */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="rounded-xl border border-[#33255B] bg-[#1B1035] p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-[#F8F7FB] sm:text-3xl">
              {t.contact.formHeading}
            </h2>

            {prefilledTopic && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E8A33D]/55 bg-[#26184A]/70 px-4 py-3 text-sm">
                <p className="text-[#F8F7FB]">
                  <span className="font-semibold text-[#E8A33D]">
                    {t.contact.selectedServiceLabel}:{' '}
                  </span>
                  <span>{prefilledTopic}</span>
                </p>
              </div>
            )}

            {/* Clear disclosure of mailto fallback */}
            <div className="mt-4 flex items-start gap-3 rounded-lg border border-[#E8A33D]/35 bg-[#0C081A]/80 p-4 text-sm text-[#D2CFE0]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A33D]" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="font-semibold text-[#F8F7FB]">{t.contact.formNoticeTitle}</p>
                <p className="text-xs leading-relaxed text-[#D2CFE0]">{t.contact.formNotice}</p>
              </div>
            </div>

            {hasErrors && (
              <div
                role="alert"
                className="mt-5 flex items-center gap-2.5 rounded-lg border border-[#E63946]/60 bg-[#E63946]/15 px-4 py-3 text-sm font-medium text-[#FFD9DC]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-[#E63946]" aria-hidden="true" />
                <span>{t.contact.errors.summaryPrefix}</span>
              </div>
            )}

            {rateLimited && (
              <div
                role="alert"
                className="mt-5 flex items-center gap-2.5 rounded-lg border border-[#E8A33D]/60 bg-[#E8A33D]/15 px-4 py-3 text-sm font-medium text-[#F5BE62]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-[#E8A33D]" aria-hidden="true" />
                <span>{t.contact.errors.rateLimit}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
              {/* Spam-conscious honeypot field hidden from assistive tech and visual users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company-website">Website</label>
                <input
                  id="company-website"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                />
              </div>

              {/* Full Name */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-full-name"
                  className="text-sm font-semibold text-[#F8F7FB]"
                >
                  {t.contact.fullNameLabel} <span className="text-[#E63946]">*</span>
                </label>
                <input
                  id="contact-full-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value)
                    clearFieldError('fullName')
                  }}
                  placeholder={t.contact.fullNamePlaceholder}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                  className={`min-h-[46px] w-full rounded-lg border bg-[#0C081A] px-4 py-3 text-base text-[#F8F7FB] placeholder:text-[#9B96B2] focus:outline-none ${
                    errors.fullName
                      ? 'border-[#E63946] focus:border-[#E63946]'
                      : 'border-[#33255B] focus:border-[#E8A33D]'
                  }`}
                />
                {errors.fullName && (
                  <p
                    id="error-full-name"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#FF8C94]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.contact.errors[errors.fullName]}</span>
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-email" className="text-sm font-semibold text-[#F8F7FB]">
                  {t.contact.emailLabel} <span className="text-[#E63946]">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    clearFieldError('email')
                  }}
                  placeholder={t.contact.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  className={`min-h-[46px] w-full rounded-lg border bg-[#0C081A] px-4 py-3 text-base text-[#F8F7FB] placeholder:text-[#9B96B2] focus:outline-none ${
                    errors.email
                      ? 'border-[#E63946] focus:border-[#E63946]'
                      : 'border-[#33255B] focus:border-[#E8A33D]'
                  }`}
                />
                {errors.email && (
                  <p
                    id="error-email"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#FF8C94]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.contact.errors[errors.email]}</span>
                  </p>
                )}
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-subject" className="text-sm font-semibold text-[#F8F7FB]">
                  {t.contact.subjectLabel} <span className="text-[#E63946]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value)
                    clearFieldError('subject')
                  }}
                  placeholder={t.contact.subjectPlaceholder}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`min-h-[46px] w-full rounded-lg border bg-[#0C081A] px-4 py-3 text-base text-[#F8F7FB] placeholder:text-[#9B96B2] focus:outline-none ${
                    errors.subject
                      ? 'border-[#E63946] focus:border-[#E63946]'
                      : 'border-[#33255B] focus:border-[#E8A33D]'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="error-subject"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#FF8C94]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.contact.errors[errors.subject]}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-sm font-semibold text-[#F8F7FB]">
                  {t.contact.messageLabel} <span className="text-[#E63946]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    clearFieldError('message')
                  }}
                  placeholder={t.contact.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`w-full rounded-lg border bg-[#0C081A] px-4 py-3 text-base text-[#F8F7FB] placeholder:text-[#9B96B2] focus:outline-none ${
                    errors.message
                      ? 'border-[#E63946] focus:border-[#E63946]'
                      : 'border-[#33255B] focus:border-[#E8A33D]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="error-message"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#FF8C94]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.contact.errors[errors.message]}</span>
                  </p>
                )}
              </div>

              {/* Transparent Draft Confirmation Panel */}
              {draftUrl && (
                <div
                  role="status"
                  className="flex flex-col gap-4 rounded-lg border border-[#E8A33D]/60 bg-[#0C081A] p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#E8A33D]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1">
                      <p className="font-heading text-base font-bold text-[#F8F7FB]">
                        {t.contact.draftReadyTitle}
                      </p>
                      <p className="text-sm leading-relaxed text-[#D2CFE0]">
                        {t.contact.draftReadyBody}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={draftUrl}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#E8A33D] px-4 py-2 text-xs font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{t.contact.directOpenMailto}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#33255B] bg-[#1B1035] px-4 py-2 text-xs font-semibold text-[#F8F7FB] whitespace-nowrap transition-colors duration-200 hover:border-[#E8A33D]"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-[#E8A33D]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4 text-[#E8A33D]" aria-hidden="true" />
                      )}
                      <span>{copied ? t.contact.copiedBtn : t.contact.copyBtn}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.submitBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg border border-[#33255B] bg-[#0C081A] px-5 py-3 text-sm font-semibold text-[#D2CFE0] whitespace-nowrap transition-colors duration-200 hover:border-[#E8A33D] hover:text-[#F8F7FB]"
                >
                  {t.contact.resetBtn}
                </button>
              </div>
            </form>
          </div>

          {/* Direct Email & Official Social Channels */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-4 rounded-xl border border-[#33255B] bg-[#1B1035] p-6 sm:p-8">
              <p className="text-sm font-semibold text-[#E8A33D]">{t.contact.directEyebrow}</p>
              <h2 className="font-heading text-2xl font-bold text-[#F8F7FB]">
                {t.contact.directHeading}
              </h2>
              <p className="text-sm leading-relaxed text-[#D2CFE0]">{t.contact.directDesc}</p>
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2.5 self-start text-base font-bold text-[#E8A33D] transition-colors duration-200 hover:text-[#F5BE62] hover:underline"
              >
                <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-[#33255B] bg-[#1B1035] p-6 sm:p-8">
              <p className="text-sm font-semibold text-[#E8A33D]">{t.contact.channelsEyebrow}</p>
              <h2 className="font-heading text-2xl font-bold text-[#F8F7FB]">
                {t.contact.channelsHeading}
              </h2>
              <p className="text-sm leading-relaxed text-[#D2CFE0]">{t.contact.channelsDesc}</p>

              <div className="mt-2 flex flex-col gap-3">
                <a
                  href={BRAND.socials.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] items-center justify-between rounded-lg border border-[#33255B] bg-[#0C081A] px-4 py-3 text-sm font-semibold text-[#F8F7FB] transition-colors duration-200 hover:border-[#E63946] hover:text-[#F5BE62]"
                >
                  <span className="inline-flex items-center gap-3">
                    <YouTubeIcon className="h-5 w-5 text-[#E63946]" />
                    <span>YouTube · {BRAND.socials.youtube.handle}</span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#9B96B2]" aria-hidden="true" />
                </a>

                <a
                  href={BRAND.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] items-center justify-between rounded-lg border border-[#33255B] bg-[#0C081A] px-4 py-3 text-sm font-semibold text-[#F8F7FB] transition-colors duration-200 hover:border-[#E8A33D] hover:text-[#F5BE62]"
                >
                  <span className="inline-flex items-center gap-3">
                    <InstagramIcon className="h-5 w-5 text-[#E8A33D]" />
                    <span>Instagram · {BRAND.socials.instagram.handle}</span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#9B96B2]" aria-hidden="true" />
                </a>

                <a
                  href={BRAND.socials.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] items-center justify-between rounded-lg border border-[#33255B] bg-[#0C081A] px-4 py-3 text-sm font-semibold text-[#F8F7FB] transition-colors duration-200 hover:border-[#E8A33D] hover:text-[#F5BE62]"
                >
                  <span className="inline-flex items-center gap-3">
                    <FacebookIcon className="h-5 w-5 text-[#E8A33D]" />
                    <span>Facebook · {BRAND.socials.facebook.handle}</span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#9B96B2]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
