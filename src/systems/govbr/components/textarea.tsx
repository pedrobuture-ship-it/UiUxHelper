import type { ComponentProps } from 'react'
import { BrTextarea } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, statusControls, statusDocs, statusProps } from '../kit'

type TextareaProps = ComponentProps<typeof BrTextarea>

const toProps = (v: Values): TextareaProps => ({
  label: String(v.label),
  placeholder: String(v.placeholder),
  info: String(v.info) || undefined,
  density: (v.density || undefined) as TextareaProps['density'],
  readOnly: v.readOnly as boolean,
  ...statusProps(v.status, v.feedbackText),
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Descreva o problema'),
    txt('placeholder', 'Texto de exemplo', 'O que aconteceu, onde e quando'),
    txt('info', 'Ajuda', 'Não informe senhas nem dados bancários.'),
    choice('density', 'Densidade', '', [
      ['', 'Média'],
      ['small', 'Baixa'],
      ['large', 'Alta'],
    ]),
    ...statusControls,
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 360, textAlign: 'left' }}>
      <BrTextarea {...toProps(values)} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Área de texto para respostas <b>longas e livres</b>: relatos, justificativas, observações.
        </>
      }
      sections={[
        {
          title: 'Quando usar',
          good: { caption: 'Relato pede várias linhas.', node: <BrTextarea label="Relate o ocorrido" /> },
          bad: { caption: 'Para um nome, use o campo de uma linha.', node: <BrTextarea label="Nome da mãe" /> },
        },
      ]}
      tips={['Se houver limite de caracteres, avise antes e mostre quanto falta.', 'Diga o que a resposta deve conter.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrTextarea'],
      body: jsx('BrTextarea', [
        str('label', v.label),
        !!v.placeholder && str('placeholder', v.placeholder),
        !!v.info && str('info', v.info),
        str('density', v.density, ''),
        str('status', v.status, ''),
        !!v.feedbackText && str('feedbackText', v.feedbackText),
        flag('readOnly', v.readOnly),
      ]),
    }),
  props: propTable<TextareaProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Rótulo do campo.' },
    { name: 'info', type: 'string', default: '—', description: 'Texto de ajuda.' },
    { name: 'density', type: "'small' | 'large'", default: '— (média)', description: 'Espaço interno.' },
    ...statusDocs,
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Mostra sem permitir editar.' },
  ]),
}

export default doc
