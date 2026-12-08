import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of Application. */
export const TypeApplication = {
  Mcp: "MCP",
  ThirdPartyApplication: "THIRD_PARTY_APPLICATION",
} as const;
export type TypeApplication = (typeof TypeApplication)[keyof typeof TypeApplication] | (string & {});

export const typeApplicationSchema: EnumSchema<TypeApplication> = s.enumOf<TypeApplication>(TypeApplication);
