import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Only Type we support is MCP. */
export const TypeFlowModule = {
  Mcp: "MCP",
} as const;
export type TypeFlowModule = (typeof TypeFlowModule)[keyof typeof TypeFlowModule] | (string & {});

export const typeFlowModuleSchema: EnumSchema<TypeFlowModule> = s.enumOf<TypeFlowModule>(TypeFlowModule);
