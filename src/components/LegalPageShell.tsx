import Link from "next/link";

export function LegalPageShell({
  titulo,
  version,
  volverA = "/cliente",
  children,
}: {
  titulo: string;
  version: string;
  volverA?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="flex-1 max-w-2xl mx-auto w-full p-6 space-y-6">
      <Link
        href={volverA}
        className="text-sm text-foreground-muted hover:text-foreground underline transition-colors duration-200"
      >
        ← Volver
      </Link>

      <div>
        <h1 className="text-2xl font-semibold text-foreground">{titulo}</h1>
        <p className="text-xs text-foreground-muted mt-1">
          Versión vigente: {version} · Lavado Express — Argentina
        </p>
      </div>

      <div className="space-y-4 text-sm text-foreground-muted leading-relaxed [&_h2]:text-foreground [&_h2]:font-semibold [&_h2]:text-base [&_h2]:mt-6 [&_h2]:mb-1 [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
        {children}
      </div>
    </main>
  );
}
