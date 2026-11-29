export default function AnswerStatements({ a, b }: { a: string; b: string }) {
  const statements = [
    ['A', a],
    ['B', b],
  ] as const;

  return (
    <dl className="space-y-3">
      {statements.map(([label, statement]) => (
        <div key={label} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-xl bg-gray-50 p-4">
          <dt className="rounded-md bg-blue-100 px-2 py-0.5 text-sm font-bold text-blue-950">{label}</dt>
          <dd className="text-base leading-7 text-gray-800">{statement}</dd>
        </div>
      ))}
    </dl>
  );
}
