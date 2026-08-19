"use client";
import { useState } from "react";

type Requirement = { requirement: string; status: string; evidence: string };

export default function Home() {
  const [owner, setOwner] = useState("");
  const [repo, setRepo] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [results, setResults] = useState<Requirement[] | null>(null);
  const [loading, setLoading] = useState(false);

  async function analyze() {
    if (!file) return;
    setLoading(true);
    const form = new FormData();
    form.append("pdf", file);
    form.append("owner", owner);
    form.append("repo", repo);

  const res = await fetch("http://127.0.0.1:8000/analyze", {      method: "POST",
      body: form,
    });
    const data = await res.json();
    setResults(data.requirements);
    setLoading(false);
  }

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Repo Analyzer</h1>
      <input placeholder="GitHub owner" value={owner} onChange={(e) => setOwner(e.target.value)} className="border p-2 block mb-2 w-full" />
      <input placeholder="Repo name" value={repo} onChange={(e) => setRepo(e.target.value)} className="border p-2 block mb-2 w-full" />
      <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="block mb-4" />
      <button onClick={analyze} disabled={loading} className="bg-black text-white px-4 py-2">
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {results && (
        <table className="mt-6 w-full border-collapse">
          <thead>
            <tr><th className="border p-2 text-left">Requirement</th><th className="border p-2 text-left">Status</th><th className="border p-2 text-left">Evidence</th></tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i}>
                <td className="border p-2">{r.requirement}</td>
                <td className="border p-2">{r.status}</td>
                <td className="border p-2">{r.evidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}