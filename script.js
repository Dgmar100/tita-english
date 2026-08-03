const formulario = document.getElementById("formAluno");
const listaAlunos = document.getElementById("listaAlunos");
const pesquisa = document.getElementById("pesquisa");

let registos = JSON.parse(localStorage.getItem("registosAulas")) || [];

function guardarDados() {
    localStorage.setItem("registosAulas", JSON.stringify(registos));
}

function atualizarResumo() {
    const totalAlunos = registos.length;

    const totalRecebido = registos
        .filter(registo => registo.pagamento === "Pago")
        .reduce((total, registo) => total + registo.valor, 0);

    const totalPendente = registos
        .filter(registo => registo.pagamento === "Pendente")
        .reduce((total, registo) => total + registo.valor, 0);

    document.getElementById("totalAlunos").textContent = totalAlunos;

    document.getElementById("totalRecebido").textContent =
        totalRecebido.toFixed(2).replace(".", ",") + " €";

    document.getElementById("totalPendente").textContent =
        totalPendente.toFixed(2).replace(".", ",") + " €";
}

function mostrarRegistos(filtro = "") {
    listaAlunos.innerHTML = "";

    const registosFiltrados = registos.filter(registo =>
        registo.nome.toLowerCase().includes(filtro.toLowerCase())
    );

    registosFiltrados.forEach(registo => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>
                <strong>${registo.nome}</strong><br>
                <small>${registo.email}</small>
            </td>

            <td>${registo.nivel}</td>
            <td>${registo.dataAula}</td>
            <td>${registo.horaAula}</td>
            <td>${registo.valor.toFixed(2)} €</td>
            <td>${registo.pagamento}</td>

            <td>
                <button
                    class="botao-pago"
                    onclick="marcarComoPago(${registo.id})"
                >
                    Pago
                </button>

                <button
                    class="botao-apagar"
                    onclick="apagarRegisto(${registo.id})"
                >
                    Apagar
                </button>
            </td>
        `;

        listaAlunos.appendChild(linha);
    });

    atualizarResumo();
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const novoRegisto = {
        id: Date.now(),
        nome: document.getElementById("nome").value.trim(),
        email: document.getElementById("email").value.trim(),
        nivel: document.getElementById("nivel").value,
        dataAula: document.getElementById("dataAula").value,
        horaAula: document.getElementById("horaAula").value,
        valor: Number(document.getElementById("valor").value),
        pagamento: document.getElementById("pagamento").value,
        notas: document.getElementById("notas").value.trim()
    };

    registos.push(novoRegisto);

    guardarDados();
    mostrarRegistos();

    formulario.reset();
});

function marcarComoPago(id) {
    const registo = registos.find(item => item.id === id);

    if (registo) {
        registo.pagamento = "Pago";
        guardarDados();
        mostrarRegistos(pesquisa.value);
    }
}

function apagarRegisto(id) {
    const confirmar = confirm("Deseja apagar este registo?");

    if (!confirmar) {
        return;
    }

    registos = registos.filter(item => item.id !== id);

    guardarDados();
    mostrarRegistos(pesquisa.value);
}

pesquisa.addEventListener("input", function () {
    mostrarRegistos(pesquisa.value);
});

mostrarRegistos();