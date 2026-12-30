import { Heading } from '@astryxdesign/core/Heading'
import { Section, type SectionProps } from '@astryxdesign/core/Section'
import { Text } from '@astryxdesign/core/Text'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Fundo', 'section', [['section', 'Seção'], ['muted', 'Suave'], ['transparent', 'Sem fundo']]),
    choice('padding', 'Espaço', '4', [['0', '0'], ['2', '2'], ['4', '4'], ['8', '8']]),
    bool('dividers', 'Linhas em cima e embaixo', false, { prop: 'dividers' }),
  ],
  Preview: ({ values }) => (
    <div className="ax-wide">
      <Section variant={values.variant as SectionProps['variant']} padding={Number(values.padding) as 4} dividers={values.dividers ? ['top', 'bottom'] : undefined}>
        <Heading level={3}>Notificações</Heading>
        <Text type="supporting">Escolha como quer ser avisado.</Text>
      </Section>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Section é uma <b>região da página</b>: grupo de ajustes, parte de um formulário, lateral.</>}
      sections={[
        {
          title: 'Fundo com parcimônia',
          good: { caption: 'Padrão nas seções; suave só onde quer chamar o olhar.', node: <div><Section><Text>Conta</Text></Section><Section variant="muted"><Text>Zona de cuidado</Text></Section></div> },
          bad: { caption: 'Item que se move ou se remove é Card.', node: <Section><Text>Produto na vitrine</Text></Section> },
        },
      ]}
      tips={['Junte um Heading e um Stack para o padrão de seção.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Heading', 'Section'],
      body: jsx('Section', [str('variant', v.variant, 'section'), num('padding', v.padding, 4), flag('dividers', v.dividers, "dividers={['top', 'bottom']}")], [line('<Heading level={3}>Notificações</Heading>')]),
    }),
  props: propTable<SectionProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
    { name: 'variant', type: "'section' | 'transparent' | 'muted'", default: "'section'", description: 'Fundo.' },
    { name: 'padding', type: '0 | 0.5 | … | 10', default: '4', description: 'Espaço interno.' },
    { name: 'dividers', type: "('top' | 'bottom' | 'start' | 'end')[]", default: '—', description: 'Lados com linha.' },
    { name: 'width', type: 'number | string', default: '—', description: 'Largura.' },
    { name: 'maxWidth', type: 'number | string', default: '—', description: 'Largura máxima.' },
  ]),
}

export default doc
