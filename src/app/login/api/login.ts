import { env } from "@/common/config/env";
import type { LoginInput } from "../schemas/login-schema";
import type { LoginResponse } from "../types";

export async function login(input: LoginInput): Promise<LoginResponse> {
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new Error(body?.message ?? `Login failed (${res.status})`);
  }

  return res.json() as Promise<LoginResponse>;
}
