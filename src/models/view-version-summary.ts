import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeViewVersionSummarySchema, type TypeViewVersionSummary } from "./type-view-version-summary.js";

export type ViewVersionSummary = {
  /** The identifier of the view version. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the view version. */
  arn?: string;
  /** The description of the view version. */
  description?: string;
  /** The name of the view version. */
  name?: string;
  /** The type of the view version. */
  type?: TypeViewVersionSummary;
  /** The sequentially incremented version of the view version. */
  version?: number;
  /** The description of the view version. */
  versionDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewVersionSummarySchema: Schema<ViewVersionSummary> = s.object<ViewVersionSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    description: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeViewVersionSummarySchema)),
    version: s.optional(s.int()),
    versionDescription: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      description: "Description",
      name: "Name",
      type: "Type",
      version: "Version",
      versionDescription: "VersionDescription",
    },
  },
  { additionalProperties: s.json() },
);
