export type Letter = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export type MbtiType =
  | "INTJ"
  | "INTP"
  | "ENTJ"
  | "ENTP"
  | "INFJ"
  | "INFP"
  | "ENFJ"
  | "ENFP"
  | "ISTJ"
  | "ISFJ"
  | "ESTJ"
  | "ESFJ"
  | "ISTP"
  | "ISFP"
  | "ESTP"
  | "ESFP";

export interface Choice {
  id: "A" | "B";
  text: string;
  letter: Letter;
}

export interface Question {
  id: number;
  dimension: "EI" | "SN" | "TF" | "JP";
  text: string;
  choices: [Choice, Choice];
}

export interface MatchInfo {
  type: MbtiType;
  reason: string;
}

export interface Persona {
  type: MbtiType;
  title: string;
  tagline: string;
  traits: [string, string, string];
  bestMatch: MatchInfo;
  worstMatch: MatchInfo;
}
