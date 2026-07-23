import { useEffect, useState } from 'react'
import { WHATSAPP_URL } from '../data'
import Brand from './Brand'
import Icon from './Icon'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <Brand href="#inicio" onClick={close} />

        <button
          className={`nav-toggle ${open ? 'open' : ''}`}
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav ${open ? 'open' : ''}`}>
          <a href="#problemas" onClick={close}>
            Problemas
          </a>
          <a href="#servicos" onClick={close}>
            Serviços
          </a>
          <a href="#diferenciais" onClick={close}>
            Diferenciais
          </a>
          <a href="#sobre" onClick={close}>
            Sobre
          </a>
          <a href="#contato" onClick={close}>
            Contato
          </a>
          <a
            className="btn btn-whatsapp btn-nav"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            <Icon name="whatsapp" size={18} />
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  )
}
