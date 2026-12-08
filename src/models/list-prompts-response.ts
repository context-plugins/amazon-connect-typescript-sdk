import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptSummarySchema, type PromptSummary } from "./prompt-summary.js";

export type ListPromptsResponse = {
  /** Information about the prompts. */
  promptSummaryList?: PromptSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPromptsResponseSchema: Schema<ListPromptsResponse> = s.object<ListPromptsResponse>(
  {
    promptSummaryList: s.optional(s.array(s.lazy(() => promptSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      promptSummaryList: "PromptSummaryList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
