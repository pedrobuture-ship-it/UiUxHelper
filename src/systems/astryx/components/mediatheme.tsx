import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { MediaTheme, type MediaThemeProps } from '@astryxdesign/core/theme'
import { line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const surfaces: Record<string, string> = { dark: '#14233b', light: '#f4ead2' }

const sample = (
  <VStack gap={2}>
    <Text type="body" weight="semibold">
      Álbum de viagem
    </Text>
    <Text type="supporting">24 fotos</Text>
    <HStack gap={2}>
      <Button variant="primary" label="Abrir" />
      <Button variant="ghost" label="Compartilhar" />
    </HStack>
  </VStack>
)

const doc: ComponentDoc = {
  controls: [
    choice('surface', 'Fundo', 'dark', [['dark', 'Escuro'], ['light', 'Claro']]),
    choice('mode', 'mode', 'auto', [['dark', 'dark'], ['light', 'light'], ['auto', 'auto'], ['off', 'off']]),
  ],
  Preview: ({ values }) => (
    <div key={String(values.surface)} style={{ background: surfaces[String(values.surface)], padding: 'var(--spacing-6)', borderRadius: 'var(--radius-container)' }} className="ax-narrow">
      <MediaTheme mode={values.mode as MediaThemeProps['mode']}>{sample}</MediaTheme>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>MediaTheme ajusta as cores de um trecho colocado sobre <b>fundo invertido</b>: foto, vídeo, véu escuro, faixa colorida. Ele não pinta o fundo.</>}
      sections={[
        {
          title: 'Sobre fundo escuro',
          good: {
            caption: 'Com MediaTheme, texto e botões ficam claros.',
            node: (
              <Card style={{ background: surfaces.dark }}>
                <MediaTheme mode="dark">
                  <Text type="body">Legenda da foto</Text>
                </MediaTheme>
              </Card>
            ),
          },
          bad: {
            caption: 'Sem ele, num tema claro o texto escuro some no fundo.',
            node: (
              <Card style={{ background: surfaces.dark }}>
                <MediaTheme mode="light">
                  <Text type="body">Legenda da foto</Text>
                </MediaTheme>
              </Card>
            ),
          },
        },
      ]}
      tips={['Não serve de modo escuro da aplicação: para isso, o mode do Theme.', 'auto mede o fundo; quando a cor vem de um token, prefira auto a supor o lado.', 'Pinte o fundo no elemento de fora.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['MediaTheme', 'Text'],
      body: [
        line(`<div style={{ background: '${surfaces[String(v.surface)]}', padding: 24 }}>`, 'surface'),
        line('  <MediaTheme'),
        ...[str('mode', v.mode)].flatMap((a) => (a ? [{ ...a, text: `    ${a.text}` }] : [])),
        line('  >'),
        line('    <Text type="body">Álbum de viagem</Text>'),
        line('  </MediaTheme>'),
        line('</div>'),
      ],
    }),
  props: propTable<MediaThemeProps>()([
    { name: 'mode', type: "'dark' | 'light' | 'auto' | 'off'", default: '—', description: 'A claridade do fundo: dark para texto claro; auto mede; off desliga.' },
    { name: 'fallback', type: "'dark' | 'light'", default: "'dark'", description: 'Lado usado quando auto não consegue medir.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O conteúdo sobre o fundo.' },
  ]),
}

export default doc
