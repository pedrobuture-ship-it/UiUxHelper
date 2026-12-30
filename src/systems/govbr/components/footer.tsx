import { BrFooter, type BrFooterProps } from '@govbr-ds/react-components'
import { jsx, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const links = ['Serviços', 'Órgão', 'Ajuda'].map((category) => ({
  category,
  size: 4 as const,
  items: [{ label: `${category}: item um`, link: '#' }, { label: `${category}: item dois`, link: '#' }],
}))
const social = [{ icon: 'rss', link: '#', name: 'Notícias' }, { icon: 'envelope', link: '#', name: 'E-mail' }]

const toProps = (v: Values): BrFooterProps => ({
  links: v.links ? links : undefined,
  socialNetworks: v.social ? social : undefined,
  userLicenseText: String(v.license) || undefined,
  inverted: v.inverted as boolean,
})

const doc: ComponentDoc = {
  controls: [
    bool('links', 'Mapa de links', true),
    bool('social', 'Redes sociais', true, { prop: 'socialNetworks' }),
    bool('inverted', 'Versão invertida', false),
    txt('license', 'Texto de licença', 'Conteúdo de exemplo, sem vínculo com órgão algum.', { prop: 'userLicenseText' }),
  ],
  Preview: ({ values }) => (
    <NoNavigation className="gv-box">
      <BrFooter {...toProps(values)} />
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          O rodapé encerra a página com o <b>mapa do site</b>, canais de contato e a licença do conteúdo.
        </>
      }
      sections={[
        {
          title: 'Organização',
          good: { caption: 'Links agrupados por assunto.', node: <p>Serviços · Órgão · Ajuda</p> },
          bad: { caption: 'Quarenta links soltos ninguém percorre.', node: <p>Link, link, link, link, link, link, link, link…</p> },
        },
      ]}
      tips={['Repita no rodapé os canais de ajuda.', 'Diga sob qual licença o conteúdo pode ser reusado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrFooter'],
      body: jsx('BrFooter', [
        !!v.links && { key: 'links', text: "links={[{ category: 'Serviços', items: [{ label: 'Agendar', link: '/agendar' }] }]}" },
        !!v.social && { key: 'social', text: "socialNetworks={[{ icon: 'rss', link: '/noticias', name: 'Notícias' }]}" },
        !!v.license && str('license', v.license, undefined, 'userLicenseText'),
        !!v.inverted && { key: 'inverted', text: 'inverted' },
      ]),
    }),
  props: propTable<BrFooterProps>()([
    { name: 'links', type: '{ category, items: { label, link }[] }[]', default: '—', description: 'Colunas de links.' },
    { name: 'urlLogo', type: 'string', default: '—', description: 'Imagem da marca do órgão.' },
    { name: 'socialNetworks', type: '{ icon, link, name }[]', default: '—', description: 'Ícones de redes.' },
    { name: 'userLicenseText', type: 'ReactNode', default: '—', description: 'Licença do conteúdo.' },
    { name: 'footerImages', type: '{ url, link, name }[]', default: '—', description: 'Selos e marcas parceiras.' },
    { name: 'inverted', type: 'boolean', default: 'false', description: 'Versão alternativa de cores.' },
  ]),
}

export default doc
