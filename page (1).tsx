"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const params = useSearchParams();
  const [role, setRole] = useState<"artisan"|"organizer">(
    params.get("rola") === "organizer" ? "organizer" : "artisan"
  );
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [message,setMessage] = useState("");
  const [busy,setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMessage(""); setBusy(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email, password,
        options: { data: { full_name: name, role } }
      });
      if (error) throw error;
      setMessage("Registrácia bola odoslaná. Ak je v Supabase zapnuté overenie e-mailu, skontrolujte svoju schránku a potvrďte adresu.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Registrácia sa nepodarila.");
    } finally { setBusy(false); }
  }

  return <>
    <header className="nav"><Link className="brand" href="/">REMESLO<b>.</b></Link><Link className="btn secondary" href="/prihlasenie">Už mám účet</Link></header>
    <main className="wrap">
      <form className="form" onSubmit={submit}>
        <div className="eyebrow">Vitajte v REMESLO</div><h1>Vytvorte si účet.</h1><p>Najskôr vyberte, ako chcete platformu používať. Svoju rolu a profil bude možné neskôr rozšíriť.</p>
        <div className="field"><label>Typ účtu</label><select value={role} onChange={e=>setRole(e.target.value as "artisan"|"organizer")}><option value="artisan">Som remeselník / tvorca</option><option value="organizer">Som organizátor podujatí</option></select></div>
        <div className="field"><label>Meno a priezvisko</label><input required value={name} onChange={e=>setName(e.target.value)} autoComplete="name" placeholder="Vaše meno"/></div>
        <div className="field"><label>E-mail</label><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" placeholder="vas@email.sk"/></div>
        <div className="field"><label>Heslo (minimálne 8 znakov)</label><input required minLength={8} type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="new-password" placeholder="Vytvorte si heslo"/></div>
        {message && <p className={message.startsWith("Registrácia")?"success":"error"}>{message}</p>}
        <button className="btn" disabled={busy}>{busy?"Vytváram účet…":"Vytvoriť účet"}</button>
        <div className="hint">Registráciou súhlasíte so spracovaním údajov podľa podmienok platformy. Pred verejným spustením doplníme právne dokumenty.</div>
        <div className="hint">Už máte účet? <Link href="/prihlasenie" style={{color:"var(--blue)"}}>Prihláste sa</Link></div>
      </form>
    </main>
  </>;
}
