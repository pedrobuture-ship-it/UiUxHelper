import { Button, type ButtonProps } from 'tdesign-react'
import { AddIcon, ArrowRightIcon } from 'tdesign-icons-react'
import { flag, jsx, propTable, raw, str, text } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, sizeControl, sizeDoc, themeControl, type Size, type Theme } from '../kit'

const variants = {
  base: 'Fundo cheio: a ação principal da área.',
  outline: 'Só o contorno, para ações de apoio.',
  dashed: 'Contorno tracejado, comum em "adicionar mais um".',
  text: 'Sem caixa: a de menor peso, como "Cancelar".',
}

const toProps = (v: Values): ButtonProps => ({
  variant: v.variant as ButtonProps['variant'],
  theme: v.theme as Theme,
  size: v.size as Size,
  shape: v.shape as ButtonProps['shape'],
  icon: v.icon ? <AddIcon /> : undefined,
  suffix: v.suffix ? <ArrowRightIcon /> : undefined,
  loading: v.loading as boolean,
  disabled: v.disabled as boolean,
  ghost: v.ghost as boolean,
  block: v.block as boolean,
})

const pair = (first: [string, ButtonProps], second: [string, ButtonProps]) => (
  <span className="row">
    <Button {...first[1]}>{first[0]}</Button>
    <Button {...second[1]}>{second[0]}</Button>
  </span>
)

const doc: ComponentDoc = {
  controls: [
    variant('variant', 'Variante', 'base', variants),
    themeControl('primary'),
    txt('label', 'Texto', 'Confirmar', { prop: 'children' }),
    sizeControl(),
    choice('shape', 'Forma', 'rectangle', [
      ['rectangle', 'Retângulo', 'O padrão.'],
      ['round', 'Arredondado', 'Pontas em cápsula.'],
      ['square', 'Quadrado', 'Para botão só com ícone.'],
      ['circle', 'Círculo', 'Só ícone, em destaque.'],
    ]),
    bool('icon', 'Ícone antes', false),
    bool('suffix', 'Conteúdo depois', false, { hint: 'A prop suffix aceita ícone ou texto.' }),
    bool('loading', 'Carregando'),
    bool('ghost', 'Fantasma', false, { hint: 'Fundo transparente, para colocar sobre uma cor forte.' }),
    bool('block', 'Largura total'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => {
    const onlyIcon = v.shape === 'square' || v.shape === 'circle'
    const button = (
      <Button {...toProps(v)} {...(onlyIcon && { icon: <AddIcon />, suffix: undefined, 'aria-label': String(v.label) })}>
        {onlyIcon ? undefined : String(v.label)}
      </Button>
    )
    const box = v.block ? <div className="td-field">{button}</div> : button
    return v.ghost ? <div style={{ padding: 16, borderRadius: 8, background: 'var(--td-gray-color-13)', width: v.block ? 332 : undefined, maxWidth: '100%' }}>{box}</div> : box
  },
  Sample: ({ option }) => (
    <Button variant={option as ButtonProps['variant']} theme="primary" size="small">
      Botão
    </Button>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Botão é para <b>disparar uma ação</b>. Para levar a outra página, use um Link.
        </>
      }
      sections={[
        {
          title: 'Uma ação principal',
          good: { caption: 'Um botão de marca e o outro com menos peso.', node: pair(['Enviar', { theme: 'primary' }], ['Cancelar', { variant: 'outline' }]) },
          bad: { caption: 'Dois principais lado a lado: nenhum se destaca.', node: pair(['Enviar', { theme: 'primary' }], ['Salvar rascunho', { theme: 'primary' }]) },
        },
        {
          title: 'Ação que apaga',
          good: { caption: 'O tema de perigo e o verbo dizem o que vai acontecer.', node: pair(['Excluir projeto', { theme: 'danger' }], ['Voltar', { variant: 'text' }]) },
          bad: { caption: '"Sim" não diz o que será feito.', node: pair(['Sim', { theme: 'primary' }], ['Não', { variant: 'outline' }]) },
        },
      ]}
      tips={['A diretriz pede no máximo um botão principal por página e espaço entre botões vizinhos.', 'Faltando espaço, agrupe as ações de apoio num Dropdown.', 'Botão só com ícone precisa de aria-label.']}
    />
  ),
  code: (v) => {
    const onlyIcon = v.shape === 'square' || v.shape === 'circle'
    const icon = v.icon || onlyIcon
    const suffix = v.suffix && !onlyIcon
    return example({
      imports: ['Button'],
      extraImports: [icons(!!icon && 'AddIcon', !!suffix && 'ArrowRightIcon')],
      body: jsx(
        'Button',
        [
          str('variant', v.variant, 'base'),
          str('theme', v.theme, 'default'),
          str('size', v.size, 'medium'),
          str('shape', v.shape, 'rectangle'),
          raw(v.icon ? 'icon' : 'shape', icon, 'icon={<AddIcon />}'),
          raw('suffix', suffix, 'suffix={<ArrowRightIcon />}'),
          flag('loading', v.loading),
          flag('ghost', v.ghost),
          flag('block', v.block),
          flag('disabled', v.disabled),
          raw('label', onlyIcon, `aria-label=${JSON.stringify(v.label)}`),
        ],
        onlyIcon ? undefined : [text('label', v.label)],
      ),
    })
  },
  props: propTable<ButtonProps>()([
    { name: 'variant', type: "'base' | 'outline' | 'dashed' | 'text'", default: "'base'", description: 'Desenho do botão.' },
    { name: 'theme', type: "'default' | 'primary' | 'success' | 'warning' | 'danger'", default: "'default'", description: 'Cor conforme o papel da ação.' },
    sizeDoc,
    { name: 'shape', type: "'rectangle' | 'square' | 'round' | 'circle'", default: "'rectangle'", description: 'Forma.' },
    { name: 'icon', type: 'TElement', default: '—', description: 'Ícone antes do texto.' },
    { name: 'suffix', type: 'TElement', default: '—', description: 'Conteúdo depois do texto.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Mostra o giro de carregamento.' },
    { name: 'ghost', type: 'boolean', default: 'false', description: 'Versão vazada para fundos coloridos.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa a largura toda.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Impede o clique.' },
    { name: 'href', type: 'string', default: "''", description: 'Com endereço, é renderizado como <a>.' },
    { name: 'type', type: "'button' | 'submit' | 'reset'", default: "'button'", description: 'Tipo nativo, para formulários.' },
    { name: 'onClick', type: '(e) => void', default: '—', description: 'Clique.' },
  ]),
}

export default doc
