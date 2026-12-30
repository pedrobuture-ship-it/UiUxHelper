import type { ComponentType, ReactNode } from 'react'

export interface Option {
  value: string
  /** Texto do botão; o padrão é o próprio valor. */
  label?: string
  /** Quando usar esta opção, em uma ou duas frases. */
  hint?: string
}

interface BaseControl {
  key: string
  label: string
  /** Nome da prop mostrado ao lado do rótulo; o padrão é `key`. `false` esconde. */
  prop?: string | false
  hint?: string
}

export type Control = BaseControl &
  (
    | /** Opções mostradas como amostras clicáveis; exige `Sample`. */
    { type: 'variant'; default: string; options: Option[] }
    | { type: 'choice'; default: string; options: Option[] }
    /** Para listas longas. */
    | { type: 'select'; default: string; options: Option[] }
    | { type: 'range'; default: number; min: number; max: number; step: number }
    | { type: 'boolean'; default: boolean }
    | { type: 'text'; default: string }
  )

export type Values = Record<string, string | boolean | number>

export interface CodeLine {
  text: string
  /** Controle que gerou a linha, para destacá-la quando ele muda. */
  key?: string
}

export interface PropDoc {
  name: string
  type: string
  default: string
  description: string
}

/** Documentação de um componente. Carregada só quando a janela abre. */
export interface ComponentDoc {
  controls: Control[]
  Preview: ComponentType<{ values: Values }>
  /** Amostra de uma opção do controle `variant`. */
  Sample?: ComponentType<{ values: Values; option: string }>
  /** Aba "Quando usar": exemplos em contexto, certo e errado. */
  Usage: ComponentType
  code: (values: Values) => CodeLine[]
  props: PropDoc[]
}

/** Página de fundamentos: teoria com demonstrações, sem controles nem tabela de props. */
export interface PageDoc {
  Page: ComponentType<{ dark: boolean }>
  /** Página oficial que ela resume. */
  source: string
}

/** Um item da pasta: componente ou página de fundamentos. */
export interface ComponentEntry {
  id: string
  name: string
  description: string
  category: string
  icon: ComponentType
  load: () => Promise<{ default: ComponentDoc | PageDoc }>
}

/** Link para uma página específica da documentação oficial. */
export interface DocLink {
  kind: 'components' | 'foundations' | 'start' | 'repo'
  name: string
  url: string
}

/** Tipos de empresa usados no filtro das pastas. */
export const groups = ['Corporativo', 'Nuvem e dev', 'Consumo', 'Governo'] as const

/** Uma empresa / design system. Cada um vira uma pasta na área de trabalho. */
export interface DesignSystem {
  id: string
  name: string
  vendor: string
  /** Faixa do ícone da pasta: cor aproximada da marca, escura o bastante para texto branco. */
  color: string
  /** Duas letras do nome do sistema, escritas na faixa. Nunca o logotipo da empresa. */
  mark: string
  group: (typeof groups)[number]
  docsUrl: string
  /** Aviso de marca pedido pela dona, mostrado na pasta. */
  notice?: string
  /** Links mostrados na pasta. */
  docs?: DocLink[]
  /** Ordem das categorias na pasta e no lançador. */
  categories: string[]
  /** Tema e estilos do design system, isolados em volta do preview. Obrigatório quando há componentes. */
  loadFrame?: () => Promise<{ default: ComponentType<{ dark: boolean; children: ReactNode }> }>
  components: ComponentEntry[]
}
