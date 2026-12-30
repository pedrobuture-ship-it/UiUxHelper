import { Banner, Flex, FlexItem, type BannerProps } from '@patternfly/react-core'
import { InfoCircleIcon } from '@patternfly/react-icons'
import { jsx, propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'

function Demo({ values }: { values: Values }) {
  const status = values.status && values.status !== 'none' ? (values.status as BannerProps['status']) : undefined
  return (
    <div className="ptf-full">
      <Banner {...(status ? { status } : { color: values.color as BannerProps['color'] })} screenReaderText="Aviso do sistema" isPill={values.isPill as boolean}>
        {values.icon ? (
          <Flex spaceItems={{ default: 'spaceItemsSm' }} justifyContent={{ default: 'justifyContentCenter' }} flexWrap={{ default: 'nowrap' }}>
            <FlexItem>
              <InfoCircleIcon />
            </FlexItem>
            <FlexItem>{String(values.text)}</FlexItem>
          </Flex>
        ) : (
          String(values.text)
        )}
      </Banner>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('text', 'Texto', 'Há uma atualização disponível.'),
    choice('status', 'Estado', 'info', [['none', 'Nenhum'], ['success', 'Sucesso'], ['warning', 'Atenção'], ['danger', 'Perigo'], ['info', 'Informação'], ['custom', 'Próprio']], { prop: 'status' }),
    choice('color', 'Cor sem estado', 'blue', [['blue', 'Azul'], ['green', 'Verde'], ['purple', 'Roxo'], ['teal', 'Verde-água'], ['yellow', 'Amarelo']], { prop: 'color', hint: 'Só vale sem estado.' }),
    bool('icon', 'Ícone', true),
    bool('isPill', 'Em pílula', false, { prop: 'isPill' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma faixa de <b>uma linha</b> para o que vale para a tela ou o sistema inteiro.
        </>
      }
      sections={[
        {
          title: 'Tamanho do recado',
          good: { caption: 'Uma frase curta, sem ação obrigatória.', node: <Demo values={{ text: 'Manutenção às 22h.', status: 'warning', icon: true }} /> },
          bad: { caption: 'Várias linhas pedem um Alert.', node: <Demo values={{ text: 'Haverá manutenção às 22h, com interrupção de várias funções; salve o trabalho, avise a equipe e consulte o calendário.', status: 'warning' }} /> },
        },
      ]}
      tips={['Quando a cor indica estado, ponha também um ícone.', 'Se há uma ação importante a fazer, use uma dica (Hint).']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Banner', ...(v.icon ? ['Flex', 'FlexItem'] : [])],
      extraImports: [icons(!!v.icon && 'InfoCircleIcon')],
      body: jsx(
        'Banner',
        [
          v.status !== 'none' ? { text: `status="${v.status}"`, key: 'status' } : { text: `color="${v.color}"`, key: 'color' },
          { text: 'screenReaderText="Aviso do sistema"' },
          !!v.isPill && { text: 'isPill', key: 'isPill' },
        ],
        v.icon
          ? lines(['<Flex spaceItems={{ default: \'spaceItemsSm\' }}>', 'icon'], '  <FlexItem><InfoCircleIcon /></FlexItem>', [`  <FlexItem>{${JSON.stringify(String(v.text))}}</FlexItem>`, 'text'], '</Flex>')
          : lines([`{${JSON.stringify(String(v.text))}}`, 'text']),
      ),
    }),
  props: propTable<BannerProps>()([
    { name: 'status', type: "'success' | 'warning' | 'danger' | 'info' | 'custom'", default: '—', description: 'Cor de estado.' },
    { name: 'color', type: "'red' | 'blue' | 'green' | 'purple' …", default: '—', description: 'Cor sem significado.' },
    { name: 'isSticky', type: 'boolean', default: 'false', description: 'Fica presa ao topo na rolagem.' },
    { name: 'isPill', type: 'boolean', default: 'false', description: 'Cantos arredondados.' },
    { name: 'screenReaderText', type: 'string', default: '—', description: 'Explica o estado a leitores de tela.' },
  ]),
}

export default doc
