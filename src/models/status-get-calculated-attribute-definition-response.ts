import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the Calculated Attribute creation (whether all historical data has been indexed). */
export const StatusGetCalculatedAttributeDefinitionResponse = {
  Preparing: "PREPARING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusGetCalculatedAttributeDefinitionResponse =
  | (typeof StatusGetCalculatedAttributeDefinitionResponse)[keyof typeof StatusGetCalculatedAttributeDefinitionResponse]
  | (string & {});

export const statusGetCalculatedAttributeDefinitionResponseSchema: EnumSchema<StatusGetCalculatedAttributeDefinitionResponse> =
  s.enumOf<StatusGetCalculatedAttributeDefinitionResponse>(StatusGetCalculatedAttributeDefinitionResponse);
