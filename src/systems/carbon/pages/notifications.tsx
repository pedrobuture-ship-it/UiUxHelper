import { ActionableNotification, Callout, InlineNotification } from '@carbon/react'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const statuses = {
  info: ['Informação', 'Há uma versão nova do relatório.'],
  success: ['Sucesso', 'Formulário enviado.'],
  warning: ['Atenção', 'Sua sessão expira em 2 minutos.'],
  error: ['Erro', 'O arquivo não subiu. Tente de novo.'],
} as const

function Page() {
  const [status, setStatus] = useState<keyof typeof statuses>('info')
  const [title, subtitle] = statuses[status]

  return (
    <>
      <p>Um aviso precisa ser relevante, chegar na hora e dizer o que fazer. Aviso demais cansa e passa a ser ignorado.</p>

      <Section title="Situação">
        <Segmented label="Status" value={status} options={Object.entries(statuses).map(([k, v]) => [k, v[0]] as [keyof typeof statuses, string])} onChange={setStatus} />
        <InlineNotification kind={status} title={title} subtitle={subtitle} lowContrast hideCloseButton />
        <ActionableNotification kind={status} title={title} subtitle={subtitle} lowContrast inline actionButtonLabel="Ver detalhes" hideCloseButton hasFocus={false} />
        {/* Callout só tem os tipos informativo e de atenção. */}
        {(status === 'info' || status === 'warning') && <Callout kind={status} title={title} subtitle={subtitle} lowContrast />}
      </Section>

      <Section title="Formato">
        <Table
          head={['Formato', 'Para que', 'Some']}
          rows={[
            ['Na página (inline)', 'Retorno ligado a uma área ou campo.', 'Quando resolvido ou fechado.'],
            ['Toast', 'Recado curto, sem interromper.', 'Sozinho, se não tiver ação.'],
            ['Com ação', 'Precisa de um botão.', 'Só com a ação ou ao fechar.'],
            ['Callout', 'Destaque que já faz parte da página.', 'Não some.'],
            ['Faixa (banner)', 'Recado do sistema todo.', 'Quando a pessoa fecha.'],
            ['Painel', 'Central com o histórico.', 'A pessoa abre e fecha.'],
            ['Modal', 'Crítico: exige resposta agora.', 'Bloqueia até a resposta.'],
          ]}
        />
      </Section>

      <Section title="Origem">
        <Points
          items={[
            'Gerado pela tarefa: responde a uma ação e aparece perto dela.',
            'Gerado pelo sistema: conexão perdida, manutenção, relatório pronto.',
            'Só avise o que importa para o objetivo da pessoa.',
            'Quanto mais interrompe o formato, mais sério deve ser o motivo.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications' }
export default page
