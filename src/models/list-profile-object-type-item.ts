import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListProfileObjectTypeItem = {
  /** The name of the profile object type. */
  objectTypeName: string;
  /** Description of the profile object type. */
  description: string;
  /** The timestamp of when the domain was created. */
  createdAt?: Date;
  /** The timestamp of when the profile object type was most recently edited. */
  lastUpdatedAt?: Date;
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
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProfileObjectTypeItemSchema: Schema<ListProfileObjectTypeItem> =
  s.object<ListProfileObjectTypeItem>(
    {
      objectTypeName: s.string(),
      description: s.string(),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      maxProfileObjectCount: s.optional(s.int()),
      maxAvailableProfileObjectCount: s.optional(s.int()),
      sourcePriority: s.optional(s.int()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        objectTypeName: "ObjectTypeName",
        description: "Description",
        createdAt: "CreatedAt",
        lastUpdatedAt: "LastUpdatedAt",
        maxProfileObjectCount: "MaxProfileObjectCount",
        maxAvailableProfileObjectCount: "MaxAvailableProfileObjectCount",
        sourcePriority: "SourcePriority",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
