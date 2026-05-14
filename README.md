# Solidariza+

Aplicativo mobile de doação de alimentos desenvolvido com **React Native + Expo SDK 54**.  
Conecta doadores, receptores e ONGs em um catálogo local com autenticação e armazenamento persistente.

---

## Como rodar

**Pré-requisito:** Node.js 20 LTS e npm.

```bash
cd Solidariza+
npm install --legacy-peer-deps

# Rodar no navegador (Web)
npx expo start --web --clear

# Rodar no celular (instale Expo Go no iOS/Android e escaneie o QR)
npx expo start
```

**Porta padrão:** `http://localhost:8081`  
**Expo DevTools:** `http://localhost:8081` (abre automaticamente no navegador)

---

## Credenciais de acesso (demo)

| Perfil        | E-mail                       | Senha     |
|---------------|------------------------------|-----------|
| Usuário demo  | usuarioteste@Solidariza+.com     | teste123  |
| Administrador | admin@Solidariza+.com            | admin123  |

O usuário admin acessa a seção **Administrador** no perfil, onde pode listar, criar e excluir usuários do banco local.

---

## Estrutura de arquivos

```
Solidariza+/
├── App.js                          # Ponto de entrada
├── assets/
│   └── icon.svg                    # Ícone do app (converter para PNG 1024×1024)
└── src/
    ├── navigation/
    │   └── AppNavigator.js         # Todas as rotas (Stack Navigator)
    ├── screens/                    # Uma tela por arquivo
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
    │   └── CardCatalogo.js         # Card reutilizável do catálogo
    ├── data/
    │   └── mockData.js             # Dados estáticos (substituir por API)
    ├── services/
    │   └── db.js                   # CRUD local via AsyncStorage
    └── theme/
        └── index.js                # Cores, raios e sombras centralizados
```

---

## Telas e responsabilidades

### `LoginScreen` — rota `Login`
Autenticação local. Chama `findByEmail()` + compara senha. Em produção: `POST /auth/login`.  
Após login chama `setSession(user)` e navega para `Catalogo` via `navigation.replace`.

### `CadastroScreen` — rota `Cadastro`
Cadastro de novos usuários. Chama `createUser(data)`.  
Tipo de conta selecionado primeiro (Doador / Receptor / ONG) — campo CPF/CNPJ adapta conforme o tipo.  
Em produção: `POST /auth/cadastro`.

### `CatalogoScreen` — rota `Catalogo`
Catálogo com 3 abas (Doadores / Receptores / ONGs). Busca em tempo real com `useMemo`.  
Dados vêm de `mockData.js`. Em produção: `GET /api/doadores`, `/api/receptores`, `/api/ongs`.

### `DetalheScreen` — rotas `DoadorDetalhe`, `ReceptorDetalhe`, `ONGDetalhe`
Tela de detalhe reutilizável. Recebe `{ item, tipo }` via `route.params`.  
Cor do cabeçalho e CTA variam conforme o tipo.

### `PerfilScreen` — rota `Perfil`
Perfil do usuário logado (carregado via `getSession()`). Recarrega com `useFocusEffect`.  
Seção **ADMINISTRADOR** visível apenas se `usuario.isAdmin === true`.

### `EditarPerfilScreen` — rota `EditarPerfil`
CRUD de dados do perfil: nome, e-mail, telefone, cidade. Troca de senha com verificação da senha atual.  
Exclusão de conta com confirmação. Salva via `updateUser()` + `setSession()`.

### `PontosColetaScreen` — rota `PontosColeta`
Lista de pontos de coleta com mapa estático (OpenStreetMap via Wikimedia).  
Toque no card abre detalhe com botão para Google Maps.

### `AdminUsuariosScreen` — rota `AdminUsuarios`
Lista todos os usuários do banco local (`listUsers()`). Permite excluir individualmente ou limpar tudo.  
Botão **+** no header navega para `AdminCriarUsuario`.

### `AdminCriarUsuarioScreen` — rota `AdminCriarUsuario`
Formulário admin para criar usuário diretamente no banco local. Chama `createUser()`.

### `TermosScreen` — rota `Termos`
Termos de uso estáticos. Acessível no cadastro e no menu do perfil.

---

## Banco de dados local (`src/services/db.js`)

Usa `@react-native-async-storage/async-storage` para persistência no dispositivo.  
Os dados **não são perdidos** ao reiniciar o Metro — só somem se o cache do app/navegador for limpo.

| Função          | Descrição                                          |
|-----------------|----------------------------------------------------|
| `createUser`    | Cria usuário (lança erro se e-mail duplicado)       |
| `findByEmail`   | Busca usuário por e-mail (usado no login)           |
| `updateUser`    | Atualiza campos do usuário por ID                  |
| `deleteUser`    | Remove usuário por ID                              |
| `setSession`    | Salva usuário logado no AsyncStorage               |
| `getSession`    | Retorna usuário da sessão atual (ou null)          |
| `clearSession`  | Encerra sessão (logout)                            |
| `listUsers`     | Lista todos os usuários (uso admin)                |
| `clearDatabase` | Apaga tudo — usuários + sessão                     |

**Chaves AsyncStorage:** `@Solidariza+:users` e `@Solidariza+:session`

---

## Integração com backend real

Substitua as chamadas ao `db.js` pelas chamadas HTTP abaixo. O front está preparado — basta trocar as funções.

### Auth

```
POST   /auth/login           { email, senha }           → { token, user }
POST   /auth/cadastro        { nome, email, cpf/cnpj,
                               telefone, senha,
                               tipoConta, cidade }       → { id }
```

### Usuários

```
GET    /api/usuarios         (admin only)               → User[]
POST   /api/usuarios         { ...dados }               → User
PUT    /api/usuarios/:id     { ...campos }              → User
DELETE /api/usuarios/:id                                → 204
```

### Catálogo

```
GET    /api/doadores         ?busca=&cidade=            → Doador[]
GET    /api/receptores       ?busca=&cidade=            → Receptor[]
GET    /api/ongs             ?busca=                    → ONG[]
```

### Pontos de coleta

```
GET    /api/pontos-coleta    ?lat=&lng=&raio=           → PontoColeta[]
```

### Estrutura esperada de `User`

```json
{
  "id": "string",
  "nome": "string",
  "email": "string",
  "tipoConta": "doador | receptor | ong",
  "cpf": "string",
  "cnpj": "string",
  "telefone": "string",
  "cidade": "string",
  "membroDesde": "string (ano)",
  "totalDoacoes": 0,
  "isAdmin": false
}
```

---

## Ícone do app

O arquivo `assets/icon.svg` contém o ícone oficial do Solidariza+ (fundo verde + garfo e coração brancos).  
Para gerar o `icon.png` usado pelo Expo, converta o SVG para PNG **1024×1024 px** usando:

- [svgtopng.com](https://svgtopng.com) — online, gratuito
- Inkscape: `inkscape icon.svg --export-png=icon.png --export-width=1024`
- ImageMagick: `magick icon.svg -resize 1024x1024 icon.png`

Substitua os arquivos em `assets/`: `icon.png`, `adaptive-icon.png` e `splash-icon.png`.

---

*Projeto acadêmico — Desenvolvimento Mobile Android 2025*
