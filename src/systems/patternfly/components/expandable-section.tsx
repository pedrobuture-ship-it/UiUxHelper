import { useState } from 'react'
import { ExpandableSection, ExpandableSectionVariant, type ExpandableSectionProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { attr, example, lines, state, useStateImport } from '../kit'

const long = 'A implantação copia os arquivos para o ambiente escolhido, reinicia os serviços um de cada vez e só troca o tráfego quando as verificações de saúde passam. Se alguma falhar, a versão anterior continua no ar e o registro mostra o motivo. '.repeat(2)

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const truncate = values.variant === 'truncate'
  return (
    <div className="ptf-wide">
      <ExpandableSection
        key={`${values.variant}-${values.lines}`}
        variant={truncate ? ExpandableSectionVariant.truncate : ExpandableSectionVariant.default}
        truncateMaxLines={truncate ? Number(values.lines ?? 3) : undefined}
        toggleText={open ? String(values.less) : String(values.more)}
        isExpanded={open}
        onToggle={(_, v) => setOpen(v)}
        displaySize={values.displaySize as ExpandableSectionProps['displaySize']}
        isIndented={values.isIndented as boolean}
      >
        {long}
      </ExpandableSection>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Comportamento', 'default', [['default', 'Esconde tudo'], ['truncate', 'Mostra um começo']], { prop: 'variant' }),
    range('lines', 'Linhas visíveis', 3, [1, 6, 1], { prop: 'truncateMaxLines', hint: 'Só vale quando mostra um começo.' }),
    txt('more', 'Texto fechado', 'Mostrar mais', { prop: 'toggleText' }),
    txt('less', 'Texto aberto', 'Mostrar menos'),
    choice('displaySize', 'Tamanho', 'default', [['default', 'Padrão'], ['lg', 'Grande']], { prop: 'displaySize' }),
    bool('isIndented', 'Conteúdo recuado', false, { prop: 'isIndented' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um link que <b>revela conteúdo opcional ou avançado</b>, fechado por padrão.
        </>
      }
      sections={[
        {
          title: 'Texto do link',
          good: { caption: 'Muda com o estado: “Mostrar mais” e “Mostrar menos”.', node: <Demo values={{ more: 'Mostrar mais', less: 'Mostrar menos', variant: 'truncate', lines: 2 }} /> },
          bad: { caption: '“Clique aqui” não diz o que aparece nem se está aberto.', node: <Demo values={{ more: 'Clique aqui', less: 'Clique aqui' }} /> },
        },
      ]}
      tips={['Bom em formulários, para opções que a maioria não usa.', 'Não esconda o que é obrigatório para concluir a tarefa.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ExpandableSection', ...(v.variant === 'truncate' ? ['ExpandableSectionVariant'] : [])],
      extraImports: [useStateImport],
      setup: [state('open', 'false')],
      body: lines(
        '<ExpandableSection',
        v.variant === 'truncate' && ['  variant={ExpandableSectionVariant.truncate}', 'variant'],
        v.variant === 'truncate' && [`  truncateMaxLines={${v.lines}}`, 'lines'],
        [`  toggleText={open ? ${JSON.stringify(String(v.less))} : ${JSON.stringify(String(v.more))}}`, 'more'],
        '  isExpanded={open}',
        '  onToggle={(_, value) => setOpen(value)}',
        v.displaySize !== 'default' && [`  displaySize=${attr(v.displaySize)}`, 'displaySize'],
        !!v.isIndented && ['  isIndented', 'isIndented'],
        '>',
        '  Detalhes opcionais aqui.',
        '</ExpandableSection>',
      ),
    }),
  props: propTable<ExpandableSectionProps>()([
    { name: 'isExpanded', type: 'boolean', default: '—', description: 'Aberta (controlado); sem ela, o componente cuida.' },
    { name: 'onToggle', type: '(event, isExpanded) => void', default: '—', description: 'Abriu ou fechou.' },
    { name: 'toggleText', type: 'string', default: '—', description: 'Texto do link.' },
    { name: 'toggleContent', type: 'ReactNode | (isExpanded) => ReactNode', default: '—', description: 'Link desenhado por você.' },
    { name: 'variant', type: "'default' | 'truncate'", default: "'default'", description: 'truncate deixa as primeiras linhas à mostra.' },
    { name: 'truncateMaxLines', type: 'number', default: '3', description: 'Linhas visíveis no modo truncate.' },
    { name: 'displaySize', type: "'default' | 'lg'", default: "'default'", description: 'Tamanho.' },
    { name: 'isIndented', type: 'boolean', default: 'false', description: 'Recua o conteúdo.' },
  ]),
}

export default doc
