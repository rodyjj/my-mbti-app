import type { Letter, MbtiType } from "./types";

const DIMENSION_RULES: Array<[Letter, Letter, Letter]> = [
  ["E", "I", "I"],
  ["S", "N", "N"],
  ["T", "F", "T"],
  ["J", "P", "P"],
];

/**
 * 8개 질문에 대한 선택 결과(letters)를 받아 최종 MBTI 4자리를 계산한다.
 * 동점일 경우 I, N, T, P를 우선순위로 둔다.
 */
export function calculateMbti(answers: Letter[]): MbtiType {
  const counts: Record<Letter, number> = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };

  for (const letter of answers) {
    counts[letter] += 1;
  }

  let result = "";
  for (const [left, right, tieBreak] of DIMENSION_RULES) {
    if (counts[left] > counts[right]) {
      result += left;
    } else if (counts[right] > counts[left]) {
      result += right;
    } else {
      result += tieBreak;
    }
  }

  return result as MbtiType;
}
