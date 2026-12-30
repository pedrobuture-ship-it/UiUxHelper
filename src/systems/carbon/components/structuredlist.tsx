import { StructuredListBody, StructuredListCell, StructuredListHead, StructuredListInput, StructuredListRow, StructuredListWrapper } from '@carbon/react'
import { CheckmarkFilled } from '@carbon/icons-react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof StructuredListWrapper>

const plans = [
  ['Grátis', '1 usuário', 'Comunidade'],
  ['Pro', '10 usuários', 'E-mail'],
  ['Empresa', 'Sem limite', 'Telefone'],
]

const Demo = ({ values }: { values: Values }) => (
  <div style={{ width: '100%', maxWidth: 480, textAlign: 'left' }}>
    <StructuredListWrapper key={String(values.selection)} selection={values.selection as boolean} selectedInitialRow="r-1" isCondensed={values.isCondensed as boolean} isFlush={values.isFlush as boolean} aria-label="Planos">
      <StructuredListHead>
        <StructuredListRow head>
          {values.selection ? <StructuredListCell head>Escolha</StructuredListCell> : null}
          <StructuredListCell head>Plano</StructuredListCell>
          <StructuredListCell head>Usuários</StructuredListCell>
          <StructuredListCell head>Suporte</StructuredListCell>
        </StructuredListRow>
      </StructuredListHead>
      <StructuredListBody>
        {plans.map((p, i) => (
          <StructuredListRow key={p[0]} id={`r-${i}`}>
            {values.selection ? (
              <StructuredListCell>
                <StructuredListInput id={`r-${i}`} name="plano" aria-label={p[0]} />
                <CheckmarkFilled className="cds--structured-list-svg" />
              </StructuredListCell>
            ) : null}
            {p.map((c) => (
              <StructuredListCell key={c}>{c}</StructuredListCell>
            ))}
          </StructuredListRow>
        ))}
      </StructuredListBody>
    </StructuredListWrapper>
  </div>
)

const doc: ComponentDoc = {
  controls: [bool('selection', 'Selecionável', false), bool('isCondensed', 'Compacta'), bool('isFlush', 'Sem recuo')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Linhas e colunas para comparar poucas informações, sem ordenação nem paginação. Pode servir de escolha única." tips={['Precisa ordenar, filtrar ou agir nas linhas? Use DataTable.']} />,
  code: (v) => example({ imports: ['StructuredListWrapper', 'StructuredListHead', 'StructuredListBody', 'StructuredListRow', 'StructuredListCell'], body: jsx('StructuredListWrapper', [flag('selection', v.selection), flag('isCondensed', v.isCondensed), flag('isFlush', v.isFlush)], [line('<StructuredListHead>'), line('  <StructuredListRow head><StructuredListCell head>Plano</StructuredListCell></StructuredListRow>'), line('</StructuredListHead>'), line('<StructuredListBody>'), line('  <StructuredListRow><StructuredListCell>Pro</StructuredListCell></StructuredListRow>'), line('</StructuredListBody>')]) }),
  props: propTable<Props>()([
    { name: 'selection', type: 'boolean', default: 'false', description: 'Permite escolher uma linha.' },
    { name: 'selectedInitialRow', type: 'string', default: '—', description: 'Linha marcada no início.' },
    { name: 'isCondensed', type: 'boolean', default: 'false', description: 'Linhas menores.' },
    { name: 'isFlush', type: 'boolean', default: 'false', description: 'Sem recuo lateral.' },
  ]),
}
export default doc
