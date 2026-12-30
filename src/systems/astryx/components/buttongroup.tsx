import { Button } from '@astryxdesign/core/Button'
import { ButtonGroup, type ButtonGroupProps } from '@astryxdesign/core/ButtonGroup'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const actions = ['Copiar', 'Recortar', 'Colar']

const doc: ComponentDoc = {
  controls: [
    choice('orientation', 'Direção', 'horizontal', [['horizontal', 'Deitado'], ['vertical', 'Em pé']]),
    sizes(),
    choice('elevation', 'Sombra', 'none', [['none', 'Nenhuma'], ['low', 'Baixa'], ['med', 'Média'], ['high', 'Alta']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <ButtonGroup
      label="Área de transferência"
      orientation={values.orientation as ButtonGroupProps['orientation']}
      size={values.size as Size}
      elevation={values.elevation as ButtonGroupProps['elevation']}
      isDisabled={values.isDisabled as boolean}
    >
      {actions.map((a) => (
        <Button key={a} label={a} />
      ))}
    </ButtonGroup>
  ),
  Usage: () => (
    <Usage
      intro={<>ButtonGroup une <b>ações parentes</b> numa peça só, com uma única parada de Tab: as setas andam entre os botões.</>}
      sections={[
        {
          title: 'O que agrupar',
          good: {
            caption: 'Ações sobre o mesmo objeto, na mesma variante.',
            node: (
              <ButtonGroup label="Histórico" size="sm">
                <Button label="Desfazer" />
                <Button label="Refazer" />
              </ButtonGroup>
            ),
          },
          bad: {
            caption: 'Salvar colado em Excluir convida ao erro.',
            node: (
              <ButtonGroup label="Ações" size="sm">
                <Button label="Salvar" variant="primary" />
                <Button label="Excluir" variant="destructive" />
              </ButtonGroup>
            ),
          },
        },
      ]}
      tips={['De 2 a 4 botões; mais que isso, Toolbar ou menu.', 'Para trocar de visão, use SegmentedControl ou TabList.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'ButtonGroup'],
      body: jsx(
        'ButtonGroup',
        [line('label="Área de transferência"'), str('orientation', v.orientation, 'horizontal'), str('size', v.size, 'md'), str('elevation', v.elevation, 'none'), flag('isDisabled', v.isDisabled)],
        actions.map((a) => line(`<Button label="${a}" />`)),
      ),
    }),
  props: propTable<ButtonGroupProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome do grupo (aria-label).' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Button ou IconButton.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamanho dos botões do grupo.' },
    { name: 'elevation', type: "'none' | 'low' | 'med' | 'high'", default: "'none'", description: 'Sombra do conjunto.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa todos.' },
  ]),
}

export default doc
