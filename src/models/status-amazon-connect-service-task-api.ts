import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Marks a template as ACTIVE or INACTIVE for a task to refer to it. Tasks can only be created from
 * ACTIVE templates. If a template is marked as INACTIVE, then a task that refers to this template
 * cannot be created.
 */
export const StatusAmazonConnectServiceTaskApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAmazonConnectServiceTaskApi =
  | (typeof StatusAmazonConnectServiceTaskApi)[keyof typeof StatusAmazonConnectServiceTaskApi]
  | (string & {});

export const statusAmazonConnectServiceTaskApiSchema: EnumSchema<StatusAmazonConnectServiceTaskApi> =
  s.enumOf<StatusAmazonConnectServiceTaskApi>(StatusAmazonConnectServiceTaskApi);
