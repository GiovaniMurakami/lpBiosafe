import { SERVICES } from '../data'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

export default function Services() {
  const ref = useReveal()

  return (
    <section id="servicos" className="section services" ref={ref}>
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Nossos serviços</span>
          <h2>Serviços sanitários para sua empresa</h2>
          <p className="lead">
            Do controle de pragas à limpeza de armazém — tudo pensado para
            indústrias, fábricas e centros de distribuição.
          </p>
        </div>

        <div className="services-visual reveal">
          <img
            src="/images/davinci_imagem_realista_de_pulveriza__o_mecanizada_em__rea.png"
            alt="Pulverização mecanizada BioSafe Pest em área industrial"
            loading="lazy"
          />
          <img
            src="/images/davinci_imagem_realista_de_um_t_cnico_especializado_em_con.png"
            alt="Técnico BioSafe Pest em pulverização manual"
            loading="lazy"
          />
        </div>

        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              className={`service-card reveal reveal-delay-${(index % 3) + 1}`}
            >
              <div className="service-icon">
                <Icon name={service.icon} size={26} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a className="btn btn-outline btn-sm" href="#contato">
                Solicitar Orçamento
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
