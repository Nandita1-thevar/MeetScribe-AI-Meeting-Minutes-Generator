import Link from "next/link";
export function Hero() {
  return (
    <section className="flex flex-col items-center justify-center px-6 py-32 text-center">

      <h1 className="max-w-4xl text-6xl font-bold tracking-tight">

        AI Powered Meeting Minutes Generator

      </h1>

      <p className="mt-8 max-w-2xl text-lg text-slate-400">

        Upload meeting audio, generate transcripts,
        summaries, decisions, action items and export
        professional PDF minutes automatically.

      </p>

      <div className="mt-10 flex gap-4">

        <Link

          href="/upload-test"

          className="rounded-lg bg-white px-6 py-3 font-semibold text-black"

        >

          Get Started

        </Link>

        <button className="rounded-lg border px-6 py-3">

          Watch Demo

        </button>

      </div>

    </section>
  );
}