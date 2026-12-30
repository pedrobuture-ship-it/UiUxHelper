import { ActionButton, type ActionButtonProps, Text, Tooltip, TooltipTrigger } from '@react-spectrum/s2'
import Edit from '@react-spectrum/s2/icons/Edit'
import { flag, jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { element, example } from '../kit'

const toProps = (v: Values): Omit<ActionButtonProps, 'children'> => ({
  size: v.size as ActionButtonProps['size'],
  staticColor: (v.staticColor || undefined) as ActionButtonProps['staticColor'],
  isQuiet: v.isQuiet as boolean,
  isDisabled: v.isDisabled as boolean,
  isPending: v.isPending as boolean,
})

const doc: ComponentDoc = {
  controls: [
    choice('content', 'Conteúdo', 'both', [
      ['text', 'Texto'],
      ['both', 'Ícone e texto'],
      ['icon', 'Só ícone', 'Precisa de aria-label e de uma dica (Tooltip).'],
    ], { prop: 'children' }),
    txt('label', 'Texto', 'Editar', { prop: false }),
    choice('size', 'Tamanho', 'M', [['XS', 'PP'], ['S', 'P'], ['M', 'M'], ['L', 'G'], ['XL', 'GG']]),
    bool('isQuiet', 'Discreto', false, { hint: 'Sem fundo até a interação. Bom em tabelas e pilhas bem organizadas.' }),
    choice('staticColor', 'Cor fixa', '', [['', 'Do tema'], ['white', 'Branca'], ['black', 'Preta']]),
    bool('isPending', 'Em andamento'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => {
    const label = String(values.label)
    const button = (
      <ActionButton {...toProps(values)} aria-label={values.content === 'icon' ? label : undefined}>
        {values.content !== 'text' ? <Edit /> : null}
        {values.content !== 'icon' ? <Text>{label}</Text> : null}
      </ActionButton>
    )
    return (
      <div className="sp-demo" style={{ background: values.staticColor === 'white' ? '#1d3f8f' : values.staticColor === 'black' ? '#f5d9a8' : 'transparent' }}>
        {values.content === 'icon' ? (
          <TooltipTrigger>
            {button}
            <Tooltip>{label}</Tooltip>
          </TooltipTrigger>
        ) : (
          button
        )}
      </div>
    )
  },
  Usage: () => (
    <Usage
      intro={
        <>
          ActionButton é o botão das <b>tarefas do dia a dia</b>: editar, copiar, fixar. Chama menos atenção que o Button e aparece em barras, tabelas e painéis.
        </>
      }
      sections={[
        {
          title: 'Só com ícone',
          good: {
            caption: 'Ícone conhecido, com nome acessível e dica.',
            node: (
              <TooltipTrigger>
                <ActionButton aria-label="Editar">
                  <Edit />
                </ActionButton>
                <Tooltip>Editar</Tooltip>
              </TooltipTrigger>
            ),
          },
          bad: {
            caption: 'Ícone sem nome: quem usa leitor de tela ouve só "botão".',
            node: (
              <ActionButton aria-label=" ">
                <Edit />
              </ActionButton>
            ),
          },
        },
      ]}
      tips={[
        'Um botão isolado fica mais fácil de achar com o fundo padrão; deixe o discreto para grupos e tabelas.',
        'Texto que não cabe é cortado no fim: mostre o nome inteiro numa dica.',
        'Para a ação principal da tela, use Button.',
      ]}
    />
  ),
  code: (v) => {
    const icon = v.content === 'icon'
    const children = [...(v.content !== 'text' ? [line('<Edit />', 'content')] : []), ...(!icon ? [v.content === 'text' ? text('label', v.label) : element('Text', 'label', v.label)] : [])]
    const button = jsx(
      'ActionButton',
      [
        icon && str('label', v.label, undefined, 'aria-label'),
        str('size', v.size, 'M'),
        str('staticColor', v.staticColor, ''),
        flag('isQuiet', v.isQuiet),
        flag('isPending', v.isPending),
        flag('isDisabled', v.isDisabled),
      ],
      children,
    )
    return example({
      imports: ['ActionButton', ...(v.content === 'both' ? ['Text'] : []), ...(icon ? ['Tooltip', 'TooltipTrigger'] : [])],
      icons: [v.content !== 'text' && 'Edit'],
      body: icon ? jsx('TooltipTrigger', [], [...button, element('Tooltip', 'label', v.label)]) : button,
    })
  },
  props: propTable<ActionButtonProps>()([
    { name: 'size', type: "'XS' | 'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'isQuiet', type: 'boolean', default: 'false', description: 'Sem fundo em repouso.' },
    { name: 'staticColor', type: "'black' | 'white' | 'auto'", default: '—', description: 'Cor fixa para fundos coloridos.' },
    { name: 'isPending', type: 'boolean', default: 'false', description: 'Mostra o andamento sem perder o foco.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
    { name: 'onPress', type: '(e: PressEvent) => void', default: '—', description: 'Ação do botão.' },
  ]),
}

export default doc
