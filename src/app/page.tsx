import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-neutral-950 dark:to-neutral-900 flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt=""
            width={28}
            height={28}
            aria-hidden
          />
          <span className="text-lg font-semibold">Muse</span>
        </div>
        <a
          href="/chat"
          className="rounded-full bg-black text-white dark:bg-white dark:text-black px-4 py-2 text-sm font-medium shadow hover:opacity-90 transition"
        >
          Get started
        </a>
      </header>

      <section className="flex-1 grid place-items-center px-6">
        <div className="max-w-2xl text-center">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">
            A clean starting point
          </h1>
          <p className="mt-6 text-gray-600 dark:text-gray-300 text-base sm:text-lg">
            Next.js + Tailwind scaffolded and ready. Build your landing page in minutes.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <a
              id="get-started"
              href="/chat"
              className="rounded-lg bg-black text-white dark:bg-white dark:text-black px-6 py-3 font-medium"
            >
              Get started
            </a>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-black/10 dark:border-white/20 px-6 py-3 font-medium hover:bg-black/5 dark:hover:bg-white/5"
            >
              Docs
            </a>
          </div>
        </div>
      </section>

      <footer className="px-6 py-8 border-t border-black/10 dark:border-white/10 text-sm text-gray-500 dark:text-gray-400 flex items-center justify-between">
        <span> 2025 Muse</span>
        <a
          href="https://vercel.com/new?utm_source=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          Deploy
        </a>
      </footer>
    </main>
  );
}
