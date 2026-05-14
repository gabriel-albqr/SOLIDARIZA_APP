# Solidariza+

**Solidariza+** é um aplicativo mobile desenvolvido como projeto acadêmico de extensão, com o objetivo de apoiar a organização de ações solidárias por meio da tecnologia e da análise de dados.

A proposta do projeto é conectar **doadores**, **receptores** e **ONGs**, facilitando o cadastro, a busca e a visualização de pessoas, instituições e estabelecimentos que participam de campanhas de doação.

O projeto foi desenvolvido inicialmente como um protótipo funcional utilizando **React Native com Expo**, com armazenamento local para simular o funcionamento da aplicação antes da integração com um backend real.

---

## Objetivo do projeto

O principal objetivo do Solidariza+ é reduzir a desorganização no processo de doações, centralizando informações que normalmente ficam espalhadas em conversas de WhatsApp, anotações manuais ou planilhas simples.

Com o aplicativo, busca-se facilitar:

- A identificação de doadores disponíveis;
- O cadastro de receptores e comunidades que precisam de apoio;
- A visualização de ONGs e instituições sociais;
- A localização de pontos de coleta;
- A organização de dados para apoiar decisões em ações solidárias.

---

## Contexto acadêmico

Este projeto foi desenvolvido para fins acadêmicos no curso de **Sistemas de Informação**, dentro da proposta de atividade extensionista voltada à aplicação prática de tecnologia e análise de dados em uma demanda social.

A solução busca demonstrar como ferramentas digitais podem contribuir para melhorar a comunicação entre pessoas que desejam doar e pessoas ou instituições que necessitam de apoio.

---

## Tecnologias utilizadas

- React Native
- Expo SDK 54
- JavaScript
- AsyncStorage
- React Navigation
- Node.js
- npm

Futuramente, o projeto poderá ser integrado a um backend desenvolvido em **Django**, permitindo armazenamento em banco de dados real, autenticação via API e análise mais completa das informações cadastradas.

---

## Funcionalidades principais

- Tela de login com usuários de demonstração;
- Cadastro de novos usuários;
- Separação de perfis por tipo: Doador, Receptor e ONG;
- Catálogo com abas para doadores, receptores e instituições;
- Busca por nome, cidade ou tipo;
- Tela de detalhes dos participantes;
- Perfil do usuário logado;
- Edição de dados básicos do perfil;
- Listagem de pontos de coleta;
- Área administrativa para gerenciamento local de usuários;
- Armazenamento local dos dados utilizando AsyncStorage.

---

## Telas do protótipo

O aplicativo possui telas que representam o fluxo inicial da solução:

- Login e criação de conta;
- Catálogo de doadores;
- Catálogo de receptores;
- Catálogo de ONGs;
- Perfil do usuário;
- Pontos de coleta;
- Área administrativa.

Essas telas serão utilizadas como evidências do desenvolvimento do protótipo na documentação do projeto de extensão.

---

## Como rodar o projeto

### Pré-requisitos

Antes de iniciar, é necessário ter instalado:

- Node.js 20 LTS ou superior;
- npm;
- Expo Go no celular, caso deseje testar em dispositivo físico.

### Instalação

```bash
cd Solidariza+
npm install --legacy-peer-deps
```

### Rodar no navegador

```bash
npx expo start --web --clear
```

### Rodar no celular

```bash
npx expo start
```

Depois, escaneie o QR Code com o aplicativo **Expo Go**.

---

## Credenciais de demonstração

| Perfil | E-mail | Senha |
|---|---|---|
| Usuário demo | usuarioteste@Solidariza+.com | teste123 |
| Administrador | admin@Solidariza+.com | admin123 |

O usuário administrador possui acesso à área de gerenciamento de usuários dentro do perfil.

---

## Estrutura do projeto

```bash
Solidariza+/
├── App.js
├── assets/
│   └── icon.svg
└── src/
    ├── navigation/
    │   └── AppNavigator.js
    ├── screens/
    │   ├── LoginScreen.js
    │   ├── CadastroScreen.js
    │   ├── CatalogoScreen.js
    │   ├── DetalheScreen.js
    │   ├── PerfilScreen.js
    │   ├── EditarPerfilScreen.js
    │   ├── PontosColetaScreen.js
    │   ├── TermosScreen.js
    │   ├── AdminUsuariosScreen.js
    │   └── AdminCriarUsuarioScreen.js
    ├── components/
    │   └── CardCatalogo.js
    ├── data/
    │   └── mockData.js
    ├── services/
    │   └── db.js
    └── theme/
        └── index.js
```

---

## Organização dos dados

Nesta versão inicial, os dados são simulados e armazenados localmente com **AsyncStorage**. Essa estrutura permite testar o funcionamento do aplicativo sem depender de servidor externo.

Os dados principais do projeto envolvem:

- Usuários cadastrados;
- Tipo de conta: doador, receptor ou ONG;
- Cidade;
- Contatos;
- Itens ou necessidades;
- Pontos de coleta;
- Sessão do usuário logado.

Essas informações poderão ser utilizadas futuramente para gerar indicadores, como quantidade de doadores cadastrados, tipos de doações mais frequentes, regiões com maior necessidade e instituições mais ativas.

---

## Possível integração com backend

A próxima etapa prevista é substituir o banco local por uma API real desenvolvida em **Django**.

Rotas planejadas:

```bash
POST   /auth/login
POST   /auth/cadastro

GET    /api/usuarios
POST   /api/usuarios
PUT    /api/usuarios/:id
DELETE /api/usuarios/:id

GET    /api/doadores
GET    /api/receptores
GET    /api/ongs
GET    /api/pontos-coleta
```

Com essa integração, o Solidariza+ poderá armazenar dados em banco de dados real, permitir autenticação segura e gerar relatórios para análise das ações solidárias.

---

## Relação com análise de dados

O Solidariza+ não tem apenas a função de exibir informações. A proposta também envolve organizar dados que possam apoiar decisões em campanhas sociais.

Exemplos de análises possíveis:

- Quais itens são mais solicitados;
- Quais doadores aparecem com mais frequência;
- Quais regiões possuem maior demanda;
- Quantas instituições estão cadastradas;
- Quais tipos de doações são mais comuns;
- Quais pontos de coleta são mais utilizados.

Essas informações podem ajudar voluntários, líderes comunitários e instituições sociais a planejarem melhor suas ações.

---

## Finalidade do projeto

Este projeto tem finalidade acadêmica e extensionista. Ele foi criado como protótipo para demonstrar como a tecnologia pode contribuir com a organização de doações e com a aproximação entre doadores, receptores e instituições sociais.

O Solidariza+ ainda não representa uma aplicação comercial finalizada, mas sim uma solução inicial que poderá ser evoluída com backend, banco de dados real, autenticação segura e dashboards de análise.

---

## Autor

Projeto desenvolvido por estudante de **Sistemas de Informação** como parte de uma atividade acadêmica de extensão.

---

## Status do projeto

Protótipo funcional em desenvolvimento.

---

## Licença

Este projeto é de uso acadêmico e demonstrativo.
