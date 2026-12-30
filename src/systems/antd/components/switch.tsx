import { CheckOutlined, CloseOutlined } from '@ant-design/icons'
import { Switch, type SwitchProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, icons } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Notificações por e-mail', { prop: false }),
    choice('inside', 'Dentro da chave', 'nada', [
      ['nada', 'Nada'],
      ['texto', 'Texto', 'Palavras curtas para os dois estados.'],
      ['icone', 'Ícone'],
    ], { prop: 'checkedChildren' }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    bool('loading', 'Salvando', false, { prop: 'loading' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => (
    <label className="row">
      <Switch
        defaultChecked
        size={v.size as SwitchProps['size']}
        loading={v.loading as boolean}
        disabled={v.disabled as boolean}
        checkedChildren={v.inside === 'texto' ? 'sim' : v.inside === 'icone' ? <CheckOutlined /> : undefined}
        unCheckedChildren={v.inside === 'texto' ? 'não' : v.inside === 'icone' ? <CloseOutlined /> : undefined}
      />
      {String(v.label)}
    </label>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Liga e desliga algo que passa a valer <b>na hora</b>. Se só valer ao enviar um formulário, use Checkbox.
        </>
      }
      sections={[
        {
          title: 'Rótulo',
          good: { caption: 'Nomeia o que está ligado.', node: <label className="row"><Switch defaultChecked /> Modo silencioso</label> },
          bad: { caption: 'Pergunta ou verbo deixam o estado ambíguo.', node: <label className="row"><Switch /> Desativar o som?</label> },
        },
      ]}
      tips={['Enquanto a mudança é salva, mostre loading.', 'No Form.Item, use valuePropName="checked".']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Switch'],
      extraImports: [icons(v.inside === 'icone' && 'CheckOutlined', v.inside === 'icone' && 'CloseOutlined')],
      body: [
        line('<label>'),
        ...jsx('Switch', [
          line('defaultChecked'),
          str('size', v.size, 'medium'),
          v.inside === 'texto' && { key: 'inside', text: 'checkedChildren="sim"' },
          v.inside === 'texto' && { key: 'inside', text: 'unCheckedChildren="não"' },
          v.inside === 'icone' && { key: 'inside', text: 'checkedChildren={<CheckOutlined />}' },
          v.inside === 'icone' && { key: 'inside', text: 'unCheckedChildren={<CloseOutlined />}' },
          flag('loading', v.loading),
          flag('disabled', v.disabled),
        ]).map((l) => ({ ...l, text: `  ${l.text}` })),
        line(`  ${String(v.label).replace(/[<>{}&]/g, '')}`, 'label'),
        line('</label>'),
      ],
    }),
  props: propTable<SwitchProps>()([
    { name: 'checked', type: 'boolean', default: 'false', description: 'Ligado (controlado).' },
    { name: 'defaultChecked', type: 'boolean', default: 'false', description: 'Estado inicial.' },
    { name: 'checkedChildren', type: 'ReactNode', default: '—', description: 'Conteúdo quando ligado.' },
    { name: 'unCheckedChildren', type: 'ReactNode', default: '—', description: 'Conteúdo quando desligado.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Tamanho.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Aguardando resposta.' },
    { name: 'onChange', type: '(ligado, evento) => void', default: '—', description: 'Ligou ou desligou.' },
    disabledDoc,
  ]),
}

export default doc
