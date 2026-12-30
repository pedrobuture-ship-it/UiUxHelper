import { Content, ContentVariants, type ContentProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, lines } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <NoNavigation className="ptf-wide">
      <Content isEditorial={values.isEditorial as boolean}>
        <Content component={ContentVariants.h2}>{String(values.title)}</Content>
        <Content component={ContentVariants.p}>
          Cada implantação passa por verificações antes de receber tráfego. <Content component={ContentVariants.a} href="#saiba">Saiba como funciona</Content>.
        </Content>
        {!!values.list && (
          <Content component={ContentVariants.ul} isPlainList={values.isPlainList as boolean}>
            <Content component={ContentVariants.li}>Verificação de saúde</Content>
            <Content component={ContentVariants.li}>Troca gradual</Content>
          </Content>
        )}
        {!!values.quote && <Content component={ContentVariants.blockquote}>Se a verificação falhar, a versão anterior continua no ar.</Content>}
        {!!values.small && <Content component={ContentVariants.small}>Atualizado em março de 2026.</Content>}
      </Content>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Como implantamos'),
    bool('list', 'Lista', true),
    bool('isPlainList', 'Lista sem marcadores', false, { prop: 'isPlainList' }),
    bool('quote', 'Citação', true),
    bool('small', 'Texto pequeno', true),
    bool('isEditorial', 'Estilo editorial', false, { prop: 'isEditorial', hint: 'Texto maior, para leitura longa.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Aplica a <b>tipografia do sistema</b> a um bloco de texto: títulos, parágrafos, listas, links e citações.
        </>
      }
      sections={[
        {
          title: 'Comprimento de linha',
          good: { caption: 'Linhas entre 20 e 100 caracteres se leem bem.', node: <div style={{ maxWidth: '45ch' }}><Content component="p">Cada implantação passa por verificações antes de receber tráfego dos usuários.</Content></div> },
          bad: { caption: 'Uma linha sem fim cansa o olho.', node: <div style={{ overflow: 'hidden' }}><div style={{ whiteSpace: 'nowrap' }}><Content component="p">Cada implantação passa por verificações antes de receber tráfego dos usuários e, se alguma delas falhar, a versão anterior continua no ar.</Content></div></div> },
        },
      ]}
      tips={['Um título isolado, fora de um bloco de texto, é papel do Title.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Content', 'ContentVariants'],
      body: lines(
        v.isEditorial ? ['<Content isEditorial>', 'isEditorial'] : '<Content>',
        [`  <Content component={ContentVariants.h2}>{${JSON.stringify(String(v.title))}}</Content>`, 'title'],
        '  <Content component={ContentVariants.p}>Cada implantação passa por verificações.</Content>',
        !!v.list && [`  <Content component={ContentVariants.ul}${v.isPlainList ? ' isPlainList' : ''}>`, v.isPlainList ? 'isPlainList' : 'list'],
        !!v.list && '    <Content component={ContentVariants.li}>Verificação de saúde</Content>',
        !!v.list && '  </Content>',
        !!v.quote && ['  <Content component={ContentVariants.blockquote}>A versão anterior continua no ar.</Content>', 'quote'],
        !!v.small && ['  <Content component={ContentVariants.small}>Atualizado em março.</Content>', 'small'],
        '</Content>',
      ),
    }),
  props: propTable<ContentProps>()([
    { name: 'component', type: "'h1' … 'h6' | 'p' | 'a' | 'small' | 'blockquote' | 'pre' | 'ul' | 'ol' | 'dl' | 'li' | 'dt' | 'dd' | 'hr'", default: '—', description: 'Elemento; sem ele, é o contêiner.' },
    { name: 'isEditorial', type: 'boolean', default: 'false', description: 'Tipografia maior, para leitura.' },
    { name: 'isPlainList', type: 'boolean', default: 'false', description: 'Lista sem marcadores.' },
    { name: 'isVisitedLink', type: 'boolean', default: 'false', description: 'Muda a cor de links visitados.' },
  ]),
}

export default doc
