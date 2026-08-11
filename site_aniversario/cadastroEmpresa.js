const parametros = new URLSearchParams(window.location.search);

const idEditar = parametros.get("id");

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

async function carregarEmpresa(){

    if(!idEditar){
        return;
    }

    const resposta = await fetch(
        "http://127.0.0.1:8000/empresas"
    );

    const empresas = await resposta.json();

    const empresa = empresas.find(
        e => e.id == idEditar
    );

    if(!empresa){

        alert("Empresa não encontrada.");

        return;
    }

    document.getElementById("nome").value = empresa.nome;

    document.getElementById("cnpj").value = empresa.cnpj;

    document.getElementById("telefone").value = empresa.telefone;

    document.getElementById("data").value = empresa.data_fundacao;

    document.getElementById("logradouro").value =
        empresa.endereco.logradouro;

    document.getElementById("numero").value =
        empresa.endereco.numero;

    document.getElementById("bairro").value =
        empresa.endereco.bairro;

    document.getElementById("cidade").value =
        empresa.endereco.cidade;

    document.getElementById("estado").value =
        empresa.endereco.estado;

    document.getElementById("cep").value =
        empresa.endereco.cep;

}

carregarEmpresa();

async function atualizarEmpresa(){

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

            cep: Number(
                document.getElementById("cep").value
            )

        }

    };

    const resposta = await fetch(
        "http://127.0.0.1:8000/empresas/" + idEditar,
        {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(empresa)
        }
    );

    if(resposta.ok){

        alert("Empresa atualizada com sucesso!");

        window.location.href = "index.html";

    }else{

        alert("Erro ao atualizar empresa.");

    }

}

if(idEditar){

    const botao = document.querySelector(
        "#formulario button"
    );

    botao.innerText = "Atualizar Empresa";

    botao.onclick = atualizarEmpresa;

}