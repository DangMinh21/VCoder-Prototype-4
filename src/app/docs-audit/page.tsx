import fs from "node:fs";
import path from "node:path";
import { PageHeader } from "@/components/PageHeader";
import { contentCoverage, requiredSourceDocs } from "@/content/sourceDocs";

export default function DocsAuditPage() {
  const cwd = process.cwd();
  const docs = requiredSourceDocs.map((doc) => {
    const exists = fs.existsSync(path.join(cwd, "docs", doc.name));
    return { ...doc, exists };
  });
  const missing = docs.filter((doc) => !doc.exists);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Docs audit"
        title="Docs-first content coverage"
        description="This page proves the stakeholder demo is grounded in Markdown source docs and surfaces missing sources instead of silently substituting fake content."
      />

      {missing.length ? (
        <section className="mb-5 rounded-3xl border border-rose-200 bg-rose-50 p-5 text-rose-800">
          <h2 className="text-lg font-semibold">Content source missing</h2>
          <p className="mt-2 text-sm">README and dev mode must clearly fail for these docs before demo.</p>
          <ul className="mt-3 grid gap-1 text-sm">
            {missing.map((doc) => (
              <li key={doc.name}>{doc.path}</li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="mb-5 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800">
          <h2 className="text-lg font-semibold">All required source docs detected</h2>
          <p className="mt-2 text-sm">No approximated content warnings are active.</p>
        </section>
      )}

      <section className="rounded-3xl border border-hairline bg-white p-5">
        <h2 className="text-lg font-semibold">Source docs detected</h2>
        <div className="mt-4 grid gap-3">
          {docs.map((doc) => (
            <article key={doc.name} className="rounded-2xl border border-hairline bg-panel p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="font-semibold">{doc.name}</div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${doc.exists ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                  {doc.exists ? "Detected" : "Missing"}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">{doc.path}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {doc.usedBy.map((module) => (
                  <span key={module} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-muted">
                    {module}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-5 rounded-3xl border border-hairline bg-white p-5">
        <h2 className="text-lg font-semibold">Content coverage status</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {contentCoverage.map((item) => {
            const doc = docs.find((source) => source.name === item.doc);
            return (
              <div key={item.label} className="rounded-2xl border border-hairline bg-panel p-4">
                <div className="font-semibold">{item.label}</div>
                <div className={`mt-2 text-sm ${doc?.exists ? "text-emerald-700" : "text-rose-700"}`}>
                  {doc?.exists ? "Loaded" : "Missing"} · {item.doc}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
