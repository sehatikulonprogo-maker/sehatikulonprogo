import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import type { AuthContext, SessionUser } from "./types";

export const SESSION_COOKIE_NAME = "sehati_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 jam

interface SessionPayload {
  user: SessionUser;
  exp: number;
}

function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 16) {
    return secret;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "AUTH_SECRET wajib diset di environment production (minimal 16 karakter)."
    );
  }

  return "dev-only-sehati-kulon-progo-secret-change-me";
}

function sign(data: string): string {
  return createHmac("sha256", getAuthSecret())
    .update(data)
    .digest("base64url");
}

function encodeSessionToken(payload: SessionPayload): string {
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = sign(encodedPayload);
  return `${encodedPayload}.${signature}`;
}

function decodeSessionToken(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encodedPayload, receivedSignature] = parts;
  if (!encodedPayload || !receivedSignature) return null;

  const expectedSignature = sign(encodedPayload);
  const receivedBuf = Buffer.from(receivedSignature);
  const expectedBuf = Buffer.from(expectedSignature);

  if (
    receivedBuf.length !== expectedBuf.length ||
    !timingSafeEqual(receivedBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as SessionPayload;

    if (!parsed?.user?.id || !parsed?.user?.role || typeof parsed.exp !== "number") {
      return null;
    }

    if (Date.now() >= parsed.exp) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

/**
 * Menyimpan sesi login ke HTTP-only cookie yang ditandatangani.
 */
export async function createSession(user: SessionUser): Promise<void> {
  const payload: SessionPayload = {
    user,
    exp: Date.now() + SESSION_TTL_SECONDS * 1000,
  };
  const token = encodeSessionToken(payload);
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

/**
 * Menghapus cookie sesi (logout).
 */
export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

/**
 * Membaca sesi aktif dari cookie di server. Mengembalikan null jika belum login / tidak valid.
 */
export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = decodeSessionToken(token);
  return payload?.user ?? null;
}

/**
 * Mengembalikan konteks autentikasi lengkap.
 * Pengunjung tanpa login otomatis memiliki role "UMUM" (FR-15).
 */
export async function getAuthContext(): Promise<AuthContext> {
  const user = await getSession();
  if (!user) {
    return {
      isAuthenticated: false,
      role: "UMUM",
      user: null,
    };
  }

  return {
    isAuthenticated: true,
    role: user.role,
    user,
  };
}
