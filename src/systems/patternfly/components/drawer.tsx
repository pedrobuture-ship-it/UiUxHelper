import { useState } from 'react'
import { Button, Drawer, DrawerActions, DrawerCloseButton, DrawerContent, DrawerContentBody, DrawerHead, DrawerPanelBody, DrawerPanelContent, type DrawerProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines, state, useStateImport } from '../kit'

function Demo({ values, height = 260 }: { values: Values; height?: number }) {
  const [open, setOpen] = useState(true)
  const bottom = values.position === 'bottom'
  return (
    <div className="ptf-full" style={{ height }}>
      <Drawer key={String(values.position)} isExpanded={open} isInline={values.isInline as boolean} position={values.position as DrawerProps['position']} isPill={values.isPill as boolean}>
        <DrawerContent
          panelContent={
            <DrawerPanelContent isResizable={values.isResizable as boolean} resizeAriaLabel="Redimensionar o painel" defaultSize={bottom ? '130px' : '220px'} minSize={bottom ? '90px' : '160px'}>
              <DrawerHead>
                <b>pagamentos</b>
                <DrawerActions>
                  <DrawerCloseButton aria-label="Fechar detalhes" onClick={() => setOpen(false)} />
                </DrawerActions>
              </DrawerHead>
              <DrawerPanelBody>Três réplicas, sem falhas.</DrawerPanelBody>
            </DrawerPanelContent>
          }
        >
          <DrawerContentBody hasPadding>
            <Button variant="secondary" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? 'Esconder detalhes' : 'Mostrar detalhes'}
            </Button>
          </DrawerContentBody>
        </DrawerContent>
      </Drawer>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('position', 'Lado', 'end', [['start', 'Começo'], ['end', 'Fim'], ['bottom', 'Embaixo']], { prop: 'position' }),
    bool('isInline', 'Empurra o conteúdo', true, { prop: 'isInline', hint: 'Desligado, o painel passa por cima.' }),
    bool('isResizable', 'Redimensionável', false, { prop: 'isResizable' }),
    bool('isPill', 'Cantos arredondados', false, { prop: 'isPill' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.position}-${values.isResizable}`} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um <b>painel que desliza</b> da lateral ou de baixo, muito usado para ver os detalhes do item escolhido sem sair da lista.
        </>
      }
      sections={[
        {
          title: 'Ou diálogo?',
          good: { caption: 'Detalhe que se consulta junto com a lista.', node: <Demo values={{ position: 'bottom', isInline: true }} height={220} /> },
          bad: { caption: 'Confirmar uma exclusão precisa interromper: isso é um diálogo.', node: <Button variant="danger">Excluir (no painel lateral)</Button> },
        },
      ]}
      tips={['Se o conteúdo precisa de mais espaço, deixe redimensionar.', 'Sempre com um botão de fechar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Drawer', 'DrawerContent', 'DrawerContentBody', 'DrawerPanelContent', 'DrawerHead', 'DrawerActions', 'DrawerCloseButton', 'DrawerPanelBody', 'Button'],
      extraImports: [useStateImport],
      setup: [
        state('open', 'false'),
        ...lines(
          'const panel = (',
          v.isResizable ? ['  <DrawerPanelContent isResizable resizeAriaLabel="Redimensionar o painel">', 'isResizable'] : '  <DrawerPanelContent>',
          '    <DrawerHead>',
          '      pagamentos',
          '      <DrawerActions>',
          '        <DrawerCloseButton aria-label="Fechar detalhes" onClick={() => setOpen(false)} />',
          '      </DrawerActions>',
          '    </DrawerHead>',
          '    <DrawerPanelBody>Três réplicas, sem falhas.</DrawerPanelBody>',
          '  </DrawerPanelContent>',
          ')',
        ),
      ],
      body: lines(
        ['<Drawer', 'position'],
        '  isExpanded={open}',
        [`  position="${v.position}"`, 'position'],
        !!v.isInline && ['  isInline', 'isInline'],
        !!v.isPill && ['  isPill', 'isPill'],
        '>',
        '  <DrawerContent panelContent={panel}>',
        '    <DrawerContentBody hasPadding>',
        '      <Button variant="secondary" aria-expanded={open} onClick={() => setOpen(!open)}>Detalhes</Button>',
        '    </DrawerContentBody>',
        '  </DrawerContent>',
        '</Drawer>',
      ),
    }),
  props: propTable<DrawerProps>()([
    { name: 'isExpanded', type: 'boolean', default: 'false', description: 'Painel aberto.' },
    { name: 'position', type: "'start' | 'end' | 'bottom'", default: "'end'", description: 'Lado.' },
    { name: 'isInline', type: 'boolean', default: 'false', description: 'Empurra o conteúdo em vez de cobrir.' },
    { name: 'isStatic', type: 'boolean', default: 'false', description: 'Sempre visível.' },
    { name: 'isPill', type: 'boolean', default: 'false', description: 'Painel com cantos arredondados.' },
    { name: 'onExpand', type: '(event) => void', default: '—', description: 'Fim da animação de abertura.' },
  ]),
}

export default doc
