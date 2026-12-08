import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentStatusSummarySchema, type AgentStatusSummary } from "./agent-status-summary.js";

export type ListAgentStatusResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** A summary of agent statuses. */
  agentStatusSummaryList?: AgentStatusSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAgentStatusResponseSchema: Schema<ListAgentStatusResponse> =
  s.object<ListAgentStatusResponse>(
    {
      nextToken: s.optional(s.string()),
      agentStatusSummaryList: s.optional(s.array(s.lazy(() => agentStatusSummarySchema))),
      _keysMap: {
        nextToken: "NextToken",
        agentStatusSummaryList: "AgentStatusSummaryList",
      },
    },
    { additionalProperties: s.json() },
  );
