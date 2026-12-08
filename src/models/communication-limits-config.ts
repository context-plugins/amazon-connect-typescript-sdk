import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { communicationLimitsSchema, type CommunicationLimits } from "./communication-limits.js";

export type CommunicationLimitsConfig = {
  /** Exactly one member is set. */
  allChannelSubtypes?: CommunicationLimits;
  instanceLimitsHandling?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const communicationLimitsConfigSchema: Schema<CommunicationLimitsConfig> =
  s.object<CommunicationLimitsConfig>(
    {
      allChannelSubtypes: s.optional(s.lazy(() => communicationLimitsSchema)),
      instanceLimitsHandling: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
