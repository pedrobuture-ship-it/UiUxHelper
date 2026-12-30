import { HeartFilled } from '@ant-design/icons'
import { Rate, type RateProps } from 'antd'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, icons, plainSizeControl } from '../kit'

const words = ['péssimo', 'ruim', 'regular', 'bom', 'ótimo']

const doc: ComponentDoc = {
  controls: [
    range('count', 'Quantas', 5, [3, 10, 1]),
    choice('character', 'Símbolo', 'star', [['star', 'Estrela'], ['heart', 'Coração'], ['number', 'Número']]),
    plainSizeControl(),
    bool('allowHalf', 'Aceitar metades'),
    bool('allowClear', 'Zerar ao clicar de novo', true),
    bool('tooltips', 'Palavra em cada nota', false, { hint: 'Com 5 estrelas.' }),
    bool('disabled', 'Somente leitura'),
  ],
  Preview: ({ values: v }) => (
    <Rate
      key={`${v.count}-${v.allowHalf}`}
      defaultValue={v.allowHalf ? 2.5 : 3}
      count={Number(v.count)}
      size={v.size as RateProps['size']}
      allowHalf={v.allowHalf as boolean}
      allowClear={v.allowClear as boolean}
      tooltips={v.tooltips ? words : undefined}
      disabled={v.disabled as boolean}
      character={v.character === 'heart' ? <HeartFilled /> : v.character === 'number' ? ({ index }) => (index ?? 0) + 1 : undefined}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Mostra ou recolhe uma <b>avaliação</b> rápida em estrelas.</>}
      sections={[
        {
          title: 'Leitura',
          good: { caption: 'A nota também vem escrita.', node: <span className="row"><Rate disabled allowHalf defaultValue={4.5} /> 4,5 de 5</span> },
          bad: { caption: 'Só estrelas, sem dizer a escala nem o total de avaliações.', node: <Rate disabled defaultValue={4} /> },
        },
      ]}
      tips={['Para resposta de formulário, rotule o que está sendo avaliado.', 'Funciona pelo teclado, com as setas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Rate'],
      extraImports: [icons(v.character === 'heart' && 'HeartFilled')],
      body: jsx('Rate', [
        line(`defaultValue={${v.allowHalf ? 2.5 : 3}}`, 'allowHalf'),
        num('count', v.count, 5),
        str('size', v.size, 'medium'),
        flag('allowHalf', v.allowHalf),
        !v.allowClear && { key: 'allowClear', text: 'allowClear={false}' },
        !!v.tooltips && { key: 'tooltips', text: "tooltips={['péssimo', 'ruim', 'regular', 'bom', 'ótimo']}" },
        v.character === 'heart' && { key: 'character', text: 'character={<HeartFilled />}' },
        v.character === 'number' && { key: 'character', text: 'character={({ index }) => (index ?? 0) + 1}' },
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<RateProps>()([
    { name: 'value', type: 'number', default: '—', description: 'Nota controlada.' },
    { name: 'count', type: 'number', default: '5', description: 'Quantos símbolos.' },
    { name: 'allowHalf', type: 'boolean', default: 'false', description: 'Aceita metades.' },
    { name: 'allowClear', type: 'boolean', default: 'true', description: 'Clicar de novo zera.' },
    { name: 'character', type: 'ReactNode | função', default: '<StarFilled />', description: 'Símbolo.' },
    { name: 'tooltips', type: 'string[]', default: '—', description: 'Dica por nota.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'keyboard', type: 'boolean', default: 'true', description: 'Uso pelo teclado.' },
    { name: 'onChange', type: '(nota) => void', default: '—', description: 'Avaliou.' },
    disabledDoc,
  ]),
}

export default doc
