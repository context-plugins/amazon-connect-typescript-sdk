import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchTypeSchema, type MatchType } from "./match-type.js";
import {
  participantRoleTranscriptCriteriaSchema,
  type ParticipantRoleTranscriptCriteria,
} from "./participant-role-transcript-criteria.js";

export type TranscriptCriteria = {
  /** The participant role in a transcript */
  participantRole: ParticipantRoleTranscriptCriteria;
  /** The words or phrases used to search within a transcript. */
  searchText: string[];
  /**
   * The match type combining search criteria using multiple search texts in a transcript criteria.
   */
  matchType: MatchType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transcriptCriteriaSchema: Schema<TranscriptCriteria> = s.object<TranscriptCriteria>(
  {
    participantRole: participantRoleTranscriptCriteriaSchema,
    searchText: s.array(s.string()),
    matchType: matchTypeSchema,
    _keysMap: {
      participantRole: "ParticipantRole",
      searchText: "SearchText",
      matchType: "MatchType",
    },
  },
  { additionalProperties: s.json() },
);
