# REMESLO – štartovací projekt

Toto je prvý Next.js základ aplikácie REMESLO: verejná úvodná stránka, registrácia, prihlásenie, obnova hesla a chránená používateľská zóna napojená na Supabase.

## Čo potrebujete
- Node.js 20.9 alebo novší
- Supabase projekt s už spustenou databázovou SQL schémou

## Spustenie na počítači
1. Rozbaľte ZIP.
2. V priečinku projektu spustite `npm install`.
3. Skopírujte `.env.example` na `.env.local`.
4. V Supabase: Project Settings → API skopírujte Project URL a anon/publishable key do `.env.local`.
5. V Supabase Authentication → URL Configuration nastavte Site URL na `http://localhost:3000` a pridajte Redirect URL `http://localhost:3000/**`.
6. Spustite `npm run dev`.
7. Otvorte `http://localhost:3000`.

## Dôležité
- Heslá spravuje Supabase Auth; táto aplikácia ich nikdy neukladá do vlastných tabuliek.
- Do `.env.local` patrí iba verejný anon/publishable kľúč. Nikdy nedávajte `service_role` kľúč do prehliadača.
- Registrácia posiela `full_name` a `role` v metadata; databázový trigger z SQL schémy vytvorí profil a rolu.
- V Supabase Auth nechajte zapnuté potvrdenie e-mailu pre produkciu.
- Pred verejným spustením treba doplniť právne dokumenty, rate limiting, ochranu proti spamu, bezpečné serverové kontroly balíkov a webhooky platieb.
- Ceny a členstvá sú zatiaľ evidované v databáze; platobný proces Stripe ešte nie je implementovaný.
- Dashboard je zatiaľ základný skelet. Ďalším krokom budú editovateľné profily a správa podujatí.
