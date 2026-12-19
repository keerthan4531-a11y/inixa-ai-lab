import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  AlertCircle,
  Bug,
  CheckCircle2,
  Lightbulb,
  Loader2,
  MessageSquare,
  Send,
  Star,
  X,
} from 'lucide-react'
import { submitFeedback, type FeedbackCategory } from '../../data/reactions'
import { trackEvent } from '../../utils/analytics'

interface ProductFeedbackModalProps {
  open: boolean
  onClose: () => void
  productId: string
  productName: string
}

const TITLE_ID = 'product-feedback-title'

const CATEGORY_OPTIONS: {
  value: FeedbackCategory
  label: string
  Icon: typeof Bug
}[] = [
  { value: 'bug', label: 'Bug', Icon: Bug },
  { value: 'feature', label: 'Feature request', Icon: Lightbulb },
  { value: 'general', label: 'General', Icon: MessageSquare },
]

const RATING_LABELS = ['Tap a star to rate', 'Needs work', 'Fair', 'Good', 'Great', 'Love it!']

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const ProductFeedbackModal: React.FC<ProductFeedbackModalProps> = ({
  open,
  onClose,
  productId,
  productName,
}) => {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [category, setCategory] = useState<FeedbackCategory>('general')
  const [message, setMessage] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const dialogRef = useRef<HTMLDivElement>(null)
  const submittingRef = useRef(submitting)
  const onCloseRef = useRef(onClose)
  submittingRef.current = submitting
  onCloseRef.current = onClose

  // Reset the form and record the open event whenever the modal opens / product changes.
  useEffect(() => {
    if (!open) return
    setRating(0)
    setHoverRating(0)
    setCategory('general')
    setMessage('')
    setName('')
    setEmail('')
    setWebsite('')
    setSubmitting(false)
    setSubmitted(false)
    setError(null)
    trackEvent('feedback_modal_open', { productId })
  }, [open, productId])

  // Escape to close, focus trap, body scroll lock, and focus restore.
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => dialogRef.current?.focus(), 0)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (!submittingRef.current) onCloseRef.current()
        return
      }
      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled])',
        ),
      ).filter((el) => el.tabIndex !== -1 && el.offsetParent !== null)

      if (focusable.length === 0) {
        event.preventDefault()
        dialog.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || active === dialog || !dialog.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [open])

  if (!open || typeof document === 'undefined') return null

  const closeIfIdle = () => {
    if (!submitting) onClose()
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting) return

    const cleanMessage = message.trim()
    if (rating < 1 || rating > 5) {
      setError('Please choose a star rating from 1 to 5.')
      return
    }
    if (cleanMessage.length < 5) {
      setError('Please write at least 5 characters so we can understand your feedback.')
      return
    }
    if (cleanMessage.length > 2000) {
      setError('Please keep your message under 2000 characters.')
      return
    }

    const cleanName = name.trim()
    const cleanEmail = email.trim()
    if (cleanEmail && !EMAIL_RE.test(cleanEmail)) {
      setError('Please enter a valid email address, or leave it blank.')
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      await submitFeedback({
        productId,
        rating,
        category,
        message: cleanMessage,
        name: cleanName || undefined,
        email: cleanEmail || undefined,
        website,
      })
      trackEvent('feedback_submit', { productId, rating, category })
      setSubmitted(true)
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : 'Could not send feedback. Please try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  const displayRating = hoverRating || rating

  return createPortal(
    <>
      <style>{`
        @keyframes pf-modal-pop {
          from { opacity: 0; transform: translateY(14px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .pf-dialog { animation: pf-modal-pop 0.2s ease-out both; }
        .pf-input {
          width: 100%;
          background: #060e24;
          border: 2px solid rgba(255, 255, 255, 0.85);
          border-radius: 14px;
          padding: 10px 14px;
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .pf-input::placeholder { color: rgba(255, 255, 255, 0.35); }
        .pf-input:focus {
          border-color: #00ff87;
          box-shadow: 3px 3px 0 #00ff87;
        }
        .pf-modal .pf-close {
          background: #060e24;
          border: 2px solid #ffffff;
          color: #ffffff;
          cursor: pointer;
          transition: background-color 0.15s ease, transform 0.15s ease;
        }
        .pf-modal .pf-close:hover:not(:disabled) {
          background: #be185d;
          transform: translateY(-1px);
        }
        .pf-modal .pf-close:disabled { opacity: 0.6; cursor: wait; }
        .pf-modal .pf-star {
          background: #060e24;
          border: 2px solid rgba(255, 255, 255, 0.6);
          color: rgba(255, 255, 255, 0.6);
          cursor: pointer;
          transition: transform 0.15s ease, background-color 0.15s ease,
            border-color 0.15s ease, box-shadow 0.15s ease, color 0.15s ease;
        }
        .pf-modal .pf-star:hover { transform: translateY(-2px); }
        .pf-modal .pf-star.is-active {
          background: #ffd23f;
          border-color: #ffd23f;
          color: #020612;
          box-shadow: 3px 3px 0 #be185d;
        }
        .pf-modal .pf-chip {
          background: #060e24;
          border: 2px solid rgba(255, 255, 255, 0.5);
          color: #d4d4d4;
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: 12px;
          line-height: 1rem;
          font-weight: 900;
          cursor: pointer;
          transition: transform 0.15s ease, background-color 0.15s ease,
            border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
        }
        .pf-modal .pf-chip:hover {
          border-color: #ffffff;
          color: #ffffff;
          transform: translateY(-1px);
        }
        .pf-modal .pf-chip.is-active {
          background: #00ff87;
          border-color: #ffffff;
          color: #020612;
          box-shadow: 2px 2px 0 #be185d;
        }
        .pf-modal .pf-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border-radius: 999px;
          font-size: 12px;
          line-height: 1.2;
          font-weight: 850;
          letter-spacing: -0.01em;
          background: #060e24;
          border: 2px solid #ffffff;
          color: #ffffff;
          cursor: pointer;
          transition: transform 0.18s cubic-bezier(0.3, 1.4, 0.5, 1),
            border-color 0.18s ease, color 0.18s ease;
        }
        .pf-modal .pf-btn-outline:hover:not(:disabled) {
          transform: translateY(-2px) rotate(0.8deg);
          border-color: #00ff87;
          color: #00ff87;
        }
        .pf-modal .pf-btn-outline:disabled { opacity: 0.6; cursor: wait; }
        .pf-modal .pf-btn-green {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 999px;
          font-size: 14px;
          line-height: 1.2;
          font-weight: 850;
          letter-spacing: -0.01em;
          background: linear-gradient(135deg, #00ff87, #10b981);
          border: 2px solid #ffffff;
          color: #020612;
          box-shadow: 4px 4px 0 #be185d;
          cursor: pointer;
          transition: transform 0.18s cubic-bezier(0.3, 1.4, 0.5, 1),
            box-shadow 0.18s ease;
        }
        .pf-modal .pf-btn-green:hover:not(:disabled) {
          transform: translateY(-2px) rotate(-1deg);
          box-shadow: 6px 6px 0 #ffd23f;
        }
        .pf-modal .pf-btn-green:disabled { opacity: 0.65; cursor: wait; }
        @media (prefers-reduced-motion: reduce) {
          .pf-dialog { animation: none; }
          .pf-modal button { transition: none; }
        }
      `}</style>

      <div
        className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-[#020612]/85 p-4 backdrop-blur-sm sm:p-6"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeIfIdle()
        }}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={TITLE_ID}
          tabIndex={-1}
          className="pf-dialog pf-modal relative my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[28px] border-2 border-white bg-[#040a18] p-5 text-white shadow-[8px_8px_0_#be185d] outline-none sm:p-7"
        >
          {/* Header */}
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#00ff87] bg-[#060e24] px-3 py-1 text-[10px] font-mono font-black uppercase tracking-wider text-[#00ff87] shadow-[2px_2px_0_#be185d]">
                <Star className="h-3 w-3 fill-current" />
                Private feedback
              </span>
              <h2 id={TITLE_ID} className="mt-3 text-2xl font-black tracking-tight text-white">
                Rate &amp; Feedback
              </h2>
              <p className="mt-1 text-xs font-semibold text-neutral-300">
                Sharing notes for <span className="text-[#ffd23f]">{productName}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={closeIfIdle}
              disabled={submitting}
              aria-label="Close feedback form"
              className="pf-close flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {submitted ? (
            <div className="space-y-4 py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-white bg-[#00ff87] text-[#020612] shadow-[4px_4px_0_#be185d]">
                <CheckCircle2 className="h-8 w-8 stroke-[2.5]" />
              </div>
              <h3 className="text-2xl font-black text-white">Feedback sent. Thank you!</h3>
              <p className="mx-auto max-w-sm text-sm font-medium leading-relaxed text-neutral-300">
                Your note went privately to the INIXA team for{' '}
                <span className="font-bold text-white">{productName}</span>. We read every
                submission.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="pf-btn-green mx-auto mt-2 px-7 py-3"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field: hidden from humans, tempting to bots */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
              >
                <label htmlFor="pf-website">Website</label>
                <input
                  id="pf-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

              {/* Star rating */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-xs font-mono font-black uppercase tracking-wide text-neutral-300">
                    1. Star Rating
                  </span>
                  <span className="text-xs font-mono font-bold text-[#ffd23f]">
                    {RATING_LABELS[rating]}
                  </span>
                </div>
                <div
                  role="radiogroup"
                  aria-label="Star rating"
                  className="flex items-center gap-1.5"
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((value) => {
                    const active = value <= displayRating
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={rating === value}
                        aria-label={`${value} star${value === 1 ? '' : 's'} - ${RATING_LABELS[value]}`}
                        onClick={() => {
                          setRating(value)
                          setError(null)
                        }}
                        onMouseEnter={() => setHoverRating(value)}
                        onFocus={() => setHoverRating(value)}
                        onBlur={() => setHoverRating(0)}
                        className={`pf-star flex h-10 w-10 items-center justify-center rounded-xl ${
                          active ? 'is-active' : ''
                        }`}
                      >
                        <Star className={`h-5 w-5 ${active ? 'fill-current' : ''}`} />
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Category */}
              <div>
                <span className="mb-2 block text-xs font-mono font-black uppercase tracking-wide text-neutral-300">
                  2. What is this about?
                </span>
                <div className="flex flex-wrap gap-2">
                  {CATEGORY_OPTIONS.map(({ value, label, Icon }) => {
                    const active = category === value
                    return (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setCategory(value)}
                        className={`pf-chip inline-flex items-center gap-1.5 rounded-xl px-3 py-2 ${
                          active ? 'is-active' : ''
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Message */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="pf-message"
                    className="text-xs font-mono font-black uppercase tracking-wide text-neutral-300"
                  >
                    3. Your Message
                  </label>
                  <span className="text-[11px] font-mono font-bold text-neutral-400">
                    {message.length}/2000
                  </span>
                </div>
                <textarea
                  id="pf-message"
                  name="message"
                  rows={4}
                  maxLength={2000}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value)
                    if (error) setError(null)
                  }}
                  placeholder="Tell us what you like, what broke, or what you want next..."
                  className="pf-input resize-none"
                />
              </div>

              {/* Optional identity */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="pf-name"
                    className="mb-1.5 block text-xs font-mono font-black uppercase tracking-wide text-neutral-300"
                  >
                    Name <span className="text-neutral-500">(optional)</span>
                  </label>
                  <input
                    id="pf-name"
                    name="name"
                    type="text"
                    maxLength={80}
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="e.g. Alex"
                    className="pf-input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pf-email"
                    className="mb-1.5 block text-xs font-mono font-black uppercase tracking-wide text-neutral-300"
                  >
                    Email <span className="text-neutral-500">(optional)</span>
                  </label>
                  <input
                    id="pf-email"
                    name="email"
                    type="email"
                    maxLength={120}
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="alex@domain.com"
                    className="pf-input"
                  />
                </div>
              </div>
              <p className="-mt-2 text-[11px] font-medium leading-relaxed text-neutral-400">
                Only the INIXA team can read this. Leave your email if you would like a reply.
              </p>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border-2 border-[#ff6b6b] bg-[#2a0714] px-3.5 py-2.5 text-xs font-bold text-[#ffd6d6]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6b6b]" />
                  <span>{error}</span>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={closeIfIdle}
                  disabled={submitting}
                  className="pf-btn-outline justify-center px-5 py-3"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="pf-btn-green justify-center px-6 py-3"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  <span>{submitting ? 'Sending…' : 'Send Feedback'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>,
    document.body,
  )
}
