import { useState } from 'react'
import { Button, DescriptionList, DescriptionListDescription, DescriptionListGroup, DescriptionListTerm, Flex, TextInput, type TextInputProps } from '@patternfly/react-core'
import { CheckIcon, PencilAltIcon, TimesIcon } from '@patternfly/react-icons'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [saved, setSaved] = useState({ name: 'loja-web', owner: 'Equipe Vitrine' })
  const [draft, setDraft] = useState(saved)
  const [editing, setEditing] = useState<string>()
  const full = values.mode === 'full'
  const open = (key: string) => {
    setDraft(saved)
    setEditing(key)
  }
  const close = (save: boolean) => {
    if (save) setSaved(draft)
    setEditing(undefined)
  }
  return (
    <div className="stack ptf-full">
      {full && !editing && (
        <Button variant="link" isInline icon={<PencilAltIcon />} onClick={() => open('all')} style={{ alignSelf: 'flex-start' }}>
          Editar
        </Button>
      )}
      <DescriptionList isHorizontal>
        {(['name', 'owner'] as const).map((key) => {
          const label = key === 'name' ? 'Nome' : 'Responsável'
          const on = editing === key || editing === 'all'
          return (
            <DescriptionListGroup key={key}>
              <DescriptionListTerm>{label}</DescriptionListTerm>
              <DescriptionListDescription>
                <Flex flexWrap={{ default: 'nowrap' }} spaceItems={{ default: 'spaceItemsXs' }} alignItems={{ default: 'alignItemsCenter' }}>
                  {on ? <TextInput aria-label={label} value={draft[key]} onChange={(_, v) => setDraft({ ...draft, [key]: v })} style={{ width: 180 }} /> : <span>{saved[key]}</span>}
                  {!full && !on && <Button variant="plain" aria-label={`Editar ${label}`} icon={<PencilAltIcon />} onClick={() => open(key)} />}
                  {!full && on && (
                    <>
                      <Button variant="link" aria-label="Salvar" icon={<CheckIcon />} onClick={() => close(true)} />
                      <Button variant="plain" aria-label="Cancelar" icon={<TimesIcon />} onClick={() => close(false)} />
                    </>
                  )}
                </Flex>
              </DescriptionListDescription>
            </DescriptionListGroup>
          )
        })}
      </DescriptionList>
      {full && editing && (
        <div className="row">
          <Button onClick={() => close(true)}>Salvar</Button>
          <Button variant="link" onClick={() => close(false)}>
            Cancelar
          </Button>
        </div>
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Alcance', 'field', [
      ['field', 'Um campo', 'Mudanças pequenas e pontuais.'],
      ['full', 'A seção', 'Vários campos de uma vez, com Salvar e Cancelar.'],
    ], { prop: false }),
    bool('hint', 'Mostrar a nota', false, { prop: false, hint: 'Inline edit é um padrão, não um componente.' }),
  ],
  Preview: ({ values }) => (
    <div className="ptf-wide stack">
      <Demo key={String(values.mode)} values={values} />
      {!!values.hint && <small>Montado com DescriptionList, TextInput e Button.</small>}
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Edição no lugar muda um valor <b>sem sair da tela</b>: lápis para abrir, sinal de certo para salvar, X para
          desistir. É um padrão montado com outras peças (em tabelas, o Table tem modo de edição por linha).
        </>
      }
      sections={[
        {
          title: 'Quando usar',
          good: { caption: 'Ajuste frequente de um dado que já está à vista.', node: <Demo values={{ mode: 'field' }} /> },
          bad: { caption: 'Se editar é o objetivo da tela, use um formulário.', node: <TextInput aria-label="Nome" value="Cadastro completo…" onChange={() => {}} /> },
        },
      ]}
      tips={['Os botões só com ícone precisam de aria-label.', 'Campos que não mudam continuam com cara de leitura.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'TextInput'],
      extraImports: [useStateImport, icons('CheckIcon', 'PencilAltIcon', 'TimesIcon')],
      setup: [line('const [editing, setEditing] = useState(false)'), line("const [name, setName] = useState('loja-web')"), line('')],
      body: [
        line('editing ? (', 'mode'),
        line('  <>'),
        line('    <TextInput aria-label="Nome" value={name} onChange={(_, v) => setName(v)} />'),
        ...(v.mode === 'field'
          ? [line('    <Button variant="link" aria-label="Salvar" icon={<CheckIcon />} onClick={() => setEditing(false)} />', 'mode'), line('    <Button variant="plain" aria-label="Cancelar" icon={<TimesIcon />} onClick={() => setEditing(false)} />', 'mode')]
          : [line('    <Button onClick={() => setEditing(false)}>Salvar</Button>', 'mode'), line('    <Button variant="link" onClick={() => setEditing(false)}>Cancelar</Button>', 'mode')]),
        line('  </>'),
        line(') : ('),
        line('  <>'),
        line('    {name}'),
        line(v.mode === 'field' ? '    <Button variant="plain" aria-label="Editar nome" icon={<PencilAltIcon />} onClick={() => setEditing(true)} />' : '    <Button variant="link" icon={<PencilAltIcon />} onClick={() => setEditing(true)}>Editar</Button>', 'mode'),
        line('  </>'),
        line(')'),
      ],
    }),
  props: propTable<TextInputProps>()([
    { name: 'value', type: 'string', default: '—', description: 'Valor em edição (TextInput).' },
    { name: 'onChange', type: '(event, value) => void', default: '—', description: 'Atualiza o rascunho; só grave no Salvar.' },
    { name: 'validated', type: "'default' | 'success' | 'warning' | 'error'", default: "'default'", description: 'Aponte o erro antes de salvar.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome do campo, já que o rótulo fica fora dele.' },
  ]),
}

export default doc
