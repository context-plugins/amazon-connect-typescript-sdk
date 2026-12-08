import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const UrlContentDisposition = {
  Inline: "INLINE",
  Attachment: "ATTACHMENT",
} as const;
export type UrlContentDisposition =
  | (typeof UrlContentDisposition)[keyof typeof UrlContentDisposition]
  | (string & {});

export const urlContentDispositionSchema: EnumSchema<UrlContentDisposition> =
  s.enumOf<UrlContentDisposition>(UrlContentDisposition);
