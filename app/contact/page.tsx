'use client'

import { useState } from 'react'
import { ContentPage } from '@/components/ContentPage'
import { ArrowUpRight, Mail, MessageCircle, ShieldCheck } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [contactStatus, setContactStatus] = useState<{
    type: 'idle' | 'sending' | 'success' | 'error'
    message: string
  }>({ type: 'idle', message: '' })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setContactStatus({ type: 'sending', message: 'Sending your message…' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const result: unknown = await response.json()
      const message =
        typeof result === 'object' &&
        result !== null &&
        'message' in result &&
        typeof result.message === 'string'
          ? result.message
          : null
      const wasSaved =
        typeof result === 'object' &&
        result !== null &&
        'saved' in result &&
        result.saved === true

      if (response.ok || wasSaved) {
        setContactStatus({ type: 'success', message: message ?? 'Message sent. Thanks for reaching out!' })
        setFormData({ name: '', email: '', message: '' })
        return
      }

      setContactStatus({
        type: 'error',
        message: message ?? 'Your message could not be sent. Please try again.',
      })
    } catch {
      setContactStatus({
        type: 'error',
        message: 'We could not reach the contact service. Check your connection and try again.',
      })
    }
  }

  return (
    <ContentPage
      eyebrow='We’re listening'
      title='Contact us'
      description='Have a question or an idea to make Unitro better? We’d love to hear it.'
    >
      <section className='grid overflow-hidden rounded-[24px] border border-blue-100 bg-card p-5 shadow-[0_20px_60px_rgba(0,0,0,0.2)] md:grid-cols-[1.10fr_1.00fr] gap-6 sm:p-8'>
        <div className='flex flex-col justify-between rounded-[22px] border border-white/10 bg-gradient-to-br from-[#17273a] to-[#0b1017] p-6 text-white sm:p-8'>
          <div>
            <div className='grid h-12 w-12 place-items-center rounded-2xl bg-white/15'>
              <MessageCircle aria-hidden='true' size={23} />
            </div>
            <h2 className='mt-6 text-2xl font-semibold tracking-tight'>Let’s make Unitro better.</h2>
            <p className='mt-3 text-sm leading-6 text-white'>
              Share a question, report something that did not work, or tell us what would make these tools more useful.
            </p>
          </div>
          <div className='mt-8 space-y-4 border-t border-white/20 pt-5'>
            <div className='flex items-start gap-3'>
              <Mail aria-hidden='true' className='mt-0.5 shrink-0' size={17} />
              <p className='text-sm leading-5 text-white'>Your email lets us follow up about your message.</p>
            </div>
            <div className='flex items-start gap-3'>
              <ShieldCheck aria-hidden='true' className='mt-0.5 shrink-0' size={17} />
              <p className='text-sm leading-5 text-white'>Please do not include passwords or payment details.</p>
            </div>
          </div>
        </div>
        <div className='p-5 sm:p-8'>
          <div>
            <h2 className='text-lg font-semibold text-foreground'>Send a message</h2>
            <p className='mt-1 text-sm text-slate-500'>All fields are required.</p>
            <form
              aria-busy={contactStatus.type === 'sending'}
              className='mt-6 space-y-5'
              onSubmit={handleSubmit}
            >
              <label className='block text-sm font-medium text-foreground' htmlFor='contact-name'>
                Name
                <input
                  id='contact-name'
                  name='name'
                  type='text'
                  value={formData.name}
                  onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                  autoComplete='name'
                  maxLength={100}
                  placeholder='Your name'
                  required
                  className='mt-2 h-12 w-full rounded-xl border border-blue-100 bg-card px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100'
                />
              </label>
              <label className='block text-sm font-medium text-foreground' htmlFor='contact-email'>
                Email
                <input
                  id='contact-email'
                  name='email'
                  value={formData.email}
                  onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                  type='email'
                  autoComplete='email'
                  maxLength={254}
                  placeholder='you@example.com'
                  required
                  className='mt-2 h-12 w-full rounded-xl border border-blue-100 bg-card px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100'
                />
              </label>
              <label className='block text-sm font-medium text-foreground' htmlFor='contact-message'>
                Message
                <textarea
                  id='contact-message'
                  name='message'
                  value={formData.message}
                  onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                  rows={5}
                  autoComplete='off'
                  maxLength={5000}
                  placeholder='How can we help?'
                  required
                  className='mt-2 w-full resize-y rounded-xl border border-blue-100 bg-card px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100'
                />
                <span className='mt-1 block text-right text-xs text-slate-500'>{formData.message.length}/5000</span>
              </label>
              <div className='flex flex-wrap items-center gap-4 pt-1'>
                <button
                  className='inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 px-5 text-sm font-semibold text-white shadow-md shadow-blue-100 transition hover:from-blue-800 hover:to-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 disabled:cursor-not-allowed disabled:opacity-60'
                  disabled={contactStatus.type === 'sending'}
                  type='submit'
                >
                  {contactStatus.type === 'sending' ? 'Sending…' : 'Send message'}
                  <ArrowUpRight aria-hidden='true' size={17} />
                </button>
                {contactStatus.message && (
                  <p
                    aria-live='polite'
                    className={`text-sm ${contactStatus.type === 'error' ? 'text-rose-300' : 'text-blue-400'}`}
                    role={contactStatus.type === 'error' ? 'alert' : 'status'}
                  >
                    {contactStatus.message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </ContentPage>
  )
}
