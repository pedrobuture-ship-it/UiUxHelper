import { Alert, Button, type AlertProps } from 'tdesign-react'
import { useState } from 'react'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const LONG = 'A cópia de segurança não roda há 3 dias.\nConfira o espaço em disco.\nDepois, tente de novo nas configurações.'

function Demo({ values: v }: { values: Values }) {
  const [open, setOpen] = useState(true)
  if (!open) {
    return (
      <Button variant="outline" theme="default" onClick={() => setOpen(true)}>
        Mostrar de novo
      </Button>
    )
  }
  return (
    <div className="td-wide">
      <Alert
        theme={v.theme as AlertProps['theme']}
        title={v.title ? 'Atenção ao prazo' : undefined}
        message={v.long ? LONG.split('\n') : String(v.message)}
        maxLine={v.long && v.collapse ? 1 : 0}
        closeBtn={v.close as boolean}
        onClosed={() => setOpen(false)}
        operation={v.operation ? <span>Ver detalhes</span> : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('theme', 'Tipo', 'info', [['info', 'Informação'], ['success', 'Sucesso'], ['warning', 'Alerta'], ['error', 'Erro']], { prop: 'theme' }),
    txt('message', 'Mensagem', 'As faturas vencem no dia 10.', { prop: 'message' }),
    bool('title', 'Título', false, { prop: 'title' }),
    bool('long', 'Várias linhas', false, { prop: false }),
    bool('collapse', 'Recolher após 1 linha', false, { prop: 'maxLine' }),
    bool('operation', 'Ação', false, { prop: 'operation' }),
    bool('close', 'Pode fechar', false, { prop: 'closeBtn' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.close}-${values.collapse}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Alert <b>destaca uma informação importante</b> e fica na página até ser resolvida ou fechada.</>}
      sections={[
        {
          title: 'Diga o que houve',
          good: { caption: 'A frase diz o problema e o que fazer.', node: <Alert theme="warning" message="O cartão vence este mês. Atualize o pagamento." /> },
          bad: { caption: '"Algo errado" não orienta ninguém.', node: <Alert theme="warning" message="Há um problema." /> },
        },
      ]}
      tips={['Ele costuma ficar no topo do site, no topo do bloco afetado ou dentro de um diálogo.', 'Vários avisos ao mesmo tempo: a diretriz sugere revezá-los num carrossel.', 'Para um retorno passageiro, use Message.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Alert'],
      body: jsx('Alert', [
        str('theme', v.theme, 'info'),
        raw('title', v.title, 'title="Atenção ao prazo"'),
        v.long ? line("message={['A cópia não roda há 3 dias.', 'Confira o espaço em disco.']}", 'long') : str('message', v.message),
        raw('collapse', v.long && v.collapse, 'maxLine={1}'),
        raw('operation', v.operation, 'operation={<span>Ver detalhes</span>}'),
        raw('close', v.close, 'closeBtn'),
      ]),
    }),
  props: propTable<AlertProps>()([
    { name: 'theme', type: "'success' | 'info' | 'warning' | 'error'", default: "'info'", description: 'Tipo, com cor e ícone.' },
    { name: 'title', type: 'TNode', default: '—', description: 'Título.' },
    { name: 'message', type: 'TNode', default: '—', description: 'Texto; uma lista vira várias linhas.' },
    { name: 'maxLine', type: 'number', default: '0', description: 'Linhas antes de recolher.' },
    { name: 'operation', type: 'TElement', default: '—', description: 'Ação junto do texto.' },
    { name: 'closeBtn', type: 'TNode', default: 'false', description: 'Botão de fechar.' },
    { name: 'icon', type: 'TElement', default: '—', description: 'Ícone próprio.' },
    { name: 'onClose', type: '(context) => void', default: '—', description: 'Pediu para fechar.' },
    { name: 'onClosed', type: '(context) => void', default: '—', description: 'Terminou de fechar.' },
  ]),
}

export default doc
