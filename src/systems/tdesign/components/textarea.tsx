import { Textarea, type TextareaProps } from 'tdesign-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, statusControl, statusDoc, type Status } from '../kit'

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-field" style={{ paddingBottom: v.tips ? 24 : 0 }}>
    <Textarea
      key={String(v.autosize)}
      aria-label="Comentário"
      placeholder={String(v.placeholder)}
      autosize={v.autosize === 'free' ? true : v.autosize === 'limit' ? { minRows: 2, maxRows: 5 } : false}
      status={v.status as Status}
      tips={v.tips ? 'Não inclua dados pessoais.' : undefined}
      maxlength={v.limit ? 200 : undefined}
      clearable={v.clearable as boolean}
      readonly={v.readonly as boolean}
      disabled={v.disabled as boolean}
    />
  </div>
)

const doc: ComponentDoc = {
  controls: [
    txt('placeholder', 'Texto de exemplo', 'Conte o que aconteceu', { prop: 'placeholder' }),
    choice('autosize', 'Altura', 'fixed', [['fixed', 'Fixa'], ['free', 'Cresce'], ['limit', 'De 2 a 5 linhas']], { prop: 'autosize' }),
    statusControl(),
    bool('tips', 'Mensagem abaixo', false, { prop: 'tips' }),
    bool('limit', 'Limite de 200', false, { prop: 'maxlength' }),
    bool('clearable', 'Botão de limpar'),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Textarea recebe <b>textos longos ou com várias linhas</b>, inclusive colados de outro lugar.</>}
      sections={[
        {
          title: 'Texto livre',
          good: { caption: 'Um relato cabe em várias linhas.', node: <div className="td-field"><Textarea placeholder="Descreva o problema" autosize={{ minRows: 3 }} /></div> },
          bad: { caption: 'Data tem formato próprio: use o DatePicker.', node: <div className="td-field"><Textarea placeholder="Data de nascimento" /></div> },
        },
      ]}
      tips={['Deixe o limite e o erro à vista, junto do campo.', 'Para filtrar dados por várias condições, use Select, Radio ou Checkbox em vez de texto livre.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Textarea'],
      body: jsx('Textarea', [
        line('name="comentario"'),
        str('placeholder', v.placeholder, ''),
        raw('autosize', v.autosize === 'free', 'autosize'),
        raw('autosize', v.autosize === 'limit', 'autosize={{ minRows: 2, maxRows: 5 }}'),
        str('status', v.status, 'default'),
        raw('tips', v.tips, 'tips="Não inclua dados pessoais."'),
        raw('limit', v.limit, 'maxlength={200}'),
        flag('clearable', v.clearable),
        flag('readonly', v.readonly),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<TextareaProps>()([
    { name: 'value', type: 'string | number', default: '—', description: 'Texto (ou defaultValue).' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Texto de exemplo.' },
    { name: 'autosize', type: 'boolean | { minRows?, maxRows? }', default: 'false', description: 'Altura que acompanha o texto.' },
    statusDoc,
    { name: 'tips', type: 'TNode', default: '—', description: 'Mensagem abaixo do campo.' },
    { name: 'maxlength', type: 'number', default: '—', description: 'Máximo de caracteres, com contador.' },
    { name: 'maxcharacter', type: 'number', default: '—', description: 'Máximo contando caractere largo como dois.' },
    { name: 'clearable', type: 'boolean | TextareaClearable', default: 'false', description: 'Botão para apagar.' },
    { name: 'readonly', type: 'boolean', default: 'false', description: 'Mostra sem deixar mudar.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Digitou.' },
  ]),
}

export default doc
