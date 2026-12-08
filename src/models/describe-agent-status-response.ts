import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentStatusSchema, type AgentStatus } from "./agent-status.js";

export type DescribeAgentStatusResponse = {
  agentStatus?: AgentStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAgentStatusResponseSchema: Schema<DescribeAgentStatusResponse> =
  s.object<DescribeAgentStatusResponse>(
    {
      agentStatus: s.optional(s.lazy(() => agentStatusSchema)),
      _keysMap: {
        agentStatus: "AgentStatus",
      },
    },
    { additionalProperties: s.json() },
  );
