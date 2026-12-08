import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MarketoSourceProperties = {
  /** The object specified in the Marketo flow source. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketoSourcePropertiesSchema: Schema<MarketoSourceProperties> =
  s.object<MarketoSourceProperties>(
    {
      object: s.string(),
      _keysMap: {
        object: "Object",
      },
    },
    { additionalProperties: s.json() },
  );
