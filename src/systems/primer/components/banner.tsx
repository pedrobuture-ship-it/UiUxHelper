import { Banner, Button } from '@primer/react'
import { useState, type ComponentProps } from 'react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Banner>

function Demo({ values }: { values: Values }) {
  const [gone, setGone] = useState(false)
  if (gone) return <Button onClick={() => setGone(false)}>Mostrar de novo</Button>
  return (
    <div style={{ width: 'min(520px, 100%)', textAlign: 'left' }}>
      <Banner
        variant={values.variant as Props['variant']}
        title={String(values.title)}
        hideTitle={values.hideTitle as boolean}
        description={String(values.description)}
        layout={values.layout as Props['layout']}
        onDismiss={values.dismiss ? () => setGone(true) : undefined}
        primaryAction={values.action ? <Banner.PrimaryAction>Revisar</Banner.PrimaryAction> : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    variant('variant', 'Estado', 'info', { info: 'Contexto ou convite a agir.', success: 'Deu certo.', warning: 'Possível problema à frente.', critical: 'Erro ou risco de perda.', upsell: 'Recurso de um plano pago.' }),
    txt('title', 'Título', 'Sua chave expira em 3 dias'),
    txt('description', 'Descrição', 'Gere uma nova para não interromper as publicações.'),
    choice('layout', 'Arranjo', 'default', [['default', 'Padrão'], ['compact', 'Compacto']]),
    bool('action', 'Ação', true, { prop: 'primaryAction' }),
    bool('dismiss', 'Pode dispensar', false, { prop: 'onDismiss' }),
    bool('hideTitle', 'Esconder o título', false, { hint: 'Continua disponível para leitores de tela.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Sample: ({ option }) => <span style={{ display: 'block', width: 120, zoom: 0.8 }}><Banner variant={option as Props['variant']} title={option} hideTitle description={option} layout="compact" /></span>,
  Usage: () => <Usage intro="Uma mensagem de destaque sobre a página ou a seção, que fica até ser resolvida ou dispensada." tips={['Fica no topo da área a que se refere.', 'No máximo uma ação principal.', 'Não empilhe vários.', 'Mensagem ao lado de um campo: InlineMessage.']} />,
  code: (v) =>
    example({
      imports: ['Banner'],
      body: jsx('Banner', [str('variant', v.variant, 'info'), str('title', v.title), str('description', v.description), str('layout', v.layout, 'default'), !!v.action && { key: 'action', text: 'primaryAction={<Banner.PrimaryAction>Revisar</Banner.PrimaryAction>}' }, !!v.dismiss && { key: 'dismiss', text: 'onDismiss={() => {}}' }, flag('hideTitle', v.hideTitle)]),
    }),
  props: propTable<Props>()([
    { name: 'variant', type: "'info' | 'success' | 'warning' | 'critical' | 'upsell'", default: "'info'", description: 'Estado, com ícone e cor.' },
    { name: 'title', type: 'ReactNode', default: 'obrigatório', description: 'Título (nomeia a região).' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Detalhe.' },
    { name: 'primaryAction', type: 'Banner.PrimaryAction', default: '—', description: 'Ação principal.' },
    { name: 'secondaryAction', type: 'Banner.SecondaryAction', default: '—', description: 'Segunda ação.' },
    { name: 'onDismiss', type: '() => void', default: '—', description: 'Mostra o botão de fechar.' },
    { name: 'layout', type: "'default' | 'compact'", default: "'default'", description: 'Densidade.' },
    { name: 'hideTitle', type: 'boolean', default: 'false', description: 'Título só para leitores de tela.' },
    { name: 'flush', type: 'boolean', default: 'false', description: 'Sem bordas laterais, dentro de caixas.' },
  ]),
}
export default doc
