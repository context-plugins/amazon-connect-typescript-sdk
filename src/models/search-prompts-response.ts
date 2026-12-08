import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptSchema, type Prompt } from "./prompt.js";

export type SearchPromptsResponse = {
  /** Information about the prompts. */
  prompts?: Prompt[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of quick connects which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchPromptsResponseSchema: Schema<SearchPromptsResponse> = s.object<SearchPromptsResponse>(
  {
    prompts: s.optional(s.array(s.lazy(() => promptSchema))),
    nextToken: s.optional(s.string()),
    approximateTotalCount: s.optional(s.int()),
    _keysMap: {
      prompts: "Prompts",
      nextToken: "NextToken",
      approximateTotalCount: "ApproximateTotalCount",
    },
  },
  { additionalProperties: s.json() },
);
