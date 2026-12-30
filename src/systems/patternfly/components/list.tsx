import { List, ListComponent, ListItem, ListVariant, OrderType, type ListProps } from '@patternfly/react-core'
import { CheckCircleIcon } from '@patternfly/react-icons'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'

const steps = ['Criar o projeto', 'Ligar o repositório', 'Escolher o ambiente', 'Implantar', 'Conferir os registros']

function Demo({ values }: { values: Values }) {
  const ordered = values.kind === 'ordered'
  return (
    <List
      component={ordered ? ListComponent.ol : ListComponent.ul}
      type={ordered ? (values.type as OrderType) : undefined}
      variant={values.inline ? ListVariant.inline : undefined}
      isPlain={values.isPlain as boolean}
      isBordered={values.isBordered as boolean}
      iconSize={values.large ? 'large' : 'default'}
    >
      {steps.slice(0, Number(values.count ?? 3)).map((s) => (
        <ListItem key={s} icon={values.icons ? <CheckCircleIcon /> : undefined}>
          {s}
        </ListItem>
      ))}
    </List>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('kind', 'Tipo', 'unordered', [['unordered', 'Marcadores'], ['ordered', 'Numerada']], { prop: 'component' }),
    choice('type', 'Numeração', '1', [['1', '1, 2'], ['a', 'a, b'], ['A', 'A, B'], ['i', 'i, ii'], ['I', 'I, II']], { prop: 'type', hint: 'Só vale na numerada.' }),
    range('count', 'Itens', 3, [2, 5, 1]),
    bool('inline', 'Em linha', false, { prop: 'variant' }),
    bool('isPlain', 'Sem marcadores', false, { prop: 'isPlain' }),
    bool('isBordered', 'Com divisórias', false, { prop: 'isBordered' }),
    bool('icons', 'Ícones', false, { prop: 'icon' }),
    bool('large', 'Ícones grandes', false, { prop: 'iconSize' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Organiza informações curtas para <b>leitura rápida</b>.
        </>
      }
      sections={[
        {
          title: 'Numerada ou não',
          good: { caption: 'Números quando a ordem importa: passos de um processo.', node: <Demo values={{ kind: 'ordered', type: '1', count: 3 }} /> },
          bad: { caption: 'Marcadores sugerem que a ordem tanto faz.', node: <Demo values={{ kind: 'unordered', count: 3 }} /> },
        },
      ]}
      tips={['Ícones de estado ajudam quando cada item é uma condição.', 'Sem marcadores só quando o desenho já separa os itens.']}
    />
  ),
  code: (v) => {
    const ordered = v.kind === 'ordered'
    const item = (s: string): [string, string] => [`  <ListItem${v.icons ? ' icon={<CheckCircleIcon />}' : ''}>${s}</ListItem>`, v.icons ? 'icons' : 'count']
    return example({
      imports: ['List', 'ListItem', ...(ordered ? ['ListComponent'] : []), ...(ordered && v.type !== '1' ? ['OrderType'] : []), ...(v.inline ? ['ListVariant'] : [])],
      extraImports: [icons(!!v.icons && 'CheckCircleIcon')],
      body: lines(
        ['<List', 'kind'],
        ordered && ['  component={ListComponent.ol}', 'kind'],
        ordered && v.type !== '1' && [`  type={OrderType.${({ a: 'lowercaseLetter', A: 'uppercaseLetter', i: 'lowercaseRomanNumber', I: 'uppercaseRomanNumber' } as Record<string, string>)[String(v.type)]}}`, 'type'],
        !!v.inline && ['  variant={ListVariant.inline}', 'inline'],
        !!v.isPlain && ['  isPlain', 'isPlain'],
        !!v.isBordered && ['  isBordered', 'isBordered'],
        !!v.large && ['  iconSize="large"', 'large'],
        '>',
        ...steps.slice(0, Number(v.count)).map(item),
        '</List>',
      ),
    })
  },
  props: propTable<ListProps>()([
    { name: 'component', type: 'ListComponent.ul | ListComponent.ol', default: 'ul', description: 'Com marcadores ou numerada.' },
    { name: 'type', type: 'OrderType', default: "'1'", description: 'Estilo da numeração.' },
    { name: 'variant', type: 'ListVariant.inline', default: '—', description: 'Itens lado a lado.' },
    { name: 'isPlain', type: 'boolean', default: 'false', description: 'Sem marcadores.' },
    { name: 'isBordered', type: 'boolean', default: 'false', description: 'Linhas entre os itens.' },
    { name: 'iconSize', type: "'default' | 'large'", default: "'default'", description: 'Tamanho dos ícones dos itens.' },
  ]),
}

export default doc
