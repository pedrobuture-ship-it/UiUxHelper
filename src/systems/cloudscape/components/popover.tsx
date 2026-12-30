import Popover, { type PopoverProps } from '@cloudscape-design/components/popover'
import StatusIndicator from '@cloudscape-design/components/status-indicator'
import { propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, opt } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <Popover
      position={values.position as PopoverProps['position']}
      size={values.size as PopoverProps['size']}
      triggerType={values.triggerType as PopoverProps['triggerType']}
      header={opt(values.header)}
      dismissButton={!!values.dismissButton && !!values.header}
      dismissAriaLabel="Fechar"
      fixedWidth={values.fixedWidth as boolean}
      content={String(values.content)}
    >
      {values.triggerType === 'custom' ? <StatusIndicator type="warning">Atenção</StatusIndicator> : 'Retenção'}
    </Popover>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('position', 'Posição', 'right', [
      ['right', 'Direita', 'O padrão.'],
      ['top', 'Acima', 'Sobre o gatilho.'],
      ['bottom', 'Abaixo', 'Sob o gatilho.'],
      ['left', 'Esquerda', 'Antes do gatilho.'],
    ]),
    choice('size', 'Tamanho', 'medium', [
      ['small', 'Pequeno', 'Uma frase.'],
      ['medium', 'Médio', 'O padrão.'],
      ['large', 'Grande', 'Mais conteúdo.'],
    ]),
    choice('triggerType', 'Gatilho', 'text', [
      ['text', 'Texto', 'Sublinhado pontilhado.'],
      ['text-inline', 'No texto', 'Dentro de uma frase.'],
      ['custom', 'Próprio', 'Qualquer elemento.'],
    ]),
    txt('header', 'Título', 'Retenção'),
    txt('content', 'Conteúdo', 'Prazo em que uma mensagem fica guardada.'),
    bool('dismissButton', 'Botão de fechar', true, { hint: 'Só com título, como o componente recomenda.' }),
    bool('fixedWidth', 'Largura fixa'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Informação <b>complementar sob demanda</b>, aberta por clique. A tarefa precisa poder ser feita sem lê-la.
        </>
      }
      sections={[
        {
          title: 'Conteúdo',
          good: { caption: 'Uma explicação curta.', node: <Demo values={{ position: 'right', size: 'medium', triggerType: 'text', header: 'Retenção', content: 'Prazo em que a mensagem fica guardada.', dismissButton: true }} /> },
          bad: { caption: 'Algo obrigatório não pode ficar escondido.', node: <Demo values={{ position: 'right', size: 'medium', triggerType: 'text', content: 'Sem este passo a fila não é criada.' }} /> },
        },
      ]}
      tips={['Se houver links ou botões dentro, mantenha o botão de fechar.', 'Para um rótulo de ícone, use Tooltip.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Popover', ...(v.triggerType === 'custom' ? ['StatusIndicator'] : [])],
      body: [
        '<Popover',
        on('position', v.position !== 'right', `  position="${v.position}"`),
        on('size', v.size !== 'medium', `  size="${v.size}"`),
        on('triggerType', v.triggerType !== 'text', `  triggerType="${v.triggerType}"`),
        on('header', v.header, `  header={${JSON.stringify(v.header)}}`),
        on(v.header ? 'dismissButton' : 'header', !v.dismissButton || !v.header, '  dismissButton={false}'),
        on('dismissButton', v.dismissButton && v.header, '  dismissAriaLabel="Fechar"'),
        on('fixedWidth', v.fixedWidth, '  fixedWidth'),
        `  content={${JSON.stringify(v.content)}}`,
        '>',
        v.triggerType === 'custom' ? '  <StatusIndicator type="warning">Atenção</StatusIndicator>' : '  Retenção',
        '</Popover>',
      ],
    }),
  props: propTable<PopoverProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O gatilho.' },
    { name: 'content', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
    { name: 'header', type: 'string', default: '—', description: 'Título.' },
    { name: 'position', type: "'right' | 'top' | 'bottom' | 'left'", default: "'right'", description: 'Lado preferido.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Largura máxima.' },
    { name: 'triggerType', type: "'text' | 'text-inline' | 'custom'", default: "'text'", description: 'Aparência do gatilho.' },
    { name: 'dismissButton', type: 'boolean', default: 'true', description: 'Botão de fechar.' },
    { name: 'dismissAriaLabel', type: 'string', default: '—', description: 'Nome do botão.' },
    { name: 'fixedWidth', type: 'boolean', default: 'false', description: 'Usa a largura do tamanho.' },
    { name: 'renderWithPortal', type: 'boolean', default: 'false', description: 'Monta fora do contêiner para não ser cortado.' },
    { name: 'triggerAriaLabel', type: 'string', default: '—', description: 'Nome do gatilho.' },
  ]),
}

export default doc
