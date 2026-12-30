import type { ComponentType, ReactNode } from 'react'

export interface Option {
  value: string
  /** Quando usar esta opção, em uma ou duas frases. */
  hint: string
}

export type Control =
  /** Opções mostradas como amostras clicáveis abaixo do preview. */
  | { type: 'variant'; key: string; label: string; default: string; options: Option[] }
  | { type: 'choice'; key: string; label: string; default: string; options: (Option & { label: string })[] }
  | { type: 'boolean'; key: string; label: string; default: boolean; hint: string }
  | { type: 'text'; key: string; label: string; default: string }

export type Values = Record<string, string | boolean>

export interface CodeLine {
  text: string
  /** Controle que gerou a linha, para destacá-la quando ele muda. */
  key?: string
}

/** Documentação de um componente. Carregada só quando a janela abre. */
export interface ComponentDoc {
  controls: Control[]
  Preview: ComponentType<{ values: Values }>
  /** Amostra de uma opção do controle `variant`. */
  Sample: ComponentType<{ values: Values; option: string }>
  /** Aba "Quando usar": exemplos em contexto, certo e errado. */
  Usage: ComponentType
  code: (values: Values) => CodeLine[]
  props: { name: string; type: string; default: string; description: string }[]
}

export interface ComponentEntry {
  id: string
  name: string
  description: string
  load: () => Promise<{ default: ComponentDoc }>
}

/** Uma empresa / design system. Cada um vira uma pasta na área de trabalho. */
export interface DesignSystem {
  id: string
  name: string
  vendor: string
  docsUrl: string
  /** Tema e estilos do design system, isolados em volta do preview. */
  loadFrame: () => Promise<{ default: ComponentType<{ dark: boolean; children: ReactNode }> }>
  components: ComponentEntry[]
}
