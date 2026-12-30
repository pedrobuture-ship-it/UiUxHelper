import { Blankslate } from '@primer/react/experimental'
import { BookIcon } from '@primer/octicons-react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

type Props = ComponentProps<typeof Blankslate>

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    bool('visual', 'Ícone', true, { prop: false }),
    bool('primary', 'Ação principal', true, { prop: false }),
    bool('secondary', 'Link de apoio', true, { prop: false }),
    bool('border', 'Borda'),
    bool('narrow', 'Estreito'),
    bool('spacious', 'Mais respiro'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(520px, 100%)' }}>
      <Blankslate size={values.size as Props['size']} border={values.border as boolean} narrow={values.narrow as boolean} spacious={values.spacious as boolean}>
        {values.visual ? <Blankslate.Visual><BookIcon size={24} /></Blankslate.Visual> : null}
        <Blankslate.Heading>Ainda não há wiki</Blankslate.Heading>
        <Blankslate.Description>Documente o projeto para quem chegar depois.</Blankslate.Description>
        {values.primary ? <Blankslate.PrimaryAction href="#/primer/blankslate">Criar primeira página</Blankslate.PrimaryAction> : null}
        {values.secondary ? <Blankslate.SecondaryAction href="#/primer/blankslate">Saiba mais sobre wikis</Blankslate.SecondaryAction> : null}
      </Blankslate>
    </div>
  ),
  Usage: () => <Usage intro="O estado vazio: explica por que não há nada ali e o que fazer." tips={['Uma ação principal só.', 'Se o vazio é por erro, diga o que houve e use um ícone de alerta, sem graça.', 'Não trate dado indisponível como vazio.']} />,
  code: (v) =>
    example({
      imports: ['Blankslate'],
      from: '@primer/react/experimental',
      extraImports: [icons('visual', v.visual, 'BookIcon')],
      body: jsx('Blankslate', [str('size', v.size, 'medium'), flag('border', v.border), flag('narrow', v.narrow), flag('spacious', v.spacious)], [
        ...(v.visual ? [line('<Blankslate.Visual><BookIcon size={24} /></Blankslate.Visual>', 'visual')] : []),
        line('<Blankslate.Heading>Ainda não há wiki</Blankslate.Heading>'),
        line('<Blankslate.Description>Documente o projeto.</Blankslate.Description>'),
        ...(v.primary ? [line('<Blankslate.PrimaryAction href="/wiki/nova">Criar página</Blankslate.PrimaryAction>', 'primary')] : []),
        ...(v.secondary ? [line('<Blankslate.SecondaryAction href="/docs">Saiba mais</Blankslate.SecondaryAction>', 'secondary')] : []),
      ]),
    }),
  props: propTable<Props>()([
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Escala.' },
    { name: 'border', type: 'boolean', default: 'false', description: 'Caixa ao redor.' },
    { name: 'narrow', type: 'boolean', default: 'false', description: 'Largura máxima menor.' },
    { name: 'spacious', type: 'boolean', default: 'false', description: 'Mais margem vertical.' },
  ]),
}
export default doc
