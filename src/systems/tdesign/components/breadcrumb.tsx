import { Breadcrumb, type BreadcrumbItemProps, type BreadcrumbProps } from 'tdesign-react'
import { HomeIcon } from 'tdesign-icons-react'
import { jsx, line, num, propTable, raw } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, icons } from '../kit'

const { BreadcrumbItem } = Breadcrumb
const path = ['Início', 'Projetos', 'Site institucional', 'Relatórios', 'Acessos de março']

const items = (v: Values): BreadcrumbItemProps[] =>
  path.slice(0, Number(v.levels)).map((content, i, all) => ({
    content,
    ...(i < all.length - 1 && { href: '#' }),
    ...(v.icon && i === 0 && { icon: <HomeIcon /> }),
    ...(v.disabled && i === 1 && { disabled: true }),
  }))

const doc: ComponentDoc = {
  controls: [
    range('levels', 'Níveis', 4, [2, 5, 1], { prop: 'options' }),
    choice('separator', 'Separador', 'default', [['default', 'Seta'], ['/', '/'], ['·', '·']]),
    range('max', 'Máximo visível', 0, [0, 5, 1], { prop: 'maxItems', hint: '0 mostra todos; acima disso o meio vira reticências.' }),
    range('width', 'Largura máxima do item (px)', 200, [60, 240, 20], { prop: 'maxItemWidth', hint: 'Texto maior é cortado e aparece inteiro na dica.' }),
    bool('icon', 'Ícone no primeiro', false, { prop: 'icon' }),
    bool('disabled', 'Segundo nível sem link', false, { prop: 'disabled' }),
  ],
  Preview: ({ values: v }) => (
    <NoNavigation className="td-wide">
      <Breadcrumb
        key={`${v.width}`}
        separator={v.separator === 'default' ? undefined : String(v.separator)}
        maxItems={Number(v.max) || undefined}
        itemsBeforeCollapse={1}
        itemsAfterCollapse={1}
        maxItemWidth={String(v.width)}
      >
        {items(v).map((item) => (
          <BreadcrumbItem key={String(item.content)} {...item}>
            {item.content}
          </BreadcrumbItem>
        ))}
      </Breadcrumb>
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={<>Breadcrumb mostra <b>onde se está</b> numa hierarquia de mais de dois níveis e deixa voltar.</>}
      sections={[
        {
          title: 'Coadjuvante',
          good: { caption: 'Discreto, acima do título da página.', node: <NoNavigation><Breadcrumb><BreadcrumbItem href="#">Projetos</BreadcrumbItem><BreadcrumbItem>Relatórios</BreadcrumbItem></Breadcrumb></NoNavigation> },
          bad: { caption: 'Grande e chamativo, disputa com o conteúdo.', node: <p style={{ fontSize: 22, fontWeight: 700 }}>Projetos › Relatórios</p> },
        },
      ]}
      tips={['Nome comprido pode ser cortado, com o texto inteiro na dica.', 'Com um ou dois níveis, um botão de voltar costuma bastar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Breadcrumb'],
      extraImports: [icons(!!v.icon && 'HomeIcon')],
      setup: [line('const { BreadcrumbItem } = Breadcrumb')],
      body: jsx(
        'Breadcrumb',
        [
          raw('separator', v.separator !== 'default', `separator="${v.separator}"`),
          num('max', v.max, 0, 'maxItems'),
          !!v.max && line('itemsBeforeCollapse={1}', 'max'),
          !!v.max && line('itemsAfterCollapse={1}', 'max'),
          num('width', v.width, 200, 'maxItemWidth'),
        ].map((a) => (a && a.text.startsWith('maxItemWidth') ? { ...a, text: `maxItemWidth="${v.width}"` } : a)),
        items(v).map((item, i, all) =>
          line(
            `<BreadcrumbItem${item.href ? ' href="/…"' : ''}${item.icon ? ' icon={<HomeIcon />}' : ''}${item.disabled ? ' disabled' : ''}>${String(item.content)}</BreadcrumbItem>`,
            item.disabled ? 'disabled' : item.icon ? 'icon' : i === all.length - 1 ? 'levels' : undefined,
          ),
        ),
      ),
    }),
  props: propTable<BreadcrumbProps & BreadcrumbItemProps>()([
    { name: 'separator', type: 'TNode', default: '—', description: 'O que fica entre os níveis.' },
    { name: 'maxItems', type: 'number', default: '—', description: 'Acima disso, o meio é recolhido.' },
    { name: 'itemsBeforeCollapse', type: 'number', default: '—', description: 'Quantos ficam antes das reticências.' },
    { name: 'itemsAfterCollapse', type: 'number', default: '—', description: 'Quantos ficam depois.' },
    { name: 'maxItemWidth', type: 'string', default: '—', description: 'Largura máxima de cada item.' },
    { name: 'options', type: 'BreadcrumbItemProps[]', default: '—', description: 'Itens em dados, no lugar dos filhos.' },
    { name: 'href', type: 'string', default: "''", description: 'BreadcrumbItem: destino.' },
    { name: 'icon', type: 'TElement', default: '—', description: 'BreadcrumbItem: ícone.' },
    { name: 'disabled', type: 'boolean', default: '—', description: 'BreadcrumbItem: sem link.' },
  ]),
}

export default doc
