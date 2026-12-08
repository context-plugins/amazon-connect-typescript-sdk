import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionsSchema, type Conditions } from "./conditions.js";

export type DomainsCalculatedAttributesRequestUpdateCalculatedAttributeDefinition = {
  /** The display name of the calculated attribute. */
  displayName?: string;
  /** The description of the calculated attribute. */
  description?: string;
  conditions?: Conditions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCalculatedAttributesRequestUpdateCalculatedAttributeDefinitionSchema: Schema<DomainsCalculatedAttributesRequestUpdateCalculatedAttributeDefinition> =
  s.object<DomainsCalculatedAttributesRequestUpdateCalculatedAttributeDefinition>(
    {
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      conditions: s.optional(s.lazy(() => conditionsSchema)),
      _keysMap: {
        displayName: "DisplayName",
        description: "Description",
        conditions: "Conditions",
      },
    },
    { additionalProperties: s.json() },
  );
