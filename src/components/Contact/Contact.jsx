import { Component } from 'react'
import css from './Contact.module.css'

const CONTACT_EMAIL = 'sitedotcom.support@gmail.com'
const PRIVACY_URL = '/policy-privacy' // <- zmień na właściwy adres swojej polityki prywatności

const CONTACT_CARDS = [
  {
    id: 'email',
    title: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
  {
    id: 'telegram',
    title: 'Telegram',
    value: '@sitedotcom_dev',
    href: 'https://t.me/sitedotcom_dev',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 4L3 11.5l6 2.2m12-9.7l-3.3 16-6.7-5m10-11l-10 9.3" />
      </svg>
    ),
  },
  {
    id: 'dostepnosc',
    title: 'Dostępność',
    value: 'Wieczorami w dni robocze i w weekendy',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--indigo)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </svg>
    ),
  },
]

// Gotowy link mailto z treścią formularza, na wypadek gdyby serwer nie odpowiedział
const buildMailto = ({ name, email, topic, message }) => {
  const subject = `Zapytanie: ${topic || 'projekt'} (${name})`
  const body = `Imię: ${name}\nE-mail: ${email}\nTemat: ${topic || '-'}\n\n${message}`
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export class Contact extends Component {
  state = {
    status: 'idle', // 'idle' | 'sending' | 'sent' | 'error'
    fallbackHref: '',
  }

  handleSubmit = async (e) => {
    e.preventDefault()
    if (this.state.status === 'sending') return

    const form = e.target
    const data = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      topic: form.elements.topic.value.trim(),
      message: form.elements.message.value.trim(),
      website: form.elements.website.value, // honeypot
      consent: form.elements.consent.checked,
    }

    this.setState({ status: 'sending', fallbackHref: '' })

    // limit czasu po stronie przeglądarki: formularz nigdy nie wisi w nieskończoność
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 15000)

    try {
      const response = await fetch('/.netlify/functions/sendEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal,
      })
      const result = await response.json().catch(() => ({}))

      if (response.ok && result.ok) {
        this.setState({ status: 'sent' })
        form.reset()
      } else {
        this.setState({ status: 'error', fallbackHref: buildMailto(data) })
      }
    } catch (error) {
      console.error(error)
      // dane zostają w formularzu, nic nie jest tracone
      this.setState({ status: 'error', fallbackHref: buildMailto(data) })
    } finally {
      clearTimeout(timer)
    }
  }

  render() {
    const { status, fallbackHref } = this.state

    return (
      <section id="contact">
        <div className={css.contactContainer}>
          <div className={css.contactTitle}>
            <span className={css.contactTag}>{'< contact />'}</span>
            <h2>Przeczytałeś? Napisz do mnie i porozmawiamy o twoim projekcie</h2>
            <p>Napisz do mnie, a przygotuję bezpłatną wycenę Twojego projektu. Odpowiadam zwykle w ciągu 24 godzin.</p>
          </div>

          <div className={css.contactWrapper}>
            <div className={css.contactInfo}>
              {CONTACT_CARDS.map((card) => {
                const content = (
                  <>
                    <div className={css.contactIcon}>{card.icon}</div>
                    <div>
                      <h3>{card.title}</h3>
                      <p>{card.value}</p>
                    </div>
                  </>
                )

                return card.href ? (
                  <a className={css.contactCard} href={card.href} key={card.id}>
                    {content}
                  </a>
                ) : (
                  <div className={css.contactCard} key={card.id}>
                    {content}
                  </div>
                )
              })}
            </div>

            <form className={css.contactForm} onSubmit={this.handleSubmit}>
              <div className={css.formRow}>
                <input type="text" name="name" placeholder="Imię i nazwisko" maxLength={100} required />
                <input type="email" name="email" placeholder="Adres e-mail" maxLength={200} required />
              </div>
              <input className={css.formTopic} type="text" name="topic" placeholder="Temat projektu" maxLength={150} />
              <textarea name="message" placeholder="Opisz swój projekt..." maxLength={5000} required />

              {/* honeypot, ukryty dla ludzi */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off"
                style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true" />

              <label className={css.formConsent}>
                <input type="checkbox" name="consent" required />
                <span>
                  Wyrażam zgodę na przetwarzanie moich danych osobowych (imię, adres e-mail, treść
                  wiadomości) wyłącznie w celu skontaktowania się ze mną w sprawie mojego zapytania.
                  Szczegóły w <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">Polityce prywatności</a>.
                </span>
              </label>

              <button className={css.formButton} type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Wysyłanie...' : 'Wyślij wiadomość'}
              </button>

              {status === 'sent' && (
                <p role="status" style={{ marginTop: '16px', color: '#22C55E', fontWeight: '600' }}>
                  Dziękuję! Odpowiem najszybciej, jak to możliwe.
                </p>
              )}
              {status === 'error' && (
                <p role="alert" style={{ marginTop: '16px', color: '#EF4444', fontWeight: '600' }}>
                  Coś poszło nie tak, ale Twoja wiadomość nie przepadła: zostaje w formularzu.
                  Spróbuj ponownie lub{' '}
                  <a href={fallbackHref} style={{ color: 'inherit', textDecoration: 'underline' }}>
                    wyślij ją z własnej poczty
                  </a>{' '}
                  (adres: {CONTACT_EMAIL}).
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    )
  }
}