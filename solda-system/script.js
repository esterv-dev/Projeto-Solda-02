const btn = document.getElementById("btnMenu");
const status = document.getElementById("statusMaquina");
const layout = document.querySelector(".layout");

btn.addEventListener("click", () => {
  status.classList.toggle("status-fechado");
  layout.classList.toggle("layout-expandido");
});

// importa firebase
import { auth } from "../login/firebase.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const db = getDatabase();

// verifica usuário logado
auth.onAuthStateChanged(async (user) => {

  if (user) {

    const uid = user.uid;

    try {
      const snapshot = await get(ref(db, "usuarios/" + uid));

      if (snapshot.exists()) {
        const dados = snapshot.val();

        document.getElementById("nomeUsuario").innerText = dados.nome;
        document.getElementById("tipoUsuario").innerText = "Nível: " + dados.tipo;
      }

    } catch (erro) {
      console.error("Erro ao buscar dados:", erro);
    }

  } else {
    // não logado → volta pro login
    window.location.href = "../login/login.html";
  }

});

function atualizarDataHora() {
  const agora = new Date();

  const opcoesData = {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  };

  const opcoesHora = {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  };

  const data = agora.toLocaleDateString("pt-BR", opcoesData);
  const hora = agora.toLocaleTimeString("pt-BR", opcoesHora);

  document.getElementById("dataAtual").innerText = data;
  document.getElementById("horaAtual").innerText = hora;
}

// atualiza a cada 1 segundo
setInterval(atualizarDataHora, 1000);

// roda uma vez ao carregar
atualizarDataHora();