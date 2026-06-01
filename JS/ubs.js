fetch("../JSON/ubs.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (listaServicos) {
    listaServicos.sort(function (a, b) {
      return a.NOME.localeCompare(b.NOME, "pt-BR");
    });

    const containerSaude = document.querySelector("#container-saude");

    let htmlGerado = "";

    for (let i = 0; i < listaServicos.length; i++) {
      const ubs = listaServicos[i];

      htmlGerado += `
        <div class="card-unidade">
          <img src="${ubs.IMAGEM_URL}" alt="Foto da unidade ${ubs.NOME}" class="card-img">
          
          <div class="card-body">
            <h3>${ubs.NOME}</h3>
            <p>${ubs.LOGRADOURO}, ${ubs.NUMERO} - ${ubs.BAIRRO}</p>
            
            <div class="acordeao">
              <button class="acordeao-btn" onclick="toggleServicos(this)">
                ▶ Ver serviços prestados
              </button>
              <ul class="acordeao-lista" style="display:none;">
                ${ubs.SERVICOS.map((s) => `<li>${s}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      `;
    }

    containerSaude.innerHTML = htmlGerado;
  })
  .catch((err) => console.error("Erro ao carregar o JSON:", err));

function toggleServicos(btn) {
  const lista = btn.nextElementSibling;
  const estaAberta = lista.style.display === "block";

  // Fecha todas
  document.querySelectorAll(".acordeao-lista").forEach(function (l) {
    l.style.display = "none";
  });

  // Volta todos os botões para ▶
  document.querySelectorAll(".acordeao-btn").forEach(function (b) {
    b.textContent = "▶ Ver serviços prestados";
  });

  // Abre só o clicado (se estava fechado)
  if (!estaAberta) {
    lista.style.display = "block";
    btn.textContent = "▼ Ver serviços prestados";
  }
}
