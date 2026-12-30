import { ActionList, ActionListGroup, ActionListItem, Button, type ActionListProps } from '@patternfly/react-core'
import { CogIcon, SyncAltIcon, TrashIcon } from '@patternfly/react-icons'
import { flag, jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

function Demo({ values }: { values: Values }) {
  if (values.isIconList)
    return (
      <ActionList isIconList>
        <ActionListItem><Button variant="plain" aria-label="Atualizar" icon={<SyncAltIcon />} /></ActionListItem>
        <ActionListItem><Button variant="plain" aria-label="Configurar" icon={<CogIcon />} /></ActionListItem>
        <ActionListItem><Button variant="plain" aria-label="Excluir" icon={<TrashIcon />} /></ActionListItem>
      </ActionList>
    )
  const main = (
    <>
      <ActionListItem><Button>Avançar</Button></ActionListItem>
      <ActionListItem><Button variant="secondary">Voltar</Button></ActionListItem>
    </>
  )
  const cancel = <ActionListItem><Button variant="link">Cancelar</Button></ActionListItem>
  return (
    <ActionList isVertical={values.isVertical as boolean}>
      {values.context === 'wizard' ? (
        <>
          <ActionListGroup>{main}</ActionListGroup>
          <ActionListGroup>{cancel}</ActionListGroup>
        </>
      ) : (
        <>
          {main}
          {cancel}
        </>
      )}
    </ActionList>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('context', 'Contexto', 'modal', [
      ['modal', 'Diálogo', 'Todos os botões com o mesmo espaço (16px).'],
      ['wizard', 'Assistente', 'Dois grupos: cancelar fica afastado (48px).'],
    ], { prop: 'ActionListGroup' }),
    bool('isIconList', 'Só ícones', false, { hint: 'Espaço menor, próprio de botões sem texto.' }),
    bool('isVertical', 'Empilhado', false),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Action list aplica o <b>espaçamento certo</b> a um grupo de ações em barras, diálogos, formulários e
          assistentes, sem CSS à parte.
        </>
      }
      sections={[
        {
          title: 'Cancelar no assistente',
          good: { caption: 'Grupo separado: ninguém cancela sem querer.', node: <Demo values={{ context: 'wizard', isIconList: false, isVertical: false }} /> },
          bad: {
            caption: 'Botões soltos, colados uns nos outros.',
            node: (
              <div>
                <Button>Avançar</Button>
                <Button variant="secondary">Voltar</Button>
                <Button variant="link">Cancelar</Button>
              </div>
            ),
          },
        },
      ]}
      tips={['Ele também empilha os botões corretamente quando falta espaço.', 'Para recolher ações num menu, use o Overflow menu.']}
    />
  ),
  code: (v) =>
    v.isIconList
      ? example({
          imports: ['ActionList', 'ActionListItem', 'Button'],
          extraImports: [icons('SyncAltIcon')],
          body: jsx('ActionList', [{ text: 'isIconList', key: 'isIconList' }], [line('<ActionListItem>'), line('  <Button variant="plain" aria-label="Atualizar" icon={<SyncAltIcon />} />'), line('</ActionListItem>')]),
        })
      : example({
          imports: ['ActionList', ...(v.context === 'wizard' ? ['ActionListGroup'] : []), 'ActionListItem', 'Button'],
          body: jsx(
            'ActionList',
            [flag('isVertical', v.isVertical)],
            v.context === 'wizard'
              ? [
                  line('<ActionListGroup>', 'context'),
                  line('  <ActionListItem><Button>Avançar</Button></ActionListItem>'),
                  line('  <ActionListItem><Button variant="secondary">Voltar</Button></ActionListItem>'),
                  line('</ActionListGroup>', 'context'),
                  line('<ActionListGroup>', 'context'),
                  line('  <ActionListItem><Button variant="link">Cancelar</Button></ActionListItem>'),
                  line('</ActionListGroup>', 'context'),
                ]
              : [
                  line('<ActionListItem><Button>Avançar</Button></ActionListItem>'),
                  line('<ActionListItem><Button variant="secondary">Voltar</Button></ActionListItem>'),
                  line('<ActionListItem><Button variant="link">Cancelar</Button></ActionListItem>'),
                ],
          ),
        }),
  props: propTable<ActionListProps>()([
    { name: 'isIconList', type: 'boolean', default: 'false', description: 'Espaçamento de botões só com ícone.' },
    { name: 'isVertical', type: 'boolean', default: 'false', description: 'Empilha os itens.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'ActionListGroup ou ActionListItem.' },
  ]),
}

export default doc
