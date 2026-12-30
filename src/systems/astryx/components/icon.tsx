import { Icon, type IconProps } from '@astryxdesign/core/Icon'
import { Heart, Rocket } from 'lucide-react'
import { jsx, line, propTable, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lucide } from '../kit'

const own = { Heart, Rocket }

const doc: ComponentDoc = {
  controls: [
    choice('icon', 'Ícone', 'check', [['check', 'check'], ['search', 'search'], ['calendar', 'calendar'], ['copy', 'copy'], ['close', 'close'], ['Heart', 'Heart (lucide)'], ['Rocket', 'Rocket (lucide)']]),
    choice('color', 'Cor', 'primary', [['primary', 'Principal'], ['secondary', 'Apoio'], ['accent', 'Destaque'], ['success', 'Sucesso'], ['warning', 'Alerta'], ['error', 'Erro']]),
    choice('size', 'Tamanho', 'lg', [['xsm', '12'], ['sm', '16'], ['md', '20'], ['lg', '24']]),
    txt('label', 'Nome acessível', '', { hint: 'Só quando o ícone informa algo sozinho.' }),
  ],
  Preview: ({ values }) => (
    <Icon
      icon={own[values.icon as keyof typeof own] ?? (values.icon as IconProps['icon'])}
      color={values.color as IconProps['color']}
      size={values.size as IconProps['size']}
      label={String(values.label) || undefined}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Icon desenha um símbolo, seja por <b>significado</b> (que o tema pode trocar) ou a partir de um SVG seu.</>}
      sections={[
        {
          title: 'Texto junto',
          good: { caption: 'O ícone reforça a palavra.', node: <div className="row"><Icon icon="success" color="success" /> Pagamento aprovado</div> },
          bad: { caption: 'Sozinho, a informação depende de adivinhar o desenho e a cor.', node: <Icon icon="success" color="success" /> },
        },
      ]}
      tips={['Prefira os significados prontos: eles acompanham o tema.', 'Para trocar um desenho em todo o app, use defineTheme({ icons }).']}
    />
  ),
  code: (v) => {
    const custom = String(v.icon) in own
    return example({
      imports: ['Icon'],
      extraImports: [custom && lucide(String(v.icon))],
      body: jsx('Icon', [line(custom ? `icon={${v.icon}}` : `icon="${v.icon}"`, 'icon'), str('color', v.color, 'inherit'), str('size', v.size, 'md'), str('label', v.label, '')]),
    })
  },
  props: propTable<IconProps>()([
    { name: 'icon', type: 'nome | componente SVG', default: '—', description: 'Significado pronto ou desenho seu.' },
    { name: 'color', type: "'primary' | 'secondary' | 'accent' | 'success' | 'error' | …", default: "'inherit'", description: 'Cor por token.' },
    { name: 'size', type: "'xsm' | 'sm' | 'md' | 'lg'", default: "'md'", description: '12, 16, 20 ou 24 px.' },
    { name: 'label', type: 'string', default: '—', description: 'Nome para ícone informativo.' },
  ]),
}

export default doc
