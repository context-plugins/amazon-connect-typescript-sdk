import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataIntegrationsRequestUpdateDataIntegration = {
  /** The name of the DataIntegration. */
  name?: string;
  /** A description of the DataIntegration. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataIntegrationsRequestUpdateDataIntegrationSchema: Schema<DataIntegrationsRequestUpdateDataIntegration> =
  s.object<DataIntegrationsRequestUpdateDataIntegration>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
