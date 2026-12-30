import { useState } from 'react'
import { SimpleList, SimpleListGroup, SimpleListItem, type SimpleListProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [active, setActive] = useState('pagamentos')
  const item = (name: string) => (
    <SimpleListItem key={name} isActive={active === name} onClick={() => setActive(name)}>
      {name}
    </SimpleListItem>
  )
  return (
    <div className="ptf-field">
      <SimpleList aria-label="Serviços">
        {values.grouped
          ? [
              <SimpleListGroup key="p" title="Produção" id="pf-sl-producao">
                {['pagamentos', 'catalogo'].map(item)}
              </SimpleListGroup>,
              <SimpleListGroup key="t" title="Teste" id="pf-sl-teste">
                {['relatorios'].map(item)}
              </SimpleListGroup>,
            ]
          : ['pagamentos', 'catalogo', 'relatorios'].map(item)}
      </SimpleList>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [bool('grouped', 'Em grupos', false, { prop: 'SimpleListGroup' })],
  Preview: ({ values }) => <Demo key={String(values.grouped)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma coluna de itens clicáveis, <b>sem marcadores</b>, para escolher um de poucos.
        </>
      }
      sections={[
        {
          title: 'Agrupamento',
          good: { caption: 'Grupos com título quando os itens têm categorias.', node: <Demo values={{ grouped: true }} /> },
          bad: {
            caption: 'Frases longas não são itens de lista simples.',
            node: (
              <div className="ptf-field">
                <SimpleList aria-label="Exemplo ruim">
                  <SimpleListItem>Este serviço cuida das cobranças e também dos estornos de toda a plataforma</SimpleListItem>
                  <SimpleListItem>Este outro gera os relatórios agendados durante a madrugada de cada dia</SimpleListItem>
                </SimpleList>
              </div>
            ),
          },
        },
      ]}
      tips={['Marque o item atual com isActive.', 'Combina bem com a visão de mestre e detalhe.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['SimpleList', 'SimpleListItem', ...(v.grouped ? ['SimpleListGroup'] : [])],
      extraImports: [useStateImport],
      setup: [state('active', "'pagamentos'")],
      body: lines(
        '<SimpleList aria-label="Serviços">',
        !!v.grouped && ['  <SimpleListGroup title="Produção">', 'grouped'],
        "  <SimpleListItem isActive={active === 'pagamentos'} onClick={() => setActive('pagamentos')}>pagamentos</SimpleListItem>",
        "  <SimpleListItem isActive={active === 'catalogo'} onClick={() => setActive('catalogo')}>catalogo</SimpleListItem>",
        !!v.grouped && '  </SimpleListGroup>',
        '</SimpleList>',
      ),
    }),
  props: propTable<SimpleListProps>()([
    { name: 'onSelect', type: '(ref, props) => void', default: '—', description: 'Item escolhido.' },
    { name: 'isControlled', type: 'boolean', default: 'true', description: 'O componente marca o item clicado.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome da lista.' },
  ]),
}

export default doc
