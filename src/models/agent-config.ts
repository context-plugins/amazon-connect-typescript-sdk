import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { distributionSchema, type Distribution } from "./distribution.js";

export type AgentConfig = {
  /** Information about traffic distributions. */
  distributions: Distribution[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentConfigSchema: Schema<AgentConfig> = s.object<AgentConfig>(
  {
    distributions: s.array(s.lazy(() => distributionSchema)),
    _keysMap: {
      distributions: "Distributions",
    },
  },
  { additionalProperties: s.json() },
);
