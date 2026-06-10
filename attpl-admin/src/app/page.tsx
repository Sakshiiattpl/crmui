import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-linear-to-br from-purple-50 via-white to-gray-100 px-6">
      <div className="max-w-5xl text-center">
        <div className="mb-6 inline-flex rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700">
          ATTPL Enterprise Platform
        </div>

        <h1 className="mb-6 text-6xl font-bold text-[#7E3285]">
          ATTPL Admin
        </h1>

        <p className="mx-auto mb-10 max-w-3xl text-lg text-gray-600">
          Unified ecosystem for CRM, EMS, Finance,
          Agritech, Investors, Marketplace,
          WhatsApp Automation and Enterprise Operations.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/login"
            className="rounded-xl bg-[#7E3285] px-8 py-4 font-semibold text-white shadow-lg transition hover:scale-105"
          >
            Login
          </Link>

          <Link
            href="/dashboard"
            className="rounded-xl border border-gray-300 bg-white px-8 py-4 font-semibold transition hover:bg-gray-50"
          >
            Preview Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}