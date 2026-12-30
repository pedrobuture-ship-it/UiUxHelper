# Área de trabalho de componentes

UiUxHelper, criado por Pedro Buture, é uma vitrine de design systems com cara de KDE Plasma (Breeze Dark): cada empresa é uma pasta, cada componente abre numa janela redimensionável com encaixe nas bordas.

```sh
npm install
npm run dev
```

## Estrutura

- `src/wm/` gerenciador de janelas (arrastar, redimensionar, encaixar)
- `src/desktop/` área de trabalho, painel e lançador de aplicativos
- `src/apps/` conteúdo das janelas (pasta, visualizador de componente e páginas de fundamentos)
- `src/systems/` um diretório por design system

## Adicionar um componente

1. Crie `src/systems/<empresa>/components/<id>.tsx` exportando um `ComponentDoc` (veja `systems/types.ts`): controles com a explicação de cada opção (atalhos em `systems/controls.ts`), preview, código linha a linha (`systems/code.ts`), aba "Quando usar" (`systems/usage.tsx`) e tabela de props.
2. Registre-o no `index.ts` do design system, com categoria e ícone.

`propTable<Props>()` confere os nomes das props contra o tipo do componente. Dialog, Drawer e Toaster usam `useWindowMount()` como `mountNode`, para ficarem presos à janela.

## Adicionar uma página de fundamentos

Crie `src/systems/<empresa>/pages/<id>.tsx` exportando um `PageDoc` (o componente `Page` e o endereço oficial em `source`), com os blocos de `systems/page.tsx`, e registre no `index.ts` com `page()`. Valores de design (cor, sombra, duração) vêm dos tokens do pacote, não são escritos à mão.

## Adicionar uma empresa

Antes de escrever código, confira que os termos da empresa e a licença da biblioteca permitem publicar um site gratuito com os componentes. Sem isso, a pasta fica só com links.

1. Crie `src/systems/<empresa>/index.ts` (`DesignSystem`) com os links da documentação em `docs` e, para o ícone e a busca, `color`, `mark` (duas letras, nunca o logotipo da empresa) e `group`.
2. Inclua em `src/systems/registry.ts`.
3. Ao adicionar o primeiro componente, crie também `Frame.tsx` (provider e tema) e aponte `loadFrame` para ele.
4. Ao instalar a biblioteca, acrescente uma linha na tabela de `NOTICE.md`. O texto da licença entra sozinho; se o build avisar `licença a conferir`, resolva antes de publicar.
5. Não use o logotipo oficial nem textos copiados da documentação: resuma com suas palavras e ponha o link.

Cada `Frame` e componente é carregado sob demanda, então uma empresa nova não pesa no carregamento inicial. CSS global de uma biblioteca vaza para a página: nesse caso, isole o preview com Shadow DOM ou iframe dentro do `Frame`.

## Particularidades do Carbon

- O CSS do Carbon é global. `carbon/carbon.scss` compila tudo dentro de `:where(.cb)`, e um plugin PostCSS em `vite.config.ts` ajusta os seletores `:root`, `html` e `body`. Só o menu do ComboButton, que é montado no `body`, tem estilo à parte em `portal.scss`.
- Modais, toasts e calendário são montados sobre a janela com `Overlay` (`carbon/context.tsx`).
- Os pacotes `@carbon/*` têm um script de instalação que envia telemetria à IBM. O `.npmrc` do projeto tem `ignore-scripts=true`, que o desliga; se precisar rodar scripts de outro pacote, use `IBM_TELEMETRY_DISABLED=true`.

## Particularidades do Primer

- `primer/Frame.tsx` cria uma raiz de portal por janela, para menus, dicas e diálogos ficarem dentro dela com o tema certo.
- O `SelectPanel` modal se posiciona pela tela inteira; `primer/primer.css` o prende à janela. Os botões "Cancel" e "Save" dele vêm em inglês da biblioteca.
- Os estilos de link e lista das páginas (`styles.css` e `primer.css`) não se aplicam ao `LinkButton` nem ao `Breadcrumbs`.
- Componentes obsoletos (`@primer/react/deprecated`) e utilitários internos ficaram de fora.
- Os logotipos do GitHub presentes nos Octicons não são exibidos: são marcas registradas.

## Particularidades do Base Web

