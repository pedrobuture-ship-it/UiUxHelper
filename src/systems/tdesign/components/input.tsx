import { Input, type InputProps } from 'tdesign-react'
import { LockOnIcon, SearchIcon } from 'tdesign-icons-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, icons, sizeControl, sizeDoc, statusControl, statusDoc, type Status } from '../kit'

const TIPS: Record<Status, string> = { default: 'Como aparece no documento.', success: 'Disponível.', warning: 'Parece abreviado.', error: 'Informe o nome completo.' }

function Demo({ values: v }: { values: Values }) {
  return (
    <div className="td-field" style={{ paddingBottom: v.tips ? 24 : 0 }}>
      <Input
        key={String(v.type)}
        type={v.type as InputProps['type']}
        defaultValue={v.type === 'password' ? 'segredo' : ''}
        placeholder={String(v.placeholder)}
        size={v.size as InputProps['size']}
        status={v.status as Status}
        tips={v.tips ? TIPS[v.status as Status] : undefined}
        align={v.align as InputProps['align']}
        label={v.label ? 'Nome:' : undefined}
        prefixIcon={v.prefix ? (v.type === 'password' ? <LockOnIcon /> : <SearchIcon />) : undefined}
        suffix={v.suffix ? '.com.br' : undefined}
        clearable={v.clearable as boolean}
        maxlength={v.limit ? 30 : undefined}
        showLimitNumber={v.limit as boolean}
        borderless={v.borderless as boolean}
        readonly={v.readonly as boolean}
        disabled={v.disabled as boolean}
        inputClass="td-input"
        spellCheck={false}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Tipo', 'text', [['text', 'Texto'], ['password', 'Senha', 'Ganha o botão de revelar.'], ['search', 'Busca']]),
    txt('placeholder', 'Texto de exemplo', 'Digite aqui', { prop: 'placeholder' }),
    sizeControl(),
    statusControl(),
    bool('tips', 'Mensagem abaixo', false, { prop: 'tips' }),
    choice('align', 'Alinhamento', 'left', [['left', 'Esquerda'], ['center', 'Centro'], ['right', 'Direita']]),
    bool('label', 'Rótulo dentro', false, { prop: 'label' }),
    bool('prefix', 'Ícone antes', false, { prop: 'prefixIcon' }),
    bool('suffix', 'Sufixo', false, { prop: 'suffix' }),
    bool('clearable', 'Botão de limpar'),
    bool('limit', 'Limite de 30', false, { prop: 'maxlength' }),
    bool('borderless', 'Sem borda'),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Input recebe <b>um texto curto</b> digitado e permite responder na hora ao que foi escrito.</>}
      sections={[
        {
          title: 'Erro junto do campo',
          good: { caption: 'O campo diz o que falta, logo abaixo.', node: <div className="td-field" style={{ paddingBottom: 24 }}><Input defaultValue="ana@" status="error" tips="Complete o endereço depois do @." /></div> },
          bad: { caption: 'Só a borda vermelha não diz como resolver.', node: <div className="td-field"><Input defaultValue="ana@" status="error" /></div> },
        },
        {
          title: 'Rótulo sempre visível',
          good: { caption: 'O rótulo continua lá depois que a pessoa digita.', node: <div className="td-field"><Input label="CEP:" defaultValue="80000-000" /></div> },
          bad: { caption: 'Só com texto de exemplo, o sentido some ao preencher.', node: <div className="td-field"><Input placeholder="CEP" defaultValue="80000-000" /></div> },
        },
      ]}
      tips={['Texto longo ou com várias linhas vai num Textarea.', 'Regras de senha com vários itens podem aparecer num Popup junto do campo.']}
    />
  ),
  code: (v) => {
    const password = v.type === 'password'
    return example({
      imports: ['Input'],
      extraImports: [icons(!!v.prefix && (password ? 'LockOnIcon' : 'SearchIcon'))],
      body: jsx('Input', [
        str('type', v.type, 'text'),
        line('name="nome"'),
        str('placeholder', v.placeholder, ''),
        str('size', v.size, 'medium'),
        str('status', v.status, 'default'),
        raw('tips', v.tips, `tips="${TIPS[v.status as Status]}"`),
        str('align', v.align, 'left'),
        raw('label', v.label, 'label="Nome:"'),
        raw('prefix', v.prefix, `prefixIcon={<${password ? 'LockOnIcon' : 'SearchIcon'} />}`),
        raw('suffix', v.suffix, 'suffix=".com.br"'),
        flag('clearable', v.clearable),
        raw('limit', v.limit, 'maxlength={30}'),
        raw('limit', v.limit, 'showLimitNumber'),
        flag('borderless', v.borderless),
        flag('readonly', v.readonly),
        flag('disabled', v.disabled),
      ]),
    })
  },
  props: propTable<InputProps>()([
    { name: 'value', type: 'string | number', default: "''", description: 'Texto (ou defaultValue).' },
    { name: 'type', type: "'text' | 'password' | 'search' | 'url' | 'tel' | 'number' | 'submit' | 'hidden'", default: "'text'", description: 'Tipo nativo.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Texto de exemplo.' },
    sizeDoc,
    statusDoc,
    { name: 'tips', type: 'TNode', default: '—', description: 'Mensagem abaixo do campo.' },
    { name: 'align', type: "'left' | 'center' | 'right'", default: "'left'", description: 'Alinhamento do texto.' },
    { name: 'label', type: 'TNode', default: '—', description: 'Rótulo dentro da caixa.' },
    { name: 'prefixIcon', type: 'TElement', default: '—', description: 'Ícone no começo.' },
    { name: 'suffix', type: 'TNode', default: '—', description: 'Conteúdo no fim.' },
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Botão para apagar.' },
    { name: 'maxlength', type: 'number', default: '—', description: 'Máximo de caracteres.' },
    { name: 'maxcharacter', type: 'number', default: '—', description: 'Máximo contando caractere largo como dois.' },
    { name: 'showLimitNumber', type: 'boolean', default: 'false', description: 'Mostra o contador.' },
    { name: 'format', type: 'InputFormatType', default: '—', description: 'Formata o valor quando o campo não tem foco.' },
    { name: 'borderless', type: 'boolean', default: 'false', description: 'Sem borda.' },
    { name: 'readonly', type: 'boolean', default: 'false', description: 'Mostra sem deixar mudar.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Digitou ou limpou.' },
    { name: 'onEnter', type: '(value, context) => void', default: '—', description: 'Apertou Enter.' },
  ]),
}

export default doc
