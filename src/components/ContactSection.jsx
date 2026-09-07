import { useState } from 'react'
import SectionTitle from './SectionTitle'

function ContactSection({ theme }) {
  const isDark = theme === 'dark'
  const formAction = 'https://formspree.io/f/xaqlkelr'
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('idle')
  const [feedbackMessage, setFeedbackMessage] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    setIsSubmitting(true)
    setSubmitStatus('idle')
    setFeedbackMessage('')

    try {
      const response = await fetch(formAction, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('No se pudo enviar el mensaje.')
      }

      form.reset()
      setSubmitStatus('success')
      setFeedbackMessage('Mensaje enviado correctamente. Te voy a responder a la brevedad.')
    } catch (error) {
      setSubmitStatus('error')
      setFeedbackMessage('Hubo un problema al enviar el mensaje. Probá de nuevo en unos minutos.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contacto" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          title="Contacto"
          theme={theme}
        />

        <div className="mx-auto max-w-3xl">
          <div
            className={`rounded-[2rem] border p-6 shadow-[0_24px_60px_-36px_rgba(15,23,42,0.35)] backdrop-blur-sm transition-colors duration-500 sm:p-8 ${
              isDark
                ? 'border-slate-700/80 bg-slate-900/75 shadow-[0_24px_70px_-36px_rgba(2,6,23,0.75)]'
                : 'border-white/75 bg-white/72'
            }`}
          >
            <form action={formAction} method="POST" onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="nombre" className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  placeholder="Tu nombre"
                  required
                  className={`w-full rounded-2xl border px-4 py-3 outline-none transition placeholder:text-slate-400 ${
                    isDark
                      ? 'border-slate-700 bg-slate-950/70 text-slate-100 focus:border-sky-400 focus:bg-slate-950'
                      : 'border-slate-200/90 bg-slate-50/90 text-slate-900 focus:border-sky-300 focus:bg-white'
                  }`}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="tuemail@ejemplo.com"
                  required
                  className={`w-full rounded-2xl border px-4 py-3 outline-none transition placeholder:text-slate-400 ${
                    isDark
                      ? 'border-slate-700 bg-slate-950/70 text-slate-100 focus:border-sky-400 focus:bg-slate-950'
                      : 'border-slate-200/90 bg-slate-50/90 text-slate-900 focus:border-sky-300 focus:bg-white'
                  }`}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="mensaje" className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows="6"
                  placeholder="Escribí tu mensaje acá"
                  required
                  className={`w-full rounded-2xl border px-4 py-3 outline-none transition placeholder:text-slate-400 ${
                    isDark
                      ? 'border-slate-700 bg-slate-950/70 text-slate-100 focus:border-sky-400 focus:bg-slate-950'
                      : 'border-slate-200/90 bg-slate-50/90 text-slate-900 focus:border-sky-300 focus:bg-white'
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`inline-flex rounded-full px-5 py-3 text-sm font-medium transition ${
                  isDark
                    ? 'bg-sky-500 text-slate-950 hover:bg-sky-400 disabled:bg-slate-700 disabled:text-slate-300'
                    : 'bg-slate-900 text-white hover:bg-slate-700 disabled:bg-slate-300 disabled:text-slate-500'
                }`}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar'}
              </button>

              {submitStatus !== 'idle' ? (
                <div
                  className={`rounded-2xl border px-4 py-3 text-sm leading-6 ${
                    submitStatus === 'success'
                      ? isDark
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                        : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      : isDark
                        ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                        : 'border-rose-200 bg-rose-50 text-rose-700'
                  }`}
                >
                  {feedbackMessage}
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
