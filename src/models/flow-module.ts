import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeFlowModuleSchema, type TypeFlowModule } from "./type-flow-module.js";

export type FlowModule = {
  /** Only Type we support is MCP. */
  type?: TypeFlowModule;
  /** If of Flow Modules invocable as tool */
  flowModuleId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowModuleSchema: Schema<FlowModule> = s.object<FlowModule>(
  {
    type: s.optional(s.lazy(() => typeFlowModuleSchema)),
    flowModuleId: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      flowModuleId: "FlowModuleId",
    },
  },
  { additionalProperties: s.json() },
);
