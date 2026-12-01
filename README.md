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
tests/e2e.py      41 testes ponta a ponta (Playwright, opcional)
prints/           capturas de tela geradas pelos testes
```

## Funcionalidades
Faixa de anúncio; cabeçalho fixo com categorias, pesquisa, sacola e login; hero; 6 categorias clicáveis; carrossel de destaques; 12 produtos com filtros (categoria, preço, novidades, mais vendidos), busca e ordenação; visualização rápida; sacola com quantidade, remoção, subtotal e frete grátis acima de R$ 199, salva em localStorage; benefícios; sobre; contato com validação; login e recuperação de senha demonstrativos; painel de acessibilidade (fonte, claro/escuro, alto contraste, reduzir animações); menu móvel.

Não foi possível usar fotografias reais nesta versão, porque o ambiente de desenvolvimento não
acessa bancos de imagens. Por isso, cada peça é uma ilustração vetorial (SVG) desenhada pelo
próprio código, com forma e cor específicas do produto (camiseta, moletom, calça cargo,
bermuda, jaqueta e boné). A função ilustracao monta o SVG e coloca o nome do produto como
texto alternativo (aria-label):
function ilustracao(forma, cor, descricao) {
 let rotulo = 'aria-hidden="true"';
 if (descricao) {
 rotulo = 'role="img" aria-label="' + descricao + '"';
 }
 return '<svg viewBox="0 0 200 240" ' + rotulo + ' preserveAspectRatio="xMidYMid meet">' +
desenhoRoupa(forma, cor) + "</svg>";
}
Exemplo do desenho de uma camiseta, feito com linhas de caminho (path):
if (forma === "camiseta") {
 desenho = '<path ' + base + ' d="M62 34 L86 24 Q100 40 114 24 L138 34 L186 72 L166 104 L146 90 L146
212 L54 212 L54 90 L34 104 L14 72 Z"/>' +
 '<path ' + detalhe + ' d="M86 24 Q100 46 114 24 L110 22 Q100 34 90 22 Z"/>';
As fotos reais são opcionais e automáticas. A função moldura sempre cria a ilustração e, por
cima, uma tag de imagem que aponta para assets/images/nome-do-produto.jpg. Se o arquivo
existir, a imagem carrega e cobre a ilustração (a classe tem-foto esconde o desenho). Se não
existir, onerror remove a imagem e a ilustração continua visível, então nunca há espaço vazio
nem imagem quebrada:
function tagFoto(arquivo, descricao) {
 return '<img src="assets/images/' + arquivo + '" alt="' + descricao + '" loading="lazy"
onload="this.parentNode.classList.add(\'tem-foto\')" onerror="this.remove()">';
}
function moldura(nome, descricao, forma, cor) {
 const arquivo = criarSlug(nome) + ".jpg";
 return '<div class="ph" data-slot="' + arquivo + '">' + ilustracao(forma, cor, "Ilustração de " +
descricao) + tagFoto(arquivo, descricao) + "</div>";
}

## Paleta (contrastes calculados pela fórmula da WCAG)
Preto `#111111`, branco gelo `#F5F4F0`, cinza escuro `#292929`, destaque `#A63C32`; texto secundário `#5A5A5A` (6,27:1 sobre o fundo claro). O cinza concreto `#858585` não é usado como texto, pois mede 3,35:1.

## Testes
```bash
pip install playwright && playwright install chromium
python3 tests/e2e.py
```
