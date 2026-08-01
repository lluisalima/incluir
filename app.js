// ── INCLUIR — lógica da home ──

const TRILHA_LABEL = { pais: "Família", professores: "Escola" };

// Estado da trilha (persiste entre páginas)
function getTrilha() {
  return sessionStorage.getItem("incluir_trilha") || null;
}
function setTrilha(t) {
  sessionStorage.setItem("incluir_trilha", t);
}

// Render lista de guias (com filtro opcional)
function renderGuias(filtroTexto = "", filtroTrilha = null) {
  const list = document.getElementById("guidesList");
  const count = document.getElementById("guiasCount");
  const hint = document.getElementById("searchHint");

  const termo = filtroTexto.trim().toLowerCase();

  const filtrados = GUIAS.filter(g => {
    const matchTrilha = !filtroTrilha || g.trilha.includes(filtroTrilha);
    if (!matchTrilha) return false;
    if (!termo) return true;
    const cat = CATEGORIAS.find(c => c.id === g.categoria);
    const haystack = [g.titulo, g.resumo, cat ? cat.nome : ""].join(" ").toLowerCase();
    return termo.split(/\s+/).every(t => haystack.includes(t));
  });

  // Contador
  const total = filtroTrilha ? GUIAS.filter(g => g.trilha.includes(filtroTrilha)).length : GUIAS.length;
  count.textContent = filtroTrilha
    ? `${filtrados.length} de ${total} guias para ${filtroTrilha === "pais" ? "famílias" : "professores"}`
    : `${filtrados.length} guias publicados`;

  // Hint de busca
  if (termo) {
    hint.textContent = filtrados.length === 0
      ? `Nenhum guia encontrado para “${filtroTexto}”. Novos guias são publicados toda semana.`
      : "";
  } else {
    hint.textContent = "";
  }

  if (filtrados.length === 0) {
    list.innerHTML = `<div class="guides-empty">Nenhum guia encontrado. Tente outra palavra — ou volte em breve, estamos sempre publicando.</div>`;
    return;
  }

  list.innerHTML = filtrados.map(g => {
    const cat = CATEGORIAS.find(c => c.id === g.categoria);
    const trilhas = g.trilha.map(t => TRILHA_LABEL[t]).join(" · ");
    return `
      <a class="guide-card" href="guia.html?g=${g.slug}">
        <div class="guide-meta">
          <span class="guide-cat">${cat ? cat.nome : ""}</span>
          <span class="guide-trilha">${trilhas}</span>
          <span class="guide-time">${g.tempo_leitura} de leitura</span>
        </div>
        <div class="guide-title">${g.titulo}</div>
        <div class="guide-resumo">${g.resumo}</div>
        <span class="guide-read">Ler guia →</span>
      </a>
    `;
  }).join("");
}

// Render categorias com contagem
function renderCategorias() {
  const grid = document.getElementById("categoriesGrid");
  grid.innerHTML = CATEGORIAS.map(c => {
    const n = GUIAS.filter(g => g.categoria === c.id).length;
    return `
      <div class="category-card">
        <div class="category-name">${c.nome} <span style="color: var(--ink-mute); font-weight: 400;">· ${n > 0 ? `${n} ${n === 1 ? "guia" : "guias"}` : "em breve"}</span></div>
        <div class="category-desc">${c.desc}</div>
      </div>
    `;
  }).join("");
}

// Busca
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", () => {
  renderGuias(searchInput.value, getTrilha());
});

// Botões de trilha: filtram a lista e rolam até ela
document.querySelectorAll(".trilha-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const t = btn.dataset.trilha;
    // Toggle: clicar de novo limpa o filtro
    setTrilha(getTrilha() === t ? null : t);
    renderGuias(searchInput.value, getTrilha());
  });
});

// Init
renderGuias();
renderCategorias();
