import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the flow status as either SAVED or PUBLISHED. The PUBLISHED status will initiate
 * validation on the content. the SAVED status does not initiate validation of the content. SAVED |
 * PUBLISHED.
 */
export const StatusContactFlowsRequest = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusContactFlowsRequest =
  | (typeof StatusContactFlowsRequest)[keyof typeof StatusContactFlowsRequest]
  | (string & {});

export const statusContactFlowsRequestSchema: EnumSchema<StatusContactFlowsRequest> =
  s.enumOf<StatusContactFlowsRequest>(StatusContactFlowsRequest);
