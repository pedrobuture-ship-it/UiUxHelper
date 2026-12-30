import {
  DescriptionList, DescriptionListDescription, DescriptionListGroup, DescriptionListTerm, Drawer, DrawerActions, DrawerCloseButton, DrawerContent,
  DrawerContentBody, DrawerHead, DrawerPanelBody, DrawerPanelContent, SimpleList, SimpleListItem, Title,
} from '@patternfly/react-core'
import { useState } from 'react'
import { Points, Section } from '../../page'
import type { PageDoc } from '../../types'

const services = {
  'api-pagamentos': ['Equipe Financeiro', '3 réplicas'],
  catalogo: ['Equipe Loja', '2 réplicas'],
  relatorios: ['Equipe Dados', '1 réplica'],
}
type Name = keyof typeof services

function Page() {
  const [active, setActive] = useState<Name | undefined>('api-pagamentos')

  return (
    <>
      <p>
        Em <b>lista e detalhe</b>, escolher um item à esquerda abre os detalhes ao lado, em geral numa gaveta, sem perder
        o lugar na lista.
      </p>

      <Section title="Experimentar">
        <div className="demo">
          <Drawer isExpanded={!!active} isInline>
            <DrawerContent
              panelContent={
                <DrawerPanelContent widths={{ default: 'width_50' }}>
                  <DrawerHead>
                    <Title headingLevel="h4">{active}</Title>
                    <DrawerActions>
                      <DrawerCloseButton aria-label="Fechar detalhes" onClick={() => setActive(undefined)} />
                    </DrawerActions>
                  </DrawerHead>
                  <DrawerPanelBody>
                    {active && (
                      <DescriptionList isCompact>
                        {['Responsável', 'Escala'].map((term, i) => (
                          <DescriptionListGroup key={term}>
                            <DescriptionListTerm>{term}</DescriptionListTerm>
                            <DescriptionListDescription>{services[active][i]}</DescriptionListDescription>
                          </DescriptionListGroup>
                        ))}
                      </DescriptionList>
                    )}
                  </DrawerPanelBody>
                </DrawerPanelContent>
              }
            >
              <DrawerContentBody>
                <SimpleList aria-label="Serviços" isControlled={false}>
                  {(Object.keys(services) as Name[]).map((name) => (
                    <SimpleListItem key={name} isActive={name === active} onClick={() => setActive(name)}>
                      {name}
                    </SimpleListItem>
                  ))}
                </SimpleList>
              </DrawerContentBody>
            </DrawerContent>
          </Drawer>
        </div>
      </Section>

      <Section title="Quando usar">
        <Points items={['Ir e voltar entre muitos itens, lendo ou editando cada um sem perder o contexto.', 'A lista pode ser tabela, data list, cartões ou lista simples.']} />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'O item aberto fica marcado como selecionado.',
            'Painel que fecha tem o botão no alto à direita.',
            'Painel sempre aberto e nada escolhido: um estado vazio pede para escolher.',
            'Selecionar a linha é diferente de marcar a caixa; as duas coisas convivem.',
            'No celular, um de cada vez.',
            'Use divisor ajustável só quando os dados precisarem de mais espaço.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/patterns/primary-detail' }

export default page
