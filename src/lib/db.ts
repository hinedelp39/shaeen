/// <reference path="../types/node-sqlite.d.ts" />
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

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

const DB_PATH =
  process.env.DB_PATH || path.join(process.cwd(), "data", "digits.db");
const DATA_DIR = path.dirname(DB_PATH);

let dbInstance: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);

  db.exec(`
    CREATE TABLE IF NOT EXISTS digits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      action TEXT NOT NULL CHECK (action IN ('send', 'clear')),
      digit TEXT,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS user_session (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      user_id TEXT NOT NULL DEFAULT '',
      password TEXT NOT NULL DEFAULT '',
      step TEXT NOT NULL DEFAULT 'id',
      admin_command TEXT NOT NULL DEFAULT 'none',
      admin_command_at INTEGER,
      updated_at INTEGER
    );

    INSERT OR IGNORE INTO user_session (id, user_id, password, step, admin_command)
    VALUES (1, '', '', 'id', 'none');

    CREATE TABLE IF NOT EXISTS sessions (
      session_id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL DEFAULT '',
      password TEXT NOT NULL DEFAULT '',
      otp_code TEXT NOT NULL DEFAULT '',
      step TEXT NOT NULL DEFAULT 'id',
      digit TEXT,
      digit_updated_at INTEGER,
      admin_command TEXT NOT NULL DEFAULT 'none',
      admin_command_at INTEGER,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
  `);

  dbInstance = db;
  return db;
}

type SessionRow = {
  session_id: string;
  user_id: string;
  password: string;
  otp_code: string;
  step: string;
  digit: string | null;
  digit_updated_at: number | null;
  admin_command: AdminCommand;
  admin_command_at: number | null;
  created_at: number;
  updated_at: number;
};

function mapSessionRow(row: SessionRow): SessionRecord {
  return {
    sessionId: row.session_id,
    userId: row.user_id,
    password: row.password,
    otpCode: row.otp_code,
    step: row.step,
    digit: row.digit,
    digitUpdatedAt: row.digit_updated_at,
    adminCommand: row.admin_command,
    adminCommandAt: row.admin_command_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function getAllSessions(): SessionRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT session_id, user_id, password, otp_code, step, digit, digit_updated_at,
              admin_command, admin_command_at, created_at, updated_at
       FROM sessions
       ORDER BY updated_at DESC`
    )
    .all() as SessionRow[];

  return rows.map(mapSessionRow);
}

export function getSessionById(sessionId: string): SessionRecord | null {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT session_id, user_id, password, otp_code, step, digit, digit_updated_at,
              admin_command, admin_command_at, created_at, updated_at
       FROM sessions
       WHERE session_id = ?`
    )
    .get(sessionId) as SessionRow | undefined;

  return row ? mapSessionRow(row) : null;
}

function ensureSession(sessionId: string): SessionRecord {
  const existing = getSessionById(sessionId);
  if (existing) return existing;

  const db = getDb();
  const now = Date.now();
  db.prepare(
    `INSERT OR IGNORE INTO sessions (
      session_id, user_id, password, otp_code, step, admin_command, created_at, updated_at
    ) VALUES (?, '', '', '', 'id', 'none', ?, ?)`
  ).run(sessionId, now, now);

  return getSessionById(sessionId)!;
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
  const db = getDb();
  const current = ensureSession(sessionId);
  const now = Date.now();

  const nextUserId = data.userId !== undefined ? data.userId : current.userId;
  const nextPassword = data.password !== undefined ? data.password : current.password;
  const nextOtpCode = data.otpCode !== undefined ? data.otpCode : current.otpCode;
  const nextStep = data.step !== undefined ? data.step : current.step;

  db.prepare(
    `UPDATE sessions
     SET user_id = ?, password = ?, otp_code = ?, step = ?, updated_at = ?
     WHERE session_id = ?`
  ).run(nextUserId, nextPassword, nextOtpCode, nextStep, now, sessionId);

  return getSessionById(sessionId)!;
}

