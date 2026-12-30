import { ActionMenu, Card, CardPreview, type CardProps, Content, Footer, Image, MenuItem, StatusLight, Text } from '@react-spectrum/s2'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { art } from '../demo'
import { example } from '../kit'

const toProps = (v: Values): Omit<CardProps, 'children'> => ({
  size: v.size as CardProps['size'],
  density: v.density as CardProps['density'],
  variant: v.variant as CardProps['variant'],
})

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Guia de boas-vindas', { prop: false }),
    txt('description', 'Descrição', 'O que saber na primeira semana.', { prop: false }),
    choice('size', 'Tamanho', 'M', [['XS', 'PP'], ['S', 'P'], ['M', 'M'], ['L', 'G'], ['XL', 'GG']]),
    choice('density', 'Densidade', 'regular', [['compact', 'Compacta'], ['regular', 'Normal'], ['spacious', 'Folgada']]),
    choice('variant', 'Estilo', 'primary', [['primary', 'Primário'], ['secondary', 'Secundário'], ['tertiary', 'Terciário']]),
    bool('preview', 'Imagem', true, { prop: false }),
    bool('menu', 'Menu', false, { prop: false }),
    bool('footer', 'Rodapé', false, { prop: false }),
  ],
  Preview: ({ values }) => (
    <Card {...toProps(values)}>
      {values.preview ? (
        <CardPreview>
          <Image src={art(3)} alt="" />
        </CardPreview>
      ) : null}
      <Content>
        <Text slot="title">{String(values.title)}</Text>
        {values.menu ? (
          <ActionMenu>
            <MenuItem>Editar</MenuItem>
            <MenuItem>Excluir</MenuItem>
          </ActionMenu>
        ) : null}
        <Text slot="description">{String(values.description)}</Text>
      </Content>
      {values.footer ? (
        <Footer>
          <StatusLight size="S" variant="positive">
            Publicado
          </StatusLight>
        </Footer>
      ) : null}
    </Card>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Card <b>resume um objeto</b>: imagem, título, descrição e poucas ações. Vários juntos vão num <b>CardView</b>.
        </>
      }
      sections={[
        {
          title: 'Simples',
          good: {
            caption: 'Um assunto e o essencial sobre ele.',
            node: (
              <div>
              <Card size="S">
                <Content>
                  <Text slot="title">Plano anual</Text>
                  <Text slot="description">Renova em março.</Text>
                </Content>
              </Card>
              </div>
            ),
          },
          bad: {
            caption: 'Parágrafos e várias informações viram um bloco que ninguém lê.',
            node: (
              <div>
              <Card size="S">
                <Content>
                  <Text slot="title">Plano anual, renovação, formas de pagamento e suporte</Text>
                  <Text slot="description">
                    Seu plano renova em março, aceita cartão, boleto e Pix, tem suporte por e-mail e telefone e pode ser cancelado quando quiser, sem multa.
                  </Text>
                </Content>
              </Card>
              </div>
            ),
          },
        },
      ]}
      tips={['Não ponha botões em cartões discretos.', 'Vídeo não toca sozinho.']}
    />
  ),
  code: (v) =>
    example({
      imports: [...(v.menu ? ['ActionMenu'] : []), 'Card', ...(v.preview ? ['CardPreview'] : []), 'Content', ...(v.footer ? ['Footer'] : []), ...(v.preview ? ['Image'] : []), ...(v.menu ? ['MenuItem'] : []), ...(v.footer ? ['StatusLight'] : []), 'Text'],
      body: jsx(
        'Card',
        [str('size', v.size, 'M'), str('density', v.density, 'regular'), str('variant', v.variant, 'primary')],
        [
          ...(v.preview ? [line('<CardPreview><Image src="/capas/guia.jpg" alt="" /></CardPreview>', 'preview')] : []),
          ...jsx('Content', [], [
            line(`<Text slot="title">{${JSON.stringify(String(v.title))}}</Text>`, 'title'),
            ...(v.menu ? [line('<ActionMenu><MenuItem>Editar</MenuItem><MenuItem>Excluir</MenuItem></ActionMenu>', 'menu')] : []),
            line(`<Text slot="description">{${JSON.stringify(String(v.description))}}</Text>`, 'description'),
          ]),
          ...(v.footer ? [line('<Footer><StatusLight size="S" variant="positive">Publicado</StatusLight></Footer>', 'footer')] : []),
        ],
      ),
    }),
  props: propTable<CardProps>()([
    { name: 'size', type: "'XS' | 'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Largura e tipografia.' },
    { name: 'density', type: "'compact' | 'regular' | 'spacious'", default: "'regular'", description: 'Espaço interno.' },
    { name: 'variant', type: "'primary' | 'secondary' | 'tertiary' | 'quiet'", default: "'primary'", description: 'Estilo.' },
    { name: 'textValue', type: 'string', default: '—', description: 'Texto do cartão, para teclado e leitores, numa coleção.' },
    { name: 'href', type: 'string', default: '—', description: 'Faz o cartão ser um link.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'CardPreview, Content e Footer.' },
  ]),
}

export default doc
