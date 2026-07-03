import Link from "next/link";
import { getParticipantCount } from "@/app/actions";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const count = await getParticipantCount();
  const displayCount = (count + 1024).toLocaleString("ko-KR");

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="animate-fade-in rounded-2xl border border-white/10 bg-white/5 p-8 text-center shadow-xl backdrop-blur-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500/20 to-cyan-400/20 px-3 py-1 text-xs font-semibold tracking-wide text-cyan-300 ring-1 ring-inset ring-cyan-400/30">
            IT ALTER-EGO TEST
          </span>

          <h1 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-3xl leading-tight font-bold text-white sm:text-4xl">
            출근길 내 모습으로 알아보는
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
              &lsquo;IT 부캐&rsquo; 테스트
            </span>
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            협업 스타일부터 위기 대처법까지, 내 MBTI 유형에 맞는 IT 직무
            페르소나는?
          </p>

          <div className="mt-8 rounded-xl bg-gradient-to-r from-indigo-600/90 to-cyan-500/90 p-[1px]">
            <div className="flex items-center justify-center gap-2 rounded-xl bg-[#05060f]/60 px-4 py-3">
              <span className="text-lg">👥</span>
              <p className="text-sm font-medium text-slate-100 sm:text-base">
                이미{" "}
                <span className="font-[family-name:var(--font-space-grotesk)] font-bold text-cyan-300">
                  {displayCount}명
                </span>
                의 동료들이 자신의 부캐를 확인했어요!
              </p>
            </div>
          </div>

          <Link
            href="/test"
            className="group mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-4 text-base font-bold text-white shadow-lg shadow-indigo-900/40 transition-all hover:scale-105 hover:shadow-indigo-500/40 active:scale-95"
          >
            내 IT 부캐 확인하러 가기
            <span className="transition-transform group-hover:translate-x-1">
              ➔
            </span>
          </Link>

          <p className="mt-4 text-xs text-slate-500">
            8개의 질문 · 약 1분 소요 · 결과 공유 가능
          </p>
        </div>
      </div>
    </main>
  );
}
