"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface ShareButtonsProps {
  shareTitle: string;
}

export function ShareButtons({ shareTitle }: ShareButtonsProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      const url = window.location.href;
      if (navigator.share) {
        await navigator.share({ title: shareTitle, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // 사용자가 공유를 취소한 경우 등은 무시한다.
    }
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={() => router.push("/test")}
        className="flex-1 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-bold text-slate-100 backdrop-blur-xl transition-all hover:scale-105 hover:bg-white/10 active:scale-95"
      >
        테스트 다시 하기
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="flex-1 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-900/40 transition-all hover:scale-105 active:scale-95"
      >
        {copied ? "링크가 복사되었어요! ✅" : "결과 링크 복사하기 🔗"}
      </button>
    </div>
  );
}
