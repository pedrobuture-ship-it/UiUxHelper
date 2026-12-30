import { Badge, type BadgeProps } from '@astryxdesign/core/Badge'
import { Icon } from '@astryxdesign/core/Icon'
import { Check } from 'lucide-react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lucide } from '../kit'

const variants = ['neutral', 'info', 'success', 'warning', 'error', 'blue', 'cyan', 'green', 'orange', 'pink', 'purple', 'red', 'teal', 'yellow'] as const

const doc: ComponentDoc = {
  controls: [txt('label', 'Texto', 'Publicado'), select('variant', 'Estilo', 'success', variants.map((v) => [v, v] as [string, string])), bool('icon', 'Ícone')],
  Preview: ({ values }) => <Badge label={String(values.label)} variant={values.variant as BadgeProps['variant']} icon={values.icon ? <Icon icon={Check} size="xsm" /> : undefined} />,
  Usage: () => (
    <Usage
      intro={<>Badge destaca um <b>estado ou categoria</b> numa olhada. É só leitura.</>}
      sections={[
        {
          title: 'Só o que pede atenção',
          good: { caption: 'Um selo no item que falhou.', node: <div className="row">Envio 12 <Badge label="Falhou" variant="error" /></div> },
          bad: { caption: 'Se tudo está "Ativo", nada se destaca.', node: <div className="row"><Badge label="Ativo" variant="success" /><Badge label="Ativo" variant="success" /><Badge label="Ativo" variant="success" /></div> },
        },
      ]}
      tips={['Datas, contagens e durações são texto, não selo.', 'Uma ou duas palavras; cores de categoria são blue, purple, teal…']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Badge', ...(v.icon ? ['Icon'] : [])],
      extraImports: [!!v.icon && lucide('Check')],
      body: jsx('Badge', [str('label', v.label), str('variant', v.variant, 'neutral'), flag('icon', v.icon, 'icon={<Icon icon={Check} size="xsm" />}')]),
    }),
  props: propTable<BadgeProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Texto.' },
    { name: 'variant', type: variants.map((v) => `'${v}'`).join(' | '), default: "'neutral'", description: 'Cor.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Antes do texto.' },
  ]),
}

export default doc
