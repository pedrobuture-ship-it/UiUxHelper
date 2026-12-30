import { CloseButton, type CloseButtonProps } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const toProps = (v: Values): CloseButtonProps => ({
  size: v.size as Size,
  staticColor: (v.staticColor || undefined) as CloseButtonProps['staticColor'],
  isDisabled: v.isDisabled as boolean,
})

const panel = { display: 'flex', alignItems: 'center', gap: 12, padding: '6px 6px 6px 14px', border: '1px solid var(--colorNeutralStroke2)', borderRadius: 8 }

const doc: ComponentDoc = {
  controls: [
    sizes(),
    choice('staticColor', 'Cor fixa', '', [['', 'Do tema'], ['white', 'Branca'], ['black', 'Preta']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="sp-demo" style={{ background: values.staticColor === 'white' ? '#1d3f8f' : values.staticColor === 'black' ? '#f5d9a8' : 'transparent' }}>
      <CloseButton {...toProps(values)} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          CloseButton <b>fecha</b> o bloco em que está: um painel, um diálogo, um aviso. O nome lido em voz alta já vem traduzido.
        </>
      }
      sections={[
        {
          title: 'Fechar não é excluir',
          good: {
            caption: 'Fecha o painel; nada se perde.',
            node: (
              <div style={panel}>
                <span>Painel de detalhes</span>
                <CloseButton />
              </div>
            ),
          },
          bad: {
            caption: 'Um X para apagar o arquivo: use um ActionButton com "Excluir".',
            node: (
              <div style={panel}>
                <span>relatorio.pdf</span>
                <CloseButton />
              </div>
            ),
          },
        },
      ]}
      tips={['Dialog e Popover já trazem o botão de fechar quando isDismissible está ligado.', 'Com cor fixa, confira o contraste com o fundo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['CloseButton'],
      body: jsx('CloseButton', [line('onPress={() => {}}'), str('size', v.size, 'M'), str('staticColor', v.staticColor, ''), flag('isDisabled', v.isDisabled)]),
    }),
  props: propTable<CloseButtonProps>()([
    { name: 'onPress', type: '(e: PressEvent) => void', default: '—', description: 'Ação de fechar.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'staticColor', type: "'white' | 'black' | 'auto'", default: '—', description: 'Cor fixa para fundos coloridos.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
  ]),
}

export default doc
