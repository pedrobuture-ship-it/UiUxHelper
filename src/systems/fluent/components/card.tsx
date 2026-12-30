import { Button, Card, CardFooter, CardHeader, CardPreview, Text, type CardProps } from '@fluentui/react-components'
import { useState } from 'react'
import lagarto from '../../../assets/lagarto.svg'
import { bool, choice, variant } from '../../controls'
import { example, flag, jsx, line, propTable, raw, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

function Service({ values }: { values: Values }) {
  const [selected, setSelected] = useState(false)
  const horizontal = values.orientation === 'horizontal'
  return (
    <Card
      appearance={values.appearance as CardProps['appearance']}
      orientation={values.orientation as CardProps['orientation']}
      size={values.size as CardProps['size']}
      selected={values.selectable ? selected : undefined}
      onSelectionChange={values.selectable ? (_, d) => setSelected(d.selected) : undefined}
      style={{ width: horizontal ? 380 : 260 }}
      aria-label="Formatação"
    >
      {values.preview && !horizontal && (
        <CardPreview>
          <img src={lagarto} alt="" style={{ height: 90, objectFit: 'contain' }} />
        </CardPreview>
      )}
      <CardHeader header={<Text weight="semibold">Formatação</Text>} description="Pronto em um dia útil" />
      {values.footer && (
        <CardFooter>
          <Button appearance="primary" size="small">Agendar</Button>
          <Button size="small">Detalhes</Button>
        </CardFooter>
      )}
    </Card>
  )
}

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'filled', {
      filled: 'O padrão: fundo com sombra.',
      'filled-alternative': 'Outro tom de fundo.',
      outline: 'Só a borda.',
      subtle: 'Sem fundo até o mouse passar.',
    }),
    choice('orientation', 'Orientação', 'vertical', [['vertical', 'Vertical'], ['horizontal', 'Horizontal']]),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    bool('preview', 'Imagem', true, { prop: false }),
    bool('footer', 'Ações', true, { prop: false, hint: 'Com várias ações, use botões; com uma só, o cartão inteiro pode ser clicável.' }),
    bool('selectable', 'Selecionável', false, { prop: 'selected', hint: 'Clique no cartão do resultado.' }),
  ],

  Preview: ({ values }) => <Service values={values} />,
  Sample: ({ option }) => (
    <Card appearance={option as CardProps['appearance']} size="small" style={{ width: 70 }}>
      <Text size={200}>Card</Text>
    </Card>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Reúne <b>informação e ações sobre uma única coisa</b>, como um documento ou um contato. Use o mesmo
          formato para os mesmos casos.
        </>
      }
      sections={[
        {
          title: 'Um assunto por cartão',
          good: { caption: 'Um serviço, um cartão.', node: <Card size="small"><CardHeader header={<Text weight="semibold">Formatação</Text>} description="Um dia útil" /></Card> },
          bad: {
            caption: 'Assuntos misturados no mesmo cartão.',
            node: <Card size="small"><CardHeader header={<Text weight="semibold">Formatação e sua fatura</Text>} description="Um dia útil · vence dia 10 · novo e-mail" /></Card>,
          },
        },
      ]}
      tips={['Texto curto e voltado à ação.', 'Cartões selecionáveis precisam de aria-label.']}
    />
  ),

  code: (v) => {
    const horizontal = v.orientation === 'horizontal'
    const image = v.preview && !horizontal
    return example({
      imports: ['Button', 'Card', 'CardFooter', 'CardHeader', ...(image ? ['CardPreview'] : []), 'Text'],
      body: jsx(
        'Card',
        [
          str('appearance', v.appearance, 'filled'),
          str('orientation', v.orientation, 'vertical'),
          str('size', v.size, 'medium'),
          raw('selectable', v.selectable, 'selected={selected}'),
          raw('selectable', v.selectable, 'onSelectionChange={(_, data) => setSelected(data.selected)}'),
        ],
        [
          ...(image ? [line('<CardPreview><img src="/foto.png" alt="" /></CardPreview>', 'preview')] : []),
          line('<CardHeader header={<Text weight="semibold">Formatação</Text>} description="Pronto em um dia útil" />'),
          ...(v.footer
            ? [line('<CardFooter>', 'footer'), line('  <Button appearance="primary">Agendar</Button>', 'footer'), line('  <Button>Detalhes</Button>', 'footer'), line('</CardFooter>', 'footer')]
            : []),
        ],
      ),
      extraImports: [v.selectable ? { key: 'selectable', text: "import { useState } from 'react'" } : false],
      setup: v.selectable ? [line('const [selected, setSelected] = useState(false)', 'selectable'), line('')] : [],
    })
  },

  props: propTable<CardProps>()([
    { name: 'appearance', type: "'filled' | 'filled-alternative' | 'outline' | 'subtle'", default: "'filled'", description: 'Estilo.' },
    { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Direção do conteúdo.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Espaçamento interno.' },
    { name: 'focusMode', type: "'off' | 'no-tab' | 'tab-exit' | 'tab-only'", default: "'off'", description: 'Como o teclado entra no cartão.' },
    { name: 'selected', type: 'boolean', default: '—', description: 'Selecionado.' },
    { name: 'onSelectionChange', type: '(ev, data) => void', default: '—', description: 'Torna o cartão selecionável.' },
  ]),
}

export default doc
