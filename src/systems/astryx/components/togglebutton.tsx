import { useState } from 'react'
import { Icon } from '@astryxdesign/core/Icon'
import { ToggleButton, ToggleButtonGroup, type ToggleButtonProps } from '@astryxdesign/core/ToggleButton'
import { Bold, Italic, Star, Underline } from 'lucide-react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lucide, sizes, useStateImport, type Size } from '../kit'

const marks = [['negrito', 'Negrito', Bold], ['italico', 'Itálico', Italic], ['sublinhado', 'Sublinhado', Underline]] as const

function Demo({ values }: { values: Values }) {
  const [pressed, setPressed] = useState(false)
  const [one, setOne] = useState<string | null>('negrito')
  const [many, setMany] = useState<string[]>(['negrito'])
  const size = values.size as Size
  const buttons = marks.map(([value, label, glyph]) => <ToggleButton key={value} value={value} label={label} isIconOnly icon={<Icon icon={glyph} />} />)

  if (values.mode === 'alone') {
    return (
      <ToggleButton
        label="Favorito"
        size={size}
        icon={<Icon icon={Star} />}
        isPressed={pressed}
        onPressedChange={setPressed}
        isDisabled={values.isDisabled as boolean}
        isLoading={values.isLoading as boolean}
      />
    )
  }
  return values.mode === 'single' ? (
    <ToggleButtonGroup label="Estilo do texto" size={size} isDisabled={values.isDisabled as boolean} value={one} onChange={setOne}>
      {buttons}
    </ToggleButtonGroup>
  ) : (
    <ToggleButtonGroup label="Estilo do texto" type="multiple" size={size} isDisabled={values.isDisabled as boolean} value={many} onChange={setMany}>
      {buttons}
    </ToggleButtonGroup>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Uso', 'alone', [['alone', 'Sozinho', 'Um liga e desliga.'], ['single', 'Grupo: um', 'No máximo um marcado.'], ['multiple', 'Grupo: vários', 'Cada um liga sozinho.']], { prop: 'type' }),
    sizes(),
    bool('isLoading', 'Carregando', false, { hint: 'Só no botão sozinho.' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>ToggleButton guarda um <b>estado ligado ou desligado</b> numa barra: negrito, silenciar, favoritar.</>}
      sections={[
        {
          title: 'Texto do botão',
          good: { caption: 'O nome não muda; o estado aparece no desenho.', node: <ToggleButton label="Silenciar" isPressed onPressedChange={() => {}} /> },
          bad: { caption: '"Ativado" não diz o que está ligado.', node: <ToggleButton label="Ativado" isPressed onPressedChange={() => {}} /> },
        },
      ]}
      tips={['Para uma configuração que fica valendo, use Switch.', 'Para uma ação única, use Button.']}
    />
  ),
  code: (v) => {
    if (v.mode === 'alone') {
      return example({
        imports: ['Icon', 'ToggleButton'],
        extraImports: [useStateImport, lucide('Star')],
        setup: ['const [pressed, setPressed] = useState(false)', ''],
        body: jsx('ToggleButton', [line('label="Favorito"'), line('icon={<Icon icon={Star} />}'), str('size', v.size, 'md'), line('isPressed={pressed}'), line('onPressedChange={setPressed}'), flag('isLoading', v.isLoading), flag('isDisabled', v.isDisabled)]),
      })
    }
    const multiple = v.mode === 'multiple'
    return example({
      imports: ['Icon', 'ToggleButton', 'ToggleButtonGroup'],
      extraImports: [useStateImport, lucide('Bold', 'Italic', 'Underline')],
      setup: [line(multiple ? 'const [value, setValue] = useState<string[]>([])' : 'const [value, setValue] = useState<string | null>(null)', 'mode'), ''],
      body: jsx(
        'ToggleButtonGroup',
        [line('label="Estilo do texto"'), multiple && line('type="multiple"', 'mode'), str('size', v.size, 'md'), flag('isDisabled', v.isDisabled), line('value={value}'), line('onChange={setValue}')],
        marks.map(([value, label, glyph]) => line(`<ToggleButton value="${value}" label="${label}" isIconOnly icon={<Icon icon={${glyph === Bold ? 'Bold' : glyph === Italic ? 'Italic' : 'Underline'}} />} />`)),
      ),
    })
  },
  props: propTable<ToggleButtonProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome do botão.' },
    { name: 'isPressed', type: 'boolean', default: '—', description: 'Ligado ou não (fora de grupo).' },
    { name: 'onPressedChange', type: '(isPressed, event) => void', default: '—', description: 'Chamado ao alternar.' },
    { name: 'value', type: 'string', default: '—', description: 'Identifica o botão dentro do ToggleButtonGroup.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone.' },
    { name: 'pressedIcon', type: 'ReactNode', default: '—', description: 'Ícone quando ligado.' },
    { name: 'isIconOnly', type: 'boolean', default: 'false', description: 'Só o ícone, com o nome na dica.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamanho.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Indicador de andamento.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
