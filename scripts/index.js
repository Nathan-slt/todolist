let listaDeTarefas = [];

function adicionarTarefa() {
    const tarefa = document.getElementById("tarefa").value;
    const horas = document.getElementById("horas").value;
    const valorHora = document.getElementById("valorHora").value;
    const urgencia = document.getElementById("urgencia").value;
    const imposto = document.getElementById("imposto").value;

    if (tarefa === "" || horas === "" || valorHora === "" || urgencia === "" || imposto === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    const horasNum = Number(horas);
    const valorHoraNum = Number(valorHora);
    const urgenciaNum = Number(urgencia);
    const impostoNum = Number(imposto);

    if (horasNum <= 0 || valorHoraNum <= 0) {
        alert("Horas e valor da hora devem ser maiores que zero!");
        return;
    }

    const valorBruto = horasNum * valorHoraNum * urgenciaNum;
    const valorFinal = valorBruto * (1 + impostoNum / 100);

    const novaTarefa = {
        nome: tarefa,
        horas: horasNum,
        valorHora: valorHoraNum,
        valorTotal: valorFinal
    };

    listaDeTarefas.push(novaTarefa);

    atualizarTabela();
    atualizarTotais();
    limparCampos();
}

function atualizarTabela() {
    const lista = document.getElementById("listaTarefas");
    lista.innerHTML = ""; 

    for (let i = 0; i < listaDeTarefas.length; i++) {
        const tarefa = listaDeTarefas[i];

        lista.innerHTML += `
            <div class="linha-tarefa">
                <div class="col-tarefa"><p>${tarefa.nome}</p></div>
                <div class="col-horas"><p>${tarefa.horas}h</p></div>
                <div class="col-valor-hora"><p>R$ ${tarefa.valorHora.toFixed(2)}</p></div>
                <div class="col-valor-tarefa"><p>R$ ${tarefa.valorTotal.toFixed(2)}</p></div>
                <div class="col-acoes">
                    <button class="botao-acao" onclick="editarTarefa(${i})" title="Editar">✏️</button>
                    <button class="botao-acao" onclick="excluirTarefa(${i})" title="Excluir">🗑️</button>
                </div>
            </div>
        `;
    }
}

function atualizarTotais() {
    const totalTarefas = listaDeTarefas.length;

    let totalHoras = 0;
    let valorTotal = 0;

    for (let i = 0; i < listaDeTarefas.length; i++) {
        totalHoras += listaDeTarefas[i].horas;
        valorTotal += listaDeTarefas[i].valorTotal;
    }

    document.getElementById("totalTarefas").textContent = `Total de tarefas: ${totalTarefas}`;
    document.getElementById("totalHoras").textContent = `Total de horas: ${totalHoras}h`;
    document.getElementById("valorTotal").textContent = `Valor total: R$ ${valorTotal.toFixed(2)}`;
}

function excluirTarefa(indice) {
    const confirmacao = confirm("Tem certeza que deseja excluir essa tarefa?");
    if (confirmacao) {
        listaDeTarefas.splice(indice, 1);
        atualizarTabela();
        atualizarTotais();
    }
}

function editarTarefa(indice) {
    const tarefa = listaDeTarefas[indice];

    document.getElementById("tarefa").value = tarefa.nome;
    document.getElementById("horas").value = tarefa.horas;
    document.getElementById("valorHora").value = tarefa.valorHora;

    listaDeTarefas.splice(indice, 1);
    atualizarTabela();
    atualizarTotais();
}

function limparCampos() {
    document.getElementById("tarefa").value = "";
    document.getElementById("horas").value = "";
    document.getElementById("valorHora").value = "";
    document.getElementById("urgencia").value = "";
    document.getElementById("imposto").value = "";
}
