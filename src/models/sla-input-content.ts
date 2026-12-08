import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { slaInputConfigurationSchema, type SlaInputConfiguration } from "./sla-input-configuration.js";

/** Exactly one member is set. */
export type SlaInputContent = {
  slaInputConfiguration?: SlaInputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slaInputContentSchema: Schema<SlaInputContent> = s.object<SlaInputContent>(
  {
    slaInputConfiguration: s.optional(s.lazy(() => slaInputConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
