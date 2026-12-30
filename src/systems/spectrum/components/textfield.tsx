import { TextField, type TextFieldProps } from '@react-spectrum/s2'
import { jsx, propTable, raw, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, labelKey } from '../kit'

const toProps = (v: Values): TextFieldProps => ({
  ...fieldProps(v),
  type: v.type as string,
  placeholder: String(v.placeholder) || undefined,
  prefix: v.prefix ? String(v.prefix) : undefined,
})

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('E-mail', 'Usamos só para enviar o comprovante.'),
    choice('type', 'Tipo', 'email', [['text', 'Texto'], ['email', 'E-mail'], ['password', 'Senha'], ['url', 'Endereço']], { hint: 'Muda o teclado no celular e a validação do navegador.' }),
    txt('placeholder', 'Texto de exemplo', '', { hint: 'A orientação é não usar: ele some quando se digita.' }),
    txt('prefix', 'Prefixo', ''),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <TextField key={labelKey(values)} {...toProps(values)} UNSAFE_style={{ width: '100%' }} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          TextField recebe um <b>texto curto</b>, de uma linha. Para texto longo use <b>TextArea</b>; para números, <b>NumberField</b>.
        </>
      }
      sections={[
        {
          title: 'Rótulo e ajuda',
          good: { caption: 'Rótulo sempre visível e o formato no texto de ajuda.', node: <TextField label="CEP" description="8 números, como 01310-100." /> },
          bad: { caption: 'A instrução no exemplo some assim que se digita.', node: <TextField aria-label="CEP" placeholder="Digite o CEP com 8 números" /> },
        },
        {
          title: 'Erro',
          good: { caption: 'Diz como resolver, numa frase com ponto.', node: <TextField label="E-mail" defaultValue="ana@" isInvalid errorMessage="Complete o endereço depois do @." /> },
          bad: { caption: 'Só diz que está errado.', node: <TextField label="E-mail" defaultValue="ana@" isInvalid errorMessage="Inválido!" /> },
        },
      ]}
      tips={[
        'Marque só a minoria: os obrigatórios ou os opcionais, o que for menos frequente. Asterisco nunca significa opcional.',
        'A mensagem de erro substitui o texto de ajuda: leve para ela o que ainda for essencial.',
        'Use prefix para algo que não se digita, como um símbolo de moeda.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['TextField'],
      body: jsx('TextField', [...fieldLines(v), str('type', v.type, 'text'), str('placeholder', v.placeholder, ''), raw('prefix', v.prefix, `prefix={${JSON.stringify(v.prefix)}}`)]),
    }),
  props: propTable<TextFieldProps>()([
    ...fieldDocs,
    { name: 'value', type: 'string', default: '—', description: 'Valor, quando controlado.' },
    { name: 'defaultValue', type: 'string', default: '—', description: 'Valor inicial.' },
    { name: 'onChange', type: '(value: string) => void', default: '—', description: 'Chamado a cada mudança.' },
    { name: 'type', type: 'string', default: "'text'", description: 'Tipo do campo HTML.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Texto quando vazio.' },
    { name: 'prefix', type: 'ReactNode', default: '—', description: 'Elemento fixo antes do texto.' },
    { name: 'contextualHelp', type: 'ReactNode', default: '—', description: 'Um ContextualHelp ao lado do rótulo.' },
  ]),
}

export default doc
