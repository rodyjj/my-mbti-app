"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/lib/mbti/questions";
import { calculateMbti } from "@/lib/mbti/scoring";
import { submitResult } from "@/app/actions";
import { ProgressBar } from "@/components/ProgressBar";
import { ChoiceButton } from "@/components/ChoiceButton";
import type { Letter } from "@/lib/mbti/types";

type Phase = "question" | "transitioning" | "loading";

export default function TestPage() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Letter[]>([]);
  const [phase, setPhase] = useState<Phase>("question");

  const question = QUESTIONS[index];
  const total = QUESTIONS.length;

  const handleChoice = useCallback(
    (letter: Letter) => {
      if (phase !== "question") return;
      const nextAnswers = [...answers, letter];
      setPhase("transitioning");

      window.setTimeout(() => {
        if (index + 1 < total) {
          setAnswers(nextAnswers);
          setIndex((prev) => prev + 1);
          setPhase("question");
          return;
        }

        setPhase("loading");
        const mbtiType = calculateMbti(nextAnswers);

        submitResult({ mbtiType, answers: nextAnswers }).finally(() => {
          window.setTimeout(() => {
            router.push(`/result/${mbtiType}`);
          }, 1100);
        });
      }, 280);
    },
    [answers, index, phase, router, total],
  );

  if (phase === "loading") {
    return <LoadingScreen />;
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <ProgressBar current={index + 1} total={total} />

        <div
          key={question.id}
          className={
            phase === "transitioning" ? "mt-10 animate-fade-out" : "mt-10 animate-fade-in"
          }
        >
          <p className="text-center text-lg leading-relaxed font-bold text-white sm:text-xl">
            {question.text}
          </p>

          <div className="mt-8 flex flex-col gap-4">
            {question.choices.map((choice) => (
              <ChoiceButton
                key={choice.id}
                label={choice.id}
                text={choice.text}
                onClick={() => handleChoice(choice.letter)}
                disabled={phase !== "question"}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

function LoadingScreen() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <div className="flex animate-fade-in flex-col items-center gap-6 text-center">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-white/10 border-t-cyan-400" />
          <div className="absolute inset-2 animate-pulse rounded-full bg-gradient-to-br from-indigo-500/40 to-cyan-400/40" />
        </div>
        <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
          나의 IT 부캐를 분석 중입니다...
        </p>
        <p className="text-sm text-slate-400">
          8가지 답변을 종합해서 딱 맞는 페르소나를 찾고 있어요
        </p>
      </div>
    </main>
  );
}
