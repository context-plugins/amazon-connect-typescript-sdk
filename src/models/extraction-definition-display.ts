import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExtractionDefinitionDisplay = {
  /** The label displayed in the agent workspace for this extraction definition. */
  label?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionDefinitionDisplaySchema: Schema<ExtractionDefinitionDisplay> =
  s.object<ExtractionDefinitionDisplay>(
    {
      label: s.optional(s.string()),
      _keysMap: {
        label: "Label",
      },
    },
    { additionalProperties: s.json() },
  );
