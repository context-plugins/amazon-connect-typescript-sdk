import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The key of the attribute. */
export const AttributeKey = {
  ContactAgentId: "ContactAgentId",
} as const;
export type AttributeKey = (typeof AttributeKey)[keyof typeof AttributeKey] | (string & {});

export const attributeKeySchema: EnumSchema<AttributeKey> = s.enumOf<AttributeKey>(AttributeKey);
