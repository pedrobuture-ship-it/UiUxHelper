import Button from '@cloudscape-design/components/button'
import Drawer, { type DrawerProps } from '@cloudscape-design/components/drawer'
import { useState } from 'react'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(true)
  const floating = values.mode === 'floating'
  const content = <>Última mensagem há 3 minutos. Nenhum erro nas últimas 24 horas.</>
  const header = values.header ? <h2>Detalhes da fila</h2> : undefined
  const footer = values.footer ? <Button>Ver registros</Button> : undefined
  const headerActions = values.actions ? <Button iconName="refresh" variant="icon" ariaLabel="Atualizar" /> : undefined
  const common = { header, footer, headerActions, loading: values.loading as boolean, i18nStrings: { loadingText: 'Carregando' } }

  if (!floating) {
    return (
      <div className="cs-field">
        <Drawer {...common}>{content}</Drawer>
      </div>
    )
  }
  return (
    <div className="cs-wide" style={{ position: 'relative', height: 280, overflow: 'hidden' }}>
      <Button onClick={() => setOpen(true)}>Abrir detalhes</Button>
      <Drawer
        {...common}
        position="absolute"
        placement={values.placement as DrawerProps['placement']}
        size={values.placement === 'bottom' ? 180 : 300}
        backdrop={values.backdrop as boolean}
        open={open}
        closeAction={{ ariaLabel: 'Fechar' }}
        onClose={() => setOpen(false)}
      >
        {content}
      </Drawer>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Posição', 'floating', [
      ['static', 'No fluxo', 'Ocupa o próprio lugar na página.'],
      ['floating', 'Flutuante', 'Cobre parte da área, com botão de fechar.'],
    ]),
    choice('placement', 'Borda', 'end', [
      ['start', 'Início', 'À esquerda.'],
      ['end', 'Fim', 'À direita.'],
      ['bottom', 'Embaixo', 'Sobe da base.'],
    ]),
    bool('backdrop', 'Fundo escurecido', false, { hint: 'Só no modo flutuante.' }),
    bool('header', 'Título', true, { prop: 'header' }),
    bool('actions', 'Ação no título', false, { prop: 'headerActions' }),
    bool('footer', 'Rodapé', false, { prop: 'footer' }),
    bool('loading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo key={`${values.mode}-${values.placement}`} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Painel com conteúdo <b>complementar</b>, que ajuda na tarefa sem ser obrigatório para concluí-la.
        </>
      }
      sections={[
        {
          title: 'O que vai dentro',
          good: { caption: 'Contexto curto, fácil de passar os olhos.', node: <Demo values={{ mode: 'static', header: true }} /> },
          bad: {
            caption: 'Informação crítica não pode depender de abrir um painel.',
            node: (
              <Drawer header={<h2>Avisos</h2>}>
                A fila será excluída amanhã.
              </Drawer>
            ),
          },
        },
      ]}
      tips={['Para escolher itens de uma coleção, use Split panel.', 'Não abra um painel a partir de um modal.', 'Guarde se a pessoa o deixou aberto.']}
    />
  ),
  code: (v) => {
    const floating = v.mode === 'floating'
    return example({
      imports: ['Drawer', ...(floating || v.footer || v.actions ? ['Button'] : [])],
      extraImports: [floating && useStateImport],
      setup: [floating && 'const [open, setOpen] = useState(false)'],
      body: [
        floating && '<div style={{ position: \'relative\', height: 320, overflow: \'hidden\' }}>',
        floating && '<Button onClick={() => setOpen(true)}>Abrir detalhes</Button>',
        '<Drawer',
        on('header', v.header, '  header={<h2>Detalhes da fila</h2>}'),
        on('actions', v.actions, '  headerActions={<Button iconName="refresh" variant="icon" ariaLabel="Atualizar" />}'),
        on('footer', v.footer, '  footer={<Button>Ver registros</Button>}'),
        on('loading', v.loading, '  loading'),
        on('mode', floating, '  position="absolute"'),
        on('placement', floating, `  placement="${v.placement}"`),
        on('mode', floating, `  size={${v.placement === 'bottom' ? 180 : 300}}`),
        on('backdrop', floating && v.backdrop, '  backdrop'),
        on('mode', floating, '  open={open}'),
        on('mode', floating, "  closeAction={{ ariaLabel: 'Fechar' }}"),
        on('mode', floating, '  onClose={() => setOpen(false)}'),
        '>',
        '  Última mensagem há 3 minutos.',
        '</Drawer>',
        floating && '</div>',
      ],
    })
  },
  props: propTable<DrawerProps>()([
    { name: 'header', type: 'ReactNode', default: '—', description: 'Título, com um h2.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
    { name: 'position', type: "'static' | 'sticky' | 'absolute' | 'fixed'", default: "'static'", description: 'Modo de posicionamento. Não usar dentro do App layout.' },
    { name: 'placement', type: "'start' | 'end' | 'top' | 'bottom'", default: "'end'", description: 'Borda.' },
    { name: 'open', type: 'boolean', default: '—', description: 'Visível ou não.' },
    { name: 'closeAction', type: '{ ariaLabel; disabled; iconName }', default: '—', description: 'Botão de fechar.' },
    { name: 'onClose', type: '({ detail: { method } }) => void', default: '—', description: 'Pedido de fechar.' },
    { name: 'backdrop', type: 'boolean', default: 'false', description: 'Escurece o resto.' },
    { name: 'size', type: 'number', default: '—', description: 'Largura ou altura em px.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Rodapé fixo.' },
    { name: 'headerActions', type: 'ReactNode', default: '—', description: 'Ações no título.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Carregando.' },
  ]),
}

export default doc
