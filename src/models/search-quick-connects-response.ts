import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quickConnectSchema, type QuickConnect } from "./quick-connect.js";

export type SearchQuickConnectsResponse = {
  /** Information about the quick connects. */
  quickConnects?: QuickConnect[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of quick connects which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchQuickConnectsResponseSchema: Schema<SearchQuickConnectsResponse> =
  s.object<SearchQuickConnectsResponse>(
    {
      quickConnects: s.optional(s.array(s.lazy(() => quickConnectSchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        quickConnects: "QuickConnects",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
