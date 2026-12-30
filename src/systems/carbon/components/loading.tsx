import { Button, Loading, type LoadingProps } from '@carbon/react'
import { useEffect, useState } from 'react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Overlay } from '../context'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!on) return
    const t = setTimeout(() => setOn(false), 2500)
    return () => clearTimeout(t)
  }, [on])
  const common = { description: String(values.description), small: values.small as boolean, active: values.active as boolean }
  if (!values.withOverlay) return <Loading {...common} withOverlay={false} />
  return (
    <>
      <Button onClick={() => setOn(true)}>Simular carregamento da tela</Button>
      {on && (
        <Overlay>
          <Loading {...common} />
        </Overlay>
      )}
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('description', 'Descrição', 'Carregando', { hint: 'Lida pelo leitor de tela.' }),
    bool('withOverlay', 'Cobrir a tela', false, { hint: 'Bloqueia a interação até terminar.' }),
    bool('small', 'Pequeno'),
    bool('active', 'Girando', true),
  ],
  Preview: ({ values }) => <Demo key={String(values.withOverlay)} values={values} />,
  Usage: () => (
    <Usage
      intro="Indicador indeterminado, para esperas sem previsão. Para ações pontuais, InlineLoading; para conteúdo sendo montado, skeleton."
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Um indicador por área.', node: <Loading withOverlay={false} small description="Carregando pedidos" /> },
          bad: { caption: 'Vários competem pela atenção.', node: <div className="row"><Loading withOverlay={false} small /><Loading withOverlay={false} small /><Loading withOverlay={false} small /></div> },
        },
      ]}
    />
  ),
  code: (v) => example({ imports: ['Loading'], body: jsx('Loading', [str('description', v.description), !v.withOverlay && { key: 'withOverlay', text: 'withOverlay={false}' }, flag('small', v.small), !v.active && { key: 'active', text: 'active={false}' }]) }),
  props: propTable<LoadingProps>()([
    { name: 'withOverlay', type: 'boolean', default: 'true', description: 'Cobre a tela.' },
    { name: 'small', type: 'boolean', default: 'false', description: 'Versão menor.' },
    { name: 'active', type: 'boolean', default: 'true', description: 'Animação ligada.' },
    { name: 'description', type: 'string', default: "'loading'", description: 'Texto para leitores de tela.' },
  ]),
}
export default doc
