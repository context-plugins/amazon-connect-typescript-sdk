import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchTypeTranscriptSchema, type MatchTypeTranscript } from "./match-type-transcript.js";
import { transcriptCriteriaSchema, type TranscriptCriteria } from "./transcript-criteria.js";

export type Transcript = {
  /** The list of search criteria based on Contact Lens conversational analytics transcript. */
  criteria: TranscriptCriteria[];
  /** The match type combining search criteria using multiple transcript criteria. */
  matchType?: MatchTypeTranscript;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transcriptSchema: Schema<Transcript> = s.object<Transcript>(
  {
    criteria: s.array(s.lazy(() => transcriptCriteriaSchema)),
    matchType: s.optional(s.lazy(() => matchTypeTranscriptSchema)),
    _keysMap: {
      criteria: "Criteria",
      matchType: "MatchType",
    },
  },
  { additionalProperties: s.json() },
);
