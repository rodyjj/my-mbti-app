import type { Metadata } from "next";
import { Noto_Sans_KR, Space_Grotesk } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "내 성격에 딱 맞는 IT 부캐 찾기 | IT MBTI 테스트",
  description:
    "8개의 질문으로 알아보는 나의 IT 직장인 페르소나. 협업 스타일부터 위기 대처법까지, 내 MBTI 유형에 맞는 IT 부캐를 지금 확인해보세요.",
  openGraph: {
    title: "내 성격에 딱 맞는 IT 부캐 찾기",
    description:
      "출근길 내 모습으로 알아보는 'IT 부캐' 테스트. 8개 질문으로 나의 IT 직무 페르소나를 확인해보세요.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="relative min-h-dvh overflow-x-hidden bg-[#05060f] text-slate-50">
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 -left-24 h-80 w-80 animate-blob rounded-full bg-indigo-600/40 blur-3xl" />
          <div
            className="absolute top-1/3 -right-20 h-96 w-96 animate-blob rounded-full bg-cyan-500/30 blur-3xl"
            style={{ animationDelay: "-6s" }}
          />
          <div
            className="absolute bottom-0 left-1/4 h-72 w-72 animate-blob rounded-full bg-teal-500/20 blur-3xl"
            style={{ animationDelay: "-10s" }}
          />
        </div>
        <div className="relative flex min-h-dvh flex-col">{children}</div>
      </body>
    </html>
  );
}
