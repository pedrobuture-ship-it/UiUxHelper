import { SearchBox, type SearchBoxProps } from '@fluentui/react-components'
import { bool, choice, PMG, txt, variant } from '../../controls'
import { example, flag, jsx, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const toProps = (v: Values): SearchBoxProps => ({
  appearance: v.appearance as SearchBoxProps['appearance'],
  size: v.size as SearchBoxProps['size'],
  placeholder: String(v.placeholder) || undefined,
  disabled: v.disabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'outline', {
      outline: 'O padrão.',
      underline: 'Só a linha de baixo.',
      'filled-darker': 'Fundo mais escuro.',
      'filled-lighter': 'Fundo mais claro.',
    }),
    txt('placeholder', 'Placeholder', 'Buscar componentes', { hint: 'Digite no resultado: o X só aparece com texto.' }),
    choice('size', 'Tamanho', 'medium', PMG),
    bool('disabled', 'Desativado'),
  ],

  Preview: ({ values }) => <SearchBox className="wide" aria-label="Buscar" {...toProps(values)} />,
  Sample: ({ option }) => <SearchBox appearance={option as SearchBoxProps['appearance']} size="small" aria-label={option} style={{ width: 90 }} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Para <b>procurar informação</b>, com botão para limpar. Para escolher um valor de um formulário, use{' '}
          <b>Combobox</b>.
        </>
      }
      sections={[
        {
          title: 'Dica',
          good: { caption: 'Diz o que dá para buscar.', node: <SearchBox aria-label="Buscar" placeholder="Buscar clientes" /> },
          bad: { caption: 'Repete o óbvio.', node: <SearchBox aria-label="Buscar" placeholder="Digite aqui" /> },
        },
      ]}
      tips={['Em foco, mostre buscas recentes; ao digitar, os resultados mais relevantes primeiro.', 'Em telas pequenas, pode virar só o ícone de lupa.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['SearchBox'],
      body: jsx('SearchBox', [
        str('appearance', v.appearance, 'outline'),
        str('placeholder', v.placeholder, ''),
        str('size', v.size, 'medium'),
        flag('disabled', v.disabled),
        { text: 'aria-label="Buscar"' },
      ]),
    }),

  props: propTable<SearchBoxProps>()([
    { name: 'appearance', type: "'outline' | 'underline' | 'filled-darker' | 'filled-lighter'", default: "'outline'", description: 'Estilo visual.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Dica.' },
    { name: 'value', type: 'string', default: '—', description: 'Texto, quando controlado.' },
    { name: 'onChange', type: '(ev, data) => void', default: '—', description: 'Chamado ao digitar ou limpar.' },
    { name: 'dismiss', type: 'Slot', default: 'ícone X', description: 'Botão de limpar.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativado.' },
  ]),
}

export default doc
