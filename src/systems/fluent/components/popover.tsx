import { Button, Popover, PopoverSurface, PopoverTrigger, type PopoverProps } from '@fluentui/react-components'
import { bool, choice, variant } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const toProps = (v: Values) => ({
  appearance: v.appearance === 'default' ? undefined : (v.appearance as PopoverProps['appearance']),
  size: v.size as PopoverProps['size'],
  positioning: v.positioning as PopoverProps['positioning'],
  withArrow: v.withArrow as boolean,
  openOnHover: v.openOnHover as boolean,
  trapFocus: v.trapFocus as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'default', { default: 'O padrão.', brand: 'Na cor da marca.', inverted: 'Cores invertidas.' }),
    choice('positioning', 'Posição', 'above', [['above', 'Cima'], ['below', 'Baixo'], ['before', 'Antes'], ['after', 'Depois']]),
    choice('size', 'Espaçamento', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    bool('withArrow', 'Seta', true),
    bool('openOnHover', 'Abrir ao passar o mouse'),
    bool('trapFocus', 'Prender o foco', false, { hint: 'Ligue quando houver controles dentro.' }),
  ],

  Preview: ({ values }) => (
    <Popover {...toProps(values)}>
      <PopoverTrigger disableButtonEnhancement>
        <Button>Ver garantia</Button>
      </PopoverTrigger>
      <PopoverSurface aria-label="Garantia">
        <div style={{ maxWidth: 220 }}>
          <strong>Garantia de 90 dias</strong>
          <p>Cobre o serviço e as peças trocadas.</p>
          <Button size="small">Ler os termos</Button>
        </div>
      </PopoverSurface>
    </Popover>
  ),
  Sample: ({ option }) => (
    <Popover appearance={option === 'default' ? undefined : (option as PopoverProps['appearance'])} inline open={false}>
      <PopoverTrigger disableButtonEnhancement>
        <Button size="small" appearance={option === 'brand' ? 'primary' : option === 'inverted' ? 'outline' : 'secondary'}>
          Aa
        </Button>
      </PopoverTrigger>
      <PopoverSurface>Aa</PopoverSurface>
    </Popover>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Mostra <b>conteúdo extra, não essencial</b>, junto do elemento que o abriu, podendo ter botões e links.
          Só texto curto pede <b>Tooltip</b>; algo que bloqueia a tarefa, <b>Dialog</b>.
        </>
      }
      tips={['Não abra um popover dentro de outro.', 'Nada de informação indispensável escondida aqui.', 'Se houver controles, prenda o foco.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Button', 'Popover', 'PopoverSurface', 'PopoverTrigger'],
      body: jsx(
        'Popover',
        [
          str('appearance', v.appearance, 'default'),
          str('positioning', v.positioning),
          str('size', v.size, 'medium'),
          flag('withArrow', v.withArrow),
          flag('openOnHover', v.openOnHover),
          flag('trapFocus', v.trapFocus),
        ],
        [
          line('<PopoverTrigger disableButtonEnhancement>'),
          line('  <Button>Ver garantia</Button>'),
          line('</PopoverTrigger>'),
          line('<PopoverSurface aria-label="Garantia">Garantia de 90 dias.</PopoverSurface>'),
        ],
      ),
    }),

  props: propTable<PopoverProps>()([
    { name: 'appearance', type: "'brand' | 'inverted'", default: '—', description: 'Cores.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Espaçamento interno.' },
    { name: 'positioning', type: 'string | object', default: "'above'", description: 'Onde aparece.' },
    { name: 'withArrow', type: 'boolean', default: 'false', description: 'Seta apontando para o gatilho.' },
    { name: 'openOnHover', type: 'boolean', default: 'false', description: 'Abre ao passar o mouse.' },
    { name: 'openOnContext', type: 'boolean', default: 'false', description: 'Abre com o botão direito.' },
    { name: 'trapFocus', type: 'boolean', default: 'false', description: 'Mantém o foco dentro.' },
    { name: 'open', type: 'boolean', default: '—', description: 'Aberto, quando controlado.' },
  ]),
}

export default doc
