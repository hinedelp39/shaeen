import fs from "node:fs";
import path from "node:path";

export interface DigitState {
  digit: string | null;
  updatedAt: number | null;
}

export interface DigitHistoryItem {
  id: number;
  digit: string;
  sentAt: number;
}

export type AdminCommand =
  | "none"
  | "next"
  | "invalid_credentials"
  | "invalid_key"
  | "otp_error";

export interface UserSessionState {
  userId: string;
  password: string;
  step: string;
  adminCommand: AdminCommand;
  adminCommandAt: number | null;
  updatedAt: number | null;
}

export interface SessionRecord {
  sessionId: string;
  userId: string;
  password: string;
  otpCode: string;
  step: string;
  digit: string | null;
  digitUpdatedAt: number | null;
  adminCommand: AdminCommand;
  adminCommandAt: number | null;
  createdAt: number;
  updatedAt: number;
}

interface StoreData {
  digits: Array<{
    id: number;
    action: "send" | "clear";
    digit: string | null;
    createdAt: number;
  }>;
  userSession: UserSessionState;
  sessions: Record<string, SessionRecord>;
}

const DEFAULT_STORE_PATH = process.env.VERCEL
  ? path.join("/tmp", "sessions.json")
  : path.join(process.cwd(), "data", "sessions.json");

const DB_PATH = process.env.DB_PATH || DEFAULT_STORE_PATH;

function createEmptyStore(): StoreData {
  return {
    digits: [],
    userSession: {
      userId: "",
      password: "",
      step: "id",
      adminCommand: "none",
      adminCommandAt: null,
      updatedAt: null,
    },
    sessions: {},
  };
}

function readStore(): StoreData {
  try {
    if (!fs.existsSync(DB_PATH)) {
      return createEmptyStore();
    }
    const raw = fs.readFileSync(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      digits: Array.isArray(parsed.digits) ? parsed.digits : [],
      userSession: parsed.userSession ?? createEmptyStore().userSession,
      sessions: parsed.sessions && typeof parsed.sessions === "object" ? parsed.sessions : {},
    };
  } catch {
    return createEmptyStore();
  }
}

function writeStore(data: StoreData): void {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(data), "utf8");
}

export function getAllSessions(): SessionRecord[] {
  const store = readStore();
  return Object.values(store.sessions).sort((a, b) => b.updatedAt - a.updatedAt);
}

export function getSessionById(sessionId: string): SessionRecord | null {
  const store = readStore();
  return store.sessions[sessionId] ?? null;
}

function ensureSessionInStore(store: StoreData, sessionId: string): SessionRecord {
  const existing = store.sessions[sessionId];
  if (existing) return existing;

  const now = Date.now();
  const created: SessionRecord = {
    sessionId,
    userId: "",
    password: "",
    otpCode: "",
    step: "step1",
    digit: null,
    digitUpdatedAt: null,
    adminCommand: "none",
    adminCommandAt: null,
    createdAt: now,
    updatedAt: now,
  };
  store.sessions[sessionId] = created;
  return created;
}

export function upsertSessionData(
  sessionId: string,
  data: {
    userId?: string;
    password?: string;
    otpCode?: string;
    step?: string;
  }
): SessionRecord {
  const store = readStore();
  const current = ensureSessionInStore(store, sessionId);
  const now = Date.now();

  const updated: SessionRecord = {
    ...current,
    userId: data.userId !== undefined ? data.userId : current.userId,
    password: data.password !== undefined ? data.password : current.password,
    otpCode: data.otpCode !== undefined ? data.otpCode : current.otpCode,
    step: data.step !== undefined ? data.step : current.step,
    updatedAt: now,
  };

  store.sessions[sessionId] = updated;
  writeStore(store);
  return updated;
}

export function setSessionDigit(
  sessionId: string,
  digit: string | null
): SessionRecord {
  const store = readStore();
  const current = ensureSessionInStore(store, sessionId);
  const now = Date.now();

  const updated: SessionRecord = {
    ...current,
    digit,
    digitUpdatedAt: now,
    updatedAt: now,
  };

  store.sessions[sessionId] = updated;
  writeStore(store);
  return updated;
}

export function setSessionAdminCommand(
  sessionId: string,
  command: AdminCommand
): SessionRecord {
  const store = readStore();
  const current = ensureSessionInStore(store, sessionId);
  const now = Date.now();

  const updated: SessionRecord = {
    ...current,
    adminCommand: command,
    adminCommandAt: now,
    updatedAt: now,
  };

  store.sessions[sessionId] = updated;
  writeStore(store);
  return updated;
}

export function deleteSession(sessionId: string): void {
  const store = readStore();
  delete store.sessions[sessionId];
  writeStore(store);
}

export function getLatestDigitState(): DigitState {
  const store = readStore();
  const last = store.digits[store.digits.length - 1];
  if (!last) {
    return { digit: null, updatedAt: null };
  }
  return {
    digit: last.action === "send" ? last.digit : null,
    updatedAt: last.createdAt,
  };
}

export function getDigitHistory(limit = 10): DigitHistoryItem[] {
  const store = readStore();
  return store.digits
    .filter((d) => d.action === "send" && d.digit !== null)
    .slice(-limit)
    .reverse()
    .map((d) => ({
      id: d.id,
      digit: d.digit!,
      sentAt: d.createdAt,
    }));
}

export function insertDigit(digit: string): DigitState {
  const store = readStore();
  const now = Date.now();
  const nextId = (store.digits[store.digits.length - 1]?.id ?? 0) + 1;
  store.digits.push({ id: nextId, action: "send", digit, createdAt: now });
  writeStore(store);
  return { digit, updatedAt: now };
}

export function clearCurrentDigit(): DigitState {
  const store = readStore();
  const now = Date.now();
  const nextId = (store.digits[store.digits.length - 1]?.id ?? 0) + 1;
  store.digits.push({ id: nextId, action: "clear", digit: null, createdAt: now });
  writeStore(store);
  return { digit: null, updatedAt: now };
}

export function getUserSession(): UserSessionState {
  return readStore().userSession;
}

export function updateUserSession(data: {
  userId?: string;
  password?: string;
  step?: string;
}): UserSessionState {
  const store = readStore();
  const now = Date.now();
  store.userSession = {
    ...store.userSession,
    userId: data.userId !== undefined ? data.userId : store.userSession.userId,
    password:
      data.password !== undefined ? data.password : store.userSession.password,
    step: data.step !== undefined ? data.step : store.userSession.step,
    updatedAt: now,
  };
  writeStore(store);
  return store.userSession;
}

export function setAdminCommand(command: AdminCommand): UserSessionState {
  const store = readStore();
  const now = Date.now();
  store.userSession = {
    ...store.userSession,
    adminCommand: command,
    adminCommandAt: now,
    updatedAt: now,
  };
  writeStore(store);
  return store.userSession;
}
