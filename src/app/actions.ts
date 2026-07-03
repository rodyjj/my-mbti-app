"use server";

import { getSupabaseClient, MBTI_RESULTS_TABLE } from "@/lib/supabase";
import type { Letter, MbtiType } from "@/lib/mbti/types";

interface SubmitResultInput {
  mbtiType: MbtiType;
  answers: Letter[];
}

/**
 * 테스트 완료 시 최종 MBTI 결과와 답변 리스트를 Supabase에 적재한다.
 * 실패하더라도 사용자의 결과 화면 진입은 막지 않는다.
 */
export async function submitResult({ mbtiType, answers }: SubmitResultInput) {
  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase
      .from(MBTI_RESULTS_TABLE)
      .insert({ mbti_type: mbtiType, answers });

    if (error) {
      console.error("Supabase insert error:", error.message);
      return { ok: false as const, error: error.message };
    }

    return { ok: true as const };
  } catch (error) {
    console.error("submitResult failed:", error);
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * 지금까지 부캐를 확인한 누적 참여자 수를 가져온다.
 * Supabase 연동에 실패해도 홈 화면이 깨지지 않도록 안전하게 0을 반환한다.
 */
export async function getParticipantCount(): Promise<number> {
  try {
    const supabase = getSupabaseClient();
    const { count, error } = await supabase
      .from(MBTI_RESULTS_TABLE)
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("Supabase count error:", error.message);
      return 0;
    }

    return count ?? 0;
  } catch (error) {
    console.error("getParticipantCount failed:", error);
    return 0;
  }
}
