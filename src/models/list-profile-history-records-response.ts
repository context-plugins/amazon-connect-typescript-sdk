import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileHistoryRecordSchema, type ProfileHistoryRecord } from "./profile-history-record.js";

export type ListProfileHistoryRecordsResponse = {
  /** The list of profile history records. */
  profileHistoryRecords?: ProfileHistoryRecord[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProfileHistoryRecordsResponseSchema: Schema<ListProfileHistoryRecordsResponse> =
  s.object<ListProfileHistoryRecordsResponse>(
    {
      profileHistoryRecords: s.optional(s.array(s.lazy(() => profileHistoryRecordSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        profileHistoryRecords: "ProfileHistoryRecords",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
