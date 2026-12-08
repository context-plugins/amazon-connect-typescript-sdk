import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  extractionDefinitionSummarySchema,
  type ExtractionDefinitionSummary,
} from "./extraction-definition-summary.js";

export type ListExtractionDefinitionsResponse = {
  /** Information about the extraction definitions. */
  extractionDefinitionSummaryList: ExtractionDefinitionSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExtractionDefinitionsResponseSchema: Schema<ListExtractionDefinitionsResponse> =
  s.object<ListExtractionDefinitionsResponse>(
    {
      extractionDefinitionSummaryList: s.array(s.lazy(() => extractionDefinitionSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        extractionDefinitionSummaryList: "ExtractionDefinitionSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
