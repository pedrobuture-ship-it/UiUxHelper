import { MoreMenu, type MoreMenuProps } from '@astryxdesign/core/MoreMenu'
import { Text } from '@astryxdesign/core/Text'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const items = [{ label: 'Editar', onClick: () => {} }, { label: 'Compartilhar', onClick: () => {} }, { type: 'divider' as const }, { label: 'Arquivar', onClick: () => {} }]

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Nome do botão', 'Mais opções do relatório'),
    choice('variant', 'Variante', 'ghost', [['ghost', 'Sem fundo'], ['secondary', 'Secundário'], ['primary', 'Primário']]),
    sizes(),
    choice('alignment', 'Alinhamento', 'start', [['start', 'Início'], ['end', 'Fim']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <MoreMenu
      items={items}
      label={String(values.label)}
      variant={values.variant as MoreMenuProps['variant']}
      size={values.size as Size}
      alignment={values.alignment as MoreMenuProps['alignment']}
      isDisabled={values.isDisabled as boolean}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>MoreMenu é o botão de <b>três pontos</b> para ações secundárias em linhas de tabela, cartões e barras.</>}
      sections={[
        {
          title: 'O que esconder',
          good: {
            caption: 'As ações raras ficam no menu.',
            node: (
              <div className="row">
                <Text>Relatório de março</Text>
                <MoreMenu size="sm" label="Mais opções do relatório" items={items} />
              </div>
            ),
          },
          bad: {
            caption: 'A ação principal escondida ninguém encontra.',
            node: (
              <div className="row">
                <Text>Rascunho sem publicar</Text>
                <MoreMenu size="sm" label="Mais opções" items={[{ label: 'Publicar' }]} />
              </div>
            ),
          },
        },
      ]}
      tips={['Dê um nome que diga de quem são as ações.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['MoreMenu'],
      body: jsx('MoreMenu', [
        str('label', v.label),
        str('variant', v.variant, 'ghost'),
        str('size', v.size, 'md'),
        str('alignment', v.alignment, 'start'),
        flag('isDisabled', v.isDisabled),
        line('items={['),
        line("  { label: 'Editar', onClick: () => {} },"),
        line("  { label: 'Compartilhar', onClick: () => {} },"),
        line("  { type: 'divider' },"),
        line("  { label: 'Arquivar', onClick: () => {} },"),
        line(']}'),
      ]),
    }),
  props: propTable<MoreMenuProps>()([
    { name: 'items', type: 'DropdownMenuOption[]', default: '—', description: 'Ações, divisórias e seções.' },
    { name: 'label', type: 'string', default: "'More options'", description: 'aria-label e dica do botão.' },
    { name: 'variant', type: 'ButtonVariant', default: "'ghost'", description: 'Estilo do botão.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamanho do botão.' },
    { name: 'icon', type: 'ReactNode', default: 'três pontos', description: 'Outro ícone.' },
    { name: 'alignment', type: "'start' | 'center' | 'end'", default: "'start'", description: 'Alinhamento do menu.' },
    { name: 'placement', type: "'above' | 'below' | 'start' | 'end'", default: "'below'", description: 'Lado em que abre.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
