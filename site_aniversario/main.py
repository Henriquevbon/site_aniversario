from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================
# MODELOS
# ==========================

class Endereco(BaseModel):
    logradouro: str
    numero: str
    bairro: str
    cidade: str
    estado: str
    cep: int


class Empresa(BaseModel):
    nome: str
    cnpj: str
    telefone: str
    data_fundacao: str
    endereco: Endereco


class Funcionario(BaseModel):
    nome: str
    cpf: str
    email: str
    telefone: str
    data_nascimento: str
    empresa_id: int


# ==========================
# DADOS
# ==========================

empresas = [
    {
        "id": 1,
        "nome": "Real Time",
        "cnpj": "00000000",
        "telefone": "31900000",
        "data_fundacao": "01/01/2000",
        "endereco": {
            "logradouro": "Rua A",
            "numero": "100",
            "bairro": "Centro",
            "cidade": "Belo Horizonte",
            "estado": "MG",
            "cep": 30100000
        }
    }
]

funcionarios = [
    {
        "id": 1,
        "empresa_id": 1,
        "nome": "Henrique Vale Bonfim",
        "cpf": "1000000000",
        "email": "exemplo@gmail.com",
        "telefone": "31900001",
        "data_nascimento": "20/12/2008"
    }
]


# ==========================
# EMPRESAS
# ==========================

@app.get("/empresas")
def listar_empresas():
    return empresas


@app.post("/empresas")
def cadastrar_empresa(empresa: Empresa):

    nova_empresa = empresa.model_dump()

    novo_id = 1 if len(empresas) == 0 else empresas[-1]["id"] + 1

    nova_empresa["id"] = novo_id

    empresas.append(nova_empresa)

    return nova_empresa


@app.delete("/empresas/{id}")
def excluir_empresa(id: int):

    for empresa in empresas:

        if empresa["id"] == id:

            empresas.remove(empresa)

            return {"mensagem": "Empresa removida"}

    raise HTTPException(404, "Empresa não encontrada")

@app.put("/empresas/{id}")
def atualizar_empresa(id: int, empresa: Empresa):

    for e in empresas:

        if e["id"] == id:

            e["nome"] = empresa.nome
            e["cnpj"] = empresa.cnpj
            e["telefone"] = empresa.telefone
            e["data_fundacao"] = empresa.data_fundacao
            e["endereco"] = empresa.endereco.model_dump()

            return {"mensagem": "Empresa atualizada com sucesso"}

    raise HTTPException(404, "Empresa não encontrada")

# ==========================
# FUNCIONÁRIOS
# ==========================

@app.get("/funcionarios")
def listar_funcionarios():
    return funcionarios


@app.get("/empresas/{empresa_id}/funcionarios")
def listar_funcionarios_empresa(empresa_id: int):

    return [

        funcionario

        for funcionario in funcionarios

        if funcionario["empresa_id"] == empresa_id

    ]


@app.post("/funcionarios")
def cadastrar_funcionario(funcionario: Funcionario):

    empresa = next(
        (e for e in empresas if e["id"] == funcionario.empresa_id),
        None
    )
    
    if empresa is None:
        raise HTTPException(status_code=404, detail="Empresa não encontrada")

    novo = funcionario.model_dump()

    novo["id"] = 1 if len(funcionarios) == 0 else funcionarios[-1]["id"] + 1

    funcionarios.append(novo)

    return novo


@app.delete("/funcionarios/{id}")
def excluir_funcionario(id: int):

    for funcionario in funcionarios:

        if funcionario["id"] == id:

            funcionarios.remove(funcionario)

            return {"mensagem": "Funcionário removido"}

    raise HTTPException(404, "Funcionário não encontrado")

@app.put("/funcionarios/{cpf}")
def atualizar_funcionario(cpf: str, funcionario: Funcionario):

    for f in funcionarios:

        if f["cpf"] == cpf:

            f["nome"] = funcionario.nome
            f["cpf"] = funcionario.cpf
            f["email"] = funcionario.email
            f["telefone"] = funcionario.telefone
            f["data_nascimento"] = funcionario.data_nascimento
            f["empresa_id"] = funcionario.empresa_id

            return {"mensagem": "Funcionário atualizado com sucesso"}

    raise HTTPException(404, "Funcionário não encontrado")