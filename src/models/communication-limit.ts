import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommunicationLimit = {
  /** Maximum number of contacts allowed for a given target within the given frequency. */
  maxCountPerRecipient: number;
  /** The number of days to consider with regards to this limit. */
  frequency: number;
  unit: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const communicationLimitSchema: Schema<CommunicationLimit> = s.object<CommunicationLimit>(
  {
    maxCountPerRecipient: s.int(),
    frequency: s.int(),
    unit: s.string(),
  },
  { additionalProperties: s.json() },
);
