import { useState } from 'react'
import { Badge } from '@astryxdesign/core/Badge'
import { Banner, type BannerProps } from '@astryxdesign/core/Banner'
import { Button } from '@astryxdesign/core/Button'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [round, setRound] = useState(0)
  return (
    <div style={{ width: '100%', maxWidth: 520, display: 'grid', gap: 8, justifyItems: 'start' }}>
      <div style={{ width: '100%' }}>
        <Banner
          key={round}
          status={values.status as BannerProps['status']}
          title={String(values.title)}
          description={String(values.description) || undefined}
          container={values.container as BannerProps['container']}
          isDismissable={values.isDismissable as boolean}
          dismissLabel="Fechar aviso"
          endContent={values.endContent ? <Button label="Ver detalhes" size="sm" /> : undefined}
        >
          {values.children ? <p>Endereço sem número e CEP incompleto.</p> : undefined}
        </Banner>
      </div>
      {values.isDismissable ? <Button label="Mostrar de novo" size="sm" variant="ghost" onClick={() => setRound(round + 1)} /> : null}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    variant('status', 'Gravidade', 'info', { info: 'Novidade.', warning: 'Cuidado.', error: 'Problema.', success: 'Confirmação.' }),
    txt('title', 'Título', 'Manutenção no domingo'),
    txt('description', 'Descrição', 'O painel fica fora do ar das 2h às 3h.'),
    choice('container', 'Moldura', 'card', [['card', 'Cartão'], ['section', 'Faixa']]),
    bool('isDismissable', 'Pode fechar'),
    bool('endContent', 'Ação'),
    bool('children', 'Detalhes abaixo'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Sample: ({ option }) => <Badge variant={option as BannerProps['status']} label="!" />,
  Usage: () => (
    <Usage
      intro={<>Banner é um <b>aviso que fica</b> no alto da página ou de uma seção até ser resolvido.</>}
      sections={[
        {
          title: 'O título diz o que é',
          good: { caption: 'Curto e claro, sem depender da cor.', node: <Banner status="error" title="Pagamento recusado" /> },
          bad: { caption: 'Vago e comprido.', node: <Banner status="error" title="Houve um problema ao tentarmos processar a sua solicitação mais recente" /> },
        },
      ]}
      tips={['Recado que some sozinho é Toast.', 'Erros ficam até serem corrigidos; informações podem fechar.', 'O Banner não anuncia sozinho: para resultados assíncronos, anuncie você.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Banner', ...(v.endContent ? ['Button'] : [])],
      body: jsx(
        'Banner',
        [
          str('status', v.status),
          str('title', v.title),
          str('description', v.description, ''),
          str('container', v.container, 'card'),
          flag('isDismissable', v.isDismissable),
          !!v.isDismissable && line('dismissLabel="Fechar aviso"', 'isDismissable'),
          flag('endContent', v.endContent, 'endContent={<Button label="Ver detalhes" size="sm" />}'),
        ],
        v.children ? [line('<p>Endereço sem número e CEP incompleto.</p>', 'children')] : undefined,
      ),
    }),
  props: propTable<BannerProps>()([
    { name: 'status', type: "'info' | 'warning' | 'error' | 'success'", default: '—', description: 'Ícone e cor.' },
    { name: 'title', type: 'ReactNode', default: '—', description: 'Cabeçalho.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Explicação.' },
    { name: 'container', type: "'card' | 'section'", default: "'card'", description: 'Cartão ou faixa inteira.' },
    { name: 'isDismissable', type: 'boolean', default: 'false', description: 'Botão de fechar.' },
    { name: 'onDismiss', type: '() => void', default: '—', description: 'Ao fechar.' },
    { name: 'dismissLabel', type: 'string', default: '—', description: 'Nome do botão de fechar.' },
    { name: 'endContent', type: 'ReactNode', default: '—', description: 'Ações.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo abaixo do cabeçalho.' },
    { name: 'collapsible', type: 'boolean | objeto', default: 'true', description: 'Se o conteúdo recolhe.' },
  ]),
}

export default doc
