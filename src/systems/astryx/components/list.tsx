import { useState } from 'react'
import { Icon } from '@astryxdesign/core/Icon'
import { List, ListItem, type ListProps } from '@astryxdesign/core/List'
import { FileText, Image, Music } from 'lucide-react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lucide } from '../kit'

const files = [
  ['Contrato.pdf', '240 KB', FileText],
  ['Fachada.jpg', '1,8 MB', Image],
  ['Vinheta.mp3', '3,1 MB', Music],
] as const

function Demo({ values }: { values: Values }) {
  const [selected, setSelected] = useState('Contrato.pdf')
  return (
    <div className="ax-narrow">
      <List header={String(values.header) || undefined} density={values.density as ListProps['density']} hasDividers={values.hasDividers as boolean} listStyle={values.listStyle as ListProps['listStyle']}>
        {files.map(([name, size, icon]) => (
          <ListItem
            key={name}
            label={name}
            description={values.description ? size : undefined}
            startContent={values.icons ? <Icon icon={icon} /> : undefined}
            onClick={values.clickable ? () => setSelected(name) : undefined}
            isSelected={(values.clickable as boolean) && selected === name}
          />
        ))}
      </List>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('header', 'Título', 'Anexos'),
    choice('density', 'Densidade', 'balanced', [['compact', 'Compacta'], ['balanced', 'Média'], ['spacious', 'Folgada']]),
    choice('listStyle', 'Marcador', 'none', [['none', 'Nenhum'], ['disc', 'Ponto'], ['circle', 'Círculo'], ['decimal', 'Número']]),
    bool('hasDividers', 'Linhas'),
    bool('description', 'Descrição', true),
    bool('icons', 'Ícones', true, { prop: 'startContent' }),
    bool('clickable', 'Itens clicáveis', false, { prop: 'onClick' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>List é uma <b>coleção vertical</b> de itens parecidos, com título, marcadores e divisórias.</>}
      sections={[
        {
          title: 'É uma lista?',
          good: { caption: 'Vários itens do mesmo tipo.', node: <List header="Equipe"><ListItem label="Ana" /><ListItem label="Bruno" /></List> },
          bad: { caption: 'Um item só não é lista.', node: <List header="Equipe"><ListItem label="Ana" /></List> },
        },
      ]}
      tips={['O título (header) dá contexto ao leitor de tela.', 'Não ponha botões dentro de um item clicável.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['List', 'ListItem', ...(v.icons ? ['Icon'] : [])],
      extraImports: [!!v.icons && lucide('FileText')],
      body: jsx(
        'List',
        [str('header', v.header, ''), str('density', v.density, 'balanced'), str('listStyle', v.listStyle, 'none'), flag('hasDividers', v.hasDividers)],
        [
          line(
            `<ListItem label="Contrato.pdf"${v.description ? ' description="240 KB"' : ''}${v.icons ? ' startContent={<Icon icon={FileText} />}' : ''}${v.clickable ? ' onClick={() => {}}' : ''} />`,
            v.clickable ? 'clickable' : v.icons ? 'icons' : 'description',
          ),
          line('<ListItem label="Fachada.jpg" />'),
        ],
      ),
    }),
  props: propTable<ListProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'ListItem.' },
    { name: 'header', type: 'ReactNode', default: '—', description: 'Título da lista.' },
    { name: 'density', type: "'compact' | 'balanced' | 'spacious'", default: "'balanced'", description: 'Altura das linhas.' },
    { name: 'hasDividers', type: 'boolean', default: 'false', description: 'Divisórias.' },
    { name: 'listStyle', type: "'none' | 'disc' | 'decimal' | 'circle'", default: "'none'", description: 'Marcador; decimal vira <ol>.' },
    { name: 'start', type: 'number', default: '1', description: 'Número inicial.' },
    { name: 'edge', type: "'padded' | 'flush' | 'outset' | 'bleed'", default: "'padded'", description: 'Alinhamento com o entorno.' },
  ]),
}

export default doc
