export function WorkedExample({ examples }: { examples: string[] }) {
  return (
    <div className="grid gap-3">
      {examples.map((example) => (
        <div key={example} className="rounded-2xl border border-hairline bg-white p-4 font-mono text-sm leading-6 text-ink">
          {example}
        </div>
      ))}
    </div>
  );
}
