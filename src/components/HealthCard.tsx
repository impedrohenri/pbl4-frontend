"use client";

interface Props {
  health: {
    status: string;
    instance: string;
  };
}

export default function HealthCard({ health }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">
            Status da API
          </p>

          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            {health.status}
          </h2>
        </div>

        <div
          className="
          flex h-14 w-14 items-center justify-center
          rounded-full bg-emerald-100
        "
        >
          <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      </div>

      <div className="mt-5 border-t pt-4">
        <p className="text-sm text-slate-500">
          Instância ativa
        </p>

        <p className="mt-1 font-semibold text-indigo-600">
          {health.instance}
        </p>
      </div>
    </div>
  );
}