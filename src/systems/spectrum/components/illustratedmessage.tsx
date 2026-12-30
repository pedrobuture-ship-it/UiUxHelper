import { Button, ButtonGroup, Content, Heading, IllustratedMessage } from '@react-spectrum/s2'
import NoSearchResults from '@react-spectrum/s2/illustrations/linear/NoSearchResults'
import { jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('heading', 'Título', 'Nenhum resultado', { prop: false }),
    txt('content', 'Texto', 'Tente outras palavras ou limpe os filtros.', { prop: false }),
    choice('size', 'Tamanho', 'M', [['S', 'P'], ['M', 'M'], ['L', 'G']]),
    choice('orientation', 'Direção', 'vertical', [['vertical', 'Vertical'], ['horizontal', 'Horizontal']]),
    bool('actions', 'Com botão', true, { prop: false }),
  ],
  Preview: ({ values }) => (
    <IllustratedMessage size={values.size as 'M'} orientation={values.orientation as 'vertical'}>
      <NoSearchResults />
      <Heading>{String(values.heading)}</Heading>
      <Content>{String(values.content)}</Content>
      {values.actions ? (
        <ButtonGroup>
          <Button variant="secondary">Limpar filtros</Button>
        </ButtonGroup>
      ) : null}
    </IllustratedMessage>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          IllustratedMessage junta <b>ilustração, título e texto</b> para telas vazias, erros e boas-vindas.
        </>
      }
      sections={[
        {
          title: 'Dar um caminho',
          good: {
            caption: 'Diz o que houve e oferece a saída.',
            node: (
              <IllustratedMessage size="S">
                <NoSearchResults />
                <Heading>Nada por aqui</Heading>
                <Content>Ajuste a busca.</Content>
                <ButtonGroup>
                  <Button variant="secondary">Limpar busca</Button>
                </ButtonGroup>
              </IllustratedMessage>
            ),
          },
          bad: {
            caption: 'Sem explicação nem próximo passo.',
            node: (
              <IllustratedMessage size="S">
                <NoSearchResults />
                <Heading>Ops!</Heading>
              </IllustratedMessage>
            ),
          },
        },
      ]}
      tips={[
        'Para erros e situações críticas, use ilustrações de traço; as de degradê são para momentos de destaque.',
        'Várias na mesma tela pedem o estilo de traço.',
        'Não redimensione as ilustrações: escolha o size.',
        'Para receber arquivos, o componente certo é o DropZone.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: [...(v.actions ? ['Button', 'ButtonGroup'] : []), 'Content', 'Heading', 'IllustratedMessage'],
      illustrations: ['NoSearchResults'],
      body: jsx('IllustratedMessage', [str('size', v.size, 'M'), str('orientation', v.orientation, 'vertical')], [
        line('<NoSearchResults />'),
        ...jsx('Heading', [], [text('heading', v.heading)]),
        ...jsx('Content', [], [text('content', v.content)]),
        ...(v.actions ? [line('<ButtonGroup><Button variant="secondary">Limpar filtros</Button></ButtonGroup>', 'actions')] : []),
      ]),
    }),
  props: propTable<React.ComponentProps<typeof IllustratedMessage>>()([
    { name: 'size', type: "'S' | 'M' | 'L'", default: "'M'", description: 'Tamanho.' },
    { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Ilustração acima ou ao lado.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Ilustração, Heading, Content e ButtonGroup.' },
  ]),
}

export default doc
