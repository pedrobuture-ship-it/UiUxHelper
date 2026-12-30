import { useId, useState } from 'react'
import { Field, type FieldProps } from '@astryxdesign/core/Field'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, useStateImport } from '../kit'

const control = { width: '100%', height: 36, padding: 0, border: 0, background: 'none' }

function Demo({ values }: { values: Values }) {
  const id = useId()
  const [value, setValue] = useState('#0064e0')
  return (
    <div className="ax-narrow">
      <Field {...fieldProps(values)} inputID={id} descriptionID={`${id}-d`} labelTooltip={values.labelTooltip ? 'Usada nos botões da sua página.' : undefined} isLabelHidden={values.isLabelHidden as boolean}>
        <input id={id} type="color" value={value} disabled={values.isDisabled as boolean} aria-describedby={values.description ? `${id}-d` : undefined} onChange={(e) => setValue(e.target.value)} style={control} />
      </Field>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [...fieldControls('Cor da marca', 'Um controle nativo dentro do Field.'), bool('labelTooltip', 'Ajuda no rótulo'), bool('isLabelHidden', 'Rótulo oculto')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Field dá <b>rótulo, legenda e mensagem</b> a um controle que ainda não os tem: nativo, próprio ou de terceiros.</>}
      sections={[
        {
          title: 'Quando usar',
          good: { caption: 'Para um seletor de cor nativo, que não tem componente próprio.', node: <Field label="Cor" inputID="ax-cor-exemplo"><input id="ax-cor-exemplo" type="color" defaultValue="#0064e0" /></Field> },
          bad: { caption: 'TextInput já traz o Field por dentro: não aninhe.', node: <div>Field › TextInput › dois rótulos</div> },
        },
      ]}
      tips={['Ligue o controle com inputID e id iguais.', 'Para só o texto do rótulo, há o FieldLabel.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Field'],
      extraImports: ["import { useId } from 'react'", useStateImport],
      setup: ['const id = useId()', "const [value, setValue] = useState('#0064e0')", ''],
      body: jsx(
        'Field',
        [...fieldLines(v), line('inputID={id}'), str('labelTooltip', v.labelTooltip ? 'Usada nos botões da sua página.' : '', ''), flag('isLabelHidden', v.isLabelHidden)],
        [line('<input id={id} type="color" value={value} onChange={(e) => setValue(e.target.value)} />')],
      ),
    }),
  props: propTable<FieldProps>()([
    ...fieldDocs,
    { name: 'inputID', type: 'string', default: '—', description: 'id do controle, ligado ao rótulo.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O controle.' },
    { name: 'labelTooltip', type: 'string', default: '—', description: 'Botão de informação no rótulo.' },
    { name: 'isLabelHidden', type: 'boolean', default: 'false', description: 'Esconde o rótulo só visualmente.' },
    { name: 'isGroupLabel', type: 'boolean', default: 'false', description: 'Rótulo de um grupo de controles.' },
    { name: 'statusVariant', type: "'attached' | 'detached' | 'tooltip'", default: "'attached'", description: 'Onde a mensagem aparece.' },
  ]),
}

export default doc
