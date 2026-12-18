import { load } from "@tauri-apps/plugin-store";

const STORE_FILE = "nora-settings.json";
const KEY = "bloxd-accounts-v1";
const ACCOUNT_ID_PATTERN = /^[a-z0-9-]{1,64}$/;

export interface BloxdAccount {
  id: string;
  name: string;
  createdAt: string;
  lastUsedAt: string;
}

export interface BloxdAccountData {
  accounts: BloxdAccount[];
  activeAccountId: string;
}

function makeId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "");
  }
  return `account-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createBloxdAccount(name: string): BloxdAccount {
  const now = new Date().toISOString();
  return {
    id: makeId(),
    name: name.trim().slice(0, 32),
    createdAt: now,
    lastUsedAt: now
  };
}

export async function readBloxdAccounts(): Promise<BloxdAccountData> {
  const store = await load(STORE_FILE, { autoSave: 500 });
  const saved = await store.get<Partial<BloxdAccountData>>(KEY);
  const accounts = Array.isArray(saved?.accounts)
    ? saved.accounts.filter((item): item is BloxdAccount =>
        Boolean(item) &&
        typeof item.id === "string" &&
        ACCOUNT_ID_PATTERN.test(item.id) &&
        typeof item.name === "string" &&
        item.name.trim().length > 0 &&
        typeof item.createdAt === "string" &&
        typeof item.lastUsedAt === "string"
      ).map(item => ({
        id: item.id,
        name: item.name.trim().slice(0, 32),
        createdAt: item.createdAt,
        lastUsedAt: item.lastUsedAt
      }))
    : [];

  if (accounts.length === 0) {
    // Keep the original NORA session's default WebView data directory intact.
    const legacy: BloxdAccount = {
      id: "default",
      name: "Default account",
      createdAt: new Date().toISOString(),
      lastUsedAt: new Date().toISOString()
    };
    const data = { accounts: [legacy], activeAccountId: legacy.id };
    await writeBloxdAccounts(data);
    return data;
  }

  const activeAccountId = accounts.some(item => item.id === saved?.activeAccountId)
    ? saved!.activeAccountId!
    : accounts[0].id;
  return { accounts, activeAccountId };
}

export async function writeBloxdAccounts(data: BloxdAccountData): Promise<void> {
  const store = await load(STORE_FILE, { autoSave: 500 });
  await store.set(KEY, data);
  await store.save();
}
