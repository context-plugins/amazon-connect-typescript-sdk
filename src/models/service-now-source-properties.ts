import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceNowSourceProperties = {
  /** The object specified in the ServiceNow flow source. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceNowSourcePropertiesSchema: Schema<ServiceNowSourceProperties> =
  s.object<ServiceNowSourceProperties>(
    {
      object: s.string(),
      _keysMap: {
        object: "Object",
      },
    },
    { additionalProperties: s.json() },
  );
