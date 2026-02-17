export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold mb-6">
        SaaS Dashboard Demo
      </h1>
      <p className="text-lg text-gray-400 mb-8">
        Built with Next.js, TypeScript & Tailwind
      </p>
      <a
        href="/dashboard"
        className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition"
      >
        View Dashboard
      </a>
    </main>
  );
}