- O estilo é gerado pelo Styletron com o prefixo `bw-`, então não vaza para o resto do site.
- A versão 18.2 foi feita para o React 18. No React 19, o campo com máscara quebra (o Datepicker usa `overrides` para trocá-lo por `Input`) e o `Card` precisa receber `overrides` e `hasThumbnail`. Ao atualizar o `baseui`, confira se ainda é preciso.
- `baseui/locale` chega ao Vite como módulo CommonJS inteiro; `pages/internationalization.tsx` mostra como pegar o `default`.
- O `baseui` depende do `mapbox-gl` 1, com licença BSD-3-Clause; `licencas.ts` registra essa conferência.
- A fonte Uber Move é da empresa e não está incluída: o texto usa a fonte do sistema.
- Versões antigas de componentes (`tabs`, `table`, `table-grid`, `checkbox`, `radio`) e utilitários internos ficaram de fora.

## Particularidades do GOV.BR

- O CSS do core é global. Um plugin PostCSS em `vite.config.ts` põe `.gv` na frente de cada seletor e deriva o tema escuro das regras oficiais de fundo escuro (`inverted`, `dark-mode`); o que o padrão mantém claro está em `outsideLight`. Ao atualizar o pacote, confira os dois temas.
- Calendário e modal, que a biblioteca pendura no `body`, são levados para dentro de um quadro `.gv` (`govbr/context.tsx`).
- A grade do padrão segue a largura da tela, não a da janela: cabeçalho e rodapé rolam de lado em janelas estreitas.
- A fonte oficial, Rawline, não está incluída (licença não confirmada): o texto usa a Raleway.
- Cookiebar e Scrim não têm componente React: os exemplos são a marcação do core.
- Não use o brasão, a marca gov.br nem o botão oficial de login, e mantenha órgãos, sistemas e pessoas dos exemplos inventados.

## Particularidades do Astryx

- O CSS vem pronto, em camadas. Um plugin PostCSS em `vite.config.ts` limita tudo a `.ax`, e as regras globais de campo e foco de `styles.css` não se aplicam dentro dele.
- Os textos internos saem em português pelo `InternationalizationProvider` do `astryx/Frame.tsx`.
- `Dialog`, `AlertDialog`, `Drawer`, `BottomSheet`, `Lightbox` e `CommandPalette` usam a camada superior do navegador: ao clicar, cobrem a tela inteira, não só a janela.
- O tema da pasta é o Neutral; os outros seis só são carregados ao abrir o componente Theme.
- Menus e dicas dependem de posicionamento por âncora do CSS: em navegadores antigos abrem, mas fora do lugar.
- No servidor de desenvolvimento, a primeira passada do mouse depois de carregar a página pode não abrir a dica do `Tooltip`; na versão publicada abre.
- O `BottomSheetSwitcher`, descontinuado, ficou de fora.
- Sem logotipo do Astryx nem da Meta (política de marcas da Meta).

## Particularidades do Cloudscape

- O CSS global é limitado a `.cs` por um plugin PostCSS em `vite.config.ts`, que também declara de novo os tokens (a biblioteca os põe no `body`) no quadro e no que leva `.awsui-dark-mode`, para o tema escuro valer. As regras globais de campo e foco de `styles.css` não se aplicam aos componentes dele.
- O tema (as variáveis dos tokens) só é carregado junto de um componente: o `cloudscape/Frame.tsx` põe um `Box` vazio para as páginas que não usam nenhum.
- O `Modal` se pendura no `body`: `useModalRoot` e `useModalRootLoader` (`cloudscape/context.tsx`) o levam para dentro da janela.
- A biblioteca só admite um `App layout` por tela: os exemplos vivem numa caixa com rolagem própria e a aba "Quando usar" usa esquemas (`cloudscape/shell.tsx`).
- O `@cloudscape-design/chart-components` exige o Highcharts, que tem licença comercial: ficaram de fora o `Cartesian chart` e o `Pie chart` novo. Os gráficos mostrados são os do pacote `components`.
- `Code editor` e `Code view` usam o Ace (BSD-3-Clause).
- "Cloudscape" é marca da AWS: use o nome só em texto, sem logotipo, sem sugerir vínculo e nunca em nome de domínio.

## Particularidades do Spectrum

