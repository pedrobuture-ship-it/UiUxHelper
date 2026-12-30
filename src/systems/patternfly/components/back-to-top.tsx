import type { ComponentProps } from 'react'
import { BackToTop } from '@patternfly/react-core'
import { flag, jsx, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const Demo = ({ values, id }: { values: Values; id: string }) => (
  <div style={{ position: 'relative' }} className="ptf-wide">
    <div id={id} className="ptf-box" style={{ width: '100%', padding: 12 }}>
      {Array.from({ length: 30 }, (_, i) => (
        <p key={i}>Linha {i + 1} de um registro longo.</p>
      ))}
    </div>
    {/* O botão é `position: fixed`: a camada com transform o prende à caixa. */}
    <div style={{ position: 'absolute', inset: 0, transform: 'translateZ(0)', pointerEvents: 'none' }}>
      <div style={{ pointerEvents: 'auto' }}>
        <BackToTop key={String(values.isAlwaysVisible)} title={String(values.title)} isAlwaysVisible={values.isAlwaysVisible as boolean} scrollableSelector={`#${id}`} />
      </div>
    </div>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Texto', 'Voltar ao topo', { prop: 'title' }),
    bool('isAlwaysVisible', 'Sempre visível', false, { hint: 'Sem isso, só aparece depois de rolar: role a caixa.' }),
  ],
  Preview: ({ values }) => <Demo values={values} id="pf-btt-preview" />,
  Usage: () => (
    <Usage
      intro={
        <>
          Botão fixo no canto inferior direito que <b>leva ao começo</b> de uma página longa.
        </>
      }
      sections={[
        {
          title: 'Quando',
          good: { caption: 'Página com mais de duas telas (no celular, mais de quatro).', node: <Demo values={{ title: 'Voltar ao topo', isAlwaysVisible: true }} id="pf-btt-good" /> },
          bad: { caption: 'Página curta não precisa.', node: <p>Um parágrafo curto.</p> },
        },
      ]}
      tips={['Um por página, sempre no mesmo lugar.', 'Em telas pequenas, pode ficar só com o ícone.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BackToTop'],
      body: jsx('BackToTop', [str('title', v.title), flag('isAlwaysVisible', v.isAlwaysVisible), { text: 'scrollableSelector="#conteudo"' }]),
    }),
  props: propTable<ComponentProps<typeof BackToTop>>()([
    { name: 'title', type: 'string', default: "'Back to top'", description: 'Texto do botão.' },
    { name: 'isAlwaysVisible', type: 'boolean', default: 'false', description: 'Mostra mesmo sem rolagem.' },
    { name: 'scrollableSelector', type: 'string', default: 'a janela', description: 'Elemento que rola.' },
  ]),
}

export default doc
