import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AgentStatusType = {
  Routable: "ROUTABLE",
  Custom: "CUSTOM",
  Offline: "OFFLINE",
} as const;
export type AgentStatusType = (typeof AgentStatusType)[keyof typeof AgentStatusType] | (string & {});

export const agentStatusTypeSchema: EnumSchema<AgentStatusType> = s.enumOf<AgentStatusType>(AgentStatusType);
