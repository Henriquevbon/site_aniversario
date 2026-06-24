from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Endereco(BaseModel):
    logradouro: str
    numero: str
    bairro: str
    cidade: str
    estado: str
    cep: str

class Empresa(BaseModel):
    nome: str
    cnpj: str
    telefone: str
    data_fundacao: str
    endereco: Endereco

empresas = []

@app.post("/empresas")
def cadastrar_empresa(empresa: Empresa):
    nova_empresa = empresa.model_dump()
    nova_empresa["id"] = len(empresas) + 1
    empresas.append(nova_empresa)
    return nova_empresa

@app.get("/empresas")
def listar_empresas():
    return empresas

class Funcionario(BaseModel):
    nome: str
    cpf: str
    email: str
    telefone: str
    cargo: str
    empresa_id: int

funcionarios = []

@app.post("/funcionarios")
def cadastrar_funcionario(funcionario: Funcionario):
    novo_funcionario = funcionario.model_dump()
    novo_funcionario["id"] = len(funcionarios) + 1

    funcionarios.append(novo_funcionario)

    return novo_funcionario

@app.get("/empresas/{empresa_id}/funcionarios")
def listar_funcionarios_empresa(empresa_id: int):
    return [
        funcionario
        for funcionario in funcionarios
        if funcionario["empresa_id"] == empresa_id
    ]