import { Divider, Panel, PanelFooter, PanelHeader, PanelMain, PanelMainBody, type PanelProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

function Demo({ values }: { values: Values }) {
  const variant = values.variant && values.variant !== 'none' ? (values.variant as PanelProps['variant']) : undefined
  return (
    <div className="ptf-field">
      <Panel variant={variant} isScrollable={values.isScrollable as boolean} isPill={values.isPill as boolean}>
        {!!values.header && (
          <>
            <PanelHeader>Atividade recente</PanelHeader>
            <Divider />
          </>
        )}
        <PanelMain maxHeight={values.isScrollable ? '120px' : undefined} tabIndex={values.isScrollable ? 0 : undefined}>
          <PanelMainBody>
            {['Implantação concluída', 'Chave renovada', 'Novo membro na equipe', 'Alerta resolvido', 'Cópia de segurança feita', 'Plano alterado'].slice(0, values.isScrollable ? 6 : 3).map((t) => (
              <p key={t}>{t}</p>
            ))}
          </PanelMainBody>
        </PanelMain>
        {!!values.footer && <PanelFooter>Últimas 24 horas</PanelFooter>}
      </Panel>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Aparência', 'bordered', [['none', 'Simples'], ['bordered', 'Com borda'], ['raised', 'Elevado'], ['secondary', 'Secundário']], { prop: 'variant' }),
    bool('header', 'Cabeçalho', true),
    bool('footer', 'Rodapé', true),
    bool('isScrollable', 'Com rolagem', false, { prop: 'isScrollable' }),
    bool('isPill', 'Cantos em pílula', false, { prop: 'isPill' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um <b>contêiner sem regras de conteúdo</b>, com cabeçalho, área principal e rodapé, para montar blocos próprios.
        </>
      }
      sections={[
        {
          title: 'Muito conteúdo',
          good: { caption: 'Altura limitada com rolagem, alcançável pelo teclado.', node: <Demo values={{ variant: 'bordered', header: true, isScrollable: true }} /> },
          bad: { caption: 'Sem moldura nem título, o bloco se mistura à página.', node: <Demo values={{ variant: 'none' }} /> },
        },
      ]}
      tips={['Para um assunto com ações e título, o Card já resolve.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Panel', 'PanelMain', 'PanelMainBody', ...(v.header ? ['PanelHeader', 'Divider'] : []), ...(v.footer ? ['PanelFooter'] : [])],
      body: lines(
        ['<Panel', 'variant'],
        v.variant !== 'none' && [`  variant="${v.variant}"`, 'variant'],
        !!v.isScrollable && ['  isScrollable', 'isScrollable'],
        !!v.isPill && ['  isPill', 'isPill'],
        '>',
        !!v.header && ['  <PanelHeader>Atividade recente</PanelHeader>', 'header'],
        !!v.header && '  <Divider />',
        v.isScrollable ? ['  <PanelMain maxHeight="120px" tabIndex={0}>', 'isScrollable'] : '  <PanelMain>',
        '    <PanelMainBody>Implantação concluída</PanelMainBody>',
        '  </PanelMain>',
        !!v.footer && ['  <PanelFooter>Últimas 24 horas</PanelFooter>', 'footer'],
        '</Panel>',
      ),
    }),
  props: propTable<PanelProps>()([
    { name: 'variant', type: "'bordered' | 'raised' | 'secondary'", default: '—', description: 'Aparência.' },
    { name: 'isScrollable', type: 'boolean', default: 'false', description: 'Rola a área principal.' },
    { name: 'isAutoHeight', type: 'boolean', default: 'false', description: 'Altura conforme o conteúdo.' },
    { name: 'isFullHeight', type: 'boolean', default: 'false', description: 'Ocupa a altura toda.' },
    { name: 'isPill', type: 'boolean', default: 'false', description: 'Cantos bem arredondados.' },
  ]),
}

export default doc
