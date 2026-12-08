import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The language code of the vocabulary entries. For a list of languages and their corresponding
 * language codes, see What is Amazon Transcribe?
 */
export const LanguageCode = {
  ArAe: "ar-AE",
  DeCh: "de-CH",
  DeDe: "de-DE",
  EnAb: "en-AB",
  EnAu: "en-AU",
  EnGb: "en-GB",
  EnIe: "en-IE",
  EnIn: "en-IN",
  EnUs: "en-US",
  EnWl: "en-WL",
  EsEs: "es-ES",
  EsUs: "es-US",
  FrCa: "fr-CA",
  FrFr: "fr-FR",
  HiIn: "hi-IN",
  ItIt: "it-IT",
  JaJp: "ja-JP",
  KoKr: "ko-KR",
  PtBr: "pt-BR",
  PtPt: "pt-PT",
  ZhCn: "zh-CN",
  EnNz: "en-NZ",
  EnZa: "en-ZA",
  CaEs: "ca-ES",
  DaDk: "da-DK",
  FiFi: "fi-FI",
  IdId: "id-ID",
  MsMy: "ms-MY",
  NlNl: "nl-NL",
  NoNo: "no-NO",
  PlPl: "pl-PL",
  SvSe: "sv-SE",
  TlPh: "tl-PH",
} as const;
export type LanguageCode = (typeof LanguageCode)[keyof typeof LanguageCode] | (string & {});

export const languageCodeSchema: EnumSchema<LanguageCode> = s.enumOf<LanguageCode>(LanguageCode);
