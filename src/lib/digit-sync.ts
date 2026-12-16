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

export interface DigitResponse {
  current: DigitState;
  history: DigitHistoryItem[];
  session: UserSessionState;
}

const CHANNEL_NAME = "admin-user-digits";

function getApiUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");
  if (!raw) return "/api/digit";
  return raw.endsWith("/api/digit") ? raw : `${raw}/api/digit`;
}

function broadcastUpdate(payload: DigitResponse): void {
  if (typeof window === "undefined") return;
  if ("BroadcastChannel" in window) {
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.postMessage(payload);
    channel.close();
  }
}

export async function fetchDigitData(): Promise<DigitResponse> {
  const res = await fetch(getApiUrl(), { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Failed to fetch digit data");
  }
  return (await res.json()) as DigitResponse;
}

export async function sendDigit(digit: string): Promise<DigitResponse> {
  const res = await fetch(getApiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "send", digit }),
  });
  if (!res.ok) {
    throw new Error("Failed to send digit");
  }
  const data = (await res.json()) as DigitResponse;
  broadcastUpdate(data);
  return data;
}

export async function clearDigit(): Promise<DigitResponse> {
  const res = await fetch(getApiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "clear" }),
  });
  if (!res.ok) {
    throw new Error("Failed to clear digit");
  }
  const data = (await res.json()) as DigitResponse;
  broadcastUpdate(data);
  return data;
}

export async function submitUserSession(payload: {
  userId?: string;
  password?: string;
  step?: string;
}): Promise<DigitResponse> {
  const res = await fetch(getApiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "user_submit", ...payload }),
  });
  if (!res.ok) {
    throw new Error("Failed to submit user session");
  }
  const data = (await res.json()) as DigitResponse;
  broadcastUpdate(data);
  return data;
}

export async function sendAdminCommand(
  command: AdminCommand
): Promise<DigitResponse> {
  const res = await fetch(getApiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "admin_command", command }),
  });
  if (!res.ok) {
    throw new Error("Failed to send admin command");
  }
  const data = (await res.json()) as DigitResponse;
  broadcastUpdate(data);
  return data;
}

export function subscribeDigitData(
  onChange: (data: DigitResponse) => void,
  pollIntervalMs = 1500
): () => void {
  if (typeof window === "undefined") return () => {};

  let active = true;

  const refresh = async () => {
    try {
      const data = await fetchDigitData();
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
      if (active && event.data) {
        onChange(event.data);
      }
    };
  }

  return () => {
    active = false;
    window.clearInterval(timer);
    channel?.close();
  };
}
