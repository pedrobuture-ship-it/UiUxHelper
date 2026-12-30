import { useState } from 'react'
import { TransferList, TransferListSelector, type TransferListProps } from '@astryxdesign/core/TransferList'
import { flag, jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const options = ['Nome', 'E-mail', 'Telefone', 'Cidade', 'Cargo', 'Entrada'].map((label) => ({ value: label, label }))

const texts = {
  selectedLabel: 'Escolhidas',
  availableLabel: 'Disponíveis',
  searchLabel: 'Procurar coluna',
  searchPlaceholder: 'Procurar…',
  selectedEmptyText: 'Nada escolhido',
  availableEmptyText: 'Tudo escolhido',
  emptySearchText: 'Nenhum resultado',
}

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<string[]>(['Nome', 'E-mail'])
  const common = {
    ...texts,
    label: 'Colunas do relatório',
    options,
    value,
    onChange: setValue,
    hasSearch: values.hasSearch as boolean,
    hasSelectAll: values.hasSelectAll as boolean,
    hasClear: values.hasClear as boolean,
    isDisabled: values.isDisabled as boolean,
  }
  if (values.mode === 'list') return <div style={{ width: '100%', maxWidth: 520 }}><TransferList {...common} /></div>
  return (
    <div className="ax-wide">
      <TransferListSelector {...common} triggerLabel={`${value.length} colunas`} commitBehavior={values.mode === 'staged' ? 'staged' : 'immediate'} {...(values.mode === 'staged' ? { applyLabel: 'Aplicar', cancelLabel: 'Cancelar' } : {})} width="min(32rem, 100%)" />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Forma', 'popup', [['popup', 'Num campo', 'O padrão: abre ao clicar.'], ['staged', 'Com Aplicar', 'Só muda ao confirmar.'], ['list', 'Aberta', 'TransferList direto na tela.']]),
    bool('hasSearch', 'Busca'),
    bool('hasSelectAll', 'Adicionar todas'),
    bool('hasClear', 'Limpar'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Duas listas lado a lado, <b>disponíveis e escolhidas</b>, para conjuntos médios ou grandes em que importa ver o que entrou e a ordem.</>}
      sections={[
        {
          title: 'Tamanho do conjunto',
          good: { caption: 'Dezenas de colunas ou permissões.', node: <div>Disponíveis (40) ⇄ Escolhidas (8)</div> },
          bad: { caption: 'Três opções: uma CheckboxList mostra tudo de uma vez.', node: <div>☑ Nome ☐ E-mail ☐ Cargo</div> },
        },
      ]}
      tips={['Prefira TransferListSelector; TransferList é para montar a própria superfície.', 'Os rótulos têm padrão em inglês na biblioteca: passe os seus.']}
    />
  ),
  code: (v) => {
    const list = v.mode === 'list'
    return example({
      imports: [list ? 'TransferList' : 'TransferListSelector'],
      extraImports: [useStateImport, '', "const options = ['Nome', 'E-mail', 'Cargo'].map((label) => ({ value: label, label }))"],
      setup: ["const [value, setValue] = useState<string[]>(['Nome'])", ''],
      body: jsx(list ? 'TransferList' : 'TransferListSelector', [
        line('label="Colunas do relatório"'),
        line('options={options}'),
        line('value={value}'),
        line('onChange={setValue}'),
        line('selectedLabel="Escolhidas"'),
        line('availableLabel="Disponíveis"'),
        v.mode === 'staged' && line('commitBehavior="staged"', 'mode'),
        v.mode === 'staged' && line('applyLabel="Aplicar"', 'mode'),
        v.mode === 'staged' && line('cancelLabel="Cancelar"', 'mode'),
        flag('hasSearch', v.hasSearch),
        flag('hasSelectAll', v.hasSelectAll),
        flag('hasClear', v.hasClear),
        flag('isDisabled', v.isDisabled),
      ]),
    })
  },
  props: propTable<TransferListProps<string>>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome do controle.' },
    { name: 'options', type: '{ value, label, group?, isTransferDisabled? }[]', default: '—', description: 'Todas as opções.' },
    { name: 'value', type: 'string[]', default: '—', description: 'Escolhidas, na ordem.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado a cada mudança.' },
    { name: 'selectedLabel', type: 'string', default: "'Selected'", description: 'Título da lista escolhida.' },
    { name: 'availableLabel', type: 'string', default: "'Available'", description: 'Título da lista disponível.' },
    { name: 'hasSearch', type: 'boolean', default: 'false', description: 'Busca nas duas listas.' },
    { name: 'hasSelectAll', type: 'boolean', default: 'false', description: 'Adicionar todas.' },
    { name: 'hasClear', type: 'boolean', default: 'false', description: 'Remover todas.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
