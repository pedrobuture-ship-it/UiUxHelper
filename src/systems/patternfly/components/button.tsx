import { Button, Flex, type ButtonProps } from '@patternfly/react-core'
import { ExternalLinkAltIcon, PlusCircleIcon, TrashIcon } from '@patternfly/react-icons'
import { flag, jsx, propTable, raw, str, text } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const variants = {
  primary: 'A ação mais importante da tela. De preferência, uma só.',
  secondary: 'Ações gerais, ao lado da principal ou em barras de ferramentas.',
  tertiary: 'Pouco destaque, mas ainda com cara de botão.',
  danger: 'Ação destrutiva ou difícil de desfazer, como excluir.',
  warning: 'Ação que pede atenção antes de seguir.',
  link: 'Sem fundo nem borda: cancelar, navegar ou agir dentro de um texto.',
  control: 'Preso a um campo, como o botão do calendário.',
}

const toProps = (v: Values): ButtonProps => ({
  variant: v.variant as ButtonProps['variant'],
  size: v.size === 'default' ? undefined : (v.size as ButtonProps['size']),
  icon: v.icon ? <PlusCircleIcon /> : undefined,
  iconPosition: v.iconEnd ? 'end' : undefined,
  isLoading: v.isLoading ? true : undefined,
  isDisabled: v.isDisabled as boolean,
  isBlock: v.isBlock as boolean,
  isDanger: v.isDanger as boolean,
  isInline: v.isInline as boolean,
})

const two = (a: ButtonProps & { text: string }, b: ButtonProps & { text: string }) => (
  <Flex spaceItems={{ default: 'spaceItemsMd' }}>
    <Button {...a}>{a.text}</Button>
    <Button {...b}>{b.text}</Button>
  </Flex>
)

const doc: ComponentDoc = {
  controls: [
    variant('variant', 'Variante', 'primary', variants),
    txt('label', 'Texto', 'Adicionar fonte', { prop: 'children' }),
    choice('size', 'Tamanho', 'default', [
      ['sm', 'P', 'Para tabelas e lugares apertados.'],
      ['default', 'M', 'O padrão.'],
      ['lg', 'G', 'Chamadas principais (call to action).'],
    ]),
    bool('icon', 'Ícone', false),
    bool('iconEnd', 'Ícone depois do texto', false, { prop: 'iconPosition' }),
    bool('isLoading', 'Carregando', false, { hint: 'Para verificações curtas na própria página. Para esperas longas, use Progress.' }),
    bool('isDanger', 'Perigo', false, { hint: 'Vale para secondary e link.' }),
    bool('isInline', 'Dentro do texto', false, { hint: 'Vale para link: fica sublinhado.' }),
    bool('isBlock', 'Largura total'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: values.isBlock ? 'min(360px, 100%)' : 'auto' }}>
      <Button {...toProps(values)}>{String(values.label)}</Button>
    </div>
  ),
  Sample: ({ option }) => (
    <Button variant={option as ButtonProps['variant']} size="sm">
      Botão
    </Button>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Botão é para <b>agir</b>. Organize os botões por ênfase: primário para o principal, secundário e terciário para
          o resto, link para o que pesa menos.
        </>
      }
      sections={[
        {
          title: 'Hierarquia',
          good: { caption: 'Um primário e o cancelamento como link.', node: two({ text: 'Salvar' }, { text: 'Cancelar', variant: 'link' }) },
          bad: { caption: 'Dois primários disputam a atenção.', node: two({ text: 'Salvar' }, { text: 'Cancelar' }) },
        },
        {
          title: 'Rótulo',
          good: { caption: 'Verbo curto, sem artigo nem pontuação.', node: two({ text: 'Adicionar fonte' }, { text: 'Voltar', variant: 'secondary' }) },
          bad: { caption: 'Longo, com artigo e ponto: quebra a linha e cansa.', node: two({ text: 'Clique para adicionar uma fonte.' }, { text: 'Voltar', variant: 'secondary' }) },
        },
        {
          title: 'Ícone',
          good: { caption: 'Ícone do sistema reforça a ação.', node: two({ text: 'Excluir', variant: 'danger', icon: <TrashIcon /> }, { text: 'Documentação', variant: 'link', icon: <ExternalLinkAltIcon />, iconPosition: 'end' }) },
          bad: { caption: 'Sinais de pontuação não viram ícone.', node: two({ text: '+ Novo', variant: 'secondary' }, { text: 'Fechar X', variant: 'link' }) },
        },
      ]}
      tips={[
        'Em assistentes: avançar é primário, voltar é secundário e cancelar é link.',
        'Botões em formulários, diálogos e assistentes ficam alinhados à esquerda.',
        'Botão só com ícone (variante plain) precisa de aria-label.',
        'Entre botões, 16px; empilhados, 8px. O ActionList cuida disso.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button'],
      extraImports: [icons(!!v.icon && 'PlusCircleIcon')],
      body: jsx(
        'Button',
        [
          str('variant', v.variant, 'primary'),
          str('size', v.size, 'default'),
          raw('icon', v.icon, 'icon={<PlusCircleIcon />}'),
          raw('iconEnd', v.iconEnd, 'iconPosition="end"'),
          flag('isLoading', v.isLoading),
          flag('isDanger', v.isDanger),
          flag('isInline', v.isInline),
          flag('isBlock', v.isBlock),
          flag('isDisabled', v.isDisabled),
        ],
        [text('label', v.label)],
      ),
    }),
  props: propTable<ButtonProps>()([
    { name: 'variant', type: "'primary' | 'secondary' | 'tertiary' | 'danger' | 'warning' | 'link' | 'plain' | 'control' | 'stateful'", default: "'primary'", description: 'Nível de ênfase e estilo.' },
    { name: 'size', type: "'default' | 'sm' | 'lg'", default: "'default'", description: 'Tamanho.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone ao lado do texto ou sozinho.' },
    { name: 'iconPosition', type: "'start' | 'end'", default: "'start'", description: 'Lado do ícone.' },
    { name: 'isLoading', type: 'boolean', default: '—', description: 'Mostra um indicador de andamento.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa com o atributo disabled.' },
    { name: 'isAriaDisabled', type: 'boolean', default: 'false', description: 'Parece desativado, mas continua focável: permite dica explicando o motivo.' },
    { name: 'isDanger', type: 'boolean', default: 'false', description: 'Cor de perigo em secondary e link.' },
    { name: 'isInline', type: 'boolean', default: 'false', description: 'Link no meio do texto.' },
    { name: 'isBlock', type: 'boolean', default: 'false', description: 'Ocupa toda a largura.' },
    { name: 'component', type: 'ElementType', default: "'button'", description: 'Elemento renderizado, por exemplo "a".' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome para leitores de tela em botão só com ícone.' },
  ]),
}

export default doc
