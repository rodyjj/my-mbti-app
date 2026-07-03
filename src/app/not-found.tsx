import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <div className="animate-fade-in rounded-2xl border border-white/10 bg-white/5 p-10 shadow-xl backdrop-blur-xl">
        <p className="font-[family-name:var(--font-space-grotesk)] text-4xl font-black text-cyan-300">
          404
        </p>
        <h1 className="mt-3 text-xl font-bold text-white">
          페이지를 찾을 수 없어요
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          요청하신 IT 부캐 결과가 존재하지 않아요.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:scale-105 active:scale-95"
        >
          메인으로 돌아가기
        </Link>
      </div>
    </main>
  );
}