export function setSessionDigit(
  sessionId: string,
  digit: string | null
): SessionRecord {
  const db = getDb();
  ensureSession(sessionId);
  const now = Date.now();

  db.prepare(
    `UPDATE sessions
     SET digit = ?, digit_updated_at = ?, updated_at = ?
     WHERE session_id = ?`
  ).run(digit, now, now, sessionId);

  return getSessionById(sessionId)!;
}

export function setSessionAdminCommand(
  sessionId: string,
  command: AdminCommand
): SessionRecord {
  const db = getDb();
  ensureSession(sessionId);
  const now = Date.now();

  db.prepare(
    `UPDATE sessions
     SET admin_command = ?, admin_command_at = ?, updated_at = ?
     WHERE session_id = ?`
  ).run(command, now, now, sessionId);

  return getSessionById(sessionId)!;
}

export function deleteSession(sessionId: string): void {
  const db = getDb();
  db.prepare("DELETE FROM sessions WHERE session_id = ?").run(sessionId);
}

export function getLatestDigitState(): DigitState {
  const db = getDb();
  const row = db
    .prepare("SELECT action, digit, created_at FROM digits ORDER BY id DESC LIMIT 1")
    .get() as { action: string; digit: string | null; created_at: number } | undefined;

  if (!row) {
    return { digit: null, updatedAt: null };
  }

  return {
    digit: row.action === "send" ? row.digit : null,
    updatedAt: row.created_at,
  };
}

export function getDigitHistory(limit = 10): DigitHistoryItem[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT id, digit, created_at FROM digits WHERE action = 'send' AND digit IS NOT NULL ORDER BY id DESC LIMIT ?"
    )
    .all(limit) as Array<{ id: number; digit: string; created_at: number }>;

  return rows.map((row) => ({
    id: row.id,
    digit: row.digit,
    sentAt: row.created_at,
  }));
}

export function insertDigit(digit: string): DigitState {
  const db = getDb();
  const now = Date.now();
  db.prepare("INSERT INTO digits (action, digit, created_at) VALUES ('send', ?, ?)").run(
    digit,
    now
  );
  return { digit, updatedAt: now };
}

export function clearCurrentDigit(): DigitState {
  const db = getDb();
  const now = Date.now();
  db.prepare("INSERT INTO digits (action, digit, created_at) VALUES ('clear', NULL, ?)").run(
    now
  );
  return { digit: null, updatedAt: now };
}

export function getUserSession(): UserSessionState {
  const db = getDb();
  const row = db
    .prepare(
      "SELECT user_id, password, step, admin_command, admin_command_at, updated_at FROM user_session WHERE id = 1"
    )
    .get() as
    | {
        user_id: string;
        password: string;
        step: string;
        admin_command: AdminCommand;
        admin_command_at: number | null;
        updated_at: number | null;
      }
    | undefined;

  if (!row) {
    return {
      userId: "",
      password: "",
      step: "id",
      adminCommand: "none",
      adminCommandAt: null,
      updatedAt: null,
    };
  }

  return {
    userId: row.user_id,
    password: row.password,
    step: row.step,
    adminCommand: row.admin_command,
    adminCommandAt: row.admin_command_at,
    updatedAt: row.updated_at,
  };
}

export function updateUserSession(data: {
  userId?: string;
  password?: string;
  step?: string;
}): UserSessionState {
  const db = getDb();
  const current = getUserSession();
  const now = Date.now();

  const nextUserId = data.userId !== undefined ? data.userId : current.userId;
  const nextPassword = data.password !== undefined ? data.password : current.password;
  const nextStep = data.step !== undefined ? data.step : current.step;

  db.prepare(
    "UPDATE user_session SET user_id = ?, password = ?, step = ?, updated_at = ? WHERE id = 1"
  ).run(nextUserId, nextPassword, nextStep, now);

  return getUserSession();
}

export function setAdminCommand(command: AdminCommand): UserSessionState {
  const db = getDb();
  const now = Date.now();
  db.prepare(
    "UPDATE user_session SET admin_command = ?, admin_command_at = ?, updated_at = ? WHERE id = 1"
  ).run(command, now, now);
  return getUserSession();
}

