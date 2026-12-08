import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { behaviorSchema, type Behavior } from "./behavior.js";
import { maskModeSchema, type MaskMode } from "./mask-mode.js";
import { policySchema, type Policy } from "./policy.js";

export type RedactionConfiguration = {
  /**
   * Controls whether redaction is applied to the analytics output. Valid values: Enable | Disable.
   */
  behavior: Behavior;
  /**
   * The redaction output policy that determines which versions of the transcript are stored. Valid
   * values: None | RedactedOnly | RedactedAndOriginal.
   */
  policy: Policy;
  /**
   * The list of PII entity types to redact from the transcript (for example, NAME, ADDRESS,
   * CREDIT_DEBIT_NUMBER).
   */
  entities?: string[];
  /**
   * The masking mode that determines how redacted content is replaced in the output. Valid values:
   * PII (replaces with the literal string [PII]) | EntityType (replaces with the entity type name,
   * for example [NAME]).
   */
  maskMode?: MaskMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redactionConfigurationSchema: Schema<RedactionConfiguration> = s.object<RedactionConfiguration>(
  {
    behavior: behaviorSchema,
    policy: policySchema,
    entities: s.optional(s.array(s.string())),
    maskMode: s.optional(s.lazy(() => maskModeSchema)),
    _keysMap: {
      behavior: "Behavior",
      policy: "Policy",
      entities: "Entities",
      maskMode: "MaskMode",
    },
  },
  { additionalProperties: s.json() },
);
