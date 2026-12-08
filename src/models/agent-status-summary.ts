import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeAgentStatusSummarySchema, type TypeAgentStatusSummary } from "./type-agent-status-summary.js";

export type AgentStatusSummary = {
  /** The identifier for an agent status. */
  id?: string;
  /** The Amazon Resource Name (ARN) for the agent status. */
  arn?: string;
  /** The name of the agent status. */
  name?: string;
  /** The type of the agent status. */
  type?: TypeAgentStatusSummary;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentStatusSummarySchema: Schema<AgentStatusSummary> = s.object<AgentStatusSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeAgentStatusSummarySchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
      type: "Type",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
