const parametros = new URLSearchParams(window.location.search);

const cpfEditar = parametros.get("cpf");

async function carregarFuncionario(){

    if(!cpfEditar){
        return;
    }

    const resposta = await fetch("http://127.0.0.1:8000/funcionarios");
    const funcionarios = await resposta.json();

    const funcionario = funcionarios.find(
        f => f.cpf === cpfEditar
    );

    if(!funcionario){
        alert("Funcionário não encontrado.");
        return;
    }

    document.getElementById("nome").value = funcionario.nome;
    document.getElementById("cpf").value = funcionario.cpf;
    document.getElementById("email").value = funcionario.email;
    document.getElementById("telefone").value = funcionario.telefone;
    document.getElementById("data").value = funcionario.data_nascimento;
    const respostaEmpresas = await fetch("http://127.0.0.1:8000/empresas");
const empresas = await respostaEmpresas.json();

const empresa = empresas.find(
    e => e.id === funcionario.empresa_id
);

if(empresa){
    document.getElementById("empresa").value = empresa.nome;
}

}

async function cadastrarPessoa() {

    
    const respostaEmpresas = await fetch("http://127.0.0.1:8000/empresas");
    const empresas = await respostaEmpresas.json();

    const nomeEmpresa = document.getElementById("empresa").value;

    const empresa = empresas.find(
    e => e.nome.trim().toLowerCase() === nomeEmpresa.trim().toLowerCase()
);

    if (!empresa) {
        alert("Empresa não encontrada!");
        return;
    }

    const funcionario = {
        nome: document.getElementById("nome").value,
        cpf: document.getElementById("cpf").value,
        email: document.getElementById("email").value,
        telefone: document.getElementById("telefone").value,
        data_nascimento: document.getElementById("data").value,
        empresa_id: empresa.id
    };

let resposta;

if (cpfEditar) {

    resposta = await fetch(
        "http://127.0.0.1:8000/funcionarios/" + cpfEditar,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(funcionario)
        }
    );

} else {

    resposta = await fetch(
        "http://127.0.0.1:8000/funcionarios",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(funcionario)
        }
    );

}

if (resposta.ok) {

    if(cpfEditar){
        alert("Funcionário atualizado com sucesso!");
    }else{
        alert("Funcionário cadastrado com sucesso!");
    }

    window.location.href = "pessoa.html";

} else {

    alert("Erro ao salvar funcionário.");

}
}
carregarFuncionario();