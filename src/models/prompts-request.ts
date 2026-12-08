import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PromptsRequest = {
  /** The name of the prompt. */
  name: string;
  /** The description of the prompt. */
  description?: string;
  /**
   * The URI for the S3 bucket where the prompt is stored. You can provide S3 pre-signed URLs
   * returned by the GetPromptFile API instead of providing S3 URIs.
   */
  s3Uri: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptsRequestSchema: Schema<PromptsRequest> = s.object<PromptsRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    s3Uri: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      description: "Description",
      s3Uri: "S3Uri",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
