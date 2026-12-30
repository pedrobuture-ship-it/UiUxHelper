import { Button } from '@astryxdesign/core/Button'
import { useToast } from '@astryxdesign/core/Toast'
import { jsx, line, propTable } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const showToast = useToast()
  return (
    <Button
      label="Mostrar aviso"
      variant="primary"
      onClick={() =>
        showToast({
          body: String(values.body),
          type: values.type as 'info' | 'error',
          autoHideDuration: Number(values.autoHideDuration) * 1000,
          isAutoHide: values.type === 'error' ? false : (values.isAutoHide as boolean),
          uniqueID: values.unique ? 'exemplo' : undefined,
          endContent: values.undo ? <Button label="Desfazer" size="sm" variant="ghost" /> : undefined,
        })
      }
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('body', 'Mensagem', 'Alterações salvas'),
    choice('type', 'Tipo', 'info', [['info', 'Informação'], ['error', 'Erro', 'Fica até fechar.']]),
    bool('isAutoHide', 'Some sozinho', true),
    range('autoHideDuration', 'Segundos na tela', 5, [2, 15, 1]),
    bool('undo', 'Ação desfazer', false, { prop: 'endContent' }),
    bool('unique', 'Sem repetir', false, { prop: 'uniqueID' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Toast é um <b>aviso breve que não interrompe</b>: confirma que algo aconteceu.</>}
      sections={[
        {
          title: 'O que cabe',
          good: { caption: 'Poucas palavras: o que aconteceu.', node: <div>✓ Mensagem enviada</div> },
          bad: { caption: 'Erro de formulário vai junto do campo, não num toast que some.', node: <div>✕ O campo CEP está inválido, o número não foi…</div> },
        },
      ]}
      tips={['Com "Desfazer", deixe na tela (isAutoHide false) se a ação tiver que ficar disponível.', 'uniqueID evita pilhas do mesmo aviso.', 'Problema que bloqueia a pessoa é Banner.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'useToast'],
      setup: ['const showToast = useToast()', ''],
      body: jsx('Button', [
        line('label="Mostrar aviso"'),
        line(
          `onClick={() => showToast({ body: '${String(v.body).replaceAll("'", "\\'")}'${v.type === 'error' ? ", type: 'error'" : ''}${v.type !== 'error' && !v.isAutoHide ? ', isAutoHide: false' : ''}${Number(v.autoHideDuration) !== 5 ? `, autoHideDuration: ${Number(v.autoHideDuration) * 1000}` : ''}${v.unique ? ", uniqueID: 'salvo'" : ''}${v.undo ? ', endContent: <Button label="Desfazer" size="sm" />' : ''} })}`,
          'body',
        ),
      ]),
    }),
  props: propTable<{ body: unknown; type: unknown; isAutoHide: unknown; autoHideDuration: unknown; endContent: unknown; uniqueID: unknown; onHide: unknown }>()([
    { name: 'body', type: 'ReactNode', default: '—', description: 'A mensagem (opção de useToast).' },
    { name: 'type', type: "'info' | 'error'", default: "'info'", description: 'Cor e permanência.' },
    { name: 'isAutoHide', type: 'boolean', default: 'conforme o tipo', description: 'Se some sozinho.' },
    { name: 'autoHideDuration', type: 'number (ms)', default: '—', description: 'Tempo na tela.' },
    { name: 'endContent', type: 'ReactNode', default: '—', description: 'Ação curta.' },
    { name: 'uniqueID', type: 'string', default: '—', description: 'Evita repetidos.' },
    { name: 'onHide', type: '(motivo) => void', default: '—', description: 'Quando sai.' },
  ]),
}

export default doc
