import { Icon } from '@astryxdesign/core/Icon'
import { IconButton, type IconButtonProps } from '@astryxdesign/core/IconButton'
import { Copy, Pencil, Settings, Trash2 } from 'lucide-react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lucide, sizes, type Size } from '../kit'

const icons = { Trash2, Pencil, Copy, Settings }

const doc: ComponentDoc = {
  controls: [
    variant('variant', 'Variante', 'secondary', {
      primary: 'A ação principal.',
      secondary: 'O padrão.',
      ghost: 'Sem fundo, para barras de ferramentas e linhas de tabela.',
      destructive: 'Ações que apagam.',
    }),
    choice('icon', 'Ícone', 'Trash2', [['Trash2', 'Lixeira'], ['Pencil', 'Lápis'], ['Copy', 'Copiar'], ['Settings', 'Ajustes']]),
    txt('label', 'Nome acessível', 'Excluir conversa'),
    sizes(),
    bool('tooltip', 'Dica', true, { hint: 'Quem enxerga também precisa saber o que o ícone faz.' }),
    bool('isLoading', 'Carregando'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => {
    const Glyph = icons[values.icon as keyof typeof icons]
    return (
      <IconButton
        label={String(values.label)}
        icon={<Icon icon={Glyph} />}
        variant={values.variant as IconButtonProps['variant']}
        size={values.size as Size}
        tooltip={values.tooltip ? String(values.label) : undefined}
        isLoading={values.isLoading as boolean}
        isDisabled={values.isDisabled as boolean}
      />
    )
  },
  Sample: ({ option }) => <IconButton label="Excluir" icon={<Icon icon={Trash2} />} size="sm" variant={option as IconButtonProps['variant']} />,
  Usage: () => (
    <Usage
      intro={<>IconButton é o botão <b>só com ícone</b>, para lugares apertados e ícones que todos reconhecem.</>}
      sections={[
        {
          title: 'Nome',
          good: { caption: 'Nome específico e dica visível.', node: <IconButton label="Excluir conversa" tooltip="Excluir conversa" icon={<Icon icon={Trash2} />} /> },
          bad: { caption: 'Ícone que ninguém adivinha, sem dica.', node: <IconButton label="Ação" icon={<Icon icon={Settings} />} /> },
        },
      ]}
      tips={['Se o ícone sozinho não basta, use Button com texto.', 'Em barras densas, ghost polui menos.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Icon', 'IconButton'],
      extraImports: [lucide(String(v.icon))],
      body: jsx('IconButton', [
        str('label', v.label),
        { key: 'icon', text: `icon={<Icon icon={${v.icon}} />}` },
        str('variant', v.variant, 'secondary'),
        str('size', v.size, 'md'),
        !!v.tooltip && { key: 'tooltip', text: `tooltip={${JSON.stringify(v.label)}}` },
        flag('isLoading', v.isLoading),
        flag('isDisabled', v.isDisabled),
      ]),
    }),
  props: propTable<IconButtonProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome lido pelo leitor de tela (obrigatório).' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'O ícone (obrigatório).' },
    { name: 'variant', type: "'primary' | 'secondary' | 'ghost' | 'destructive'", default: "'secondary'", description: 'Estilo visual.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamanho.' },
    { name: 'tooltip', type: 'string', default: '—', description: 'Dica ao passar o mouse ou focar.' },
    { name: 'elevation', type: "'none' | 'low' | 'med' | 'high'", default: "'none'", description: 'Sombra em repouso.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Indicador de andamento.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
  ]),
}

export default doc
