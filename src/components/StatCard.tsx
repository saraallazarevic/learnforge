import type { JSX } from "react";

type Props = {
  label: string;
  value: string | number;
};

export default function StatCard({ label, value }: Props): JSX.Element {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white px-6 py-5 shadow-sm">
      <p className="text-sm font-medium text-zinc-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">
        {value}
      </p>
    </div>
  );
}
