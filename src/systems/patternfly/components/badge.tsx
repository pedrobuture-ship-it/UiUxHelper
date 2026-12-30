import { Badge, type BadgeProps } from '@patternfly/react-core'
import { jsx, propTable } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { attr, example } from '../kit'

const shown = (v: Values) => (Number(v.count) > Number(v.max) ? `${v.max}+` : String(v.count))

function Demo({ values }: { values: Values }) {
  return (
    <span>
      {String(values.context)}{' '}
      <Badge isRead={values.isRead as boolean} isDisabled={values.isDisabled as boolean} screenReaderText="itens">
        {shown(values)}
      </Badge>
    </span>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('context', 'Texto ao lado', 'Mensagens'),
    range('count', 'Quantidade', 7, [0, 1200, 1]),
    range('max', 'Limite exibido', 999, [9, 999, 10]),
    bool('isRead', 'Já lido', false, { prop: 'isRead' }),
    bool('isDisabled', 'Desativado', false, { prop: 'isDisabled' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um <b>número</b> pequeno junto de um nome: quantos itens há ali.
        </>
      }
      sections={[
        {
          title: 'Lido e não lido',
          good: { caption: 'Destaque para o que é novo; discreto para o que já foi visto.', node: <><Demo values={{ context: 'Novas', count: 3, max: 999 }} /><Demo values={{ context: 'Todas', count: 41, max: 999, isRead: true }} /></> },
          bad: { caption: 'Números enormes por extenso desalinham tudo: limite (999+).', node: <Demo values={{ context: 'Registros', count: 1048576, max: 99999999 }} /> },
        },
      ]}
      tips={['Para palavras ou categorias use Label.', 'Dê ao leitor de tela o que o número conta (screenReaderText).']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Badge'],
      body: jsx(
        'Badge',
        [{ text: `screenReaderText=${attr('itens')}` }, !!v.isRead && { text: 'isRead', key: 'isRead' }, !!v.isDisabled && { text: 'isDisabled', key: 'isDisabled' }],
        [{ text: shown(v), key: Number(v.count) > Number(v.max) ? 'max' : 'count' }],
      ),
    }),
  props: propTable<BadgeProps>()([
    { name: 'isRead', type: 'boolean', default: 'false', description: 'Aparência discreta.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativado.' },
    { name: 'screenReaderText', type: 'string', default: '—', description: 'O que o número conta.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O número.' },
  ]),
}

export default doc
