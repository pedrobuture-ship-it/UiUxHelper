import { Icon } from '@patternfly/react-core'
import {
  RhUiAddCircleIcon, RhUiCloseIcon, RhUiCopyIcon, RhUiDownloadIcon, RhUiEditIcon, RhUiEllipsisVerticalIcon, RhUiErrorIcon, RhUiExternalLinkIcon,
  RhUiFilterIcon, RhUiFolderIcon, RhUiInformationIcon, RhUiLockIcon, RhUiNotificationIcon, RhUiQuestionMarkCircleIcon, RhUiSearchIcon, RhUiSettingsIcon,
  RhUiStarIcon, RhUiSyncIcon, RhUiTrashIcon, RhUiUploadIcon, RhUiUsersIcon, RhUiWarningIcon,
} from '@patternfly/react-icons'
import { Copy, Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Tokens } from '../tokens'

const icons = {
  RhUiAddCircleIcon, RhUiCloseIcon, RhUiCopyIcon, RhUiDownloadIcon, RhUiEditIcon, RhUiEllipsisVerticalIcon, RhUiErrorIcon, RhUiExternalLinkIcon,
  RhUiFilterIcon, RhUiFolderIcon, RhUiInformationIcon, RhUiLockIcon, RhUiNotificationIcon, RhUiQuestionMarkCircleIcon, RhUiSearchIcon, RhUiSettingsIcon,
  RhUiStarIcon, RhUiSyncIcon, RhUiTrashIcon, RhUiUploadIcon, RhUiUsersIcon, RhUiWarningIcon,
}

function Page({ dark }: { dark: boolean }) {
  return (
    <>
      <p>
        O PatternFly recomenda os ícones <b>Red Hat UI</b> (<code>rh-ui-*</code>), do pacote{' '}
        <code>@patternfly/react-icons</code>. Os conjuntos antigos (Font Awesome e <code>pf</code>) ainda funcionam, mas
        não são indicados para trabalho novo.
      </p>

      <Section title="Alguns comuns">
        <p>Clique para copiar o nome do componente.</p>
        <div className="icons">
          {Object.entries(icons).map(([name, Glyph]) => (
            <Copy key={name} text={name} className="">
              <Icon size="xl">
                <Glyph />
              </Icon>
              <code title={name}>{name.slice(4, -4)}</code>
            </Copy>
          ))}
        </div>
        <Snippet code={`import { Icon } from '@patternfly/react-core'\nimport { RhUiStarIcon } from '@patternfly/react-icons'\n\n<Icon size="lg">\n  <RhUiStarIcon />\n</Icon>`} />
      </Section>

      <Section title="Junto de texto">
        <p>O ícone acompanha o tamanho do texto e fica centralizado com ele.</p>
        <Tokens
          dark={dark}
          rows={[
            ['global--icon--size--font--heading--h1', 'Com H1.'],
            ['global--icon--size--font--heading--h2', 'Com H2.'],
            ['global--icon--size--font--heading--h3', 'Com H3.'],
            ['global--icon--size--font--body--lg', 'Com texto grande.'],
            ['global--icon--size--font--body--default', 'Com texto comum.'],
            ['global--icon--size--font--body--sm', 'Com texto pequeno.'],
          ]}
        />
      </Section>

      <Section title="Sozinho">
        <Tokens
          dark={dark}
          sample={(css) => <RhUiStarIcon style={{ width: css, height: css }} />}
          rows={[
            ['global--icon--size--sm', 'Pequeno.'],
            ['global--icon--size--md', 'Médio: o mais usado.'],
            ['global--icon--size--lg', 'Grande.'],
            ['global--icon--size--xl', 'Extra grande.'],
            ['global--icon--size--2xl', 'Usos raros.'],
            ['global--icon--size--3xl', 'Usos raros.'],
          ]}
        />
      </Section>

      <Section title="Trocar o conjunto antigo">
        <p>
          A classe <code>pf-v6-icon-set-rh-ui</code>, num elemento de fora (em geral o <code>html</code>), troca os ícones
          antigos pelos da Red Hat sem mudar cada importação.
        </p>
      </Section>

      <Section title="Acessibilidade">
        <Table
          head={['Ícone', 'O que fazer']}
          rows={[
            ['Decorativo', <>Esconder do leitor de tela (<code>aria-hidden</code>).</>],
            ['Com significado', 'Dar o mesmo recado em texto ou dica.'],
            ['Botão só com ícone', <><code>aria-label</code> no botão, de preferência com tooltip.</>],
          ]}
        />
        <Points items={['Cor de status só com o ícone do mesmo status.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/foundations-and-styles/iconography' }

export default page
