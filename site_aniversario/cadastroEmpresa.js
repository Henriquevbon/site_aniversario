async function cadastrarEmpresa() {

    const empresa = {

        nome: document.getElementById("nome").value,

        cnpj: document.getElementById("cnpj").value,

        telefone: document.getElementById("telefone").value,

        data_fundacao: document.getElementById("data").value,

        endereco: {

            logradouro: document.getElementById("logradouro").value,

            numero: document.getElementById("numero").value,

            bairro: document.getElementById("bairro").value,

            cidade: document.getElementById("cidade").value,

            estado: document.getElementById("estado").value,

            cep: Number(document.getElementById("cep").value)

        }

    };

    const resposta = await fetch("http://127.0.0.1:8000/empresas", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(empresa)

    });

    if (resposta.ok) {

        alert("Empresa cadastrada com sucesso!");

        window.location.href = "index.html";

    }

    else {

        alert("Erro ao cadastrar empresa.");

    }

}