// ── INCLUIR — página de guia ──

const TRILHA_LABEL = { pais: "Família", professores: "Escola" };

// Pega o guia pela URL (?g=slug)
const params = new URLSearchParams(location.search);
const slug = params.get("g");
const guia = GUIAS.find(g => g.slug === slug);

if (!guia) {
  document.getElementById("guideTitle").textContent = "Guia não encontrado";
  document.getElementById("guideResumo").textContent = "Este guia não existe ou foi movido.";
} else {
  // Meta + título
  const cat = CATEGORIAS.find(c => c.id === guia.categoria);
  const trilhas = guia.trilha.map(t => TRILHA_LABEL[t]).join(" · ");
  document.getElementById("guideMeta").innerHTML = `
    <span class="guide-cat">${cat ? cat.nome : ""}</span>
    <span class="guide-trilha">${trilhas}</span>
    <span class="guide-time">${guia.tempo_leitura} de leitura</span>
  `;
  document.getElementById("guideTitle").textContent = guia.titulo;
  document.getElementById("guideResumo").textContent = guia.resumo;
  document.title = `${guia.titulo} — Incluir`;

  // Corpo do guia
  const body = document.getElementById("guideBody");
  body.innerHTML = guia.conteudo.map(bloco => {
    switch (bloco.tipo) {
      case "h2":
        return `<h2>${bloco.texto}</h2>`;
      case "paragrafo":
        return `<p>${bloco.texto}</p>`;
      case "alerta":
        return `<div class="alert-box">${bloco.texto}</div>`;
      case "lista":
        return `<ul class="plain-list">${bloco.itens.map(i => `<li>${i}</li>`).join("")}</ul>`;
      case "lista_erros":
        return `
          <div class="error-list">
            <div class="error-list-title">Evite</div>
            <ul>${bloco.itens.map(i => `<li>${i}</li>`).join("")}</ul>
          </div>`;
      case "passos":
        return `<ol class="steps">${bloco.itens.map(i => `<li>${i}</li>`).join("")}</ol>`;
      default:
        return "";
    }
  }).join("");

  // Na prática
  if (guia.na_pratica) {
    document.getElementById("practiceBox").style.display = "block";
    document.getElementById("practiceText").textContent = guia.na_pratica;
  }

  // Navegação anterior/próximo
  const idx = GUIAS.indexOf(guia);
  const ant = GUIAS[idx - 1];
  const prox = GUIAS[idx + 1];
  document.getElementById("guideNav").innerHTML = `
    ${ant ? `<a href="guia.html?g=${ant.slug}">← ${ant.titulo}</a>` : "<span></span>"}
    ${prox ? `<a href="guia.html?g=${prox.slug}">${prox.titulo} →</a>` : "<span></span>"}
  `;
}
