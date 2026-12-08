import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The message source type, that is, RAW or TEMPLATE. */
export const MessageSourceType = {
  Template: "TEMPLATE",
  Raw: "RAW",
} as const;
export type MessageSourceType = (typeof MessageSourceType)[keyof typeof MessageSourceType] | (string & {});

export const messageSourceTypeSchema: EnumSchema<MessageSourceType> =
  s.enumOf<MessageSourceType>(MessageSourceType);
