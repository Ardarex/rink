"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email,setEmail] = useState("");
  const [message,setMessage] = useState("");
  const [busy,setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/obnova-hesla`
      });
      if (error) throw error;
      setMessage("Ak účet s touto adresou existuje, poslali sme odkaz na obnovu hesla.");
    } catch (err) { setMessage(err instanceof Error ? err.message : "Odoslanie sa nepodarilo."); }
    finally { setBusy(false); }
  }
  return <><header className="nav"><Link className="brand" href="/">REMESLO<b>.</b></Link><Link className="btn secondary" href="/prihlasenie">Späť na prihlásenie</Link></header>
    <main className="wrap"><form className="form" onSubmit={submit}><div className="eyebrow">Obnova prístupu</div><h1>Zabudnuté heslo.</h1><p>Zadajte e-mail, ktorým ste sa registrovali.</p><div className="field"><label>E-mail</label><input required type="email" value={email} onChange={e=>setEmail(e.target.value)}/></div>{message&&<p className="success">{message}</p>}<button className="btn" disabled={busy}>{busy?"Odosielam…":"Poslať odkaz"}</button></form></main></>;
}
