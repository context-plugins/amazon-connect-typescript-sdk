import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of agent status. */
export const TypeAgentStatus = {
  Routable: "ROUTABLE",
  Custom: "CUSTOM",
  Offline: "OFFLINE",
} as const;
export type TypeAgentStatus = (typeof TypeAgentStatus)[keyof typeof TypeAgentStatus] | (string & {});

export const typeAgentStatusSchema: EnumSchema<TypeAgentStatus> = s.enumOf<TypeAgentStatus>(TypeAgentStatus);
