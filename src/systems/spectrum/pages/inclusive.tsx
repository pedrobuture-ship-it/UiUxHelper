import { ActionButton, Link, Picker, PickerItem, TextField } from '@react-spectrum/s2'
import Edit from '@react-spectrum/s2/icons/Edit'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

function Page() {
  return (
    <>
      <p>
        Escrever para mais gente faz parte de construir o produto. Inclui quem usa tecnologia assistiva, mas vai além: quem lê em um segundo idioma, pessoas de várias idades, culturas e jeitos de
        pensar.
      </p>

      <Section title="Sobre pessoas">
        <Table
          head={['Escreva', 'Evite', 'Motivo']}
          rows={[
            ['pessoa com deficiência', 'portador, “os deficientes”', 'A pessoa não se resume a uma característica. Pergunte como ela prefere ser chamada.'],
            ['Amir usa cadeira de rodas', 'Amir é preso a uma cadeira de rodas', 'Não trate como sofrimento.'],
            ['as pessoas participantes', 'o participante, ele/ela', 'Não presuma gênero.'],
            ['indisponível, desativado', 'apagado, acinzentado', 'Descreva o estado, não a aparência.'],
            ['bloquear, permitir', 'lista negra, lista branca', 'Não atribua valor a cores de pele.'],
          ]}
        />
        <p>Só mencione uma característica pessoal quando ela for relevante, e só peça um dado pessoal se precisar dele, dizendo por quê.</p>
        <Live>
          <Picker label="Pronomes (opcional)" description="Aparecem ao lado do seu nome para o time." placeholder="Escolha…">
            <PickerItem id="ela">ela/dela</PickerItem>
            <PickerItem id="ele">ele/dele</PickerItem>
            <PickerItem id="elu">elu/delu</PickerItem>
            <PickerItem id="outro">Prefiro escrever</PickerItem>
            <PickerItem id="nao">Prefiro não dizer</PickerItem>
          </Picker>
        </Live>
      </Section>

      <Section title="Para ler sem esforço">
        <Points
          items={[
            'Frases curtas, uma ideia por frase, voz ativa. A referência em inglês é o nível de um 6º ano.',
            'Palavra comum antes da rebuscada: “comprar”, “ajudar”, “sobre”.',
            'Sem gíria, expressão idiomática ou jargão sem explicação.',
            'Texto alinhado ao começo da linha, sem justificar, com 50 a 75 caracteres por linha.',
            'Sigla pouco comum aparece por extenso na primeira vez.',
            'Deixe salvar um formulário longo e evite o botão de limpar tudo.',
          ]}
        />
      </Section>

      <Section title="Sem depender do visual">
        <Cards
          items={[
            { title: 'Sem direções', text: 'Organize no tempo (“primeiro”, “depois”), não no espaço (“acima”, “à esquerda”).' },
            { title: 'Sem só cor ou ícone', text: 'Diga com palavras o que a cor ou o desenho sugerem.' },
            { title: 'Links que se explicam', text: 'O texto do link diz para onde vai, sem “clique aqui”.' },
            { title: 'Texto alternativo', text: 'Acrescenta o que se perderia sem ver a imagem; imagem só decorativa não precisa.' },
          ]}
        />
        <Live className="sp-col">
          <ActionButton aria-label="Editar o perfil">
            <Edit />
          </ActionButton>
          <p>O botão acima só tem um ícone, então ganha um nome: “Editar o perfil”, não “lápis”.</p>
          <p>
            <Link href="https://spectrum.adobe.com/content/language-and-inclusivity/writing-with-visuals" target="_blank">
              Como escrever com imagens (em inglês)
            </Link>
          </p>
          <TextField label="E-mail" description="Diga o que informar, não o gesto: “Informe o e-mail”." type="email" />
        </Live>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/content/language-and-inclusivity/inclusive-ux-writing' }

export default page
