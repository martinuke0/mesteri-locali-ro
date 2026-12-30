"use client";

import { useState } from "react";
import { tradespeople } from "../../../lib/data";

export default function TradeDetail({ params }: { params: { id: string } }) {
  const person = tradespeople.find((t) => t.id === Number(params.id));
  const [sent, setSent] = useState(false);

  if (!person) return <div>Nu a fost găsit</div>;

  if (sent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <h2 className="text-2xl font-bold text-orange-700">Cerere trimisă!</h2>
          <p>Meșterul te va contacta în curând.</p>
        </div>
      </div>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold">{person.name}</h1>
      <p>{person.trade} • {person.city}</p>
      <p className="text-orange-600 text-xl my-4">De la {person.rate} RON</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
        className="mt-6 space-y-4 bg-white p-6 rounded-xl shadow"
      >
        <input required placeholder="Nume" className="w-full border rounded px-3 py-2" />
        <input required placeholder="Telefon" className="w-full border rounded px-3 py-2" />
        <textarea required placeholder="Descrie lucrarea" className="w-full border rounded px-3 py-2" rows={4} />
        <button type="submit" className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold">
          Trimite cererea
        </button>
      </form>
    </main>
  );
}
