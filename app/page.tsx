import Link from "next/link";
import { tradespeople } from "../lib/data";

export default function Home() {
  return (
    <main>
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-4 py-5 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-700">Meșteri Locali</h1>
          <Link href="/mesteri" className="bg-orange-600 text-white px-4 py-2 rounded-lg">
            Găsește meșter
          </Link>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl font-bold mb-4">Găsește meșteri de încredere rapid</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          În România e greu să găsești instalatori, electricieni sau constructori disponibili. 
          Noi te conectăm cu meșteri locali verificați.
        </p>
        <Link href="/mesteri" className="inline-block bg-orange-600 text-white px-8 py-4 rounded-xl text-lg font-semibold">
          Caută meșteri
        </Link>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {tradespeople.slice(0, 3).map((t) => (
            <div key={t.id} className="bg-white rounded-xl shadow p-5">
              <h3 className="font-bold">{t.name}</h3>
              <p className="text-sm text-gray-500">{t.trade} • {t.city}</p>
              <p className="text-orange-600 font-medium mt-2">De la {t.rate} RON</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
