import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ViewsMetadataRequest = {
  /** The name of the view. */
  name?: string;
  /** The description of the view. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewsMetadataRequestSchema: Schema<ViewsMetadataRequest> = s.object<ViewsMetadataRequest>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
