import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Notification priority. */
export const PriorityAmazonConnectServiceRulesApi = {
  High: "HIGH",
  Low: "LOW",
} as const;
export type PriorityAmazonConnectServiceRulesApi =
  | (typeof PriorityAmazonConnectServiceRulesApi)[keyof typeof PriorityAmazonConnectServiceRulesApi]
  | (string & {});

export const priorityAmazonConnectServiceRulesApiSchema: EnumSchema<PriorityAmazonConnectServiceRulesApi> =
  s.enumOf<PriorityAmazonConnectServiceRulesApi>(PriorityAmazonConnectServiceRulesApi);
