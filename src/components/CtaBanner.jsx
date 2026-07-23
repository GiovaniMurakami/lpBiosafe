import { WHATSAPP_URL } from '../data'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

export default function CtaBanner() {
  const ref = useReveal()

  return (
    <section className="cta-banner" ref={ref}>
      <div className="container cta-banner-inner reveal">
        <div>
          <h2>Não espere a infestação crescer</h2>
          <p>
            Peça agora uma avaliação gratuita e veja a melhor solução para a sua
            empresa.
          </p>
        </div>
        <div className="cta-group">
          <a className="btn btn-secondary" href="#contato">
            Solicitar Avaliação Gratuita
          </a>
          <a
            className="btn btn-ghost-light"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={18} />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
