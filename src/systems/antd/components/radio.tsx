import { Radio, type RadioGroupProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { type Size, disabledDoc, example, lines, sizeControl, sizeDoc } from '../kit'

const options = ['Boleto', 'Pix', 'Cartão']

const doc: ComponentDoc = {
  controls: [
    choice('optionType', 'Aparência', 'default', [
      ['default', 'Círculos'],
      ['button', 'Botões', 'Opções curtas lado a lado, como um seletor de visão.'],
    ]),
    choice('buttonStyle', 'Estilo do botão', 'outline', [['outline', 'Contorno'], ['solid', 'Cheio']]),
    bool('vertical', 'Em coluna'),
    bool('block', 'Largura total'),
    sizeControl(),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => (
    <div className="an-wide" style={{ display: 'flex', justifyContent: 'center' }}>
      <Radio.Group
        aria-label="Forma de pagamento"
        defaultValue="Boleto"
        options={options}
        optionType={v.optionType as RadioGroupProps['optionType']}
        buttonStyle={v.buttonStyle as RadioGroupProps['buttonStyle']}
        vertical={v.vertical as boolean}
        block={v.block as boolean}
        size={v.size as Size}
        disabled={v.disabled as boolean}
        style={v.block ? { width: '100%' } : undefined}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Escolha <b>única</b> com todas as opções à vista, o que ajuda a comparar. Por isso, poucas.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Menos de cinco opções: rádio.', node: <Radio.Group defaultValue="m" options={[{ value: 'm', label: 'Mensal' }, { value: 'a', label: 'Anual' }]} /> },
          bad: {
            caption: 'Listas longas pedem Select.',
            node: <Radio.Group vertical options={['Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Goiás']} />,
          },
        },
      ]}
      tips={['Prefira Radio.Group com options a filhos soltos.', 'Marque uma opção por padrão quando houver uma escolha segura.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Radio'],
      setup: lines("const options = ['Boleto', 'Pix', 'Cartão']", ''),
      body: jsx('Radio.Group', [
        line('defaultValue="Boleto"'),
        line('options={options}'),
        str('optionType', v.optionType, 'default'),
        str('buttonStyle', v.buttonStyle, 'outline'),
        flag('vertical', v.vertical),
        flag('block', v.block),
        str('size', v.size, 'medium'),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<RadioGroupProps>()([
    { name: 'options', type: 'string[] | { label, value, disabled }[]', default: '—', description: 'As opções.' },
    { name: 'value', type: 'any', default: '—', description: 'Escolha controlada.' },
    { name: 'optionType', type: "'default' | 'button'", default: "'default'", description: 'Círculo ou botão.' },
    { name: 'buttonStyle', type: "'outline' | 'solid'", default: "'outline'", description: 'Estilo dos botões.' },
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Empilha as opções.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa a largura.' },
    { name: 'name', type: 'string', default: 'gerado', description: 'Nome dos inputs.' },
    { name: 'onChange', type: '(e) => void', default: '—', description: 'Trocou a escolha.' },
    sizeDoc,
    disabledDoc,
  ]),
}

export default doc
