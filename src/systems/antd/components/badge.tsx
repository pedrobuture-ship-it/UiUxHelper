import { BellOutlined } from '@ant-design/icons'
import { Badge, Button, Card, type BadgeProps } from 'antd'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Formato', 'count', [
      ['count', 'Contador', 'Quantidade de itens novos.'],
      ['dot', 'Ponto', 'Há novidade, sem dizer quantas.'],
      ['status', 'Situação', 'Ponto colorido com texto ao lado.'],
      ['ribbon', 'Fita', 'Destaque no canto de um cartão.'],
    ], { prop: 'componente' }),
    range('count', 'Quantidade', 8, [0, 150, 1]),
    range('overflowCount', 'Máximo exibido', 99, [9, 99, 1], { hint: 'Acima dele aparece "99+".' }),
    bool('showZero', 'Mostrar o zero'),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    select('status', 'Situação', 'processing', [
      ['success', 'Sucesso'],
      ['processing', 'Em andamento'],
      ['default', 'Neutro'],
      ['warning', 'Alerta'],
      ['error', 'Erro'],
    ]),
    txt('text', 'Texto', 'Em análise', { hint: 'Da situação e da fita.' }),
  ],
  Preview: ({ values: v }) => {
    if (v.mode === 'status') return <Badge status={v.status as BadgeProps['status']} text={String(v.text)} />
    if (v.mode === 'ribbon') {
      return (
        <div className="an-field">
          <Badge.Ribbon text={String(v.text)}>
            <Card title="Plano anual" size="small">
              Cobrado uma vez por ano.
            </Card>
          </Badge.Ribbon>
        </div>
      )
    }
    return (
      <Badge
        count={Number(v.count)}
        dot={v.mode === 'dot'}
        overflowCount={Number(v.overflowCount)}
        showZero={v.showZero as boolean}
        size={v.size as BadgeProps['size']}
        title={`${v.count} avisos novos`}
      >
        <Button icon={<BellOutlined />} aria-label={`Avisos: ${v.count} novos`} />
      </Badge>
    )
  },
  Usage: () => (
    <Usage
      intro={<>Marca pequena junto de um ícone ou avatar, em geral para contar o que ainda não foi lido.</>}
      sections={[
        {
          title: 'Atenção na medida',
          good: {
            caption: 'Um contador onde há algo para resolver.',
            node: (
              <Badge count={3}>
                <Button icon={<BellOutlined />} aria-label="3 avisos" />
              </Badge>
            ),
          },
          bad: {
            caption: 'Selo em todo botão: ninguém sabe o que é urgente.',
            node: (
              <span className="row">
                <Badge count={12}><Button>Início</Button></Badge>
                <Badge dot><Button>Ajuda</Button></Badge>
                <Badge count={1}><Button>Sair</Button></Badge>
              </span>
            ),
          },
        },
      ]}
      tips={['Ofereça o número também no texto acessível do botão.', 'Na situação, o texto é obrigatório: cor sozinha não informa.']}
    />
  ),
  code: (v) => {
    if (v.mode === 'status') {
      return example({ imports: ['Badge'], body: jsx('Badge', [{ key: 'status', text: `status="${v.status}"` }, str('text', v.text, '')]) })
    }
    if (v.mode === 'ribbon') {
      return example({
        imports: ['Badge', 'Card'],
        body: jsx('Badge.Ribbon', [str('text', v.text, '')], lines('<Card title="Plano anual">Cobrado uma vez por ano.</Card>')),
      })
    }
    return example({
      imports: ['Badge', 'Button'],
      extraImports: [icons('BellOutlined')],
      body: jsx(
        'Badge',
        [
          line(`count={${v.count}}`, 'count'),
          v.mode === 'dot' && { key: 'mode', text: 'dot' },
          num('overflowCount', v.overflowCount, 99),
          flag('showZero', v.showZero),
          str('size', v.size, 'medium'),
        ],
        lines('<Button icon={<BellOutlined />} aria-label="Avisos" />'),
      ),
    })
  },
  props: propTable<BadgeProps>()([
    { name: 'count', type: 'ReactNode', default: '—', description: 'Número ou conteúdo do selo.' },
    { name: 'dot', type: 'boolean', default: 'false', description: 'Só um ponto.' },
    { name: 'overflowCount', type: 'number', default: '99', description: 'Teto exibido.' },
    { name: 'showZero', type: 'boolean', default: 'false', description: 'Mostra o zero.' },
    { name: 'size', type: "'medium' | 'small'", default: "'medium'", description: 'Tamanho do contador.' },
    { name: 'status', type: "'success' | 'processing' | 'default' | 'error' | 'warning'", default: '—', description: 'Ponto de situação.' },
    { name: 'text', type: 'ReactNode', default: '—', description: 'Texto da situação.' },
    { name: 'color', type: 'string', default: '—', description: 'Cor do ponto ou selo.' },
    { name: 'offset', type: '[x, y]', default: '—', description: 'Ajuste de posição.' },
  ]),
}

export default doc
