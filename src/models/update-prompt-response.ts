import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePromptResponse = {
  /** The Amazon Resource Name (ARN) of the prompt. */
  promptArn?: string;
  /** A unique identifier for the prompt. */
  promptId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePromptResponseSchema: Schema<UpdatePromptResponse> = s.object<UpdatePromptResponse>(
  {
    promptArn: s.optional(s.string()),
    promptId: s.optional(s.string()),
    _keysMap: {
      promptArn: "PromptARN",
      promptId: "PromptId",
    },
  },
  { additionalProperties: s.json() },
);
