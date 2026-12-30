import { Center, type CenterProps } from '@astryxdesign/core/Center'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('axis', 'Eixo', 'both', [['both', 'Os dois'], ['horizontal', 'Horizontal'], ['vertical', 'Vertical']]),
    bool('isInline', 'Em linha'),
  ],
  Preview: ({ values }) => (
    <div className="ax-box ax-narrow">
      <Center axis={values.axis as CenterProps['axis']} height={180} isInline={values.isInline as boolean} width={values.isInline ? 160 : undefined}>
        <div className="ax-demo" style={{ width: 120 }}>
          Item
        </div>
      </Center>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Center põe o conteúdo <b>no meio do espaço disponível</b>: carregamento, login, estado vazio.</>}
      sections={[
        {
          title: 'Um bloco no meio',
          good: { caption: 'Um formulário curto ou um indicador.', node: <Center height={80}><div className="ax-demo">Entrar</div></Center> },
          bad: { caption: 'Fileiras de itens são Stack com hAlign.', node: <Center height={80}><div className="row"><div className="ax-demo">1</div><div className="ax-demo">2</div><div className="ax-demo">3</div></div></Center> },
        },
      ]}
      tips={['Para centralizar na vertical, o contêiner precisa de altura.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Center'],
      body: jsx('Center', [str('axis', v.axis, 'both'), line('height={180}'), flag('isInline', v.isInline)], [line('<p>Item</p>')]),
    }),
  props: propTable<CenterProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O que centralizar.' },
    { name: 'axis', type: "'both' | 'horizontal' | 'vertical'", default: "'both'", description: 'Eixo.' },
    { name: 'width', type: 'number | string', default: '—', description: 'Largura.' },
    { name: 'height', type: 'number | string', default: '—', description: 'Altura.' },
    { name: 'padding', type: '0 | 0.5 | … | 10', default: '—', description: 'Espaço interno.' },
    { name: 'isInline', type: 'boolean', default: 'false', description: 'inline-flex, para ícones e selos.' },
  ]),
}

export default doc
