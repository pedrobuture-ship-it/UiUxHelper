import { Button, ButtonGroup, Checkbox, Content, Form, Heading, InlineAlert, TextField } from '@react-spectrum/s2'
import { useState } from 'react'
import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

function Demo() {
  const [state, setState] = useState<'idle' | 'error' | 'sent'>('idle')

  return (
    <Live className="sp-col">
      <Form
        onSubmit={(e) => {
          e.preventDefault()
          setState('sent')
        }}
        onInvalid={() => setState('error')}
        onReset={() => setState('idle')}
      >
        {state === 'error' && (
          <InlineAlert variant="negative">
            <Heading>Faltam dados</Heading>
            <Content>Confira os campos marcados e envie de novo.</Content>
          </InlineAlert>
        )}
        <TextField name="nome" label="Nome completo" isRequired errorMessage="Informe o seu nome." />
        <TextField name="email" label="E-mail" type="email" isRequired description="Para enviar a confirmação." errorMessage="Informe um e-mail como nome@exemplo.com." />
        <TextField name="obs" label="Observação" necessityIndicator="label" />
        <Checkbox name="novidades">Quero receber novidades</Checkbox>
        <ButtonGroup>
          <Button type="submit" variant="accent">
            Criar conta
          </Button>
        </ButtonGroup>
      </Form>
      {state === 'sent' && <p role="status">Pronto. É só uma demonstração: nada foi enviado.</p>}
    </Live>
  )
}

function Page() {
  return (
    <>
      <p>
        Todo campo do React Spectrum tem rótulo, texto de ajuda e mensagem de erro ligados a ele para o leitor de tela, e funciona com o envio de formulários do HTML.
      </p>

      <Section title="Exemplo">
        <p>Envie em branco para ver os erros.</p>
        <Demo />
      </Section>

      <Section title="Cada campo">
        <Cards
          items={[
            { title: 'Rótulo', text: 'Sempre visível, curto, sem dois-pontos. Sem rótulo só em caso raro, e com aria-label.' },
            { title: 'Ajuda', text: 'A propriedade description diz o formato ou o motivo antes do erro.' },
            { title: 'Obrigatório', text: 'isRequired marca com asterisco; necessityIndicator="label" escreve “(obrigatório)” ou “(opcional)”.' },
            { title: 'Erro', text: 'errorMessage diz como corrigir e toma o lugar da ajuda.' },
          ]}
        />
      </Section>

      <Section title="Validação e envio">
        <Points
          items={[
            'Por padrão vale a validação nativa do navegador: o erro aparece ao confirmar o campo ou ao enviar.',
            'validationBehavior="aria" só avisa, sem impedir o envio.',
            'Com React 19, a propriedade action do Form recebe os dados; com name em cada campo.',
            'Erros do servidor voltam por validationErrors, pelo name do campo.',
            'Vários erros pedem também um InlineAlert no alto.',
            'Um botão principal; evite “Limpar”, que apaga o trabalho sem querer.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://react-spectrum.adobe.com/forms' }

export default page
