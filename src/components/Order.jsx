import { useMemo, useState } from 'react'
import emailjs from '@emailjs/browser'
import siteConfig from '../config/siteConfig'
import {
  buildOrderSummary,
  copyToClipboard,
  formatPrice,
  mailtoLink,
  whatsappLink,
} from '../config/helpers'
import SectionHeading from './SectionHeading'

const EMPTY_FORM = {
  name: '',
  phone: '',
  email: '',
  address: '',
  quantity: 1,
  message: '',
}

export default function Order() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState('idle') // idle | sending | sent | unconfigured | error
  const [copied, setCopied] = useState(false)

  const total = Number(form.quantity) * siteConfig.BOOK_PRICE

  const emailjsReady = useMemo(() => {
    const { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY } = siteConfig.EMAILJS
    return [SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY].every((value) => value && !value.startsWith('YOUR_'))
  }, [])

  const bankingReady = useMemo(
    () => Object.values(siteConfig.BANKING_DETAILS).every((value) => value && !value.includes('HERE')),
    [],
  )

  const summary = buildOrderSummary({
    bookTitle: siteConfig.BOOK_TITLE,
    name: form.name.trim() || '—',
    phone: form.phone.trim() || '—',
    email: form.email.trim(),
    address: form.address.trim() || '—',
    quantity: form.quantity,
    total,
    message: form.message.trim(),
  })

  const whatsappHref = whatsappLink(siteConfig.WHATSAPP_NUMBER, summary)
  const mailHref = mailtoLink(
    siteConfig.AUTHOR_EMAIL,
    `Order — ${siteConfig.BOOK_TITLE}`,
    summary,
  )

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const setQuantity = (next) => {
    setForm((current) => ({
      ...current,
      quantity: Math.min(20, Math.max(1, Number(next) || 1)),
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return

    if (!emailjsReady) {
      setStatus('unconfigured')
      return
    }

    setStatus('sending')
    try {
      await emailjs.send(
        siteConfig.EMAILJS.SERVICE_ID,
        siteConfig.EMAILJS.TEMPLATE_ID,
        {
          book_title: siteConfig.BOOK_TITLE,
          customer_name: form.name.trim(),
          customer_phone: form.phone.trim(),
          customer_email: form.email.trim() || '—',
          delivery_address: form.address.trim(),
          quantity: String(form.quantity),
          order_total: formatPrice(total),
          additional_message: form.message.trim() || '—',
          order_date: new Date().toLocaleString('en-ZA'),
          to_email: siteConfig.AUTHOR_EMAIL,
        },
        { publicKey: siteConfig.EMAILJS.PUBLIC_KEY },
      )
      setStatus('sent')
    } catch (error) {
      console.error('Order email failed:', error)
      setStatus('error')
    }
  }

  const handleCopyBanking = async () => {
    const text = [
      `Account holder: ${siteConfig.BANKING_DETAILS.ACCOUNT_HOLDER}`,
      `Bank: ${siteConfig.BANKING_DETAILS.BANK_NAME}`,
      `Account number: ${siteConfig.BANKING_DETAILS.ACCOUNT_NUMBER}`,
      `Account type: ${siteConfig.BANKING_DETAILS.ACCOUNT_TYPE}`,
      `Branch code: ${siteConfig.BANKING_DETAILS.BRANCH_CODE}`,
      `Reference: ${siteConfig.BOOK_TITLE} — your name`,
    ].join('\n')

    const ok = await copyToClipboard(text)
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section id="order" className="relative py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          index="04"
          eyebrow="Order"
          title="Get your copy"
          description="Place your order below and it is confirmed personally by WhatsApp or email. Payment by EFT, or arranged directly on WhatsApp."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          {/* Order form */}
          <form
            onSubmit={handleSubmit}
            className="reveal glass hud-brackets rounded-2xl p-6 sm:p-8"
            noValidate
          >
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow">Order form</p>
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.24em] text-stone">
                {formatPrice(siteConfig.BOOK_PRICE)} / copy
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="order-name">
                  Full name *
                </label>
                <input
                  id="order-name"
                  name="name"
                  className="field"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={updateField('name')}
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="label" htmlFor="order-phone">
                  Phone / WhatsApp *
                </label>
                <input
                  id="order-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  className="field"
                  autoComplete="tel"
                  required
                  value={form.phone}
                  onChange={updateField('phone')}
                  placeholder="066 262 7937"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="label" htmlFor="order-email">
                  Email (optional)
                </label>
                <input
                  id="order-email"
                  name="email"
                  type="email"
                  className="field"
                  autoComplete="email"
                  value={form.email}
                  onChange={updateField('email')}
                  placeholder="you@example.com"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="label" htmlFor="order-address">
                  Delivery address *
                </label>
                <textarea
                  id="order-address"
                  name="address"
                  rows="3"
                  className="field resize-none"
                  autoComplete="street-address"
                  required
                  value={form.address}
                  onChange={updateField('address')}
                  placeholder="Street, suburb, city, postal code"
                />
              </div>

              <div>
                <label className="label" htmlFor="order-quantity">
                  Quantity
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuantity(form.quantity - 1)}
                    aria-label="Decrease quantity"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cream/15 text-lg text-cream transition hover:border-gold/60 hover:text-gold-light"
                  >
                    −
                  </button>
                  <input
                    id="order-quantity"
                    name="quantity"
                    type="number"
                    min="1"
                    max="20"
                    className="field text-center"
                    value={form.quantity}
                    onChange={(event) => setQuantity(event.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity(form.quantity + 1)}
                    aria-label="Increase quantity"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cream/15 text-lg text-cream transition hover:border-gold/60 hover:text-gold-light"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex items-end">
                <div className="w-full rounded-xl border border-gold/25 bg-gold/5 px-4 py-3">
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-stone">
                    Total
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-gold-light">
                    {formatPrice(total)}
                  </p>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="label" htmlFor="order-message">
                  Additional message (optional)
                </label>
                <textarea
                  id="order-message"
                  name="message"
                  rows="2"
                  className="field resize-none"
                  value={form.message}
                  onChange={updateField('message')}
                  placeholder="Anything we should know about your order?"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary mt-6 w-full" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending order…' : `Place order · ${formatPrice(total)}`}
            </button>

            <p className="mt-3 text-center font-mono text-[0.55rem] uppercase tracking-[0.2em] text-stone">
              No payment is taken on this site
            </p>

            {/* Status / fallbacks */}
            <div aria-live="polite" className="mt-5">
              {status === 'sent' && (
                <div className="rounded-xl border border-gold/40 bg-gold/10 p-4">
                  <p className="font-display text-lg text-cream">Order request received.</p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-light">
                    Thank you. Your order has been sent — you will be contacted on WhatsApp to confirm
                    delivery and payment.
                  </p>
                  <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-ghost mt-4">
                    Confirm on WhatsApp
                  </a>
                </div>
              )}

              {status === 'unconfigured' && (
                <div className="rounded-xl border border-clay/50 bg-clay/10 p-4">
                  <p className="font-display text-lg text-cream">Email sending isn&apos;t connected yet.</p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-light">
                    The order form is built but the EmailJS keys haven&apos;t been added. Send the same
                    order directly and it will reach the author:
                  </p>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary">
                      Send order on WhatsApp
                    </a>
                    <a href={mailHref} className="btn-ghost">
                      Send order by email
                    </a>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="rounded-xl border border-clay/50 bg-clay/10 p-4">
                  <p className="font-display text-lg text-cream">Something went wrong sending that.</p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-light">
                    Please send the same order directly — nothing was lost:
                  </p>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary">
                      Send order on WhatsApp
                    </a>
                    <a href={mailHref} className="btn-ghost">
                      Send order by email
                    </a>
                  </div>
                </div>
              )}
            </div>
          </form>

          {/* Summary + banking */}
          <aside className="reveal space-y-4 lg:sticky lg:top-28">
            <div className="glass rounded-2xl p-6 sm:p-7">
              <p className="eyebrow">Order summary</p>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-lg text-cream">{siteConfig.BOOK_TITLE}</p>
                  <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.22em] text-stone">
                    {siteConfig.AUTHOR_NAME}
                  </p>
                </div>
                <p className="whitespace-nowrap text-sm text-cream-soft">
                  {formatPrice(siteConfig.BOOK_PRICE)} × {form.quantity}
                </p>
              </div>

              <div className="mt-5 h-px w-full bg-cream/10" />

              <div className="mt-5 flex items-baseline justify-between">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-stone">
                  Total
                </span>
                <span className="font-display text-2xl font-semibold text-gradient-gold">
                  {formatPrice(total)}
                </span>
              </div>

              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-ghost mt-6 w-full">
                Order directly on WhatsApp
              </a>
            </div>

            <div className="glass rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow">Banking details</p>
                {bankingReady && (
                  <button
                    type="button"
                    onClick={handleCopyBanking}
                    className="rounded-full border border-cream/15 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-stone-light transition hover:border-gold/60 hover:text-gold-light"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                )}
              </div>

              {bankingReady ? (
                <dl className="mt-4 space-y-2.5 text-sm">
                  {Object.entries(siteConfig.BANKING_DETAILS).map(([key, value]) => (
                    <div key={key} className="flex items-baseline justify-between gap-4">
                      <dt className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-stone">
                        {key.replaceAll('_', ' ')}
                      </dt>
                      <dd className="text-right text-cream-soft">{value}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-stone-light">
                  Banking details are shared on WhatsApp when you confirm your order. Use your name
                  as the payment reference.
                </p>
              )}
            </div>

            <p className="px-1 font-mono text-[0.55rem] uppercase leading-relaxed tracking-[0.2em] text-stone">
              Orders are confirmed personally by the author.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
