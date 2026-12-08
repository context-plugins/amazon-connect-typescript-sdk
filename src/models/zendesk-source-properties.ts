import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ZendeskSourceProperties = {
  /** The object specified in the Zendesk flow source. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const zendeskSourcePropertiesSchema: Schema<ZendeskSourceProperties> =
  s.object<ZendeskSourceProperties>(
    {
      object: s.string(),
      _keysMap: {
        object: "Object",
      },
    },
    { additionalProperties: s.json() },
  );
