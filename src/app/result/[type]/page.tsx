import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPersona, MBTI_TYPES, PERSONAS } from "@/lib/mbti/personas";
import { ShareButtons } from "@/components/ShareButtons";

interface ResultPageProps {
  params: Promise<{ type: string }>;
}

export function generateStaticParams() {
  return MBTI_TYPES.map((type) => ({ type }));
}

export async function generateMetadata({
  params,
}: ResultPageProps): Promise<Metadata> {
  const { type } = await params;
  const persona = getPersona(type.toUpperCase());

  if (!persona) {
    return { title: "결과를 찾을 수 없어요 | IT 부캐 찾기" };
  }

  return {
    title: `${persona.type} · ${persona.title} | IT 부캐 찾기`,
    description: persona.tagline,
    openGraph: {
      title: `나의 IT 부캐는 '${persona.title}'!`,
      description: persona.tagline,
      type: "website",
    },
  };
}

export default async function ResultPage({ params }: ResultPageProps) {
  const { type } = await params;
  const persona = getPersona(type.toUpperCase());

  if (!persona) {
    notFound();
  }

  const bestMatch = PERSONAS[persona.bestMatch.type];
  const worstMatch = PERSONAS[persona.worstMatch.type];

  return (
    <main className="flex flex-1 flex-col items-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="animate-fade-in rounded-2xl border border-white/10 bg-white/5 p-8 text-center shadow-xl backdrop-blur-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500/20 to-cyan-400/20 px-3 py-1 text-xs font-semibold tracking-wide text-cyan-300 ring-1 ring-inset ring-cyan-400/30">
            나의 IT 부캐 결과
          </span>

          <p className="mt-6 font-[family-name:var(--font-space-grotesk)] text-5xl font-black tracking-tight text-transparent bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-300 bg-clip-text">
            {persona.type}
          </p>

          <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            {persona.title}
          </h1>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            &ldquo;{persona.tagline}&rdquo;
          </p>
        </div>

        <section className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl">
          <h2 className="mb-4 text-sm font-bold tracking-wide text-cyan-300">
            ✨ 나의 일상 특징
          </h2>
          <ul className="flex flex-col gap-3">
            {persona.traits.map((trait) => (
              <li
                key={trait}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-100 sm:text-base"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-indigo-400 to-cyan-400" />
                {trait}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5 shadow-xl backdrop-blur-xl">
            <p className="text-xs font-bold tracking-wide text-emerald-300">
              💚 최고의 협업 파트너
            </p>
            <p className="mt-2 text-base font-bold text-white">
              {bestMatch.type} · {bestMatch.title}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {persona.bestMatch.reason}
            </p>
          </div>
          <div className="rounded-2xl border border-rose-400/20 bg-rose-400/5 p-5 shadow-xl backdrop-blur-xl">
            <p className="text-xs font-bold tracking-wide text-rose-300">
              🔥 주의가 필요한 케미
            </p>
            <p className="mt-2 text-base font-bold text-white">
              {worstMatch.type} · {worstMatch.title}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {persona.worstMatch.reason}
            </p>
          </div>
        </section>

        <div className="mt-8">
          <ShareButtons shareTitle={`나의 IT 부캐는 '${persona.title}'!`} />
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          <Link href="/" className="underline decoration-dotted underline-offset-4 hover:text-slate-300">
            메인 화면으로 돌아가기
          </Link>
        </p>
      </div>
    </main>
  );
}
