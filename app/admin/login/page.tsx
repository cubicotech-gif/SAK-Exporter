"use client";
import { useActionState } from "react";
import { login } from "@/app/actions/admin";

export default function Login() {
  const [state, action, pending] = useActionState(login, {} as { error?: string });
  return (
    <div className="login">
      <form action={action} className="form">
        <h1 style={{ fontSize: "2rem" }}>Admin sign in</h1>
        <p className="muted small">SAK Exporters back office</p>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoFocus required autoComplete="current-password" />
        {state.error && <p className="err">{state.error}</p>}
        <button className="btn block" style={{ marginTop: 14 }} disabled={pending}>{pending ? "Checking…" : "Sign in"}</button>
      </form>
    </div>
  );
}
