import { Banner, Button, Checkbox, FormControl, Stack, TextInput } from '@primer/react'
import { useRef, useState, type FormEvent } from 'react'
import { Points, Section } from '../../page'
import type { PageDoc } from '../../types'

function Demo() {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const problem = !name ? 'Digite um nome para o repositório' : /\s/.test(name) ? 'Use hífens no lugar de espaços' : ''
    setError(problem)
    setDone(!problem)
    if (problem) input.current?.focus()
  }

  return (
    <form noValidate onSubmit={submit} style={{ maxWidth: 320 }}>
      <Stack gap="normal">
        {done && <Banner title="Repositório criado" variant="success" layout="compact" />}
        <FormControl required>
          <FormControl.Label>Nome do repositório</FormControl.Label>
          <TextInput ref={input} block value={name} onChange={(e) => (setName(e.target.value), setDone(false))} aria-invalid={!!error} validationStatus={error ? 'error' : undefined} />
          {error ? <FormControl.Validation variant="error">{error}</FormControl.Validation> : <FormControl.Caption>Curto e fácil de lembrar.</FormControl.Caption>}
        </FormControl>
        <FormControl>
          <Checkbox />
          <FormControl.Label>Adicionar um README</FormControl.Label>
        </FormControl>
        <div>
          <Button type="submit" variant="primary">
            Criar repositório
          </Button>
        </div>
      </Stack>
    </form>
  )
}

function Page() {
  return (
    <>
      <p>
        Um bom formulário pede pouco e exige pouco esforço: <b>uma coluna</b>, ordem previsível e erros que ensinam a
        consertar.
      </p>

      <Section title="Experimente">
        <p>Envie vazio, ou com espaço no nome.</p>
        <Demo />
      </Section>

      <Section title="Rótulos e legendas">
        <Points
          items={[
            'Rótulo sempre presente, curto (umas três palavras), em caixa de frase.',
            'Legenda só quando acrescenta algo; com erro na tela, ela dá lugar à mensagem.',
            'Marque o que é obrigatório, na tela e no código.',
            'A largura do campo sugere o tamanho da resposta.',
          ]}
        />
      </Section>

      <Section title="Validação">
        <Points
          items={[
            'Valide ao enviar, para a pessoa preencher sem interrupções.',
            'Leve o foco ao primeiro campo errado; com três ou mais erros, ofereça um resumo.',
            'Campo errado recebe aria-invalid e aria-describedby apontando para a mensagem.',
            'Use a validação do Primer, não os balões do navegador.',
            'Não desative o botão de enviar: ele não explica o que falta.',
          ]}
        />
      </Section>

      <Section title="Campos que aparecem depois">
        <p>
          Mostrar um campo só quando outro é marcado mantém o formulário enxuto. Ele fica logo abaixo de quem o revelou,
          com rótulo próprio, mesmo que escondido visualmente.
        </p>
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/ui-patterns/forms/' } satisfies PageDoc
