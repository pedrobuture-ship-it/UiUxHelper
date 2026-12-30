import { Content, Header, Heading, IllustratedMessage, InlineAlert, Keyboard, Menu, MenuItem, MenuSection, Text } from '@react-spectrum/s2'
import Copy from '@react-spectrum/s2/icons/Copy'
import Share from '@react-spectrum/s2/icons/Share'
import FolderOpen from '@react-spectrum/s2/illustrations/linear/FolderOpen'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ v }: { v: Partial<Values> }) {
  const title = String(v.title ?? 'Arquivos')
  if (v.where === 'menu')
    return (
      <div className="sp-narrow">
        <Menu aria-label="Ações do documento">
          <MenuSection>
            <Header>
              <Heading>{title}</Heading>
            </Header>
            <MenuItem textValue="Copiar">
              <Copy />
              <Text slot="label">Copiar</Text>
              {v.description !== false && <Text slot="description">Para a área de transferência</Text>}
              {v.keyboard !== false && <Keyboard>Ctrl+C</Keyboard>}
            </MenuItem>
            <MenuItem textValue="Compartilhar">
              <Share />
              <Text slot="label">Compartilhar</Text>
              {v.description !== false && <Text slot="description">Envia um link</Text>}
            </MenuItem>
          </MenuSection>
        </Menu>
      </div>
    )
  if (v.where === 'alert')
    return (
      <div className="sp-narrow">
        <InlineAlert variant="informative">
          <Heading>{title}</Heading>
          {v.description !== false && <Content>Envie um arquivo para começar.</Content>}
        </InlineAlert>
      </div>
    )
  return (
    <IllustratedMessage>
      <FolderOpen />
      <Heading>{title}</Heading>
      {v.description !== false && <Content>Envie um arquivo para começar.</Content>}
    </IllustratedMessage>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('where', 'Dentro de', 'illustrated', [['illustrated', 'Mensagem ilustrada'], ['alert', 'Alerta'], ['menu', 'Menu']], { prop: false }),
    txt('title', 'Título (Heading)', 'Arquivos', { prop: false }),
    bool('description', 'Texto de apoio', true, { prop: false }),
    bool('keyboard', 'Atalho (Keyboard)', true, { prop: false, hint: 'Só no menu.' }),
  ],
  Preview: ({ values }) => <Demo key={String(values.where)} v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          <b>Heading, Header, Content, Text, Keyboard e Footer</b> não têm aparência própria fixa: o componente de fora decide como cada um é desenhado. É assim
          que o mesmo título fica certo num diálogo, num alerta ou num menu.
        </>
      }
      sections={[
        {
          title: 'Use a peça, não uma div',
          good: { caption: 'Heading e Content recebem estilo, espaçamento e ligação de acessibilidade do componente.', node: <Demo v={{ where: 'alert', title: 'Sem conexão' }} /> },
          bad: { caption: 'Texto solto numa div perde o estilo e o leitor de tela não sabe o que é título.', node: <span>{'<div>Sem conexão</div>'}</span> },
        },
      ]}
      tips={['Em itens de menu e de lista, use Text com slot="label" e slot="description".', 'Keyboard marca o atalho; ele não cria o atalho.']}
    />
  ),
  code: (v) => {
    const description = v.description ? [line('<Content>Envie um arquivo para começar.</Content>', 'description')] : []
    const heading = { ...text('title', v.title), text: `<Heading>${text('title', v.title).text}</Heading>` }
    if (v.where === 'menu')
      return example({
        imports: ['Header', 'Heading', ...(v.keyboard ? ['Keyboard'] : []), 'Menu', 'MenuItem', 'MenuSection', 'Text'],
        icons: ['Copy'],
        body: jsx(
          'Menu',
          [line('aria-label="Ações do documento"', 'where')],
          [
            line('<MenuSection>'),
            line('  <Header>'),
            { ...heading, text: `    ${heading.text}` },
            line('  </Header>'),
            line('  <MenuItem textValue="Copiar">'),
            line('    <Copy />'),
            line('    <Text slot="label">Copiar</Text>'),
            ...(v.description ? [line('    <Text slot="description">Para a área de transferência</Text>', 'description')] : []),
            ...(v.keyboard ? [line('    <Keyboard>Ctrl+C</Keyboard>', 'keyboard')] : []),
            line('  </MenuItem>'),
            line('</MenuSection>'),
          ],
        ),
      })
    const alert = v.where === 'alert'
    return example({
      imports: [...(v.description ? ['Content'] : []), 'Heading', alert ? 'InlineAlert' : 'IllustratedMessage'],
      illustrations: [!alert && 'FolderOpen'],
      body: jsx(alert ? 'InlineAlert' : 'IllustratedMessage', alert ? [line('variant="informative"', 'where')] : [], [...(alert ? [] : [line('<FolderOpen />', 'where')]), heading, ...description]),
    })
  },
  props: propTable<ComponentProps<typeof Content>>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O conteúdo da peça.' },
    { name: 'slot', type: 'string | null', default: '—', description: 'Papel dentro do componente de fora, como label ou description.' },
    { name: 'styles', type: 'StyleString', default: '—', description: 'Estilos da macro style().' },
    { name: 'isHidden', type: 'boolean', default: 'false', description: 'Não desenha a peça.' },
    { name: 'id', type: 'string', default: '—', description: 'Identificador no DOM.' },
  ]),
}

export default doc
