import { Card, CardPreview, CardView, Content, Image, Text } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { art } from '../demo'
import { example } from '../kit'

type Choice = 'M'

const projects = [
  ['serra', 'Serra da manhã', '12 fotos'],
  ['porto', 'Porto antigo', '8 fotos'],
  ['horta', 'Horta da escola', '31 fotos'],
  ['feira', 'Feira de sábado', '5 fotos'],
  ['museu', 'Visita ao museu', '19 fotos'],
  ['praia', 'Praia no inverno', '7 fotos'],
]

function Demo({ v }: { v: Partial<Values> }) {
  return (
    <CardView
      aria-label="Álbuns"
      layout={(v.layout ?? 'grid') as 'grid'}
      size={(v.size ?? 'XS') as Choice}
      density={(v.density ?? 'regular') as 'regular'}
      variant={(v.variant ?? 'primary') as 'primary'}
      selectionMode={(v.selectionMode ?? 'none') as 'none'}
      selectionStyle={(v.selectionStyle ?? 'checkbox') as 'checkbox'}
      styles={style({ width: 'full', height: 360 })}
    >
      {projects.map(([id, title, count], i) => (
        <Card key={id} id={id} textValue={title}>
          <CardPreview>
            <Image src={art(i)} alt="" />
          </CardPreview>
          <Content>
            <Text slot="title">{title}</Text>
            {v.variant !== 'quiet' || v.descriptions ? <Text slot="description">{count}</Text> : null}
          </Content>
        </Card>
      ))}
    </CardView>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('layout', 'Arranjo', 'grid', [['grid', 'Grade'], ['waterfall', 'Cascata', 'Alturas diferentes se encaixam.']]),
    choice('size', 'Tamanho', 'XS', [['XS', 'PP'], ['S', 'P'], ['M', 'M'], ['L', 'G'], ['XL', 'GG']]),
    choice('density', 'Densidade', 'regular', [['compact', 'Compacta'], ['regular', 'Normal'], ['spacious', 'Folgada']]),
    choice('variant', 'Estilo', 'primary', [['primary', 'Primário'], ['secondary', 'Secundário'], ['tertiary', 'Terciário'], ['quiet', 'Discreto']]),
    choice('selectionMode', 'Seleção', 'multiple', [['none', 'Nenhuma'], ['single', 'Uma'], ['multiple', 'Várias']]),
    choice('selectionStyle', 'Marca da seleção', 'checkbox', [['checkbox', 'Caixa'], ['highlight', 'Destaque']]),
  ],
  Preview: ({ values }) => (
    <div className="sp-wide">
      <Demo key={String(values.selectionMode) + values.layout + values.size} v={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          CardView é uma <b>coleção de cartões</b> com seleção, carregamento sob demanda e teclado. Vale quando a imagem ajuda a reconhecer.
        </>
      }
      sections={[
        {
          title: 'Cartão ou linha',
          good: { caption: 'Álbuns: a imagem é o que se procura.', node: <Demo v={{}} /> },
          bad: {
            caption: 'Dados para comparar ficam espalhados em cartões; use TableView.',
            node: (
              <CardView aria-label="Faturas" size="XS" styles={style({ width: 'full', height: 200 })}>
                <Card textValue="Fatura 1">
                  <Content>
                    <Text slot="title">R$ 420,00</Text>
                    <Text slot="description">Vence 05/03</Text>
                  </Content>
                </Card>
                <Card textValue="Fatura 2">
                  <Content>
                    <Text slot="title">R$ 96,00</Text>
                    <Text slot="description">Vence 02/04</Text>
                  </Content>
                </Card>
              </CardView>
            ),
          },
        },
      ]}
      tips={['Cascata serve para imagens de proporções diferentes.', 'Não alinhe cartões soltos à grade da página: a coleção cuida do próprio espaçamento.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Card', 'CardPreview', 'CardView', 'Content', 'Image', 'Text'],
      setup: [line('// Troque por seus dados e endereços de imagem.'), line("const albums = [{ id: 'serra', title: 'Serra da manhã', count: '12 fotos', src: '/fotos/serra.jpg' }]")],
      body: jsx(
        'CardView',
        [
          line('aria-label="Álbuns"'),
          str('layout', v.layout, 'grid'),
          str('size', v.size, 'M'),
          str('density', v.density, 'regular'),
          str('variant', v.variant, 'primary'),
          str('selectionMode', v.selectionMode, 'none'),
          str('selectionStyle', v.selectionStyle, 'checkbox'),
          line("styles={style({ width: 'full', height: 360 })}"),
          line('items={albums}'),
        ],
        [
          line('{(album) => ('),
          ...jsx('Card', [line('textValue={album.title}')], [
            line('<CardPreview><Image src={album.src} alt="" /></CardPreview>'),
            ...jsx('Content', [], [line('<Text slot="title">{album.title}</Text>'), line('<Text slot="description">{album.count}</Text>')]),
          ]).map((l) => ({ ...l, text: `  ${l.text}` })),
          line(')}'),
        ],
      ),
    }),
  props: propTable<React.ComponentProps<typeof CardView>>()([
    { name: 'items', type: 'Iterable<T>', default: '—', description: 'Dados dos cartões.' },
    { name: 'layout', type: "'grid' | 'waterfall'", default: "'grid'", description: 'Arranjo.' },
    { name: 'size', type: "'XS' … 'XL'", default: "'M'", description: 'Tamanho dos cartões.' },
    { name: 'density', type: "'compact' | 'regular' | 'spacious'", default: "'regular'", description: 'Espaço interno.' },
    { name: 'variant', type: "'primary' | 'secondary' | 'tertiary' | 'quiet'", default: "'primary'", description: 'Estilo.' },
    { name: 'selectionMode', type: "'none' | 'single' | 'multiple'", default: "'none'", description: 'Se dá para selecionar.' },
    { name: 'selectionStyle', type: "'checkbox' | 'highlight'", default: "'checkbox'", description: 'Como marcar a seleção.' },
    { name: 'onLoadMore', type: '() => void', default: '—', description: 'Carregar mais ao rolar.' },
    { name: 'renderActionBar', type: '(keys) => ReactElement', default: '—', description: 'ActionBar para os selecionados.' },
  ]),
}

export default doc
