const projects = [
  {
    client: 'John Deere',
    summary: 'Tech Lead, Operations Center Analyze team',
    years: '2022 – now',
  },
  {
    client: 'kmōdo',
    summary: 'Senior Technology Director, life insurance innovation',
    years: '2022 – now',
  },
  {
    client: 'Music League',
    summary: 'Playlist-making game for iOS and Android',
    years: '2021 – 2023',
  },
  {
    client: 'ALMACO',
    summary: 'On-planter web app, with a hand-rolled Kalman filter for GPS',
    years: '2022',
  },
  {
    client: 'DP Techlink',
    summary: 'Agriculture fleet management product',
    years: '2019 – 2022',
  },
];

export default function Work() {
  return (
    <section className="my-10">
      <h2 className="mb-4 text-xl font-bold">Work</h2>
      <ul className="space-y-4">
        {projects.map(({ client, summary, years }) => (
          <li key={client}>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-bold">{client}</h3>
              <span className="shrink-0 text-sm text-muted">{years}</span>
            </div>
            <p className="text-sm text-muted">{summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
