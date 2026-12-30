import { Icon } from '@astryxdesign/core/Icon'
import { StatusDot, type StatusDotProps } from '@astryxdesign/core/StatusDot'
import { Check } from 'lucide-react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, txt, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lucide } from '../kit'

const doc: ComponentDoc = {
  controls: [
    variant('variant', 'Cor', 'success', { success: 'Bem.', warning: 'Atenção.', error: 'Falha.', accent: 'Destaque.', neutral: 'Sem estado.' }),
    txt('label', 'Nome', 'No ar'),
    txt('tooltip', 'Dica', ''),
    bool('text', 'Texto ao lado', true),
    bool('isPulsing', 'Pulsar'),
    bool('icon', 'Ícone dentro'),
  ],
  Preview: ({ values }) => (
    <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
      <StatusDot
        variant={values.variant as StatusDotProps['variant']}
        label={String(values.label)}
        tooltip={String(values.tooltip) || undefined}
        isPulsing={values.isPulsing as boolean}
        icon={values.icon ? <Icon icon={Check} size="xsm" /> : undefined}
      />
      {values.text ? <span>{String(values.label)}</span> : null}
    </span>
  ),
  Sample: ({ option }) => <StatusDot variant={option as StatusDotProps['variant']} label={option} />,
  Usage: () => (
    <Usage
      intro={<>StatusDot é um <b>ponto colorido de estado</b>: presença, saúde de um serviço.</>}
      sections={[
        {
          title: 'Cor nunca sozinha',
          good: { caption: 'Com texto ao lado.', node: <div className="row"><StatusDot variant="error" label="Fora do ar" /> Fora do ar</div> },
          bad: { caption: 'Quem não distingue cores fica sem a informação.', node: <div className="row">API <StatusDot variant="error" label="Fora do ar" /></div> },
        },
      ]}
      tips={['Pulsar só para o que pede ação imediata.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['StatusDot', ...(v.icon ? ['Icon'] : [])],
      extraImports: [!!v.icon && lucide('Check')],
      body: jsx('StatusDot', [str('variant', v.variant), str('label', v.label), str('tooltip', v.tooltip, ''), flag('isPulsing', v.isPulsing), flag('icon', v.icon, 'icon={<Icon icon={Check} size="xsm" />}')]),
    }),
  props: propTable<StatusDotProps>()([
    { name: 'variant', type: "'success' | 'warning' | 'error' | 'accent' | 'neutral'", default: '—', description: 'Cor.' },
    { name: 'label', type: 'string', default: '—', description: 'Nome acessível.' },
    { name: 'tooltip', type: 'string', default: '—', description: 'Explicação ao apontar.' },
    { name: 'isPulsing', type: 'boolean', default: 'false', description: 'Animação.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Desenho dentro do ponto.' },
  ]),
}

export default doc
