import { Button, Field, Image, Input, Link } from '@fluentui/react-components'
import { useState } from 'react'
import { Points, Section } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

// Contraste da WCAG: razão entre as luminâncias relativas.
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

function Checker() {
  const [fg, setFg] = useState('#8a8a8a')
  const [bg, setBg] = useState('#ffffff')
  const ratio = contrast(fg, bg)
  const result = (min: number) => (ratio >= min ? '✓ passa' : '✗ reprova')

  return (
    <>
      <div className="options">
        <label className="control">
          <span>Texto</span>
          <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} />
        </label>
        <label className="control">
          <span>Fundo</span>
          <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} />
        </label>
      </div>
      <div style={{ padding: 16, borderRadius: 8, background: bg, color: fg }}>
        <div style={{ fontSize: 24 }}>Texto grande de exemplo</div>
        <div>Texto comum de exemplo, com o tamanho de um parágrafo.</div>
      </div>
      <p role="status">
        Contraste <b>{(Math.floor(ratio * 100) / 100).toFixed(2)}:1</b> · texto comum (4,5:1): {result(4.5)} · texto grande e ícones (3:1): {result(3)}
      </p>
    </>
  )
}

function Page() {
  return (
    <>
      <p>
        O objetivo é que todos tenham a mesma qualidade de experiência. Segundo o site, os componentes do Fluent atendem
        ou superam a <b>WCAG 2.1 AA</b>. O resto depende de como a tela é montada.
      </p>

      <Section title="Contraste">
        <Checker />
      </Section>

      <Section title="Estrutura">
        <p>Organização clara e previsível, com títulos em ordem, para quem passa o olho e para quem usa leitor de tela.</p>
        <Compare
          good={{ caption: 'Um nível de cada vez.', node: <div><b style={{ fontSize: 20 }}>Pedidos</b><div><b>Abertos</b></div><div><b>Concluídos</b></div></div> }}
          bad={{ caption: 'Tudo grande: nada se destaca.', node: <div><b style={{ fontSize: 20 }}>Pedidos</b><br /><b style={{ fontSize: 20 }}>Abertos</b><br /><b style={{ fontSize: 20 }}>Concluídos</b></div> }}
        />
      </Section>

      <Section title="Teclado e foco">
        <p>
          Clique no primeiro campo e aperte <kbd>Tab</kbd>: o foco deve andar da esquerda para a direita e de cima para
          baixo, sempre visível.
        </p>
        <div className="demo options">
          <Field label="1. Nome">
            <Input />
          </Field>
          <Field label="2. Telefone">
            <Input />
          </Field>
          <Button appearance="primary">3. Salvar</Button>
        </div>
        <p>
          Ao fechar algo temporário, como um diálogo, o foco volta para onde estava. O componente <Link href="#/fluent/dialog">Dialog</Link>{' '}
          já faz isso.
        </p>
      </Section>

      <Section title="Zoom e telas pequenas">
        <Points
          items={[
            'Sem rolagem horizontal com zoom de até 400%, o que significa desenhar até 320px de largura.',
            'Aumentar só o texto em 200% não pode cortar conteúdo.',
            'No Android, a escala pode variar por fabricante e versão.',
          ]}
        />
      </Section>

      <Section title="Imagens, áudio e vídeo">
        <Compare
          good={{ caption: 'alt descreve o que importa.', node: <><Image src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='40'%3E%3Cpath d='M0 40 25 10l20 18 12-10 23 22z' fill='%230f6cbd'/%3E%3C/svg%3E" alt="Gráfico: vendas em alta" width={80} /><code>alt="Gráfico: vendas em alta"</code></> }}
          bad={{ caption: 'O leitor de tela não diz nada de útil.', node: <code>alt="imagem123.png"</code> }}
        />
        <Points items={['Legendas em vídeos, de preferência ajustáveis pela pessoa.', 'Se não der para ajustar, garanta o contraste da legenda.']} />
      </Section>

      <Section title="Texto">
        <Points items={['Linguagem simples, curta, consistente e descritiva.', 'Cada frase acrescenta algo novo.', 'Evite jargão: ajuda quem lê por cima e quem não tem o idioma como primeiro.']} />
      </Section>

      <Section title="Código e entrega">
        <Points
          items={[
            'Pense em acessibilidade do primeiro rascunho ao último elemento.',
            'HTML semântico e os padrões do WAI-ARIA Authoring Practices.',
            'Na especificação, documente ordem de foco, anotações para leitor de tela e estrutura, com o mesmo cuidado dado a cores e espaços.',
          ]}
        />
        <p>
          <a href="https://www.w3.org/WAI/ARIA/apg/" target="_blank" rel="noreferrer">WAI-ARIA Authoring Practices ↗</a> ·{' '}
          <a href="https://inclusive.microsoft.design/" target="_blank" rel="noreferrer">Microsoft Inclusive Design ↗</a>
        </p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/accessibility' }
export default page
