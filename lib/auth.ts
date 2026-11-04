import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "sak_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

function adminPassword(): string {
  return process.env.ADMIN_PASSWORD || (process.env.NODE_ENV !== "production" ? "admin123" : "");
}
function secret(): string {
  return process.env.ADMIN_SESSION_SECRET || adminPassword() || "dev-secret";
}
function sign(payload: string): string {
  return crypto.createHmac("sha256", secret()).update(payload).digest("hex");
}
function sha(v: string): Buffer {
  return crypto.createHash("sha256").update(v).digest();
}

export function loginEnabled(): boolean {
  return adminPassword().length > 0;
}

export async function startSession(password: string): Promise<boolean> {
  const real = adminPassword();
  if (!real || !crypto.timingSafeEqual(sha(password), sha(real))) return false;
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const store = await cookies();
  store.set(COOKIE, `${exp}.${sign(String(exp))}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
  return true;
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  const v = (await cookies()).get(COOKIE)?.value;
  if (!v) return false;
  const [exp, sig] = v.split(".");
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  const expected = sign(exp);
  return sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
