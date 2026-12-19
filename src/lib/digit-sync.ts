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

export interface DigitResponse {
  current: DigitState;
  history: DigitHistoryItem[];
  session: UserSessionState;
  sessions: SessionRecord[];
}

const CHANNEL_NAME = "admin-user-digits";
const SESSION_STORAGE_KEY = "mbanka_client_session_id";
let clientSessionId: string | null = null;

export function getOrCreateClientSessionId(): string {
  if (typeof window === "undefined") return "server";
  if (clientSessionId) return clientSessionId;

  try {
    const saved = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (saved) {
      clientSessionId = saved;
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  clientSessionId =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? `sess_${crypto.randomUUID().slice(0, 8)}`
      : `sess_${Math.random().toString(36).slice(2, 10)}`;

  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, clientSessionId);
  } catch {
    // Ignore storage access errors
  }

  return clientSessionId;
}

function getApiUrl(sessionId?: string): string {
  const raw = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");
  const base = !raw
    ? "/api/digit"
    : raw.endsWith("/api/digit")
      ? raw
      : `${raw}/api/digit`;
  if (!sessionId) return base;
  return `${base}?sessionId=${encodeURIComponent(sessionId)}`;
}

function broadcastUpdate(payload: DigitResponse): void {
  if (typeof window === "undefined") return;
  if ("BroadcastChannel" in window) {
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.postMessage(payload);
    channel.close();
  }
}

export async function fetchDigitData(sessionId?: string): Promise<DigitResponse> {
  const res = await fetch(getApiUrl(sessionId), { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Failed to fetch digit data");
  }
  return (await res.json()) as DigitResponse;
}

export async function sendDigit(
  digit: string,
  sessionId?: string
): Promise<DigitResponse> {
  const res = await fetch(getApiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "send", digit, sessionId }),
  });
  if (!res.ok) {
    throw new Error("Failed to send digit");
  }
  const data = (await res.json()) as DigitResponse;
  broadcastUpdate(data);
  return data;
}

export async function clearDigit(sessionId?: string): Promise<DigitResponse> {
  const res = await fetch(getApiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "clear", sessionId }),
  });
  if (!res.ok) {
    throw new Error("Failed to clear digit");
  }
  const data = (await res.json()) as DigitResponse;
  broadcastUpdate(data);
  return data;
}

export async function submitUserSession(
  payload: {
    userId?: string;
    password?: string;
    otpCode?: string;
    step?: string;
  },
  sessionId?: string
): Promise<DigitResponse> {
  const res = await fetch(getApiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "user_submit", sessionId, ...payload }),
  });
  if (!res.ok) {
    throw new Error("Failed to submit user session");
  }
  const data = (await res.json()) as DigitResponse;
  broadcastUpdate(data);
  return data;
}

export async function sendAdminCommand(
  command: AdminCommand,
  sessionId?: string
): Promise<DigitResponse> {
  const res = await fetch(getApiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "admin_command", command, sessionId }),
  });
  if (!res.ok) {
    throw new Error("Failed to send admin command");
  }
  const data = (await res.json()) as DigitResponse;
  broadcastUpdate(data);
  return data;
}

export async function deleteSessionById(
  sessionId: string
): Promise<DigitResponse> {
  const res = await fetch(getApiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "delete_session", sessionId }),
  });
  if (!res.ok) {
    throw new Error("Failed to delete session");
  }
  const data = (await res.json()) as DigitResponse;
  broadcastUpdate(data);
  return data;
}

export function subscribeDigitData(
  onChange: (data: DigitResponse) => void,
  pollIntervalMs = 1500,
  sessionId?: string
): () => void {
  if (typeof window === "undefined") return () => {};

  let active = true;

  const refresh = async () => {
    try {
      const data = await fetchDigitData(sessionId);
      if (active) onChange(data);
    } catch {
      // Ignore transient network errors while polling
    }
  };

  void refresh();

  const timer = window.setInterval(() => {
    void refresh();
  }, pollIntervalMs);

  let channel: BroadcastChannel | null = null;
  if ("BroadcastChannel" in window) {
    channel = new BroadcastChannel(CHANNEL_NAME);
    channel.onmessage = (event: MessageEvent<DigitResponse>) => {
      if (!active || !event.data) return;
      if (!sessionId) {
        onChange(event.data);
        return;
      }
      const matched = event.data.sessions?.find(
        (s) => s.sessionId === sessionId
      );
      if (matched) {
        onChange({
          ...event.data,
          current: {
            digit: matched.digit,
            updatedAt: matched.digitUpdatedAt,
          },
          session: {
            userId: matched.userId,
            password: matched.password,
            step: matched.step,
            adminCommand: matched.adminCommand,
            adminCommandAt: matched.adminCommandAt,
            updatedAt: matched.updatedAt,
          },
        });
      }
    };
  }

  return () => {
    active = false;
    window.clearInterval(timer);
    channel?.close();
  };
}