- A pasta usa o Spectrum 2 (`@react-spectrum/s2`) e os componentes de conversa (`@react-spectrum/ai`, ainda na versão 0.x: confira a API ao atualizar).
- A Adobe Clean é fonte proprietária. O plugin `noAdobeFonts` de `vite.config.ts` troca o módulo que a baixaria por `spectrum/noAdobeFonts.ts`, no build e no `npm run dev`, e o texto usa a Source Sans 3. O arquivo exporta um nome comprido, igual ao do pacote publicado: se ele mudar numa atualização, o build falha. Depois de atualizar, confira que nada é pedido a `use.typekit.net`.
- Os estilos são gerados no build pela macro `style()` (`unplugin-parcel-macros`), que só aceita valores fixos no código.
- O CSS vem em camadas. `styles.css` não se aplica dentro de `.sp`, e `spectrum.css` usa `all: revert-layer` para os estilos de lista, tabela e link do site não valerem nos exemplos.
- Menus, dicas, diálogos e avisos são levados para dentro da janela pelo `UNSAFE_PortalProvider` (`spectrum/Frame.tsx`). Um diálogo aberto deixa o resto da página inerte, e a fila de avisos (`ToastQueue`) é uma só para o site: mantenha um `ToastContainer` por vez.
- As páginas de fundamentos leem os valores de `@adobe/spectrum-tokens` (`spectrum/tokens.ts`); por isso o `tsconfig.json` tem `resolveJsonModule`.
- Vêm em inglês da biblioteca: o item “Attach a file” do `PromptField`. O `Lightbox` de anexos só mostra algo com um `LightboxPicker`.
- Os ícones de produtos e o logotipo da Adobe que vêm nos pacotes (inclusive no `PixelLoader`) não são exibidos: são marcas registradas. O `aiDisclaimer` dos exemplos é texto próprio, sem o link da Adobe.
- A documentação citada é a de `spectrum.adobe.com` e `react-spectrum.adobe.com`, resumida com palavras próprias.

## Particularidades do Ant Design

- A pasta usa o `antd` 6, o `@ant-design/icons` e o `dayjs`. Ant Design Pro, ProComponents, X, Charts e Mobile são outros pacotes e não entraram; nem o que o `antd` marca como descontinuado (`List`, que deu lugar ao `Listy`, `BackTop` e `Dropdown.Button`).
- Os estilos são gerados em execução (CSS-in-JS), com classes `ant-`. As regras de lista, tabela, link e título de `styles.css` deixam essas classes de fora: ao criar uma regra em `.page` ou `.usage`, faça o mesmo.
- Menus, dicas, diálogos e avisos são levados para dentro da janela pelo `getPopupContainer` do `ConfigProvider` (`antd/Frame.tsx`). O `Tour` não o lê e mede o alvo em coordenadas da tela: o exemplo o monta numa caixa dentro da janela que coincide com a tela (`antd/components/tour.tsx`).
- As páginas de fundamentos leem os valores dos tokens do pacote (`theme.getDesignToken` e `theme.useToken`), nos temas claro, escuro e compacto.
- Em `pt_BR` o `DatePicker` mostra `AAAA-MM-DD`; para `DD/MM/AAAA`, passe `format`.
- O logotipo do Ant Design e os ícones de marcas que vêm no `@ant-design/icons` não são exibidos, e as ilustrações da documentação não foram copiadas. As imagens dos exemplos são SVG próprios (`antd/art.ts`), e o texto usa a fonte do sistema.
- A documentação do `antd` não tem um guia de acessibilidade à parte: a página reúne o que aparece nas especificações e diz o que ficou de fora.

## Particularidades do PatternFly

