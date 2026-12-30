import { useState } from 'react'
import { Backdrop, Bullseye, Button, Spinner, type BackdropProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  return (
    // A camada é `position: fixed`; a caixa com transform a prende à demonstração.
    <div className="ptf-box" style={{ transform: 'translateZ(0)', overflow: 'hidden', height: 180, padding: 16 }}>
      <p>Conteúdo da página.</p>
      <Button
        onClick={() => {
          setOpen(true)
          setTimeout(() => setOpen(false), 2500)
        }}
      >
        Cobrir por alguns segundos
      </Button>
      {open && (
        <Backdrop>
          <Bullseye>{values.spinner ? <Spinner aria-label="Salvando" /> : null}</Bullseye>
        </Backdrop>
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [bool('spinner', 'Indicador no centro', true)],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A camada escurecida que <b>cobre a página</b> e bloqueia a interação. Os diálogos já a trazem.
        </>
      }
      sections={[
        {
          title: 'Bloquear',
          good: { caption: 'Enquanto uma operação curta não pode ser interrompida, com indicação do que acontece.', node: <Demo values={{ spinner: true }} /> },
          bad: { caption: 'Escurecer sem nada em cima parece travamento.', node: <Demo values={{}} /> },
        },
      ]}
      tips={['Sozinha, ela não prende o foco do teclado: para uma decisão, use Modal.', 'Sempre haja uma saída.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Backdrop', 'Button', ...(v.spinner ? ['Bullseye', 'Spinner'] : [])],
      extraImports: [useStateImport],
      setup: [state('open', 'false')],
      body: lines(
        '<>',
        '  <Button onClick={() => setOpen(true)}>Salvar</Button>',
        '  {open && (',
        v.spinner ? ['    <Backdrop>', 'spinner'] : ['    <Backdrop />', 'spinner'],
        !!v.spinner && '      <Bullseye>',
        !!v.spinner && '        <Spinner aria-label="Salvando" />',
        !!v.spinner && '      </Bullseye>',
        !!v.spinner && '    </Backdrop>',
        '  )}',
        '</>',
      ),
    }),
  props: propTable<BackdropProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O que fica sobre a camada.' },
    { name: 'className', type: 'string', default: '—', description: 'Classe extra.' },
  ]),
}

export default doc
