import { useState } from 'react'
import { BrButton } from '@govbr-ds/react-components'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { markup } from '../kit'

// Não há componente React: é o HTML do GOV.BR. A biblioteca oficial monta por JavaScript e pendura no body.
function Bar({ values, onDone }: { values: Values; onDone: () => void }) {
  return (
    <div className="br-cookiebar default" role="region" aria-label="Aviso de cookies">
      <div className="br-modal">
        <div className="br-card">
          <div className="container-fluid p-2">
            <div className="br-modal-body">{String(values.text)}</div>
            <div className="br-modal-footer actions justify-content-end">
              {!!values.policy && (
                <BrButton secondary size="small" onClick={onDone}>
                  Escolher cookies
                </BrButton>
              )}
              <BrButton primary size="small" onClick={onDone}>
                Aceitar
              </BrButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="gv-box" style={{ height: 250, overflow: 'hidden' }}>
      {open ? (
        <Bar values={values} onDone={() => setOpen(false)} />
      ) : (
        <p style={{ textAlign: 'center', marginTop: 90 }}>
          <BrButton secondary size="small" onClick={() => setOpen(true)}>
            Mostrar de novo
          </BrButton>
        </p>
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('text', 'Texto', 'Usamos cookies essenciais para o serviço funcionar e, se você deixar, cookies de medição.', { prop: false }),
    bool('policy', 'Botão para escolher', true, { prop: false }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A barra de cookies <b>pede consentimento</b> na primeira visita, sem impedir a leitura da página.
        </>
      }
      sections={[
        {
          title: 'Escolha',
          good: { caption: 'Recusar é tão fácil quanto aceitar.', node: <div className="row"><BrButton secondary size="small">Só os essenciais</BrButton><BrButton primary size="small">Aceitar</BrButton></div> },
          bad: { caption: 'Só existe "aceitar": não há escolha.', node: <BrButton primary size="small">Aceitar</BrButton> },
        },
      ]}
      tips={['Não carregue o que não é essencial antes da resposta.', 'Deixe mudar de ideia depois, por um link no rodapé.']}
    />
  ),
  code: (v) =>
    markup(
      '<div className="br-cookiebar default" role="region" aria-label="Aviso de cookies">',
      '  <div className="br-modal">',
      '    <div className="br-card">',
      '      <div className="container-fluid p-2">',
      [`        <div className="br-modal-body">${String(v.text).replace(/[<>{}&]/g, '')}</div>`, 'text'],
      '        <div className="br-modal-footer actions justify-content-end">',
      !!v.policy && ['          <button className="br-button secondary small" type="button">Escolher cookies</button>', 'policy'],
      ['          <button className="br-button primary small" type="button">Aceitar</button>', v.policy ? 'accept' : 'policy'],
      '        </div>',
      '      </div>',
      '    </div>',
      '  </div>',
      '</div>',
    ),
  props: [
    { name: 'class="br-cookiebar default"', type: 'classe', default: '—', description: 'Barra presa à base da tela.' },
    { name: '.br-modal-body', type: 'elemento', default: '—', description: 'O texto do aviso.' },
    { name: '.br-modal-footer', type: 'elemento', default: '—', description: 'Os botões.' },
    { name: 'BRCookiebar', type: 'classe do @govbr-ds/core', default: '—', description: 'Versão completa, com grupos de cookies, montada a partir de um JSON.' },
  ],
}

export default doc
