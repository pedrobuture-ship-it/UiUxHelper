import { BrAvatar, BrHeader, type BrHeaderProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const links = [{ label: 'Transparência', href: '#' }, { label: 'Fale conosco', href: '#' }]
const features = [{ label: 'Ajuda', icon: 'question-circle' }, { label: 'Contraste', icon: 'adjust' }]

const toProps = (v: Values): BrHeaderProps => ({
  title: String(v.title),
  subTitle: String(v.subTitle),
  signature: String(v.signature) || undefined,
  density: v.density as BrHeaderProps['density'],
  compact: v.compact as boolean,
  quickAccessLinks: v.links ? links : undefined,
  features: v.features ? features : undefined,
  showSearchBar: v.search as boolean,
  showLoginButton: v.login as boolean,
  loggedIn: v.loggedIn as boolean,
  avatar: <BrAvatar type="letter" src="M" title="Maria Exemplo" />,
  showMenuButton: v.menu as boolean,
})

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Nome do serviço', 'Portal de Serviços'),
    txt('subTitle', 'Complemento', 'Agendamentos e solicitações'),
    txt('signature', 'Assinatura', 'Órgão de Exemplo'),
    choice('density', 'Densidade', 'medium', [
      ['small', 'P'],
      ['medium', 'M'],
      ['large', 'G'],
    ]),
    bool('menu', 'Botão de menu', true, { prop: 'showMenuButton' }),
    bool('links', 'Acesso rápido', true, { prop: 'quickAccessLinks' }),
    bool('features', 'Funcionalidades', true),
    bool('search', 'Busca', true, { prop: 'showSearchBar' }),
    bool('login', 'Botão Entrar', true, { prop: 'showLoginButton' }),
    bool('loggedIn', 'Pessoa conectada'),
    bool('compact', 'Compacto', false, { hint: 'Versão baixa, para quando a página é rolada.' }),
  ],
  Preview: ({ values }) => (
    <NoNavigation className="gv-box" style={{ minHeight: 230 }}>
      <BrHeader {...toProps(values)} />
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          O cabeçalho diz <b>onde a pessoa está</b>: órgão, serviço, busca e entrada. É o mesmo em todas as páginas.
        </>
      }
      sections={[
        {
          title: 'Identificação',
          good: {
            caption: 'Nome do serviço em destaque, órgão como assinatura.',
            node: (
              <NoNavigation className="gv-box">
                <BrHeader title="Agendamentos" subTitle="" signature="Órgão de Exemplo" compact />
              </NoNavigation>
            ),
          },
          bad: {
            caption: 'Sigla interna não diz nada a quem chega.',
            node: (
              <NoNavigation className="gv-box">
                <BrHeader title="SGAWEB v2" subTitle="" compact />
              </NoNavigation>
            ),
          },
        },
      ]}
      tips={['Só o título é obrigatório: ligue o resto conforme o serviço precisar.', 'O leiaute muda conforme a largura da tela do navegador, não a da janela.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrHeader'],
      body: jsx('BrHeader', [
        str('title', v.title),
        str('subTitle', v.subTitle),
        !!v.signature && str('signature', v.signature),
        str('density', v.density, 'medium'),
        !!v.menu && { key: 'menu', text: 'showMenuButton' },
        !!v.links && { key: 'links', text: "quickAccessLinks={[{ label: 'Fale conosco', href: '/contato' }]}" },
        !!v.features && { key: 'features', text: "features={[{ label: 'Ajuda', icon: 'question-circle' }]}" },
        !!v.search && { key: 'search', text: 'showSearchBar' },
        !!v.login && { key: 'login', text: 'showLoginButton' },
        flag('loggedIn', v.loggedIn),
        flag('compact', v.compact),
      ]),
    }),
  props: propTable<BrHeaderProps>()([
    { name: 'title', type: 'ReactNode', default: '—', description: 'Nome do serviço.' },
    { name: 'subTitle', type: 'ReactNode', default: '—', description: 'Complemento do nome.' },
    { name: 'signature', type: 'string', default: '—', description: 'Assinatura do órgão.' },
    { name: 'urlLogo', type: 'string', default: '—', description: 'Imagem da marca do órgão.' },
    { name: 'quickAccessLinks', type: '{ label, href }[]', default: '—', description: 'Links de acesso rápido.' },
    { name: 'features', type: '{ label, icon }[]', default: '—', description: 'Atalhos com ícone.' },
    { name: 'showSearchBar', type: 'boolean', default: 'false', description: 'Campo de busca.' },
    { name: 'showLoginButton', type: 'boolean', default: 'false', description: 'Botão de entrada.' },
    { name: 'loggedIn', type: 'boolean', default: 'false', description: 'Mostra o avatar no lugar do botão.' },
    { name: 'compact', type: 'boolean', default: 'false', description: 'Versão reduzida.' },
    { name: 'sticky', type: 'boolean', default: 'false', description: 'Fica no topo ao rolar.' },
  ]),
}

export default doc
