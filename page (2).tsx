import Link from "next/link";

export default function Home() {
  return <>
    <header className="nav">
      <Link className="brand" href="/">REMESLO<b>.</b></Link>
      <nav className="navlinks"><a href="#pre-koho">Pre koho</a><a href="#ako">Ako to funguje</a><a href="#clenstvo">Členstvo</a></nav>
      <div style={{display:"flex",gap:10}}><Link className="btn secondary" href="/prihlasenie">Prihlásiť sa</Link><Link className="btn" href="/registracia">Vytvoriť účet</Link></div>
    </header>
    <main className="wrap">
      <section className="hero">
        <div className="eyebrow">Nový priestor pre poctivú tvorbu</div>
        <h1>Šikovné ruky.<br/><span>Veľké príležitosti.</span></h1>
        <p className="lead">REMESLO prepája remeselníkov, handmade tvorcov a organizátorov podujatí. Objavujte jarmoky, prihlasujte sa a rozvíjajte svoju značku na jednom mieste.</p>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:25}}><Link className="btn" href="/registracia">Pridať sa k REMESLO ↗</Link><Link className="btn secondary" href="/podujatia">Pozrieť podujatia</Link></div>
      </section>
      <section id="pre-koho" className="grid">
        <article className="card"><div className="eyebrow">Pre tvorcov</div><h2>Som remeselník</h2><p>Vytvorte si profil, predstavte svoje výrobky, objavujte nové podujatia a posielajte prihlášky organizátorom.</p><Link className="btn" href="/registracia?rola=artisan">Vytvoriť profil ↗</Link></article>
        <article className="card"><div className="eyebrow">Pre organizátorov</div><h2>Som organizátor</h2><p>Publikujte podujatia, nastavte kapacitu stánkov a spravujte prihlášky remeselníkov prehľadne na jednom mieste.</p><Link className="btn" href="/registracia?rola=organizer">Vytvoriť účet ↗</Link></article>
      </section>
      <section id="ako" className="card"><div className="eyebrow">Jednoducho a prehľadne</div><h2>Od profilu až po podujatie.</h2><p>Remeselník si vytvorí profil a vyberie si podujatie. Organizátor zverejní podmienky a rozhodne o prihláškach. Ďalšie funkcie, členstvá a nástroje budeme postupne zapínať podľa balíkov.</p></section>
      <section id="clenstvo" style={{padding:"45px 0"}}><div className="eyebrow">Členstvo</div><h2 style={{fontFamily:"Manrope",fontSize:34}}>Začnite od 5 € mesačne.</h2><p className="lead">Balíky pre remeselníkov aj organizátorov. Vlastná AI webstránka je plánovaná od balíka BUSINESS za 99 € mesačne.</p><Link className="btn secondary" href="/registracia">Vybrať si účet</Link></section>
    </main>
    <footer className="footer"><div className="wrap">© {new Date().getFullYear()} REMESLO. Poctivá tvorba. Nové spojenia.</div></footer>
  </>;
}
