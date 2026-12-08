import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { communicationLimitSchema, type CommunicationLimit } from "./communication-limit.js";

/** Exactly one member is set. */
export type CommunicationLimits = {
  communicationLimitsList?: CommunicationLimit[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const communicationLimitsSchema: Schema<CommunicationLimits> = s.object<CommunicationLimits>(
  {
    communicationLimitsList: s.optional(s.array(s.lazy(() => communicationLimitSchema))),
  },
  { additionalProperties: s.json() },
);
