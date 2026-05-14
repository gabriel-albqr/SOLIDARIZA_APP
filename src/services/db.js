import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = '@Solidariza+:users';
const SESSION_KEY = '@Solidariza+:session';

// Conta de administrador — acesso ao banco de dados
const ADMIN_USER = {
  id: 'admin',
  nome: 'Administrador',
  email: 'admin@Solidariza+.com',
  cpf: '000.000.000-00',
  telefone: '',
  tipoConta: 'doador',
  cidade: 'São Paulo, SP',
  senha: 'admin123',
  membroDesde: '2024',
  totalDoacoes: 0,
  isAdmin: true,
};

// Usuário de demonstração pré-cadastrado
const SEED_USER = {
  id: 'seed-1',
  nome: 'Usuário Teste',
  email: 'usuarioteste@Solidariza+.com',
  cpf: '000.000.000-00',
  telefone: '(11) 99999-0000',
  tipoConta: 'doador',
  cidade: 'São Paulo, SP',
  senha: 'teste123',
  membroDesde: '2026',
  totalDoacoes: 0,
  isAdmin: false,
};

async function getUsers() {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  let users;
  if (!raw) {
    users = [ADMIN_USER, SEED_USER];
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    return users;
  }
  users = JSON.parse(raw);
  // Garante que o admin sempre existe mesmo em bancos já existentes
  if (!users.find((u) => u.id === 'admin')) {
    users = [ADMIN_USER, ...users];
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  return users;
}

async function saveUsers(list) {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(list));
}

// ── CRUD ─────────────────────────────────────────────────────────────────────

export async function createUser(data) {
  const users = await getUsers();
  if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
    throw new Error('E-mail já cadastrado. Tente fazer login.');
  }
  const user = {
    ...data,
    id: `user-${Date.now()}`,
    totalDoacoes: 0,
    membroDesde: String(new Date().getFullYear()),
  };
  await saveUsers([...users, user]);
  return user;
}

export async function findByEmail(email) {
  const users = await getUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null;
}

export async function updateUser(id, updates) {
  const users = await getUsers();
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) throw new Error('Usuário não encontrado.');
  users[idx] = { ...users[idx], ...updates };
  await saveUsers(users);
  return users[idx];
}

export async function deleteUser(id) {
  const users = await getUsers();
  await saveUsers(users.filter((u) => u.id !== id));
}

// ── Sessão ────────────────────────────────────────────────────────────────────

export async function setSession(user) {
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export async function getSession() {
  const raw = await AsyncStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

export async function clearSession() {
  await AsyncStorage.removeItem(SESSION_KEY);
}

// Limpa tudo — útil para testes e desenvolvimento
export async function clearDatabase() {
  await AsyncStorage.multiRemove([USERS_KEY, SESSION_KEY]);
}

// Lista todos os usuários — útil para debug
export async function listUsers() {
  return getUsers();
}
