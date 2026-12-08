import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Prompt = {
  /** The Amazon Resource Name (ARN) of the prompt. */
  promptArn?: string;
  /** A unique identifier for the prompt. */
  promptId?: string;
  /** The name of the prompt. */
  name?: string;
  /** The description of the prompt. */
  description?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptSchema: Schema<Prompt> = s.object<Prompt>(
  {
    promptArn: s.optional(s.string()),
    promptId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      promptArn: "PromptARN",
      promptId: "PromptId",
      name: "Name",
      description: "Description",
      tags: "Tags",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
