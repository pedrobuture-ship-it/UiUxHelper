import { useThemeClassName } from '@fluentui/react-components'
import { useEffect } from 'react'
import { useOverlayHost } from '../overlay'

/**
 * Destino para `mountNode` de Dialog, Drawer e Toaster, preso à janela atual.
 * O Fluent não aplica o tema num destino informado, então aplicamos aqui.
 */
export function useWindowMount() {
  const host = useOverlayHost()
  const theme = useThemeClassName()

  useEffect(() => {
    // Só a classe das variáveis do tema; as outras trariam o fundo e o layout do provider.
    const classes = theme.split(' ').filter((c) => c.startsWith('fui-FluentProvider') && c !== 'fui-FluentProvider')
    host?.classList.add(...classes)
    return () => host?.classList.remove(...classes)
  }, [host, theme])

  return host ?? undefined
}
