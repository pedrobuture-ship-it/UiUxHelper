import { FormControl, Textarea, type TextareaProps } from '@primer/react'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    range('rows', 'Linhas', 4, [2, 10, 1]),
    choice('resize', 'Redimensionar', 'both', [['both', 'Livre'], ['vertical', 'Altura'], ['horizontal', 'Largura'], ['none', 'Não']]),
    range('limit', 'Limite de caracteres', 0, [0, 500, 20], { prop: 'characterLimit' }),
    choice('status', 'Validação', 'nenhum', [['nenhum', 'Nenhuma'], ['success', 'Sucesso'], ['error', 'Erro']], { prop: 'validationStatus' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(340px, 100%)' }}>
      <FormControl>
        <FormControl.Label>Descrição</FormControl.Label>
        <Textarea
          block
          rows={Number(values.rows)}
          resize={values.resize as TextareaProps['resize']}
          characterLimit={Number(values.limit) || undefined}
          validationStatus={values.status === 'nenhum' ? undefined : (values.status as TextareaProps['validationStatus'])}
          disabled={values.disabled as boolean}
        />
      </FormControl>
    </div>
  ),
  Usage: () => <Usage intro="Texto de várias linhas: descrições, comentários, mensagens." tips={['A altura inicial dá a ideia do quanto se espera escrever.', 'Para Markdown com barra de ferramentas, o Textarea sozinho não basta.']} />,
  code: (v) =>
    example({
      imports: ['FormControl', 'Textarea'],
      body: jsx('FormControl', [], [
        line('<FormControl.Label>Descrição</FormControl.Label>'),
        ...jsx('Textarea', [num('rows', v.rows, 7), str('resize', v.resize, 'both'), !!Number(v.limit) && { key: 'limit', text: `characterLimit={${v.limit}}` }, str('status', v.status, 'nenhum', 'validationStatus'), flag('disabled', v.disabled)]),
      ]),
    }),
  props: propTable<TextareaProps>()([
    { name: 'rows', type: 'number', default: '7', description: 'Linhas visíveis.' },
    { name: 'resize', type: "'none' | 'both' | 'horizontal' | 'vertical'", default: "'both'", description: 'Alça de redimensionar.' },
    { name: 'autoSize', type: 'boolean', default: 'false', description: 'Cresce com o texto.' },
    { name: 'characterLimit', type: 'number', default: '—', description: 'Contador e erro ao passar.' },
    { name: 'validationStatus', type: "'error' | 'success'", default: '—', description: 'Cor da borda.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa a largura.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
