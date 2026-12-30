import { AutoComplete, type AutoCompleteProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { type FieldVariant, type Size, disabledDoc, example, fieldVariant, lines, sizeControl, sizeDoc, statusControl, statusDoc, variantDoc } from '../kit'

const cities = ['Belo Horizonte', 'Belém', 'Brasília', 'Curitiba', 'Fortaleza', 'Florianópolis', 'Porto Alegre', 'Recife', 'Salvador'].map((value) => ({ value }))

// Compara sem acento e sem diferenciar maiúsculas: "brasi" acha "Brasília".
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const doc: ComponentDoc = {
  controls: [
    txt('placeholder', 'Texto de exemplo', 'Digite uma cidade'),
    sizeControl(),
    fieldVariant(),
    statusControl(),
    bool('allowClear', 'Botão de limpar'),
    bool('backfill', 'Preencher ao usar as setas', false, { hint: 'O campo mostra a opção enquanto se percorre a lista pelo teclado.' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => (
    <AutoComplete
      className="an-field"
      aria-label="Cidade"
      options={cities}
      showSearch={{ filterOption: (input, option) => plain(String(option?.value)).includes(plain(input)) }}
      placeholder={String(v.placeholder)}
      size={v.size as Size}
      variant={v.variant as FieldVariant}
      status={(v.status || undefined) as AutoCompleteProps['status']}
      allowClear={v.allowClear as boolean}
      backfill={v.backfill as boolean}
      disabled={v.disabled as boolean}
      notFoundContent="Nenhuma sugestão"
    />
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Campo de texto <b>livre</b> com sugestões. A pessoa pode aceitar uma ou escrever o que quiser: a lista ajuda a digitar.
        </>
      }
      sections={[
        {
          title: 'AutoComplete ou Select',
          good: {
            caption: 'Assunto de um chamado: há sugestões, mas vale texto próprio.',
            node: <AutoComplete aria-label="Assunto" placeholder="Assunto" options={[{ value: 'Segunda via de boleto' }]} />,
          },
          bad: {
            caption: 'Estado (UF) é uma escolha fechada: use Select.',
            node: <AutoComplete aria-label="UF" placeholder="Escreva a UF" options={[{ value: 'PR' }, { value: 'PE' }]} />,
          },
        },
      ]}
      tips={['Dê um rótulo ao campo; o texto de exemplo some quando se digita.', 'Para buscar no servidor, atualize options a partir do onSearch de showSearch.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AutoComplete'],
      setup: lines("const options = [{ value: 'Belo Horizonte' }, { value: 'Brasília' }, { value: 'Curitiba' }]", ''),
      body: jsx('AutoComplete', [
        line('aria-label="Cidade"'),
        line('options={options}'),
        line('showSearch={{ filterOption: (texto, opcao) => String(opcao?.value).toLowerCase().includes(texto.toLowerCase()) }}'),
        str('placeholder', v.placeholder, ''),
        str('size', v.size, 'medium'),
        str('variant', v.variant, 'outlined'),
        str('status', v.status, ''),
        flag('allowClear', v.allowClear),
        flag('backfill', v.backfill),
        flag('disabled', v.disabled),
        line('style={{ width: 260 }}'),
      ]),
    }),
  props: propTable<AutoCompleteProps>()([
    { name: 'options', type: '{ value, label }[]', default: '—', description: 'As sugestões.' },
    { name: 'showSearch', type: 'boolean | { filterOption, onSearch }', default: 'true', description: 'Como filtrar e buscar.' },
    { name: 'value', type: 'string', default: '—', description: 'Valor controlado.' },
    { name: 'onSelect', type: '(value, option) => void', default: '—', description: 'Escolheu uma sugestão.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Digitou ou escolheu.' },
    { name: 'allowClear', type: 'boolean', default: 'false', description: 'Botão de limpar.' },
    { name: 'backfill', type: 'boolean', default: 'false', description: 'Preenche ao navegar pelo teclado.' },
    { name: 'notFoundContent', type: 'ReactNode', default: '—', description: 'Quando nada combina.' },
    { name: 'popupMatchSelectWidth', type: 'boolean | number', default: 'true', description: 'Largura da lista.' },
    sizeDoc,
    variantDoc,
    statusDoc,
    disabledDoc,
  ]),
}

export default doc
