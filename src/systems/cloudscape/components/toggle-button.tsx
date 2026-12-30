import { useState } from 'react'
import ToggleButton, { type ToggleButtonProps } from '@cloudscape-design/components/toggle-button'
import { flag, jsx, line, propTable, str, text } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const icons = {
  star: ['star', 'star-filled'],
  heart: ['heart', 'heart-filled'],
  like: ['thumbs-up', 'thumbs-up-filled'],
} as const

function Demo({ values }: { values: Values }) {
  const [pressed, setPressed] = useState(false)
  const [iconName, pressedIconName] = icons[values.icon as keyof typeof icons]
  return (
    <ToggleButton
      pressed={pressed}
      onChange={({ detail }) => setPressed(detail.pressed)}
      variant={values.variant as ToggleButtonProps['variant']}
      iconName={iconName}
      pressedIconName={pressedIconName}
      loading={values.loading as boolean}
      disabled={values.disabled as boolean}
      ariaLabel={values.variant === 'icon' ? String(values.label) : undefined}
    >
      {values.variant === 'icon' ? undefined : String(values.label)}
    </ToggleButton>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'normal', [
      ['normal', 'Com texto'],
      ['icon', 'Só ícone', 'Exige ariaLabel.'],
    ]),
    txt('label', 'Texto', 'Favoritar', { prop: 'children', hint: 'O mesmo texto nos dois estados.' }),
    select('icon', 'Ícone', 'star', [['star', 'Estrela'], ['heart', 'Coração'], ['like', 'Positivo']], { prop: 'iconName' }),
    bool('loading', 'Carregando'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma ação imediata de <b>ligar e desligar</b>, como favoritar. O ícone contornado vira preenchido quando está
          ligada.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'O texto não muda; o ícone mostra o estado.', node: <Demo values={{ variant: 'normal', icon: 'star', label: 'Favoritar' }} /> },
          bad: { caption: 'Texto que descreve o estado confunde com a ação.', node: <Demo values={{ variant: 'normal', icon: 'star', label: 'Está desfavoritado' }} /> },
        },
      ]}
      tips={['Para configurações do sistema, use Toggle.', 'Para trocar o formato de exibição, use Segmented control.']}
    />
  ),
  code: (v) => {
    const [iconName, pressedIconName] = icons[v.icon as keyof typeof icons]
    return example({
      imports: ['ToggleButton'],
      extraImports: [useStateImport],
      setup: [line('const [pressed, setPressed] = useState(false)'), line('')],
      body: jsx(
        'ToggleButton',
        [
          { text: 'pressed={pressed}' },
          { text: 'onChange={({ detail }) => setPressed(detail.pressed)}' },
          str('variant', v.variant, 'normal'),
          { key: 'icon', text: `iconName="${iconName}"` },
          { key: 'icon', text: `pressedIconName="${pressedIconName}"` },
          flag('loading', v.loading),
          flag('disabled', v.disabled),
          v.variant === 'icon' && { key: 'label', text: `ariaLabel={${JSON.stringify(v.label)}}` },
        ],
        v.variant === 'icon' ? undefined : [text('label', v.label)],
      ),
    })
  },
  props: propTable<ToggleButtonProps>()([
    { name: 'pressed', type: 'boolean', default: 'false', description: 'Ligado ou não.' },
    { name: 'onChange', type: '({ detail: { pressed } }) => void', default: '—', description: 'Chamado ao alternar.' },
    { name: 'iconName', type: 'IconProps.Name', default: '—', description: 'Ícone desligado.' },
    { name: 'pressedIconName', type: 'IconProps.Name', default: '—', description: 'Ícone ligado.' },
    { name: 'variant', type: "'normal' | 'icon'", default: "'normal'", description: 'Com texto ou só ícone.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Indicador de andamento.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome para o leitor de tela.' },
  ]),
}

export default doc
