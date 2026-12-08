import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchPutProfileObjectRequestItemSchema,
  type BatchPutProfileObjectRequestItem,
} from "./batch-put-profile-object-request-item.js";

export type DomainsProfilesObjectsBatchPutProfileObjectRequest = {
  /** The name of the profile object type. */
  objectTypeName: string;
  /** A list of items to add to the domain. */
  items: BatchPutProfileObjectRequestItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsProfilesObjectsBatchPutProfileObjectRequestSchema: Schema<DomainsProfilesObjectsBatchPutProfileObjectRequest> =
  s.object<DomainsProfilesObjectsBatchPutProfileObjectRequest>(
    {
      objectTypeName: s.string(),
      items: s.array(s.lazy(() => batchPutProfileObjectRequestItemSchema)),
      _keysMap: {
        objectTypeName: "ObjectTypeName",
        items: "Items",
      },
    },
    { additionalProperties: s.json() },
  );
