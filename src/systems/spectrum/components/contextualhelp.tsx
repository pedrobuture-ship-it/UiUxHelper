import { Content, ContextualHelp, type ContextualHelpProps, Footer, Heading, Link, TextField } from '@react-spectrum/s2'
import { jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ v }: { v: Partial<Values> }) {
  return (
    <ContextualHelp
      variant={(v.variant ?? 'help') as ContextualHelpProps['variant']}
      size={(v.size ?? 'XS') as ContextualHelpProps['size']}
      placement={(v.placement ?? 'bottom start') as ContextualHelpProps['placement']}
    >
      <Heading>{String(v.heading ?? 'O que é o código da loja?')}</Heading>
      <Content>{String(v.content ?? 'São os quatro números no alto do seu contrato.')}</Content>
      {v.footer ? (
        <Footer>
          <Link href="#/spectrum/contextualhelp">Onde encontrar</Link>
        </Footer>
      ) : null}
    </ContextualHelp>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Ícone', 'help', [['help', 'Ajuda', 'Explica como fazer.'], ['info', 'Informação', 'Informa sobre um estado.']]),
    txt('heading', 'Título', 'O que é o código da loja?', { prop: false }),
    txt('content', 'Texto', 'São os quatro números no alto do seu contrato.', { prop: false }),
    choice('size', 'Botão', 'XS', [['XS', 'PP'], ['S', 'P']]),
    choice('placement', 'Posição', 'bottom start', [['bottom start', 'Abaixo'], ['top start', 'Acima'], ['end top', 'Ao lado']]),
    bool('footer', 'Com link', true, { prop: false }),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          ContextualHelp é um botão de ícone que abre uma <b>explicação maior</b> sobre um campo, uma seção ou uma tela.
        </>
      }
      sections={[
        {
          title: 'Ajuda não esconde o essencial',
          good: { caption: 'O que é preciso fica no texto de ajuda; o resto, no botão.', node: <TextField label="Código da loja" description="4 números." contextualHelp={<Demo v={{}} />} /> },
          bad: { caption: 'O formato obrigatório escondido atrás de um ícone.', node: <TextField label="Código da loja" contextualHelp={<Demo v={{ content: 'São obrigatórios 4 números.' }} />} /> },
        },
      ]}
      tips={['Serve para dizer por que algo está desativado e como liberar.', 'Para nomear um ícone, use Tooltip.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Content', 'ContextualHelp', ...(v.footer ? ['Footer'] : []), 'Heading', ...(v.footer ? ['Link'] : [])],
      body: jsx('ContextualHelp', [str('variant', v.variant, 'help'), str('size', v.size, 'XS'), str('placement', v.placement, 'bottom start')], [
        ...jsx('Heading', [], [text('heading', v.heading)]),
        ...jsx('Content', [], [text('content', v.content)]),
        ...(v.footer ? [line('<Footer><Link href="/ajuda">Onde encontrar</Link></Footer>', 'footer')] : []),
      ]),
    }),
  props: propTable<ContextualHelpProps>()([
    { name: 'variant', type: "'help' | 'info'", default: "'help'", description: 'Ícone e sentido.' },
    { name: 'size', type: "'XS' | 'S'", default: "'XS'", description: 'Tamanho do botão.' },
    { name: 'placement', type: 'Placement', default: "'bottom start'", description: 'Onde abre.' },
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Aberto (controlado).' },
    { name: 'onOpenChange', type: '(isOpen: boolean) => void', default: '—', description: 'Chamado ao abrir ou fechar.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Heading, Content e Footer.' },
  ]),
}

export default doc
