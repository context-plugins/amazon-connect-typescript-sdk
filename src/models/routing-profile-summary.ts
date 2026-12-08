import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoutingProfileSummary = {
  /** The identifier of the routing profile. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the routing profile. */
  arn?: string;
  /** The name of the routing profile. */
  name?: string;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfileSummarySchema: Schema<RoutingProfileSummary> = s.object<RoutingProfileSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
