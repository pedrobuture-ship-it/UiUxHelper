import Container, { type ContainerProps } from '@cloudscape-design/components/container'
import Header from '@cloudscape-design/components/header'
import Link from '@cloudscape-design/components/link'
import { propTable } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, on, opt } from '../kit'

/** Imagem inventada, desenhada aqui para não depender de arquivo de fora. */
const picture = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 120" preserveAspectRatio="xMidYMid slice"><rect width="320" height="120" fill="#33415c"/><circle cx="250" cy="30" r="60" fill="#5c7cfa"/><circle cx="80" cy="120" r="70" fill="#20c997"/></svg>')}`

const media = (position: unknown): ContainerProps.Media | undefined =>
  position && position !== 'none' ? { position: position as 'top' | 'side', content: <img src={picture} alt="" /> } : undefined

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'default', [
      ['default', 'Padrão', 'Caixa solta.'],
      ['stacked', 'Empilhado', 'Gruda no contêiner de cima ou de baixo.'],
    ]),
    txt('header', 'Título', 'Fila de pedidos', { prop: 'header' }),
    bool('footer', 'Rodapé', false, { prop: 'footer' }),
    select('media', 'Mídia', 'none', [['none', 'Sem mídia'], ['top', 'No topo'], ['side', 'Ao lado']]),
    bool('disableContentPaddings', 'Conteúdo sem margem'),
  ],
  Preview: ({ values }) => (
    <NoNavigation>
      <Container
        variant={values.variant as ContainerProps['variant']}
        header={values.header ? <Header variant="h2">{String(values.header)}</Header> : undefined}
        footer={values.footer ? <Link href="#">Ver todas as filas</Link> : undefined}
        media={media(values.media)}
        disableContentPaddings={values.disableContentPaddings as boolean}
      >
        42 mensagens aguardando processamento. A mais antiga chegou há 3 minutos.
      </Container>
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Agrupa informações <b>relacionadas</b> numa caixa com título. Não serve só para desenhar a página: cada contêiner
          junta um assunto.
        </>
      }
      sections={[
        {
          title: 'Aninhamento',
          good: {
            caption: 'Seções dentro do mesmo contêiner, separadas por títulos.',
            node: (
              <Container header={<Header variant="h2">Fila</Header>}>
                <Header variant="h3">Entrada</Header>
                120 por minuto.
                <Header variant="h3">Saída</Header>
                118 por minuto.
              </Container>
            ),
          },
          bad: {
            caption: 'Contêiner dentro de contêiner.',
            node: (
              <Container header={<Header variant="h2">Fila</Header>}>
                <Container header={<Header variant="h3">Entrada</Header>}>120 por minuto.</Container>
              </Container>
            ),
          },
        },
      ]}
      tips={['Na variante empilhada, não use a linha sob o título.', 'Com texto e mídia, deixe espaço suficiente para o texto ser lido.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Container', ...(v.header ? ['Header'] : []), ...(v.footer ? ['Link'] : [])],
      body: [
        '<Container',
        on('variant', v.variant !== 'default', `  variant="${v.variant}"`),
        on('header', opt(v.header), `  header={<Header variant="h2">{${JSON.stringify(v.header)}}</Header>}`),
        on('footer', v.footer, '  footer={<Link href="/filas">Ver todas as filas</Link>}'),
        on('media', v.media !== 'none', `  media={{ position: '${v.media}', content: <img src="/fila.png" alt="" /> }}`),
        on('disableContentPaddings', v.disableContentPaddings, '  disableContentPaddings'),
        '>',
        '  42 mensagens aguardando processamento.',
        '</Container>',
      ],
    }),
  props: propTable<ContainerProps>()([
    { name: 'header', type: 'ReactNode', default: '—', description: 'Título, normalmente um Header.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Rodapé.' },
    { name: 'media', type: "{ content; position: 'top' | 'side'; width; height }", default: '—', description: 'Imagem ou vídeo.' },
    { name: 'variant', type: "'default' | 'stacked'", default: "'default'", description: 'Aparência.' },
    { name: 'fitHeight', type: 'boolean', default: 'false', description: 'Ocupa a altura disponível.' },
    { name: 'disableContentPaddings', type: 'boolean', default: 'false', description: 'Conteúdo sem margem.' },
    { name: 'disableHeaderPaddings', type: 'boolean', default: 'false', description: 'Título sem margem.' },
  ]),
}

export default doc
