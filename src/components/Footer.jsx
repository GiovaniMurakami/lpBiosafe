import { CONTACT, SERVICES, WHATSAPP_URL } from '../data'
import Brand from './Brand'
import Icon from './Icon'

export default function Footer({ onOpenPrivacy }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand variant="light" size="md" href="#inicio" />
          <p>
            Serviços de controle sanitário para indústrias, fábricas e armazéns —
            com foco em higiene, prevenção e resultado.
          </p>
        </div>

        <div>
          <h3>Serviços</h3>
          <ul>
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.id}>
                <a href="#servicos">{s.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Contato</h3>
          <ul className="footer-contact">
            <li>
              <Icon name="phone" size={18} />
              <a href={`tel:+${CONTACT.phone.replace(/\D/g, '')}`}>{CONTACT.phone}</a>
            </li>
            <li>
              <Icon name="whatsapp" size={18} />
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
            <li>
              <Icon name="mail" size={18} />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <Icon name="map" size={18} />
              <span>{CONTACT.address}</span>
            </li>
          </ul>
          <div className="socials">
            <a href="#" aria-label="LinkedIn">
              LinkedIn
            </a>
            <a href="#" aria-label="Instagram">
              Instagram
            </a>
            <a href="#" aria-label="Facebook">
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} BioSafe Pest. Todos os direitos reservados.</p>
          <button type="button" className="privacy-link" onClick={onOpenPrivacy}>
            Política de Privacidade
          </button>
        </div>
      </div>
    </footer>
  )
}
