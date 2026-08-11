const tabela = document.getElementById("tabelaFuncionarios");


fetch("http://127.0.0.1:8000/funcionarios")
.then(resposta => resposta.json())
.then(funcionarios => {

    funcionarios.forEach(funcionarios => {

        let linha = document.createElement("tr");


        linha.innerHTML = `
            <td>${funcionarios.cpf}</td>
            <td>${funcionarios.nome}</td>
            <td>${funcionarios.email}</td>
            <td>${funcionarios.telefone}</td>
            <td>${funcionarios.data_nascimento}</td>
            <td>${funcionarios.empresa_id}</td>
            <td>
                <button onclick="editar('${funcionarios.cpf}')">✏️</button>
                <button onclick="deletar(${funcionarios.id}, '${funcionarios.cpf}')">🗑️</button>
            </td>
            `;


        tabela.appendChild(linha);

    });

})
.catch(erro => {
    console.log("Erro ao buscar funcionarios:", erro);
});

async function deletar(id, cpf){

    const confirmar = confirm(
        "Deseja realmente excluir o funcionário de CPF: " + cpf + " ?"
    );

    if(!confirmar){
        return;
    }

    const resposta = await fetch(
        "http://127.0.0.1:8000/funcionarios/" + id,
        {
            method: "DELETE"
        }
    );

    if(resposta.ok){

        alert("Funcionário excluído com sucesso!");

        location.reload();

    }else{

        alert("Erro ao excluir funcionário.");

    }

}  
function editar(cpf){

    window.location.href = "cadastroPessoa.html?cpf=" + cpf;

}