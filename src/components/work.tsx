const projects = [
  {
    client: 'John Deere',
    summary: 'Tech Lead, Operations Center Analyze team',
    since: '2022',
  },
  {
    client: 'kmōdo',
    summary: 'Senior Technology Director, life insurance innovation',
    since: '2022',
  },
];

export default function Work() {
  return (
    <section className="my-10">
      <h2 className="mb-4 text-xl font-bold">Current work</h2>
      <ul className="space-y-4">
        {projects.map(({ client, summary, since }) => (
          <li key={client}>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-bold">{client}</h3>
              <span className="shrink-0 text-sm text-muted">since {since}</span>
            </div>
            <p className="text-sm text-muted">{summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
