import { Button, Tooltip, type TooltipProps } from '@patternfly/react-core'
import { CopyIcon } from '@patternfly/react-icons'
import { propTable } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { attr, example, icons, lines } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <Tooltip
      content={String(values.content)}
      position={(values.position ?? 'top') as TooltipProps['position']}
      entryDelay={Number(values.entryDelay ?? 300)}
      isContentLeftAligned={values.left as boolean}
    >
      <Button variant="secondary" isAriaDisabled={values.disabled as boolean} icon={<CopyIcon />}>
        Copiar chave
      </Button>
    </Tooltip>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('content', 'Texto', 'Copia a chave de acesso', { prop: 'content' }),
    choice('position', 'Posição', 'top', [['top', 'Acima'], ['bottom', 'Abaixo'], ['left', 'Esquerda'], ['right', 'Direita']], { prop: 'position' }),
    range('entryDelay', 'Espera para abrir (ms)', 300, [0, 1000, 100], { prop: 'entryDelay' }),
    bool('left', 'Texto à esquerda', false, { prop: 'isContentLeftAligned' }),
    bool('disabled', 'Botão indisponível', false, { prop: 'isAriaDisabled', hint: 'Com isAriaDisabled ele continua focável e mostra a dica.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma <b>dica curta</b> que aparece ao passar o mouse ou focar, para explicar o que a tela não diz.
        </>
      }
      sections={[
        {
          title: 'O que dizer',
          good: { caption: 'Acrescenta: o que o botão faz ou por que está indisponível.', node: <Demo values={{ content: 'Sem permissão para ver a chave', disabled: true }} /> },
          bad: { caption: 'Repetir o rótulo não ajuda.', node: <Demo values={{ content: 'Copiar chave' }} /> },
        },
      ]}
      tips={['Passe o mouse nos exemplos.', 'Nada de botões ou links dentro: use Popover.', 'Não guarde informação essencial só numa dica.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Tooltip', 'Button'],
      extraImports: [icons('CopyIcon')],
      body: lines(
        ['<Tooltip', 'content'],
        [`  content=${attr(v.content)}`, 'content'],
        [`  position="${v.position}"`, 'position'],
        v.entryDelay !== 300 && [`  entryDelay={${v.entryDelay}}`, 'entryDelay'],
        !!v.left && ['  isContentLeftAligned', 'left'],
        '>',
        [`  <Button variant="secondary"${v.disabled ? ' isAriaDisabled' : ''} icon={<CopyIcon />}>Copiar chave</Button>`, 'disabled'],
        '</Tooltip>',
      ),
    }),
  props: propTable<TooltipProps>()([
    { name: 'content', type: 'ReactNode', default: '—', description: 'Texto da dica (obrigatório).' },
    { name: 'position', type: "'top' | 'bottom' | 'left' | 'right' | 'auto' …", default: "'top'", description: 'Lado preferido.' },
    { name: 'entryDelay', type: 'number', default: '300', description: 'Espera para abrir, em ms.' },
    { name: 'exitDelay', type: 'number', default: '300', description: 'Espera para fechar.' },
    { name: 'trigger', type: 'string', default: "'mouseenter focus'", description: 'Eventos que abrem.' },
    { name: 'aria', type: "'describedby' | 'labelledby' | 'none'", default: "'describedby'", description: 'Como a dica se liga ao elemento.' },
    { name: 'isContentLeftAligned', type: 'boolean', default: 'false', description: 'Alinha o texto à esquerda.' },
    { name: 'triggerRef', type: 'RefObject', default: '—', description: 'Elemento alvo quando não é filho.' },
  ]),
}

export default doc
