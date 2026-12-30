import { BrButton, type BrButtonProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, raw, str, text } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const emphasis = {
  primary: 'A ação principal da tela. Uma só.',
  secondary: 'Ações importantes que acompanham a principal, como "Voltar".',
  tertiary: 'A de menor ênfase: sem contorno, para "Cancelar" e ações de apoio.',
}

const toProps = (v: Values): BrButtonProps => ({
  primary: v.emphasis === 'primary',
  secondary: v.emphasis === 'secondary',
  size: v.size === 'medium' ? undefined : (v.size as BrButtonProps['size']),
  icon: v.icon || v.circle ? 'plus' : undefined,
  circle: v.circle as boolean,
  loading: v.loading as boolean,
  disabled: v.disabled as boolean,
  block: v.block as boolean,
})

const pair = (first: [string, BrButtonProps], second: [string, BrButtonProps]) => (
  <div className="row">
    <BrButton {...second[1]}>{second[0]}</BrButton>
    <BrButton {...first[1]}>{first[0]}</BrButton>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    variant('emphasis', 'Ênfase', 'primary', emphasis),
    txt('label', 'Texto', 'Enviar solicitação', { prop: 'children' }),
    choice('size', 'Tamanho', 'medium', [
      ['small', 'P', '32px, para barras e tabelas.'],
      ['medium', 'M', '40px, o padrão.'],
      ['large', 'G', '48px, para telas de toque e chamadas principais.'],
    ]),
    bool('icon', 'Ícone', false, { hint: 'Nome de um ícone do Font Awesome, antes do texto.' }),
    bool('circle', 'Só o ícone (circular)', false, { hint: 'Sem texto visível; dê um aria-label.' }),
    bool('loading', 'Carregando'),
    bool('block', 'Largura total'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <BrButton {...toProps(values)} aria-label={values.circle ? String(values.label) : undefined}>
      {values.circle ? undefined : String(values.label)}
    </BrButton>
  ),
  Sample: ({ option }) => (
    <BrButton primary={option === 'primary'} secondary={option === 'secondary'} size="small">
      Botão
    </BrButton>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Botão é para <b>agir</b>: enviar, salvar, excluir. Para levar a outra página, use um link.
        </>
      }
      sections={[
        {
          title: 'Hierarquia',
          good: { caption: 'Um primário, à direita, e o de apoio sem peso.', node: pair(['Enviar', { primary: true }], ['Cancelar', {}]) },
          bad: { caption: 'Dois primários disputam atenção.', node: pair(['Enviar', { primary: true }], ['Cancelar', { primary: true }]) },
        },
        {
          title: 'Texto',
          good: { caption: 'Diz o que acontece ao clicar.', node: pair(['Agendar atendimento', { primary: true }], ['Voltar', { secondary: true }]) },
          bad: { caption: '"Clique aqui" não diz nada fora de contexto.', node: pair(['Clique aqui', { primary: true }], ['Ok', { secondary: true }]) },
        },
      ]}
      tips={['Botão circular só com ícone precisa de aria-label.', 'Em formulários, deixe o botão ativo e mostre o erro ao enviar; botão desativado não explica o motivo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrButton'],
      body: jsx(
        'BrButton',
        [
          raw('emphasis', v.emphasis !== 'tertiary', String(v.emphasis)),
          str('size', v.size, 'medium'),
          raw('icon', v.icon || v.circle, 'icon="plus"'),
          flag('circle', v.circle),
          flag('loading', v.loading),
          flag('block', v.block),
          flag('disabled', v.disabled),
          raw('label', v.circle, `aria-label=${JSON.stringify(v.label)}`),
        ],
        v.circle ? undefined : [text('label', v.label)],
      ),
    }),
  props: propTable<BrButtonProps>()([
    { name: 'primary', type: 'boolean', default: 'false', description: 'Fundo cheio: a ação principal.' },
    { name: 'secondary', type: 'boolean', default: 'false', description: 'Contorno. Sem primary nem secondary, o botão é terciário.' },
    { name: 'size', type: "'small' | 'large'", default: '— (médio)', description: 'Altura do botão.' },
    { name: 'icon', type: 'string', default: '—', description: 'Ícone do Font Awesome ("plus" ou "fas fa-plus").' },
    { name: 'circle', type: 'boolean', default: 'false', description: 'Botão redondo, só com o ícone.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Troca o conteúdo por um indicador de andamento.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa toda a largura.' },
    { name: 'inverted', type: 'boolean', default: 'false', description: 'Versão para fundo escuro.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
    { name: 'dropdownItems', type: 'ReactNode', default: '—', description: 'Itens de um menu que o botão abre.' },
  ]),
}

export default doc
