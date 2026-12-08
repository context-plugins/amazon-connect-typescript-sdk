import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Marks a template as ACTIVE or INACTIVE for a task to refer to it. Tasks can only be created from
 * ACTIVE templates. If a template is marked as INACTIVE, then a task that refers to this template
 * cannot be created. Although this parameter is marked as optional, the service requires it when
 * calling UpdateTaskTemplate.
 */
export const StatusInstanceTaskTemplateRequest = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusInstanceTaskTemplateRequest =
  | (typeof StatusInstanceTaskTemplateRequest)[keyof typeof StatusInstanceTaskTemplateRequest]
  | (string & {});

export const statusInstanceTaskTemplateRequestSchema: EnumSchema<StatusInstanceTaskTemplateRequest> =
  s.enumOf<StatusInstanceTaskTemplateRequest>(StatusInstanceTaskTemplateRequest);
