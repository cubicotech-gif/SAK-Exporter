"use client";
import { useActionState } from "react";
import { login } from "@/app/actions/admin";
import { Mark } from "@/components/Logo";

export default function Login() {
  const [state, action, pending] = useActionState(login, {} as { error?: string });
  return (
    <div className="login dark graticule">
      <form action={action} className="form" style={{ color: "var(--text)" }}>
        <Mark size={44} />
        <h1 style={{ fontSize: "1.9rem", margin: "18px 0 4px" }}>Back office</h1>
        <p className="muted small">SAK Exporters · admin sign in</p>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoFocus required autoComplete="current-password" />
        {state.error && <p className="err" role="alert">{state.error}</p>}
        <button className="btn full" disabled={pending}>{pending ? "Checking…" : "Sign in"}</button>
      </form>
    </div>
  );
}
