import { SearchOutlined } from '@ant-design/icons'
import { Button, Divider, Input, Space, type SpaceProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'

const labels = ['Editar', 'Duplicar', 'Arquivar']

function Demo({ values: v }: { values: Values }) {
  const orientation = v.orientation as 'horizontal' | 'vertical'
  if (v.compact) {
    return (
      <Space.Compact orientation={orientation} size={v.size as 'small'}>
        <Input aria-label="Buscar" placeholder="Buscar pedido" />
        <Button type="primary" icon={<SearchOutlined />}>
          Buscar
        </Button>
      </Space.Compact>
    )
  }
  return (
    <Space
      orientation={orientation}
      size={v.size as 'small'}
      align={v.align as SpaceProps['align']}
      separator={v.separator ? <Divider orientation="vertical" /> : undefined}
      wrap={v.wrap as boolean}
    >
      {labels.map((l) => (
        <Button key={l}>{l}</Button>
      ))}
    </Space>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('compact', 'Compacto', false, { prop: 'Space.Compact', hint: 'Cola campos e botões, fundindo as bordas.' }),
    choice('orientation', 'Direção', 'horizontal', [
      ['horizontal', 'Linha'],
      ['vertical', 'Coluna'],
    ]),
    choice('size', 'Intervalo / tamanho', 'medium', [
      ['small', 'P'],
      ['medium', 'M'],
      ['large', 'G'],
    ]),
    choice('align', 'Alinhamento', 'center', [
      ['start', 'Início'],
      ['center', 'Centro'],
      ['end', 'Fim'],
    ]),
    bool('separator', 'Separador', false, { hint: 'Um elemento entre cada par.' }),
    bool('wrap', 'Quebrar linha'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Space põe um intervalo padrão entre itens em linha. Com <code>Space.Compact</code>, campos e botões viram uma peça só.
        </>
      }
      sections={[
        {
          title: 'Compacto',
          good: {
            caption: 'Campo e botão da mesma busca, juntos.',
            node: (
              <Space.Compact>
                <Input aria-label="Buscar" placeholder="Buscar" />
                <Button type="primary">Buscar</Button>
              </Space.Compact>
            ),
          },
          bad: {
            caption: 'Ações sem relação coladas parecem um único controle.',
            node: (
              <Space.Compact>
                <Button>Imprimir</Button>
                <Button danger>Excluir conta</Button>
              </Space.Compact>
            ),
          },
        },
      ]}
      tips={['Space envolve cada filho num elemento; para leiaute de blocos, prefira Flex.']}
    />
  ),
  code: (v) => {
    if (v.compact) {
      return example({
        imports: ['Button', 'Input', 'Space'],
        extraImports: [icons('SearchOutlined')],
        body: jsx(
          'Space.Compact',
          [str('orientation', v.orientation, 'horizontal'), str('size', v.size, 'medium')],
          [line('<Input aria-label="Buscar" placeholder="Buscar pedido" />'), line('<Button type="primary" icon={<SearchOutlined />}>Buscar</Button>')],
        ),
      })
    }
    return example({
      imports: ['Button', ...(v.separator ? ['Divider'] : []), 'Space'],
      body: jsx(
        'Space',
        [
          str('orientation', v.orientation, 'horizontal'),
          str('size', v.size, 'small'),
          str('align', v.align, ''),
          !!v.separator && { key: 'separator', text: 'separator={<Divider orientation="vertical" />}' },
          flag('wrap', v.wrap),
        ],
        lines('<Button>Editar</Button>', '<Button>Duplicar</Button>', '<Button>Arquivar</Button>'),
      ),
    })
  },
  props: propTable<SpaceProps>()([
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'size', type: "'small' | 'medium' | 'large' | number | [h, v]", default: "'small'", description: 'Tamanho do intervalo.' },
    { name: 'align', type: "'start' | 'end' | 'center' | 'baseline' | 'stretch'", default: '—', description: 'Alinhamento dos itens.' },
    { name: 'separator', type: 'ReactNode', default: '—', description: 'Elemento entre os itens.' },
    { name: 'wrap', type: 'boolean', default: 'false', description: 'Quebra a linha (na horizontal).' },
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Atalho para orientation vertical.' },
  ]),
}

export default doc
