import { useState, type ComponentProps } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { Link, LinkProvider, type LinkProviderProps } from '@astryxdesign/core/Link'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [last, setLast] = useState('')
  // No lugar deste componente entraria o link do roteador (Next.js, React Router…).
  const [RouterLink] = useState(
    () =>
      function RouterLink({ onClick, ...props }: ComponentProps<'a'>) {
        return (
          <a
            {...props}
            onClick={(e) => {
              onClick?.(e)
              e.preventDefault()
              setLast(props.href ?? '')
            }}
          />
        )
      },
  )
  const links = (
    <HStack gap={4} vAlign="center">
      <Link href="/pedidos">Pedidos</Link>
      <Link href="/clientes">Clientes</Link>
      <Button label="Relatórios" href="/relatorios" />
    </HStack>
  )
  return (
    <NoNavigation>
      <VStack gap={3} hAlign="center">
        {values.provider ? <LinkProvider component={RouterLink}>{links}</LinkProvider> : links}
        <Text type="supporting">{!values.provider ? 'Sem o provedor, são <a> comuns: o navegador carregaria a página.' : last ? `O roteador recebeu: ${last}` : 'Clique num link.'}</Text>
      </VStack>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [bool('provider', 'Com o provedor', true)],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>LinkProvider diz qual componente os links do Astryx usam, para ligar <b>Link, Button com href</b> e outros ao roteador da aplicação.</>}
      tips={['Coloque uma vez, na raiz da aplicação.', 'O componente recebe href e o resto dos atributos de um link: repasse tudo.', 'Um link isolado pode escolher outro componente com a propriedade as.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Link', ...(v.provider ? ['LinkProvider'] : [])],
      extraImports: v.provider ? ["import type { ComponentProps } from 'react'"] : [],
      setup: v.provider ? ["const RouterLink = (props: ComponentProps<'a'>) => <a {...props} /> // aqui, o link do seu roteador"] : [],
      body: v.provider
        ? [line('<LinkProvider component={RouterLink}>'), line('  <Link href="/pedidos">Pedidos</Link>'), line('</LinkProvider>')]
        : [line('<Link href="/pedidos">Pedidos</Link>')],
    }),
  props: propTable<LinkProviderProps>()([
    { name: 'component', type: 'LinkComponentType', default: '—', description: 'O componente usado no lugar de <a>.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'A parte da árvore que passa a usá-lo.' },
  ]),
}

export default doc
