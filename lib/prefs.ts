import { cookies } from "next/headers";
import { CURRENCIES } from "./currency";

/** Visitor preferences kept in cookies: display currency and ship-to destination ("Country|Port"). */
export async function prefs(): Promise<{ cur: string; country?: string; port?: string }> {
  const c = await cookies();
  const cur = c.get("cur")?.value ?? "USD";
  const [country, port] = decodeURIComponent(c.get("dest")?.value ?? "").split("|");
  return { cur: CURRENCIES[cur] ? cur : "USD", country: country || undefined, port: port || undefined };
}
