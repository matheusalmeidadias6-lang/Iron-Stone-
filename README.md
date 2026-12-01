# IRON STONE

> **Peso de pedra. Leveza de rua.** Loja virtual fictícia de streetwear masculino, feita com HTML, CSS e JavaScript puros.

Projeto final da disciplina **Desenvolvimento de Interfaces** (CEUB, 2/2026), Prof. Dr. Felipe Batista da Silva.
**Aluno:** Matheus Almeida De Paiva Dias · **RA:** 22401945

> ⚠️ **Projeto acadêmico.** Não há vendas, pagamentos, contas nem entregas reais. Login, formulário de contato, sacola e frete são demonstrações que rodam só no navegador.

![Página inicial da IRON STONE](docs/prints/10-inicio-claro.png)

## Sumário
- [Visão geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Como executar](#como-executar)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Tecnologias](#tecnologias)
- [Identidade visual e cores](#identidade-visual-e-cores)
- [Acessibilidade](#acessibilidade)
- [Tema claro e escuro](#tema-claro-e-escuro)
- [Frete por CEP](#frete-por-cep)
- [Imagens](#imagens)
- [Catálogo](#catálogo)
- [Dados salvos no navegador](#dados-salvos-no-navegador)
- [Testes](#testes)
- [Wireframes e telas](#wireframes-e-telas)
- [Publicar no GitHub Pages](#publicar-no-github-pages)
- [Limitações](#limitações)
- [Próximos passos](#próximos-passos)

## Visão geral
A IRON STONE é inspirada em arquitetura urbana, concreto e minimalismo. O site permite conhecer a coleção, encontrar uma peça (busca, categoria, preço e ordenação), ver detalhes, montar uma sacola, simular o frete pelo CEP e entrar em contato. Serve também para demonstrar, em um produto reconhecível, a aplicação de interface, usabilidade e acessibilidade (WCAG).

- **Público-alvo (hipótese de design):** homens jovens, de 15 a 29 anos, que compram pelo celular. Não houve pesquisa nem teste com usuários reais.
- **O que o projeto não tem:** backend, banco de dados, autenticação real, pagamento real e fotografias reais (veja [Limitações](#limitações)).

## Funcionalidades
| Área | O que faz |
|---|---|
| Cabeçalho fixo | Logotipo, menu por categoria, pesquisa, sacola com contador, botão sol/lua, Acessibilidade e Entrar |
| Banner e categorias | Slogan, botão "Explorar coleção" e 6 categorias que filtram a coleção |
| Carrossel | 3 destaques da semana, setas, pausa, indicadores clicáveis e texto "Slide X de 3" |
| Coleção | 12 produtos com busca (ignora acentos), categoria, faixa de preço, novidades, mais vendidos e ordenação |
| Produto | Cartão com ilustração, etiqueta, preço e promoção; janela de detalhes |
| Sacola | Adicionar, remover, alterar quantidade, subtotal, aviso de frete grátis e total; salva no navegador |
| Frete por CEP | Valor e prazo simulados por faixa de CEP, com consulta opcional ao ViaCEP |
| Benefícios | Cartões explicativos: frete grátis acima de R$ 199, Pix ou cartão e troca em 30 dias |
| Contato | Nome, e-mail, assunto e mensagem, com validação e mensagens de erro |
| Login (demo) | Janela com validação e "Esqueci minha senha"; não autentica de verdade |
| Tema | Modo claro e escuro com botão de sol e lua, troca instantânea e escolha salva |
| Acessibilidade | Fonte maior, menor e padrão, alto contraste, modo de leitura, destaque de links e animações reduzidas |
| Celular | Menu próprio e produtos em duas colunas; botões de login e acessibilidade sempre visíveis |
| Rodapé | Navegação, categorias, contato, aviso de redes sociais "em breve" (sem perfis inventados) e nota sobre créditos |

## Como executar
Não precisa instalar nada.

1. Baixe o projeto (ZIP) ou clone: `git clone https://github.com/matheusalmeidadias6-lang/iron-stone.git`
2. **Extraia o ZIP.** Não abra o arquivo de dentro do ZIP.
3. Abra o `index.html` da pasta extraída no navegador (duplo clique).

**A página abriu sem estilo, só com texto e links azuis?** O `index.html` está separado das pastas `css/` e `js/` (por exemplo, solto em Downloads, ou aberto de dentro do ZIP). Mantenha a estrutura de pastas abaixo, com o `index.html` ao lado delas.

## Estrutura do projeto
```
iron-stone/
├── index.html           Estrutura da página, painéis e janelas (HTML5 semântico)
├── css/style.css        Cores, temas, layout e responsividade
├── js/app.js            Toda a lógica (veja o mapa abaixo)
├── assets/
│   ├── images/          Pasta para fotos dos produtos (vazia por enquanto)
│   └── CREDITS.md       Fonte, autor e licença de cada foto
├── tests/e2e.py         Testes automáticos ponta a ponta (Playwright)
├── docs/
│   ├── wireframes/      Wireframes desktop e celular (SVG e PNG) e o script que os gera
│   ├── prints/          Capturas de tela geradas automaticamente
│   └── prints.py        Script que gera os prints
└── prints/              Capturas geradas pelos testes
```

**Mapa do `js/app.js`** (procure pelo nome da função com Ctrl+F):

| Bloco | Funções principais |
|---|---|
| Auxiliares | `pegar`, `guardar`, `ler`, `formatarPreco`, `semAcento`, `mostrarAviso` |
| Dados | `produtos`, `categorias`, `aparencia` (forma e cor de cada peça) |
| Ilustrações | `desenhoRoupa`, `ilustracao`, `cenaHero`, `cenaSobre`, `moldura`, `tagFoto` |
| Filtros | `filtros`, `filtrarProdutos`, `mostrarProdutos` |
| Frete | `tabelaFrete`, `calcularFrete`, `consultarCep`, `mostrarFrete` |
| Sacola | `mostrarSacola`, `mudarQuantidade` |
| Carrossel | `montarCarrossel`, `mostrarSlide`, `iniciarCarrossel`, `pararCarrossel` |
| Tema e acessibilidade | `aplicarTema`, `alternarTema`, `aplicarFonte`, `opcoes`, `aplicarOpcao` |
| Formulários | `validarCampo`, `ligarFormulario` |

## Tecnologias
| Item | Uso |
|---|---|
| HTML5 | Página única com elementos semânticos (`header`, `nav`, `main`, `section`, `footer`) |
| CSS3 | Variáveis de cor, Grid, Flexbox e media queries |
| JavaScript | Sem dependências; funções simples e nomes em português |
| Armazenamento | `localStorage` do navegador (sem banco de dados) |
| Serviço externo | ViaCEP, opcional, para validar o CEP |
| Testes | Python, Playwright e Chromium |
| Versionamento | Git |

## Frameworks
**Nenhum.** O site usa apenas HTML5, CSS3 e JavaScript puros, sem bibliotecas e sem etapa de build. Existe uma versão alternativa com Bootstrap 5.3.3 (arquivo `iron-stone-bootstrap.zip`), com as mesmas funcionalidades.

## Identidade visual e cores
A base é neutra (preto, branco gelo e cinzas) e há **uma única cor de destaque**, o vermelho tijolo `#A63C32`, usada em botões principais, etiquetas, contador da sacola, links e erros. Os valores estão como variáveis no início de `css/style.css`.

| Papel | HEX |
|---|---|
| Preto profundo | `#111111` |
| Branco gelo | `#F5F4F0` |
| Grafite (cartões no modo escuro) | `#1B1B1B` |
| Cinza médio (texto secundário, claro) | `#5A5A5A` |
| Cinza claro (texto secundário, escuro) | `#B5B5B0` |
| Vermelho tijolo (destaque) | `#A63C32` |
| Vermelho claro (links e erros no escuro) | `#E58A80` |
| Amarelo (alto contraste) | `#FFE600` |

### Contraste (calculado)
Valores calculados com a fórmula de luminância relativa da WCAG 2.x, sobre as cores usadas no CSS. O mínimo é 4,5:1 para texto normal (AA).

| Tema | Elemento | Cores | Razão |
|---|---|---|---|
| Claro | Texto principal | `#111111` sobre `#F5F4F0` | 17.16:1 |
| Claro | Texto secundário | `#5A5A5A` sobre `#F5F4F0` | 6.27:1 |
| Claro | Links e erros | `#A63C32` sobre `#F5F4F0` | 5.76:1 |
| Claro | Texto branco sobre botão vermelho | `#FFFFFF` sobre `#A63C32` | 6.34:1 |
| Escuro | Texto principal | `#F5F4F0` sobre `#111111` | 17.16:1 |
| Escuro | Texto secundário | `#B5B5B0` sobre `#1B1B1B` | 8.37:1 |
| Escuro | Links e erros | `#E58A80` sobre `#111111` | 7.44:1 |
| Alto contraste | Texto | `#FFFFFF` sobre `#000000` | 21.00:1 |
| Alto contraste | Links e foco | `#FFE600` sobre `#000000` | 16.57:1 |

O cinza concreto `#858585`, sugerido no briefing da marca, mede **3.35:1** sobre o fundo claro e por isso **não é usado como cor de texto**.

## Acessibilidade
O botão **Acessibilidade** fica no cabeçalho fixo e está sempre visível. O portal oferece:

- Aumentar, diminuir e restaurar a fonte (de 80% a 150%)
- Alto contraste
- Modo de leitura (fonte com serifa, linhas mais espaçadas e texto em largura limitada)
- Destacar links e botões (sublinhado e contorno)
- Reduzir animações (também para o carrossel automático)
- Alternar o tema claro e escuro

Todas as opções são **salvas** e voltam na próxima visita. Além do portal:

- Link "Ir para os produtos" no início da página e foco visível nos controles
- Elementos nativos (botão, link, campo), que funcionam com o teclado: `Tab` navega, `Enter` ou `Espaço` ativam e `Esc` fecha painéis
- Rótulos (`label`) ligados a todos os campos, mensagens de erro em texto (`role="alert"`) e foco no primeiro campo com erro
- Ilustrações com texto alternativo; `aria-label`, `aria-pressed` e `aria-current` nos controles
- Respeito à preferência de menos movimento do sistema operacional

> **O que não foi feito:** o site não foi testado com leitor de tela (como o NVDA) nem passou por auditoria com ferramenta dedicada. Por isso, **não se declara conformidade total com a WCAG**, apenas o que foi verificado pelos testes e pelos cálculos de contraste.

## Tema claro e escuro
O botão com ícones de **sol e lua** no cabeçalho troca o tema na hora, sem recarregar. As cores ficam em variáveis CSS; o tema escuro redefine essas variáveis quando o elemento `html` tem `data-theme="dark"`. A escolha é salva, e na primeira visita o site segue a preferência do sistema operacional.

## Frete por CEP
Na sacola, o cliente informa o CEP e vê o valor, o prazo e o total.

- O valor vem de uma tabela pelo **primeiro dígito do CEP** (`tabelaFrete`, em `js/app.js`). **Os valores e prazos são fictícios** e podem ser editados.
- O frete é **grátis a partir de R$ 199,00** de subtotal.
- Com internet, o site consulta o serviço público **ViaCEP** para validar o CEP e mostrar a cidade. Sem internet, usa só a tabela e avisa. O site não guarda o CEP.

| 1º dígito | Região | Valor | Prazo (dias úteis) |
|---|---|---|---|
| 0 | São Paulo | R$ 14,90 | 2 a 4 |
| 1 | Interior e litoral de São Paulo | R$ 16,90 | 3 a 5 |
| 2 | Rio de Janeiro e Espírito Santo | R$ 19,90 | 3 a 6 |
| 3 | Minas Gerais | R$ 21,90 | 4 a 6 |
| 4 | Bahia e Sergipe | R$ 27,90 | 5 a 8 |
| 5 | PE, AL, PB e RN | R$ 29,90 | 6 a 9 |
| 6 | Norte e parte do Nordeste | R$ 34,90 | 7 a 12 |
| 7 | Centro-Oeste e Tocantins | R$ 24,90 | 4 a 7 |
| 8 | Paraná e Santa Catarina | R$ 22,90 | 4 a 7 |
| 9 | Rio Grande do Sul | R$ 26,90 | 5 a 8 |

## Imagens
Hoje as peças aparecem como **ilustrações vetoriais (SVG)**, desenhadas pelo próprio código (`desenhoRoupa` e `ilustracao`, em `js/app.js`), com texto alternativo. Não há fotografias reais.

O site já aceita fotos: se existir um arquivo com o nome certo em `assets/images/`, a foto cobre a ilustração sozinha. Se não existir, a ilustração continua visível, então nunca há espaço vazio nem imagem quebrada.

**Para usar fotos:**
1. Coloque a foto em `assets/images/` com o nome do produto em minúsculas e com hífens (por exemplo, `stone-cargo-pants.jpg`). Os outros nomes são `hero.jpg`, `sobre.jpg` e `cat-<categoria>.jpg` (por exemplo, `cat-camisetas.jpg`).
2. Recarregue a página.
3. Registre fonte, autor e licença em `assets/CREDITS.md`.

Use apenas fotos que você tenha direito de usar (por exemplo, Unsplash ou Pexels, conforme a licença de cada uma). **Não use fotos de produtos de outras marcas.**

## Catálogo
Produtos fictícios. O "mais vendido" e o "mais recente" usados nos filtros estão definidos no código.

| Produto | Categoria | Preço | Etiqueta |
|---|---|---|---|
| Iron Oversized Tee | Camisetas | R$ 129,90 | Novo |
| Concrete Basic Tee | Camisetas | R$ 89,90 | - |
| Raw Cotton Tee | Camisetas | ~~R$ 99,90~~ R$ 79,90 | - |
| Heavyweight Hoodie | Moletons | R$ 249,90 | Destaque |
| Iron Zip Hoodie | Moletons | R$ 279,90 | Novo |
| Essential Sweatshirt | Moletons | ~~R$ 199,90~~ R$ 169,90 | - |
| Stone Cargo Pants | Calças | R$ 289,90 | Destaque |
| Urban Wide Leg | Calças | R$ 259,90 | Novo |
| Street Essential Shorts | Bermudas | R$ 149,90 | - |
| Urban Jacket | Jaquetas | R$ 399,90 | Destaque |
| Concrete Overshirt | Jaquetas | ~~R$ 329,90~~ R$ 289,90 | - |
| Stone Cap | Acessórios | R$ 79,90 | - |

## Dados salvos no navegador
O site não tem servidor: usa o `localStorage`. Para apagar tudo, limpe os dados do site no navegador.

| Chave | Conteúdo |
|---|---|
| `bag` | Itens da sacola e quantidades |
| `theme` | Tema escolhido (claro ou escuro) |
| `fs` | Tamanho da fonte (em %) |
| `a11y` | Alto contraste, animações, modo de leitura e destaque de links |

## Testes
Há **56 testes automáticos** ponta a ponta (Playwright com Chromium) que cobrem: carregamento e CSS, 12 produtos e 6 categorias, ilustrações com texto alternativo, busca, filtros e ordenação, sacola (inclusive persistência ao recarregar), frete por CEP (válido, curto, inexistente e sem internet), carrossel, tema e preferências salvas, portal de acessibilidade, formulários, login, menu do celular, ausência de rolagem horizontal em celular, tablet e computador (inclusive com fonte a 150%) e ausência de erros no console.

```bash
pip install playwright
playwright install chromium
python3 tests/e2e.py
```

Observações: os testes ignoram o aviso do navegador sobre fotos ausentes (esperado enquanto `assets/images/` está vazia), e a consulta ao ViaCEP é testada com respostas **simuladas**, não com o serviço real.

Para gerar de novo os prints da pasta `docs/prints/`: `python3 docs/prints.py`.

## Wireframes e telas
Wireframes em `docs/wireframes/` (`wireframe-desktop` e `wireframe-celular`, em PNG e SVG).

| | |
|---|---|
| ![Coleção com filtros](docs/prints/11-produtos.png) | ![Detalhe do produto](docs/prints/12-detalhe-produto.png) |
| Coleção com filtros | Detalhes do produto |
| ![Modo escuro](docs/prints/13-modo-escuro.png) | ![Portal de acessibilidade](docs/prints/14-portal-acessibilidade.png) |
| Modo escuro | Portal de acessibilidade |
| ![Sacola com frete](docs/prints/16-sacola-frete-cep.png) | ![Modo de leitura e links destacados](docs/prints/15-leitura-links-fonte.png) |
| Sacola com frete por CEP | Modo de leitura e links destacados |

## Publicar no GitHub Pages
1. Crie um repositório **público** no GitHub, sem README inicial.
2. Na pasta do projeto: `git remote add origin https://github.com/matheusalmeidadias6-lang/iron-stone.git` e depois `git push -u origin main`.
3. No repositório, abra **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`.
4. O site fica em `https://matheusalmeidadias6-lang.github.io/iron-stone/` (pode levar alguns minutos).

## Limitações
- **Sem fotografias reais:** as peças são ilustrações.
- **Frete simulado:** valores e prazos fictícios; a consulta ao ViaCEP não foi testada contra o serviço real.
- **Sem backend:** login, contato, sacola e pagamento são demonstrações; nada é enviado a servidor.
- **Acessibilidade:** sem teste com leitor de tela e sem auditoria dedicada.
- **Sem testes com usuários reais:** público-alvo e engajamento são hipóteses de design.
- **Cabeçalho no celular:** os botões Acessibilidade e Entrar quebram de linha e o cabeçalho ocupa mais altura do que o ideal.

## Próximos passos
- Adicionar fotografias reais, com os créditos em `assets/CREDITS.md`.
- Criar backend e banco de dados para produtos, contas e pedidos.
- Integrar uma API real de frete e um meio de pagamento.
- Auditar a acessibilidade com leitor de tela e ferramentas dedicadas, e testar com usuários.
- Compactar o cabeçalho no celular.

## Créditos e licenças
- Projeto acadêmico de Matheus Almeida De Paiva Dias. Nenhuma licença de uso foi definida para o código.
- Código desenvolvido com auxílio do assistente de IA **Claude (Anthropic)**, conforme declarado na documentação do trabalho.
- Fotografias: nenhuma até o momento; veja `assets/CREDITS.md`.
