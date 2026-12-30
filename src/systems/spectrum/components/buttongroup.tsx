import { Button, ButtonGroup, type ButtonGroupProps } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const toProps = (v: Values): Omit<ButtonGroupProps, 'children'> => ({
  align: v.align as ButtonGroupProps['align'],
  orientation: v.orientation as ButtonGroupProps['orientation'],
  size: v.size as Size,
  isDisabled: v.isDisabled as boolean,
})

const actions = (
  <>
    <Button variant="accent">Publicar</Button>
    <Button variant="secondary" fillStyle="outline">
      Salvar rascunho
    </Button>
  </>
)

const doc: ComponentDoc = {
  controls: [
    choice('align', 'Alinhamento', 'start', [
      ['start', 'Início', 'Depois de um bloco de texto.'],
      ['center', 'Centro', 'Em telas vazias.'],
      ['end', 'Fim', 'Dentro de diálogos, balões e cartões.'],
    ]),
    choice('orientation', 'Direção', 'horizontal', [['horizontal', 'Horizontal'], ['vertical', 'Vertical']]),
    sizes(),
    bool('narrow', 'Pouco espaço', false, { prop: false, hint: 'O grupo passa para a vertical sozinho quando não cabe.' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: values.narrow ? 180 : 420, maxWidth: '100%' }}>
      <ButtonGroup {...toProps(values)} UNSAFE_style={{ width: '100%' }}>
        {actions}
      </ButtonGroup>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          ButtonGroup organiza <b>botões de ações relacionadas</b> e passa para a vertical quando falta largura.
        </>
      }
      sections={[
        {
          title: 'Ênfase',
          good: { caption: 'A ação principal em destaque; as outras em secundário com contorno.', node: <ButtonGroup>{actions}</ButtonGroup> },
          bad: {
            caption: 'Tudo em destaque: nada se sobressai.',
            node: (
              <ButtonGroup>
                <Button variant="accent">Publicar</Button>
                <Button variant="accent">Salvar rascunho</Button>
              </ButtonGroup>
            ),
          },
        },
      ]}
      tips={[
        'Alinhado ao início, o botão mais importante vem primeiro; ao centro ou ao fim, vem por último.',
        'No grupo, um botão com ícone deve ter prioridade maior que os sem ícone.',
        'Para mostrar ações extras, acrescente botões ao grupo em vez de um botão dividido.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'ButtonGroup'],
      body: jsx(
        'ButtonGroup',
        [str('align', v.align, 'start'), str('orientation', v.orientation, 'horizontal'), str('size', v.size, 'M'), flag('isDisabled', v.isDisabled)],
        [line('<Button variant="accent">Publicar</Button>'), line('<Button variant="secondary" fillStyle="outline">'), line('  Salvar rascunho'), line('</Button>')],
      ),
    }),
  props: propTable<ButtonGroupProps>()([
    { name: 'align', type: "'start' | 'end' | 'center'", default: "'start'", description: 'Alinhamento dos botões.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "Com 'vertical', não volta à horizontal." },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho dos botões.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa todos.' },
  ]),
}

export default doc
