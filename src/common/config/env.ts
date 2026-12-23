import { isUrl } from "@/common/lib/validation";

function readUrl(name: string, value: string | undefined, fallback: string): string {
  const resolved = value || fallback;
  if (!isUrl(resolved)) throw new Error(`Invalid environment variable ${name}: "${resolved}"`);
  return resolved;
}

// NEXT_PUBLIC_* must be referenced literally so Next.js can inline them at build time.
export const env = {
  NEXT_PUBLIC_APP_URL: readUrl(
    "NEXT_PUBLIC_APP_URL",
    process.env.NEXT_PUBLIC_APP_URL,
    "http://localhost:3000",
  ),
  NEXT_PUBLIC_API_URL: readUrl(
    "NEXT_PUBLIC_API_URL",
    process.env.NEXT_PUBLIC_API_URL,
    "http://localhost:4000",
  ),
} as const;
