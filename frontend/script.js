const CATEGORIAS = ["Hospedagem", "Comida", "Transporte", "Passeio", "Outros"];
const MAX_PESSOAS = 20;

const estado = { amigos: [], gastos: [] };

const $ = (id) => document.getElementById(id);

function criar(tag, texto, classe) {
  const e = document.createElement(tag);
  if (texto !== undefined) e.textContent = texto;
  if (classe) e.className = classe;
  return e;
}

function reais(centavos) {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/* ---------- Algoritmo (mesma lógica do C e do Java) ---------- */

function calcularSaldos(nPessoas, gastos) {
  const saldos = new Array(nPessoas).fill(0);

  for (const g of gastos) {
    let qtd = 0;
    for (let i = 0; i < nPessoas; i++) if (g.participantes[i]) qtd++;
    if (qtd === 0) continue;

    const base = Math.floor(g.valor / qtd);
    let resto = g.valor % qtd;

    saldos[g.pagador] += g.valor;

    for (let i = 0; i < nPessoas; i++) {
      if (!g.participantes[i]) continue;
      let parte = base;
      if (resto > 0) { parte++; resto--; }
      saldos[i] -= parte;
    }
  }
  return saldos;
}

function calcularTransferencias(saldosOriginais) {
  const saldos = [...saldosOriginais];
  const resultado = [];
  if (saldos.length < 2) return resultado;

  while (true) {
    let credor = 0, devedor = 0;
    for (let i = 1; i < saldos.length; i++) {
      if (saldos[i] > saldos[credor]) credor = i;
      if (saldos[i] < saldos[devedor]) devedor = i;
    }
    if (saldos[credor] === 0 || saldos[devedor] === 0) break;

    const valor = Math.min(saldos[credor], -saldos[devedor]);
    resultado.push({ de: devedor, para: credor, valor });
    saldos[credor] -= valor;
    saldos[devedor] += valor;
  }
  return resultado;
}

/* ---------- Telas ---------- */

function renderAmigos() {
  const lista = $("lista-amigos");
  lista.replaceChildren();

  estado.amigos.forEach((nome, i) => {
    const li = criar("li");
    li.append(criar("span", nome));
    const x = criar("button", "×", "remover");
    x.title = "Remover";
    x.setAttribute("aria-label", `Remover ${nome}`);
    x.addEventListener("click", () => removerAmigo(i));
    li.append(x);
    lista.append(li);
  });

  const pagador = $("pagador");
  pagador.replaceChildren();
  estado.amigos.forEach((nome, i) => pagador.append(new Option(nome, i)));

  const part = $("participantes");
  part.replaceChildren();
  estado.amigos.forEach((nome) => {
    const label = criar("label");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = true;
    label.append(cb, " " + nome);
    part.append(label);
  });
}

function renderGastos() {
  const lista = $("lista-gastos");
  lista.replaceChildren();

  if (estado.gastos.length === 0) {
    lista.append(criar("li", "Nenhum gasto lançado ainda.", "vazio"));
    return;
  }

  estado.gastos.forEach((g, i) => {
    const qtd = g.participantes.filter(Boolean).length;
    const li = criar("li");
    const info = criar("span",
      `${g.descricao} (${g.categoria}) — ${reais(g.valor)}, pago por ${estado.amigos[g.pagador]}, dividido entre ${qtd}`);
    const x = criar("button", "×", "remover");
    x.title = "Remover gasto";
    x.setAttribute("aria-label", `Remover gasto ${g.descricao}`);
    x.addEventListener("click", () => {
      estado.gastos.splice(i, 1);
      renderTudo();
    });
    li.append(info, x);
    lista.append(li);
  });
}

function esconderResultado() {
  $("resultado").hidden = true;
}

function renderTudo() {
  renderAmigos();
  renderGastos();
  esconderResultado();
}

/* ---------- Ações ---------- */

function adicionarAmigo() {
  const nome = $("nome-amigo").value.trim();
  if (!nome) return;

  if (estado.amigos.length >= MAX_PESSOAS) {
    alert(`O limite é de ${MAX_PESSOAS} pessoas.`);
    return;
  }
  if (estado.amigos.some((a) => a.toLowerCase() === nome.toLowerCase())) {
    alert("Já existe um amigo com esse nome.");
    return;
  }

  estado.amigos.push(nome);
  $("nome-amigo").value = "";
  renderTudo();
}

function removerAmigo(i) {
  if (estado.gastos.length > 0) {
    alert("Remova os gastos antes de remover um amigo.");
    return;
  }
  estado.amigos.splice(i, 1);
  renderTudo();
}

function adicionarGasto() {
  if (estado.amigos.length === 0) {
    alert("Adicione pelo menos um amigo primeiro.");
    return;
  }

  const valor = Math.round(parseFloat($("valor").value) * 100);
  if (!Number.isFinite(valor) || valor <= 0) {
    alert("Informe um valor maior que zero.");
    return;
  }

  const participantes = Array.from(document.querySelectorAll("#participantes input"))
    .map((cb) => cb.checked);
  if (!participantes.some(Boolean)) {
    alert("Escolha pelo menos uma pessoa para dividir o gasto.");
    return;
  }

  estado.gastos.push({
    descricao: $("descricao").value.trim() || "Gasto",
    pagador: parseInt($("pagador").value, 10),
    valor,
    categoria: $("categoria").value,
    participantes,
  });

  $("descricao").value = "";
  $("valor").value = "";
  renderTudo();
}

function calcularAcerto() {
  if (estado.amigos.length < 2 || estado.gastos.length === 0) {
    alert("Adicione pelo menos 2 amigos e 1 gasto.");
    return;
  }

  const n = estado.amigos.length;
  const saldos = calcularSaldos(n, estado.gastos);
  const transferencias = calcularTransferencias(saldos);

  const ulSaldos = $("saldos");
  ulSaldos.replaceChildren();
  saldos.forEach((s, i) => {
    const li = criar("li");
    const texto = s > 0 ? `${reais(s)} a receber`
                : s < 0 ? `${reais(-s)} a pagar`
                : "sem pendências";
    li.append(
      criar("span", estado.amigos[i]),
      criar("span", texto, s > 0 ? "credito" : s < 0 ? "debito" : "")
    );
    ulSaldos.append(li);
  });

  const ulTransf = $("transferencias");
  ulTransf.replaceChildren();
  if (transferencias.length === 0) {
    ulTransf.append(criar("li", "Tudo certo, ninguém deve nada.", "vazio"));
  }
  transferencias.forEach((t) => {
    const li = criar("li");
    li.append(
      criar("span", `${estado.amigos[t.de]} paga para ${estado.amigos[t.para]}`),
      criar("span", reais(t.valor))
    );
    ulTransf.append(li);
  });

  const totais = {};
  for (const g of estado.gastos) totais[g.categoria] = (totais[g.categoria] || 0) + g.valor;
  const ulCat = $("categorias");
  ulCat.replaceChildren();
  for (const cat of CATEGORIAS) {
    if (!totais[cat]) continue;
    const li = criar("li");
    li.append(criar("span", cat), criar("span", reais(totais[cat])));
    ulCat.append(li);
  }

  $("resultado").hidden = false;
}

function carregarExemplo() {
  const todos = [true, true, true, true];
  estado.amigos = ["Ana", "Bia", "Caio", "Duda"];
  estado.gastos = [
    { descricao: "Hospedagem", pagador: 0, valor: 80000, categoria: "Hospedagem", participantes: [...todos] },
    { descricao: "Pizza", pagador: 1, valor: 8000, categoria: "Comida", participantes: [...todos] },
    { descricao: "Uber", pagador: 2, valor: 3500, categoria: "Transporte", participantes: [false, false, true, true] },
    { descricao: "Passeio de barco", pagador: 3, valor: 20000, categoria: "Passeio", participantes: [...todos] },
  ];
  renderTudo();
}

/* ---------- Início ---------- */

CATEGORIAS.forEach((c) => $("categoria").append(new Option(c, c)));

$("btn-add-amigo").addEventListener("click", adicionarAmigo);
$("nome-amigo").addEventListener("keydown", (e) => { if (e.key === "Enter") adicionarAmigo(); });
$("btn-add-gasto").addEventListener("click", adicionarGasto);
$("btn-calcular").addEventListener("click", calcularAcerto);
$("btn-exemplo").addEventListener("click", carregarExemplo);

renderTudo();