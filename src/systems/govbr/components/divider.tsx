import { BrDivider, type BrDividerProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values): BrDividerProps => ({
  dashed: v.dashed as boolean,
  vertical: v.vertical as boolean,
  size: v.size === 'sm' ? undefined : String(v.size),
})

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Espessura', 'sm', [
      ['sm', 'sm', '1px, o padrão.'],
      ['md', 'md', '2px.'],
      ['lg', 'lg', '4px, para separar grandes áreas.'],
    ]),
    bool('dashed', 'Tracejado'),
    bool('vertical', 'Vertical'),
  ],
  Preview: ({ values }) =>
    values.vertical ? (
      <div style={{ display: 'flex', alignItems: 'stretch', gap: 16, height: 80 }}>
        <span>Antes</span>
        <BrDivider {...toProps(values)} />
        <span>Depois</span>
      </div>
    ) : (
      <div style={{ width: '100%', maxWidth: 360, textAlign: 'center' }}>
        <span>Antes</span>
        <BrDivider {...toProps(values)} />
        <span>Depois</span>
      </div>
    ),
  Usage: () => (
    <Usage
      intro={
        <>
          Divisor separa <b>grupos</b> de conteúdo quando o espaço sozinho não basta.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: {
            caption: 'Um divisor entre dois assuntos.',
            node: (
              <div>
                Dados pessoais: nome e data de nascimento.
                <BrDivider />
                Contato: e-mail e telefone.
              </div>
            ),
          },
          bad: {
            caption: 'Uma linha a cada item vira grade.',
            node: (
              <div>
                Nome
                <BrDivider />
                Data de nascimento
                <BrDivider />
                E-mail
                <BrDivider />
                Telefone
              </div>
            ),
          },
        },
      ]}
      tips={['Espaço em branco é o primeiro recurso para agrupar.']}
    />
  ),
  code: (v) => example({ imports: ['BrDivider'], body: jsx('BrDivider', [str('size', v.size, 'sm'), flag('dashed', v.dashed), flag('vertical', v.vertical)]) }),
  props: propTable<BrDividerProps>()([
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: '— (sm)', description: 'Espessura da linha.' },
    { name: 'dashed', type: 'boolean', default: 'false', description: 'Linha tracejada.' },
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Linha em pé, entre elementos lado a lado.' },
  ]),
}

export default doc
