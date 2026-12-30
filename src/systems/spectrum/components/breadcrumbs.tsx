import { Breadcrumb, Breadcrumbs, type BreadcrumbsProps } from '@react-spectrum/s2'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

type Props = BreadcrumbsProps<object>

const path = ['Início', 'Documentos', 'Contratos', '2026', 'Fornecedores', 'Gráfica']

function Demo({ depth, size, isDisabled }: { depth: number; size?: Props['size']; isDisabled?: boolean }) {
  const [cut, setCut] = useState(depth)
  return (
    <Breadcrumbs aria-label="Caminho" size={size} isDisabled={isDisabled} onAction={(key) => setCut(path.indexOf(String(key)) + 1)}>
      {path.slice(0, cut).map((name) => (
        <Breadcrumb key={name} id={name}>
          {name}
        </Breadcrumb>
      ))}
    </Breadcrumbs>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('depth', 'Níveis', 3, [2, 6, 1], { prop: false, hint: 'Com muitos níveis, os do meio vão para um menu.' }),
    choice('size', 'Tamanho', 'L', [['M', 'M'], ['L', 'G']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="sp-wide">
      <Demo key={String(values.depth)} depth={Number(values.depth)} size={values.size as Props['size']} isDisabled={values.isDisabled as boolean} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Breadcrumbs mostra <b>onde a pessoa está</b> numa hierarquia e deixa voltar a qualquer nível acima.
        </>
      }
      sections={[
        {
          title: 'Hierarquia, não histórico nem filtro',
          good: { caption: 'Cada item é um nível acima do seguinte.', node: <Demo depth={3} size="M" /> },
          bad: {
            caption: 'Filtros aplicados não formam um caminho.',
            node: (
              <Breadcrumbs aria-label="Filtros" size="M">
                <Breadcrumb id="a">Azul</Breadcrumb>
                <Breadcrumb id="b">Até R$ 50</Breadcrumb>
                <Breadcrumb id="c">Em estoque</Breadcrumb>
              </Breadcrumbs>
            ),
          },
        },
      ]}
      tips={[
        'O último item é a página atual.',
        'Sem espaço, o componente junta os níveis num menu, sem recuo nos itens.',
        'Não deixe os itens quebrarem em duas linhas.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Breadcrumb', 'Breadcrumbs'],
      body: jsx(
        'Breadcrumbs',
        [line('aria-label="Caminho"'), str('size', v.size, 'L'), flag('isDisabled', v.isDisabled), line('onAction={(id) => console.log(id)}')],
        path.slice(0, Number(v.depth)).map((name) => line(`<Breadcrumb id="${name}">${name}</Breadcrumb>`, 'depth')),
      ),
    }),
  props: propTable<Props>()([
    { name: 'children', type: 'ReactNode | (item) => ReactNode', default: '—', description: 'Os Breadcrumb do caminho.' },
    { name: 'items', type: 'Iterable<T>', default: '—', description: 'Caminho a partir de dados.' },
    { name: 'onAction', type: '(key: Key) => void', default: '—', description: 'Chamado ao escolher um nível.' },
    { name: 'size', type: "'M' | 'L'", default: "'L'", description: 'Tamanho.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
