import { Provider, SideNav, SideNavHeader, SideNavItem, SideNavItemContent, SideNavItemLink, type SideNavProps, SideNavSection, Text } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import File from '@react-spectrum/s2/icons/File'
import Home from '@react-spectrum/s2/icons/Home'
import UserGroup from '@react-spectrum/s2/icons/UserGroup'
import { useState } from 'react'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

type Props = SideNavProps<object>

const link = (href: string, label: string, Icon?: typeof Home, children?: React.ReactNode) => (
  <SideNavItem id={href} href={href} textValue={label}>
    <SideNavItemContent>
      <SideNavItemLink>
        {Icon && <Icon />}
        <Text>{label}</Text>
      </SideNavItemLink>
    </SideNavItemContent>
    {children}
  </SideNavItem>
)

function Demo({ icons, sections, isDisabled }: { icons?: boolean; sections?: boolean; isDisabled?: boolean }) {
  const [route, setRoute] = useState('/inicio')
  const team = (
    <>
      {link('/equipe', 'Equipe', icons ? UserGroup : undefined, <>{link('/equipe/convites', 'Convites')}</>)}
    </>
  )
  return (
    <Provider router={{ navigate: setRoute }}>
      <SideNav aria-label="Seções" selectedRoute={route} defaultExpandedKeys={['/equipe']} disabledKeys={isDisabled ? ['/arquivos'] : []} styles={style({ width: 220, height: 260 })}>
        {link('/inicio', 'Início', icons ? Home : undefined)}
        {link('/arquivos', 'Arquivos', icons ? File : undefined)}
        {sections ? (
          <SideNavSection>
            <SideNavHeader>Pessoas</SideNavHeader>
            {team}
          </SideNavSection>
        ) : (
          team
        )}
      </SideNav>
    </Provider>
  )
}

const item = (href: string, label: string, icon: string | false, key = 'icons', children: ReturnType<typeof jsx> = []) =>
  jsx(
    'SideNavItem',
    [line(`id="${href}"`), line(`href="${href}"`), line(`textValue="${label}"`)],
    [...jsx('SideNavItemContent', [], jsx('SideNavItemLink', [], [...(icon ? [line(`<${icon} />`, key)] : []), line(`<Text>${label}</Text>`)])), ...children],
  )

const doc: ComponentDoc = {
  controls: [
    bool('icons', 'Ícones', true, { prop: false, hint: 'No mesmo nível, ou todos têm ou nenhum.' }),
    bool('sections', 'Com seção', false, { prop: false }),
    bool('isDisabled', 'Um item desativado', false, { prop: 'disabledKeys' }),
  ],
  Preview: ({ values }: { values: Values }) => <Demo icons={values.icons as boolean} sections={values.sections as boolean} isDisabled={values.isDisabled as boolean} />,
  Usage: () => (
    <Usage
      intro={
        <>
          SideNav é a <b>navegação lateral</b> de um site ou aplicativo, com níveis que abrem e fecham.
        </>
      }
      sections={[
        {
          title: 'Nomes',
          good: {
            caption: 'Uma a três palavras que dizem o destino.',
            node: (
              <SideNav aria-label="Seções" styles={style({ width: 200, height: 100 })}>
                {link('/a', 'Pedidos')}
                {link('/b', 'Notas fiscais')}
              </SideNav>
            ),
          },
          bad: {
            caption: 'Frases longas quebram e ninguém as percorre.',
            node: (
              <SideNav aria-label="Seções" styles={style({ width: 200, height: 160 })}>
                {link('/a', 'Aqui você acompanha os seus pedidos')}
                {link('/b', 'Todas as notas fiscais que já emitimos')}
              </SideNav>
            ),
          },
        },
      ]}
      tips={['Dê largura folgada, para não parecer uma pilha de botões.', 'Evite muitos níveis.', 'Passe selectedRoute para marcar onde a pessoa está.']}
    />
  ),
  code: (v) => {
    const team = item('/equipe', 'Equipe', !!v.icons && 'UserGroup', 'icons', item('/equipe/convites', 'Convites', false))
    return example({
      imports: ['Provider', 'SideNav', ...(v.sections ? ['SideNavHeader'] : []), 'SideNavItem', 'SideNavItemContent', 'SideNavItemLink', ...(v.sections ? ['SideNavSection'] : []), 'Text'],
      icons: v.icons ? ['Home', 'File', 'UserGroup'] : [],
      extraImports: [useStateImport],
      setup: [line("const [route, setRoute] = useState('/inicio')"), line('// Ligue navigate ao roteador do seu aplicativo.')],
      body: jsx(
        'Provider',
        [line('router={{ navigate: setRoute }}')],
        jsx(
          'SideNav',
          [
            line('aria-label="Seções"'),
            line('selectedRoute={route}'),
            line("defaultExpandedKeys={['/equipe']}"),
            v.isDisabled ? { key: 'isDisabled', text: "disabledKeys={['/arquivos']}" } : false,
            line('styles={style({ width: 220, height: 260 })}'),
          ],
          [
            ...item('/inicio', 'Início', !!v.icons && 'Home'),
            ...item('/arquivos', 'Arquivos', !!v.icons && 'File'),
            ...(v.sections
              ? [line('<SideNavSection>', 'sections'), line('  <SideNavHeader>Pessoas</SideNavHeader>', 'sections'), ...team.map((l) => ({ ...l, text: `  ${l.text}` })), line('</SideNavSection>', 'sections')]
              : team),
          ],
        ),
      ),
    })
  },
  props: propTable<Props>()([
    { name: 'selectedRoute', type: 'string', default: '—', description: 'Endereço da página atual.' },
    { name: 'expandedKeys', type: 'Iterable<Key>', default: '—', description: 'Níveis abertos (controlado).' },
    { name: 'defaultExpandedKeys', type: 'Iterable<Key>', default: '—', description: 'Níveis abertos no começo.' },
    { name: 'onExpandedChange', type: '(keys) => void', default: '—', description: 'Chamado ao abrir ou fechar.' },
    { name: 'disabledKeys', type: 'Iterable<Key>', default: '—', description: 'Itens desativados.' },
    { name: 'items', type: 'Iterable<T>', default: '—', description: 'Itens a partir de dados.' },
  ]),
}

export default doc
