import { SearchField, type SearchFieldProps } from '@react-spectrum/s2'
import { jsx, line, propTable, str } from '../../code'
import { txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, without, labelKey } from '../kit'

const toProps = (v: Values): SearchFieldProps => ({ ...fieldProps(v), placeholder: String(v.placeholder) || undefined })

const doc: ComponentDoc = {
  controls: [...without(fieldControls('Buscar documentos'), 'required'), txt('placeholder', 'Texto de exemplo', '')],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <SearchField key={labelKey(values)} {...toProps(values)} UNSAFE_style={{ width: '100%' }} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          SearchField é o campo de <b>busca ou filtro</b>: traz a lupa, o botão de limpar e envia com Enter.
        </>
      }
      sections={[
        {
          title: 'Nada encontrado não é erro',
          good: {
            caption: 'O campo segue normal; a lista diz que não há resultados e sugere o que tentar.',
            node: (
              <>
                <SearchField label="Buscar" defaultValue="relatorio 2019" />
                <span>Nenhum resultado. Tente outro ano.</span>
              </>
            ),
          },
          bad: { caption: 'Marcar o campo em vermelho culpa a pessoa.', node: <SearchField label="Buscar" defaultValue="relatorio 2019" isInvalid errorMessage="Busca inválida." /> },
        },
      ]}
      tips={[
        'Diga no rótulo onde se busca, quando não for na tela toda.',
        'Para buscar dentro de uma categoria, ponha um Picker ao lado.',
        'Num filtro, os critérios escolhidos podem aparecer como tags abaixo.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['SearchField'],
      body: jsx('SearchField', [...fieldLines(v), str('placeholder', v.placeholder, ''), line('onSubmit={(text) => console.log(text)}')]),
    }),
  props: propTable<SearchFieldProps>()([
    ...fieldDocs.filter((d) => d.name !== 'isRequired' && d.name !== 'necessityIndicator'),
    { name: 'value', type: 'string', default: '—', description: 'Texto, quando controlado.' },
    { name: 'onChange', type: '(value: string) => void', default: '—', description: 'Chamado a cada letra.' },
    { name: 'onSubmit', type: '(value: string) => void', default: '—', description: 'Chamado com Enter.' },
    { name: 'onClear', type: '() => void', default: '—', description: 'Chamado ao limpar.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Texto quando vazio.' },
  ]),
}

export default doc
