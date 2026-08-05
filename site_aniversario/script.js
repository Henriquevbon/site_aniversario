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
        `;


        tabela.appendChild(linha);

    });

})
.catch(erro => {
    console.log("Erro ao buscar empresas:", erro);
});