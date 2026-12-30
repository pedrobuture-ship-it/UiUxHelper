import { Button, InteractionTag, InteractionTagPrimary, InteractionTagSecondary, Tag, TagGroup, type TagProps } from '@fluentui/react-components'
import { useState } from 'react'
import { bool, choice, variant } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const names = ['Urgente', 'Garantia', 'Orçamento']

function Tags({ values }: { values: Values }) {
  const [list, setList] = useState(names)
  const look = {
    appearance: values.appearance as TagProps['appearance'],
    size: values.size as TagProps['size'],
  }
  // TagGroup não repassa o formato: ele vai em cada tag.
  const shape = values.shape as TagProps['shape']
  return (
    <div className="stack" style={{ alignItems: 'center' }}>
      <TagGroup {...look} dismissible={values.dismissible as boolean} onDismiss={(_, d) => setList((l) => l.filter((n) => n !== d.value))} aria-label="Marcadores">
        {list.map((n) =>
          values.interaction ? (
            <InteractionTag key={n} value={n} shape={shape}>
              <InteractionTagPrimary hasSecondaryAction={values.dismissible as boolean}>{n}</InteractionTagPrimary>
              {values.dismissible && <InteractionTagSecondary aria-label={`Remover ${n}`} />}
            </InteractionTag>
          ) : (
            <Tag key={n} value={n} shape={shape}>
              {n}
            </Tag>
          ),
        )}
      </TagGroup>
      {list.length < names.length && (
        <Button size="small" onClick={() => setList(names)}>
          Repor
        </Button>
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'filled', { filled: 'O padrão.', outline: 'Só o contorno.', brand: 'Na cor da marca.' }),
    choice('shape', 'Formato', 'rounded', [['rounded', 'Arredondado'], ['circular', 'Pílula']]),
    choice('size', 'Tamanho', 'medium', [['extra-small', 'PP'], ['small', 'P'], ['medium', 'M']]),
    bool('dismissible', 'Removível', true, { hint: 'Sem isso, a pessoa entende que a seleção não muda.' }),
    bool('interaction', 'Tag clicável', false, { prop: false, hint: 'InteractionTag: o clique abre detalhes e o X remove.' }),
  ],

  Preview: ({ values }) => <Tags values={values} />,
  Sample: ({ option }) => (
    <Tag appearance={option as TagProps['appearance']} size="small">
      Tag
    </Tag>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Representa um valor <b>que a pessoa escolheu</b> e pode mudar ou remover. Para dados do sistema que não
          se editam, use <b>Badge</b>.
        </>
      }
      sections={[
        {
          title: 'Conteúdo',
          good: { caption: 'A informação mais importante, inteira.', node: <div className="row"><Tag>Marina Souza</Tag></div> },
          bad: { caption: 'Cortada, deixa de identificar.', node: <div className="row"><Tag>marina.so…</Tag></div> },
        },
      ]}
      tips={['Nunca corte o texto de uma tag.', 'Espaço mínimo entre tags: 4px (PP), 6px (P), 8px (M).']}
    />
  ),

  code: (v) => {
    const interaction = v.interaction as boolean
    const shape = v.shape === 'circular' ? ' shape="circular"' : ''
    const shapeKey = (other: string) => (shape ? 'shape' : other)
    return example({
      imports: interaction ? ['InteractionTag', 'InteractionTagPrimary', ...(v.dismissible ? ['InteractionTagSecondary'] : []), 'TagGroup'] : ['Tag', 'TagGroup'],
      body: jsx(
        'TagGroup',
        [
          str('appearance', v.appearance, 'filled'),
          str('size', v.size, 'medium'),
          flag('dismissible', v.dismissible),
          v.dismissible ? { key: 'dismissible', text: 'onDismiss={(_, data) => remove(data.value)}' } : false,
          { text: 'aria-label="Marcadores"' },
        ],
        names.flatMap((n) =>
          interaction
            ? [
                line(`<InteractionTag value="${n}"${shape}>`, shapeKey('interaction')),
                line(`  <InteractionTagPrimary${v.dismissible ? ' hasSecondaryAction' : ''}>${n}</InteractionTagPrimary>`, 'interaction'),
                ...(v.dismissible ? [line(`  <InteractionTagSecondary aria-label="Remover ${n}" />`, 'dismissible')] : []),
                line('</InteractionTag>', 'interaction'),
              ]
            : [line(`<Tag value="${n}"${shape}>${n}</Tag>`, shapeKey('interaction'))],
        ),
      ),
      setup: v.dismissible ? [line('const remove = (value: unknown) => console.log(value)', 'dismissible'), line('')] : [],
    })
  },

  props: propTable<TagProps>()([
    { name: 'appearance', type: "'filled' | 'outline' | 'brand'", default: "'filled'", description: 'Estilo.' },
    { name: 'shape', type: "'rounded' | 'circular'", default: "'rounded'", description: 'Formato.' },
    { name: 'size', type: "'extra-small' | 'small' | 'medium'", default: "'medium'", description: 'Tamanho.' },
    { name: 'dismissible', type: 'boolean', default: 'false', description: 'Mostra o X.' },
    { name: 'value', type: 'string', default: '—', description: 'Identifica a tag ao remover.' },
    { name: 'icon', type: 'Slot', default: '—', description: 'Ícone antes do texto.' },
    { name: 'secondaryText', type: 'Slot', default: '—', description: 'Segunda linha.' },
  ]),
}

export default doc
