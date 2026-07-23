import { PROBLEMS } from '../data'
import { useReveal } from '../hooks/useReveal'
import Icon from './Icon'

export default function Problems() {
  const ref = useReveal()

  return (
    <section id="problemas" className="section problems" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Problemas e soluções</span>
          <h2>Situações comuns que atrapalham o dia a dia</h2>
          <p className="lead">
            Se algum desses problemas aparece na sua empresa, a BioSafe Pest pode
            ajudar com um serviço direto e eficiente.
          </p>
        </div>

        <div className="problems-grid">
          {PROBLEMS.map((item, index) => (
            <article
              key={item.problem}
              className={`problem-item reveal reveal-delay-${(index % 3) + 1}`}
            >
              <div className="problem-side">
                <span className="problem-label">Problema</span>
                <h3>{item.problem}</h3>
              </div>
              <div className="solution-side">
                <span className="solution-label">
                  <Icon name="check" size={16} />
                  Solução BioSafe
                </span>
                <p>{item.solution}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
