// Peças comuns aos exemplos de conversa com IA.
/** O aviso padrão do PromptField leva a um termo da Adobe; os exemplos usam um texto próprio. */
export const disclaimer = 'Respostas de IA podem errar. Confira antes de usar.'

export const disclaimerLine = `aiDisclaimer="${disclaimer}"`

export const aiDisclaimerDoc = {
  name: 'aiDisclaimer' as const,
  type: 'ReactNode',
  default: 'aviso com link para as diretrizes da Adobe',
  description: 'Aviso de uso de IA abaixo do campo. Troque pelo texto do seu produto.',
}
