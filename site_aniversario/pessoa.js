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
        `;


        tabela.appendChild(linha);

    });

})
.catch(erro => {
    console.log("Erro ao buscar funcionarios:", erro);
});