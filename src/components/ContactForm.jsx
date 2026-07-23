import { useState } from 'react'
import { SERVICES, WHATSAPP_URL } from '../data'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

const initial = {
  company: '',
  name: '',
  phone: '',
  email: '',
  service: '',
  message: '',
  lgpd: false,
}

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

export default function ContactForm({ onOpenPrivacy }) {
  const ref = useReveal()
  const [form, setForm] = useState(initial)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!form.lgpd || loading) return

    if (!API_URL) {
      setError('API de contato não configurada. Defina VITE_API_URL.')
      return
    }

    setLoading(true)
    setError('')
    setSent(false)

    try {
      const response = await fetch(`${API_URL}/contato`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company: form.company,
          name: form.name,
          phone: form.phone,
          email: form.email,
          service: form.service,
          message: form.message || undefined,
          lgpd: true,
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setError(data.mensagem || 'Não foi possível enviar. Tente novamente.')
        return
      }

      setSent(true)
      setForm(initial)
    } catch {
      setError('Falha de conexão. Verifique sua internet e tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contato" className="section contact" ref={ref}>
      <div className="container contact-grid">
        <div className="contact-intro reveal">
          <span className="eyebrow">Orçamento</span>
          <h2>Peça um orçamento para sua empresa</h2>
          <p className="lead">
            Preencha o formulário e nossa equipe retorna com uma proposta clara
            para a sua necessidade. Se preferir, fale direto pelo WhatsApp.
          </p>
        </div>

        <form className="contact-form reveal reveal-delay-1" onSubmit={onSubmit}>
          <div className="form-row">
            <label className="field">
              <span className="field-label">Nome da empresa</span>
              <input
                name="company"
                value={form.company}
                onChange={onChange}
                required
                placeholder="Ex.: Indústria XYZ"
                autoComplete="organization"
              />
            </label>
            <label className="field">
              <span className="field-label">Nome do responsável</span>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                required
                placeholder="Seu nome"
                autoComplete="name"
              />
            </label>
          </div>

          <div className="form-row">
            <label className="field">
              <span className="field-label">Telefone / WhatsApp</span>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={onChange}
                required
                placeholder="(19) 99827-5676"
                autoComplete="tel"
              />
            </label>
            <label className="field">
              <span className="field-label">E-mail</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                required
                placeholder="voce@empresa.com.br"
                autoComplete="email"
              />
            </label>
          </div>

          <label className="field field-full">
            <span className="field-label">Tipo de serviço desejado</span>
            <span className={`select-wrap ${form.service ? 'has-value' : ''}`}>
              <select
                name="service"
                value={form.service}
                onChange={onChange}
                required
                aria-label="Tipo de serviço desejado"
              >
                <option value="" disabled>
                  Selecione um serviço
                </option>
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Avaliação completa">
                  Avaliação completa / vários serviços
                </option>
              </select>
            </span>
          </label>

          <label className="field field-full">
            <span className="field-label">Mensagem</span>
            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={onChange}
              placeholder="Conte brevemente o que você precisa."
            />
          </label>

          <div className="lgpd-box">
            <label className="lgpd-consent">
              <input
                type="checkbox"
                name="lgpd"
                checked={form.lgpd}
                onChange={onChange}
                required
              />
              <span>
                Li e concordo com a Política de Privacidade e autorizo o
                tratamento dos meus dados pessoais pela BioSafe Pest para retorno
                do orçamento e contato comercial, nos termos da LGPD.
              </span>
            </label>
            <button
              type="button"
              className="privacy-link-btn"
              onClick={onOpenPrivacy}
            >
              Ler Política de Privacidade
            </button>
          </div>

          <div className="form-actions">
            <button className="btn btn-primary btn-lg" type="submit" disabled={loading}>
              {loading ? 'Enviando…' : 'Quero Receber um Orçamento'}
            </button>
            <a
              className="btn btn-whatsapp btn-lg"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={18} />
              Preferir WhatsApp
            </a>
          </div>

          {sent && (
            <p className="form-success" role="status">
              Solicitação recebida com sucesso. Em breve retornamos o contato.
            </p>
          )}
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
