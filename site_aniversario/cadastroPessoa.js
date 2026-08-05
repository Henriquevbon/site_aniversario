async function cadastrarPessoa() {

    // Busca todas as empresas
    const respostaEmpresas = await fetch("http://127.0.0.1:8000/empresas");
    const empresas = await respostaEmpresas.json();

    // Nome da empresa informado/selecionado
    const nomeEmpresa = document.getElementById("empresa").value;

    // Procura a empresa pelo nome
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

        // Envia o id da empresa
        empresa_id: empresa.id
    };

    const resposta = await fetch("http://127.0.0.1:8000/funcionarios", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(funcionario)
    });

    if (resposta.ok) {
        alert("Funcionário cadastrado com sucesso!");
        window.location.href = "pessoa.html";
    } else {
        alert("Erro ao cadastrar funcionário.");
    }
}