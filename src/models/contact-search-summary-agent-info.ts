import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactSearchSummaryAgentInfo = {
  /** The identifier of the agent who accepted the contact. */
  id?: string;
  /** The timestamp when the contact was connected to the agent. */
  connectedToAgentTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSearchSummaryAgentInfoSchema: Schema<ContactSearchSummaryAgentInfo> =
  s.object<ContactSearchSummaryAgentInfo>(
    {
      id: s.optional(s.string()),
      connectedToAgentTimestamp: s.optional(s.dateTime()),
      _keysMap: {
        id: "Id",
        connectedToAgentTimestamp: "ConnectedToAgentTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
