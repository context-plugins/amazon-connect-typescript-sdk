import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quickConnectSummarySchema, type QuickConnectSummary } from "./quick-connect-summary.js";

export type ListQuickConnectsResponse = {
  /** Information about the quick connects. */
  quickConnectSummaryList?: QuickConnectSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQuickConnectsResponseSchema: Schema<ListQuickConnectsResponse> =
  s.object<ListQuickConnectsResponse>(
    {
      quickConnectSummaryList: s.optional(s.array(s.lazy(() => quickConnectSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        quickConnectSummaryList: "QuickConnectSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
