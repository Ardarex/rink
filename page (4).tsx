"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [message,setMessage] = useState("");
  const [busy,setBusy] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({email,password});
      if (error) throw error;
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Prihlásenie sa nepodarilo.");
    } finally { setBusy(false); }
  }

  return <>
    <header className="nav"><Link className="brand" href="/">REMESLO<b>.</b></Link><Link className="btn secondary" href="/registracia">Vytvoriť účet</Link></header>
    <main className="wrap"><form className="form" onSubmit={submit}>
      <div className="eyebrow">Vitajte späť</div><h1>Prihlásenie.</h1><p>Prihláste sa do svojho účtu REMESLO.</p>
      <div className="field"><label>E-mail</label><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></div>
      <div className="field"><label>Heslo</label><input required type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/></div>
      {message && <p className="error">{message}</p>}
      <button className="btn" disabled={busy}>{busy?"Prihlasujem…":"Prihlásiť sa"}</button>
      <div className="hint"><Link href="/zabudnute-heslo" style={{color:"var(--blue)"}}>Zabudli ste heslo?</Link></div>
      <div className="hint">Nemáte účet? <Link href="/registracia" style={{color:"var(--blue)"}}>Zaregistrujte sa</Link></div>
    </form></main>
  </>;
}
