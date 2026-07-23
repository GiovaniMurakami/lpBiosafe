import { WHATSAPP_URL } from '../data'
import Brand from './Brand'
import Icon from './Icon'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-media" aria-hidden="true">
        <img
          src="/images/davinci_fotografia_corporativa_ultra_realista_de_uma_equip.png"
          alt=""
          fetchPriority="high"
        />
        <div className="hero-overlay" />
      </div>

      <div className="container hero-content">
        <Brand variant="light" size="lg" className="hero-brand" />
        <h1 className="hero-anim hero-anim-1">
          Proteja sua indústria com serviços de controle sanitário
        </h1>
        <p className="hero-sub hero-anim hero-anim-2">
          A BioSafe Pest cuida do controle de pragas, pombos, limpeza industrial
          e manutenção — para manter sua empresa limpa, segura e em dia.
        </p>
        <p className="trust-seal hero-anim hero-anim-2">
          Atendimento rápido · Equipe especializada · Indústrias e armazéns
        </p>
        <div className="cta-group hero-cta hero-anim hero-anim-3">
          <a className="btn btn-primary" href="#contato">
            Solicitar Orçamento Agora
          </a>
          <a
            className="btn btn-secondary"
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
