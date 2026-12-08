import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceCommunicationLimitsConfigSchema,
  type InstanceCommunicationLimitsConfig,
} from "./instance-communication-limits-config.js";

export type GetInstanceCommunicationLimitsResponse = {
  communicationLimitsConfig?: InstanceCommunicationLimitsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceCommunicationLimitsResponseSchema: Schema<GetInstanceCommunicationLimitsResponse> =
  s.object<GetInstanceCommunicationLimitsResponse>(
    {
      communicationLimitsConfig: s.optional(s.lazy(() => instanceCommunicationLimitsConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
