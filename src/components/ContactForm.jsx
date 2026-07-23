import { useState } from 'react'
import { SERVICES, WHATSAPP_NUMBER, WHATSAPP_URL } from '../data'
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

export default function ContactForm({ onOpenPrivacy }) {
  const ref = useReveal()
  const [form, setForm] = useState(initial)
  const [sent, setSent] = useState(false)

  const onChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.lgpd) return

    const text = [
      '*Solicitação de Orçamento — BioSafe Pest*',
      `Empresa: ${form.company}`,
      `Responsável: ${form.name}`,
      `Telefone/WhatsApp: ${form.phone}`,
      `E-mail: ${form.email}`,
      `Serviço: ${form.service || 'Não informado'}`,
      `Mensagem: ${form.message || '—'}`,
      'Consentimento LGPD: Sim',
    ].join('\n')

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    )
    setSent(true)
    setForm(initial)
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
                placeholder="(11) 99999-9999"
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
            <button className="btn btn-primary btn-lg" type="submit">
              Quero Receber um Orçamento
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
              Solicitação aberta no WhatsApp. Se a janela não abriu, use o botão
              Preferir WhatsApp.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
