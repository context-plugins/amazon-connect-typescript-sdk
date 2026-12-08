import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The masking mode that determines how redacted content is replaced in the output. Valid values:
 * PII (replaces with the literal string [PII]) | EntityType (replaces with the entity type name,
 * for example [NAME]).
 */
export const MaskMode = {
  Pii: "PII",
  EntityType: "EntityType",
} as const;
export type MaskMode = (typeof MaskMode)[keyof typeof MaskMode] | (string & {});

export const maskModeSchema: EnumSchema<MaskMode> = s.enumOf<MaskMode>(MaskMode);
