import { Avatar } from '@astryxdesign/core/Avatar'
import { HoverCard, type HoverCardProps } from '@astryxdesign/core/HoverCard'
import { Link } from '@astryxdesign/core/Link'
import { Text } from '@astryxdesign/core/Text'
import { jsx, line, num, propTable, str } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const profile = (
  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
    <Avatar name="Ana Prado" tooltip={false} />
    <div>
      <Text type="label" display="block">Ana Prado</Text>
      <Text type="supporting">Atendimento · desde 2024</Text>
    </div>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    choice('placement', 'Lado', 'above', [['above', 'Acima'], ['below', 'Abaixo'], ['start', 'Antes'], ['end', 'Depois']]),
    choice('alignment', 'Alinhamento', 'center', [['start', 'Começo'], ['center', 'Centro'], ['end', 'Fim']]),
    range('delay', 'Espera para abrir (ms)', 300, [0, 1000, 100]),
  ],
  Preview: ({ values }) => (
    <NoNavigation>
      <Text>Atendido por </Text>
      <HoverCard content={profile} placement={values.placement as HoverCardProps['placement']} alignment={values.alignment as HoverCardProps['alignment']} delay={Number(values.delay)} label="Perfil de Ana Prado">
        <Link href="#">Ana Prado</Link>
      </HoverCard>
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={<>HoverCard mostra um <b>resumo rico</b> ao apontar ou focar algo: perfil, prévia de link, definição.</>}
      sections={[
        {
          title: 'Só complemento',
          good: { caption: 'Quem não abrir não perde nada essencial.', node: <HoverCard content={<Text>12 pedidos este mês.</Text>}>cliente frequente</HoverCard> },
          bad: { caption: 'Ação obrigatória escondida no cartão some ao mover o mouse.', node: <HoverCard content={<Text>[ Confirmar pagamento ]</Text>}>aponte para confirmar</HoverCard> },
        },
      ]}
      tips={['Uma dica curta é Tooltip; conteúdo que se usa é Popover.', 'Texto como gatilho ganha sublinhado tracejado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['HoverCard', 'Link'],
      body: jsx(
        'HoverCard',
        [line('content={<p>Atendimento · desde 2024</p>}'), str('placement', v.placement, 'above'), str('alignment', v.alignment, 'center'), num('delay', v.delay, 300), line('label="Perfil de Ana Prado"')],
        [line('<Link href="/equipe/ana">Ana Prado</Link>')],
      ),
    }),
  props: propTable<HoverCardProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O gatilho.' },
    { name: 'content', type: 'ReactNode', default: '—', description: 'O cartão.' },
    { name: 'placement', type: "'above' | 'below' | 'start' | 'end'", default: "'above'", description: 'Lado.' },
    { name: 'alignment', type: "'start' | 'center' | 'end'", default: "'center'", description: 'Alinhamento.' },
    { name: 'delay', type: 'number', default: '300', description: 'Espera para abrir.' },
    { name: 'hideDelay', type: 'number', default: '200', description: 'Espera para fechar.' },
    { name: 'label', type: 'string', default: '—', description: 'Nome da camada.' },
    { name: 'touchTrigger', type: "'auto' | 'tap' | 'none'", default: "'auto'", description: 'No toque.' },
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Controlado.' },
  ]),
}

export default doc
