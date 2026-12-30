import { useRef } from 'react'
import { Button } from 'baseui/button'
import { Toast, ToasterContainer, toaster, type ToasterProps, type ToastProps } from 'baseui/toast'
import { line, propTable } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, from } from '../kit'

function Demo({ values }: { values: Values }) {
  const kind = values.kind as 'info' | 'positive' | 'warning' | 'negative'
  const count = useRef(0)
  return (
    <>
      {/* sem portal, o aviso fica dentro da janela */}
      <ToasterContainer usePortal={false} placement={values.placement as ToasterProps['placement']} autoHideDuration={values.autoHide ? 4000 : 0} />
      <Toast key={`${kind}-${values.closeable}`} kind={kind} closeable={values.closeable as boolean}>
        {String(values.message)}
      </Toast>
      <div>
        <Button size="compact" kind="secondary" onClick={() => toaster[kind](String(values.message), { key: ++count.current, closeable: values.closeable as boolean })}>
          Mostrar na posição escolhida
        </Button>
      </div>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('message', 'Texto', 'Endereço salvo', { prop: 'children' }),
    choice('kind', 'Tipo', 'positive', [['info', 'Informação'], ['positive', 'Certo'], ['warning', 'Atenção'], ['negative', 'Erro']]),
    select('placement', 'Posição', 'bottom', ['topLeft', 'top', 'topRight', 'bottomRight', 'bottom', 'bottomLeft']),
    bool('autoHide', 'Some sozinho', true, { prop: 'autoHideDuration' }),
    bool('closeable', 'Botão de fechar', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Aviso breve que aparece sobre a tela para confirmar que algo aconteceu." tips={['Uma frase.', 'Não ponha uma ação importante em algo que some.', 'Coloque um único ToasterContainer no topo do aplicativo.', 'Para um aviso com ação, use Snackbar.']} />,
  code: (v) =>
    example({
      from: 'toast',
      imports: ['toaster', 'ToasterContainer'],
      extraImports: [from('button', 'Button')],
      body: [
        line('<>'),
        line('  <ToasterContainer'),
        { key: 'placement', text: `    placement="${v.placement}"` },
        ...(v.autoHide ? [{ key: 'autoHide', text: '    autoHideDuration={4000}' }] : []),
        line('  />'),
        line('  <Button'),
        line('    onClick={() =>'),
        { key: 'kind', text: `      toaster.${v.kind}(` },
        { key: 'message', text: `        ${JSON.stringify(v.message)},` },
        { key: 'closeable', text: `        { closeable: ${v.closeable} },` },
        line('      )'),
        line('    }'),
        line('  >'),
        line('    Salvar'),
        line('  </Button>'),
        line('</>'),
      ],
    }),
  props: propTable<ToastProps>()([
    { name: 'children', type: 'nó', default: 'obrigatório', description: 'Mensagem.' },
    { name: 'kind', type: 'KIND', default: "'info'", description: 'Significado.' },
    { name: 'autoHideDuration', type: 'number', default: '0', description: 'Some depois de tantos ms.' },
    { name: 'closeable', type: 'boolean', default: 'true', description: 'Botão de fechar.' },
    { name: 'onClose', type: '() => void', default: '—', description: 'Ao fechar.' },
  ]),
}
export default doc
