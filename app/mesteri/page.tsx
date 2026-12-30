import Link from "next/link";
import { tradespeople } from "../../lib/data";

export default function TradesPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Meșteri disponibili</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {tradespeople.map((t) => (
          <div key={t.id} className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold">{t.name}</h2>
            <p className="text-gray-600">{t.trade} • {t.city}</p>
            <p className="text-orange-600 font-medium my-2">De la {t.rate} RON</p>
            <Link href={`/mesteri/${t.id}`} className="inline-block mt-4 bg-orange-600 text-white px-4 py-2 rounded-lg">
              Cere ofertă
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
