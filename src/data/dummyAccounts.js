export const DUMMY_ACCOUNTS = [
  {
    id: 'dummy-satria',
    name: 'Satria',
    username: 'satria',
    email: 'satria@habitly.id',
    password: 'satria123',
    goalLabel: 'Hidrasi & Bergerak',
  },
  {
    id: 'dummy-raka',
    name: 'Raka',
    username: 'raka',
    email: 'raka@habitly.id',
    password: 'raka123',
    goalLabel: 'Lebih Aktif',
  },
  {
    id: 'dummy-nadia',
    name: 'Nadia',
    username: 'nadia',
    email: 'nadia@habitly.id',
    password: 'nadia123',
    goalLabel: 'Tidur Berkualitas',
  },
];

const SIGNUP_KEY = 'habitly_signup_accounts';
const SESSION_KEY = 'habitly_session';

export function getAccounts() {
  let signupAccounts;
  try {
    const raw = localStorage.getItem(SIGNUP_KEY);
    signupAccounts = raw ? JSON.parse(raw) : [];
  } catch {
    signupAccounts = [];
  }
  return [...DUMMY_ACCOUNTS, ...signupAccounts];
}

export function findAccountByIdentifier(identifier) {
  const needle = String(identifier || '').trim().toLowerCase();
  if (!needle) return null;
  return getAccounts().find(
    (a) =>
      a.username.toLowerCase() === needle ||
      a.email.toLowerCase() === needle
  );
}

export function createAccount({ name, email, username, password }) {
  const account = {
    id: `u_${Date.now()}`,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    username: username.trim().toLowerCase(),
    password,
    goalLabel: null,
  };
  try {
    const raw = localStorage.getItem(SIGNUP_KEY);
    const signupAccounts = raw ? JSON.parse(raw) : [];
    signupAccounts.push(account);
    localStorage.setItem(SIGNUP_KEY, JSON.stringify(signupAccounts));
  } catch {
    // ignore
  }
  return account;
}

// ---- Lightweight session (static demo auth) ----
export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

export function setSession(account) {
  try {
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ id: account.id, name: account.name, username: account.username })
    );
  } catch {
    // ignore
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}