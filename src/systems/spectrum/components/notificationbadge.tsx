import { ActionButton, NotificationBadge, type NotificationBadgeProps } from '@react-spectrum/s2'
import Bell from '@react-spectrum/s2/icons/Bell'
import { jsx, line, propTable, str } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const toProps = (v: Values): NotificationBadgeProps => ({ value: v.dot ? undefined : Number(v.value) })

const doc: ComponentDoc = {
  controls: [
    range('value', 'Quantidade', 3, [1, 120, 1], { hint: 'Acima de 99, mostra 99+.' }),
    bool('dot', 'Só o ponto', false, { prop: false, hint: 'Sem value: indica que há novidade.' }),
    sizes('O tamanho é o do botão.', 'M'),
  ],
  Preview: ({ values }) => (
    <ActionButton aria-label="Avisos" size={values.size as Size}>
      <Bell />
      <NotificationBadge {...toProps(values)} />
    </ActionButton>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          NotificationBadge marca um botão que tem <b>novidades</b>: um número ou um ponto no canto.
        </>
      }
      sections={[
        {
          title: 'Nome do botão',
          good: {
            caption: 'O nome acessível diz quantas novidades há.',
            node: (
              <ActionButton aria-label="Avisos, 4 novos">
                <Bell />
                <NotificationBadge value={4} />
              </ActionButton>
            ),
          },
          bad: {
            caption: 'Selo em tudo: nada chama mais atenção que o resto.',
            node: (
              <div style={{ display: 'flex', gap: 8 }}>
                {[2, 14, 120].map((n) => (
                  <ActionButton key={n} aria-label={`Seção com ${n} novidades`}>
                    <Bell />
                    <NotificationBadge value={n} />
                  </ActionButton>
                ))}
              </div>
            ),
          },
        },
      ]}
      tips={['Retire o selo depois que a pessoa vê as novidades; zero não se mostra (o componente recusa o valor 0).', 'Use em poucos lugares: se tudo avisa, nada avisa.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ActionButton', 'NotificationBadge'],
      icons: ['Bell'],
      body: jsx(
        'ActionButton',
        [line('aria-label="Avisos"'), str('size', v.size, 'M')],
        [line('<Bell />'), v.dot ? { key: 'dot', text: '<NotificationBadge />' } : { key: 'value', text: `<NotificationBadge value={${Number(v.value)}} />` }],
      ),
    }),
  props: propTable<NotificationBadgeProps>()([
    { name: 'value', type: 'number | null', default: '—', description: 'Quantidade; sem valor, mostra um ponto.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Texto para leitores de tela.' },
  ]),
}

export default doc
