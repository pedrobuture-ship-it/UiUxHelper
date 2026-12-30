# Área de trabalho de componentes

Vitrine de design systems da Buture Tech com cara de KDE Plasma (Breeze Dark): cada empresa é uma pasta, cada componente abre numa janela redimensionável com encaixe nas bordas.

```sh
npm install
npm run dev
```

## Estrutura

- `src/wm/` gerenciador de janelas (arrastar, redimensionar, encaixar)
- `src/desktop/` área de trabalho, painel e lançador de aplicativos
- `src/apps/` conteúdo das janelas (pasta e visualizador de componente)
- `src/systems/` um diretório por design system

## Adicionar um componente

1. Crie `src/systems/<empresa>/components/<nome>.tsx` exportando um `ComponentDoc` (veja `systems/types.ts`): controles com a explicação de cada opção, preview, código linha a linha, exemplos de "Quando usar" e props.
2. Registre-o em `components` no `index.ts` do design system.

## Adicionar uma empresa

1. Crie `src/systems/<empresa>/` com `index.ts` (`DesignSystem`) e `Frame.tsx` (provider e tema).
2. Inclua em `src/systems/registry.ts`.

Cada `Frame` e componente é carregado sob demanda, então uma empresa nova não pesa no carregamento inicial. CSS global de uma biblioteca vaza para a página: nesse caso, isole o preview com Shadow DOM ou iframe dentro do `Frame`.

## Links diretos

`#/fluent` abre a pasta, `#/fluent/button` abre o componente.
