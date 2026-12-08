import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataTableSummary = {
  /** The summary's name. */
  name?: string;
  /** The summary's ID. */
  id?: string;
  /** The summary's ARN. */
  arn?: string;
  /** The summary's last modified time. */
  lastModifiedTime?: Date;
  /** The summary's last modified region. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTableSummarySchema: Schema<DataTableSummary> = s.object<DataTableSummary>(
  {
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      id: "Id",
      arn: "Arn",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
