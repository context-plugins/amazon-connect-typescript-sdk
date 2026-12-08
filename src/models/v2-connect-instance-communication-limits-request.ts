import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceCommunicationLimitsConfigSchema,
  type InstanceCommunicationLimitsConfig,
} from "./instance-communication-limits-config.js";

export type V2ConnectInstanceCommunicationLimitsRequest = {
  communicationLimitsConfig: InstanceCommunicationLimitsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ConnectInstanceCommunicationLimitsRequestSchema: Schema<V2ConnectInstanceCommunicationLimitsRequest> =
  s.object<V2ConnectInstanceCommunicationLimitsRequest>(
    {
      communicationLimitsConfig: instanceCommunicationLimitsConfigSchema,
    },
    { additionalProperties: s.json() },
  );
