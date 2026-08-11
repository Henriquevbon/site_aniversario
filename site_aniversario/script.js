const tabela = document.getElementById("tabelaEmpresas");


fetch("http://127.0.0.1:8000/empresas")
.then(resposta => resposta.json())
.then(empresas => {

    empresas.forEach(empresa => {

        let linha = document.createElement("tr");


        linha.innerHTML = `
            <td>${empresa.cnpj}</td>
            <td>${empresa.nome}</td>
            <td>
                ${empresa.endereco.logradouro}, 
                ${empresa.endereco.numero} -
                ${empresa.endereco.bairro}
            </td>
            <td>${empresa.telefone}</td>
            <td>${empresa.data_fundacao}</td>
            <td>${empresa.id}</td>
            <td>
                <button onclick="editarEmpresa(${empresa.id})">✏️</button>
                <button onclick="deletarEmpresa(${empresa.id}, '${empresa.nome}')">🗑️</button>
            </td>
        `;


        tabela.appendChild(linha);

    });

})
.catch(erro => {
    console.log("Erro ao buscar empresas:", erro);
});

async function deletarEmpresa(id, nome){

    const confirmar = confirm(
        "Deseja realmente excluir a empresa: " + nome + " ?"
    );

    if(!confirmar){
        return;
    }

    const resposta = await fetch(
        "http://127.0.0.1:8000/empresas/" + id,
        {
            method: "DELETE"
        }
    );

    if(resposta.ok){

        alert("Empresa excluída com sucesso!");

        location.reload();

    }else{

        alert("Erro ao excluir empresa.");

    }

}

function editarEmpresa(id){

    window.location.href = "cadastroEmpresa.html?id=" + id;

}