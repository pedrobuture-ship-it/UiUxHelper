import {
  Button,
  TeachingPopover,
  TeachingPopoverBody,
  TeachingPopoverFooter,
  TeachingPopoverHeader,
  TeachingPopoverSurface,
  TeachingPopoverTitle,
  TeachingPopoverTrigger,
  type TeachingPopoverProps,
} from '@fluentui/react-components'
import { bool, choice, txt, variant } from '../../controls'
import { example, flag, jsx, line, propTable, str, text } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const toProps = (v: Values) => ({
  appearance: v.appearance === 'default' ? undefined : (v.appearance as TeachingPopoverProps['appearance']),
  positioning: v.positioning as TeachingPopoverProps['positioning'],
  withArrow: v.withArrow as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'brand', { default: 'Neutra.', brand: 'Na cor da marca, chama mais atenção.' }),
    txt('title', 'Título', 'Agora dá para agendar', { prop: false }),
    txt('body', 'Texto', 'Escolha o dia direto na ordem de serviço.', { prop: false }),
    choice('positioning', 'Posição', 'below', [['above', 'Cima'], ['below', 'Baixo'], ['after', 'Ao lado']]),
    bool('withArrow', 'Seta', true),
  ],

  Preview: ({ values }) => (
    <TeachingPopover {...toProps(values)}>
      <TeachingPopoverTrigger disableButtonEnhancement>
        <Button>O que há de novo?</Button>
      </TeachingPopoverTrigger>
      <TeachingPopoverSurface>
        <TeachingPopoverHeader dismissButton={{ 'aria-label': 'Fechar' }}>Novidade</TeachingPopoverHeader>
        <TeachingPopoverBody>
          <TeachingPopoverTitle>{String(values.title)}</TeachingPopoverTitle>
          {String(values.body)}
        </TeachingPopoverBody>
        <TeachingPopoverFooter primary="Entendi" secondary="Saber mais" />
      </TeachingPopoverSurface>
    </TeachingPopover>
  ),
  Sample: ({ option }) => (
    <Button size="small" appearance={option === 'brand' ? 'primary' : 'secondary'} tabIndex={-1}>
      Aa
    </Button>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Um popover para <b>apresentar uma novidade ou ensinar um recurso</b>, apontando para ele. Para
          informação que a pessoa busca quando quer, use o <b>Popover</b> comum.
        </>
      }
      tips={[
        'Mostre uma vez: repetir a mesma dica cansa.',
        'Sempre deixe fechar.',
        'Poucos passos; há componentes de carrossel para mostrar em sequência.',
        'Não interrompa uma tarefa em andamento.',
      ]}
    />
  ),

  code: (v) => {
    const [title, body] = [text('title', v.title), text('body', v.body)]
    return example({
      imports: [
        'Button',
        'TeachingPopover',
        'TeachingPopoverBody',
        'TeachingPopoverFooter',
        'TeachingPopoverHeader',
        'TeachingPopoverSurface',
        'TeachingPopoverTitle',
        'TeachingPopoverTrigger',
      ],
      body: jsx(
        'TeachingPopover',
        [str('appearance', v.appearance, 'default'), str('positioning', v.positioning), flag('withArrow', v.withArrow)],
        [
          line('<TeachingPopoverTrigger disableButtonEnhancement>'),
          line('  <Button>O que há de novo?</Button>'),
          line('</TeachingPopoverTrigger>'),
          line('<TeachingPopoverSurface>'),
          line('  <TeachingPopoverHeader>Novidade</TeachingPopoverHeader>'),
          line('  <TeachingPopoverBody>'),
          line('    <TeachingPopoverTitle>'),
          { ...title, text: `      ${title.text}` },
          line('    </TeachingPopoverTitle>'),
          { ...body, text: `    ${body.text}` },
          line('  </TeachingPopoverBody>'),
          line('  <TeachingPopoverFooter primary="Entendi" secondary="Saber mais" />'),
          line('</TeachingPopoverSurface>'),
        ],
      ),
    })
  },

  props: propTable<TeachingPopoverProps>()([
    { name: 'appearance', type: "'brand'", default: '—', description: 'Na cor da marca.' },
    { name: 'positioning', type: 'string | object', default: "'above'", description: 'Onde aparece.' },
    { name: 'withArrow', type: 'boolean', default: 'false', description: 'Seta.' },
    { name: 'open', type: 'boolean', default: '—', description: 'Aberto, quando controlado.' },
    { name: 'onOpenChange', type: '(ev, data) => void', default: '—', description: 'Chamado ao abrir ou fechar.' },
    { name: 'trapFocus', type: 'boolean', default: 'true', description: 'Mantém o foco dentro.' },
  ]),
}

export default doc
