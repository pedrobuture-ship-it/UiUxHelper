import { useState } from 'react'
import { BrButton } from '@govbr-ds/react-components'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Overlay } from '../context'
import { markup } from '../kit'

const picture = { height: 160, background: 'linear-gradient(135deg, #2670e8, #adcdff 55%, #ffd666)' }
const caption = 'Legenda sobre a imagem'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  if (values.type === 'foco')
    return (
      <>
        <BrButton primary onClick={() => setOpen(true)}>
          Escurecer a tela
        </BrButton>
        {open && (
          <Overlay>
            <div className="br-scrim foco active" onClick={() => setOpen(false)}>
              <p style={{ color: '#fff', textAlign: 'center', marginTop: 40 }}>Clique para fechar</p>
            </div>
          </Overlay>
        )}
      </>
    )
  return (
    <div style={{ width: '100%', maxWidth: 340, textAlign: 'left' }}>
      {values.type === 'legibilidade' ? (
        <div className="br-scrim legibilidade">
          <div style={picture} />
          <div className="scrim-text">{caption}</div>
        </div>
      ) : (
        <div className="br-scrim inibicao">
          <div style={picture} />
        </div>
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Tipo', 'foco', [
      ['foco', 'Foco', 'Escurece a página para destacar o que está na frente.'],
      ['legibilidade', 'Legibilidade', 'Faixa atrás do texto sobre uma imagem.'],
      ['inibicao', 'Inibição', 'Cobre uma área que não pode ser usada agora.'],
    ], { prop: 'class' }),
  ],
  Preview: ({ values }) => <Demo key={String(values.type)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Scrim é a <b>película</b> que se põe sobre algo para mudar a atenção: focar, dar leitura ou bloquear.
        </>
      }
      sections={[
        {
          title: 'Texto sobre imagem',
          good: {
            caption: 'Faixa escura garante o contraste.',
            node: (
              <div className="br-scrim legibilidade">
                <div style={picture} />
                <div className="scrim-text">{caption}</div>
              </div>
            ),
          },
          bad: {
            caption: 'Texto solto some na parte clara.',
            node: (
              <div style={{ ...picture, display: 'flex', alignItems: 'end', justifyContent: 'end', padding: 8, color: '#fff' }}>{caption}</div>
            ),
          },
        },
      ]}
      tips={['O foco quase sempre vem junto com um modal ou menu: não precisa montar à parte.', 'Inibição é só visual: desative também os controles cobertos.']}
    />
  ),
  code: (v) =>
    v.type === 'foco'
      ? markup('<div className="br-scrim foco active" onClick={close}>', '  {/* o que fica na frente */}', '</div>')
      : v.type === 'legibilidade'
        ? markup('<div className="br-scrim legibilidade">', '  <img src="/foto.jpg" alt="" />', [`  <div className="scrim-text">${caption}</div>`, 'type'], '</div>')
        : markup(['<div className="br-scrim inibicao">', 'type'], '  <img src="/foto.jpg" alt="" />', '</div>'),
  props: [
    { name: 'class="foco active"', type: 'classe', default: '—', description: 'Cobre a tela; sem "active" fica escondido.' },
    { name: 'class="legibilidade"', type: 'classe', default: '—', description: 'Com um filho .scrim-text.' },
    { name: 'class="inibicao"', type: 'classe', default: '—', description: 'Película sobre o conteúdo.' },
  ],
}

export default doc
