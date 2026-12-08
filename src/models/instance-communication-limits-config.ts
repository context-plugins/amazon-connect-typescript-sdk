import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { communicationLimitsSchema, type CommunicationLimits } from "./communication-limits.js";

export type InstanceCommunicationLimitsConfig = {
  /** Exactly one member is set. */
  allChannelSubtypes?: CommunicationLimits;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceCommunicationLimitsConfigSchema: Schema<InstanceCommunicationLimitsConfig> =
  s.object<InstanceCommunicationLimitsConfig>(
    {
      allChannelSubtypes: s.optional(s.lazy(() => communicationLimitsSchema)),
    },
    { additionalProperties: s.json() },
  );
