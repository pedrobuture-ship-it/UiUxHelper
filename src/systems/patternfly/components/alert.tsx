import { useState } from 'react'
import { Alert, AlertActionCloseButton, AlertActionLink, AlertGroup, Button, type AlertProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useAppendTo } from '../context'
import { attr, example, lines, state, useStateImport } from '../kit'

const variants = { custom: 'Geral, sem gravidade', info: 'Informação', success: 'Sucesso', warning: 'Atenção', danger: 'Erro' }

function Demo({ values }: { values: Values }) {
  const [closed, setClosed] = useState(false)
  const [toasts, setToasts] = useState<number[]>([])
  const appendTo = useAppendTo()
  const remove = (n: number) => setToasts((t) => t.filter((x) => x !== n))
  const alert = (onClose?: () => void, timeout = false) => (
    <Alert
      variant={values.variant as AlertProps['variant']}
      variantLabel={`${variants[values.variant as keyof typeof variants]}:`}
      title={String(values.title)}
      component="h3"
      isInline={values.presentation !== 'toast' && (values.isInline as boolean)}
      isPlain={values.isPlain as boolean}
      isExpandable={values.isExpandable as boolean}
      toggleAriaLabel="Mostrar detalhes"
      timeout={timeout}
      onTimeout={onClose}
      actionClose={onClose ? <AlertActionCloseButton aria-label="Fechar o aviso" onClose={onClose} /> : undefined}
      actionLinks={values.actions ? <AlertActionLink onClick={() => {}}>Ver registro</AlertActionLink> : undefined}
    >
      {!!values.body && <p>{String(values.body)}</p>}
    </Alert>
  )
  if (values.presentation === 'toast')
    return (
      <>
        <Button onClick={() => setToasts((t) => [Date.now(), ...t])}>Mostrar aviso flutuante</Button>
        <AlertGroup isToast isLiveRegion appendTo={appendTo}>
          {toasts.map((n) => (
            <div key={n}>{alert(() => remove(n), values.timeout as boolean)}</div>
          ))}
        </AlertGroup>
      </>
    )
  return (
    <div className="ptf-wide">
      {closed ? (
        <Button variant="link" onClick={() => setClosed(false)}>
          Mostrar de novo
        </Button>
      ) : (
        alert(values.closable ? () => setClosed(true) : undefined)
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    variant('variant', 'Gravidade', 'success', variants, { prop: 'variant' }),
    choice('presentation', 'Onde aparece', 'inline', [['inline', 'Na página'], ['toast', 'Flutuante']]),
    txt('title', 'Título', 'Implantação concluída', { prop: 'title' }),
    txt('body', 'Texto', 'A versão 2.14.0 está recebendo tráfego.'),
    bool('isInline', 'Com borda, colado ao conteúdo', true, { prop: 'isInline' }),
    bool('isPlain', 'Sem fundo nem borda', false, { prop: 'isPlain' }),
    bool('isExpandable', 'Texto recolhido', false, { prop: 'isExpandable' }),
    bool('closable', 'Botão de fechar', false, { prop: 'actionClose', hint: 'O flutuante sempre tem.' }),
    bool('actions', 'Link de ação', true, { prop: 'actionLinks' }),
    bool('timeout', 'Some sozinho (flutuante)', false, { prop: 'timeout' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.presentation}-${values.variant}`} values={values} />,
  Sample: ({ option }) => <Alert variant={option as AlertProps['variant']} variantLabel="" isInline isPlain title={variants[option as keyof typeof variants]} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Avisa sobre algo que aconteceu ou exige atenção, <b>na própria página</b> ou flutuando no canto.
        </>
      }
      sections={[
        {
          title: 'Gravidade',
          good: { caption: 'A variação corresponde ao que houve.', node: <Demo values={{ variant: 'danger', title: 'A implantação falhou', body: 'A versão anterior continua no ar.', isInline: true }} /> },
          bad: { caption: 'Erro pintado de sucesso engana quem lê só a cor e o ícone.', node: <Demo values={{ variant: 'success', title: 'A implantação falhou', isInline: true }} /> },
        },
      ]}
      tips={[
        'Flutuantes sempre podem ser fechados; os mais novos ficam no topo.',
        'Não use um aviso que some sozinho para algo que a pessoa precisa resolver.',
        'Se a pessoa precisa decidir antes de continuar, use um diálogo.',
      ]}
    />
  ),
  code: (v) => {
    const toast = v.presentation === 'toast'
    const closable = toast || v.closable
    const alert = lines(
      ['<Alert', 'variant'],
      [`  variant="${v.variant}"`, 'variant'],
      [`  variantLabel="${variants[v.variant as keyof typeof variants]}:"`, 'variant'],
      [`  title=${attr(v.title)}`, 'title'],
      !toast && !!v.isInline && ['  isInline', 'isInline'],
      !!v.isPlain && ['  isPlain', 'isPlain'],
      !!v.isExpandable && ['  isExpandable', 'isExpandable'],
      toast && !!v.timeout && ['  timeout', 'timeout'],
      toast && !!v.timeout && '  onTimeout={close}',
      !!closable && ['  actionClose={<AlertActionCloseButton aria-label="Fechar o aviso" onClose={close} />}', 'closable'],
      !!v.actions && ['  actionLinks={<AlertActionLink>Ver registro</AlertActionLink>}', 'actions'],
      '>',
      [`  {${JSON.stringify(String(v.body))}}`, 'body'],
      '</Alert>',
    )
    return example({
      imports: ['Alert', ...(closable ? ['AlertActionCloseButton'] : []), ...(v.actions ? ['AlertActionLink'] : []), ...(toast ? ['AlertGroup'] : [])],
      extraImports: [!!closable && useStateImport],
      setup: closable ? [state('open', 'true'), ...lines('const close = () => setOpen(false)')] : [],
      body: toast
        ? [...lines(['<AlertGroup isToast isLiveRegion>', 'presentation'], '  {open && ('), ...alert.map((l) => ({ ...l, text: `    ${l.text}` })), ...lines('  )}', '</AlertGroup>')]
        : closable
          ? [...lines('<>', '  {open && ('), ...alert.map((l) => ({ ...l, text: `    ${l.text}` })), ...lines('  )}', '</>')]
          : alert,
    })
  },
  props: propTable<AlertProps>()([
    { name: 'title', type: 'ReactNode', default: '—', description: 'Mensagem principal.' },
    { name: 'variant', type: "'success' | 'danger' | 'warning' | 'info' | 'custom'", default: "'custom'", description: 'Gravidade: cor e ícone.' },
    { name: 'isInline', type: 'boolean', default: 'false', description: 'Estilo com borda dentro da página.' },
    { name: 'isPlain', type: 'boolean', default: 'false', description: 'Sem fundo nem borda.' },
    { name: 'isExpandable', type: 'boolean', default: 'false', description: 'Esconde o texto atrás de uma seta.' },
    { name: 'timeout', type: 'boolean | number', default: 'false', description: 'Some depois de um tempo (true = 8 s).' },
    { name: 'actionClose', type: 'ReactNode', default: '—', description: 'AlertActionCloseButton.' },
    { name: 'actionLinks', type: 'ReactNode', default: '—', description: 'AlertActionLink.' },
    { name: 'variantLabel', type: 'string', default: "'<variant> alert:'", description: 'Texto de leitor de tela antes do título.' },
  ]),
}

export default doc
