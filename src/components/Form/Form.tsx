import { useState } from 'react'
import type { FormEvent } from 'react'
import { Container, ContainerSucces } from './styles'
import { profile } from '../../data/profile'

export function Form() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const subject = encodeURIComponent('Portfolio inquiry for Prachi Gupta')
    const body = encodeURIComponent(`From: ${email}\n\n${message}`)

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  if (sent) {
    return (
      <ContainerSucces>
        <h3>Your email draft is ready.</h3>
        <button
          onClick={() => {
            setSent(false)
          }}
        >
          Send another message
        </button>
      </ContainerSucces>
    )
  }

  return (
    <Container>
      <h2>Send a short note</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Your email"
          id="email"
          type="email"
          name="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
          }}
          required
        />
        <textarea
          required
          placeholder="Tell me what you are building."
          id="message"
          name="message"
          value={message}
          onChange={(event) => {
            setMessage(event.target.value)
          }}
        />
        <button type="submit" disabled={!email || !message}>
          Open email draft
        </button>
      </form>
    </Container>
  )
}
