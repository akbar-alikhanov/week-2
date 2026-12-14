import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR — Kamolon Osh Menu",
  description: "QR code linking to the Kamolon Osh digital menu.",
};

const SITE_URL = "https://akbar-alikhanov.github.io/week-2";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function QrPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-wood-900 px-6 py-12 text-center">
      <p className="font-heading text-xs font-medium uppercase tracking-[0.3em] text-amber-400">
        Kamolon Osh
      </p>
      <h1 className="mt-2 font-heading text-2xl font-semibold uppercase tracking-wide text-cream-100">
        Scan for the menu
      </h1>

      <div className="mt-8 rounded-3xl bg-cream-100 p-6 shadow-xl">
        <Image
          src={`${basePath}/qr-menu.png`}
          alt="QR code to the Kamolon Osh digital menu"
          width={320}
          height={320}
          className="h-64 w-64 sm:h-80 sm:w-80"
          priority
        />
      </div>

      <p className="mt-6 max-w-xs text-sm text-cream-200/80">
        Наведите камеру телефона на QR-код, чтобы открыть меню
      </p>
      <p className="mt-2 break-all text-xs text-cream-200/50">{SITE_URL}</p>
    </main>
  );
}
