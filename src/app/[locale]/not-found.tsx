import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-site flex flex-1 flex-col items-center justify-center py-32 text-center">
      <p className="font-mono-label text-faint">404</p>
      <h1 className="font-display mt-4 text-4xl font-semibold sm:text-6xl">Página não encontrada</h1>
      <p className="text-muted mt-4">Page not found.</p>
      <Link
        href="/pt"
        className="bg-accent text-accent-contrast mt-10 inline-flex rounded-full px-6 py-3 text-sm font-medium"
      >
        Voltar ao início / Back home
      </Link>
    </main>
  );
}
