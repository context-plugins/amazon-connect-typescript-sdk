import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { speakerSummarySchema, type SpeakerSummary } from "./speaker-summary.js";

export type ListSpeakersResponse = {
  /** A list containing details about each speaker in the Amazon Web Services account. */
  speakerSummaries?: SpeakerSummary[];
  /**
   * If NextToken is returned, there are more results available. The value of NextToken is a unique
   * pagination token for each page. Make the call again using the returned token to retrieve the
   * next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSpeakersResponseSchema: Schema<ListSpeakersResponse> = s.object<ListSpeakersResponse>(
  {
    speakerSummaries: s.optional(s.array(s.lazy(() => speakerSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      speakerSummaries: "SpeakerSummaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
