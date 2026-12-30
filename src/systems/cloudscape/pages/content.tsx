import FormField from '@cloudscape-design/components/form-field'
import Input from '@cloudscape-design/components/input'
import StatusIndicator from '@cloudscape-design/components/status-indicator'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

/** Regras de rótulo de botão que dá para conferir sozinho. */
function problems(label: string) {
  const words = label.trim().split(/\s+/).filter(Boolean)
  const found: string[] = []
  if (words.length > 2) found.push('Mais de duas palavras: só alongue se for preciso para ficar claro.')
  if (/[.!?:…]$/.test(label.trim())) found.push('Sem pontuação no fim.')
  if (words.some((w) => /^(o|a|os|as|um|uma|uns|umas)$/i.test(w))) found.push('Sem artigo.')
  if (/^sim\b/i.test(label.trim())) found.push('Não responda com “Sim”: diga a ação.')
  if (/&/.test(label)) found.push('Sem “&”.')
  if (words.length > 1 && words.slice(1).every((w) => /^[A-ZÀ-Ú]/.test(w))) found.push('Maiúscula só no começo e em nomes próprios.')
  return found
}

function Page() {
  const [label, setLabel] = useState('Sim, excluir a fila!')
  const found = problems(label)

  return (
    <>
      <p>
        No Cloudscape, o texto faz parte da interface: cada componente e padrão vem com suas regras de escrita. Elas são
        pensadas para o inglês; abaixo está o que vale também em português.
      </p>

      <Section title="Teste um rótulo de botão">
        <div className="demo">
          <div className="cs-field">
            <FormField label="Rótulo" constraintText="Verbo de ação, uma ou duas palavras.">
              <Input value={label} onChange={({ detail }) => setLabel(detail.value)} />
            </FormField>
          </div>
          <div style={{ marginTop: 12 }} aria-live="polite">
            {!label.trim() ? (
              <StatusIndicator type="info">Escreva um rótulo.</StatusIndicator>
            ) : found.length ? (
              found.map((f) => (
                <div key={f}>
                  <StatusIndicator type="warning">{f}</StatusIndicator>
                </div>
              ))
            ) : (
              <StatusIndicator type="success">Passa nas regras conferidas aqui.</StatusIndicator>
            )}
          </div>
        </div>
      </Section>

      <Section title="Regras gerais">
        <Points
          items={[
            'Maiúscula só na primeira letra e em nomes próprios e de marca.',
            'Frases terminam com ponto; títulos e botões, não. Nada de exclamação.',
            'Presente e voz ativa.',
            'Sem “por favor”, reticências, “&”, “ex.”, “i.e.” ou “etc.”.',
            'Não dependa da posição na tela: diga “anterior” e “a seguir”, não “acima” e “abaixo”.',
            'Não dependa do aparelho: “escolha” ou “selecione”, não “clique”.',
          ]}
        />
      </Section>

      <Section title="Formatos prontos">
        <Table
          head={['Situação', 'Formato', 'Exemplo']}
          rows={[
            ['Campo obrigatório vazio', 'diga qual campo é obrigatório', 'Nome do alarme é obrigatório.'],
            ['Formato inválido', 'peça um valor válido', 'Informe um e-mail válido.'],
            ['Valores não batem', 'uma frase e o próximo passo', 'O código não confere. Atualize o código e tente de novo.'],
            ['Limite do campo', 'no texto de apoio, antes do erro', 'O nome deve ter de 1 a 100 caracteres.'],
            ['Aviso de sucesso', 'o que foi feito e em quê', 'A fila pedidos foi criada.'],
            ['Tela vazia', '“Nenhum” + o recurso', 'Nenhuma fila'],
          ]}
        />
      </Section>

      <Section title="Tom">
        <Points
          items={[
            'Linguagem do dia a dia, sem jargão, mas sem esconder o detalhe que ajuda a resolver.',
            'Não culpe quem está usando.',
            'Sempre que der, diga o que fazer em seguida.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/components/button/' }

export default page
