import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsProfilesObjectsRequestPutProfileObject = {
  /** The name of the profile object type. */
  objectTypeName: string;
  /** A string that is serialized from a JSON object. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsProfilesObjectsRequestPutProfileObjectSchema: Schema<DomainsProfilesObjectsRequestPutProfileObject> =
  s.object<DomainsProfilesObjectsRequestPutProfileObject>(
    {
      objectTypeName: s.string(),
      object: s.string(),
      _keysMap: {
        objectTypeName: "ObjectTypeName",
        object: "Object",
      },
    },
    { additionalProperties: s.json() },
  );
