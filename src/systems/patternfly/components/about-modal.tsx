import { useState } from 'react'
import { AboutModal, Button, Content, type AboutModalProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useAppendTo } from '../context'
import { attr, example, lines, state, useStateImport } from '../kit'

/** Marca inventada para a demonstração. */
const mark = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#876fd4"/><path d="M10 27 20 9l10 18z" fill="#fff"/></svg>')}`

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const appendTo = useAppendTo()
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Sobre
      </Button>
      <AboutModal
        isOpen={open}
        onClose={() => setOpen(false)}
        appendTo={appendTo}
        productName={String(values.productName)}
        aria-label={values.productName ? undefined : 'Sobre'}
        trademark={String(values.trademark)}
        brandImageSrc={mark}
        brandImageAlt="Aurora"
        closeButtonAriaLabel="Fechar"
      >
        <Content>
          <Content component="dl">
            <Content component="dt">Versão</Content>
            <Content component="dd">6.3 (compilação 5)</Content>
            {!!values.details && (
              <>
                <Content component="dt">Servidor</Content>
                <Content component="dd">api.exemplo.com.br</Content>
                <Content component="dt">Usuário</Content>
                <Content component="dd">marina</Content>
              </>
            )}
          </Content>
        </Content>
      </AboutModal>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('productName', 'Nome do produto', 'Aurora Painel', { prop: 'productName' }),
    txt('trademark', 'Aviso legal', '© 2026 Empresa Exemplo.', { prop: 'trademark' }),
    bool('details', 'Mais informações', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A caixa “Sobre” do produto: <b>nome, marca, versão e textos legais</b>.
        </>
      }
      sections={[
        {
          title: 'Como abrir',
          good: { caption: 'Pelo menu de ajuda da faixa do topo, num item “Sobre”.', node: <Demo values={{ productName: 'Aurora Painel', trademark: '© 2026 Empresa Exemplo.' }} /> },
          bad: { caption: 'Não é lugar para avisos nem novidades: quem abre quer saber a versão.', node: <Button variant="secondary">Veja as novidades!</Button> },
        },
      ]}
      tips={['Versão e compilação no formato “Versão 6.3 (compilação 5)”.', 'A imagem de fundo acompanha a do aplicativo.', 'Só o botão de fechar tira a pessoa dali.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AboutModal', 'Button', 'Content'],
      extraImports: [useStateImport],
      setup: [state('open', 'false')],
      body: lines(
        '<>',
        '  <Button variant="secondary" onClick={() => setOpen(true)}>Sobre</Button>',
        '  <AboutModal',
        '    isOpen={open}',
        '    onClose={() => setOpen(false)}',
        [`    productName=${attr(v.productName)}`, 'productName'],
        !v.productName && ['    aria-label="Sobre"', 'productName'],
        [`    trademark=${attr(v.trademark)}`, 'trademark'],
        '    brandImageSrc="/marca.svg"',
        '    brandImageAlt="Aurora"',
        '    closeButtonAriaLabel="Fechar"',
        '  >',
        '    <Content>',
        '      <Content component="dl">',
        '        <Content component="dt">Versão</Content>',
        '        <Content component="dd">6.3 (compilação 5)</Content>',
        !!v.details && ['        <Content component="dt">Servidor</Content>', 'details'],
        !!v.details && '        <Content component="dd">api.exemplo.com.br</Content>',
        '      </Content>',
        '    </Content>',
        '  </AboutModal>',
        '</>',
      ),
    }),
  props: propTable<AboutModalProps>()([
    { name: 'isOpen', type: 'boolean', default: 'false', description: 'Aberto.' },
    { name: 'onClose', type: '(event) => void', default: '—', description: 'Fechar.' },
    { name: 'brandImageSrc', type: 'string', default: '—', description: 'Marca do produto (obrigatória).' },
    { name: 'brandImageAlt', type: 'string', default: '—', description: 'Texto alternativo da marca.' },
    { name: 'productName', type: 'string', default: '—', description: 'Nome do produto.' },
    { name: 'trademark', type: 'string', default: '—', description: 'Texto legal.' },
    { name: 'backgroundImageSrc', type: 'string', default: '—', description: 'Imagem de fundo.' },
  ]),
}

export default doc
