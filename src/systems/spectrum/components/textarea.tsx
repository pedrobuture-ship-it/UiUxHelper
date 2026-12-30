import { TextArea, type TextAreaProps } from '@react-spectrum/s2'
import { num, jsx, propTable } from '../../code'
import { range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, labelKey } from '../kit'

const toProps = (v: Values): TextAreaProps => ({ ...fieldProps(v), maxLength: Number(v.maxLength) || undefined })

const doc: ComponentDoc = {
  controls: [...fieldControls('Observações', 'Conte o que devemos saber antes da visita.'), range('maxLength', 'Máximo de letras', 0, [0, 500, 50], { hint: '0 deixa sem limite.' })],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <TextArea key={labelKey(values)} {...toProps(values)} UNSAFE_style={{ width: '100%' }} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          TextArea recebe <b>texto longo e livre</b>: uma mensagem, uma descrição. Ela cresce conforme se escreve.
        </>
      }
      sections={[
        {
          title: 'Tamanho do campo',
          good: { caption: 'Área grande para resposta aberta.', node: <TextArea label="O que podemos melhorar?" /> },
          bad: { caption: 'Área de várias linhas para um dado curto.', node: <TextArea label="Nome" /> },
        },
      ]}
      tips={['Rótulo sempre visível; o exemplo dentro do campo não substitui a ajuda.', 'Com limite de letras, diga o número no texto de ajuda: o campo apenas para de aceitar.']}
    />
  ),
  code: (v) => example({ imports: ['TextArea'], body: jsx('TextArea', [...fieldLines(v), num('maxLength', v.maxLength, 0)]) }),
  props: propTable<TextAreaProps>()([
    ...fieldDocs,
    { name: 'value', type: 'string', default: '—', description: 'Valor, quando controlado.' },
    { name: 'defaultValue', type: 'string', default: '—', description: 'Valor inicial.' },
    { name: 'onChange', type: '(value: string) => void', default: '—', description: 'Chamado a cada mudança.' },
    { name: 'maxLength', type: 'number', default: '—', description: 'Limite de caracteres.' },
  ]),
}

export default doc
