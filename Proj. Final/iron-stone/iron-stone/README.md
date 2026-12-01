# IRON STONE

Loja virtual fictícia de streetwear masculino. Projeto final da disciplina **Desenvolvimento de Interfaces** (CEUB, 2/2026), Prof. Dr. Felipe Batista da Silva.
**Aluno:** Matheus Almeida De Paiva Dias, RA 22401945

> Projeto acadêmico: não há vendas, pagamentos nem autenticação reais. Login, formulários e sacola são demonstrações que rodam só no navegador.

## Como executar
Extraia o ZIP (ou clone o repositório) e abra `index.html` no navegador. **Não abra o arquivo de dentro do ZIP**: sem a pasta `css/` ao lado, a página aparece sem estilo.

```bash
git clone https://github.com/matheusalmeidadias6-lang/iron-stone.git
```

## Estrutura
```
index.html        página única (HTML5 semântico)
css/style.css     identidade visual, temas (claro, escuro, alto contraste), responsividade
js/app.js         catálogo, filtros, sacola, carrossel, acessibilidade, formulários
assets/images/    fotos (veja "Como adicionar fotos")
assets/CREDITS.md fonte, autor e licença de cada foto
tests/e2e.py      56 testes ponta a ponta (Playwright, opcional)
prints/           capturas de tela geradas pelos testes
```

## Funcionalidades
Faixa de anúncio; cabeçalho fixo com categorias, pesquisa, sacola e login; hero; 6 categorias clicáveis; carrossel de destaques; 12 produtos com filtros (categoria, preço, novidades, mais vendidos), busca e ordenação; visualização rápida; sacola com quantidade, remoção, subtotal e frete grátis acima de R$ 199, salva em localStorage; benefícios; sobre; contato com validação; login e recuperação de senha demonstrativos; painel de acessibilidade (fonte, claro/escuro, alto contraste, reduzir animações); menu móvel.

## Tema e acessibilidade
O botão com ícones de **sol e lua** no cabeçalho alterna o modo claro e escuro na hora e salva a escolha no navegador. O botão **Acessibilidade** abre o portal com: aumentar, diminuir e restaurar a fonte, alto contraste, **modo de leitura**, **destaque de links e botões** e redução de animações. Todas as preferências ficam salvas. A navegação por teclado usa elementos nativos, link "Ir para os produtos" e foco visível.

## Frete por CEP
Na sacola, o cliente informa o CEP e vê o valor e o prazo **simulados**. O valor vem de uma tabela por faixa do primeiro dígito do CEP (em `tabelaFrete`, em `js/app.js`; os valores são fictícios) e fica grátis a partir de R$ 199. Quando há internet, o site consulta o serviço público ViaCEP para mostrar a cidade e validar o CEP; sem internet, usa só a tabela. O site não guarda o CEP.

## Como adicionar fotos
Hoje as peças aparecem como **ilustrações** (SVG desenhado pelo código, com texto alternativo). Quando existir uma foto com o nome certo, ela cobre a ilustração sozinha. Para usar fotos:
1. Coloque a foto em `assets/images/` com o nome indicado (por exemplo `hero.jpg` ou `stone-cargo-pants.jpg`).
2. Recarregue a página: a foto aparece sozinha, sem mexer no código.
3. Registre fonte, autor e licença em `assets/CREDITS.md`.
Use apenas fotos que você tenha direito de usar (por exemplo, Unsplash ou Pexels, conforme a licença de cada uma). Não use fotos de produtos de outras marcas.

## Paleta (contrastes calculados pela fórmula da WCAG)
Preto `#111111`, branco gelo `#F5F4F0`, cinza escuro `#292929`, destaque `#A63C32`; texto secundário `#5A5A5A` (6,27:1 sobre o fundo claro). O cinza concreto `#858585` não é usado como texto, pois mede 3,35:1.

## Testes
```bash
pip install playwright && playwright install chromium
python3 tests/e2e.py
```
