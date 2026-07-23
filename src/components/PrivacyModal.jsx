import { useEffect } from 'react'
import { CONTACT } from '../data'

export default function PrivacyModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-panel modal-panel-lg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <h2 id="privacy-title">Política de Privacidade (LGPD)</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Fechar">
            ×
          </button>
        </div>

        <div className="modal-body modal-body-scroll">
          <p>
            Esta Política de Privacidade descreve como a <strong>BioSafe Pest</strong>{' '}
            (“nós”, “controladora”) trata dados pessoais em conformidade com a
            Lei nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais (LGPD).
          </p>

          <h3>1. Controladora dos dados</h3>
          <p>
            BioSafe Pest — Controle de Pragas
            <br />
            E-mail: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <br />
            Privacidade / solicitações LGPD:{' '}
            <a href={`mailto:${CONTACT.privacyEmail}`}>{CONTACT.privacyEmail}</a>
            <br />
            Telefone/WhatsApp: {CONTACT.phone}
            <br />
            Endereço: {CONTACT.address}
          </p>

          <h3>2. Quais dados coletamos</h3>
          <p>Podemos coletar, conforme o uso deste site e do formulário:</p>
          <ul>
            <li>Nome do responsável e nome da empresa</li>
            <li>Telefone / WhatsApp e e-mail</li>
            <li>Tipo de serviço de interesse e mensagem enviada</li>
            <li>
              Dados técnicos de navegação (como IP, data/hora e páginas acessadas),
              quando necessários ao funcionamento e à segurança do site
            </li>
          </ul>
          <p>Não solicitamos dados sensíveis pelo formulário deste site.</p>

          <h3>3. Finalidades do tratamento</h3>
          <p>Utilizamos os dados pessoais para:</p>
          <ul>
            <li>Atender solicitações de orçamento e contato comercial</li>
            <li>Retornar pelo telefone, WhatsApp ou e-mail informados</li>
            <li>Prestar informações sobre serviços contratados ou em negociação</li>
            <li>Cumprir obrigações legais e regulatórias, quando aplicável</li>
            <li>Garantir a segurança e o bom funcionamento do site</li>
          </ul>
          <p>Não utilizamos seus dados para fins diversos sem base legal adequada.</p>

          <h3>4. Bases legais (LGPD)</h3>
          <p>O tratamento pode se apoiar, conforme o caso, em:</p>
          <ul>
            <li>
              <strong>Consentimento</strong> (art. 7º, I) — ao marcar a caixa de
              aceite e enviar o formulário
            </li>
            <li>
              <strong>Execução de procedimentos preliminares</strong> relacionados
              a contrato (art. 7º, V) — quando há solicitação de orçamento ou
              negociação
            </li>
            <li>
              <strong>Legítimo interesse</strong> (art. 7º, IX) — para responder
              contatos espontâneos e melhorar a segurança do site, respeitando
              seus direitos e expectativas
            </li>
            <li>
              <strong>Cumprimento de obrigação legal</strong> (art. 7º, II),
              quando houver exigência normativa
            </li>
          </ul>

          <h3>5. Compartilhamento de dados</h3>
          <p>
            Não vendemos dados pessoais. Podemos compartilhar informações apenas
            quando necessário com:
          </p>
          <ul>
            <li>
              Prestadores de serviço que nos auxiliam (por exemplo, hospedagem,
              ferramentas de comunicação), sob obrigação de confidencialidade
            </li>
            <li>Autoridades públicas, quando houver determinação legal</li>
          </ul>
          <p>
            O botão de WhatsApp redireciona para a plataforma da Meta/WhatsApp,
            que possui política própria de privacidade.
          </p>

          <h3>6. Armazenamento e retenção</h3>
          <p>
            Mantemos os dados somente pelo tempo necessário para cumprir as
            finalidades acima, atender obrigações legais ou defender direitos em
            processos. Depois disso, os dados são eliminados ou anonimizados,
            quando possível.
          </p>

          <h3>7. Segurança</h3>
          <p>
            Adotamos medidas técnicas e administrativas razoáveis para proteger
            os dados pessoais contra acessos não autorizados, perda, alteração
            ou divulgação indevida.
          </p>

          <h3>8. Seus direitos (art. 18 da LGPD)</h3>
          <p>Você pode solicitar, a qualquer momento:</p>
          <ul>
            <li>Confirmação da existência de tratamento</li>
            <li>Acesso aos dados</li>
            <li>Correção de dados incompletos, inexatos ou desatualizados</li>
            <li>Anonimização, bloqueio ou eliminação de dados desnecessários</li>
            <li>Portabilidade, quando aplicável</li>
            <li>Informação sobre compartilhamentos</li>
            <li>Informação sobre a possibilidade de não consentir e consequências</li>
            <li>Revogação do consentimento</li>
            <li>Oposição a tratamento realizado com base em legítimo interesse</li>
          </ul>
          <p>
            Para exercer seus direitos, envie um e-mail para{' '}
            <a href={`mailto:${CONTACT.privacyEmail}`}>{CONTACT.privacyEmail}</a>{' '}
            ou utilize os canais de contato deste site. Responderemos no prazo
            previsto pela legislação.
          </p>
          <p>
            Também é possível apresentar reclamação à Autoridade Nacional de
            Proteção de Dados (ANPD).
          </p>

          <h3>9. Cookies e tecnologias similares</h3>
          <p>
            Este site pode utilizar recursos essenciais ao funcionamento. Caso
            venhamos a utilizar cookies de análise ou marketing, informaremos e,
            quando exigido, solicitaremos o consentimento correspondente.
          </p>

          <h3>10. Menores de idade</h3>
          <p>
            Os serviços e o formulário destinam-se a contatos profissionais /
            empresariais. Não coletamos intencionalmente dados de crianças ou
            adolescentes por este canal.
          </p>

          <h3>11. Atualizações</h3>
          <p>
            Esta política pode ser atualizada para refletir melhorias, mudanças
            legais ou operacionais. A versão vigente estará sempre disponível
            neste site. Última atualização: julho de 2026.
          </p>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Entendi
          </button>
        </div>
      </div>
    </div>
  )
}
