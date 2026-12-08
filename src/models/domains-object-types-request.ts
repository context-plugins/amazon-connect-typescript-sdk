import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectTypeFieldSchema, type ObjectTypeField } from "./object-type-field.js";

export type DomainsObjectTypesRequest = {
  /** Description of the profile object type. */
  description: string;
  /**
   * A unique identifier for the object template. For some attributes in the request, the service
   * will use the default value from the object template when TemplateId is present. If these
   * attributes are present in the request, the service may return a BadRequestException. These
   * attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys.
   * For example, if AllowProfileCreation is set to true when TemplateId is set, the service may
   * return a BadRequestException.
   */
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
  /** The format of your sourceLastUpdatedTimestamp that was previously set up. */
  sourceLastUpdatedTimestampFormat?: string;
  /** The amount of profile object max count assigned to the object type */
  maxProfileObjectCount?: number;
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
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsObjectTypesRequestSchema: Schema<DomainsObjectTypesRequest> =
  s.object<DomainsObjectTypesRequest>(
    {
      description: s.string(),
      templateId: s.optional(s.string()),
      expirationDays: s.optional(s.int()),
      encryptionKey: s.optional(s.string()),
      allowProfileCreation: s.optional(s.boolean()),
      sourceLastUpdatedTimestampFormat: s.optional(s.string()),
      maxProfileObjectCount: s.optional(s.int()),
      sourcePriority: s.optional(s.int()),
      fields: s.optional(
        s.record(
          s.string(),
          s.lazy(() => objectTypeFieldSchema),
        ),
      ),
      keys: s.optional(s.record(s.string(), s.unknown())),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        description: "Description",
        templateId: "TemplateId",
        expirationDays: "ExpirationDays",
        encryptionKey: "EncryptionKey",
        allowProfileCreation: "AllowProfileCreation",
        sourceLastUpdatedTimestampFormat: "SourceLastUpdatedTimestampFormat",
        maxProfileObjectCount: "MaxProfileObjectCount",
        sourcePriority: "SourcePriority",
        fields: "Fields",
        keys: "Keys",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
