interface PageShellProps {
  title: string;
  description: string;
}

export default function PageShell({
  title,
  description,
}: PageShellProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          {title}
        </h1>

        <p className="mt-1 text-gray-500">
          {description}
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="flex h-64 items-center justify-center">
          <div className="text-center">
            <h3 className="text-lg font-semibold">
              {title} Module
            </h3>

            <p className="mt-2 text-gray-500">
              UI will be implemented in the next phase.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}