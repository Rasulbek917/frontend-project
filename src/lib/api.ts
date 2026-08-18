const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

function getToken() {
  return localStorage.getItem("707_token");
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },  
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `So'rov xato bilan tugadi (${res.status})`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

/** Mini App ochilganda bir marta chaqiriladi: Telegram initData → backend JWT */
export async function authenticateWithTelegram(): Promise<void> {
  const tg = (window as any).Telegram?.WebApp;
  const initData: string = tg?.initData ?? "";

  console.log("Telegram WebApp:", tg);
  console.log("Telegram initData length:", initData.length);

  if (!initData) {
    throw new Error("Telegram initData topilmadi. Mini App Telegram ichidan ochilishi kerak.");
  }

  try {
    const response = await api<{ token: string }>("/auth/telegram", {
      method: "POST",
      body: JSON.stringify({ initData }),
    });

    console.log("Telegram authentication OK");

    localStorage.setItem("707_token", response.token);
  } catch (error) {
    console.error("Telegram authentication failed:", error);
    throw error;
  }
}