import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/prihlasenie");

  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id",user.id);
  const roleSet = new Set((roles ?? []).map(r=>r.role));
  const { data: profile } = await supabase.from("profiles").select("full_name,email").eq("id",user.id).maybeSingle();

  return <>
    <header className="nav"><Link className="brand" href="/">REMESLO<b>.</b></Link><form action="/auth/signout" method="post"><button className="btn secondary">Odhlásiť sa</button></form></header>
    <main className="wrap dashboard">
      <div className="eyebrow">Osobná zóna</div><div className="dash-head"><div><h1>Dobrý deň{profile?.full_name ? `, ${profile.full_name}` : ""}.</h1><p className="lead">Vitajte vo svojom účte REMESLO.</p></div></div>
      <div className="notice">Toto je prvá verzia používateľskej zóny. Profily, podujatia, prihlášky a členstvá budeme pripájať v ďalších krokoch.</div>
      <div className="stats"><div className="stat"><strong>0</strong><span>Moje prihlášky</span></div><div className="stat"><strong>0</strong><span>Upozornenia</span></div><div className="stat"><strong>FREE</strong><span>Aktuálny balík – zatiaľ</span></div></div>
      <div className="grid">
        {roleSet.has("artisan")&&<article className="card"><div className="eyebrow">Remeselník</div><h2>Môj profil</h2><p>Ďalším krokom bude úprava značky, kategórií remesla, regiónu a galérie výrobkov.</p></article>}
        {roleSet.has("organizer")&&<article className="card"><div className="eyebrow">Organizátor</div><h2>Moje podujatia</h2><p>Ďalším krokom bude vytváranie podujatí, nastavenie kapacity a správa prihlášok.</p></article>}
        {!roleSet.has("artisan")&&!roleSet.has("organizer")&&<article className="card"><h2>Dokončenie účtu</h2><p>V účte zatiaľ nie je priradená používateľská rola. Kontaktujte administrátora.</p></article>}
      </div>
    </main>
  </>;
}
