# app-tcc-api

Backend desenvolvido para o Trabalho de Conclusão de Curso **Software de Apoio à Terapia de Pessoas com Afasia de Broca**, do curso de Ciência da Computação da Universidade Católica de Pernambuco (UNICAP).

## Sobre o projeto

Este repositório contém o servidor responsável pelo processamento das requisições dos aplicativos móveis destinados a fonoaudiólogos e pacientes com afasia de Broca.

A API permite a comunicação entre os aplicativos e os serviços utilizados para armazenamento e gerenciamento de dados e arquivos.

## Tecnologias utilizadas

- **Node.js e JavaScript:** desenvolvimento do servidor.
- **Express:** criação das rotas e tratamento das requisições HTTP.
- **MongoDB e Mongoose:** armazenamento e gerenciamento de dados.
- **Cloudflare R2:** armazenamento de arquivos, como imagens e gravações de áudio.
- **JWT e bcrypt:** recursos de autenticação e tratamento de senhas.

## Funcionalidades

O projeto contempla operações relacionadas a:

- Cadastro e autenticação de usuários.
- Gerenciamento de vínculos entre fonoaudiólogos e pacientes.
- Criação e consulta de questões e atividades.
- Atribuição de atividades aos pacientes.
- Armazenamento e recuperação de informações associadas às atividades.

Algumas funcionalidades e mecanismos de segurança ainda estão em desenvolvimento.

## Estrutura do projeto

- `config/`: configurações dos serviços utilizados.
- `controllers/`: lógica de processamento das requisições.
- `helpers/`: funções auxiliares.
- `models/`: modelos utilizados pelo banco de dados.
- `routes/`: definição das rotas da API.
- `index.js`: inicialização do servidor.

## Instalação e execução

### Pré-requisitos

- Node.js e npm.
- Instância do MongoDB configurada.
- Credenciais dos serviços externos utilizados pela aplicação.

### Executando localmente

Clone o repositório:

```bash
git clone https://github.com/JuliaSilva05/app-tcc-api.git
cd app-tcc-api
```

Instale as dependências:

```bash
npm install
```

Configure as variáveis de ambiente necessárias. A conexão com o MongoDB utiliza a variável `DATABASE`, que deve ser definida em um arquivo `.env` na raiz do projeto.

Configure também as credenciais dos demais serviços conforme exigido pelo código.

Para executar o servidor, utilize:

```bash
npm start
```

O projeto utiliza `nodemon` no script de inicialização. Caso não esteja instalado, adicione-o como dependência de desenvolvimento:

```bash
npm install --save-dev nodemon
```

Na configuração atual, o servidor utiliza a porta `8000`.

Para verificar sua inicialização, acesse:

`http://localhost:8000/api`

## Repositórios relacionados

- [Aplicativo dos pacientes](https://github.com/JuliaSilva05/app-tcc-patient)
- [Aplicativo dos fonoaudiólogos](https://github.com/JuliaSilva05/app-tcc-therapist)

## Estado do projeto

Este backend faz parte de um protótipo acadêmico em desenvolvimento. Ainda são necessários aperfeiçoamentos relacionados à autenticação, autorização, segurança, integridade dos dados e tratamento de falhas antes de uma possível utilização em produção.

## Autoria

**Júlia Silva Souto**

Trabalho de Conclusão de Curso — Ciência da Computação  
Universidade Católica de Pernambuco (UNICAP), 2026.
