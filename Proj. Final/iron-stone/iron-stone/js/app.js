function pegar(seletor) {
  return document.querySelector(seletor);
}

function pegarTodos(seletor) {
  return Array.from(document.querySelectorAll(seletor));
}

function guardar(chave, valor) {
  try {
    localStorage.setItem(chave, valor);
  } catch (erro) {}
}

function ler(chave) {
  try {
    return localStorage.getItem(chave);
  } catch (erro) {
    return null;
  }
}

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function semAcento(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function criarSlug(texto) {
  return semAcento(texto).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

let tempoAviso = null;
function mostrarAviso(mensagem) {
  const aviso = pegar("#toast");
  aviso.textContent = mensagem;
  aviso.hidden = false;
  clearTimeout(tempoAviso);
  tempoAviso = setTimeout(function () {
    aviso.hidden = true;
  }, 3000);
}

const categorias = ["Camisetas", "Moletons", "Calças", "Bermudas", "Jaquetas", "Acessórios"];

const produtos = [
  { id: 1, nome: "Iron Oversized Tee", categoria: "Camisetas", preco: 129.9, etiqueta: "Novo", maisVendido: true },
  { id: 2, nome: "Concrete Basic Tee", categoria: "Camisetas", preco: 89.9 },
  { id: 3, nome: "Raw Cotton Tee", categoria: "Camisetas", preco: 99.9, promocao: 79.9 },
  { id: 4, nome: "Heavyweight Hoodie", categoria: "Moletons", preco: 249.9, etiqueta: "Destaque", maisVendido: true },
  { id: 5, nome: "Iron Zip Hoodie", categoria: "Moletons", preco: 279.9, etiqueta: "Novo" },
  { id: 6, nome: "Essential Sweatshirt", categoria: "Moletons", preco: 199.9, promocao: 169.9, maisVendido: true },
  { id: 7, nome: "Stone Cargo Pants", categoria: "Calças", preco: 289.9, etiqueta: "Destaque", maisVendido: true },
  { id: 8, nome: "Urban Wide Leg", categoria: "Calças", preco: 259.9, etiqueta: "Novo" },
  { id: 9, nome: "Street Essential Shorts", categoria: "Bermudas", preco: 149.9 },
  { id: 10, nome: "Urban Jacket", categoria: "Jaquetas", preco: 399.9, etiqueta: "Destaque" },
  { id: 11, nome: "Concrete Overshirt", categoria: "Jaquetas", preco: 329.9, promocao: 289.9 },
  { id: 12, nome: "Stone Cap", categoria: "Acessórios", preco: 79.9, maisVendido: true }
];

function precoFinal(produto) {
  if (produto.promocao) {
    return produto.promocao;
  }
  return produto.preco;
}

function buscarProduto(id) {
  return produtos.find(function (produto) {
    return produto.id === id;
  });
}

function textoPreco(produto) {
  if (produto.promocao) {
    return "<s>" + formatarPreco(produto.preco) + "</s>" + formatarPreco(produto.promocao);
  }
  return formatarPreco(produto.preco);
}

function escurecer(cor, fator) {
  const r = parseInt(cor.slice(1, 3), 16);
  const g = parseInt(cor.slice(3, 5), 16);
  const b = parseInt(cor.slice(5, 7), 16);
  function ajustar(valor) {
    return Math.round(valor * fator).toString(16).padStart(2, "0");
  }
  return "#" + ajustar(r) + ajustar(g) + ajustar(b);
}

function desenhoRoupa(forma, cor) {
  const sombra = escurecer(cor, 0.72);
  const linha = ' stroke="#00000066" stroke-width="1.5" stroke-linejoin="round"';
  const base = 'fill="' + cor + '"' + linha;
  const detalhe = 'fill="' + sombra + '"' + linha;
  const barra = '<path ' + detalhe + ' d="M50 196 H150 V210 H50 Z"/>';
  let desenho = "";
  let deslocamento = 8;

  if (forma === "camiseta") {
    desenho = '<path ' + base + ' d="M62 34 L86 24 Q100 40 114 24 L138 34 L186 72 L166 104 L146 90 L146 212 L54 212 L54 90 L34 104 L14 72 Z"/>' +
      '<path ' + detalhe + ' d="M86 24 Q100 46 114 24 L110 22 Q100 34 90 22 Z"/>';
  } else if (forma === "moletom" || forma === "blusa" || forma === "jaqueta") {
    desenho = '<path ' + base + ' d="M60 46 L26 58 L10 186 L40 194 L58 108 Z"/>' +
      '<path ' + base + ' d="M140 46 L174 58 L190 186 L160 194 L142 108 Z"/>' +
      '<path ' + base + ' d="M60 40 L140 40 L150 206 L50 206 Z"/>' +
      '<path ' + detalhe + ' d="M9 184 L41 192 L38 204 L6 196 Z"/>' +
      '<path ' + detalhe + ' d="M191 184 L159 192 L162 204 L194 196 Z"/>';
    if (forma === "moletom") {
      desenho += barra + '<path ' + detalhe + ' d="M70 140 H130 L136 178 H64 Z"/>' +
        '<path ' + detalhe + ' d="M72 38 Q100 -4 128 38 Q100 62 72 38 Z"/>' +
        '<path d="M93 54 V90 M107 54 V90" stroke="#ffffffaa" stroke-width="2" fill="none"/>';
    } else if (forma === "blusa") {
      desenho += barra + '<path ' + detalhe + ' d="M80 40 Q100 62 120 40 L116 34 Q100 50 84 34 Z"/>';
    } else {
      desenho += '<path ' + detalhe + ' d="M76 36 L100 62 L124 36 L134 50 L100 84 L66 50 Z"/>' +
        '<path d="M100 62 V206" stroke="#00000088" stroke-width="2" fill="none"/>' +
        '<path ' + detalhe + ' d="M64 150 H90 V178 H64 Z"/><path ' + detalhe + ' d="M110 150 H136 V178 H110 Z"/>';
    }
  } else if (forma === "calca" || forma === "cargo") {
    desenho = '<path ' + base + ' d="M54 34 H100 L99 228 H38 Z"/>' +
      '<path ' + base + ' d="M100 34 H146 L162 228 H101 Z"/>' +
      '<path d="M100 34 V130" stroke="#00000066" stroke-width="2" fill="none"/>' +
      '<path ' + detalhe + ' d="M54 14 H146 V34 H54 Z"/>';
    if (forma === "cargo") {
      desenho += '<path ' + detalhe + ' d="M47 110 H65 V148 H47 Z"/><path ' + detalhe + ' d="M135 110 H153 V148 H135 Z"/>';
    }
  } else if (forma === "bermuda") {
    deslocamento = 44;
    desenho = '<path ' + base + ' d="M54 44 H100 L98 136 H44 Z"/>' +
      '<path ' + base + ' d="M100 44 H146 L156 136 H102 Z"/>' +
      '<path d="M100 44 V96" stroke="#00000066" stroke-width="2" fill="none"/>' +
      '<path ' + detalhe + ' d="M54 24 H146 V46 H54 Z"/>';
  } else {
    deslocamento = 26;
    desenho = '<path ' + base + ' d="M42 128 Q42 52 100 52 Q158 52 158 128 Z"/>' +
      '<path ' + detalhe + ' d="M30 128 H170 Q190 130 186 144 Q178 154 150 152 H44 Q26 148 30 128 Z"/>' +
      '<path d="M100 52 V128" stroke="#00000055" stroke-width="2" fill="none"/>' +
      '<circle cx="100" cy="52" r="6" ' + detalhe + '/>';
  }

  return '<g transform="translate(0 ' + deslocamento + ')">' + desenho + "</g>";
}

function ilustracao(forma, cor, descricao) {
  let rotulo = 'aria-hidden="true"';
  if (descricao) {
    rotulo = 'role="img" aria-label="' + descricao + '"';
  }
  return '<svg viewBox="0 0 200 240" ' + rotulo + ' preserveAspectRatio="xMidYMid meet">' + desenhoRoupa(forma, cor) + "</svg>";
}

function cenaHero() {
  return '<svg viewBox="0 0 400 470" role="img" aria-label="Ilustração de peças da coleção: moletom, calça cargo, camiseta e boné" preserveAspectRatio="xMidYMid meet">' +
    desenhoRoupa("moletom", "#2B2B2B") +
    '<g transform="translate(200 0)">' + desenhoRoupa("cargo", "#59594C") + "</g>" +
    '<g transform="translate(0 235)">' + desenhoRoupa("camiseta", "#1B1B1B") + "</g>" +
    '<g transform="translate(200 235)">' + desenhoRoupa("bone", "#A63C32") + "</g></svg>";
}

function cenaSobre() {
  const predios = [[20, 120, 70, 180, "#8D8C87"], [100, 60, 90, 240, "#6F6E6A"], [200, 100, 80, 200, "#A09F99"], [290, 40, 90, 260, "#5A5958"]];
  let desenho = '<defs><pattern id="janelas" width="14" height="18" patternUnits="userSpaceOnUse"><rect width="8" height="10" fill="#ffffff33"/></pattern></defs>';
  predios.forEach(function (p) {
    desenho += '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="' + p[3] + '" fill="' + p[4] + '"/>';
    desenho += '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="' + p[3] + '" fill="url(#janelas)"/>';
  });
  return '<svg viewBox="0 0 400 300" role="img" aria-label="Ilustração de prédios de concreto em área urbana" preserveAspectRatio="xMidYMid slice">' + desenho + "</svg>";
}

const aparencia = {
  1: ["camiseta", "#1B1B1B"], 2: ["camiseta", "#7C7C78"], 3: ["camiseta", "#D8CFBD"],
  4: ["moletom", "#2B2B2B"], 5: ["moletom", "#44443F"], 6: ["blusa", "#9A9A96"],
  7: ["cargo", "#59594C"], 8: ["calca", "#2C2C2C"], 9: ["bermuda", "#5E5E5A"],
  10: ["jaqueta", "#222222"], 11: ["jaqueta", "#85857F"], 12: ["bone", "#A63C32"]
};

const aparenciaCategoria = {
  "Camisetas": ["camiseta", "#1B1B1B"], "Moletons": ["moletom", "#2B2B2B"], "Calças": ["cargo", "#59594C"],
  "Bermudas": ["bermuda", "#5E5E5A"], "Jaquetas": ["jaqueta", "#222222"], "Acessórios": ["bone", "#A63C32"]
};

function tagFoto(arquivo, descricao) {
  return '<img src="assets/images/' + arquivo + '" alt="' + descricao + '" loading="lazy" onload="this.parentNode.classList.add(\'tem-foto\')" onerror="this.remove()">';
}

function moldura(nome, descricao, forma, cor) {
  const arquivo = criarSlug(nome) + ".jpg";
  return '<div class="ph" data-slot="' + arquivo + '">' + ilustracao(forma, cor, "Ilustração de " + descricao) + tagFoto(arquivo, descricao) + "</div>";
}

function moldaProduto(produto) {
  const visual = aparencia[produto.id];
  return moldura(produto.nome, produto.nome + ", " + produto.categoria, visual[0], visual[1]);
}

function colocarFotosFixas() {
  pegarTodos(".ph[data-alt]").forEach(function (elemento) {
    let desenho = "";
    if (elemento.dataset.slot === "hero.jpg") {
      desenho = cenaHero();
    } else if (elemento.dataset.slot === "sobre.jpg") {
      desenho = cenaSobre();
    }
    elemento.insertAdjacentHTML("afterbegin", desenho + tagFoto(elemento.dataset.slot, elemento.dataset.alt));
  });
}

const filtros = { busca: "", categoria: "", preco: "", novidades: false, maisVendidos: false, ordem: "recentes" };

function passaNoPreco(produto) {
  const valor = precoFinal(produto);
  if (filtros.preco === "0-100") {
    return valor <= 100;
  }
  if (filtros.preco === "100-200") {
    return valor > 100 && valor <= 200;
  }
  if (filtros.preco === "200+") {
    return valor > 200;
  }
  return true;
}

function filtrarProdutos() {
  const lista = produtos.filter(function (produto) {
    const texto = semAcento(produto.nome + " " + produto.categoria);
    const busca = semAcento(filtros.busca.trim());
    if (filtros.categoria && produto.categoria !== filtros.categoria) return false;
    if (!texto.includes(busca)) return false;
    if (filtros.novidades && produto.etiqueta !== "Novo") return false;
    if (filtros.maisVendidos && !produto.maisVendido) return false;
    return passaNoPreco(produto);
  });

  lista.sort(function (a, b) {
    if (filtros.ordem === "asc") return precoFinal(a) - precoFinal(b);
    if (filtros.ordem === "desc") return precoFinal(b) - precoFinal(a);
    return b.id - a.id;
  });

  return lista;
}

function mostrarProdutos() {
  const lista = filtrarProdutos();
  let html = "";

  lista.forEach(function (produto) {
    html += '<li class="card">';
    if (produto.etiqueta) {
      html += '<span class="tag">' + produto.etiqueta + "</span>";
    }
    html += moldaProduto(produto);
    html += "<h3>" + produto.nome + "</h3>";
    html += "<p>" + produto.categoria + "</p>";
    html += '<p class="price">' + textoPreco(produto) + "</p>";
    html += '<div class="row">';
    html += '<button data-view="' + produto.id + '">Ver</button>';
    html += '<button data-add="' + produto.id + '" aria-label="Adicionar ' + produto.nome + ' à sacola">Adicionar</button>';
    html += "</div></li>";
  });

  pegar("#grid").innerHTML = html;

  if (lista.length > 0) {
    pegar("#count").textContent = lista.length + " produto(s) encontrado(s).";
  } else {
    pegar("#count").textContent = "Nenhum produto encontrado. Limpe os filtros ou tente outra palavra.";
  }

  pegarTodos("#chips button").forEach(function (botao) {
    botao.setAttribute("aria-pressed", botao.dataset.chip === filtros.categoria);
  });
}

function montarCategorias() {
  let botoes = '<button type="button" data-chip="" aria-pressed="false">Todas</button>';
  let cartoes = "";
  let links = "";

  categorias.forEach(function (categoria) {
    const arquivo = "cat-" + criarSlug(categoria) + ".jpg";
    botoes += '<button type="button" data-chip="' + categoria + '" aria-pressed="false">' + categoria + "</button>";
    cartoes += '<li><button class="cat" data-cat="' + categoria + '" aria-label="Explorar ' + categoria + '">';
    cartoes += '<div class="ph" data-slot="' + arquivo + '">' + ilustracao(aparenciaCategoria[categoria][0], aparenciaCategoria[categoria][1], "") + tagFoto(arquivo, "") + "</div>";
    cartoes += '<span>' + categoria + '<span aria-hidden="true">→</span></span></button></li>';
    links += '<a href="#produtos" data-cat="' + categoria + '">' + categoria + "</a>";
  });

  pegar("#chips").innerHTML = botoes;
  pegar("#catGrid").innerHTML = cartoes;
  pegar("#footCats").innerHTML = links;
}

function escolherCategoria(categoria) {
  filtros.categoria = categoria;
  mostrarProdutos();
}

pegar("#q").addEventListener("input", function (evento) {
  filtros.busca = evento.target.value;
  mostrarProdutos();
});

pegar("#price").addEventListener("change", function (evento) {
  filtros.preco = evento.target.value;
  mostrarProdutos();
});

pegar("#sort").addEventListener("change", function (evento) {
  filtros.ordem = evento.target.value;
  mostrarProdutos();
});

pegar("#fNew").addEventListener("change", function (evento) {
  filtros.novidades = evento.target.checked;
  mostrarProdutos();
});

pegar("#fBest").addEventListener("change", function (evento) {
  filtros.maisVendidos = evento.target.checked;
  mostrarProdutos();
});

pegar("#clear").addEventListener("click", function () {
  filtros.busca = "";
  filtros.categoria = "";
  filtros.preco = "";
  filtros.novidades = false;
  filtros.maisVendidos = false;
  filtros.ordem = "recentes";
  pegar("#q").value = "";
  pegar("#price").value = "";
  pegar("#sort").value = "recentes";
  pegar("#fNew").checked = false;
  pegar("#fBest").checked = false;
  mostrarProdutos();
});

pegar("#searchBtn").addEventListener("click", function () {
  pegar("#produtos").scrollIntoView();
  pegar("#q").focus();
});

const FRETE_GRATIS = 199;
let sacola = [];

const tabelaFrete = {
  "0": { nome: "São Paulo", valor: 14.9, prazo: "2 a 4" },
  "1": { nome: "interior e litoral de São Paulo", valor: 16.9, prazo: "3 a 5" },
  "2": { nome: "Rio de Janeiro e Espírito Santo", valor: 19.9, prazo: "3 a 6" },
  "3": { nome: "Minas Gerais", valor: 21.9, prazo: "4 a 6" },
  "4": { nome: "Bahia e Sergipe", valor: 27.9, prazo: "5 a 8" },
  "5": { nome: "Pernambuco, Alagoas, Paraíba e Rio Grande do Norte", valor: 29.9, prazo: "6 a 9" },
  "6": { nome: "Norte e parte do Nordeste", valor: 34.9, prazo: "7 a 12" },
  "7": { nome: "Centro-Oeste e Tocantins", valor: 24.9, prazo: "4 a 7" },
  "8": { nome: "Paraná e Santa Catarina", valor: 22.9, prazo: "4 a 7" },
  "9": { nome: "Rio Grande do Sul", valor: 26.9, prazo: "5 a 8" }
};

let cepAtual = null;

function somenteNumeros(texto) {
  return texto.replace(/\D/g, "");
}

function formatarCep(texto) {
  const numeros = somenteNumeros(texto).slice(0, 8);
  if (numeros.length > 5) {
    return numeros.slice(0, 5) + "-" + numeros.slice(5);
  }
  return numeros;
}

function calcularFrete(cep, subtotal) {
  const faixa = tabelaFrete[cep.charAt(0)];
  let valor = faixa.valor;
  if (subtotal >= FRETE_GRATIS) {
    valor = 0;
  }
  return { valor: valor, prazo: faixa.prazo, regiao: faixa.nome };
}

async function consultarCep(cep) {
  const controle = new AbortController();
  const limite = setTimeout(function () {
    controle.abort();
  }, 4000);
  try {
    const resposta = await fetch("https://viacep.com.br/ws/" + cep + "/json/", { signal: controle.signal });
    clearTimeout(limite);
    if (!resposta.ok) {
      return null;
    }
    const dados = await resposta.json();
    if (dados.erro) {
      return "naoEncontrado";
    }
    return dados;
  } catch (erro) {
    clearTimeout(limite);
    return null;
  }
}

function mostrarFrete(subtotal) {
  if (!cepAtual) {
    pegar("#freteResult").textContent = "Informe seu CEP para calcular o frete.";
    pegar("#total").textContent = formatarPreco(subtotal);
    return;
  }

  const frete = calcularFrete(cepAtual.cep, subtotal);
  let destino = frete.regiao;
  if (cepAtual.cidade) {
    destino = cepAtual.cidade + "/" + cepAtual.uf;
  }

  let valorTexto = "frete grátis";
  if (frete.valor > 0) {
    valorTexto = formatarPreco(frete.valor);
  }

  let texto = "Entrega para " + destino + ": " + valorTexto + ", prazo de " + frete.prazo + " dias úteis (simulação).";
  if (!cepAtual.cidade) {
    texto += " Sem consulta online ao CEP.";
  }
  pegar("#freteResult").textContent = texto;
  pegar("#total").textContent = formatarPreco(subtotal + frete.valor);
}

pegar("#cep").addEventListener("input", function (evento) {
  evento.target.value = formatarCep(evento.target.value);
});

pegar("#cepForm").addEventListener("submit", async function (evento) {
  evento.preventDefault();
  const campo = pegar("#cep");
  const erro = pegar("#cepErr");
  const cep = somenteNumeros(campo.value);

  if (cep.length !== 8) {
    campo.setAttribute("aria-invalid", "true");
    erro.textContent = "Digite um CEP com 8 números, como 70040-010.";
    return;
  }

  pegar("#freteResult").textContent = "Calculando...";
  const local = await consultarCep(cep);

  if (local === "naoEncontrado") {
    campo.setAttribute("aria-invalid", "true");
    erro.textContent = "CEP não encontrado. Confira os números.";
    cepAtual = null;
    mostrarSacola();
    return;
  }

  campo.setAttribute("aria-invalid", "false");
  erro.textContent = "";
  cepAtual = { cep: cep, cidade: "", uf: "" };
  if (local) {
    cepAtual.cidade = local.localidade;
    cepAtual.uf = local.uf;
  }
  mostrarSacola();
});

function carregarSacola() {
  try {
    const salva = JSON.parse(ler("bag") || "[]");
    sacola = salva.filter(function (item) {
      return buscarProduto(item.id);
    });
  } catch (erro) {
    sacola = [];
  }
}

function mostrarSacola() {
  let quantidade = 0;
  let subtotal = 0;
  let html = "";

  sacola.forEach(function (item) {
    const produto = buscarProduto(item.id);
    const total = precoFinal(produto) * item.qtd;
    quantidade += item.qtd;
    subtotal += total;

    html += "<li><div><strong>" + produto.nome + "</strong><br>" + formatarPreco(precoFinal(produto)) + "</div>";
    html += "<strong>" + formatarPreco(total) + "</strong>";
    html += '<div class="row">';
    html += '<button data-dec="' + produto.id + '" aria-label="Diminuir quantidade de ' + produto.nome + '">−</button>';
    html += '<span aria-label="Quantidade">' + item.qtd + "</span>";
    html += '<button data-inc="' + produto.id + '" aria-label="Aumentar quantidade de ' + produto.nome + '">+</button>';
    html += '<button data-rm="' + produto.id + '">Remover</button>';
    html += "</div></li>";
  });

  pegar("#bagList").innerHTML = html;
  pegar("#bagCount").textContent = quantidade;
  pegar("#bagBtn").setAttribute("aria-label", "Abrir sacola, " + quantidade + " item(ns)");
  pegar("#bagEmpty").hidden = quantidade > 0;
  pegar("#bagSum").hidden = quantidade === 0;
  pegar("#subtotal").textContent = formatarPreco(subtotal);

  if (subtotal >= FRETE_GRATIS) {
    pegar("#ship").textContent = "Você ganhou frete grátis.";
  } else {
    pegar("#ship").textContent = "Faltam " + formatarPreco(FRETE_GRATIS - subtotal) + " para o frete grátis.";
  }

  mostrarFrete(subtotal);
  guardar("bag", JSON.stringify(sacola));
}

function mudarQuantidade(id, mudanca) {
  const item = sacola.find(function (i) {
    return i.id === id;
  });

  if (item) {
    item.qtd += mudanca;
  } else if (mudanca > 0) {
    sacola.push({ id: id, qtd: mudanca });
  }

  sacola = sacola.filter(function (i) {
    return i.qtd > 0;
  });
  mostrarSacola();
}

function abrirSacola() {
  pegar("#bag").hidden = false;
  pegar("#closeBag").focus();
}

function fecharSacola() {
  pegar("#bag").hidden = true;
  pegar("#bagBtn").focus();
}

pegar("#bagBtn").addEventListener("click", abrirSacola);
pegar("#closeBag").addEventListener("click", fecharSacola);
pegar("#checkout").addEventListener("click", function () {
  mostrarAviso("Demonstração: nenhum pagamento é processado.");
});

let produtoAberto = null;

function abrirProduto(produto) {
  produtoAberto = produto;
  let html = '<div class="tag" style="position:static;display:inline-block">' + (produto.etiqueta || produto.categoria) + "</div>";
  html += moldaProduto(produto);
  html += '<h2 id="vName">' + produto.nome + "</h2>";
  html += "<p>" + produto.categoria + "</p>";
  html += '<p class="price">' + textoPreco(produto) + "</p>";
  pegar("#vBody").innerHTML = html;
  pegar("#viewDlg").showModal();
}

pegar("#vAdd").addEventListener("click", function () {
  mudarQuantidade(produtoAberto.id, 1);
  pegar("#viewDlg").close();
  mostrarAviso(produtoAberto.nome + " adicionado à sacola.");
});

pegar("#vClose").addEventListener("click", function () {
  pegar("#viewDlg").close();
});

function fecharMenu() {
  pegar("#nav").classList.remove("open");
  pegar("#menuBtn").setAttribute("aria-expanded", "false");
}

pegar("#menuBtn").addEventListener("click", function () {
  const aberto = pegar("#nav").classList.toggle("open");
  pegar("#menuBtn").setAttribute("aria-expanded", aberto);
});

pegarTodos("#nav a:not([data-cat]):not([data-new])").forEach(function (link) {
  link.addEventListener("click", fecharMenu);
});

document.addEventListener("click", function (evento) {
  const alvo = evento.target.closest("[data-add],[data-view],[data-inc],[data-dec],[data-rm],[data-chip],[data-cat],[data-new]");
  if (!alvo) return;
  const dados = alvo.dataset;

  if (dados.add) {
    mudarQuantidade(Number(dados.add), 1);
    mostrarAviso(buscarProduto(Number(dados.add)).nome + " adicionado à sacola.");
  } else if (dados.inc) {
    mudarQuantidade(Number(dados.inc), 1);
  } else if (dados.dec) {
    mudarQuantidade(Number(dados.dec), -1);
  } else if (dados.rm) {
    sacola = sacola.filter(function (i) {
      return i.id !== Number(dados.rm);
    });
    mostrarSacola();
  } else if (dados.view) {
    abrirProduto(buscarProduto(Number(dados.view)));
  } else if (dados.chip !== undefined) {
    escolherCategoria(dados.chip);
  } else if (dados.cat !== undefined) {
    filtros.novidades = false;
    pegar("#fNew").checked = false;
    escolherCategoria(dados.cat);
    if (alvo.tagName === "BUTTON") {
      pegar("#produtos").scrollIntoView();
    }
    fecharMenu();
  } else if (dados.new) {
    filtros.novidades = true;
    pegar("#fNew").checked = true;
    escolherCategoria("");
    fecharMenu();
  }
});

const destaques = produtos.filter(function (produto) {
  return produto.etiqueta === "Destaque";
});
let slideAtual = 0;
let relogio = null;

function montarCarrossel() {
  let slidesHtml = "";
  let pontosHtml = "";

  destaques.forEach(function (produto, i) {
    slidesHtml += '<div class="slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + " de " + destaques.length + '">';
    slidesHtml += moldaProduto(produto);
    slidesHtml += "<div><h3>" + produto.nome + "</h3><p>" + produto.categoria + "</p>";
    slidesHtml += '<p class="price">' + textoPreco(produto) + "</p>";
    slidesHtml += '<button class="cta" data-add="' + produto.id + '">Comprar</button></div></div>';
    pontosHtml += '<button type="button" class="dot" aria-label="Ir para o slide ' + (i + 1) + '" data-k="' + i + '"></button>';
  });

  pegar("#slides").innerHTML = slidesHtml;
  pegar("#dots").innerHTML = pontosHtml;
}

function mostrarSlide(numero) {
  const slides = pegarTodos(".slide");
  slideAtual = (numero + slides.length) % slides.length;

  slides.forEach(function (slide, i) {
    slide.classList.toggle("on", i === slideAtual);
  });
  pegarTodos(".dot").forEach(function (ponto, i) {
    ponto.setAttribute("aria-current", i === slideAtual);
  });
  pegar("#pos").textContent = "Slide " + (slideAtual + 1) + " de " + slides.length;
}

function pararCarrossel() {
  clearInterval(relogio);
  relogio = null;
}

function iniciarCarrossel() {
  pararCarrossel();
  relogio = setInterval(function () {
    mostrarSlide(slideAtual + 1);
  }, 6000);
}

pegar("#prev").addEventListener("click", function () {
  mostrarSlide(slideAtual - 1);
});

pegar("#next").addEventListener("click", function () {
  mostrarSlide(slideAtual + 1);
});

pegar("#dots").addEventListener("click", function (evento) {
  const ponto = evento.target.closest(".dot");
  if (ponto) {
    mostrarSlide(Number(ponto.dataset.k));
  }
});

pegar("#pause").addEventListener("click", function (evento) {
  const botao = evento.target;
  const pausado = botao.getAttribute("aria-pressed") === "true";
  botao.setAttribute("aria-pressed", !pausado);
  if (pausado) {
    botao.textContent = "Pausar";
    iniciarCarrossel();
  } else {
    botao.textContent = "Continuar";
    pararCarrossel();
  }
});

const painel = pegar("#a11y");
const botaoAcessibilidade = pegar("#openA11y");
const raiz = document.documentElement;
let tamanhoFonte = Number(ler("fs") || 100);

botaoAcessibilidade.addEventListener("click", function () {
  painel.hidden = !painel.hidden;
  botaoAcessibilidade.setAttribute("aria-expanded", !painel.hidden);
  if (!painel.hidden) {
    pegar("#fontUp").focus();
  }
});

document.addEventListener("keydown", function (evento) {
  if (evento.key !== "Escape") return;
  if (!painel.hidden) {
    painel.hidden = true;
    botaoAcessibilidade.setAttribute("aria-expanded", "false");
    botaoAcessibilidade.focus();
  } else if (!pegar("#bag").hidden) {
    fecharSacola();
  }
});

function aplicarFonte() {
  raiz.style.setProperty("--fs", tamanhoFonte + "%");
  guardar("fs", tamanhoFonte);
  pegar("#a11yStatus").textContent = "Tamanho da fonte: " + tamanhoFonte + "%";
}

pegar("#fontUp").addEventListener("click", function () {
  tamanhoFonte = Math.min(150, tamanhoFonte + 10);
  aplicarFonte();
});

pegar("#fontDown").addEventListener("click", function () {
  tamanhoFonte = Math.max(80, tamanhoFonte - 10);
  aplicarFonte();
});

pegar("#fontReset").addEventListener("click", function () {
  tamanhoFonte = 100;
  aplicarFonte();
});

function aplicarTema(tema) {
  raiz.dataset.theme = tema;
  pegar("#themeBtn").textContent = tema === "dark" ? "Modo claro" : "Modo escuro";
  pegar("#themeBtn").setAttribute("aria-pressed", tema === "dark");
  const alternador = pegar("#themeToggle");
  alternador.setAttribute("aria-pressed", tema === "dark");
  if (tema === "dark") {
    alternador.setAttribute("aria-label", "Ativar modo claro");
  } else {
    alternador.setAttribute("aria-label", "Ativar modo escuro");
  }
  guardar("theme", tema);
}

function alternarTema() {
  if (raiz.dataset.theme === "dark") {
    aplicarTema("light");
    mostrarAviso("Modo claro ativado.");
  } else {
    aplicarTema("dark");
    mostrarAviso("Modo escuro ativado.");
  }
}

pegar("#themeBtn").addEventListener("click", alternarTema);
pegar("#themeToggle").addEventListener("click", alternarTema);

const opcoes = [
  { caixa: "#contrastChk", atributo: "data-contrast", valor: "high", nome: "Alto contraste" },
  { caixa: "#motionChk", atributo: "data-motion", valor: "off", nome: "Animações reduzidas" },
  { caixa: "#readChk", atributo: "data-reading", valor: "on", nome: "Modo de leitura" },
  { caixa: "#linksChk", atributo: "data-links", valor: "on", nome: "Destaque de links e botões" }
];
let preferencias = {};
try {
  preferencias = JSON.parse(ler("a11y") || "{}");
} catch (erro) {
  preferencias = {};
}

function aplicarOpcao(opcao, ligado) {
  if (ligado) {
    raiz.setAttribute(opcao.atributo, opcao.valor);
  } else {
    raiz.removeAttribute(opcao.atributo);
  }
  pegar(opcao.caixa).checked = ligado;
  if (opcao.atributo === "data-motion" && ligado) {
    pararCarrossel();
  }
}

opcoes.forEach(function (opcao) {
  aplicarOpcao(opcao, preferencias[opcao.atributo] === true);
  pegar(opcao.caixa).addEventListener("change", function (evento) {
    const ligado = evento.target.checked;
    aplicarOpcao(opcao, ligado);
    preferencias[opcao.atributo] = ligado;
    guardar("a11y", JSON.stringify(preferencias));
    pegar("#a11yStatus").textContent = opcao.nome + (ligado ? " ativado." : " desativado.");
  });
});

function emailValido(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

function validarCampo(id, mensagem, regra) {
  const campo = pegar("#" + id);
  const erro = pegar("#" + id + "Err");
  const invalido = !regra(campo.value.trim());
  campo.setAttribute("aria-invalid", invalido);
  erro.textContent = invalido ? mensagem : "";
  return !invalido;
}

function ligarFormulario(formulario, regras, aoEnviar) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let tudoCerto = true;
    regras.forEach(function (r) {
      if (!validarCampo(r[0], r[1], r[2])) {
        tudoCerto = false;
      }
    });
    if (tudoCerto) {
      aoEnviar();
    } else {
      formulario.querySelector("[aria-invalid=true]").focus();
    }
  });
}

