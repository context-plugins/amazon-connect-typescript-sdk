import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PromptsRequestUpdatePrompt = {
  /** The name of the prompt. */
  name?: string;
  /** A description of the prompt. */
  description?: string;
  /**
   * The URI for the S3 bucket where the prompt is stored. You can provide S3 pre-signed URLs
   * returned by the GetPromptFile API instead of providing S3 URIs.
   */
  s3Uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptsRequestUpdatePromptSchema: Schema<PromptsRequestUpdatePrompt> =
  s.object<PromptsRequestUpdatePrompt>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      s3Uri: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        description: "Description",
        s3Uri: "S3Uri",
      },
    },
    { additionalProperties: s.json() },
  );
