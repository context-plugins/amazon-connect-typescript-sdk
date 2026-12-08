import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchSchema, type Batch } from "./batch.js";
import { flowDefinitionSchema, type FlowDefinition } from "./flow-definition.js";

export type AppflowIntegration = {
  flowDefinition: FlowDefinition;
  /** Batches in workflow of type APPFLOW_INTEGRATION. */
  batches?: Batch[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appflowIntegrationSchema: Schema<AppflowIntegration> = s.object<AppflowIntegration>(
  {
    flowDefinition: flowDefinitionSchema,
    batches: s.optional(s.array(s.lazy(() => batchSchema))),
    _keysMap: {
      flowDefinition: "FlowDefinition",
      batches: "Batches",
    },
  },
  { additionalProperties: s.json() },
);
