import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the agent status. */
export const TypeAgentStatusSummary = {
  Routable: "ROUTABLE",
  Custom: "CUSTOM",
  Offline: "OFFLINE",
} as const;
export type TypeAgentStatusSummary =
  | (typeof TypeAgentStatusSummary)[keyof typeof TypeAgentStatusSummary]
  | (string & {});

export const typeAgentStatusSummarySchema: EnumSchema<TypeAgentStatusSummary> =
  s.enumOf<TypeAgentStatusSummary>(TypeAgentStatusSummary);
