import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}

export default function Card({ title, icon, children }: CardProps) {
  return (
    <section className="rounded border border-border p-4 shadow-lg">
      <div className="flex items-center justify-between pb-3">
        <h2 className="text-xl font-bold">{title}</h2>
        {icon}
      </div>
      {children}
    </section>
  );
}
