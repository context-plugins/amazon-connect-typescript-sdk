import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPromptFileResponse = {
  /**
   * A generated URL to the prompt that can be given to an unauthorized user so they can access the
   * prompt in S3.
   */
  promptPresignedUrl?: string;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPromptFileResponseSchema: Schema<GetPromptFileResponse> = s.object<GetPromptFileResponse>(
  {
    promptPresignedUrl: s.optional(s.string()),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      promptPresignedUrl: "PromptPresignedUrl",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
