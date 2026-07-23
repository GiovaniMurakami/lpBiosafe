import { useReveal } from '../hooks/useReveal'

export default function About() {
  const ref = useReveal()

  return (
    <section id="sobre" className="section about" ref={ref}>
      <div className="container about-grid">
        <div className="about-media reveal">
          <img
            src="/images/davinci_fotografia_corporativa_ultra_realista_em_ambiente_.png"
            alt="Equipe BioSafe Pest em ambiente industrial"
            loading="lazy"
          />
        </div>
        <div className="about-copy reveal reveal-delay-1">
          <span className="eyebrow">Sobre a BioSafe Pest</span>
          <h2>Controle sanitário para indústrias e empresas</h2>
          <p>
            A BioSafe Pest atende indústrias alimentícias, centros de
            distribuição, fábricas e galpões que precisam manter higiene e
            controle de pragas no dia a dia.
          </p>
          <p>
            Com equipe especializada e planos sob medida, ajudamos sua empresa a
            evitar prejuízos, reduzir riscos e manter o ambiente protegido.
          </p>
          <ul className="about-list">
            <li>Experiência em ambientes industriais</li>
            <li>Atendimento personalizado para cada empresa</li>
            <li>Foco em prevenção, higiene e resultado</li>
          </ul>
          <a className="btn btn-primary" href="#contato">
            Falar com a BioSafe Pest
          </a>
        </div>
      </div>
    </section>
  )
}
