# Querytism

Trabalho Prático de Banco de Dados II (UFOP) — aplicação full-stack com MongoDB, Node.js e React.

## Pré-requisitos

- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/try/download/community) rodando localmente na porta padrão `27017`

## Como executar

### 1. Backend

```bash
cd querotism-back
npm install
node server.js
```

O servidor estará disponível em `http://localhost:3000`.

### 2. Frontend

Em outro terminal:

```bash
cd querotism-front
npm install
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

## Estrutura

```
nosql/
├── querotism-back/   # API REST (Express + MongoDB)
└── querotism-front/  # Interface (React + Vite + Tailwind)
```

## Banco de dados

O banco `querotism` é criado automaticamente pelo MongoDB ao inserir os primeiros dados. Nenhuma configuração adicional é necessária além de ter o MongoDB rodando.

## Modelagem

### Diagrama Entidade-Relacionamento (ER)

![Diagrama ER](docs/er.png)

### Modelo Lógico — Alto Nível

![Modelo lógico de alto nível](docs/nosql.png)

### Estrutura dos Documentos — Baixo Nível

**Coleção `tabus`**

![Estrutura JSON — tabus](docs/json1.png)

**Coleção `transgressoes`**

![Estrutura JSON — transgressoes](docs/json2.png)
