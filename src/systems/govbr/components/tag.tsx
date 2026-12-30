import type { ComponentProps } from 'react'
import { BrTag } from '@govbr-ds/react-components'
import { jsx, propTable, str } from '../../code'
import { choice, select, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type TagProps = ComponentProps<typeof BrTag>

const types = {
  text: 'Classifica ou descreve um item.',
  icon: 'Só ícone, com a cor passando o sentido; acompanhe de texto ou título.',
  status: 'Um ponto colorido ao lado do rótulo, para situação de algo.',
  count: 'Um número, como mensagens não lidas. Acima de 999 vira "999+".',
  interaction: 'Selecionável: liga e desliga um filtro.',
}

const toProps = (v: Values): TagProps => ({
  type: v.type as TagProps['type'],
  color: v.color as TagProps['color'],
  size: v.size as TagProps['size'],
  value: v.type === 'count' ? '12' : String(v.value),
  icon: v.type === 'icon' || v.type === 'interaction' ? 'fas fa-bolt' : undefined,
})

const doc: ComponentDoc = {
  controls: [
    variant('type', 'Tipo', 'text', types),
    txt('value', 'Texto', 'Em análise'),
    select('color', 'Cor', 'primary-default', [
      ['primary-default', 'Azul (primária)'],
      ['success', 'Sucesso'],
      ['warning', 'Alerta'],
      ['danger', 'Erro'],
      ['info', 'Informação'],
      ['secondary-07', 'Cinza'],
      ['support-01', 'Apoio 1'],
      ['support-04', 'Apoio 4'],
    ]),
    choice('size', 'Tamanho', 'medium', [
      ['small', 'P'],
      ['medium', 'M'],
      ['large', 'G'],
    ]),
  ],
  Preview: ({ values }) => <BrTag {...toProps(values)} />,
  Sample: ({ option }) => <BrTag type={option as TagProps['type']} value={option === 'count' ? '12' : 'Tag'} icon={option === 'icon' || option === 'interaction' ? 'fas fa-bolt' : undefined} size="small" />,
  Usage: () => (
    <Usage
      intro={
        <>
          Tag é um <b>rótulo curto</b>: situação, categoria ou quantidade. Não é botão.
        </>
      }
      sections={[
        {
          title: 'Texto e cor',
          good: {
            caption: 'A palavra diz a situação; a cor só reforça.',
            node: (
              <div className="row">
                <BrTag type="text" value="Aprovado" color="success" />
                <BrTag type="text" value="Recusado" color="danger" />
              </div>
            ),
          },
          bad: {
            caption: 'Só a cor: quem não distingue verde de vermelho fica sem saber.',
            node: (
              <div className="row">
                <BrTag type="text" value="Pedido" color="success" />
                <BrTag type="text" value="Pedido" color="danger" />
              </div>
            ),
          },
        },
      ]}
      tips={['Use uma ou duas palavras.', 'Mantenha o mesmo sentido para cada cor em todo o sistema.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrTag'],
      body: jsx('BrTag', [
        str('type', v.type, 'text'),
        str('value', v.type === 'count' ? '12' : v.value),
        str('color', v.color, 'primary-default'),
        str('size', v.size, 'medium'),
        (v.type === 'icon' || v.type === 'interaction') && { key: 'type', text: 'icon="fas fa-bolt"' },
      ]),
    }),
  props: propTable<TagProps>()([
    { name: 'type', type: "'text' | 'icon' | 'status' | 'count' | 'interaction'", default: "'text'", description: 'Formato da tag.' },
    { name: 'value', type: 'string', default: '—', description: 'Texto ou número exibido.' },
    { name: 'color', type: "'success' | 'warning' | 'danger' | 'info' | 'primary-default' | …", default: "'primary-default'", description: 'Cor da paleta do GOV.BR.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: '—', description: 'Tamanho.' },
    { name: 'icon', type: 'string', default: '—', description: 'Ícone, nos tipos text, icon e interaction.' },
    { name: 'checked', type: 'boolean', default: 'false', description: 'Marcada, no tipo interaction.' },
  ]),
}

export default doc
