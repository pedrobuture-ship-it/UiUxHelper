import { UserOutlined } from '@ant-design/icons'
import { Input, type InputProps } from 'antd'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, range, select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { type FieldVariant, type Size, disabledDoc, example, fieldVariant, icons, sizeControl, sizeDoc, statusControl, statusDoc, variantDoc } from '../kit'

const kinds = {
  Input: 'Uma linha de texto.',
  'Input.Password': 'Senha, com botão para revelar.',
  'Input.Search': 'Busca, com botão que dispara onSearch.',
  'Input.TextArea': 'Texto longo, em várias linhas.',
  'Input.OTP': 'Código de verificação, um caractere por caixa.',
}

const doc: ComponentDoc = {
  controls: [
    select('kind', 'Variação', 'Input', Object.entries(kinds).map(([value, hint]) => [value, value, hint]), { prop: 'componente' }),
    txt('placeholder', 'Texto de exemplo', 'Nome do projeto', { hint: 'Não vale para o OTP.' }),
    bool('prefix', 'Ícone no início', false),
    bool('suffix', 'Texto no fim', false),
    bool('allowClear', 'Botão de limpar'),
    range('maxLength', 'Limite de caracteres', 0, [0, 200, 20], { hint: '0 não limita. Com limite, o contador aparece.' }),
    sizeControl(),
    fieldVariant(),
    statusControl(),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => {
    const base = {
      size: v.size as Size,
      variant: v.variant as FieldVariant,
      status: (v.status || undefined) as InputProps['status'],
      disabled: v.disabled as boolean,
    }
    if (v.kind === 'Input.OTP') return <Input.OTP {...base} length={6} aria-label="Código" />
    const common = {
      ...base,
      placeholder: String(v.placeholder),
      allowClear: v.allowClear as boolean,
      maxLength: Number(v.maxLength) || undefined,
      showCount: Number(v.maxLength) > 0,
      'aria-label': String(v.placeholder) || 'Campo',
    }
    if (v.kind === 'Input.TextArea') return <Input.TextArea {...common} key="area" className="an-field" rows={3} />
    const Element = v.kind === 'Input.Password' ? Input.Password : v.kind === 'Input.Search' ? Input.Search : Input
    return (
      <div className="an-field">
        <Element
          key={String(v.kind)}
          {...common}
          prefix={v.prefix ? <UserOutlined /> : undefined}
          suffix={v.suffix ? '.com.br' : undefined}
        />
      </div>
    )
  },
  Usage: () => (
    <Usage
      intro={<>Campo de texto. As variações cobrem senha, busca, texto longo e código de verificação.</>}
      sections={[
        {
          title: 'Rótulo',
          good: {
            caption: 'O rótulo fica à vista; o exemplo mostra o formato.',
            node: (
              <label className="stack">
                Telefone
                <Input placeholder="(41) 90000-0000" />
              </label>
            ),
          },
          bad: { caption: 'Só o texto de exemplo: some ao digitar.', node: <Input aria-label="Telefone" placeholder="Telefone" /> },
        },
      ]}
      tips={['A largura do campo deve sugerir o tamanho da resposta.', 'Para juntar texto fixo ao campo, use Space.Compact com Space.Addon.']}
    />
  ),
  code: (v) => {
    const kind = String(v.kind)
    const otp = kind === 'Input.OTP'
    const area = kind === 'Input.TextArea'
    const adorn = !otp && !area
    return example({
      imports: ['Input'],
      extraImports: [icons(adorn && !!v.prefix && 'UserOutlined')],
      body: jsx(kind, [
        line(`aria-label="${otp ? 'Código' : 'Nome'}"`),
        otp && { key: 'kind', text: 'length={6}' },
        !otp && str('placeholder', v.placeholder, ''),
        area && { key: 'kind', text: 'rows={3}' },
        adorn && flag('prefix', v.prefix, 'prefix={<UserOutlined />}'),
        adorn && flag('suffix', v.suffix, 'suffix=".com.br"'),
        !otp && flag('allowClear', v.allowClear),
        !otp && num('maxLength', v.maxLength, 0),
        !otp && Number(v.maxLength) > 0 && { key: 'maxLength', text: 'showCount' },
        str('size', v.size, 'medium'),
        str('variant', v.variant, 'outlined'),
        str('status', v.status, ''),
        flag('disabled', v.disabled),
      ]),
    })
  },
  props: propTable<InputProps>()([
    { name: 'value', type: 'string', default: '—', description: 'Texto controlado.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Texto de exemplo.' },
    { name: 'prefix', type: 'ReactNode', default: '—', description: 'Conteúdo antes do texto.' },
    { name: 'suffix', type: 'ReactNode', default: '—', description: 'Conteúdo depois do texto.' },
    { name: 'allowClear', type: 'boolean | { clearIcon }', default: '—', description: 'Botão de limpar.' },
    { name: 'maxLength', type: 'number', default: '—', description: 'Limite de caracteres.' },
    { name: 'showCount', type: 'boolean | objeto', default: 'false', description: 'Contador.' },
    { name: 'onChange', type: '(e) => void', default: '—', description: 'Digitou.' },
    { name: 'onPressEnter', type: '(e) => void', default: '—', description: 'Apertou Enter.' },
    sizeDoc,
    variantDoc,
    statusDoc,
    disabledDoc,
  ]),
}

export default doc
