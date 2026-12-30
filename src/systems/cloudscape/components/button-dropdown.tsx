import ButtonDropdown, { type ButtonDropdownProps } from '@cloudscape-design/components/button-dropdown'
import SpaceBetween from '@cloudscape-design/components/space-between'
import Button from '@cloudscape-design/components/button'
import { flag, jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const items = (v: Values): ButtonDropdownProps.Items => {
  const actions = [
    { id: 'start', text: 'Iniciar', disabled: true, disabledReason: 'A instância já está ligada.' },
    { id: 'stop', text: 'Parar' },
    { id: 'clone', text: 'Duplicar' },
  ]
  const danger = [{ id: 'delete', text: 'Excluir' }]
  return v.groups ? [{ text: 'Estado', items: actions }, { text: 'Perigo', items: danger }] : [...actions, ...danger]
}

const toProps = (v: Values): ButtonDropdownProps => ({
  items: items(v),
  variant: v.variant as ButtonDropdownProps['variant'],
  expandableGroups: v.groups && v.expandableGroups ? true : undefined,
  filteringType: v.filtering ? 'auto' : undefined,
  loading: v.loading as boolean,
  disabled: v.disabled as boolean,
  ariaLabel: v.variant === 'icon' ? String(v.label) : undefined,
  mainAction: v.mainAction && v.variant !== 'icon' ? { text: 'Conectar' } : undefined,
})

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'normal', [
      ['normal', 'Comum', 'Ações contextuais.'],
      ['primary', 'Primária', 'Só para começar um fluxo de criação.'],
      ['icon', 'Ícone', 'Menu de reticências, quando as ações se repetem em cada item.'],
    ]),
    txt('label', 'Texto', 'Ações', { prop: 'children' }),
    bool('groups', 'Agrupar itens', false, { prop: 'items' }),
    bool('expandableGroups', 'Grupos que expandem', false, { hint: 'Só com os itens agrupados.' }),
    bool('mainAction', 'Ação principal ao lado', false, { hint: 'Não se aplica à variante de ícone.' }),
    bool('filtering', 'Campo de busca', false, { prop: 'filteringType' }),
    bool('loading', 'Carregando'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <ButtonDropdown {...toProps(values)} expandToViewport>
      {values.variant === 'icon' ? undefined : String(values.label)}
    </ButtonDropdown>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Reúne de 5 a 15 ações do mesmo contexto sob um botão. Comece pelas mais usadas e deixe as destrutivas no fim.
        </>
      }
      sections={[
        {
          title: 'Quantas ações',
          good: {
            caption: 'Muitas ações relacionadas num só lugar.',
            node: <ButtonDropdown expandToViewport items={items({ groups: false })}>Ações</ButtonDropdown>,
          },
          bad: {
            caption: 'Uma fileira de botões disputa atenção.',
            node: (
              <SpaceBetween direction="horizontal" size="xs">
                <Button>Iniciar</Button>
                <Button>Parar</Button>
                <Button>Duplicar</Button>
                <Button>Excluir</Button>
              </SpaceBetween>
            ),
          },
        },
      ]}
      tips={['A variante primária aparece no máximo uma vez, com até três ações próximas.', 'Submenus devem ter seis itens ou menos.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ButtonDropdown'],
      body: jsx(
        'ButtonDropdown',
        [
          str('variant', v.variant, 'normal'),
          v.groups
            ? {
                key: 'groups',
                text: "items={[{ text: 'Estado', items: [{ id: 'stop', text: 'Parar' }] }, { text: 'Perigo', items: [{ id: 'delete', text: 'Excluir' }] }]}",
              }
            : { key: 'groups', text: "items={[{ id: 'stop', text: 'Parar' }, { id: 'delete', text: 'Excluir' }]}" },
          flag('expandableGroups', v.groups && v.expandableGroups),
          on('mainAction', v.mainAction && v.variant !== 'icon', "mainAction={{ text: 'Conectar' }}"),
          on('filtering', v.filtering, 'filteringType="auto"'),
          flag('loading', v.loading),
          flag('disabled', v.disabled),
          v.variant === 'icon' && { key: 'label', text: `ariaLabel={${JSON.stringify(v.label)}}` },
          { text: 'onItemClick={({ detail }) => console.log(detail.id)}' },
        ],
        v.variant === 'icon' ? undefined : [v.label ? text('label', v.label) : line('Ações')],
      ),
    }),
  props: propTable<ButtonDropdownProps>()([
    { name: 'items', type: 'ReadonlyArray<Item | ItemGroup>', default: '—', description: 'Ações do menu.' },
    { name: 'variant', type: "'normal' | 'primary' | 'icon' | 'inline-icon'", default: "'normal'", description: 'Peso do botão.' },
    { name: 'mainAction', type: '{ text; onClick; href… }', default: '—', description: 'Botão principal unido ao menu.' },
    { name: 'expandableGroups', type: 'boolean', default: 'false', description: 'Grupos abrem como submenus.' },
    { name: 'filteringType', type: "'none' | 'auto' | 'manual'", default: "'none'", description: 'Busca dentro do menu.' },
    { name: 'expandToViewport', type: 'boolean', default: 'false', description: 'O menu pode passar do contêiner.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Indicador no botão.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
    { name: 'onItemClick', type: '({ detail: { id } }) => void', default: '—', description: 'Ação escolhida.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome do botão sem texto.' },
  ]),
}

export default doc
