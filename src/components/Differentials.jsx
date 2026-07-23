import { DIFFERENTIALS } from '../data'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

export default function Differentials() {
  const ref = useReveal()

  return (
    <section id="diferenciais" className="section differentials" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Por que a BioSafe Pest</span>
          <h2>O que nos diferencia</h2>
          <p className="lead">
            Mais do que dedetização: um parceiro para manter sua empresa limpa,
            segura e com o controle sanitário em dia.
          </p>
        </div>

        <div className="diff-grid">
          {DIFFERENTIALS.map((item, index) => (
            <article
              key={item.title}
              className={`diff-item reveal reveal-delay-${(index % 3) + 1}`}
            >
              <div className="diff-icon">
                <Icon name="check" size={22} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
