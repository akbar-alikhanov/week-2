import Image from "next/image";
import Link from "next/link";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-cream-100 lg:flex-row">
      <div className="relative aspect-[4/5] w-full max-h-[62vh] overflow-hidden lg:aspect-auto lg:h-auto lg:max-h-none lg:w-1/2">
        <Image
          src={`${basePath}/hero.jpg`}
          alt="Kamolon Osh — Uzbek pilaf restaurant"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream-100 to-transparent lg:hidden" />
      </div>

      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-6 pb-10 pt-6 text-center sm:max-w-lg lg:w-1/2 lg:max-w-md lg:justify-center lg:py-10">
        <p className="font-heading text-xs font-medium uppercase tracking-[0.3em] text-wood-700">
          Uzbek Pilaf Restaurant
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold uppercase tracking-wide text-wood-900 sm:text-5xl">
          Kamolon Osh
        </h1>
        <p className="mt-3 text-base text-wood-700">
          Digital menu / Электронное меню
        </p>

        <a
          href={`${basePath}/menu.pdf`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex w-full max-w-xs items-center justify-center gap-2 rounded-full bg-amber-500 px-8 py-4 text-lg font-semibold text-cream-100 shadow-lg shadow-wood-900/20 transition-colors hover:bg-amber-400 active:scale-[0.98]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-6 w-6 shrink-0"
          >
            <path
              d="M6 4h8l4 4v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M14 4v4h4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
          Открыть меню
        </a>

        <a
          href={`${basePath}/menu.pdf`}
          download
          className="mt-4 text-sm font-medium text-wood-700 underline underline-offset-4 hover:text-wood-900"
        >
          Скачать меню (PDF)
        </a>

        <footer className="mt-10 lg:mt-16">
          <Link
            href="/qr"
            className="text-xs text-wood-700/60 underline-offset-4 hover:underline"
          >
            QR-код для стола
          </Link>
        </footer>
      </div>
    </main>
  );
}