- A pasta usa o PatternFly 6: `react-core`, `react-table`, `react-charts` (entrada `victory`), `react-code-editor` (Monaco) e `react-drag-drop`.
- O CSS é global. O plugin `scopePatternfly` de `vite.config.ts` limita tudo a `.ptf`; o tema escuro é a classe `pf-v6-theme-dark` no quadro, e as imagens de fundo do pacote (entrada, vidro e Felt) são removidas.
- Menus, dicas e popovers iriam para o `body`: a transformação `patternflyPortals` de `vite.config.ts` os leva para a janela (o build falha se o `Popper` do pacote mudar). `Modal` e `AlertGroup` precisam de `appendTo={useAppendTo()}` (`patternfly/context.tsx`).
- O Monaco é servido pelo próprio site (`patternfly/monaco.ts`), sem CDN. O `overrides` de `package.json` sobe o `dompurify` que ele fixa.
- As páginas de fundamentos leem os tokens do CSS do pacote (`patternfly/tokens.tsx`), então mudam com o tema.
- Alguns textos de leitor de tela da biblioteca continuam em inglês porque o componente não os deixa trocar: o estado do texto de apoio no `LoginForm`, o botão de etapas do `Wizard` em tela estreita, a alça do `DragDropSort` e as setas e o ano no calendário do `DatePicker`.
- Ficaram de fora as extensões em pacotes separados (Chatbot, que depende de bibliotecas de analytics, Component groups, Log viewer, Topology, Quick starts, Console, Data view e Templates), os gráficos com ECharts e o que o pacote marca como descontinuado.
- Sem logotipo da Red Hat nem do PatternFly e sem os ícones de marcas. As [diretrizes de marca da Red Hat](https://www.redhat.com/en/about/trademark-guidelines-and-policies) pedem que as marcas dela fiquem no texto, não em títulos: aqui “PatternFly” aparece como nome da pasta e das janelas só para identificar o sistema.

## Particularidades do TDesign

- A pasta usa o `tdesign-react` (componentes de computador), o `tdesign-icons-react` e o `dayjs`. O `@tdesign-react/chat` e as bibliotecas para celular, Vue, mini programas e Flutter são outros pacotes e não entraram. O `overrides` de `package.json` faz o `tdesign-react` usar o `dayjs` do projeto.
- O CSS é global nos tokens. O plugin `scopeTdesign` de `vite.config.ts` leva o `:root` para `.tdf` e prende as classes soltas ao quadro; o tema é o atributo `theme-mode`. As regras globais de campo e foco de `styles.css` deixam as classes `t-` de fora.
- Menus, dicas, diálogos, gavetas e o visor de imagem vão para a janela pelo `attach` do `ConfigProvider` (`tdesign/Frame.tsx`). `MessagePlugin`, `DialogPlugin` e `NotificationPlugin` precisam receber `attach` (`usePortal`, em `tdesign/context.tsx`); o `NotificationPlugin` só aceita elemento ou seletor, não função.
- O `Guide` desenha sempre no `body`: `useThemedGuide` (`tdesign/demo.tsx`) dá o tema aos pedaços dele, e o véu escurece a tela inteira.
- O quadro usa `isolation: isolate`, senão o texto dos botões passaria por cima dos diálogos.
- O pacote não traz português: os textos internos estão em `tdesign/locale.ts`. O `DatePicker` não pega o formato da localidade (passe `format`).
- React 19 pede o `tdesign-react/es/_util/react-19-adapter` para os plugins.
- O componente genérico `Icon`/`IconFont` baixa desenhos de um CDN: importe cada ícone pelo nome. Os ícones de logotipos não são exibidos.
- A pilha de fontes do pacote não termina numa família genérica; `tdesign.css` acrescenta `sans-serif`.
- As páginas de fundamentos leem os tokens do CSS do pacote (`tdesign/tokens.ts`). O TDesign não tem guia de escrita nem de acessibilidade: as páginas dizem isso e reúnem só o que as diretrizes afirmam.
- No `npm run dev`, o `Tree` do pacote emite o aviso do React “state update on a component that hasn't mounted yet”: vem de dentro da biblioteca e não aparece na versão publicada.
- Sem logotipo da Tencent nem do TDesign.

Um erro em um componente fica só na janela dele (`src/apps/Boundary.tsx`).

## Janelas, menus e pastas

- **Divisões:** pare o mouse na bolinha verde ou arraste a janela até o topo. Encaixando, o site sugere as outras janelas abertas, e a linha entre duas delas redimensiona os dois lados.
- **Atalhos:** `Alt Shift` com as setas encaixa; `1` a `4` dividem; `Enter`, `M`, `W` e `Q` maximizam, minimizam, fecham e trocam de janela; `H` mostra a lista.
- **Botão direito:** menu em toda a interface. Em campos, código, texto selecionado, links externos e com `Shift`, continua o do navegador.
- **Comparar com:** a lista de itens equivalentes está em `src/systems/similar.ts`. Uma empresa nova com componentes precisa entrar nela.
- **Pastas:** voltar, avançar, lateral de locais, `Ctrl F` e opções de exibição.
- Posições, favoritas, tema claro ou escuro, papel de parede, opções de exibição (`src/desktop/prefs.ts`) e janelas abertas (`src/wm/session.ts`) ficam no `localStorage` de cada visitante. Só a primeira visita abre uma pasta sozinha.

## Licença e marcas

O projeto é MIT (`LICENSE`). `NOTICE.md` traz o aviso de não afiliação e as bibliotecas exibidas; `licencas.ts` gera `dist/licencas.txt` com o texto de cada licença em todo build.

## Links diretos

`#/fluent` abre a pasta, `#/fluent/button` abre o componente.
