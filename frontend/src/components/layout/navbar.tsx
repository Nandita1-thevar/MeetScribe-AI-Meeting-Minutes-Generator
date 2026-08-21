"use client";

import Link from "next/link";

export function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b px-8 py-5">

      <Link
        href="/"
        className="text-2xl font-bold"
      >
        MeetScribe AI
      </Link>

      <Link
        href="/upload-test"
        className="rounded-lg border px-4 py-2"
      >
        Dashboard
      </Link>

    </nav>
  );
}