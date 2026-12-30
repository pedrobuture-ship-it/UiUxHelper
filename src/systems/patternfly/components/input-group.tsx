import { Button, InputGroup, InputGroupItem, InputGroupText, TextInput, type InputGroupProps } from '@patternfly/react-core'
import { CopyIcon, SearchIcon } from '@patternfly/react-icons'
import { jsx, line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const Demo = ({ values }: { values: Values }) => (
  <InputGroup>
    {!!values.prefix && (
      <InputGroupItem>
        <InputGroupText>https://</InputGroupText>
      </InputGroupItem>
    )}
    <InputGroupItem isFill>
      <TextInput aria-label="Endereço" placeholder="loja.exemplo.test" />
    </InputGroupItem>
    {!!values.suffix && (
      <InputGroupItem isPlain={values.isPlain as boolean}>
        <InputGroupText isPlain={values.isPlain as boolean}>/api</InputGroupText>
      </InputGroupItem>
    )}
    {values.button !== 'none' && (
      <InputGroupItem>
        {values.button === 'text' ? <Button variant="control">Testar</Button> : <Button variant="control" aria-label={values.button === 'search' ? 'Buscar' : 'Copiar'} icon={values.button === 'search' ? <SearchIcon /> : <CopyIcon />} />}
      </InputGroupItem>
    )}
  </InputGroup>
)

const doc: ComponentDoc = {
  controls: [
    bool('prefix', 'Texto antes', true, { prop: 'InputGroupText' }),
    bool('suffix', 'Texto depois', false, { prop: 'InputGroupText' }),
    bool('isPlain', 'Texto sem borda', false),
    choice('button', 'Botão', 'text', [['none', 'Nenhum'], ['text', 'Com texto'], ['search', 'Buscar'], ['copy', 'Copiar']], { prop: 'Button variant="control"' }),
  ],
  Preview: ({ values }) => (
    <div className="ptf-wide">
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Input group <b>cola</b> um campo a textos, botões ou menus que fazem parte da mesma entrada.
        </>
      }
      sections={[
        {
          title: 'O que unir',
          good: { caption: 'O prefixo faz parte do valor.', node: <Demo values={{ prefix: true, button: 'none' }} /> },
          bad: { caption: 'Ações sem relação com o campo não entram no grupo.', node: <InputGroup><InputGroupItem isFill><TextInput aria-label="Endereço" /></InputGroupItem><InputGroupItem><Button variant="control">Sair da conta</Button></InputGroupItem></InputGroup> },
        },
      ]}
      tips={['Use a variante control nos botões do grupo.', 'O campo principal leva isFill para ocupar o espaço que sobrar.']}
    />
  ),
  code: (v) =>
    example({
      imports: [...(v.button !== 'none' ? ['Button'] : []), 'InputGroup', 'InputGroupItem', ...(v.prefix || v.suffix ? ['InputGroupText'] : []), 'TextInput'],
      extraImports: [icons(v.button === 'search' && 'SearchIcon', v.button === 'copy' && 'CopyIcon')],
      body: jsx('InputGroup', [], [
        ...(v.prefix ? [line('<InputGroupItem><InputGroupText>https://</InputGroupText></InputGroupItem>', 'prefix')] : []),
        line('<InputGroupItem isFill>'),
        line('  <TextInput aria-label="Endereço" />'),
        line('</InputGroupItem>'),
        ...(v.suffix ? [line(v.isPlain ? '<InputGroupItem isPlain><InputGroupText isPlain>/api</InputGroupText></InputGroupItem>' : '<InputGroupItem><InputGroupText>/api</InputGroupText></InputGroupItem>', 'suffix')] : []),
        ...(v.button !== 'none'
          ? [
              line('<InputGroupItem>', 'button'),
              line(v.button === 'text' ? '  <Button variant="control">Testar</Button>' : v.button === 'search' ? '  <Button variant="control" aria-label="Buscar" icon={<SearchIcon />} />' : '  <Button variant="control" aria-label="Copiar" icon={<CopyIcon />} />', 'button'),
              line('</InputGroupItem>', 'button'),
            ]
          : []),
      ]),
    }),
  props: propTable<InputGroupProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'InputGroupItem (isFill, isBox, isPlain, isDisabled) e InputGroupText.' },
    { name: 'className', type: 'string', default: '—', description: 'Classe CSS extra.' },
  ]),
}

export default doc
