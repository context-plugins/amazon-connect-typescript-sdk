import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentTypeSchema, type ContentType } from "./content-type.js";
import { featureTypeSchema, type FeatureType } from "./feature-type.js";

export type DomainObjectTypeField = {
  /** The expression that defines how to extract the field value from the source object.> */
  source: string;
  /**
   * The expression that defines where the field value should be placed in the standard domain
   * object.
   */
  target: string;
  /** The content type of the field. */
  contentType?: ContentType;
  /** The semantic meaning of the field. */
  featureType?: FeatureType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainObjectTypeFieldSchema: Schema<DomainObjectTypeField> = s.object<DomainObjectTypeField>(
  {
    source: s.string(),
    target: s.string(),
    contentType: s.optional(s.lazy(() => contentTypeSchema)),
    featureType: s.optional(s.lazy(() => featureTypeSchema)),
    _keysMap: {
      source: "Source",
      target: "Target",
      contentType: "ContentType",
      featureType: "FeatureType",
    },
  },
  { additionalProperties: s.json() },
);
