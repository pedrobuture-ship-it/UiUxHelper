import Button, { type ButtonProps } from '@cloudscape-design/components/button'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { flag, jsx, propTable, raw, str, text } from '../../code'
import { bool, choice, select, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const variants = {
  primary: 'A ação mais recomendada da página. Uma só.',
  normal: 'Ações comuns, sem a mesma ênfase. É o padrão.',
  link: 'Ação de menor peso, como "Cancelar".',
  icon: 'Só o ícone; exige ariaLabel.',
  'inline-link': 'Ação no meio de um texto ou ao lado de um título.',
  'inline-icon': 'Ícone pequeno dentro de uma linha de texto.',
}

const iconOnly = (v: Values) => v.variant === 'icon' || v.variant === 'inline-icon'

const toProps = (v: Values): ButtonProps => ({
  variant: v.variant as ButtonProps['variant'],
  iconName: (v.iconName || (iconOnly(v) ? 'refresh' : undefined)) as ButtonProps['iconName'],
  iconAlign: v.iconAlign as ButtonProps['iconAlign'],
  loading: v.loading as boolean,
  disabled: v.disabled as boolean,
  disabledReason: v.disabled && v.reason ? String(v.reason) : undefined,
  external: v.external as boolean,
  href: v.external ? 'https://cloudscape.design/' : undefined,
  fullWidth: v.fullWidth as boolean,
  ariaLabel: iconOnly(v) ? String(v.label) : undefined,
})

const pair = (first: ButtonProps['variant'], a: string, second: ButtonProps['variant'], b: string) => (
  <SpaceBetween direction="horizontal" size="xs">
    <Button variant={first}>{a}</Button>
    <Button variant={second}>{b}</Button>
  </SpaceBetween>
)

const doc: ComponentDoc = {
  controls: [
    variant('variant', 'Variante', 'primary', variants),
    txt('label', 'Texto', 'Criar instância', { prop: 'children' }),
    select('iconName', 'Ícone', '', [['', 'Nenhum'], 'add-plus', 'download', 'upload', 'refresh', 'settings', 'external']),
    choice('iconAlign', 'Lado do ícone', 'left', [
      ['left', 'Esquerda'],
      ['right', 'Direita'],
    ]),
    bool('loading', 'Carregando'),
    bool('disabled', 'Desativado'),
    txt('reason', 'Motivo do bloqueio', '', { prop: 'disabledReason', hint: 'Só vale desativado: o botão continua focável e mostra o motivo.' }),
    bool('external', 'Abre fora do site', false, { hint: 'Com href, o botão vira um link.' }),
    bool('fullWidth', 'Largura total'),
  ],
  Preview: ({ values }) => (
    <div className={values.fullWidth ? 'cs-field' : undefined} onClickCapture={(e) => (e.target as Element).closest('a') && e.preventDefault()}>
      <Button {...toProps(values)}>{iconOnly(values) ? undefined : String(values.label)}</Button>
    </div>
  ),
  Sample: ({ option }) => (
    <Button variant={option as ButtonProps['variant']} iconName={option.includes('icon') ? 'refresh' : undefined} ariaLabel="Atualizar">
      {option.includes('icon') ? undefined : 'Botão'}
    </Button>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Botão é para <b>agir</b>. Para levar a pessoa a outra página, use um Link.
        </>
      }
      sections={[
        { title: 'Um primário por página', good: { caption: 'A ação recomendada se destaca.', node: pair('link', 'Cancelar', 'primary', 'Criar') }, bad: { caption: 'Dois primários competem.', node: pair('primary', 'Cancelar', 'primary', 'Criar') } },
        { title: 'Texto curto', good: { caption: 'Um verbo, com o objeto só se precisar.', node: pair('normal', 'Editar', 'primary', 'Criar fila') }, bad: { caption: 'Frases longas e vagas.', node: pair('normal', 'Clique para editar', 'primary', 'OK') } },
      ]}
      tips={[
        'Não esconda a ação indisponível: desative e diga o motivo com disabledReason.',
        'Em formulários com vários campos, deixe o enviar ativo e valide ao clicar.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button'],
      body: jsx(
        'Button',
        [
          str('variant', v.variant, 'normal'),
          iconOnly(v) && !v.iconName ? { key: 'variant', text: 'iconName="refresh"' } : str('iconName', v.iconName, ''),
          str('iconAlign', v.iconAlign, 'left'),
          flag('loading', v.loading),
          flag('disabled', v.disabled),
          raw('reason', v.disabled && v.reason, `disabledReason={${JSON.stringify(v.reason)}}`),
          flag('external', v.external),
          raw('external', v.external, 'href="https://cloudscape.design/"'),
          flag('fullWidth', v.fullWidth),
          raw('label', iconOnly(v), `ariaLabel={${JSON.stringify(v.label)}}`),
        ],
        iconOnly(v) ? undefined : [text('label', v.label)],
      ),
    }),
  props: propTable<ButtonProps>()([
    { name: 'variant', type: "'primary' | 'normal' | 'link' | 'icon' | 'inline-icon' | 'inline-link'", default: "'normal'", description: 'Peso visual.' },
    { name: 'iconName', type: 'IconProps.Name', default: '—', description: 'Ícone do sistema.' },
    { name: 'iconAlign', type: "'left' | 'right'", default: "'left'", description: 'Lado do ícone.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Mostra o indicador e bloqueia o clique.' },
    { name: 'loadingText', type: 'string', default: '—', description: 'Texto lido enquanto carrega.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
    { name: 'disabledReason', type: 'ReactNode', default: '—', description: 'Explica por que está desativado.' },
    { name: 'href', type: 'string', default: '—', description: 'Faz o botão navegar.' },
    { name: 'external', type: 'boolean', default: 'false', description: 'Ícone e abertura em nova aba.' },
    { name: 'fullWidth', type: 'boolean', default: '—', description: 'Ocupa a largura disponível.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome para o leitor de tela; obrigatório sem texto.' },
    { name: 'onClick', type: '({ detail }) => void', default: '—', description: 'Chamado ao clicar.' },
  ]),
}

export default doc
