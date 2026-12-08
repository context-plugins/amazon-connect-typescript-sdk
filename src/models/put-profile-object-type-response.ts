import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectTypeFieldSchema, type ObjectTypeField } from "./object-type-field.js";

export type PutProfileObjectTypeResponse = {
  /** The name of the profile object type. */
  objectTypeName: string;
  /** Description of the profile object type. */
  description: string;
  /** A unique identifier for the object template. */
  templateId?: string;
  /** The number of days until the data in the object expires. */
  expirationDays?: number;
  /**
   * The customer-provided key to encrypt the profile object that will be created in this profile
   * object type.
   */
  encryptionKey?: string;
  /**
   * Indicates whether a profile should be created when data is received if one doesn’t exist for an
   * object of this type. The default is FALSE. If the AllowProfileCreation flag is set to FALSE,
   * then the service tries to fetch a standard profile and associate this object with the profile.
   * If it is set to TRUE, and if no match is found, then the service creates a new standard
   * profile.
   */
  allowProfileCreation?: boolean;
  /**
   * The format of your sourceLastUpdatedTimestamp that was previously set up in fields that were
   * parsed using SimpleDateFormat. If you have sourceLastUpdatedTimestamp in your field, you must
   * set up sourceLastUpdatedTimestampFormat.
   */
  sourceLastUpdatedTimestampFormat?: string;
  /** The amount of profile object max count assigned to the object type. */
  maxProfileObjectCount?: number;
  /** The amount of provisioned profile object max count available. */
  maxAvailableProfileObjectCount?: number;
  /**
   * An integer that determines the priority of this object type when data from multiple sources is
   * ingested. Lower values take priority. Object types without a specified source priority default
   * to the lowest priority.
   */
  sourcePriority?: number;
  /** A map of the name and ObjectType field. */
  fields?: Record<string, ObjectTypeField>;
  /** A list of unique keys that can be used to map data to the profile. */
  keys?: Record<string, unknown>;
  /** The timestamp of when the domain was created. */
  createdAt?: Date;
  /** The timestamp of when the domain was most recently edited. */
  lastUpdatedAt?: Date;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putProfileObjectTypeResponseSchema: Schema<PutProfileObjectTypeResponse> =
  s.object<PutProfileObjectTypeResponse>(
    {
      objectTypeName: s.string(),
      description: s.string(),
      templateId: s.optional(s.string()),
      expirationDays: s.optional(s.int()),
      encryptionKey: s.optional(s.string()),
      allowProfileCreation: s.optional(s.boolean()),
      sourceLastUpdatedTimestampFormat: s.optional(s.string()),
      maxProfileObjectCount: s.optional(s.int()),
      maxAvailableProfileObjectCount: s.optional(s.int()),
      sourcePriority: s.optional(s.int()),
      fields: s.optional(
        s.record(
          s.string(),
          s.lazy(() => objectTypeFieldSchema),
        ),
      ),
      keys: s.optional(s.record(s.string(), s.unknown())),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        objectTypeName: "ObjectTypeName",
        description: "Description",
        templateId: "TemplateId",
        expirationDays: "ExpirationDays",
        encryptionKey: "EncryptionKey",
        allowProfileCreation: "AllowProfileCreation",
        sourceLastUpdatedTimestampFormat: "SourceLastUpdatedTimestampFormat",
        maxProfileObjectCount: "MaxProfileObjectCount",
        maxAvailableProfileObjectCount: "MaxAvailableProfileObjectCount",
        sourcePriority: "SourcePriority",
        fields: "Fields",
        keys: "Keys",
        createdAt: "CreatedAt",
        lastUpdatedAt: "LastUpdatedAt",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
