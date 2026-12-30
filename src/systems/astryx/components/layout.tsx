import { Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutPanel, type LayoutProps } from '@astryxdesign/core/Layout'
import { flag, jsx, line, num, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    bool('header', 'Cabeçalho', true),
    bool('footer', 'Rodapé', true),
    bool('start', 'Painel à esquerda', true),
    bool('end', 'Painel à direita'),
    bool('dividers', 'Linhas divisórias', true, { prop: 'defaultHasDividers' }),
    choice('padding', 'Espaço', '3', [['1', '1'], ['3', '3'], ['5', '5']]),
  ],
  Preview: ({ values }) => (
    <div className="ax-box">
      <div style={{ height: 260 }}>
        <Layout
          height="fill"
          padding={Number(values.padding) as 3}
          defaultHasDividers={values.dividers as boolean}
          header={values.header ? <LayoutHeader>Relatório</LayoutHeader> : undefined}
          footer={values.footer ? <LayoutFooter>Atualizado hoje</LayoutFooter> : undefined}
          start={values.start ? <LayoutPanel width={120} hasDivider={values.dividers as boolean} label="Filtros">Filtros</LayoutPanel> : undefined}
          end={values.end ? <LayoutPanel width={120} hasDivider={values.dividers as boolean} label="Detalhes">Detalhes</LayoutPanel> : undefined}
          content={
            <LayoutContent>
              <div className="ax-demo" style={{ height: 240 }}>
                Conteúdo (rola sozinho)
              </div>
            </LayoutContent>
          }
        />
      </div>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Layout divide um espaço em <b>cinco regiões</b>: cabeçalho, rodapé, conteúdo e painéis nas duas pontas.</>}
      sections={[
        {
          title: 'Regiões com nome',
          good: { caption: 'Uma tela com filtros ao lado e ações embaixo.', node: <div>cabeçalho · painel · conteúdo · rodapé</div> },
          bad: { caption: 'Para só empilhar itens, HStack ou VStack.', node: <div>Layout para dois botões lado a lado</div> },
        },
      ]}
      tips={['Passe false ou undefined para esconder uma região.', 'A moldura do app inteiro é o AppShell.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Layout', 'LayoutContent', ...(v.footer ? ['LayoutFooter'] : []), ...(v.header ? ['LayoutHeader'] : []), ...(v.start || v.end ? ['LayoutPanel'] : [])],
      body: jsx('Layout', [
        num('padding', v.padding),
        flag('dividers', v.dividers, 'defaultHasDividers'),
        flag('header', v.header, 'header={<LayoutHeader>Relatório</LayoutHeader>}'),
        flag('start', v.start, 'start={<LayoutPanel width={120} label="Filtros">Filtros</LayoutPanel>}'),
        line('content={<LayoutContent>Conteúdo</LayoutContent>}'),
        flag('end', v.end, 'end={<LayoutPanel width={120} label="Detalhes">Detalhes</LayoutPanel>}'),
        flag('footer', v.footer, 'footer={<LayoutFooter>Atualizado hoje</LayoutFooter>}'),
      ]),
    }),
  props: propTable<LayoutProps>()([
    { name: 'header', type: 'ReactNode', default: '—', description: 'Em geral LayoutHeader.' },
    { name: 'content', type: 'ReactNode', default: '—', description: 'Em geral LayoutContent.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Em geral LayoutFooter.' },
    { name: 'start', type: 'ReactNode', default: '—', description: 'Painel no começo (LayoutPanel).' },
    { name: 'end', type: 'ReactNode', default: '—', description: 'Painel no fim.' },
    { name: 'height', type: "'fill' | 'auto'", default: "'fill'", description: 'Altura.' },
    { name: 'padding', type: '0 | 0.5 | … | 10', default: '—', description: 'Espaço nas bordas.' },
    { name: 'contentWidth', type: 'number | string', default: '—', description: 'Largura máxima do conteúdo.' },
    { name: 'defaultHasDividers', type: 'boolean', default: '—', description: 'Linhas no cabeçalho e rodapé.' },
  ]),
}

export default doc
