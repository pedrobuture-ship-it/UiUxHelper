import { Button } from 'baseui/button'
import { Card, StyledAction, StyledBody, type CardProps } from 'baseui/card'
import { line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import { landscape } from '../../media'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Fim de semana na serra'),
    txt('body', 'Texto', 'Viagens com até 20% de desconto.', { prop: 'children' }),
    bool('headerImage', 'Imagem no topo', true),
    bool('action', 'Botão', true, { prop: false }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 240 }}>
      <Card
        title={String(values.title)}
        headerImage={values.headerImage ? { src: landscape, alt: 'Montanhas ao sol' } : undefined}
        // o React 19 ignora os valores padrão deste componente
        overrides={{}}
        hasThumbnail={({ thumbnail }) => !!thumbnail}
      >
        <StyledBody>{String(values.body)}</StyledBody>
        {!!values.action && (
          <StyledAction>
            <Button size="compact">Ver ofertas</Button>
          </StyledAction>
        )}
      </Card>
    </div>
  ),
  Usage: () => <Usage intro="Cartão junta imagem, texto e ação sobre um mesmo assunto." tips={['Um assunto e uma ação principal por cartão.', 'Se o cartão inteiro é clicável, veja Message card ou Tile.', 'No React 19, passe overrides e hasThumbnail: esta versão da biblioteca ainda conta com valores padrão que o React deixou de aplicar.']} />,
  code: (v) =>
    example({
      from: 'card',
      imports: v.action ? ['Card', 'StyledAction', 'StyledBody'] : ['Card', 'StyledBody'],
      extraImports: [!!v.action && { key: 'action', text: "import { Button } from 'baseui/button'" }],
      body: [
        line('<Card'),
        { key: 'title', text: `  title={${JSON.stringify(v.title)}}` },
        ...(v.headerImage ? [{ key: 'headerImage', text: `  headerImage={{ src: '/serra.jpg', alt: 'Montanhas ao sol' }}` }] : []),
        line('  overrides={{}}'),
        line('  hasThumbnail={({ thumbnail }) => !!thumbnail}'),
        line('>'),
        { key: 'body', text: `  <StyledBody>{${JSON.stringify(v.body)}}</StyledBody>` },
        ...(v.action ? [{ key: 'action', text: '  <StyledAction>' }, { key: 'action', text: '    <Button size="compact">Ver ofertas</Button>' }, { key: 'action', text: '  </StyledAction>' }] : []),
        line('</Card>'),
      ],
    }),
  props: propTable<CardProps>()([
    { name: 'title', type: 'nó', default: '—', description: 'Título.' },
    { name: 'headerImage', type: 'string | objeto', default: '—', description: 'Imagem do topo, com alt.' },
    { name: 'thumbnail', type: 'string', default: '—', description: 'Imagem pequena ao lado do título.' },
    { name: 'hasThumbnail', type: '(props) => boolean', default: 'não aplicado no React 19', description: 'Diz se há miniatura.' },
    { name: 'action', type: 'nó', default: '—', description: 'Área de ação.' },
    { name: 'children', type: 'nó', default: '—', description: 'Conteúdo, com StyledBody e StyledAction.' },
  ]),
}
export default doc
