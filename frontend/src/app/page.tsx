import { Hero } from "@/components/layout/hero";

import { Navbar } from "@/components/layout/navbar";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">

      <Navbar />

      <Hero />

    </main>
  );
}