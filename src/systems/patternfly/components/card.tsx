import { useState } from 'react'
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle, Label, type CardProps } from '@patternfly/react-core'
import { EllipsisVIcon } from '@patternfly/react-icons'
import { propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines, state, useStateImport } from '../kit'

function Demo({ values, id }: { values: Values; id: string }) {
  const [selected, setSelected] = useState(false)
  const selectable = values.mode === 'selectable'
  const clickable = values.mode === 'clickable'
  return (
    <div className="ptf-field">
      <Card
        id={id}
        isCompact={values.size === 'compact'}
        isLarge={values.size === 'large'}
        isPlain={values.isPlain as boolean}
        variant={values.variant as CardProps['variant']}
        isSelectable={selectable}
        isClickable={clickable}
        isSelected={selected}
      >
        <CardHeader
          selectableActions={
            selectable
              ? { selectableActionId: `${id}-sel`, selectableActionAriaLabelledby: `${id}-titulo`, name: id, isChecked: selected, onChange: (_, c) => setSelected(c) }
              : clickable
                ? { selectableActionId: `${id}-clk`, selectableActionAriaLabelledby: `${id}-titulo`, name: id, onClickAction: () => {} }
                : undefined
          }
          actions={values.actions && !selectable && !clickable ? { actions: <Button variant="plain" aria-label="Mais ações" icon={<EllipsisVIcon />} /> } : undefined}
        >
          <CardTitle id={`${id}-titulo`} component="h3">
            {String(values.title)}
          </CardTitle>
        </CardHeader>
        <CardBody>{String(values.body ?? 'API em produção, três réplicas, última implantação há duas horas.')}</CardBody>
        {!!values.footer && (
          <CardFooter>
            <Label color="green">Saudável</Label>
          </CardFooter>
        )}
      </Card>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Serviço de pagamentos'),
    choice('mode', 'Comportamento', 'static', [['static', 'Só leitura'], ['clickable', 'Clicável'], ['selectable', 'Selecionável']]),
    choice('variant', 'Fundo', 'default', [['default', 'Padrão'], ['secondary', 'Secundário']], { prop: 'variant' }),
    choice('size', 'Espaçamento', 'default', [['default', 'Padrão'], ['compact', 'Compacto'], ['large', 'Grande']], { prop: 'isCompact' }),
    bool('isPlain', 'Sem borda nem fundo', false, { prop: 'isPlain' }),
    bool('actions', 'Ações no cabeçalho', true),
    bool('footer', 'Rodapé', true),
  ],
  Preview: ({ values }) => <Demo key={String(values.mode)} values={values} id="pf-card-preview" />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma caixa com <b>um assunto só</b>: resumo de um objeto, item de catálogo ou um bloco de painel.
        </>
      }
      sections={[
        {
          title: 'O que cabe',
          good: { caption: 'Um objeto, poucas informações e o estado.', node: <Demo values={{ title: 'Serviço de pagamentos', footer: true }} id="pf-card-good" /> },
          bad: {
            caption: 'Muitos dados repetidos viram tabela ou lista de dados.',
            node: <Demo values={{ title: 'Todos os serviços', body: 'api: ok · web: ok · fila: falha · banco: ok · cache: ok · busca: lenta · e-mail: ok · logs: ok' }} id="pf-card-bad" />,
          },
        },
      ]}
      tips={['Imagem só quando ajuda a reconhecer o item.', 'Cartões de um mesmo conjunto seguem a mesma estrutura.', 'No painel, um assunto por cartão.']}
    />
  ),
  code: (v) => {
    const selectable = v.mode === 'selectable'
    const clickable = v.mode === 'clickable'
    const actions = !!v.actions && !selectable && !clickable
    return example({
      imports: ['Card', 'CardHeader', 'CardTitle', 'CardBody', ...(v.footer ? ['CardFooter', 'Label'] : []), ...(actions ? ['Button'] : [])],
      extraImports: [selectable && useStateImport, icons(!!actions && 'EllipsisVIcon')],
      setup: selectable ? [state('selected', 'false')] : [],
      body: lines(
        '<Card',
        '  id="servico"',
        v.size === 'compact' && ['  isCompact', 'size'],
        v.size === 'large' && ['  isLarge', 'size'],
        !!v.isPlain && ['  isPlain', 'isPlain'],
        v.variant !== 'default' && ['  variant="secondary"', 'variant'],
        clickable && ['  isClickable', 'mode'],
        selectable && ['  isSelectable', 'mode'],
        selectable && '  isSelected={selected}',
        '>',
        '  <CardHeader',
        selectable && ["    selectableActions={{ selectableActionId: 'servico-sel', selectableActionAriaLabelledby: 'servico-titulo', name: 'servico', isChecked: selected, onChange: (_, checked) => setSelected(checked) }}", 'mode'],
        clickable && ["    selectableActions={{ selectableActionId: 'servico-clk', selectableActionAriaLabelledby: 'servico-titulo', name: 'servico', onClickAction: () => {} }}", 'mode'],
        actions && ['    actions={{ actions: <Button variant="plain" aria-label="Mais ações" icon={<EllipsisVIcon />} /> }}', 'actions'],
        '  >',
        [`    <CardTitle id="servico-titulo" component="h3">{${JSON.stringify(String(v.title))}}</CardTitle>`, 'title'],
        '  </CardHeader>',
        '  <CardBody>API em produção, três réplicas.</CardBody>',
        !!v.footer && ['  <CardFooter>', 'footer'],
        !!v.footer && '    <Label color="green">Saudável</Label>',
        !!v.footer && '  </CardFooter>',
        '</Card>',
      ),
    })
  },
  props: propTable<CardProps>()([
    { name: 'isClickable', type: 'boolean', default: 'false', description: 'O cartão inteiro aciona algo.' },
    { name: 'isSelectable', type: 'boolean', default: 'false', description: 'Pode ser marcado.' },
    { name: 'isSelected', type: 'boolean', default: 'false', description: 'Marcado.' },
    { name: 'isCompact', type: 'boolean', default: 'false', description: 'Menos espaçamento.' },
    { name: 'isLarge', type: 'boolean', default: 'false', description: 'Mais espaçamento e título maior.' },
    { name: 'isPlain', type: 'boolean', default: 'false', description: 'Sem borda nem fundo.' },
    { name: 'isFullHeight', type: 'boolean', default: 'false', description: 'Ocupa a altura do contêiner.' },
    { name: 'variant', type: "'default' | 'secondary'", default: "'default'", description: 'Cor de fundo.' },
    { name: 'isExpanded', type: 'boolean', default: 'false', description: 'Mostra o CardExpandableContent.' },
  ]),
}

export default doc
