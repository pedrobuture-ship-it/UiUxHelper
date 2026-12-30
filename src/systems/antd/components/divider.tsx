import { Divider, type DividerProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const props = (v: Values): DividerProps => ({
  variant: v.variant as DividerProps['variant'],
  plain: v.plain as boolean,
})

const links = ['Editar', 'Duplicar', 'Arquivar']

function Demo({ values: v }: { values: Values }) {
  if (v.orientation === 'vertical') {
    return (
      <div>
        {links.map((l, i) => (
          <span key={l}>
            {i > 0 && <Divider {...props(v)} orientation="vertical" />}
            {l}
          </span>
        ))}
      </div>
    )
  }
  return (
    <div className="an-wide">
      Dados pessoais
      <Divider {...props(v)} titlePlacement={v.titlePlacement as DividerProps['titlePlacement']} size={v.size as DividerProps['size']}>
        {String(v.text) || undefined}
      </Divider>
      Endereço de entrega
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('orientation', 'Direção', 'horizontal', [
      ['horizontal', 'Horizontal', 'Entre blocos de um texto ou de uma tela.'],
      ['vertical', 'Vertical', 'Entre ações na mesma linha.'],
    ]),
    txt('text', 'Título no meio', 'Entrega', { prop: 'children', hint: 'Vazio deixa só a linha.' }),
    choice('titlePlacement', 'Posição do título', 'center', [
      ['start', 'Início'],
      ['center', 'Centro'],
      ['end', 'Fim'],
    ]),
    choice('variant', 'Traço', 'solid', [
      ['solid', 'Contínuo'],
      ['dashed', 'Tracejado'],
      ['dotted', 'Pontilhado'],
    ]),
    choice('size', 'Respiro', 'large', [
      ['small', 'P'],
      ['medium', 'M'],
      ['large', 'G'],
    ]),
    bool('plain', 'Título sem destaque'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Uma linha que separa trechos de um texto ou ações vizinhas. Ajuda a ler, sem criar caixas.</>}
      sections={[
        {
          title: 'Dose',
          good: {
            caption: 'Separa dois grupos diferentes.',
            node: (
              <div>
                Perfil
                <Divider size="small" />
                Cobrança
              </div>
            ),
          },
          bad: {
            caption: 'Linha entre tudo vira ruído; o espaço já separaria.',
            node: (
              <div>
                Nome
                <Divider size="small" />
                Sobrenome
                <Divider size="small" />
                Apelido
              </div>
            ),
          },
        },
      ]}
      tips={['Na vertical, use entre poucas ações curtas.']}
    />
  ),
  code: (v) => {
    const vertical = v.orientation === 'vertical'
    const attrs = [
      vertical && { key: 'orientation', text: 'orientation="vertical"' },
      !vertical && str('titlePlacement', v.titlePlacement, 'center'),
      str('variant', v.variant, 'solid'),
      !vertical && { key: 'size', text: `size="${v.size}"` },
      flag('plain', v.plain),
    ]
    const divider = jsx('Divider', attrs, !vertical && v.text ? [line(String(v.text).replace(/[<>{}&]/g, ''), 'text')] : undefined)
    return example({
      imports: ['Divider'],
      body: [
        line('<div>'),
        ...(vertical ? lines('  Editar') : lines('  Dados pessoais')),
        ...divider.map((l) => ({ ...l, text: `  ${l.text}` })),
        ...(vertical ? lines('  Arquivar') : lines('  Endereço de entrega')),
        line('</div>'),
      ],
    })
  },
  props: propTable<DividerProps>()([
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção da linha.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Título no meio da linha.' },
    { name: 'titlePlacement', type: "'start' | 'center' | 'end'", default: "'center'", description: 'Onde o título fica.' },
    { name: 'variant', type: "'solid' | 'dashed' | 'dotted'", default: "'solid'", description: 'Tipo de traço.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: '—', description: 'Espaço acima e abaixo (só na horizontal).' },
    { name: 'plain', type: 'boolean', default: 'false', description: 'Título com o peso do texto comum.' },
  ]),
}

export default doc
