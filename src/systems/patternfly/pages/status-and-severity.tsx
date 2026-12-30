import { Icon } from '@patternfly/react-core'
import {
  RhUiCheckCircleFillIcon, RhUiErrorFillIcon, RhUiInformationFillIcon, RhUiNotificationFillIcon, RhUiSeverityCriticalFillIcon, RhUiSeverityImportantFillIcon,
  RhUiSeverityMinorFillIcon, RhUiSeverityModerateFillIcon, RhUiSeverityNoneFillIcon, RhUiSeverityUndefinedFillIcon, RhUiWarningFillIcon,
} from '@patternfly/react-icons'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Swatches } from '../tokens'

const status = [
  ['danger', 'Perigo', RhUiErrorFillIcon, 'Erro grave ou que impede continuar.'],
  ['warning', 'Atenção', RhUiWarningFillIcon, 'Problema que não impede continuar.'],
  ['success', 'Sucesso', RhUiCheckCircleFillIcon, 'Tarefa concluída sem erro.'],
  ['info', 'Informação', RhUiInformationFillIcon, 'Mensagem informativa.'],
  ['custom', 'Personalizado', RhUiNotificationFillIcon, 'Aviso genérico, sem gravidade.'],
] as const

const severity = [
  ['critical', 'Crítica', RhUiSeverityCriticalFillIcon, 'Só para o mais grave.'],
  ['important', 'Importante', RhUiSeverityImportantFillIcon, 'Ameaça alta.'],
  ['moderate', 'Moderada', RhUiSeverityModerateFillIcon, 'Ameaça média.'],
  ['minor', 'Menor', RhUiSeverityMinorFillIcon, 'Ameaça baixa.'],
  ['none', 'Nenhuma', RhUiSeverityNoneFillIcon, 'Sem ameaça.'],
  ['undefined', 'Indefinida', RhUiSeverityUndefinedFillIcon, 'Ainda não determinada.'],
] as const

function Page({ dark }: { dark: boolean }) {
  return (
    <>
      <p>
        <b>Status</b> diz como algo está; <b>severidade</b> diz o tamanho do impacto de um problema. Os ícones de um não
        servem para o outro. Os dois se comunicam com <b>texto, cor e ícone</b> juntos.
      </p>

      <Section title="Status">
        <Table
          head={['Status', 'Ícone', 'Quando']}
          rows={status.map(([key, label, Glyph, use]) => [
            label,
            <Icon size="lg" status={key}>
              <Glyph />
            </Icon>,
            use,
          ])}
        />
        <Swatches dark={dark} items={status.map(([key, label]) => [`global--icon--color--status--${key}--default`, label])} />
        <Points items={['Não use ícone de status sem rótulo ou contexto.', 'Não troque as cores entre os status.']} />
      </Section>

      <Section title="Severidade">
        <Table
          head={['Nível', 'Ícone', 'Quando']}
          rows={severity.map(([key, label, Glyph, use]) => [
            label,
            <Icon size="lg">
              <Glyph style={{ color: `var(--pf-t--global--icon--color--severity--${key}--default)` }} />
            </Icon>,
            use,
          ])}
        />
        <Swatches dark={dark} items={severity.map(([key, label]) => [`global--icon--color--severity--${key}--default`, label])} />
      </Section>

      <Section title="Escalas">
        <Table
          head={['Pontos', 'Níveis, do mais grave ao menos grave']}
          rows={[
            ['6', 'Crítica, importante, moderada, menor, nenhuma, indefinida.'],
            ['5', 'As quatro primeiras e nenhuma ou indefinida.'],
            ['4', 'Crítica, importante, moderada, menor.'],
            ['3', 'Crítica, moderada, menor.'],
          ]}
        />
        <Points items={['Em conjunto, mostre a contagem de cada nível; ela pode levar aos itens.', 'Num problema só, escreva o nome do nível junto.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/patterns/status-and-severity' }

export default page