ligarFormulario(
  pegar("#contactForm"),
  [
    ["cName", "Informe seu nome.", function (v) { return v.length >= 2; }],
    ["cEmail", "Digite um e-mail válido, como nome@email.com.", emailValido],
    ["cSubject", "Informe o assunto (mínimo 3 caracteres).", function (v) { return v.length >= 3; }],
    ["cMsg", "Escreva pelo menos 10 caracteres.", function (v) { return v.length >= 10; }]
  ],
  function () {
    pegar("#contactForm").reset();
    mostrarAviso("Mensagem enviada (demonstração, nada foi armazenado).");
  }
);

const janelaLogin = pegar("#loginDlg");

pegar("#openLogin").addEventListener("click", function () {
  janelaLogin.showModal();
});

pegar("#closeLogin").addEventListener("click", function () {
  janelaLogin.close();
});

pegar("#forgot").addEventListener("click", function () {
  if (validarCampo("lEmail", "Digite o e-mail da conta para recuperar a senha.", emailValido)) {
    janelaLogin.close();
    mostrarAviso("Demonstração: nenhum e-mail foi enviado.");
  }
});

ligarFormulario(
  pegar("#loginForm"),
  [
    ["lEmail", "Digite um e-mail válido.", emailValido],
    ["lPass", "A senha precisa de 6 ou mais caracteres.", function (v) { return v.length >= 6; }]
  ],
  function () {
    janelaLogin.close();
    pegar("#loginForm").reset();
    pegar("#openLogin").textContent = "Sessão ativa";
    mostrarAviso("Login de demonstração concluído.");
  }
);

const temaSalvo = ler("theme");
if (temaSalvo) {
  aplicarTema(temaSalvo);
} else if (matchMedia("(prefers-color-scheme: dark)").matches) {
  aplicarTema("dark");
} else {
  aplicarTema("light");
}

aplicarFonte();
montarCategorias();
montarCarrossel();
mostrarSlide(0);

if (matchMedia("(prefers-reduced-motion: reduce)").matches || raiz.getAttribute("data-motion") === "off") {
  pegar("#pause").setAttribute("aria-pressed", "true");
  pegar("#pause").textContent = "Continuar";
} else {
  iniciarCarrossel();
}

carregarSacola();
mostrarProdutos();
mostrarSacola();
colocarFotosFixas();
