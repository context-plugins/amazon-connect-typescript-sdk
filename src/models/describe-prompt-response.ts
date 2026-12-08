import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptSchema, type Prompt } from "./prompt.js";

export type DescribePromptResponse = {
  prompt?: Prompt;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePromptResponseSchema: Schema<DescribePromptResponse> = s.object<DescribePromptResponse>(
  {
    prompt: s.optional(s.lazy(() => promptSchema)),
    _keysMap: {
      prompt: "Prompt",
    },
  },
  { additionalProperties: s.json() },
);
