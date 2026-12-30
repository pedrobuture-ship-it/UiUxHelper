import { Accordion, Panel, type AccordionProps } from 'baseui/accordion'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const panels = [['Como altero o destino?', 'Toque no endereço durante a viagem.'], ['Esqueci algo no carro', 'Abra a viagem e fale com o motorista.'], ['Como peço reembolso?', 'Use a ajuda na página do recibo.']]

const doc: ComponentDoc = {
  controls: [bool('accordion', 'Abrir um por vez', true), bool('renderAll', 'Montar o conteúdo fechado'), bool('disabled', 'Desativado')],
  Preview: ({ values }) => (
    <div style={{ width: 380, maxWidth: '100%' }}>
      <Accordion key={String(values.accordion)} accordion={values.accordion as boolean} renderAll={values.renderAll as boolean} disabled={values.disabled as boolean}>
        {panels.map(([title, text]) => (
          <Panel key={title} title={title}>
            {text}
          </Panel>
        ))}
      </Accordion>
    </div>
  ),
  Usage: () => <Usage intro="Esconde conteúdo em painéis que abrem no clique, útil para perguntas frequentes." tips={['Não esconda o que quase todos precisam ler.', 'Com renderAll, a busca do navegador e os buscadores acham o texto.']} />,
  code: (v) =>
    example({
      from: 'accordion',
      imports: ['Accordion', 'Panel'],
      body: [
        line('<Accordion'),
        ...[
          !v.accordion && { key: 'accordion', text: '  accordion={false}' },
          !!v.renderAll && { key: 'renderAll', text: '  renderAll' },
          !!v.disabled && { key: 'disabled', text: '  disabled' },
        ].filter((l) => !!l),
        line('>'),
        ...panels.map(([title, text]) => line(`  <Panel title="${title}">${text}</Panel>`)),
        line('</Accordion>'),
      ],
    }),
  props: propTable<AccordionProps>()([
    { name: 'accordion', type: 'boolean', default: 'true', description: 'Só um painel aberto por vez.' },
    { name: 'onChange', type: '({ expanded }) => void', default: '—', description: 'Painéis abertos.' },
    { name: 'renderAll', type: 'boolean', default: 'false', description: 'Mantém o conteúdo fechado na página.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
