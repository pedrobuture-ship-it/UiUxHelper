import { BrButton, BrInput, type BrInputProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, statusControls, statusDocs, statusProps } from '../kit'

const toProps = (v: Values): BrInputProps => ({
  label: String(v.label),
  placeholder: String(v.placeholder),
  type: v.kind === 'cep' ? 'text' : String(v.kind),
  mask: v.kind === 'cep' ? '99999-999' : undefined,
  density: v.density === 'medium' ? undefined : (v.density as BrInputProps['density']),
  icon: v.icon ? 'search' : undefined,
  highlight: v.highlight as boolean,
  inline: v.inline as boolean,
  disabled: v.disabled as boolean,
  ...statusProps(v.status, v.feedbackText),
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Nome completo'),
    txt('placeholder', 'Texto de exemplo', 'Como está no documento', { prop: 'placeholder' }),
    choice('kind', 'Tipo', 'text', [
      ['text', 'Texto'],
      ['email', 'E-mail'],
      ['number', 'Número'],
      ['cep', 'CEP', 'Com máscara: a pessoa digita só os números.'],
    ], { prop: 'type' }),
    choice('density', 'Densidade', 'medium', [
      ['small', 'Baixa', 'Campo mais alto, para telas de toque.'],
      ['medium', 'Média'],
      ['large', 'Alta', 'Compacto, para telas densas.'],
    ]),
    ...statusControls,
    bool('icon', 'Ícone'),
    bool('highlight', 'Destaque'),
    bool('inline', 'Rótulo ao lado', false, { prop: 'inline' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: values.inline ? 420 : 320, textAlign: 'left' }}>
      <BrInput key={String(values.kind)} {...toProps(values)} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Campo de texto, uma linha. O <b>rótulo fica sempre visível</b>: o texto de exemplo some quando a pessoa começa a digitar.
        </>
      }
      sections={[
        {
          title: 'Rótulo',
          good: { caption: 'Rótulo fora do campo.', node: <BrInput label="E-mail para contato" placeholder="nome@exemplo.com" /> },
          bad: { caption: 'Sem rótulo, a pergunta desaparece ao digitar.', node: <BrInput placeholder="E-mail para contato" aria-label="E-mail para contato" /> },
        },
        {
          title: 'Erro',
          good: { caption: 'Diz o que está errado e como corrigir.', node: <BrInput label="CEP" defaultValue="7000" status="danger" feedbackText="O CEP tem 8 números. Faltam 4." /> },
          bad: { caption: '"Inválido" não ajuda a resolver.', node: <BrInput label="CEP" defaultValue="7000" status="danger" feedbackText="Campo inválido." /> },
        },
      ]}
      tips={['Peça só o que o serviço precisa, e não repita o que o governo já sabe.', 'A largura do campo sugere o tamanho da resposta.', 'Botão dentro do campo (prop button) serve para limpar ou pesquisar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrInput'],
      body: jsx('BrInput', [
        str('label', v.label),
        !!v.placeholder && str('placeholder', v.placeholder),
        str('kind', v.kind === 'cep' ? 'text' : v.kind, 'text', 'type'),
        v.kind === 'cep' && { key: 'kind', text: 'mask="99999-999"' },
        str('density', v.density, 'medium'),
        str('status', v.status, ''),
        !!v.feedbackText && str('feedbackText', v.feedbackText),
        !!v.icon && { key: 'icon', text: 'icon="search"' },
        flag('highlight', v.highlight),
        flag('inline', v.inline),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<BrInputProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo do campo.' },
    { name: 'density', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Altura do campo: small é o mais alto.' },
    { name: 'icon', type: 'string', default: '—', description: 'Ícone dentro do campo.' },
    { name: 'button', type: 'ReactNode', default: '—', description: 'Botão dentro do campo.' },
    { name: 'mask', type: 'string', default: '—', description: 'Máscara; 9 representa um número.' },
    { name: 'numeric', type: 'boolean | BrInputNumericConfig', default: 'false', description: 'Formatação de número, com separadores.' },
    ...statusDocs,
    { name: 'highlight', type: 'boolean', default: 'false', description: 'Fundo destacado.' },
    { name: 'inline', type: 'boolean', default: 'false', description: 'Rótulo ao lado do campo.' },
  ]),
}

export default doc
