import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons'
import { Statistic, theme, type StatisticProps } from 'antd'
import { useState } from 'react'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const { token } = theme.useToken()
  const [deadline] = useState(() => Date.now() + 90 * 60 * 1000)
  if (v.mode === 'timer') return <Statistic.Timer type="countdown" title={String(v.title)} value={deadline} format="HH:mm:ss" />
  return (
    <Statistic
      title={String(v.title)}
      value={Number(v.value)}
      precision={Number(v.precision)}
      groupSeparator="."
      decimalSeparator=","
      prefix={v.trend === 'up' ? <ArrowUpOutlined aria-label="Alta" /> : v.trend === 'down' ? <ArrowDownOutlined aria-label="Queda" /> : undefined}
      suffix={String(v.suffix) || undefined}
      loading={v.loading as boolean}
      styles={{ content: { color: v.trend === 'up' ? token.colorSuccessText : v.trend === 'down' ? token.colorErrorText : undefined } }}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Formato', 'number', [['number', 'Número'], ['timer', 'Contagem regressiva']], { prop: 'componente' }),
    txt('title', 'Título', 'Vendas no mês'),
    range('value', 'Valor', 112893, [0, 2000000, 1]),
    range('precision', 'Casas decimais', 0, [0, 3, 1]),
    txt('suffix', 'Sufixo', 'pedidos'),
    choice('trend', 'Tendência', '', [['', 'Nenhuma'], ['up', 'Alta'], ['down', 'Queda']], { prop: 'prefix' }),
    bool('loading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Destaca um número com seu rótulo, como num painel de indicadores.</>}
      sections={[
        {
          title: 'Número com contexto',
          good: { caption: 'Rótulo, unidade e período.', node: <Statistic title="Entregas hoje" value={48} suffix="de 52" /> },
          bad: { caption: 'Um número solto não diz nada.', node: <Statistic value={48} /> },
        },
      ]}
      tips={['No Brasil: groupSeparator="." e decimalSeparator=",".', 'Cor de alta ou queda sempre com ícone ou texto junto.']}
    />
  ),
  code: (v) => {
    if (v.mode === 'timer') {
      return example({
        imports: ['Statistic'],
        setup: [line('const fim = Date.now() + 90 * 60 * 1000', 'mode'), line('')],
        body: jsx('Statistic.Timer', [{ key: 'mode', text: 'type="countdown"' }, str('title', v.title, ''), line('value={fim}')]),
      })
    }
    return example({
      imports: ['Statistic'],
      extraImports: [v.trend === 'up' && icons('ArrowUpOutlined'), v.trend === 'down' && icons('ArrowDownOutlined')],
      body: jsx('Statistic', [
        str('title', v.title, ''),
        line(`value={${v.value}}`, 'value'),
        num('precision', v.precision, 0),
        line('groupSeparator="."'),
        line('decimalSeparator=","'),
        v.trend === 'up' && { key: 'trend', text: 'prefix={<ArrowUpOutlined aria-label="Alta" />}' },
        v.trend === 'down' && { key: 'trend', text: 'prefix={<ArrowDownOutlined aria-label="Queda" />}' },
        str('suffix', v.suffix, ''),
        flag('loading', v.loading),
      ]),
    })
  },
  props: propTable<StatisticProps>()([
    { name: 'value', type: 'string | number', default: '0', description: 'O número.' },
    { name: 'title', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'precision', type: 'number', default: '—', description: 'Casas decimais.' },
    { name: 'groupSeparator', type: 'string', default: "','", description: 'Separador de milhar.' },
    { name: 'decimalSeparator', type: 'string', default: "'.'", description: 'Separador decimal.' },
    { name: 'prefix', type: 'ReactNode', default: '—', description: 'Antes do valor.' },
    { name: 'suffix', type: 'ReactNode', default: '—', description: 'Depois do valor.' },
    { name: 'formatter', type: '(valor) => ReactNode', default: '—', description: 'Formatação própria.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Carregando.' },
  ]),
}

export default doc
