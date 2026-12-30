import { HelperText, HelperTextItem, type HelperTextItemProps } from '@patternfly/react-core'
import { CheckIcon, InfoCircleIcon } from '@patternfly/react-icons'
import { jsx, propTable, raw, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const readAs: Record<string, string> = { indeterminate: 'pendente', success: 'atendido', warning: 'alerta', error: 'erro' }

const toProps = (v: Values): HelperTextItemProps => ({
  variant: v.variant as HelperTextItemProps['variant'],
  icon: v.icon ? <InfoCircleIcon /> : undefined,
  screenReaderText: readAs[String(v.variant)],
})

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Estado', 'default', [
      ['default', 'Normal', 'Explica o que preencher.'],
      ['indeterminate', 'Pendente', 'Requisito ainda não verificado.'],
      ['success', 'Sucesso'],
      ['warning', 'Alerta'],
      ['error', 'Erro'],
    ]),
    txt('text', 'Texto', 'Use de 3 a 30 caracteres.', { prop: 'children' }),
    bool('icon', 'Ícone próprio', false, { prop: 'icon', hint: 'Alerta, erro, sucesso e pendente já têm ícone.' }),
  ],
  Preview: ({ values }) => (
    <HelperText>
      <HelperTextItem {...toProps(values)}>{String(values.text)}</HelperTextItem>
    </HelperText>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Helper text é uma frase <b>sempre visível abaixo do campo</b>, com o que é preciso para preenchê-lo, ou o
          resultado da validação.
        </>
      }
      sections={[
        {
          title: 'O que dizer',
          good: {
            caption: 'Requisitos que mudam de estado enquanto se digita.',
            node: (
              <HelperText component="ul">
                <HelperTextItem component="li" variant="success" screenReaderText="atendido" icon={<CheckIcon />}>Pelo menos 8 caracteres</HelperTextItem>
                <HelperTextItem component="li" variant="indeterminate" screenReaderText="pendente">Um número</HelperTextItem>
              </HelperText>
            ),
          },
          bad: { caption: 'Explicar o que é o campo cabe num Popover no rótulo.', node: <HelperText><HelperTextItem>Este campo se refere ao identificador usado internamente pela plataforma para…</HelperTextItem></HelperText> },
        },
      ]}
      tips={['De preferência, uma linha só.', 'Exemplo de formato vai no placeholder; informação crítica, no helper text.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['HelperText', 'HelperTextItem'],
      extraImports: [icons(!!v.icon && 'InfoCircleIcon')],
      body: [
        { text: '<HelperText>' },
        ...jsx('HelperTextItem', [str('variant', v.variant, 'default'), raw('icon', v.icon, 'icon={<InfoCircleIcon />}'), str('screenReaderText', readAs[String(v.variant)] ?? '', '')], [text('text', v.text)]).map((l) => ({ ...l, text: `  ${l.text}` })),
        { text: '</HelperText>' },
      ],
    }),
  props: propTable<HelperTextItemProps>()([
    { name: 'variant', type: "'default' | 'indeterminate' | 'warning' | 'success' | 'error'", default: "'default'", description: 'Estado.' },
    { name: 'icon', type: 'ReactNode', default: 'conforme o estado', description: 'Ícone antes do texto.' },
    { name: 'component', type: "'div' | 'li'", default: "'div'", description: "Use 'li' com HelperText component='ul'." },
    { name: 'screenReaderText', type: 'string', default: "'{estado} status;'", description: 'Estado lido por leitores de tela; troque para português.' },
  ]),
}

export default doc
