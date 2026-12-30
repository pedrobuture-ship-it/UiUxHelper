import CopyToClipboard, { type CopyToClipboardProps } from '@cloudscape-design/components/copy-to-clipboard'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const arn = 'arn:exemplo:fila:pedidos-novos'

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'button', [
      ['button', 'Botão', 'Para um bloco de conteúdo.'],
      ['icon', 'Ícone', 'Ao lado de um valor que aparece em outro lugar.'],
      ['inline', 'Na linha', 'O valor e o ícone juntos, em detalhes e tabelas.'],
    ]),
    txt('textToCopy', 'Texto copiado', arn),
    txt('copyButtonText', 'Texto do botão', 'Copiar'),
    txt('copySuccessText', 'Confirmação', 'Identificador copiado'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <CopyToClipboard
      variant={values.variant as CopyToClipboardProps['variant']}
      textToCopy={String(values.textToCopy)}
      copyButtonText={String(values.copyButtonText)}
      copyButtonAriaLabel="Copiar identificador"
      copySuccessText={String(values.copySuccessText)}
      copyErrorText="Não foi possível copiar o identificador"
      disabled={values.disabled as boolean}
    />
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Um jeito único de <b>copiar</b> valores longos, como identificadores, chaves e trechos de código.
        </>
      }
      sections={[
        {
          title: 'Confirmação',
          good: { caption: 'Diz o que foi copiado.', node: <CopyToClipboard variant="inline" textToCopy={arn} copySuccessText="Identificador copiado" copyErrorText="Falha ao copiar o identificador" copyButtonAriaLabel="Copiar identificador" /> },
          bad: { caption: '"Pronto" não diz o que aconteceu.', node: <CopyToClipboard variant="inline" textToCopy={arn} copySuccessText="Pronto" copyErrorText="Erro" copyButtonAriaLabel="Copiar" /> },
        },
      ]}
      tips={['Use o formato “<o que> copiado” e, no erro, diga que a cópia falhou.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['CopyToClipboard'],
      body: jsx('CopyToClipboard', [
        str('variant', v.variant, 'button'),
        str('textToCopy', v.textToCopy),
        v.variant === 'button' && str('copyButtonText', v.copyButtonText),
        { text: 'copyButtonAriaLabel="Copiar identificador"' },
        str('copySuccessText', v.copySuccessText),
        { text: 'copyErrorText="Não foi possível copiar o identificador"' },
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<CopyToClipboardProps>()([
    { name: 'textToCopy', type: 'string', default: '—', description: 'O que vai para a área de transferência.' },
    { name: 'variant', type: "'button' | 'icon' | 'inline'", default: "'button'", description: 'Formato.' },
    { name: 'copyButtonText', type: 'string', default: '—', description: 'Texto da variante de botão.' },
    { name: 'copyButtonAriaLabel', type: 'string', default: '—', description: 'Nome do botão para o leitor de tela.' },
    { name: 'copySuccessText', type: 'string', default: '—', description: 'Aviso de sucesso.' },
    { name: 'copyErrorText', type: 'string', default: '—', description: 'Aviso de falha.' },
    { name: 'textToDisplay', type: 'string', default: '—', description: 'Na variante em linha, mostra outro texto.' },
    { name: 'disabled', type: 'boolean', default: '—', description: 'Desativa o botão.' },
  ]),
}

export default doc
