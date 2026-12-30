import { DownloadOutlined } from '@ant-design/icons'
import { Button, type ButtonProps } from 'antd'
import { flag, jsx, propTable, raw, str, text } from '../../code'
import { bool, choice, select, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, sizeControl, sizeDoc } from '../kit'

const types = {
  primary: 'A ação principal da área. No máximo um por seção.',
  default: 'Ações sem prioridade entre si. É o padrão.',
  dashed: 'Para acrescentar algo, como "Adicionar linha".',
  text: 'A ação mais discreta, sem fundo nem borda.',
  link: 'Aparência de link, para ir a outro lugar.',
}

const toProps = (v: Values): ButtonProps => ({
  type: v.type as ButtonProps['type'],
  color: (v.color || undefined) as ButtonProps['color'],
  variant: (v.color ? v.variant : undefined) as ButtonProps['variant'],
  size: v.size as ButtonProps['size'],
  shape: v.shape as ButtonProps['shape'],
  icon: v.icon || v.shape === 'circle' ? <DownloadOutlined /> : undefined,
  iconPlacement: v.iconPlacement as ButtonProps['iconPlacement'],
  danger: v.danger as boolean,
  ghost: v.ghost as boolean,
  block: v.block as boolean,
  loading: v.loading as boolean,
  disabled: v.disabled as boolean,
})

const pair = (first: [string, ButtonProps], second: [string, ButtonProps]) => (
  <div className="row">
    <Button {...second[1]}>{second[0]}</Button>
    <Button {...first[1]}>{first[0]}</Button>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    variant('type', 'Tipo', 'primary', types),
    txt('label', 'Texto', 'Exportar relatório', { prop: 'children' }),
    select(
      'color',
      'Cor própria',
      '',
      [
        ['', 'A do tipo'],
        ['primary', 'Primária'],
        ['danger', 'Perigo'],
        ['blue', 'Azul'],
        ['purple', 'Roxo'],
        ['cyan', 'Ciano'],
        ['green', 'Verde'],
        ['magenta', 'Magenta'],
        ['orange', 'Laranja'],
        ['gold', 'Ouro'],
      ],
      { hint: 'Com uma cor, color e variant valem no lugar de type.' },
    ),
    choice(
      'variant',
      'Preenchimento',
      'solid',
      [
        ['solid', 'Cheio'],
        ['outlined', 'Borda'],
        ['filled', 'Suave'],
        ['text', 'Texto'],
      ],
      { hint: 'Só tem efeito quando há uma cor própria.' },
    ),
    sizeControl(),
    choice('shape', 'Formato', 'default', [
      ['default', 'Padrão'],
      ['round', 'Pílula', 'Pontas totalmente redondas.'],
      ['circle', 'Círculo', 'Só o ícone: dê um aria-label.'],
    ]),
    bool('icon', 'Ícone'),
    choice('iconPlacement', 'Lado do ícone', 'start', [
      ['start', 'Antes'],
      ['end', 'Depois'],
    ]),
    bool('danger', 'Perigo', false, { hint: 'Para excluir, revogar e outras ações de risco.' }),
    bool('ghost', 'Fantasma', false, { hint: 'Fundo transparente, para cima de imagens ou cores fortes.' }),
    bool('block', 'Largura total'),
    bool('loading', 'Carregando', false, { hint: 'Mostra o giro e evita envio em dobro.' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <Button {...toProps(values)} aria-label={values.shape === 'circle' ? String(values.label) : undefined}>
      {values.shape === 'circle' ? undefined : String(values.label)}
    </Button>
  ),
  Sample: ({ option }) => (
    <Button type={option as ButtonProps['type']} size="small">
      Botão
    </Button>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Botão dispara uma <b>ação</b>. O antd separa cinco tipos pela ênfase, mais as marcas de perigo, fantasma, carregando e
          desativado.
        </>
      }
      sections={[
        {
          title: 'Um principal por área',
          good: { caption: 'Só a ação esperada leva o preenchimento.', node: pair(['Salvar', { type: 'primary' }], ['Cancelar', {}]) },
          bad: { caption: 'Dois principais disputam a atenção.', node: pair(['Salvar', { type: 'primary' }], ['Cancelar', { type: 'primary' }]) },
        },
        {
          title: 'Ação destrutiva',
          good: { caption: 'Perigo e um verbo que diz o que some.', node: pair(['Excluir projeto', { type: 'primary', danger: true }], ['Manter', {}]) },
          bad: { caption: '"OK" não avisa que algo será apagado.', node: pair(['OK', { type: 'primary' }], ['Cancelar', {}]) },
        },
      ]}
      tips={[
        'Ordem das props que a documentação sugere: tipo, formato, tamanho, carregando e desativado.',
        'Botão só com ícone precisa de aria-label.',
        'Para navegar, passe href: o Button vira um link de verdade.',
      ]}
    />
  ),
  code: (v) => {
    const icon = v.icon || v.shape === 'circle'
    return example({
      imports: ['Button'],
      extraImports: [icons(!!icon && 'DownloadOutlined')],
      body: jsx(
        'Button',
        [
          !v.color && str('type', v.type, 'default'),
          str('color', v.color, ''),
          !!v.color && { key: 'variant', text: `variant="${v.variant}"` },
          str('size', v.size, 'medium'),
          str('shape', v.shape, 'default'),
          raw('icon', icon, 'icon={<DownloadOutlined />}'),
          !!icon && str('iconPlacement', v.iconPlacement, 'start'),
          flag('danger', v.danger),
          flag('ghost', v.ghost),
          flag('block', v.block),
          flag('loading', v.loading),
          flag('disabled', v.disabled),
          raw('label', v.shape === 'circle', `aria-label=${JSON.stringify(v.label)}`),
        ],
        v.shape === 'circle' ? undefined : [text('label', v.label)],
      ),
    })
  },
  props: propTable<ButtonProps>()([
    { name: 'type', type: "'primary' | 'default' | 'dashed' | 'text' | 'link'", default: "'default'", description: 'Atalho que combina cor e preenchimento.' },
    { name: 'color', type: "'default' | 'primary' | 'danger' | cor predefinida", default: '—', description: 'Cor do botão; tem prioridade sobre type.' },
    { name: 'variant', type: "'outlined' | 'dashed' | 'solid' | 'filled' | 'text' | 'link'", default: "'outlined'", description: 'Preenchimento, junto com color.' },
    sizeDoc,
    { name: 'shape', type: "'default' | 'circle' | 'round'", default: "'default'", description: 'Contorno do botão.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone do botão.' },
    { name: 'iconPlacement', type: "'start' | 'end'", default: "'start'", description: 'De que lado o ícone fica.' },
    { name: 'danger', type: 'boolean', default: 'false', description: 'Marca uma ação de risco.' },
    { name: 'ghost', type: 'boolean', default: 'false', description: 'Fundo transparente.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa a largura do contêiner.' },
    { name: 'loading', type: 'boolean | { delay, icon }', default: 'false', description: 'Indicador de espera.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
    { name: 'href', type: 'string', default: '—', description: 'Transforma o botão em link.' },
    { name: 'htmlType', type: "'button' | 'submit' | 'reset'", default: "'button'", description: 'O type nativo, para formulários.' },
  ]),
}

export default doc
