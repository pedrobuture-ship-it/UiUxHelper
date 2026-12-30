import { SkipToContent, type SkipToContentProps } from '@patternfly/react-core'
import { jsx, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values, id }: { values: Values; id: string }) {
  return (
    <div className="ptf-wide">
      <div className="ptf-box" style={{ width: '100%', height: 150, padding: 12, overflow: 'hidden' }}>
        <SkipToContent
          href={window.location.href}
          className={values.shown ? 'ptf-skip-shown' : undefined}
          onClick={(e) => {
            e.preventDefault()
            document.getElementById(id)?.focus()
          }}
        >
          {String(values.label)}
        </SkipToContent>
        <p>Menu · Projetos · Pessoas · Relatórios</p>
        <div id={id} tabIndex={-1} className="ptf-block">
          Conteúdo principal
        </div>
      </div>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Pular para o conteúdo'),
    bool('shown', 'Mostrar sem foco', true, { hint: 'No uso real o atalho fica fora da tela até receber o foco: desligue, clique na caixa e aperte Tab.' }),
  ],
  Preview: ({ values }) => <Demo values={values} id="pf-skip-preview" />,
  Usage: () => (
    <Usage
      intro={
        <>
          Primeiro item focável da página: quem usa teclado ou leitor de tela <b>pula o menu</b> e vai direto ao conteúdo.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Diz aonde leva.', node: <Demo values={{ label: 'Pular para o conteúdo', shown: true }} id="pf-skip-good" /> },
          bad: { caption: '“Pular” sozinho não informa o destino.', node: <Demo values={{ label: 'Pular', shown: true }} id="pf-skip-bad" /> },
        },
      ]}
      tips={['Entregue-o pela prop skipToContent da Page e dê à área principal o mesmo id (mainContainerId).', 'Não o esconda com display: none: ele precisa receber o foco.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Page', 'SkipToContent'],
      body: jsx('Page', [{ text: `skipToContent={<SkipToContent href="#conteudo">{${JSON.stringify(String(v.label))}}</SkipToContent>}`, key: 'label' }, { text: 'mainContainerId="conteudo"' }]),
    }),
  props: propTable<SkipToContentProps>()([
    { name: 'href', type: 'string', default: '—', description: 'Âncora do conteúdo principal.' },
    { name: 'children', type: 'ReactNode', default: "'Skip to Content'", description: 'Texto do atalho.' },
    { name: 'className', type: 'string', default: '—', description: 'Classe extra.' },
  ]),
}

export default doc
