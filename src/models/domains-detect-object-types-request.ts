import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsDetectObjectTypesRequest = {
  /** A string that is serialized from a JSON object. */
  objects: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsDetectObjectTypesRequestSchema: Schema<DomainsDetectObjectTypesRequest> =
  s.object<DomainsDetectObjectTypesRequest>(
    {
      objects: s.array(s.string()),
      _keysMap: {
        objects: "Objects",
      },
    },
    { additionalProperties: s.json() },
  );
