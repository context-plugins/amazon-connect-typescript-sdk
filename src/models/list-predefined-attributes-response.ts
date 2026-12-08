import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  predefinedAttributeSummarySchema,
  type PredefinedAttributeSummary,
} from "./predefined-attribute-summary.js";

export type ListPredefinedAttributesResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Summary of the predefined attributes. */
  predefinedAttributeSummaryList?: PredefinedAttributeSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPredefinedAttributesResponseSchema: Schema<ListPredefinedAttributesResponse> =
  s.object<ListPredefinedAttributesResponse>(
    {
      nextToken: s.optional(s.string()),
      predefinedAttributeSummaryList: s.optional(s.array(s.lazy(() => predefinedAttributeSummarySchema))),
      _keysMap: {
        nextToken: "NextToken",
        predefinedAttributeSummaryList: "PredefinedAttributeSummaryList",
      },
    },
    { additionalProperties: s.json() },
  );
