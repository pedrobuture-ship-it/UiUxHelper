import { BrMenu, type BrMenuProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const data: BrMenuProps['data'] = [
  { label: 'Início', icon: 'fas fa-home', link: '#', active: true },
  {
    label: 'Serviços',
    icon: 'fas fa-clipboard-list',
    submenu: [{ label: 'Agendar atendimento', link: '#' }, { label: 'Acompanhar pedido', link: '#' }],
  },
  { label: 'Perguntas frequentes', icon: 'fas fa-question-circle', link: '#' },
  { label: 'Contato', icon: 'fas fa-envelope', link: '#' },
]

const doc: ComponentDoc = {
  controls: [
    txt('systemName', 'Nome do sistema', 'Portal de Serviços'),
    choice('density', 'Densidade', 'normal', [
      ['small', 'P'],
      ['normal', 'M'],
      ['large', 'G'],
    ]),
    bool('closable', 'Botão de fechar', false),
    bool('shadow', 'Sombra', true),
  ],
  // O menu aplica classes por fora do React na montagem; a chave remonta quando o painel muda.
  Preview: ({ values }) => (
    <NoNavigation className="gv-box" style={{ height: 320, maxWidth: 420 }}>
      <BrMenu
        key={`${values.density}-${values.closable}-${values.shadow}`}
        data={data}
        systemName={String(values.systemName)}
        density={values.density as BrMenuProps['density']}
        closable={values.closable as boolean}
        shadow={values.shadow as boolean}
        startActive
        sm={12}
        md={12}
        lg={12}
        xl={12}
      />
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          O menu lateral reúne a <b>navegação do sistema</b>. Pode abrir por um botão, empurrar o conteúdo ou ser contextual.
        </>
      }
      sections={[
        {
          title: 'Rótulos',
          good: {
            caption: 'Palavras do cidadão, poucos itens.',
            node: (
              <div className="stack">
                <span>Agendar atendimento</span>
                <span>Acompanhar pedido</span>
                <span>Ajuda</span>
              </div>
            ),
          },
          bad: {
            caption: 'Nomes de setores internos.',
            node: (
              <div className="stack">
                <span>CGAT / Protocolo</span>
                <span>Módulo 2.1</span>
                <span>DIVATEN</span>
              </div>
            ),
          },
        },
      ]}
      tips={['No máximo dois níveis de submenu.', 'Marque o item da página atual com active.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrMenu'],
      setup: [{ text: 'const data = [' }, { text: "  { label: 'Início', icon: 'fas fa-home', link: '/', active: true }," }, { text: "  { label: 'Contato', icon: 'fas fa-envelope', link: '/contato' }," }, { text: ']' }, { text: '' }],
      body: jsx('BrMenu', [{ text: 'data={data}' }, str('systemName', v.systemName), str('density', v.density, 'normal'), flag('closable', v.closable), flag('shadow', v.shadow)]),
    }),
  props: propTable<BrMenuProps>()([
    { name: 'data', type: '{ label, link?, icon?, submenu?, active? }[]', default: '—', description: 'Itens do menu.' },
    { name: 'type', type: "'normal' | 'push' | 'contextual'", default: "'normal'", description: 'Sobre a página, empurrando-a, ou aberto por um botão próprio.' },
    { name: 'systemName', type: 'string', default: '—', description: 'Título do menu.' },
    { name: 'density', type: "'small' | 'normal' | 'large'", default: "'normal'", description: 'Espaço entre itens.' },
    { name: 'startActive', type: 'boolean', default: 'false', description: 'Começa aberto.' },
    { name: 'closable', type: 'boolean', default: 'false', description: 'Botão para fechar.' },
    { name: 'shadow', type: 'boolean', default: 'false', description: 'Sombra na borda.' },
    { name: 'showFooter', type: 'boolean', default: 'false', description: 'Rodapé com logos e redes.' },
  ]),
}

export default doc
