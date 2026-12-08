import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectTypeFieldSchema, type ObjectTypeField } from "./object-type-field.js";

export type GetProfileObjectTypeTemplateResponse = {
  /** A unique identifier for the object template. */
  templateId?: string;
  /** The name of the source of the object template. */
  sourceName?: string;
  /** The source of the object template. */
  sourceObject?: string;
  /**
   * The default maximum number of objects of this object type that can be stored per profile. This
   * default applies when you don't set MaxProfileObjectCount on an object type created from this
   * template. If this value isn't present, no default limit applies.
   */
  defaultMaxProfileObjectCount?: number;
  /**
   * The timestamp after which DefaultMaxProfileObjectCount takes effect. The default limit applies
   * only to domains created after this time.
   */
  defaultMaxProfileObjectCountEffectiveAfter?: Date;
  /**
   * Indicates whether the template is store-only. Objects of an object type created from a
   * store-only template are ingested and stored, but the object type can't be used by calculated
   * attributes or event triggers.
   */
  storeOnly?: boolean;
  /**
   * Indicates whether a profile should be created when data is received if one doesn’t exist for an
   * object of this type. The default is FALSE. If the AllowProfileCreation flag is set to FALSE,
   * then the service tries to fetch a standard profile and associate this object with the profile.
   * If it is set to TRUE, and if no match is found, then the service creates a new standard
   * profile.
   */
  allowProfileCreation?: boolean;
  /** The format of your sourceLastUpdatedTimestamp that was previously set up. */
  sourceLastUpdatedTimestampFormat?: string;
  /** A map of the name and ObjectType field. */
  fields?: Record<string, ObjectTypeField>;
  /** A list of unique keys that can be used to map data to the profile. */
  keys?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProfileObjectTypeTemplateResponseSchema: Schema<GetProfileObjectTypeTemplateResponse> =
  s.object<GetProfileObjectTypeTemplateResponse>(
    {
      templateId: s.optional(s.string()),
      sourceName: s.optional(s.string()),
      sourceObject: s.optional(s.string()),
      defaultMaxProfileObjectCount: s.optional(s.int()),
      defaultMaxProfileObjectCountEffectiveAfter: s.optional(s.dateTime()),
      storeOnly: s.optional(s.boolean()),
      allowProfileCreation: s.optional(s.boolean()),
      sourceLastUpdatedTimestampFormat: s.optional(s.string()),
      fields: s.optional(
        s.record(
          s.string(),
          s.lazy(() => objectTypeFieldSchema),
        ),
      ),
      keys: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        templateId: "TemplateId",
        sourceName: "SourceName",
        sourceObject: "SourceObject",
        defaultMaxProfileObjectCount: "DefaultMaxProfileObjectCount",
        defaultMaxProfileObjectCountEffectiveAfter: "DefaultMaxProfileObjectCountEffectiveAfter",
        storeOnly: "StoreOnly",
        allowProfileCreation: "AllowProfileCreation",
        sourceLastUpdatedTimestampFormat: "SourceLastUpdatedTimestampFormat",
        fields: "Fields",
        keys: "Keys",
      },
    },
    { additionalProperties: s.json() },
  );
