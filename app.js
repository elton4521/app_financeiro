const descricao = document.getElementById("descricao");
const valor = document.getElementById("valor");
const tipo = document.getElementById("tipo");
const adicionar = document.getElementById("adicionar");
const lista = document.getElementById("lista-transacoes");

const saldoEl = document.getElementById("saldo");
const receitasEl = document.getElementById("receitas");
const despesasEl = document.getElementById("despesas");

let transacoes = [];

function atualizarResumo() {
  const receitas = transacoes
    .filter(t => t.tipo === "receita")
    .reduce((acc, t) => acc + t.valor, 0);
  const despesas = transacoes
    .filter(t => t.tipo === "despesa")
    .reduce((acc, t) => acc + t.valor, 0);
  const saldo = receitas - despesas;

  saldoEl.textContent = `R$ ${saldo.toFixed(2)}`;
receitasEl.textContent = `R$ ${receitas.toFixed(2)}`;
despesasEl.textContent = `R$ ${despesas.toFixed(2)}`;

}

function renderizar() {
  lista.innerHTML = "";
  transacoes.forEach((t, index) => {
    const li = document.createElement("li");
    li.classList.add(t.tipo);
    li.innerHTML = `
      <span>${t.descricao} — R$ ${t.valor.toFixed(2)}</span>
      <div>
        <button onclick="editar(${index})">✏️</button>
        <button onclick="remover(${index})">🗑️</button>
      </div>
    `;
    lista.appendChild(li);
  });
  atualizarResumo();
}

function adicionarTransacao() {
  const desc = descricao.value.trim();
  const val = parseFloat(valor.value);
  const tip = tipo.value;

  if (desc && val > 0) {
    transacoes.push({ descricao: desc, valor: val, tipo: tip });
    descricao.value = "";
    valor.value = "";
    renderizar();
  } else {
    alert("Preencha todos os campos corretamente!");
  }
}

function remover(index) {
  transacoes.splice(index, 1);
  renderizar();
}

function editar(index) {
  const t = transacoes[index];
  descricao.value = t.descricao;
  valor.value = t.valor;
  tipo.value = t.tipo;
  transacoes.splice(index, 1);
  renderizar();
}

adicionar.addEventListener("click", adicionarTransacao)