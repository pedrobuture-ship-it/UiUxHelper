import { useState } from 'react'
import SegmentedControl, { type SegmentedControlProps } from '@cloudscape-design/components/segmented-control'
import { jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const toOptions = (v: Values): SegmentedControlProps.Option[] => [
  { id: 'lista', text: v.iconsOnly ? undefined : 'Lista', iconName: v.icons || v.iconsOnly ? 'list-view' : undefined, iconAlt: 'Lista' },
  { id: 'grade', text: v.iconsOnly ? undefined : 'Grade', iconName: v.icons || v.iconsOnly ? 'grid-view' : undefined, iconAlt: 'Grade' },
  {
    id: 'mapa',
    text: v.iconsOnly ? undefined : 'Mapa',
    iconName: v.icons || v.iconsOnly ? 'globe' : undefined,
    iconAlt: 'Mapa',
    disabled: v.disabled as boolean,
    disabledReason: v.disabled ? 'Os recursos não têm localização.' : undefined,
  },
]

function Demo({ values }: { values: Values }) {
  const [selected, setSelected] = useState('lista')
  return <SegmentedControl selectedId={selected} onChange={({ detail }) => setSelected(detail.selectedId)} label="Formato da exibição" options={toOptions(values)} />
}

const doc: ComponentDoc = {
  controls: [
    bool('icons', 'Ícones', false, { prop: 'options' }),
    bool('iconsOnly', 'Só ícones', false, { prop: 'options' }),
    bool('disabled', 'Mapa indisponível', false, { prop: 'options' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Troca o <b>formato</b> em que o mesmo conteúdo aparece, como lista ou grade. Não filtra nem altera os dados.
        </>
      }
      sections={[
        {
          title: 'Ícones',
          good: { caption: 'Todos os segmentos com ícone, ou nenhum.', node: <Demo values={{ icons: true }} /> },
          bad: { caption: 'Ícone em um só chama atenção à toa.', node: <SegmentedControl selectedId="a" onChange={() => {}} label="Formato" options={[{ id: 'a', text: 'Lista', iconName: 'list-view' }, { id: 'b', text: 'Grade' }]} /> },
        },
      ]}
      tips={['Fique perto e acima do conteúdo que ele muda.', 'Se uma visão não estiver disponível, mantenha o segmento e explique o motivo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['SegmentedControl'],
      extraImports: [useStateImport],
      setup: [line("const [selected, setSelected] = useState('lista')"), line('')],
      body: jsx('SegmentedControl', [
        { text: 'selectedId={selected}' },
        { text: 'onChange={({ detail }) => setSelected(detail.selectedId)}' },
        { text: 'label="Formato da exibição"' },
        { text: 'options={[' },
        { key: v.iconsOnly ? 'iconsOnly' : 'icons', text: `  { id: 'lista'${v.iconsOnly ? '' : ", text: 'Lista'"}${v.icons || v.iconsOnly ? ", iconName: 'list-view', iconAlt: 'Lista'" : ''} },` },
        { key: v.disabled ? 'disabled' : v.iconsOnly ? 'iconsOnly' : 'icons', text: `  { id: 'mapa'${v.iconsOnly ? '' : ", text: 'Mapa'"}${v.icons || v.iconsOnly ? ", iconName: 'globe', iconAlt: 'Mapa'" : ''}${v.disabled ? ", disabled: true, disabledReason: 'Sem localização.'" : ''} },` },
        { text: ']}' },
      ]),
    }),
  props: propTable<SegmentedControlProps>()([
    { name: 'selectedId', type: 'string | null', default: '—', description: 'Segmento ativo.' },
    { name: 'onChange', type: '({ detail: { selectedId } }) => void', default: '—', description: 'Troca de segmento.' },
    { name: 'options', type: 'ReadonlyArray<{ id; text; iconName; disabled; disabledReason }>', default: '—', description: 'Os segmentos.' },
    { name: 'label', type: 'string', default: '—', description: 'Nome do controle para o leitor de tela.' },
  ]),
}

export default doc
