import { useState } from 'react'
import { Button, Dropdown, DropdownItem, DropdownList, Hint, HintBody, HintFooter, HintTitle, MenuToggle, type HintProps } from '@patternfly/react-core'
import { EllipsisVIcon } from '@patternfly/react-icons'
import { propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="ptf-wide">
      <Hint
        actions={
          values.actions ? (
            <Dropdown
              isOpen={open}
              onOpenChange={setOpen}
              onSelect={() => setOpen(false)}
              popperProps={{ position: 'right' }}
              toggle={(ref) => <MenuToggle ref={ref} variant="plain" isExpanded={open} onClick={() => setOpen(!open)} aria-label="Ações da dica" icon={<EllipsisVIcon />} />}
            >
              <DropdownList>
                <DropdownItem>Não mostrar de novo</DropdownItem>
              </DropdownList>
            </Dropdown>
          ) : undefined
        }
      >
        {!!values.title && <HintTitle>{String(values.title)}</HintTitle>}
        <HintBody>{String(values.body)}</HintBody>
        {!!values.footer && (
          <HintFooter>
            <Button variant="link" isInline>
              Ler o guia de acesso
            </Button>
          </HintFooter>
        )}
      </Hint>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Antes de conectar'),
    txt('body', 'Texto', 'Você precisa de uma chave de acesso com permissão de escrita.'),
    bool('actions', 'Menu de ações', true, { prop: 'actions' }),
    bool('footer', 'Rodapé com link', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma nota na própria página sobre um <b>pré-requisito ou passo que não é óbvio</b>.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Frase completa, com pontuação e um link útil.', node: <Demo values={{ body: 'A chave precisa de permissão de escrita.', footer: true }} /> },
          bad: { caption: 'Fragmento solto não ensina nada.', node: <Demo values={{ body: 'chave!' }} /> },
        },
      ]}
      tips={['Para avisar de algo que aconteceu, use Alert.', 'Deixe a pessoa dispensar dicas que se repetem.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Hint', 'HintBody', ...(v.title ? ['HintTitle'] : []), ...(v.footer ? ['HintFooter', 'Button'] : []), ...(v.actions ? ['Dropdown', 'DropdownList', 'DropdownItem', 'MenuToggle'] : [])],
      extraImports: [!!v.actions && useStateImport, icons(!!v.actions && 'EllipsisVIcon')],
      setup: v.actions ? [state('open', 'false')] : [],
      body: lines(
        ['<Hint', 'title'],
        !!v.actions && ['  actions={', 'actions'],
        !!v.actions && '    <Dropdown isOpen={open} onOpenChange={setOpen} toggle={(ref) => <MenuToggle ref={ref} variant="plain" onClick={() => setOpen(!open)} aria-label="Ações da dica" icon={<EllipsisVIcon />} />}>',
        !!v.actions && '      <DropdownList>',
        !!v.actions && '        <DropdownItem>Não mostrar de novo</DropdownItem>',
        !!v.actions && '      </DropdownList>',
        !!v.actions && '    </Dropdown>',
        !!v.actions && '  }',
        '>',
        !!v.title && [`  <HintTitle>{${JSON.stringify(String(v.title))}}</HintTitle>`, 'title'],
        [`  <HintBody>{${JSON.stringify(String(v.body))}}</HintBody>`, 'body'],
        !!v.footer && ['  <HintFooter>', 'footer'],
        !!v.footer && '    <Button variant="link" isInline>Ler o guia de acesso</Button>',
        !!v.footer && '  </HintFooter>',
        '</Hint>',
      ),
    }),
  props: propTable<HintProps>()([
    { name: 'actions', type: 'ReactNode', default: '—', description: 'Menu no canto.' },
    { name: 'hasNoActionsOffset', type: 'boolean', default: 'false', description: 'Sem o ajuste de posição das ações.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'HintTitle, HintBody e HintFooter.' },
  ]),
}

export default doc
