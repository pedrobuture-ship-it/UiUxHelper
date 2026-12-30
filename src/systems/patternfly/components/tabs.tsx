import { useState } from 'react'
import { Tab, TabContentBody, Tabs, TabTitleIcon, TabTitleText, type TabsProps } from '@patternfly/react-core'
import { BellIcon, CubesIcon, UsersIcon } from '@patternfly/react-icons'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines, state, useStateImport } from '../kit'

const names = ['Resumo', 'Eventos', 'Permissões', 'Histórico', 'Integrações', 'Faturas', 'Registros', 'Alertas']

function Demo({ values }: { values: Values }) {
  const [active, setActive] = useState<string | number>(0)
  const [extra, setExtra] = useState<number[]>([])
  const count = Number(values.count)
  const all = [...names.slice(0, count), ...extra.map((n) => `Nova aba ${n}`)]
  const iconList = [<CubesIcon key="a" />, <BellIcon key="b" />, <UsersIcon key="c" />]
  return (
    <div className="ptf-wide">
      <Tabs
        activeKey={active}
        onSelect={(_, k) => setActive(k)}
        aria-label="Partes do projeto"
        variant={values.variant as TabsProps['variant']}
        isBox={values.isBox as boolean}
        isFilled={values.isFilled as boolean}
        isVertical={values.isVertical as boolean}
        isOverflowHorizontal={values.overflow ? { showTabCount: true, defaultTitleText: 'Mais' } : undefined}
        onAdd={values.add ? () => setExtra([...extra, extra.length + 1]) : undefined}
        addButtonAriaLabel="Adicionar aba"
        backScrollAriaLabel="Rolar abas para trás"
        forwardScrollAriaLabel="Rolar abas para a frente"
      >
        {all.map((t, i) => (
          <Tab
            key={t}
            eventKey={i}
            isDisabled={!!values.disabled && i === 1}
            title={
              values.icons ? (
                <>
                  <TabTitleIcon>{iconList[i % 3]}</TabTitleIcon>
                  <TabTitleText>{t}</TabTitleText>
                </>
              ) : (
                <TabTitleText>{t}</TabTitleText>
              )
            }
          >
            <TabContentBody hasPadding>Conteúdo de “{t}”.</TabContentBody>
          </Tab>
        ))}
      </Tabs>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variação', 'default', [['default', 'Primária'], ['secondary', 'Secundária']], { prop: 'variant' }),
    range('count', 'Abas', 3, [2, 8, 1]),
    bool('isBox', 'Em caixa', false, { prop: 'isBox' }),
    bool('isFilled', 'Ocupar a largura', false, { prop: 'isFilled' }),
    bool('isVertical', 'Na vertical', false, { prop: 'isVertical' }),
    bool('icons', 'Ícones', false),
    bool('disabled', 'Desativar a segunda', false),
    bool('overflow', 'Excedentes num menu', false, { prop: 'isOverflowHorizontal', hint: 'Só aparece quando as abas não cabem: aumente a quantidade.' }),
    bool('add', 'Botão de adicionar', false, { prop: 'onAdd' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.count}-${values.isVertical}`} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Divide o conteúdo de <b>um mesmo assunto</b> em partes que a pessoa alterna sem sair da página.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Poucas abas, de nomes curtos.', node: <Demo values={{ count: 2 }} /> },
          bad: { caption: 'Muitas abas viram uma fila rolante que ninguém percorre.', node: <Demo values={{ count: 8 }} /> },
        },
        {
          title: 'Dois níveis',
          good: {
            caption: 'Primárias no nível de cima, secundárias dentro.',
            node: (
              <div className="ptf-wide">
                <Demo values={{ count: 2 }} />
                <Demo values={{ count: 2, variant: 'secondary' }} />
              </div>
            ),
          },
          bad: {
            caption: 'Duas fileiras iguais não mostram qual manda em qual.',
            node: (
              <div className="ptf-wide">
                <Demo values={{ count: 2 }} />
                <Demo values={{ count: 2 }} />
              </div>
            ),
          },
        },
      ]}
      tips={['O padrão sem caixa é o recomendado na maior parte dos casos.', 'Secundárias também servem para abas dentro de cartões e diálogos.', 'Passos em ordem são um assistente (Wizard), não abas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Tabs', 'Tab', 'TabTitleText', 'TabContentBody', ...(v.icons ? ['TabTitleIcon'] : [])],
      extraImports: [useStateImport, icons(!!v.icons && 'CubesIcon')],
      setup: [state('active', '0 as string | number')],
      body: lines(
        '<Tabs',
        '  activeKey={active}',
        '  onSelect={(_, key) => setActive(key)}',
        '  aria-label="Partes do projeto"',
        v.variant !== 'default' && ['  variant="secondary"', 'variant'],
        !!v.isBox && ['  isBox', 'isBox'],
        !!v.isFilled && ['  isFilled', 'isFilled'],
        !!v.isVertical && ['  isVertical', 'isVertical'],
        !!v.overflow && ["  isOverflowHorizontal={{ showTabCount: true, defaultTitleText: 'Mais' }}", 'overflow'],
        !!v.add && ['  onAdd={() => adicionarAba()}', 'add'],
        !!v.add && '  addButtonAriaLabel="Adicionar aba"',
        '>',
        ...names.slice(0, Number(v.count)).flatMap((t, i): [string, string][] => [
          [`  <Tab eventKey={${i}}${v.disabled && i === 1 ? ' isDisabled' : ''} title={${v.icons ? `<><TabTitleIcon><CubesIcon /></TabTitleIcon><TabTitleText>${t}</TabTitleText></>` : `<TabTitleText>${t}</TabTitleText>`}}>`, v.disabled && i === 1 ? 'disabled' : 'count'],
          [`    <TabContentBody hasPadding>Conteúdo de ${t}.</TabContentBody>`, 'count'],
          ['  </Tab>', 'count'],
        ]),
        '</Tabs>',
      ),
    }).concat(v.add ? lines('', 'function adicionarAba() {', '  // acrescente um item à sua lista de abas', '}') : []),
  props: propTable<TabsProps>()([
    { name: 'activeKey', type: 'number | string', default: '—', description: 'Aba aberta (controlado); defaultActiveKey deixa o componente cuidar.' },
    { name: 'onSelect', type: '(event, eventKey) => void', default: '—', description: 'Aba escolhida.' },
    { name: 'variant', type: "'default' | 'secondary'", default: "'default'", description: 'Nível visual.' },
    { name: 'isBox', type: 'boolean', default: 'false', description: 'Abas com fundo e bordas.' },
    { name: 'isFilled', type: 'boolean', default: 'false', description: 'Divide a largura entre as abas.' },
    { name: 'isVertical', type: 'boolean', default: 'false', description: 'Abas em coluna.' },
    { name: 'isOverflowHorizontal', type: 'boolean | { showTabCount, defaultTitleText }', default: 'false', description: 'Junta as que não cabem num menu.' },
    { name: 'onAdd', type: '(event) => void', default: '—', description: 'Mostra o botão de criar aba.' },
    { name: 'onClose', type: '(event, eventKey) => void', default: '—', description: 'Abas que se fecham.' },
  ]),
}

export default doc
