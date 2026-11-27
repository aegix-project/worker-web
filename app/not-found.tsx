import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-lg px-4 py-16">
      <h1 className="text-2xl font-bold">Page or alert unavailable</h1>
      <p className="mt-2 text-sm text-slate-600">Check the address or return to your Worker dashboard.</p>
      <Link href="/worker" className="aegix-primary mt-4 inline-block rounded-md px-4 py-2.5 text-sm font-semibold text-white">
        Back to Dashboard
      </Link>
    </main>
  );
}
