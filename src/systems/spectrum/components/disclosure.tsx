import { Disclosure, DisclosurePanel, type DisclosureProps, DisclosureTitle } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { flag, jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const toProps = (v: Values): Omit<DisclosureProps, 'children'> => ({
  size: v.size as Size,
  density: v.density as DisclosureProps['density'],
  isQuiet: v.isQuiet as boolean,
  isDisabled: v.isDisabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Opções avançadas', { prop: false }),
    bool('isExpanded', 'Aberta', false, { prop: 'defaultExpanded' }),
    sizes(),
    choice('density', 'Densidade', 'regular', [['compact', 'Compacta'], ['regular', 'Normal'], ['spacious', 'Folgada']]),
    bool('isQuiet', 'Discreta'),
    bool('isDisabled', 'Desativada'),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <Disclosure key={String(values.isExpanded)} {...toProps(values)} defaultExpanded={values.isExpanded as boolean} styles={style({ width: 'full' })}>
        <DisclosureTitle>{String(values.title)}</DisclosureTitle>
        <DisclosurePanel>Formato, resolução e perfil de cor.</DisclosurePanel>
      </Disclosure>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Disclosure é <b>uma seção que abre e fecha</b>, para um detalhe que a maioria não precisa.
        </>
      }
      sections={[
        {
          title: 'Título',
          good: {
            caption: 'Diz o que há dentro.',
            node: (
              <Disclosure>
                <DisclosureTitle>Como calculamos o frete</DisclosureTitle>
                <DisclosurePanel>Pelo peso e pela distância.</DisclosurePanel>
              </Disclosure>
            ),
          },
          bad: {
            caption: '"Mais" não ajuda a decidir se vale abrir.',
            node: (
              <Disclosure>
                <DisclosureTitle>Mais</DisclosureTitle>
                <DisclosurePanel>Pelo peso e pela distância.</DisclosurePanel>
              </Disclosure>
            ),
          },
        },
      ]}
      tips={['Várias seções relacionadas formam um Accordion.', 'Não esconda o que é preciso para continuar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Disclosure', 'DisclosurePanel', 'DisclosureTitle'],
      body: jsx(
        'Disclosure',
        [
          !!v.isExpanded && { key: 'isExpanded', text: 'defaultExpanded' },
          str('size', v.size, 'M'),
          str('density', v.density, 'regular'),
          flag('isQuiet', v.isQuiet),
          flag('isDisabled', v.isDisabled),
        ],
        [...jsx('DisclosureTitle', [], [text('title', v.title)]), line('<DisclosurePanel>Formato, resolução e perfil de cor.</DisclosurePanel>')],
      ),
    }),
  props: propTable<DisclosureProps>()([
    { name: 'isExpanded', type: 'boolean', default: '—', description: 'Aberta (controlado).' },
    { name: 'defaultExpanded', type: 'boolean', default: 'false', description: 'Começa aberta.' },
    { name: 'onExpandedChange', type: '(isExpanded: boolean) => void', default: '—', description: 'Chamado ao abrir ou fechar.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'density', type: "'compact' | 'regular' | 'spacious'", default: "'regular'", description: 'Espaço interno.' },
    { name: 'isQuiet', type: 'boolean', default: 'false', description: 'Sem divisória forte.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
