import { Check } from 'baseui/icon'
import { Tag, type TagProps } from 'baseui/tag'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, choice, select, txt, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const kinds = { gray: 'Neutro.', blue: 'Informação.', green: 'Deu certo.', yellow: 'Atenção.', red: 'Problema.', purple: 'Categoria à parte.' }

const doc: ComponentDoc = {
  controls: [
    variant('kind', 'Cor', 'blue', kinds),
    txt('label', 'Texto', 'Motorista parceiro', { prop: 'children' }),
    choice('hierarchy', 'Peso', 'secondary', [['primary', 'Forte'], ['secondary', 'Suave']]),
    select('size', 'Tamanho', 'small', ['xSmall', 'small', 'medium', 'large']),
    bool('start', 'Ícone', false, { prop: 'startEnhancer' }),
    bool('closeable', 'Removível'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <Tag
      kind={values.kind as TagProps['kind']}
      hierarchy={values.hierarchy as TagProps['hierarchy']}
      size={values.size as TagProps['size']}
      startEnhancer={values.start ? () => <Check size={14} /> : undefined}
      closeable={values.closeable as boolean}
      disabled={values.disabled as boolean}
      onActionClick={() => {}}
    >
      {String(values.label)}
    </Tag>
  ),
  Sample: ({ option }) => (
    <Tag kind={option as TagProps['kind']} closeable={false}>
      Texto
    </Tag>
  ),
  Usage: () => (
    <Usage
      intro="Tag classifica ou descreve um item em uma ou duas palavras, e pode ser removível quando representa um filtro."
      sections={[
        {
          title: 'Cor com texto',
          good: { caption: 'A palavra diz o estado.', node: <div className="row"><Tag kind="red" closeable={false}>Cancelada</Tag></div> },
          bad: { caption: 'Só a cor não informa.', node: <div className="row"><Tag kind="red" closeable={false}>Viagem</Tag></div> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      from: 'tag',
      imports: ['Tag'],
      extraImports: [!!v.start && { key: 'start', text: "import { Check } from 'baseui/icon'" }],
      body: jsx(
        'Tag',
        [str('kind', v.kind, 'gray'), str('hierarchy', v.hierarchy, 'secondary'), str('size', v.size, 'small'), !!v.start && { key: 'start', text: 'startEnhancer={() => <Check size={14} />}' }, v.closeable ? { key: 'closeable', text: 'onActionClick={() => {}}' } : { key: 'closeable', text: 'closeable={false}' }, flag('disabled', v.disabled)],
        [text('label', v.label)],
      ),
    }),
  props: propTable<TagProps>()([
    { name: 'kind', type: 'KIND', default: "'gray'", description: 'Cor.' },
    { name: 'hierarchy', type: "'primary' | 'secondary'", default: "'secondary'", description: 'Peso visual.' },
    { name: 'size', type: 'SIZE', default: "'small'", description: 'De xSmall a large.' },
    { name: 'closeable', type: 'boolean', default: 'true', description: 'Mostra o botão de remover.' },
    { name: 'onActionClick', type: '(evento) => void', default: '—', description: 'Clique em remover.' },
    { name: 'onClick', type: '(evento) => void', default: '—', description: 'Torna a tag clicável.' },
    { name: 'startEnhancer', type: 'componente', default: '—', description: 'Antes do texto.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
