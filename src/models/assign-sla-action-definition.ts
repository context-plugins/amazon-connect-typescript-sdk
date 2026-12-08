import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseSlaConfigurationSchema, type CaseSlaConfiguration } from "./case-sla-configuration.js";

export type AssignSlaActionDefinition = {
  /** Type of SLA assignment. @default "CASES" */
  slaAssignmentType?: "CASES";
  caseSlaConfiguration?: CaseSlaConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignSlaActionDefinitionSchema: Schema<AssignSlaActionDefinition> =
  s.object<AssignSlaActionDefinition>(
    {
      slaAssignmentType: s.defaulted(s.literal("CASES"), "CASES"),
      caseSlaConfiguration: s.optional(s.lazy(() => caseSlaConfigurationSchema)),
      _keysMap: {
        slaAssignmentType: "SlaAssignmentType",
        caseSlaConfiguration: "CaseSlaConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
