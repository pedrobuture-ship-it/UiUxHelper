import { useState } from 'react'
import { Button, Compass, CompassContent, CompassHeader, Panel, PanelMain, PanelMainBody, type CompassProps } from '@patternfly/react-core'
import { CogIcon, HistoryIcon, PlusIcon } from '@patternfly/react-icons'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Block } from '../demo'
import { example, icons, lines } from '../kit'

const Box = ({ children, pill }: { children: string; pill?: boolean }) => (
  <Panel variant="raised" isPill={pill}>
    <PanelMain>
      <PanelMainBody>{children}</PanelMainBody>
    </PanelMain>
  </Panel>
)

function Demo({ values }: { values: Values }) {
  const [count, setCount] = useState(1)
  return (
    <div className="ptf-full ptf-compass" style={{ height: 400 }}>
      <Compass
        header={values.header ? <CompassHeader logo={<b>Aurora</b>} nav={<Box>Projetos</Box>} profile={<Box>Marina</Box>} /> : undefined}
        isHeaderExpanded
        sidebarStart={
          values.start ? (
            <Panel variant="raised" isPill>
              <PanelMain>
                <Button variant="plain" aria-label="Nova conversa" icon={<PlusIcon />} onClick={() => setCount(count + 1)} />
                <Button variant="plain" aria-label="Histórico" icon={<HistoryIcon />} />
              </PanelMain>
            </Panel>
          ) : undefined
        }
        isSidebarStartExpanded
        sidebarEnd={
          values.end ? (
            <Panel variant="raised" isPill>
              <PanelMain>
                <Button variant="plain" aria-label="Ajustes" icon={<CogIcon />} />
              </PanelMain>
            </Panel>
          ) : undefined
        }
        isSidebarEndExpanded
        main={
          <CompassContent>
            <Box>{`Área principal: ${count} ${count === 1 ? 'resposta' : 'respostas'}.`}</Box>
          </CompassContent>
        }
        footer={values.footer ? <Box pill>Escreva sua pergunta…</Box> : undefined}
        isFooterExpanded
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('header', 'Topo', true, { prop: 'header' }),
    bool('start', 'Barra no começo', true, { prop: 'sidebarStart' }),
    bool('end', 'Barra no fim', true, { prop: 'sidebarEnd' }),
    bool('footer', 'Rodapé de entrada', true, { prop: 'footer' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma moldura para experiências <b>conduzidas por IA</b>: topo, barras laterais, área principal e rodapé para a caixa de mensagem.
        </>
      }
      sections={[
        {
          title: 'Quando usar',
          good: {
            caption: 'A conversa é o centro: a resposta ocupa o meio e a entrada fica sempre à mão, embaixo.',
            node: (
              <div className="ptf-full" style={{ display: 'grid', gap: 8 }}>
                <Block style={{ minHeight: 90 }}>Respostas</Block>
                <Block>Caixa de mensagem</Block>
              </div>
            ),
          },
          bad: {
            caption: 'Um aplicativo comum de cadastros usa Page com navegação, não o Compass.',
            node: (
              <div className="ptf-full" style={{ display: 'grid', gap: 8 }}>
                <Block>Nome do cliente</Block>
                <Block>Endereço</Block>
                <Block>Salvar cadastro</Block>
              </div>
            ),
          },
        },
      ]}
      tips={['Também serve a painéis montados dinamicamente.', 'As regiões podem ser usadas juntas ou separadas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Compass', 'CompassContent', 'Panel', ...(v.header ? ['CompassHeader'] : []), ...(v.start || v.end ? ['Button'] : [])],
      extraImports: [icons(!!v.start && 'PlusIcon', !!v.end && 'CogIcon')],
      body: lines(
        ['<Compass', 'header'],
        !!v.header && ['  header={<CompassHeader logo={<b>Aurora</b>} nav={<Panel>Projetos</Panel>} profile={<Panel>Marina</Panel>} />}', 'header'],
        !!v.header && '  isHeaderExpanded',
        !!v.start && ['  sidebarStart={<Panel><Button variant="plain" aria-label="Nova conversa" icon={<PlusIcon />} /></Panel>}', 'start'],
        !!v.start && '  isSidebarStartExpanded',
        !!v.end && ['  sidebarEnd={<Panel><Button variant="plain" aria-label="Ajustes" icon={<CogIcon />} /></Panel>}', 'end'],
        !!v.end && '  isSidebarEndExpanded',
        '  main={',
        '    <CompassContent>',
        '      <Panel>Área principal</Panel>',
        '    </CompassContent>',
        '  }',
        !!v.footer && ['  footer={<Panel>Caixa de mensagem</Panel>}', 'footer'],
        !!v.footer && '  isFooterExpanded',
        '/>',
      ),
    }),
  props: propTable<CompassProps>()([
    { name: 'header', type: 'ReactNode', default: '—', description: 'Topo (CompassHeader).' },
    { name: 'sidebarStart', type: 'ReactNode', default: '—', description: 'Barra do começo.' },
    { name: 'main', type: 'ReactNode', default: '—', description: 'Área principal (CompassContent).' },
    { name: 'sidebarEnd', type: 'ReactNode', default: '—', description: 'Barra do fim.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Rodapé, para a caixa de mensagem.' },
    { name: 'isHeaderExpanded', type: 'boolean', default: 'false', description: 'Mostra o topo.' },
    { name: 'isSidebarStartExpanded', type: 'boolean', default: 'false', description: 'Mostra a barra do começo.' },
    { name: 'isFooterExpanded', type: 'boolean', default: 'false', description: 'Mostra o rodapé.' },
    { name: 'dock', type: 'ReactNode', default: '—', description: 'Navegação ancorada.' },
  ]),
}

export default doc
