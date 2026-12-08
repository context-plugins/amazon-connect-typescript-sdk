import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantCapabilitiesSchema, type ParticipantCapabilities } from "./participant-capabilities.js";

export type AllowedCapabilities = {
  customer?: ParticipantCapabilities;
  agent?: ParticipantCapabilities;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowedCapabilitiesSchema: Schema<AllowedCapabilities> = s.object<AllowedCapabilities>(
  {
    customer: s.optional(s.lazy(() => participantCapabilitiesSchema)),
    agent: s.optional(s.lazy(() => participantCapabilitiesSchema)),
    _keysMap: {
      customer: "Customer",
      agent: "Agent",
    },
  },
  { additionalProperties: s.json() },
);
