import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quickConnectSummarySchema, type QuickConnectSummary } from "./quick-connect-summary.js";

export type ListQueueQuickConnectsResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Information about the quick connects. */
  quickConnectSummaryList?: QuickConnectSummary[];
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQueueQuickConnectsResponseSchema: Schema<ListQueueQuickConnectsResponse> =
  s.object<ListQueueQuickConnectsResponse>(
    {
      nextToken: s.optional(s.string()),
      quickConnectSummaryList: s.optional(s.array(s.lazy(() => quickConnectSummarySchema))),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        nextToken: "NextToken",
        quickConnectSummaryList: "QuickConnectSummaryList",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
