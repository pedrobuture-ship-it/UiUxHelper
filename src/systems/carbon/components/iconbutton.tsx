import { IconButton, type IconButtonProps } from '@carbon/react'
import { Add, Edit, TrashCan } from '@carbon/icons-react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const kinds = {
  primary: 'A única ação principal de uma barra.',
  secondary: 'Apoio a uma ação principal.',
  tertiary: 'Com contorno, quando precisa se destacar um pouco.',
  ghost: 'Sem fundo. O mais usado em barras de ferramentas e linhas de tabela.',
}

const toProps = (v: Values) => ({
  kind: v.kind as IconButtonProps['kind'],
  size: v.size as IconButtonProps['size'],
  align: v.align as IconButtonProps['align'],
  disabled: v.disabled as boolean,
  label: String(v.label),
})

const doc: ComponentDoc = {
  controls: [
    variant('kind', 'Tipo', 'primary', kinds),
    txt('label', 'Rótulo', 'Adicionar'),
    choice('size', 'Tamanho', 'lg', ['sm', 'md', 'lg']),
    choice('align', 'Dica aparece', 'bottom', [['top', 'Acima'], ['bottom', 'Abaixo'], ['left', 'Esquerda'], ['right', 'Direita']]),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <IconButton {...toProps(values)}>
      <Add />
    </IconButton>
  ),
  Sample: ({ values, option }) => (
    <IconButton {...toProps({ ...values, kind: option, size: 'sm', disabled: false })}>
      <Add />
    </IconButton>
  ),
  Usage: () => (
    <Usage
      intro="Botão só com ícone, para ações conhecidas onde falta espaço. O rótulo é obrigatório: vira a dica e o nome lido pelo leitor de tela."
      sections={[
        {
          title: 'Reconhecimento',
          good: { caption: 'Ícones universais: editar e excluir.', node: <div className="row"><IconButton label="Editar" kind="ghost" size="md"><Edit /></IconButton><IconButton label="Excluir" kind="ghost" size="md"><TrashCan /></IconButton></div> },
          bad: { caption: 'Ícone ambíguo para uma ação rara: use um botão com texto.', node: <IconButton label="Arquivar projeto e notificar a equipe" kind="ghost" size="md"><Add /></IconButton> },
        },
      ]}
      tips={['Passe o mouse ou foque pelo teclado para ver a dica.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['IconButton'],
      extraImports: [icons('label', true, 'Add')],
      body: jsx('IconButton', [str('label', v.label), str('kind', v.kind, 'primary'), str('size', v.size, 'lg'), str('align', v.align, 'bottom'), flag('disabled', v.disabled)], [{ text: '<Add />' }]),
    }),
  props: propTable<IconButtonProps>()([
    { name: 'label', type: 'ReactNode', default: 'obrigatório', description: 'Nome acessível, mostrado na dica.' },
    { name: 'kind', type: "'primary' | 'secondary' | 'tertiary' | 'ghost'", default: "'primary'", description: 'Ênfase visual.' },
    { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'lg'", description: 'Lado do botão.' },
    { name: 'align', type: 'PopoverAlignment', default: "'bottom'", description: 'Posição da dica.' },
    { name: 'badgeCount', type: 'number', default: '—', description: 'Contador sobre o ícone (ghost, lg).' },
  ]),
}
export default doc
