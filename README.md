# Meșteri Locali RO

Platformă simplă de rezervare și matching pentru meșteri (instalatori, electricieni, constructori) din România.

## Piața

România are un deficit masiv de personal în construcții și meserii calificate. Mii de posturi vacante pentru muncitori în construcții, instalatori, electricieni. Clienții (proprietari, firme mici) găsesc greu oameni de încredere la timp.

**Zone:** București + Ilfov, Cluj, Timiș, Brașov – cerere mare din construcții rezidențiale și renovări.

Demand (clienți care vor reparații rapide) > Supply (meșteri disponibili și ușor de găsit).

## Ce face MVP-ul

- Listă de meșteri demo pe categorii
- Filtrare pe oraș / meserie
- Formular de cerere de ofertă / programare
- Landing clară
- Gata de extindere cu plăți și recenzii

## Start rapid

```bash
npm install
npm run dev
```

## Model de profit

- Lead fee: 30-50 RON per lead calificat trimis meșterului
- Abonament lunar pentru meșteri (profil featured + mai multe lead-uri)
- Comision pe lucrări mai mari mai târziu

## Plan de acțiune

1. **Validare:** Mergi la 10 meșteri din București. Întreabă cum găsesc clienți acum (Facebook, recomandări, OLX).
2. **Onboard manual:** 20 meșteri cu poze, prețuri orientative, zone de acoperire.
3. **Marketing:** Grupuri Facebook „Renovări București”, „Instalatori Cluj”, anunțuri pe OLX/Facebook Marketplace.
4. **Tech:** Adaugă Supabase + notificări SMS/WhatsApp. Sistem de recenzii.
5. **Scale:** Expandează categorii și orașe. Parteneriate cu magazine de materiale (Dedeman, Hornbach).

Practic, util, rezolvă problema reală a găsirii unui meșter de încredere.

## Stack

Next.js 14 App Router + Tailwind + TypeScript. Deploy pe Vercel în 2 minute.
