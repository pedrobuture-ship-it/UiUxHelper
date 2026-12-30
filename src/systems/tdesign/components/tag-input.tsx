import { TagInput, type TagInputProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines, sizeControl, sizeDoc, statusControl, statusDoc, type Status } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [value, setValue] = useState<TagInputProps['value']>(['Design', 'Produto', 'Dados'])
  return (
    <div className="td-field">
      <TagInput
        value={value}
        onChange={setValue}
        placeholder="Digite e aperte Enter"
        size={v.size as TagInputProps['size']}
        status={v.status as Status}
        excessTagsDisplayType={v.excess as TagInputProps['excessTagsDisplayType']}
        minCollapsedNum={v.collapse ? 2 : 0}
        max={v.max ? 4 : undefined}
        dragSort={v.dragSort as boolean}
        clearable={v.clearable as boolean}
        readonly={v.readonly as boolean}
        disabled={v.disabled as boolean}
        tagProps={{ variant: v.tag as 'light' }}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    sizeControl(),
    statusControl(),
    choice('excess', 'Quando não cabe', 'break-line', [['break-line', 'Quebra a linha'], ['scroll', 'Rola de lado']], { prop: 'excessTagsDisplayType' }),
    choice('tag', 'Etiqueta', 'dark', [['dark', 'Cheia'], ['light', 'Clara'], ['outline', 'Contorno']], { prop: 'tagProps' }),
    bool('collapse', 'Resumir após 2', false, { prop: 'minCollapsedNum' }),
    bool('max', 'Máximo de 4', false, { prop: 'max' }),
    bool('dragSort', 'Arrastar para ordenar', false, { prop: 'dragSort' }),
    bool('clearable', 'Botão de limpar', true),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>TagInput recebe <b>vários valores curtos</b>, cada um vira uma etiqueta que dá para remover.</>}
      sections={[
        {
          title: 'Diga como confirmar',
          good: { caption: 'O texto de exemplo explica a tecla.', node: <div className="td-field"><TagInput placeholder="Digite um e-mail e aperte Enter" /></div> },
          bad: { caption: 'Sem dica, a pessoa digita tudo separado por vírgula.', node: <div className="td-field"><TagInput placeholder="E-mails" /></div> },
        },
      ]}
      tips={['Quando os valores vêm de uma lista pronta, use Select com várias escolhas.', 'Com muitas etiquetas, resuma com minCollapsedNum.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TagInput'],
      extraImports: [line("import { useState } from 'react'"), line("import type { TagInputProps } from 'tdesign-react'")],
      setup: lines("const [value, setValue] = useState<TagInputProps['value']>(['Design', 'Produto', 'Dados'])"),
      body: jsx('TagInput', [
        line('value={value}'),
        line('onChange={setValue}'),
        line('placeholder="Digite e aperte Enter"'),
        str('size', v.size, 'medium'),
        str('status', v.status, 'default'),
        str('excess', v.excess, 'break-line', 'excessTagsDisplayType'),
        v.tag !== 'dark' && line(`tagProps={{ variant: '${v.tag}' }}`, 'tag'),
        raw('collapse', v.collapse, 'minCollapsedNum={2}'),
        raw('max', v.max, 'max={4}'),
        flag('dragSort', v.dragSort),
        flag('clearable', v.clearable),
        flag('readonly', v.readonly),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<TagInputProps>()([
    { name: 'value', type: 'Array<string | number>', default: '[]', description: 'Etiquetas (ou defaultValue).' },
    { name: 'inputValue', type: 'string', default: "''", description: 'Texto sendo digitado.' },
    sizeDoc,
    statusDoc,
    { name: 'excessTagsDisplayType', type: "'scroll' | 'break-line'", default: "'break-line'", description: 'O que fazer quando não cabe.' },
    { name: 'minCollapsedNum', type: 'number', default: '0', description: 'Resume as etiquetas além desse número.' },
    { name: 'max', type: 'number', default: '—', description: 'Máximo de etiquetas.' },
    { name: 'dragSort', type: 'boolean', default: 'false', description: 'Reordenar arrastando.' },
    { name: 'tagProps', type: 'TagProps', default: '—', description: 'Aparência das etiquetas.' },
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Botão para apagar tudo.' },
    { name: 'readonly', type: 'boolean', default: 'false', description: 'Mostra sem deixar mudar.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Entrou ou saiu uma etiqueta.' },
  ]),
}

export default doc
